# VK — Style Reference
> A product design studio whose site reads like a calm editorial page interrupted by loud pixel art. A white canvas holds cool blue-black ink (`#0f151d`), soft lilac-grey surfaces and one accent yellow (`#f5b900`) for the main call to action. Headlines are set in Instrument Sans and split into two tones: slate for the setup, ink for the payoff. The interface stays quiet and neutral, with rectangular buttons, small 4px corners and no decoration, so that all the colour comes from the work: saturated pixel characters, pixel patterns and real product screens, shown in a tight mosaic of tiles.

**Theme:** light

**Basis:** Measured from the VK home page mockup and its image assets. The document structure began from an ElevenLabs reference, but its visual identity does not carry over (see "Changes from the starting template").

Each value below is marked **measured** (sampled from the mockup or assets) or **derived** (not visible in the mockup, chosen to fit the system; review these as real screens need them).

## Tokens — Colors

### Interface

Updated 2026-12-13 from the VK Studio Figma file (frame "VK – Your agent-ready product ecosystem"). Values marked **figma** are copied from it.

| Name | Value | Token | Source | Role |
|---|---|---|---|---|
| accent | `#f5b900` | `--color-accent` | figma | Primary button fill, current step chip |
| accent hover | `#e0a900` | `--color-accent-hover` | derived | Primary button hover |
| primary | `#0f151d` | `--color-primary` | figma | Dark fills, skip link |
| primary hover | `#262d37` | `--color-primary-hover` | derived | Dark fill hover |
| ink | `#0f151d` | `--color-ink` | figma | Headline payoff, text on accent |
| ink soft | `#434e62` | `--color-ink-soft` | figma | Nav links, outline button text, hero pill |
| slate | `#67748d` | `--color-slate` | figma | Headline setup, hero lead, audit subtitle |
| body | `#3d4552` | `--color-body` | figma | Footer and running text |
| muted | `#5f6879` | `--color-muted` | figma | Captions, labels, inactive steps, statements |
| hairline | `#dcdae3` | `--color-hairline` | figma | Outline buttons, audit link, process grid lines |
| hairline warm | `#dedbd5` | `--color-hairline-warm` | figma | Footer top border |
| grid line | `#dbd8e8` | `--color-grid-line` | figma | Lines in the offer panel grid |
| canvas | `#ffffff` | `--color-canvas` | figma | Page background |
| surface tint | `#f1f0f6` | `--color-surface-tint` | figma | Offer panel, hero pill, avatar chip, play tile |
| surface paper | `#eeedf4` | `--color-surface-paper` | figma | Footer, media cells, inactive chips |
| surface photo | `#ebe8e1` | `--color-surface-photo` | figma | Behind portraits |
| surface card | `#ffffff` | `--color-surface-card` | figma | Offer strip |
| surface dark | `#0f151d` → `#242b33` | `--color-surface-dark`, `--color-surface-dark-end` | figma | Problem section gradient, top to bottom |
| surface dark raised | `#2e333b` | `--color-surface-dark-raised` | figma | Cards on the dark gradient |
| on dark muted | `#cac9d2` | `--color-on-dark-muted` | figma | Text on the dark gradient |
| surface map | `#1a1d1b` | `--color-surface-map` | measured | Typing tile. Ingrid's dark map colour |
| on primary | `#ffffff` | `--color-on-primary` | figma | Text on ink |

Radii from the same file: 8px (`--radius-sm`, cards, chips, offer strip), 12px (`--radius-md`, buttons, audit link), 16px (`--radius-lg`, offer panel), 24px (`--radius-xl`, avatar chip).

### Pixel palette

Accent colours live in the artwork. Use them in pixel art and avatars, and not for interface elements such as buttons, links or text.

| Name | Value | Token | Source |
|---|---|---|---|
| pixel red | `#fd2405` | `--color-pixel-red` | measured |
| pixel orange | `#fd8905` | `--color-pixel-orange` | measured |
| pixel amber | `#fca808` | `--color-pixel-amber` | measured |
| pixel yellow | `#fcca0b` | `--color-pixel-yellow` | measured |
| pixel coral | `#ff6272` | `--color-pixel-coral` | measured |
| pixel pink | `#ffa7ef` | `--color-pixel-pink` | measured |
| pixel green | `#0a8941` | `--color-pixel-green` | measured |
| pixel blue | `#3327e9` | `--color-pixel-blue` | measured |
| pixel charcoal | `#313131` | `--color-pixel-charcoal` | measured |
| pixel stone | `#a9a996` | `--color-pixel-stone` | measured |
| pixel sand | `#dadac3` | `--color-pixel-sand` | measured |

