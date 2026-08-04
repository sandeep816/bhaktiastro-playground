# Design System Foundation

## Document status

- **Foundation milestone:** P1.3 — Design System Foundation
- **Implementation milestone:** P1.4 — Implemented
- **Primitive milestone:** P1.5 — Implemented
- **Scope:** Product-wide visual, interaction, accessibility, and naming rules
- **Applies to:** Dashboard, Panchang, Kundali, Matchmaking, Prediction,
  Reports, validation tools, Settings, and future SaaS screens
- **Next task:** BhaktiAstro Engine API Contract Specification

This document is the normative design-system foundation for BhaktiAstro
Playground. It expands the experience rules in
[UI Guidelines](UI_GUIDELINES.md) and the ownership model in
[Component Architecture](COMPONENTS.md). It defines intent and contracts, not
application code.

The current application implements the approved foundation as CSS custom
properties with Tailwind 4 mappings and system-preference light/dark values.
P1.5 adds a bounded set of project-owned, native-first primitives without a
third-party component library, icon library, theme switcher, or font loader.

## 1. Design principles

1. **Clarity before decoration.** Every visual choice must improve orientation,
   comprehension, or task completion. Ornament never competes with content.
2. **Data readability.** Astrological and technical data require stable labels,
   alignment, hierarchy, precision, and units. Dense information must remain
   scannable.
3. **Calm visual hierarchy.** Use spacing, typography, and surface hierarchy
   before color, shadow, or animation. A screen should feel composed rather
   than loud.
4. **Accessible contrast.** All text, controls, focus indicators, status
   treatments, and meaningful graphics must meet the defined accessibility
   target in every supported theme.
5. **Deterministic behavior.** The same component state must look and behave
   consistently across modules. Similar visual treatments must not produce
   different interactions.
6. **Reusable patterns.** Foundations and components describe product roles,
   not one page or module. Domain-specific styling is introduced only when it
   expresses a documented domain concept.
7. **Responsive first.** Begin with content priority and narrow containers,
   then enhance layout as space becomes available.
8. **Progressive disclosure.** Show the decision-relevant summary first and
   make advanced settings, evidence, and raw detail deliberately discoverable.
9. **Technical status is separate from astrology meaning.** Success, warning,
   error, and information colors describe system or validation state. They do
   not automatically describe favorable or unfavorable astrological meaning.
10. **Never communicate by color alone.** Pair color with text, iconography,
    shape, pattern, position, or another programmatically available cue.
11. **Privacy is visible.** Interfaces handling birth or account data must
    explain purpose, persistence, and consequences at the point of use.
12. **Restraint creates trust.** Avoid visual trends that reduce durability or
    legibility, including pervasive glass effects, glow, heavy gradients, and
    excessive rounding.

## 2. Brand and visual personality

### Product personality

BhaktiAstro Playground is:

- thoughtful rather than mystical;
- precise rather than clinical;
- spiritually aware rather than ornamental;
- premium rather than luxurious;
- confident rather than absolute;
- modern rather than trend-led;
- welcoming to beginners without hiding technical depth.

### Visual mood

The core mood is a quiet, dependable workspace with moments of warm emphasis.
Neutral stone and slate surfaces provide clarity. Deep indigo or midnight blue
provides authority and focus. A muted saffron-gold accent provides restrained
spiritual warmth.

Spiritual identity should come through balance, language, measured symbolism,
and considered use of gold—not temple-pattern backgrounds, religious
ornamentation, glowing astrology imagery, or saturated saffron across large
surfaces.

### Tone and emotional qualities

The interface should feel calm, credible, respectful, grounded, and curious. It
must be credible enough for:

- internal engineering and validation tools;
- professional astrology reports;
- client demonstrations;
- future commercial SaaS workflows.

Technical reliability takes visual precedence over spiritual expression when
the two compete. Spiritual cues may establish character; they must never
obscure values, labels, validation, provenance, or interactive state.

## 3. Color system

### Approved direction

The approved direction is:

- **Primary:** deep indigo to midnight blue;
- **Accent:** muted saffron-gold used sparingly;
- **Neutrals:** balanced stone/slate surfaces;
- **Technical statuses:** green, amber, red, and blue;
- **Data series:** a controlled, color-blind-aware categorical palette.

Exact hex values are intentionally **not frozen in P1.3**. P1.4 must select an
initial primitive palette, test it in both themes, and record the approved
values. Semantic roles below are approved now.

### Semantic roles

