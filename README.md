# Nigerian Design System agent skill (unofficial)

An agent skill that teaches Claude and other coding agents to build and review Nigerian government web pages with the [Nigerian Design System](https://design.gov.ng) (NDS).

This is a community project. It is not affiliated with, or endorsed by, the Federal Government of Nigeria, NITDA or the NDS team.

## What it does

- Sets up NDS correctly for React, plain HTML or the WordPress Kit.
- Knows the foundations: colour roles, the full type scale, spacing, grid and breakpoints, with the real CSS variable names.
- Knows all 35 components and 3 patterns: React export, HTML class, key props and accessibility contract.
- Enforces the four NDS publishing rules: WCAG 2.2 AA, pages under 700 KB, essential content in 3 seconds on 3G, official masthead on every page.
- Ships `scripts/nds-check.mjs`, a dependency-free checker for a built site.

## Why not just point an agent at the docs?

The skill was checked against the published packages (`@nigerian-design-system/react` 1.1.0, `styles` 1.2.0, `tokens` 1.2.0), not only the docs site.

- The docs and the React package take different props for 13 components. The skill lists each difference.
- Inter is not bundled, the coat of arms is not bundled, and the skip-link class shown in the docs is not in the stylesheet. The skill tells the agent how to handle each.
- Dark theme and brand modes are documented but not in the shipped CSS yet, so the skill builds the light theme only.

## Built-in guard against lookalike sites

A shared government look makes fake sites more convincing. For any work not commissioned by an agency (concepts, portfolio pieces, demos), the skill tells the agent to:

1. Leave out the coat of arms and the official banner.
2. Show a permanent "Unofficial concept. Not a government website." strip.
3. Build no working sign-in, payment or document-submission flow.
4. Avoid hosting on a domain that resembles the agency's.

## Install

**Claude Code:** copy the `nigerian-design-system` folder into `.claude/skills/` in your project, or `~/.claude/skills/` for all projects.

**Claude apps:** download `nigerian-design-system.skill` from Releases and add it as a skill, if your plan and organization allow custom skills.

**Other agents:** point the agent at `nigerian-design-system/SKILL.md`. The format is plain Markdown plus two reference files and one script.

## Use

Ask for what you want in plain words, for example:

> Rebuild this passport renewal form with the Nigerian Design System. It is a concept, not official work.

After building, run:

```bash
node nigerian-design-system/scripts/nds-check.mjs dist            # official work
node nigerian-design-system/scripts/nds-check.mjs dist --concept  # concept work
```

## Contributing

NDS is new and changing. Issues and pull requests are welcome, especially:

- prop or token changes in new package releases
- corrections from the NDS team
- Hausa, Yoruba and Igbo content guidance

## Licence

MIT for this skill. The NDS packages are published under MIT by their authors. The Nigerian coat of arms is protected by law and is not included here.