### Avatar backgrounds

| Name | Value | Token | Source |
|---|---|---|---|
| avatar blue | `#0984d8` | `--color-avatar-blue` | measured |
| avatar orange | `#f86f05` | `--color-avatar-orange` | measured |
| avatar green | `#088030` | `--color-avatar-green` | measured |

### Semantic

| Name | Value | Token | Source |
|---|---|---|---|
| error | `#d92a00` | `--color-semantic-error` | measured from the product imagery |
| success | `#0a8941` | `--color-semantic-success` | derived from pixel green |

## Tokens — Typography

Instrument Sans is the one typeface for headlines and interface text.

### 'Instrument Sans', system-ui, sans-serif · `--font-display`
- **Weight:** 400
- **Letter spacing:** -5% (`--tracking-display`), on every display title
- **Role:** Big, important titles only: page titles, section titles and the closing call to action. Everything smaller uses the UI style

### 'Instrument Sans', system-ui, sans-serif · `--font-ui`
- **Weights:** 400, 500
- **Letter spacing:** -2% (`--tracking-ui`)
- **Role:** The default for everything else, including card titles, testimonials, stats, article titles and subheadings

### 'Geist Mono', ui-monospace, Consolas, monospace · `--font-mono`

- **Weight:** 400
- **Role:** Typed code and documents inside work tiles only, never for site interface text

### Type Scale

| Role | Font | Size | Line Height | Letter Spacing | Source | Token |
|---|---|---|---|---|---|---|
| display-mega | display | 70px | 1.08 | -2% | measured | `--text-display-mega` |
| display-xl | display | 48px | 1.12 | -2% | derived | `--text-display-xl` |
| display-lg | display | 36px | 1.17 | -2% | derived | `--text-display-lg` |
| heading-xl | ui 400 | 48px | 1.12 | 0 | derived | `--text-heading-xl` |
| heading-lg | ui 400 | 32px | 1.2 | 0 | derived | `--text-heading-lg` |
| heading-md | ui 500 | 24px | 1.25 | 0 | derived | `--text-heading-md` |
| title-md | ui 500 | 20px | 1.35 | 0 | derived | `--text-title-md` |
| title-sm | ui 500 | 18px | 1.44 | 0 | derived | `--text-title-sm` |
| body-md | ui 400 | 16px | 1.5 | 0 | derived | `--text-body-md` |
| body-sm | ui 400 | 15px | 1.47 | 0 | derived | `--text-body-sm` |
| caption | ui 400 | 14px | 1.5 | 0 | derived | `--text-caption` |
| button | ui 400 | 15px | 1 | 0 | measured | `--text-button` |
| nav-link | ui 400 | 14px | 1.4 | 0 | measured | `--text-nav-link` |

### Two-tone headline

The hero headline is one sentence in two colours: the setup in `--color-slate`, the payoff in `--color-ink`. Slate on canvas is about 3:1 contrast, which is acceptable only at large display sizes.

## Tokens — Spacing & Shapes

**Density:** airy page rhythm around a tight image mosaic.

### Spacing Scale

| Name | Value | Token |
|---|---|---|
| xxs | 4px | `--spacing-xxs` |
| xs | 8px | `--spacing-xs` |
| sm | 12px | `--spacing-sm` |
| base | 16px | `--spacing-base` |
| md | 20px | `--spacing-md` |
| lg | 24px | `--spacing-lg` |
| xl | 32px | `--spacing-xl` |
| xxl | 40px | `--spacing-xxl` |
| section | 144px | `--spacing-section` |

### Border Radius

| Name | Value | Token | Use |
|---|---|---|---|
| none | 0px | `--radius-none` | Pixel art edges |
| default | 4px | `--radius-default` | Everything rounded: buttons, tiles, cards, inputs, chips, banners |
| full | 9999px | `--radius-full` | Avatars only |

4px is the only corner radius. Circles are for avatars, and buttons are never pills. Image files should not have rounded corners built in, because they would show through a 4px tile.

### Layout

- **Max content width:** 1412px, centred
- **Nav height:** 88px, with 40px side margins
- **Hero:** centred text, with 123px between the nav and the headline, 24px between headline and lead, and 32px between lead and buttons
- **Hero to mosaic:** 40px
- **Tile gap:** 16px. The mockup uses about 16px between columns and 22px between rows; this system uses one value for both

## Components

### top nav
- **background:** transparent over `{colors.canvas}`
- **text:** `{colors.ink}`, `{typography.nav-link}`
- **layout:** logo left, links in the middle with 72px between them, button right, spaced evenly with `space-between`
- **height:** 88px

