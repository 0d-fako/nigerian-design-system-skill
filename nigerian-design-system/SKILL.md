---
name: nigerian-design-system
description: Build or review Nigerian government web pages and services with the Nigerian Design System (NDS, design.gov.ng) - React kit, plain HTML or WordPress Kit. Use for any .gov.ng site, MDA portal, form or redesign, or when NDS, "Nigerian Design System" or nds-* classes are mentioned.
---

# Nigerian Design System (NDS)

NDS is the Federal Government of Nigeria's design system for ministries, departments and agencies (MDAs), launched 7 December 2026. Docs: https://design.gov.ng. Code: MIT-licensed npm packages under `@nigerian-design-system/*` (source: github.com/nds-ng).

This skill was checked against `@nigerian-design-system/react` 1.1.0, `styles` 1.2.0 and `tokens` 1.2.0. The system is new and moving. When this file and the installed package disagree, the package wins.

## First decision: official or concept?

Ask (or infer from the request) which of these you are building, because it changes what you may render.

**Official**: the work is for an MDA and will ship on a `.gov.ng` domain. Use the full system, including the official banner and the coat of arms lockup.

**Concept**: a redesign proposal, portfolio piece, demo, prototype, tutorial, or anything not commissioned by the MDA. Then:

1. Do not render the coat of arms. It is protected by the Flags and Coat of Arms Act and the NDS terms restrict it to government services. Use a neutral placeholder block in the lockup position.
2. Do not render the official banner (`type="official"`). Replace it with a persistent, non-dismissible strip at the very top of every screen reading "Unofficial concept. Not a government website." and naming who made it.
3. Do not build working sign-in, payment, NIN/BVN or document-upload submission. Forms may be shown and validated in the browser but must not send data anywhere.
4. Do not host it on a domain or path that resembles the agency's.

A page that looks official but is not is a phishing kit. If the user asks to drop these four rules for a non-government page, decline that part and build the rest.

## Setup

**React (18 or 19; Next.js and Vite both work)**

```bash
npm install @nigerian-design-system/react @nigerian-design-system/styles
```

```tsx
// app entry, before your own CSS
import '@nigerian-design-system/styles';        // or '@nigerian-design-system/styles/min'
import { Button, ArrowRight } from '@nigerian-design-system/react';

<Button variant="primary" size="md" icon={<ArrowRight />}>Start your application</Button>
```

**Plain HTML**: copy `node_modules/@nigerian-design-system/styles/dist/nds.min.css` into the site, link it in `<head>`, and write `nds-*` markup. The docs also reference an `nds.js` for interactive components (accordion, tabs, modal, header menu); it is not in the npm styles package, so either take it from the core repo or write the small behaviours yourself following the ARIA contract in `references/components.md`.

**WordPress**: the WordPress Kit (`nds` theme, `nds-blocks` plugin, `wp nds check`) is gated. MDAs request access and NITDA reviews each request. Do not try to recreate it; point the user to design.gov.ng/wordpress-kit/.

### Three things the package does not do for you

1. **Inter is not bundled.** The CSS names `Inter` first in the font stack but ships no `@font-face`. Self-host Inter (variable woff2, `font-display: swap`, subset that keeps Latin Extended so Hausa, Yoruba and Igbo letters and the naira sign render). Do not load it from Google Fonts: the NDS docs call for Inter served from government servers.
2. **The coat of arms is not bundled.** `Lockup`, `Header` and `Footer` default to `/images/coat-of-arms.png`. For official work, download the approved file from design.gov.ng/foundations/coat-of-arms/ into `public/images/`. For concept work, see above.
3. **There is no skip-link class in the CSS** (the docs show `nds-skip-link`, the stylesheet has none in 1.2.0). Write your own: visually hidden until focused, first focusable element, pointing at `#main`.

### Read the types, not only the docs

The docs site and the React package disagree on several props. Before using a component, read its type in `node_modules/@nigerian-design-system/react/dist/index.d.ts`. Known differences are listed in `references/components.md`. Never guess a prop.

## Page shell

Every page, in this order:

```html
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <!-- 1. official banner (official work) or concept strip (concept work) -->
  <!-- 2. header: lockup + navigation + search -->
  <main id="main"> ... </main>
  <!-- 3. footer -->
</body>
```

Set `<html lang="en">` (or `ha`, `ig`, `yo`). One `<h1>` per page, then headings in order with no skipped levels.

## Rules that are not optional

Every NDS site must pass four checks before publishing:

| Check | Requirement |
| --- | --- |
| Accessibility | WCAG 2.2 Level AA |
| Page weight | Each page under 700 KB (all resources) |
| Speed | Essential content in 3 seconds on 3G |
| Masthead | Official banner at the top of every page |

`nds.min.css` alone is about 208 KB uncompressed, so the weight budget is tight: no hero videos, no carousels, compressed images with width and height set, no icon fonts, no extra UI library next to NDS. Run `node scripts/nds-check.mjs <build-dir>` (add `--concept` for concept work) after building; it measures page weight and catches missing shell parts.

Design rules:

- **Do not restyle components.** No overriding `nds-*` classes, no new colours, no invented spacing. If something is missing, compose existing components or flag the gap to the user.
- **Use tokens, never raw values**: `var(--nds-color-text-primary)`, `var(--nds-spacing-300)`. See `references/foundations.md`.
- **Mobile first.** Design at 375px for low-cost Android phones, then 768px, then 1280px and up. Pages must reflow to one column at 320px.
- **One primary button per page**, placed last in its group. On mobile, stack buttons full width with primary on top.
- **One task per page** for transactions: one question or one closely related group per screen, a `Stepper` for progress, an `ErrorSummary` at the top after a failed submit.
- **Colour never carries meaning alone.** Status always has an icon and words.
- **Links stay underlined.** Buttons do things on the page; links go somewhere.

Content rules:

- Plain language. "Start your application", not "Commence the application procedure".
- Sentence case everywhere. Button labels start with a verb and say what happens ("Send application", never "OK" or bare "Submit").
- Naira as `₦5,000`, no space. Dates as "27 March 2007"; date fields use the day, month, year `DateInput`.
- Real letters for Nigerian languages (ɓ ɗ ƙ ƴ ẹ ọ ṣ ị ụ ṅ) and keep Yoruba tone marks. Leave about a third more room for translations; never fix the width of buttons, tabs or labels.
- Error messages say what to do: "Enter your first name", not "Invalid input".
- Tell people not to put NIN, BVN or bank details in free-text fields.

## Workflow for a redesign

1. Pick one transaction (for example "renew a passport"), not the homepage. List its steps from the live site.
2. Audit the live journey first so there is a baseline: page weight and request count, keyboard-only pass, screen reader names on fields, contrast, number of steps, reading level, behaviour at 320px and on throttled 3G.
3. Rebuild each step with NDS components only. Start from the page shell.
4. Run `scripts/nds-check.mjs`, then an automated accessibility pass (axe or Lighthouse) and a manual keyboard pass. The kit makes each component accessible; how they are combined is on you.
5. Report before and after against the four checks.

## References

- `references/foundations.md`: colour roles, type scale, spacing, grid, breakpoints, icons, with the CSS variable names.
- `references/components.md`: all 35 components and 3 patterns, the React export and HTML root class for each, key props, accessibility contract, and where the docs and the package differ.
- `scripts/nds-check.mjs`: pre-publish checker for a built site.
