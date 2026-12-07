# NDS components

35 components and 3 patterns. Each has a docs page at `https://design.gov.ng/components/<slug>/` with a live example, a Code tab (HTML, WordPress, React), a property table, do and don't, copy rules and accessibility notes. Read that page when you can reach it.

HTML uses BEM: `nds-<block>`, `nds-<block>__<element>`, `nds-<block>--<modifier>`. The React components render the same markup. Utilities in the stylesheet: `nds-container`, `nds-sr-only`.

## Docs and package differ: trust the types

Checked against `@nigerian-design-system/react` 1.1.0. Open `dist/index.d.ts` for the full shape before use.

| Component | Docs site shows | Package 1.1.0 actually takes |
| --- | --- | --- |
| TextInput | `label`, `hint`, `type="phone"` | `id` and `name` required; `fieldType: 'text' \| 'phone' \| 'search'`; `errorMessage`; `optional` |
| Select, Textarea | `label`, `hint` | `id` and `name` required; `errorMessage`; `optional` |
| DateInput | `type="typed"` | `mode: 'typed' \| 'picker'`; `fieldId` and `hintId` required; per-part ids, names, values, `invalidDay/Month/Year` |
| Accordion | `title`, `content`, `open`, `onToggle` | also requires `triggerId` and `panelId` |
| Tabs | `label`, `tabs`, `selected` | `idPrefix` required; `selectedIndex`; `variant: 'default' \| 'more' \| 'stacked'` |
| Modal | `title`, `confirmLabel`, `showCancel`, children | `body` required; `open`, `titleRow`, `titleless`, `footerActions` as nodes |
| DataTable | `caption`, `sortBy` | `caption` and `captionId` required; `rows` |
| FileUpload | `label`, `hint`, `accept` | `inputId`, `name`, `hintId` required; `state`, `fileName`, `errorMessage` |
| Card | `image={{src, alt, ratio}}` | flat `imageSrc`, `imageAlt`, `imageRatio`; `headingLevel` |
| Breadcrumb | `collapse`, `mobile` | `collapsed`, `collapsedHiddenItems`, `mobileParent` |
| Footer | `organisation`, `groups` props | one `data` object (organisation, groups, legal, copyright); `layout`; `size: 'lg' \| 'xl' \| '2xl'` |
| Stepper | `steps` array, `currentStep` | `layout` and `label` required; `steps` is a node; `progress`, `currentLabel`, `explainer` |
| Checkbox, Radio | `label`, `name`, `value` | `id` required; wrap in `CheckboxGroup` / `RadioGroup` (`legend`, `hint`, `errorMessage`) |
| Header | marked "unreleased" on the docs page | exported and usable; see below |

Not exported by the React kit (HTML or core only): the FAQ, Meet the leadership and Office location patterns, and a person card. Compose them from Accordion, Card, ContactBlock and Tabs.

## Page chrome

**Banner** (`nds-banner`; `Banner`). `type="official"` is the masthead strip that marks a government site: required at the top of every official page, forbidden on concept work. Extra props for it: `short`, `knowHref`/`knowText`, `phoneHref`/`phoneText`, `emailHref`/`emailText`. `type="site-wide"` (default) is a dismissible announcement: `message` (90 characters at most on mobile), `linkText` + `linkHref`. It is a `<section aria-label="Site announcement">` before the header; do not give it `role="alert"`.