### button primary
- **background:** `{colors.primary}`, hover `{colors.primary-hover}`
- **text:** `{colors.on-primary}`, `{typography.button}`
- **rounded:** `{rounded.default}`
- **height:** 44px
- **padding:** 0 24px

### button primary small
- Same as button primary, for the nav
- **rounded:** `{rounded.default}`
- **height:** 38px
- **padding:** 0 16px

### button outline
- **background:** transparent
- **border:** 1px solid `{colors.ink}`
- **text:** `{colors.ink}`, `{typography.button}`
- **rounded:** `{rounded.default}`
- **height:** 44px
- **padding:** 0 24px

### button row
- Buttons sit side by side, centred, with an 8px gap

### hero headline
- **typography:** `{typography.display-mega}`
- **layout:** centred, on two lines: the setup, then the payoff. It only wraps further on phones
- **colour:** two-tone, as described above

### hero lead
- One centred sentence under the headline saying what VK does, at most 560px wide with balanced lines
- **typography:** `{typography.title-md}` in `{colors.muted}`, `{typography.body-md}` on phones

### avatar chip
- Sits inline at the end of a headline
- **background:** `{colors.surface-paper}`
- **rounded:** `{rounded.default}`
- **padding:** 4px
- **contents:** three 50px circular portraits on avatar blue, orange and green, with a 2px gap

### work mosaic
- Four image tiles in a 1412px grid, built from three columns in the ratio `575 : 539 : 266`
- **Left:** one tall tile spanning both rows
- **Top right:** a wide tile, then a square tile
- **Bottom right:** one wide tile spanning the middle and right columns
- **Row height:** about 265px each

### image tile
- **rounded:** `{rounded.default}`
- **overflow:** hidden, with no border or shadow
- **background:** matches the image's own background, so artwork blends into the tile

### brand tile
- A muted looping recording on a dark tile, with the client's white logo centred on top at 52% of the tile width
- The logo is a separate image, so it stays sharp at any tile size

### typing tile
- A document typed line by line in Geist Mono, 13px (12px on phones), on `{colors.surface-map}`. The view scrolls to follow the caret, then the tile fades and starts again
- Tokens turn blue when finished. Colour codes take their own colour when finished, gain a small swatch and recolour their token. A colour too dark to read keeps the light text
- Text and syntax colours belong to the project being shown, so they live with the tile and are not VK tokens
- Typing pauses off screen. People who prefer reduced motion see the finished text, with no caret or scrolling

### Site components, beyond the mockup (derived)
These were designed to extend the home page style across the full site.

- **section heading:** `{typography.display-xl}`, two-tone. `{typography.display-lg}` on phones
- **interior page hero:** centred, `{typography.display-mega}`, two-tone. Legal pages and articles use `{typography.display-xl}`
- **feature tile:** `{colors.surface-paper}` fill, `{rounded.default}`, 32px padding, `{typography.heading-md}` title
- **stat:** 1px `{colors.hairline}` top rule, `{typography.heading-xl}` value, `{typography.caption}` label in `{colors.muted}`
- **process step:** 1px `{colors.ink}` top rule, numbered, `{typography.title-md}` title
- **testimonial:** `{colors.surface-paper}` fill, `{rounded.default}`, `{typography.heading-lg}` quote
- **FAQ:** native disclosure rows split by `{colors.hairline}`, `{typography.title-sm}` question
- **CTA band:** `{colors.surface-dark}` fill, `{rounded.default}`, `{typography.display-xl}`, with white filled and white outline buttons
- **image placeholder:** `{colors.surface-paper}` fill or `{colors.surface-dark}` for dark images, `{rounded.default}`, caption text
- **text input:** `{colors.surface-card}` fill, 1px `{colors.hairline}` border, `{rounded.default}`, at least 44px tall. Errors use `{colors.semantic-error}`
- **cookie banner:** `{colors.surface-card}` fill, fixed to the lower right. Accept and Reject must have the same size and style
- **footer:** `{colors.canvas}` fill, 1px `{colors.hairline}` top rule, `{colors.body}` text, `{typography.body-sm}`

### Loading states (derived)
- **page navigation:** 2px `{colors.ink}` progress bar across the top of the window
- **image tiles:** `{colors.surface-paper}` pulse until the image loads, then a short fade in
- **lists:** `{colors.surface-paper}` skeleton shapes matching the content that is loading
- **buttons:** spinner beside the label with `aria-busy`, and the button keeps its size
- **motion:** pulses and the progress animation stop for people who prefer reduced motion