| Role                   | Purpose                           | Appropriate use                                | Prohibited use                                 | Contrast expectation                         |
| ---------------------- | --------------------------------- | ---------------------------------------------- | ---------------------------------------------- | -------------------------------------------- |
| `background`           | Base application canvas           | Page and shell background                      | Interactive state or data meaning              | Foreground text meets WCAG AA                |
| `foreground`           | Default high-emphasis content     | Body text, headings, primary values            | Disabled or secondary content                  | 4.5:1 for normal text                        |
| `surface`              | Primary content plane             | Cards, panels, table containers                | Implying elevation without context             | Surface content meets WCAG AA                |
| `surface-elevated`     | Content above the base plane      | Popovers, menus, raised panels                 | Every card or decorative layering              | Clear boundary in both themes                |
| `surface-muted`        | Low-emphasis grouping             | Secondary regions, read-only groups            | Disabled state by color alone                  | Muted content remains readable               |
| `primary`              | Main product action and focus     | Primary action, selected emphasis, key links   | Large decorative areas or astrology meaning    | 4.5:1 with primary foreground                |
| `primary-foreground`   | Content on primary                | Primary button text and icons                  | Text on unrelated colors                       | 4.5:1 on primary                             |
| `secondary`            | Lower-emphasis action or surface  | Secondary controls and selected filters        | Competing with the primary action              | 4.5:1 with secondary foreground              |
| `secondary-foreground` | Content on secondary              | Secondary button text and icons                | General muted copy                             | 4.5:1 on secondary                           |
| `accent`               | Restrained warmth and emphasis    | Small highlights, premium cues, active detail  | Large backgrounds, all CTAs, warning state     | 3:1 for meaningful graphics; paired text AA  |
| `accent-foreground`    | Content on accent                 | Text or icons on accent fills                  | General foreground replacement                 | 4.5:1 on accent                              |
| `border`               | Default structural separation     | Cards, tables, grouped content                 | Primary hierarchy by itself                    | Visible at 1px in both themes                |
| `input`                | Form-control boundary             | Inputs, selects, editable regions              | Error or focus without another cue             | Clear against adjacent surface               |
| `focus-ring`           | Keyboard focus                    | All interactive focus-visible states           | Selection, validation, decoration              | At least 3:1 against adjacent colors         |
| `text-muted`           | Secondary supporting content      | Descriptions, metadata, helper text            | Essential instructions or errors               | 4.5:1 at normal text size                    |
| `text-subtle`          | Tertiary nonessential content     | Timestamps, low-priority annotations           | Labels, placeholders carrying requirements     | 4.5:1 where text is required to read         |
| `success`              | Confirmed technical success       | Saved, valid, completed, connected             | Favorable astrology or high compatibility      | AA text; 3:1 non-text boundary               |
| `warning`              | Technical caution                 | Incomplete, uncertain, expiring, review needed | Difficult prediction or low score by default   | AA text; never color-only                    |
| `error`                | Failed or invalid technical state | Validation error, destructive outcome, failure | Unfavorable astrology or fear-based emphasis   | AA text; never color-only                    |
| `information`          | Neutral system information        | Guidance, processing detail, new information   | Generic decoration or selected state           | AA text; never color-only                    |
| `chart-series-*`       | Distinct data categories          | Series, groups, comparative datasets           | Universal good/bad meaning or technical status | 3:1 where boundaries convey meaning; labeled |

### Light-mode intent

- `background` is a quiet, warm-neutral near-white rather than stark white.
- `surface` is clean and only slightly separated from the background.
- `surface-elevated` may be lighter with a border and restrained shadow.
- `foreground` is deep slate, not pure black.
- Primary indigo carries actions and selection.
- Gold accent is low-area and never substitutes for warning amber.
- Borders are visible without making every region look boxed.
- Status colors use deeper tones for icons and text with pale supporting fills.

### Dark-mode intent

- `background` is deep neutral slate with a subtle indigo bias, not pure black.
- `surface` and `surface-elevated` become progressively lighter in perceived
  luminance; shadow alone is insufficient.
- `foreground` is soft near-white to reduce glare.
- Primary indigo shifts lighter and less saturated to retain contrast.
- Gold accent shifts away from muddy brown and avoids neon brightness.
- Borders become lighter and lower-opacity but remain perceptible.
- Status colors are remapped, not mechanically inverted.
- Chart colors are retested against every dark surface.

### Color governance

- Technical status colors and astrology interpretation colors are separate
  namespaces and legends.
- A planet, sign, house, score band, or prediction type receives a stable color
  only after the meaning and cross-module reuse are documented.
- Favorable/unfavorable meaning is never inferred from green/red by default.
- Any color added to a data palette must be tested for common color-vision
  deficiencies and grayscale differentiation.
- Gradients are reserved for rare data encodings that require continuity. They
  are not default surface decoration.

### P1.4 approved initial palette

The following exact values are the approved initial implementation palette.
They are defined once in `styles/globals.css`; Tailwind theme variables map to
these semantic values.

P1.4 maps these values directly to semantic variables. Separate raw color
aliases remain deferred until demonstrated reuse or additional theme
complexity justifies that layer.

| Semantic token             | Light     | Dark      |
| -------------------------- | --------- | --------- |
| `--background`             | `#f8f7f4` | `#11131a` |
| `--foreground`             | `#1d2433` | `#f3f4f6` |
| `--surface`                | `#ffffff` | `#191c25` |
| `--surface-elevated`       | `#ffffff` | `#222632` |
| `--surface-muted`          | `#f0f1f3` | `#272b36` |
| `--primary`                | `#3730a3` | `#a5b4fc` |
| `--primary-foreground`     | `#ffffff` | `#171340` |
| `--secondary`              | `#e8eaf1` | `#303746` |
| `--secondary-foreground`   | `#252c3a` | `#f3f4f6` |
| `--accent`                 | `#a16207` | `#f0c36a` |
| `--accent-foreground`      | `#ffffff` | `#3b2500` |
| `--border`                 | `#c5c9d1` | `#4b5261` |
| `--input`                  | `#7c8493` | `#697386` |
| `--focus-ring`             | `#4338ca` | `#c7d2fe` |
| `--text-muted`             | `#4b5563` | `#c2c7d0` |
| `--text-subtle`            | `#64748b` | `#9aa3b2` |
| `--success`                | `#166534` | `#4ade80` |
| `--success-foreground`     | `#ffffff` | `#062b14` |
| `--success-surface`        | `#dcfce7` | `#12331f` |
| `--warning`                | `#92400e` | `#fbbf24` |
| `--warning-foreground`     | `#ffffff` | `#3b2500` |
| `--warning-surface`        | `#fef3c7` | `#3b2b0d` |
| `--error`                  | `#b91c1c` | `#f87171` |
| `--error-foreground`       | `#ffffff` | `#3b0a0a` |
| `--error-surface`          | `#fee2e2` | `#3d1717` |
| `--information`            | `#1d4ed8` | `#60a5fa` |
| `--information-foreground` | `#ffffff` | `#071e3d` |
| `--information-surface`    | `#dbeafe` | `#122b46` |
| `--chart-grid`             | `#c5c9d1` | `#3e4554` |
| `--chart-axis`             | `#64748b` | `#9aa3b2` |

