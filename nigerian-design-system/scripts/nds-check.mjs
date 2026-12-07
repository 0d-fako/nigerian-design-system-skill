#!/usr/bin/env node
// NDS pre-publish checker for a built static site.
// Usage: node nds-check.mjs <build-dir> [--concept] [--budget-kb 700]
// Checks each .html file for: page weight (HTML + local CSS, JS, images, fonts it references),
// lang, one h1, skip link, <main id>, official banner (or the concept strip with --concept),
// images without alt, inputs without labels, placeholders. No dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';

const args = process.argv.slice(2);
const root = resolve(args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a)) || '.');
const concept = args.includes('--concept');
const bi = args.indexOf('--budget-kb');
const budget = (bi > -1 ? Number(args[bi + 1]) : 700) * 1024;

if (!existsSync(root)) { console.error(`Not found: ${root}`); process.exit(2); }

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? (n === 'node_modules' ? [] : walk(p)) : [p];
});
const pages = walk(root).filter((f) => f.endsWith('.html'));
if (!pages.length) { console.error('No .html files found. Point this at the build output.'); process.exit(2); }

const local = (ref, page) => {
  if (!ref || /^(https?:)?\/\//.test(ref) || /^(data|mailto|tel|#)/.test(ref)) return null;
  const clean = ref.split(/[?#]/)[0];
  const p = clean.startsWith('/') ? join(root, clean) : join(dirname(page), clean);
  return existsSync(p) && statSync(p).isFile() ? p : null;
};
const refs = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

let failed = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const errors = [], warns = [];

  // Page weight
  const assets = new Set();
  const external = new Set();
  const all = [
    ...refs(html, /<link[^>]+href=["']([^"']+)["']/gi),
    ...refs(html, /<script[^>]+src=["']([^"']+)["']/gi),
    ...refs(html, /<(?:img|source|video)[^>]+(?:src|poster)=["']([^"']+)["']/gi),
  ];
  for (const r of all) {
    const p = local(r, page);
    if (p) assets.add(p); else if (/^(https?:)?\/\//.test(r)) external.add(r);
  }
  for (const css of [...assets].filter((a) => a.endsWith('.css'))) {
    for (const u of refs(readFileSync(css, 'utf8'), /url\(["']?([^"')]+)["']?\)/gi)) {
      const p = local(u, css.startsWith(root) ? css : page);
      if (p) assets.add(p);
    }
  }
  let bytes = Buffer.byteLength(html);
  for (const a of assets) bytes += statSync(a).size;
  const kb = (bytes / 1024).toFixed(0);
  if (bytes > budget) errors.push(`page weight ${kb} KB is over the ${budget / 1024} KB budget`);
  if (external.size) warns.push(`${external.size} external resource(s) not counted in weight: ${[...external].slice(0, 3).join(', ')}`);
  if ([...external].some((e) => /fonts\.(googleapis|gstatic)\.com/.test(e))) errors.push('fonts loaded from Google Fonts; self-host Inter');

  // Shell
  if (!/<html[^>]+lang=["'][a-z-]+["']/i.test(html)) errors.push('<html> has no lang attribute');
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) errors.push(`expected one <h1>, found ${h1}`);
  const mainId = html.match(/<main[^>]+id=["']([^"']+)["']/i)?.[1];
  if (!mainId) errors.push('no <main id="..."> landmark');
  const firstLink = html.slice(html.search(/<body/i)).match(/<a[^>]+href=["']([^"']+)["']/i)?.[1];
  if (!mainId || firstLink !== `#${mainId}`) errors.push('first link in <body> is not a skip link to <main>');

  const official = /nds-banner--official/.test(html);
  const arms = /coat-of-arms/i.test(html);
  const strip = /unofficial concept/i.test(html) && /not a government website/i.test(html);
  if (concept) {
    if (!strip) errors.push('concept page lacks the "Unofficial concept. Not a government website." strip');
    if (official) errors.push('concept page renders the official banner');
    if (arms) errors.push('concept page references the coat of arms');
    if (/<form[^>]+action=["'](https?:)?\/\//i.test(html)) errors.push('concept page has a form posting to a remote URL');
  } else if (!official) {
    errors.push('official banner (nds-banner--official) is missing');
  }

  // Basics an automated a11y pass would also catch
  const noAlt = (html.match(/<img(?![^>]*\salt=)[^>]*>/gi) || []).length;
  if (noAlt) errors.push(`${noAlt} <img> without alt`);
  const ids = new Set(refs(html, /<label[^>]+for=["']([^"']+)["']/gi));
  const controls = [...html.matchAll(/<(input|select|textarea)([^>]*)>/gi)]
    .filter((m) => !/type=["'](hidden|submit|button)["']/i.test(m[2]));
  const unlabelled = controls.filter((m) => {
    const id = m[2].match(/\sid=["']([^"']+)["']/i)?.[1];
    return !(id && ids.has(id)) && !/aria-label(ledby)?=/i.test(m[2]);
  }).length;
  if (unlabelled) errors.push(`${unlabelled} form control(s) without a label`);
  const ph = controls.filter((m) => /placeholder=/i.test(m[2]) && !/type=["']search["']/i.test(m[2])).length;
  if (ph) warns.push(`${ph} non-search field(s) use a placeholder`);
  if (/style=["'][^"']*#[0-9a-f]{3,6}/i.test(html)) warns.push('inline hex colours found; use NDS colour roles');

  const rel = relative(root, page) || page;
  console.log(`${errors.length ? 'FAIL' : 'PASS'}  ${rel}  (${kb} KB)`);
  for (const e of errors) console.log(`  error: ${e}`);
  for (const w of warns) console.log(`  warn:  ${w}`);
  if (errors.length) failed++;
}
console.log(`\n${pages.length - failed}/${pages.length} page(s) passed. This does not replace an axe or Lighthouse run, a keyboard pass, or a throttled 3G test.`);
process.exit(failed ? 1 : 0);