### Placeholder content
Anything in `[square brackets]` must be replaced before launch. Testimonials, client names and results stay bracketed until real ones exist, so nothing invented can go live.

## Imagery

The work provides all of the colour. There are three kinds of image.

### Pixel characters
Hard-edged pixel figures with simple white-and-charcoal eyes, on `{colors.surface-paper}`. Colour shifts across each figure in stepped bands, never smooth gradients. Scale with `image-rendering: pixelated` so edges stay crisp.

### Pixel patterns
Full-bleed repeating pixel motifs built from the VK arrow shape, using stone, sand, black and charcoal, with a diagonal run of hot orange-to-pink keys.

### Product screens
Real interfaces shown in context: on a dark `{colors.surface-dark}` frame or over a satellite photograph. The product UI inside an image keeps its own styling and does not need to follow these tokens.

### Product recordings
Use muted, looping video instead of GIF, as WebM with an MP4 fallback and a still poster. A recording plays only while on screen, and shows the poster with controls for people who prefer reduced motion.

Show a recording inset over a full-bleed backdrop chosen for the project, with no border or shadow on the window. The window takes 77% of the stage width, 11.8% from the top, leaving slightly more backdrop below than above. In small spaces, use a 4:3 stage with the window at 84% of the width.

## Motion

Motion is quick and quiet. It explains where things come from and where they go, and never decorates.

| Token | Value | Use |
|---|---|---|
| `--motion-open` | 200ms | Dropdowns, popovers and page transitions opening |
| `--motion-close` | 160ms | Every exit, 20% shorter than its opening |
| `--motion-stagger` | 30ms | Delay between list rows |
| `--motion-press` | 100ms | Button press |
| `--ease-in-out` | cubic-bezier(0.45, 0, 0.55, 1) | All popup elements, in and out |
| `--press-scale` | 0.97 | Buttons on press |
| `--popover-scale` | 0.95 | Popover starting scale |

### Rules
- Popup elements ease in and ease out.
- Dropdowns open in 200ms.
- List rows stagger by 30ms.
- Buttons scale to 0.97 on press.
- Details settle like notifications: they drop into place one after another, staggered by 30ms.
- Popovers start at 0.95 scale.
- Popovers grow out of their trigger and shrink back into it.
- Exits are 20% shorter than openings.
- An object that appears on more than one page keeps the same `view-transition-name`, the web's version of a shared `layoutId`, so it moves between pages instead of being replaced.

### Where it applies
- **mobile menu:** a dropdown that grows from the menu button, with its links staggered
- **cookie banner:** a popover that grows from the Cookie settings button, or from its own corner on first visit, and shrinks back on close. Its options stagger in
- **work filter:** cards stagger in after each filter change
- **case studies:** project facts and stats settle in when they come into view, and FAQ answers settle in when opened
- **project media:** each project's recording shares `project-<name>` between its card and its case study
- **reduced motion:** all of the above is skipped, and pages change without a transition

## Do's and Don'ts

### Do
- Keep page surfaces on `--color-canvas`.
- Let imagery carry the colour.
- Split hero headlines into slate and ink.
- Match tile backgrounds to the image's own background.
- Mix pixel art and product screens in the mosaic.
- Save the display style for big, important titles.

### Don't
- Don't use pill buttons, gradient orbs or atmospheric gradients.
- Don't use pixel palette colours for interface elements.
- Don't use `--color-slate` for small text; use `--color-muted`.
- Don't add borders or shadows to image tiles.
- Don't smooth or blur pixel art.

## Responsive

The mockup is desktop only, so this section is derived.

- **Below 1492px:** content narrows with 40px side margins, and the mosaic scales proportionally.
- **Below 1024px:** headline drops to `display-xl`. The mosaic becomes two columns.
- **Below 760px:** headline drops to `display-lg`, side margins become 20px, buttons stay side by side where they fit, and the mosaic becomes one column.

## Changes from the starting template

| Area | Template | VK |
|---|---|---|
| Canvas | Neutral `#f5f5f5` | Warm `#f5f3f1` |
| Ink | Warm `#0c0a09` | Cool `#0f151d` |
| Display type | Licensed face, weight 300 | Instrument Sans, weight 400, -5% spacing, two-tone, big titles only |
| UI type | Inter | Instrument Sans |
| Buttons | Pills, 40px | Rectangles with 4px corners, 44px and 38px |
| Colour source | Pastel gradient orbs | Pixel art and product imagery |
| Corner radius | 16 to 24px, and pills | 4px |
| Max width | 1200px | 1412px |
| Removed | Voice rows, waveform cards, pricing cards, testimonial cards | Not relevant to VK |