**Header** (`nds-header`; `Header`, plus `HeaderNavigationDesktop`, `HeaderNavigationMobile`, `HeaderSearchTrigger`). `device: 'desktop' | 'mobile'`; `organisation={{ type, name }}`; `navigationItems=[{ label, href, current }, { label, subMenu: { type: 'list' | 'rich', links } }]`; `showSearch`; `showReportGov` (links to ReportGov, default https://reportgov.ng/). Mobile: `mobileMenu: 'drill-down' | 'dropdown'`. `device` is a prop, not a media query, so render by viewport yourself (for example a `matchMedia` hook at 768px, with the mobile header as the server default). Sub-menus flatten on mobile in 1.1.0.

**Lockup** (`nds-lockup`; `Lockup`). The coat of arms plus organisation name. `type: 'ministry' | 'agency' | 'logo-with-name' | 'seal-name' | 'government-service'`; `name` is the official name without "Federal Ministry of" for ministries; `homeLabel` required (accessible name of the home link); `coatOfArmsSrc`. Official work only.

**Footer** (`nds-footer`; `Footer`). Layouts `columns` (default), `split`, `compact`, `two-tone`; one layout per site. Up to 4 groups of up to 6 links. Legal row must include privacy, accessibility and cookie settings (`{ type: 'cookie-settings', label }`). Official social accounts only.

**Breadcrumb** (`nds-breadcrumb`; `Breadcrumb`). `items=[{ text, href }]` from Home to parent, `current` as text. `<nav aria-label="Breadcrumb">` with an `<ol>`; current item has `aria-current="page"`.

**LanguageSwitcher** (`nds-language-switcher`). `current: 'en' | 'ha' | 'ig' | 'yo'`; list only languages the site really has, English first. Each link carries `lang` and `hreflang`.

**CookieBanner** (`nds-cookie`; `CookieBanner`). `privacyHref`, `onAccept`, `onReject` required; `placement: 'bottom-right' | 'bottom-left'`. Only Accept enables non-essential cookies. Reject must be as easy as Accept.

**SearchField** (`nds-text-input--search`; `SearchField`). `<form role="search">`, real label (visually hidden in the header), real submit button with `aria-label="Search"`. The only field allowed a placeholder.

## Actions and navigation

**Button** (`nds-button nds-button--{variant} nds-button--{size}`; `Button`). `variant: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'special'`; `size: 'sm' | 'md'`; `icon={<ArrowRight />}`; pass `href` to render a link styled as a button. `special` is only for ReportGov in the masthead. One primary per page; 12px between buttons; desktop right-aligned with primary last; mobile stacked with primary first. Avoid `disabled`: keep it enabled and show errors on submit. Icon-only buttons need an accessible name.

**Link** (`nds-link nds-link--{sm|md|lg}`; `Link`). Always underlined. If it opens a new tab, say so in the text and add `rel="noopener noreferrer"`.

**Pagination** (`nds-pagination`; `Pagination`). `currentPage`, `totalPages`, `hrefTemplate="?page={n}"`, `type: 'numbered' | 'prev-next' | 'table'`. Hide it when there is one page. Page lives in the URL.

**Tabs** (`nds-tabs`; `Tabs`). 2 to 5 tabs; each panel starts with a heading repeating its label. `role="tablist"`, roving tabindex, arrow keys. Not for steps in a process (use Stepper) or for navigation between pages.

**Stepper** (`nds-stepper nds-stepper--{inline|stacked|vertical|compact}`; `Stepper`). 3 to 5 steps; `compact` for mobile progress. An `<ol>`; current step has `aria-current="step"`; done steps start with visually hidden "Completed:".

## Forms

Shared contract (docs page "form-field"): every field has a visible label with no colon, `for` matching the input `id`; hint and error linked with `aria-describedby`; `aria-invalid="true"` in error; required fields show a red asterisk hidden from screen readers plus the native `required`; optional fields say "(optional)". Errors appear after a failed submit, in place of the hint, with visually hidden "Error:". No placeholders. Field outline is border/strong; active field is a 2px border/dark.

- **TextInput** (`nds-text-input`). `fieldType="phone"` adds a fixed +234 prefix so people type 10 digits. Set `autoComplete` (given-name, family-name, email, tel-national).
- **Textarea** (`nds-textarea`). 5 rows by default; state any character limit in the hint.
- **Select** (`nds-select`; `Select`, `SelectDropdown`). First option "Select a ..." with empty value. Native control on phones. For long lists use ComboBox.
- **ComboBox** (`nds-combo-box`; `ComboBox`). For long lists such as the 774 LGAs. WAI-ARIA combobox pattern; announce match count in a polite live region; only listed values accepted.
- **Checkbox / Radio** (`nds-checkbox`, `nds-radio`; with `CheckboxGroup`, `RadioGroup`). Group in a `<fieldset>` with a `<legend>` that is the question; one option per line; whole label clickable.
- **Toggle** (`nds-toggle`; `Toggle`). `role="switch"`; for settings that save immediately, never inside a form with a submit button.
- **DateInput** (`nds-date-input`). Typed mode: three numeric text boxes (day, month, year) in a fieldset, with a hint example like "For example, 27 3 2007". Use typed for memorable dates (birth), picker for booking.
- **InputGroup** (`nds-input-group`; `InputGroup`). Related fields under one legend, such as first, middle and last name; stacked.
- **FileUpload** (`nds-file-upload`; `FileUpload`). Real `<input type="file">`; state types and size limit in the hint ("PDF, JPG or PNG. Maximum 5MB."); announce the chosen file in a live region.
- **ErrorSummary** (`nds-error-summary`; `ErrorSummary`). `errors=[{ href: '#field-id', text }]` in field order, title "There is a problem". After a failed submit: render it at the top of `<main>`, move focus to it (`role="alert"`, `tabindex="-1"`), and prefix the page `<title>` with "Error: ".

## Content and feedback

- **Alert** (`nds-alert nds-alert--{info|success|warning|error}`; `Alert`). In-page message: `status`, `title`, `message`, `layout: 'default' | 'compact'`, `reference` for a reference number people should note. Say what to do next.
- **Toast** (`nds-toast`; `Toast`). Brief confirmation: `state`, `title`, `message`, `onClose`. `role="status"` for success and info, `role="alert"` for warning and error. Never for anything the person must act on.
- **Modal** (`nds-modal`; `Modal`). Native `<dialog>` with `showModal()`; `type: 'dialog' | 'alert'`. Main action is never "OK". Escape closes and never confirms. Secondary and tertiary buttons only.
- **Badge** (`nds-badge`; `Badge`). Status in one or two words: `variant: 'neutral' | 'info' | 'success' | 'warning' | 'error'`, `type: standard | dismissible | numeric`. Same variant for the same status everywhere.
- **Accordion** (`nds-accordion`; `Accordion`). Header is a `<button aria-expanded aria-controls>` inside a heading at the right level (`headingLevel`, default 3). Several panels may be open at once.
- **Card** (`nds-card`; `Card`). One self-contained item. With `href` the whole card is one link; static cards may carry one link or 1 to 2 buttons instead.
- **DataTable** (`nds-data-table`; `DataTable`). Real `<table>` with a caption, `th scope`; scrolls sideways on mobile inside a focusable region. Offer a download for tables over about 50 rows. Not `role="grid"`.
- **KeyFigures** (`nds-key-figures`; `KeyFigures`). A row of headline numbers with labels and a dated `source`. Count-up animation switches off under reduced motion.
- **ContactBlock** (`nds-contact-block`; `ContactBlock`). `<address>` with `mailto:` and `tel:` links, up to 3 phones and 3 addresses, opening hours in plain words.
- **VideoEmbed** (`nds-video-embed`; `VideoEmbed`). `preload="none"` with a poster so only the poster counts toward page weight; captions track and a transcript link for speech.

## Patterns (HTML docs only)

- **FAQ** (`/patterns/faq/`): questions grouped by topic, using Tabs for topics and Accordions for answers.
- **Meet the leadership** (`/patterns/meet-the-leadership/`): 3 or 4 people cards on the home page, with a "View all" page that has search.
- **Office location** (`/patterns/office-location/`): written address first, optional map, always a directions link that says it opens in a new tab.

## Building a transaction with these parts

Start page (what it is, who can use it, what you need, time and cost in naira, one primary "Start" button) → one question per page (Stepper compact on mobile, a back link, a single primary "Continue") → check your answers (summary with "Change" links) → declaration and "Send application" → confirmation (success Alert with the `reference`, what happens next, how long it takes).
