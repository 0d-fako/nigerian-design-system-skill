# NDS foundations

Values are the Light theme, from design.gov.ng (pages updated 29-30 Oct 2026) and `@nigerian-design-system/tokens` 1.2.0. Tokens ship as CSS, SCSS, JS, JSON and PHP in `node_modules/@nigerian-design-system/tokens/dist/`. To see every variable: `grep -o '\-\-nds-[a-z0-9-]*' tokens/dist/tokens.css | sort -u`.

Naming: a docs token such as `action/primary/default` becomes `var(--nds-color-action-primary-default)`; `spacing/300` becomes `var(--nds-spacing-300)`.

The docs describe Dark theme and three brand modes (Naija Green default, Naija Red, Naija Yellow). The 1.2.0 CSS has no theme or brand switch, so build Light and Naija Green only, and do not hand-roll a dark theme.

## Colour

Use roles only. Never raw hex, never the primitive palettes.

| Role | Variable | Value | Use |
| --- | --- | --- | --- |
| text/primary | `--nds-color-text-primary` | #171717 | Headings, body, icons (17.6:1) |
| text/secondary | `--nds-color-text-secondary` | #5C5C5C | Hints, descriptions (6.6:1) |
| text/muted | `--nds-color-text-muted` | #5C5C5C | Captions, timestamps |
| text/disabled | `--nds-color-text-disabled` | #A3A3A3 | Disabled controls only |
| text/white | `--nds-color-text-white` | #FDFDFD | On solid fills |
| text/link | `--nds-color-text-link` | #007345 | Links |
| surface/canvas | `--nds-color-surface-canvas` | #FDFDFD | Page background |
| surface/subtle | `--nds-color-surface-subtle` | #FAFAFA | Panels, hover rows |
| surface/muted | `--nds-color-surface-muted` | #F5F5F5 | Table headers, adjacent sections |
| surface/container | `--nds-color-surface-container` | #EBEBEB | Edged containers without a border |
| border/divider, border/subtle | `--nds-color-border-divider`, `-subtle` | #EBEBEB | Decorative lines inside components |
| border/default | `--nds-color-border-default` | #D1D1D1 | Outer edge of cards, tables (decorative) |
| border/strong | `--nds-color-border-strong` | #7B7B7B | Form field outlines (4.2:1) |
| border/dark | `--nds-color-border-dark` | #292929 | High-contrast edges, active field |
| border/focus | `--nds-color-border-focus` | #008751 | Keyboard focus ring |

Control outlines must reach 3:1, so use border/strong or border/dark for anything interactive, never border/default.

Actions (`--nds-color-action-{primary|secondary|tertiary}-{default|hover|pressed|disabled|text|border|subtle}`):

| Role | Default | Hover | Pressed | Text |
| --- | --- | --- | --- | --- |
| Primary | #007345 | #005C37 | #00452A | #FDFDFD |
| Secondary | #292929 | #333333 | #1C1C1C | #FDFDFD |
| Tertiary | #FAFAFA | #EBEBEB | #D1D1D1 | #1C1C1C |

Prefer the Button component over these variables.

Status (`--nds-color-status-{success|warning|info|error}-{surface|bg|border}`):

| Status | Surface (solid) | Background (panel) | Border |
| --- | --- | --- | --- |
| Success | #007345 | #E6F5EE | #99D5B8 |
| Warning | #A16207 | #FFFBEB | #FEF08A |
| Info | #235BE6 | #F4F7FE | #D5E1FA |
| Error | #D32F2F | #FFF5F5 | #FDD8D8 |

National colours (`--nds-color-static-naija-{green|red|yellow}`): #007345, #D32F2F, #CA8A04. For brand moments only, not for text. Yellow takes dark text.

Brand scale (`--nds-color-brand-50` to `-950`), Naija Green: 50 #E6F5EE, 100 #C2E7D5, 200 #99D5B9, 300 #6FBF98, 400 #3DA778, 500 #008751, 600 #007345, 700 #005C37, 800 #00452A, 900 #002F1B, 950 #001C10. Applied through action roles; rarely used directly.

## Typography

One typeface: Inter (Regular 400, Medium 500, Semi Bold 600). Stack: `var(--nds-typography-family-sans)`. Each style has four variables: `--nds-typography-<group>-<name>-size`, `-line-height`, `-weight`, `-letter-spacing`. Sizes are rem and switch at the breakpoints on their own, so pick the style, never a pixel size.