The neutral categorical series are:

| Series             | Light     | Dark      |
| ------------------ | --------- | --------- |
| `--chart-series-1` | `#4f46e5` | `#818cf8` |
| `--chart-series-2` | `#c2410c` | `#fb923c` |
| `--chart-series-3` | `#0f766e` | `#2dd4bf` |
| `--chart-series-4` | `#7e22ce` | `#c084fc` |
| `--chart-series-5` | `#0369a1` | `#38bdf8` |
| `--chart-series-6` | `#be123c` | `#fb7185` |
| `--chart-series-7` | `#4d7c0f` | `#a3e635` |
| `--chart-series-8` | `#a16207` | `#facc15` |

Chart colors identify neutral series only. Labels, legends, shapes, and
structured alternatives remain mandatory.

### P1.4 contrast record

Contrast checks use the WCAG relative-luminance formula. Representative pairs:

| Pair                              |   Light |    Dark |
| --------------------------------- | ------: | ------: |
| Foreground / background           | 14.49:1 | 16.86:1 |
| Muted text / surface              |  7.56:1 | 10.03:1 |
| Subtle text / surface             |  4.76:1 |  6.69:1 |
| Primary foreground / primary      |  9.93:1 |  8.75:1 |
| Accent foreground / accent        |  4.92:1 |  8.77:1 |
| Focus ring / surface              |  7.90:1 | 11.41:1 |
| Input boundary / surface          |  3.76:1 |  3.56:1 |
| Success / success surface         |  6.49:1 |  7.93:1 |
| Warning / warning surface         |  6.37:1 |  8.18:1 |
| Error / error surface             |  5.30:1 |  5.69:1 |
| Information / information surface |  5.49:1 |  5.66:1 |

Default structural borders are intentionally subtler than input boundaries.
They must not be the only cue for interactive controls or meaningful state.

## 4. Typography

### Font direction

The project has no font package, local font file, or network font loader. The
implemented application stack is:

- **Interface and report sans:** Geist;
- **Technical and numeric monospace:** Geist Mono;
- **Sans fallback:** `Inter`, `ui-sans-serif`, `system-ui`, `sans-serif`;
- **Monospace fallback:** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`,
  `monospace`.

P1.4 adds no font dependency or network-loaded font. It implements Geist-first
font-family tokens with the documented system fallbacks. A later typography or
localization task must approve font delivery before assuming Geist glyphs are
available.

### Type roles

| Role       | Intended size range | Line height | Weight  | Letter spacing  | Use                          |
| ---------- | ------------------- | ----------- | ------- | --------------- | ---------------------------- |
| Display    | 36–48px             | 1.1–1.2     | 600     | Slightly tight  | Rare landing/report title    |
| Heading 1  | 30–36px             | 1.2         | 600     | Slightly tight  | Page title                   |
| Heading 2  | 24–30px             | 1.25        | 600     | Normal to tight | Major section                |
| Heading 3  | 20–24px             | 1.3         | 600     | Normal          | Card or subsection           |
| Heading 4  | 16–18px             | 1.4         | 600     | Normal          | Dense subsection             |
| Body large | 18px                | 1.55–1.65   | 400     | Normal          | Introductory content         |
| Body       | 16px                | 1.5–1.6     | 400     | Normal          | Default content              |
| Body small | 14px                | 1.45–1.55   | 400     | Normal          | Dense support content        |
| Label      | 14px                | 1.35–1.45   | 500–600 | Normal          | Controls and data labels     |
| Caption    | 12–13px             | 1.4–1.5     | 400–500 | Normal          | Nonessential metadata        |
| Code/data  | 13–16px             | 1.4–1.55    | 400–500 | Normal          | Coordinates, IDs, raw values |

### Typography rules

- Default body text must not be smaller than 16px on content-led screens.
- Dense tables may use 14px when row height, zoom, and contrast remain
  accessible.
- Use 600 as the normal maximum heading weight; reserve 700 for exceptional
  emphasis.
- Avoid all-caps body text. Short labels may use restrained tracking only when
  localization remains readable.
- Numbers in tables, scores, timestamps, coordinates, and comparisons use
  tabular figures.
- Use monospace for exact technical values, code, raw identifiers, and aligned
  validation output—not for interpretive prose.
- Numeric values include units and enough context to prevent ambiguity.
- Limit long-form text to approximately 60–75 characters per line.

### Multilingual and Devanagari strategy

Geist must not be assumed to cover every required script. Before Hindi,
Sanskrit, or other Indic content ships, a later localization task must:

- evaluate a compatible Devanagari family such as Noto Sans Devanagari;
- test conjuncts, Vedic or transliteration marks where relevant, numerals, and
  mixed Latin/Devanagari baselines;
- define script-aware fallback ordering and line height;
- avoid forcing letter spacing on scripts where it harms shaping;
- test report export and print rendering.

Decorative Devanagari or display fonts must not be used for body or technical
content.

## 5. Spacing system

### Base scale

The spacing base unit is **4px**. The approved scale is:

| Token concept | Value | Typical use                      |
| ------------- | ----- | -------------------------------- |
| `space-0`     | 0     | Intentional removal only         |
| `space-1`     | 4px   | Icon-to-label micro gap          |
| `space-2`     | 8px   | Compact internal gap             |
| `space-3`     | 12px  | Control groups and dense cells   |
| `space-4`     | 16px  | Default component padding        |
| `space-5`     | 20px  | Comfortable component padding    |
| `space-6`     | 24px  | Card padding and local sections  |
| `space-8`     | 32px  | Section separation               |
| `space-10`    | 40px  | Large component separation       |
| `space-12`    | 48px  | Page sections                    |
| `space-16`    | 64px  | Major page rhythm                |
| `space-20`    | 80px  | Spacious report/marketing rhythm |
| `space-24`    | 96px  | Rare large-screen separation     |

### Usage rules

- Compact spacing: 4–12px for icon-label pairs, dense toolbars, and table cells.
- Component spacing: 12–24px for controls, cards, and grouped content.
- Section spacing: 32–64px depending on density and viewport.
- Page spacing: 16px gutters on mobile, 24px on tablet, and 32px on desktop;
  large report layouts may use 48px when content width remains controlled.
- Reduce columns before reducing readable internal spacing.
- Dense mode may reduce table and toolbar spacing, not touch targets, focus
  visibility, or text legibility.
- Arbitrary one-off spacing requires a documented layout constraint and should
  not become a new token until reuse is demonstrated.

## 6. Sizing system

| Element                       | Approved sizing intent                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| Compact control               | 32px visual height; only in pointer-dense contexts with an adequate interactive target |
| Default control               | 40px visual height                                                                     |
| Comfortable control           | 48px visual height                                                                     |
| Touch target                  | Minimum 44×44px                                                                        |
| Inline icon                   | 16px                                                                                   |
| Default control icon          | 20px                                                                                   |
| Prominent icon                | 24px                                                                                   |
| Empty-state illustration/icon | 32–48px, restrained                                                                    |
| Mobile app header             | Approximately 56px                                                                     |
| Desktop app header            | Approximately 64px                                                                     |
| Collapsed sidebar             | 64–72px                                                                                |
| Expanded sidebar              | Approximately 256px; adjustable only with a validated need                             |
| Prose maximum width           | Approximately 720px                                                                    |
| Standard content maximum      | Approximately 1280px                                                                   |
| Wide data maximum             | Approximately 1440px or fluid with controlled gutters                                  |
| Report preview                | Approximately 816–960px depending on target paper/export format                        |
| Default card padding          | 16px mobile; 20–24px larger containers                                                 |
| Default table row             | 48px                                                                                   |
| Compact table row             | 40px, never below accessible target requirements for interactive rows                  |

Inputs should normally fill the available form column. Short, meaningful data
such as time, degrees, or small numeric options may use constrained widths while
remaining easy to target.

Dialogs should be used for focused, short decisions. Small dialogs are roughly
400–480px, standard dialogs 560–720px, and complex work should use a drawer or
page rather than an oversized modal. Drawers should use a constrained width on
desktop and a full-width presentation on small screens.

## 7. Border radius

| Category    | Initial value | Intended use                                                        |
| ----------- | ------------- | ------------------------------------------------------------------- |
| None        | 0             | Tables with shared borders, chart geometry, print rules             |
| Small       | 4px           | Tags, compact controls, inner data surfaces                         |
| Medium      | 8px           | Buttons, inputs, menus, standard cards                              |
| Large       | 12px          | Prominent cards, panels, drawers                                    |
| Extra large | 16px          | Rare hero or modal surfaces                                         |
| Pill        | Full radius   | Badges, segmented indicators, avatars; not default buttons or cards |

The normal interface should use medium radius. Nested surfaces step down in
radius so containers remain visually coherent. Avoid excessive rounding,
especially on dense tables, reports, technical panels, and full-width
containers.

## 8. Borders and dividers

- **Default border:** 1px semantic `border` for component structure.
- **Subtle border:** lower-emphasis separation for grouped rows or surfaces;
  must remain visible in both themes.
- **Strong border:** higher-contrast separation for selected regions or
  resizable panes; not a substitute for focus.
- **Divider:** separates related content within one surface. Prefer spacing
  when the groups are already distinct.
- **Input border:** uses semantic `input`; hover may strengthen it without
  shifting layout.
- **Focus treatment:** a dedicated focus ring outside or clearly distinct from
  the input border.
- **Error border:** uses `error` with text and an icon or message. Do not remove
  the focus ring when an errored field receives focus.
- **Dark mode:** borders rely on luminance separation and restrained opacity;
  they must not disappear into dark surfaces.

Borders must not be used on every element. Layout and spacing remain the first
tools for hierarchy.

## 9. Elevation and shadows

| Level   | Purpose                                  | Treatment                                                       |
| ------- | ---------------------------------------- | --------------------------------------------------------------- |
| Flat    | Page sections, default cards, tables     | No shadow; surface or border separation                         |
| Raised  | Menus, sticky controls, emphasized cards | Small, soft shadow plus a visible boundary                      |
| Overlay | Popovers, dropdowns, drawers             | Moderate restrained shadow and elevated surface                 |
| Modal   | Dialogs requiring attention              | Strongest allowed shadow, backdrop, and clear focus containment |

Shadows should be neutral, low-opacity, and compact. Large diffuse decorative
shadows, colored glow, and permanent floating-card effects are prohibited.
Dark mode depends more on surface luminance and borders than heavier shadows.

## 10. Responsive system

Use Tailwind-aligned breakpoint concepts as implementation references:

| Range                     | Tailwind-aligned threshold | Intent                                            |
| ------------------------- | -------------------------- | ------------------------------------------------- |
| Mobile                    | Base, below 640px          | One primary column and prioritized content        |
| Large mobile/small tablet | `sm`, 640px+               | Wider forms and small card grids                  |
| Tablet                    | `md`, 768px+               | Selective two-column layouts                      |
| Desktop                   | `lg`, 1024px+              | Persistent navigation and multi-panel workspaces  |
| Large desktop             | `xl`, 1280px+              | Wider data grids and secondary panels             |
| Extra large               | `2xl`, 1536px+             | More breathing room, not uncontrolled line length |

Breakpoints respond to content pressure, not device names alone.

### Responsive behavior

- Build mobile-first and enhance without changing task order.
- Collapse the sidebar to a drawer on small screens and preserve a visible way
  to open and close it.
- Stack cards before compressing their content below readable widths.
- Forms default to one column; only place fields side by side when their
  relationship and error behavior remain clear.
- Tables may scroll horizontally inside a labeled region. Freeze only columns
  essential for row identity.
- Charts preserve aspect, labels, and a data alternative. Simplify annotation
  before shrinking text below readable sizes.
- Dense technical output may switch from table to labeled rows or cards only
  when comparison is not harmed.
- Never hide required data solely because the viewport is small.

## 11. Layout system

### Application shell

The future shell may contain a sidebar, top header, main content region, and
optional contextual panel. Navigation implementation is outside P1.3 and P1.4.

- Sidebar owns primary product areas and collapses responsively.
- Top header owns page-level global utilities, not every local action.
- Top navigation is reserved for a small set of peer destinations when a
  sidebar is not appropriate; it must not duplicate sidebar destinations.
- Main content owns the page title, status, actions, and task content.
- Secondary panels contain contextual detail and must not trap essential
  actions off-screen.

### Page patterns

- **Page header:** title, concise description, optional status, and one primary
  action; secondary actions remain visually subordinate.
- **Standard content page:** centered container with a main column and
  responsive gutters.
- **Main-plus-secondary:** primary content with a narrower contextual panel,
  stacked on smaller screens.
- **Full-width data page:** controlled fluid width for tables, validation tools,
  and chart workspaces.
- **Centered form page:** narrow-to-medium column with clear progress and
  review; future implementation only.
- **Report preview:** centered paper-like preview with separate controls and a
  print/export-aware content width.

## 12. Grid and containers

- Standard content uses a maximum width near 1280px.
- Dense data pages may extend to approximately 1440px or the viewport with
  stable gutters.
- Prose remains near 720px even inside wide pages.
- Gutters progress from 16px to 24px to 32px across responsive ranges.
- Dashboard cards use one column by default, two when cards remain useful, and
  up to four for compact metrics at large widths.
- Use a 12-column conceptual desktop grid for complex page composition, but
  prefer simpler CSS grid definitions when they communicate intent.
- Split panes begin near 2:1 or 3:2. Each pane requires a minimum useful width;
  otherwise stack them.
- Data tables use the full available content region instead of arbitrary card
  widths.
- Container queries are preferred for embeddable or reusable panels when their
  behavior depends on host width.

## 13. Icon strategy

- Prefer one coherent, open-source outline icon family. **Lucide is the leading
  candidate** for a later implementation task; it is not installed or approved
  as a dependency in P1.3.
- Use a consistent 1.75–2px optical stroke and rounded joins appropriate to the
  selected family.
- Default functional icons are 20px; compact icons 16px; prominent icons 24px.
- Functional icons supplement visible labels. Icon-only controls require an
  accessible name and tooltip where the meaning is not universally clear.
- Decorative icons are hidden from assistive technology.
- Astrology glyphs belong to the domain-symbol strategy, not the general
  interface icon library.
- Emoji are not permanent interface icons because rendering and meaning vary
  across platforms.
- Do not mix filled and outline families to create hierarchy; use semantic
  color, size, or label treatment instead.

## 14. Motion and transitions

| Motion class | Duration intent | Use                                         |
| ------------ | --------------- | ------------------------------------------- |
| Immediate    | 0–100ms         | Pressed state and direct feedback           |
| Fast         | 100–160ms       | Hover, focus, small color or opacity change |
| Standard     | 180–240ms       | Disclosure, menu, compact expansion         |
| Deliberate   | 250–320ms       | Drawer, sidebar, modal entrance/exit        |

- Use an ease-out intent for entrances, ease-in for exits, and a balanced
  standard easing for state changes.
- Hover must never be the only way to discover information.
- Focus feedback appears immediately; it is not animated into visibility.
- Drawers and modals preserve spatial orientation and manage focus.
- Loading motion communicates activity or progress, not entertainment.
- Skeleton shimmer is optional, subtle, and disabled under reduced motion.
- `prefers-reduced-motion` removes nonessential transforms and uses immediate or
  low-motion state changes.
- Decorative parallax, continuous orbiting, pulsing glow, and astrology-themed
  ambient animation are prohibited.

## 15. Dark mode

Dark mode is an accessibility and working-environment option, not a decorative
“cosmic” theme. P1.4 implements it through `prefers-color-scheme`; no theme
switcher or persistence layer exists.

- Semantic tokens map to independently tested dark values.
- Elevated surfaces use luminance and borders; they do not rely on shadow.
- Text and meaningful graphics retain WCAG AA contrast.
- Primary, accent, and status colors are optically balanced rather than
  inverted.
- Chart palettes are checked on every surface where charts appear.
- Gridlines and chart axes remain present but subordinate.
- Form controls retain clear boundaries, placeholder distinction, focus, and
  error treatment.
- Report previews may remain light when representing a printable light report;
  the surrounding workspace can be dark and must clearly frame the preview.
- User-authored or exported report themes require separate review.
- Theme switching must eventually respect system preference and persist only
  with an explicit product decision.

## 16. Accessibility

The mandatory target is **WCAG 2.2 Level AA** for supported journeys.

- Normal text contrast is at least 4.5:1; large text at least 3:1.
- UI components, focus indicators, and meaningful graphics meet applicable
  3:1 non-text contrast requirements.
- Every interactive element has a visible `focus-visible` treatment.
- Keyboard order follows visual and semantic order.
- Use semantic HTML and native controls before custom interaction patterns.
- Controls have programmatic names; descriptions and errors are associated.
- Color is never the only indication of state, category, or meaning.
- Touch targets are at least 44×44px unless a documented exception remains
  operable and meets the applicable standard.
- Default body content remains readable at 16px; zoom and reflow work to 400%.
- Reduced-motion preferences are honored.
- Async updates use appropriate live regions without excessive announcement.
- Tables use captions where helpful, correct header associations, and an
  accessible mechanism for sorting or row actions.
- Charts include a concise text summary and a structured table/list alternative.
- Astrology glyphs always have adjacent or programmatic text labels.
- Disabled controls remain understandable; unavailable actions explain why
  when the reason is not evident.
- Accessibility is tested with keyboard, screen readers, touch, zoom,
  high-contrast modes, and representative multilingual content.

## 17. Component naming

Use PascalCase component names based on purpose rather than appearance.
P1.5 implements the bounded primitive names recorded in `COMPONENTS.md`;
remaining examples are future naming guidance, not approved components.

| Category         | Naming rule                                   | Examples                                                         |
| ---------------- | --------------------------------------------- | ---------------------------------------------------------------- |
| Primitive        | Short semantic noun                           | `Button`, `Input`, `Select`, `Card`, `Badge`, `Alert`            |
| Composed pattern | Task or composition noun                      | `DataTable`, `FilterBar`, `ErrorSummary`, `DateTimeField`        |
| Layout           | Structural responsibility                     | `PageHeader`, `ContentContainer`, `SplitPane`, `AppSidebar`      |
| Data display     | Data form, not module color/style             | `MetricCard`, `KeyValueList`, `StatusBadge`, `Timeline`          |
| Form             | Domain/task plus `Form`, `Field`, or `Picker` | `BirthDetailsForm`, `PlaceSearchField`, `TimezonePicker`         |
| Chart            | Domain/data subject plus `Chart`              | `KundaliChart`, `PanchangTimeline`, `ScoreChart`                 |
| Domain           | Explicit astrology concept                    | `PanchangSummary`, `PlanetPlacementList`, `MatchmakingScoreCard` |
| Report           | Content role plus `Report` or `ReportSection` | `KundaliReport`, `PredictionReportSection`, `ReportPreview`      |

Rules:

- Primitives do not carry module prefixes.
- Domain components are named for the concept they present, not the engine
  endpoint that supplied the data.
- Avoid names based only on appearance, such as `BlueCard` or `RoundedPanel`.
- Use `Dialog` for modal dialog behavior, `Drawer` for edge panels, and `Panel`
  for static regions; do not interchange them.
- Use `Status` only for technical/application status unless the name explicitly
  states an astrology interpretation.
- Component files and exports should eventually match the component name.

## 18. Component states

Every interactive or data-presenting component documents the states that apply:

| State          | Required treatment                                                        |
| -------------- | ------------------------------------------------------------------------- |
| Default        | Clear purpose and stable baseline                                         |
| Hover          | Supplemental pointer feedback without layout shift                        |
| Focus          | Immediate visible focus ring and preserved keyboard context               |
| Active/pressed | Clear momentary or persistent selection distinction                       |
| Disabled       | Non-interactive semantics, reduced emphasis, and no misleading affordance |
| Loading        | Honest progress, stable layout, cancellation when relevant                |
| Success        | Confirmed technical outcome with text/icon, not color alone               |
| Warning        | Reviewable technical caution with guidance                                |
| Error          | Specific recoverable message or safe failure path                         |
| Empty          | Explain what is absent, why, and the next valid action                    |
| Unavailable    | Explain temporary/permanent inability and recovery if known               |
| Read-only      | Clearly distinguish viewable data from disabled editable controls         |

Components must not overload `disabled` for loading, permission denial,
read-only data, or unavailable services. Selected state is also distinct from
success state.

## 19. Data visualization

- Begin with the user question, then select the simplest visualization that
  answers it.
- Preserve exact values through labels, tables, details, or accessible
  alternatives.
- Use a categorical palette for unrelated categories and an ordered palette
  only for genuinely ordered data.
- Planetary data uses stable labels and glyph-plus-text identification.
- Score visualizations show the value, scale, denominator, and interpretation
  source. A circular gauge is not the default.
- Panchang timelines preserve chronological order, time zone, date context, and
  start/end boundaries.
- Compatibility scores must not become green/red verdicts. Show contributing
  dimensions and explain the scoring contract.
- Legends remain adjacent, keyboard reachable where interactive, and consistent
  across views.
- Progress indicators represent actual process completion, not astrology
  quality or score unless explicitly labeled as a scale.
- Tooltips supplement visible/accessibly available information; they are not
  the only location for essential values.
- Gridlines, axes, and labels are subordinate but readable.
- Categorical astrology colors never imply favorable/unfavorable meaning
  without an explicit, documented interpretation and legend.

## 20. Astrology-specific UI guidance

- **Rashi symbols:** pair every symbol with the Rashi name in visible or
  programmatic text; do not rely on symbol recognition.
- **Planetary glyphs:** use a reviewed glyph set with consistent optical size,
  a text label, and an accessible name.
- **Nakshatra names:** prioritize readable names; Pada and degree details are
  secondary structured data, not compressed decorations.
- **Panchang elements:** present Tithi, Vara, Nakshatra, Yoga, and Karana as
  labeled data with date, location, and time-zone context.
- **Kundali chart lines:** use high-contrast structural lines independent of
  decorative color. Houses remain identifiable at zoom and in print.
- **Houses:** labels and numbers remain stable across chart styles. Selection
  does not erase boundaries or associated text.
- **Vargas:** state the selected Varga explicitly. Do not distinguish Vargas
  only by color.
- **Ashtakoota scores:** show obtained and maximum values, dimension names, and
  the source/method. Avoid a generic suitability verdict.
- **Manglik status:** present calculation status separately from interpretation;
  avoid alarmist red treatment or fear-based wording.
- **Prediction findings:** separate raw calculated factors, interpretive
  language, confidence/limitations, and editorial explanation.

Technical validation—request validity, calculation completion, or missing
data—uses technical status tokens. Astrology interpretation uses neutral
content hierarchy by default and its own explicit labels if a meaningful scale
is approved.

## 21. Form design

These rules describe future forms; no form is implemented in P1.3.

- Labels remain visible. Placeholders provide examples, not labels.
- Date fields expose locale format and preserve an unambiguous canonical value.
- Time fields state 12/24-hour format and do not silently assume an unknown
  birth time.
- Latitude and longitude show units, hemisphere/sign convention, precision, and
  valid ranges.
- Time zone is confirmed separately from place and displays an IANA zone where
  practical.
- Place search distinguishes place name, region, country, coordinates, and time
  zone; ambiguous results require confirmation.
- Birth-detail forms explain why sensitive data is requested and whether it
  will be stored.
- Matchmaking inputs should default to neutral `Person A` and `Person B` where
  product requirements allow. If `Bride` and `Groom` labels are required, their
  direction, order, and effect must be explicit and must not assign colors,
  value, or hierarchy by gender.
- Validation messages identify the field, problem, and correction. They do not
  blame the user.
- Show an error summary for multi-field submission failures and move focus
  appropriately.
- Advanced settings are collapsed by default only when safe defaults and their
  effects are visible.
- Calculation options include method, system, or reference context and support
  review before submission.
- Required, optional, read-only, disabled, loading, and unavailable states are
  semantically distinct.

## 22. Tables and dense data

- Table headers are concise, persistent in meaning, and associated with cells.
- Align text left by default; align comparable numeric values right and use
  tabular figures.
- Units appear in the header when shared, or with the value when they vary.
- Sticky headers may be used for long tables when they do not obscure focused
  rows or page landmarks.
- Horizontal scrolling occurs inside a named region with a visible cue. Preserve
  the key identity column when feasible.
- On small screens, keep a table when row/column comparison is central. Convert
  to labeled rows or cards only when comparison remains understandable.
- Empty states explain filters, unavailable data, or the action needed.
- Loading preserves column geometry where possible and announces status.
- Row actions use a clear label or accessible menu; destructive actions require
  confirmation appropriate to consequence.
- Selected rows, validation rows, and astrology interpretation rows must not
  share ambiguous color treatments.
- Density modes may change padding and row height but not semantics or
  accessibility.

## 23. Content and microcopy

- Use direct labels and short, factual descriptions.
- Put technical terms after plain-language orientation and define them in
  context.
- Validation messages are neutral: describe what happened and how to proceed.
- Predictions are framed as interpretive possibilities, never guarantees.
- Avoid fear, urgency, shame, or deterministic claims.
- Do not state medical, legal, or financial certainty.
- Generic matchmaking UI must not issue a marriage-suitability verdict.
- Separate raw calculations, methodology, interpretation, and editorial
  explanation visually and semantically.
- State location, time zone, calculation system, and other assumptions where
  they affect interpretation.
- Buttons use verbs that describe the action; headings describe content.
- Error messages do not expose internal codes, stack traces, or raw engine
  payloads.

## 24. Token naming convention

P1.4 implements the current token foundation. The naming contract governs that
implementation and future additions.

### Token layers

1. **Primitive tokens** describe a raw scale, never direct product meaning:
   `--color-indigo-700`, `--color-stone-100`, `--size-4`,
   `--font-weight-semibold`.
2. **Semantic tokens** describe product meaning and theme mapping:
   `--background`, `--foreground`, `--surface`, `--surface-elevated`,
   `--surface-muted`, `--primary`, `--primary-foreground`, `--text-muted`,
   `--text-subtle`, `--border`, `--input`, `--focus-ring`, `--success`,
   `--warning`, `--error`, and `--information`.
3. **Foundation tokens** describe reusable non-color decisions:
   `--space-1`, `--space-4`, `--radius-sm`, `--radius-md`, `--shadow-sm`,
   `--duration-fast`.
4. **Component tokens** are allowed only when a stable component cannot express
   a necessary state through semantic tokens, for example
   `--data-table-row-selected-background`.

### Naming rules

- Use lowercase kebab-case.
- Name by role, not light-mode appearance.
- Semantic tokens map to primitives; components consume semantics.
- Dark mode remaps semantic tokens rather than redefining component CSS.
- Paired background tokens have explicit foreground tokens.
- Use `--chart-series-1` through a bounded series scale for neutral data
  categories; do not name series `good` or `bad`.
- Module-specific tokens require a reusable domain meaning and documentation.
- Avoid aliases that differ only by spelling, such as both `danger` and `error`.
- Component tokens require at least two real use cases or a documented
  accessibility/behavior constraint.

## 25. P1.4 implementation boundary

The implementation task authorized by this foundation was:

### P1.4 — Design Token and Theme Implementation

P1.4 may implement:

- primitive and semantic CSS variables;
- Tailwind theme mapping;
- light-mode tokens;
- dark-mode token values and theme mapping;
- typography tokens and approved font loading;
- spacing tokens;
- sizing and radius tokens;
- border and shadow tokens;
- motion-duration and easing tokens;
- documentation of the final initial palette, including exact values and
  contrast results.

P1.4 must not:

- install shadcn/ui;
- install or adopt a component library;
- create the dashboard or application shell;
- create production UI components;
- implement navigation, forms, charts, authentication, API integration, or
  astrology calculations;
- treat dark mode as complete without contrast and chart-palette validation.

P1.4 acceptance should include token consistency, light/dark contrast review,
Tailwind mapping review, reduced-motion policy mapping, and no feature behavior.

### P1.4 implementation record

- Canonical tokens live in `styles/globals.css`.
- Tailwind 4 uses CSS-first `@theme inline` mappings; there is no JavaScript
  Tailwind configuration.
- Light values are the root default.
- Dark values remap semantic tokens under `prefers-color-scheme: dark`.
- Tailwind integration aliases `surface-muted` to `muted` and `text-muted` to
  `muted-foreground` for ergonomic utilities without duplicating raw values.
- Typography uses Geist-first stacks with existing system fallbacks and no new
  font dependency.
- Reduced-motion, focus-ring, elevation, spacing, sizing, radius, border,
  status, and chart tokens are implemented.
- The homepage uses a single semantic surface to verify the mapping while
  retaining its original two lines of content.
- No component library, icon library, theme manager, component, form,
  dashboard, navigation, API client, or astrology logic was added.

P1.5 subsequently implemented the bounded project-owned primitive inventory
recorded in `COMPONENTS.md`. Milestone 0.2 validated the repository contracts
and identified the **BhaktiAstro Engine API Contract Specification** as the next
prerequisite; it does not authorize shell or navigation implementation.

## 26. Explicit exclusions

P1.3 does not include:

- application or business-logic code;
- React components or Next.js pages;
- CSS variables or Tailwind token implementation;
- dark-mode implementation or a theme switcher;
- shadcn/ui or any component-library dependency;
- icon-library installation;
- API clients or integration;
- forms or form state;
- astrology calculations;
- chart implementation;
- authentication;
- navigation or dashboard implementation;
- new dependencies of any kind.

## 27. Governance and review

- This document owns visual foundations, token intent, responsive layout
  patterns, accessibility requirements, and component naming.
- [UI Guidelines](UI_GUIDELINES.md) owns product-level experience and content
  behavior.
- [Component Architecture](COMPONENTS.md) owns component boundaries, contracts,
  state ownership, and maturity.
- [Architecture](ARCHITECTURE.md) owns application and integration boundaries.
- Changes to semantic meaning, accessibility targets, or token layers require a
  design-system review and changelog entry.
- Exact token values approved during P1.4 must be recorded here or in a directly
  linked token reference.
- Domain colors and astrology-specific visual semantics require examples,
  accessibility evidence, and a statement separating them from technical
  status.
- Every reusable component must eventually document states, keyboard behavior,
  responsive behavior, and token usage before reaching Stable maturity.

## P1.3 validation checklist

- All required future modules are covered by channel-neutral foundations.
- Light and dark intent is defined without implementing either theme.
- Every required semantic color role has purpose, usage, prohibition, and
  contrast expectations.
- Typography acknowledges the current absence of configured fonts.
- Spacing, sizing, radius, borders, elevation, responsive, layout, icon, and
  motion systems are defined.
- Accessibility targets and non-color alternatives are mandatory.
- Component naming and states are consistent with `COMPONENTS.md`.
- Astrology UI remains separate from engine calculations and technical status.
- P1.4 scope and exclusions are explicit.