| Style | Mobile | Tablet | Desktop | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| display-large | 36/44 | 60/68 | 72/80 | 600 | Campaign headlines; rare on services |
| display-medium | 32/40 | 48/56 | 60/68 | 600 | |
| display-small | 28/36 | 40/48 | 48/56 | 600 | |
| headline-large | 26/32 | 36/44 | 40/48 | 600 | Page title (H1) |
| headline-medium | 24/32 | 30/36 | 32/40 | 600 | |
| headline-small | 22/28 | 26/32 | 28/36 | 600 | |
| title-large | 20/28 | 24/32 | 24/32 | 600 | Section heading (H2) |
| title-medium | 18/24 | 20/28 | 20/28 | 600 | Sub-section (H3), card titles |
| title-small | 18/24 | 18/24 | 18/24 | 600 | Small heading (H4) |
| body-large | 18/28 | same | same | 400 | Lead paragraph |
| body-medium | 16/24 | same | same | 400 | Default body text |
| body-small | 14/20 | same | same | 400 | Hints, table cells, metadata only |
| label-large | 16/20 | same | same | 500 | Buttons, form labels, nav |
| label-medium | 14/20 | same | same | 500 | |
| label-small | 12/16 | same | same | 500 | |
| utility-caption | 12/16 | same | same | 400 | Captions, timestamps |
| utility-overline | 12/16 | same | same | 600 | Category label above a heading; the only uppercase style |

Variants with the same sizes: title `-regular` (400); body `-emphasized` (500); label `-regular` (400) and `-emphasized` (600).

Reading rules: body is 16px; lines of 60 to 75 characters (text column about 640px); left-aligned, never centred or justified; emphasise with weight, not italics or underline; tabular figures in tables; no text inside images; must survive 200% zoom and user-set text spacing.

## Spacing, layout, grid

Spacing (`--nds-spacing-*`): 0=0, 025=2, 050=4, 075=6, 100=8, 150=12, 200=16, 250=20, 300=24, 400=32, 500=40, 600=48, 800=64, 1000=80 (px). Most layouts need only 100, 200, 300, 400.

Layout spacing (responsive):

| Variable | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| `--nds-layout-section-gap` | 48 | 64 | 96 |
| `--nds-layout-block-gap` | 24 | 32 | 48 |
| `--nds-layout-card-padding` | 16 | 24 | 24 |
| `--nds-layout-nav-height` | 56 | 64 | 72 |

Grid (`--nds-grid-columns`, `-gutter`, `-margin`, `-container-max`): mobile 4 columns, 16 gutter, 16 margin; tablet 8, 24, 32; desktop 12, 24, 64. Content never wider than 1200px, centred. The stylesheet provides `nds-container`.

Breakpoints: mobile 0-767px (reference 375x812), tablet 768-1279px, desktop 1280px and up (`--nds-breakpoint-tablet`, `--nds-breakpoint-desktop`; CSS variables cannot be used inside `@media`, so write `min-width: 768px` and `min-width: 1280px`).

Radius (`--nds-radius-*`): 025=2px panels inside cards, 050=4px cards/tables/tags, 100=8px controls and media, 200=16px large containers. Border width: thin 1px (default), thick 2px.

Targets: at least 24x24px, 44x44px for main mobile actions (menu, close); at least 8px between targets.

Motion: `--nds-motion-duration-fast|normal|slow`; respect `prefers-reduced-motion`.

## Icons

Phosphor 2.1.1, mostly Fill. 16px next to 14px text, 20px next to 16px text. Icons support words and never replace them, except search, menu, close and phone. In React, import them from the package (`Search`, `Close`, `ArrowRight`, `ArrowLeft`, `Caret`, `Check`, `Plus`, `Minus`, `ExternalLink`, `Phone`, `Mail`, `MapPin`, `Clock`, `Calendar`, `FileIcon`, `Globe`, `ShieldCheck`, `ErrorIcon`, `Exclamation`, `SortBoth`, `SortDesc`, `SocialFacebook`, `SocialInstagram`, `SocialLinkedIn`, `SocialX`, `SocialYouTube`); they are inline SVG, `aria-hidden` by default. In HTML the docs use a sprite: `<svg aria-hidden="true" focusable="false"><use href="#nds-icon-search"></use></svg>` with ids such as `nds-icon-menu`, `-close`, `-caret`, `-arrow-right`, `-external-link`, `-plus-small`, `-minus-small`, `-check`, `-info`, `-success`, `-warning`, `-error`, `-spinner`, `-phone`, `-mail`, `-map-pin`, `-clock`, `-calendar`, `-file`, `-download`, `-copy`, `-globe`, `-shield-check`. Do not add icons from other sets.

## Coat of arms (official work only)

Six approved versions; Full colour is the default and the only one allowed in the masthead. Never recolour, stretch, crop, rotate, outline, animate, add effects, or place on a photo. Minimum height 32px on screens; masthead 40px mobile, 56px desktop (the lockup renders 66x56). Not for favicons. Alt text "Coat of arms of Nigeria", or empty alt when it shares a home link with the organisation name. Use only the files from design.gov.ng/foundations/coat-of-arms/.
