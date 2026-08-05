# Panchang Screen Layout and UX Specification

## Document status

- **Milestone:** P1.8 — Panchang Screen Layout and UX Specification
- **Status:** Runtime implemented
- **Scope:** first Engine-backed Panchang screen only
- **Runtime changes:** implemented at `/panchang`
- **Depends on:** P1.5 primitives, P1.6 proxy, and P1.7 contracts

This document owns the first Panchang screen's hierarchy, responsive layout,
interaction, accessibility, states, and runtime boundary. It does not redesign
[API Integration](API_INTEGRATION.md), [Design System](DESIGN_SYSTEM.md), or
[Components](COMPONENTS.md).

## 1. Purpose

This is BhaktiAstro Playground's first real Engine-backed visual screen. It
collects supported Panchang inputs, submits through the same-origin Next.js
proxy, displays validated and mapped Engine results, and presents failures
honestly. It provides no interpretation, prediction, remedy, or
favorable/unfavorable judgment. Calculation and domain truth remain
Engine-owned.

## 2. Approved route

| Property             | Decision                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Route                | `/panchang`                                                                              |
| Purpose              | Calculate and inspect a supported fixed-offset Panchang result                           |
| Page title           | `Panchang Calculator`                                                                    |
| Metadata title       | `Panchang Calculator — BhaktiAstro Playground`                                           |
| Metadata description | `Calculate a technical Panchang result using date, coordinates, and a fixed UTC offset.` |
| Audience             | Product-facing                                                                           |
| Authentication       | None                                                                                     |
| Navigation           | Not required for the first implementation                                                |

The route is implemented without a dashboard, sidebar, top bar, global
navigation, or unavailable destinations. A homepage link still requires
separate approval.

## 3. Exact hierarchy

The top-to-bottom document order is:

1. page header and `h1`;
2. short technical description and fixed-offset limitation;
3. calculator form;
4. calculate action and form status;
5. result region showing exactly one idle, loading, error, unavailable, or
   success state;
6. successful technical result summary;
7. Timing;
8. Panchang Elements;
9. Sun and Moon Technical Summary; and
10. limitations note.

No dashboard metrics, unrelated modules, charts, promotions, interpretations,
or sample astrology results appear.

## 4. Responsive layout

### Desktop: 1024px and wider

- Cap content at the existing `80rem` standard width.
- Use a fixed `22rem` form column, a `2rem` gap, and a flexible
  `minmax(0, 1fr)` result column.
- Align neutral bordered panels to the top.
- Do not make either panel sticky.
- Use page scrolling only; nested scrolling is prohibited.
- Keep the right result panel present for idle/loading/error states.

This adopts option A: form left, results right. The result needs more flexible
width while the input context remains visible.

### Tablet: 768px through 1023px

- Collapse below `1024px` to one column, complete form before complete result.
- Use `1.5rem` between panels and `1rem` within groups.
- Result grids may use two equal columns when content remains readable.
- Technical label/value pairs wrap instead of creating a scrolling table.
- All operable targets remain at least `44px`.

### Mobile: below 768px

- Preserve semantic order in one column with at least `1rem` horizontal padding.
- Controls and action are full width.
- Stack date/time fields at 320px; compact rows are allowed only when each
  field remains at least `5rem` wide with a visible label.
- Stack result cards one per row.
- Wrap long names, timestamps, codes, and decimals; never clip or cause
  page-level horizontal scroll.
- Stack technical label/value rows.
- After submit, focus first; use reduced-motion-aware scroll only when the
  focused result is outside the viewport.

## 5. Form structure and fields

Use one semantic form with four always-expanded fieldsets:

1. **Date:** year, month, day.
2. **Time:** hour, minute, second.
3. **Location and fixed offset:** latitude, longitude, numeric UTC offset.
4. **Calculation settings:** language, Ayanamsha.

No field is collapsed. Calculation settings may be visually secondary but stay
visible. Do not add place search, city autocomplete, map, geolocation, IANA time
zone, name, or saved profile.

All product controls are required because defaults remain visible and explicit.
Numeric controls use `type="text"` so the existing string contract controls
conversion; `inputMode` supplies the mobile keyboard.

| Field            | Label                        | Help/range                                           | Control                | Placeholder/example | Error       |
| ---------------- | ---------------------------- | ---------------------------------------------------- | ---------------------- | ------------------- | ----------- |
| `year`           | Year                         | Whole number, 1900–2100                              | Text, numeric keyboard | `YYYY`; `2026`      | Below field |
| `month`          | Month                        | Whole number, 1–12                                   | Text, numeric keyboard | `MM`; `8`           | Below field |
| `day`            | Day                          | Whole number, 1–31; Engine checks full date          | Text, numeric keyboard | `DD`; `5`           | Below field |
| `hour`           | Hour                         | Local hour, 0–23                                     | Text, numeric keyboard | `12`                | Below field |
| `minute`         | Minute                       | Whole number, 0–59                                   | Text, numeric keyboard | `0`                 | Below field |
| `second`         | Second                       | Whole number, 0–59                                   | Text, numeric keyboard | `0`                 | Below field |
| `latitude`       | Latitude                     | Decimal degrees, −90 to 90; north positive           | Text, decimal keyboard | `26.2389`           | Below field |
| `longitude`      | Longitude                    | Decimal degrees, −180 to 180; east positive          | Text, decimal keyboard | `73.0243`           | Below field |
| `timezoneOffset` | UTC offset                   | Fixed decimal hours, −12 to 14; no IANA/DST behavior | Text, decimal keyboard | `5.5`               | Below field |
| `language`       | Response language preference | Compatibility field; does not translate UI           | Native Select          | Hindi, English      | Below field |
| `ayanamsa`       | Ayanamsha                    | Only Lahiri supported                                | Native Select          | Lahiri              | Below field |

Placeholders are hints, never labels or values. Connect help/errors with stable
IDs and `aria-describedby`; set `aria-invalid` on invalid controls. Disable all
fields during submission so displayed values match the in-flight request.

## 6. Defaults

Initial visible values are hour `12`, minute `0`, second `0`, UTC offset `5.5`,
language `hi`, and Ayanamsha `lahiri`. Year, month, day, latitude, and longitude
remain empty. Date must not default to today because the existing form/product
contracts do not approve current-date behavior. No calculation default is
hidden.

## 7. Calculate action

- Label: **Calculate Panchang**.
- Loading label: **Calculating Panchang**.
- Place a full-width primary Button after Calculation Settings.
- Disable during `validating` and `submitting`; prevent double submit.
- Native Enter submits from text fields. Enter on an open Select retains native
  behavior.
- Local failure focuses the first invalid field.
- Engine validation focuses the first mapped field, otherwise its summary.
- Success focuses the result heading, then scrolls it into view on narrow
  screens only when needed.

Every submit clears the previous success before validation. Stale and optimistic
results are prohibited.

## 8. Idle, validation, and loading

`idle` shows **Panchang result**, a concise instruction, that no calculation has
run, and the fixed-offset/no-DST limitation. It contains no result-shaped
placeholders, illustration dependency, chart, or fake values.

`validating` announces **Checking input values** in a polite live region. Avoid
a spinner for this synchronous state if it would flicker.

`submitting` uses the Button loading state and one LoadingIndicator labelled
**Calculating Panchang** in a stable neutral result area. Use no skeleton result
cards, percentage, cancellation promise, retry, or old result.

## 9. Success hierarchy

Success shows technical completion, not favorable astrology. The ordered view
model renders:

1. **Timing:** Sunrise, Sunset, Moonrise, Moonset.
2. **Panchang Elements:** Tithi, Nakshatra, Yoga, Karana, Vara.
3. **Sun and Moon Technical Summary.**
4. fixed-offset and no-interpretation note.

### Timing

- Use neutral compact cards: up to four columns when readable, two on
  tablet/smaller desktop, one on mobile.
- Primary value is returned local fixed-offset time, including seconds.
- Show direct numeric context such as `UTC+5.5`; do not infer a named zone/DST
  or convert to `+05:30`.
- UTC datetime is secondary when present.
- When local and UTC are null, say **Unavailable for this calculation**; never
  show midnight, an unexplained dash, or an invented time.

### Panchang Elements

- Use a two-column neutral-card grid when wide, one column when constrained.
- English response name is primary because UI chrome is English.
- Show labelled Hindi and Sanskrit names as secondary; invent no translations.
- Show only mapped number/index, Paksha, Pada, ruling planet, Karana type,
  Half-Tithi index, progress values, and end times.
- Vara has no mapped end time, so omit that row.
- Preserve mapped detail order.
- Add no शुभ/अशुभ marker, explanation, score, judgment color, or remedy.

### Sun and Moon

- Use one neutral card each.
- Show Engine planet label, Hindi Rashi name, zero-based Rashi index, degree in
  Rashi, sidereal/tropical longitude, speed, and retrograde.
- Preserve raw JavaScript decimal strings; do not round, add precision, or use
  locale grouping.
- Add `°` only to angular degree/longitude values.
- Speed has no approved unit; label it **Speed (Engine value)**.
- Render retrograde as neutral **Yes/No**, never success/warning/error.
- Use technical typography and tabular numerals.
- Calculate no new signs, positions, motion, or aspects.

## 10. Error states

All errors remove prior results. Inline field errors sit by controls; raw bodies
never enter the result area.

| State                     | Placement/variant                               | Field behavior                                               | Retry/details                                                  |
| ------------------------- | ----------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------- |
| `validation_error`        | Error Alert before fieldsets plus inline errors | Focus first invalid field                                    | Correct and resubmit; no code                                  |
| `engine_validation_error` | Error Alert before fieldsets plus mapped errors | Focus first mapped field; unresolved paths remain in summary | Correct and resubmit; no code                                  |
| `engine_technical_error`  | Error Alert in result panel                     | No guessed field                                             | Manual resubmit; safe code may be collapsed                    |
| `proxy_error`             | Error Alert in result panel                     | No field marking                                             | Manual resubmit; safe code may be collapsed                    |
| `unavailable`             | Warning Alert in result panel                   | No field marking                                             | Explain no result; manual resubmit; safe code may be collapsed |

The visible copy comes from the existing mapper:

- `validation_error`: **Check the form** / **Review the highlighted Panchang
  input values.**
- `engine_validation_error`: **Check the submitted values** / **The Engine
  rejected one or more request fields.**
- `engine_technical_error`: use the mapper's status-sensitive **Request not
  accepted** or **Engine unavailable** title and its safe Engine-contract
  message.
- `proxy_error`: use **Request could not complete** and the mapper's safe
  code-specific message.
- `unavailable`: use **Engine unavailable** for transport failure or **Result
  unavailable** for an unknown response, with the existing safe message.

Use existing mapped titles/messages. A native `<details>` may expose only a safe
machine code. Never expose Engine origin, input, coordinates, raw payload,
validation context, stack, exception, environment path, headers, or internal
details.

### Framework `422`

- Keep `engine_validation_error` distinct.
- Map sanitized `loc` only when its tail matches a known form field.
- Put mapped messages inline and in the summary.
- Keep unknown/root paths in the summary; never guess.
- Focus the first mapped field, otherwise the summary.
- Never echo input/context or rewrite as astrology language.

## 11. Accessibility

Runtime acceptance requires:

- one `<main>`, one `h1`, and ordered `h2` result sections;
- one `<form>` with four `<fieldset>`/`<legend>` groups;
- explicit Label association and `aria-describedby` help/errors;
- DOM, visual, and keyboard order matching the form contract;
- first-invalid focus and result/error heading focus after submit;
- polite live announcements for validation/loading/success;
- assertive error Alerts and one non-repeating unavailable announcement;
- no duplicate Spinner/live announcements;
- expanded accessible labels for abbreviations, including UTC;
- tabular numerals for technical data;
- minimum 44px targets and visible focus in both themes;
- no color-only meaning;
- reflow and zoom without loss or horizontal page scroll; and
- reduced-motion scrolling/transitions.

## 12. Responsive acceptance

| Viewport     | Acceptance                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| 320px        | 1rem gutters, no horizontal scroll, stacked fields/cards, full action, wrapping technical values, 44px targets |
| 360–430px    | Single-column order; compact field rows only if labels and 5rem minimum widths survive                         |
| 768–1023px   | Form then results; optional two-column result grids; no dense-data overflow                                    |
| 1280px       | 80rem container with 22rem form, 2rem gap, flexible result; no nested scroll                                   |
| Above 1440px | Still capped at 80rem; no stretched lines, sidebar, or ornamental filler                                       |

Acceptance is behavioral rather than pixel-perfect. Light and system-dark modes
follow identical requirements.

## 13. Component and primitive plan

Use only these future composed components:

| Component                  | Classification   | Responsibility                            |
| -------------------------- | ---------------- | ----------------------------------------- |
| `PanchangPage`             | Page             | Metadata, header, responsive composition  |
| `PanchangCalculatorForm`   | Form             | Fieldsets, errors, validation, submission |
| `PanchangResultPanel`      | Data display     | Select and frame one UI state             |
| `PanchangTimingGrid`       | Data display     | Ordered timings/nulls                     |
| `PanchangElementsGrid`     | Domain component | Ordered mapped element data               |
| `PanchangCelestialSummary` | Domain component | Sun/Moon technical data                   |
| `PanchangEmptyState`       | State component  | Idle guidance                             |
| `PanchangErrorState`       | State component  | Safe error/unavailable content            |

Fieldsets remain local to the form until real complexity demonstrates reuse.
Reuse Input, Select, Label, Button, Card, Alert, Badge, Separator, and Spinner/
LoadingIndicator. Add no primitive. Native form, fieldset, legend, `dl`, and
details provide missing semantics.

## 14. Client/server boundary and flow

The page remains a Server Component for metadata/static composition. The
smallest form/submission subtree is a Client Component. Display components stay
server-compatible and own neither network nor global state.

```text
form strings
  -> P1.7 client validation/conversion
  -> POST /api/engine/panchang
  -> HTTP/body classification
  -> P1.7 response guard/projection
  -> P1.7 view-model mapping
  -> PanchangUiState
  -> accessible rendering
```

Failure mapping:

1. local conversion → `validation_error`;
2. proxy body rejection → `proxy_error`;
3. Engine `422` → `engine_validation_error`;
4. Engine technical error → `engine_technical_error`;
5. configuration/network/timeout → mapped `proxy_error`/`unavailable`;
6. invalid success projection → `proxy_error`; and
7. unknown response → `unavailable`.

The browser calls only `/api/engine/panchang`. Engine URL/client remain
server-only. There is no direct Engine call, client astrology logic, query
library, cache, retry layer, or global store.

## 15. Privacy and language

Keep values in component memory only. Do not use URLs, browser storage, cookies,
database persistence, analytics/session replay, full request logging, saved
profiles, or geolocation permission.

Initial UI chrome, labels, actions, and errors are English. Engine names are
separate multilingual content: English primary, labelled Hindi and Sanskrit
secondary. `language=hi` is an Engine compatibility default and does not
translate the Playground. UI localization requires a future contract.

## 16. Visual, loading, and performance direction

- Indigo is the primary action/emphasis; muted gold is a small non-status
  accent.
- Use neutral cards, existing radii/borders, and restrained shadows.
- No temple ornament, astrology background clutter, gradient, or decorative
  chart glyphs.
- Glyphs require text labels; emoji are not final icons.
- Technical status colors never express astrology quality.
- No client cache, retries, stale data, optimistic result, or dynamic chart
  library.
- Inherit the proxy's ten-second timeout.
- Keep the client boundary minimal and render directly from the discriminated
  state and stable ordered view model.

## 17. Future testing plan

The runtime task must plan coverage for:

- defaults, field order, string conversion, ranges, and every form error;
- unsupported fields/non-finite numbers and fixed-offset messaging;
- successful same-origin submission and mapping;
- all five error presentations and Framework `422` mapping;
- invalid-success rejection and null timing values;
- no stale or fake results;
- keyboard submission, double-submit prevention, focus, and live regions;
- all five responsive scenarios, dark mode, zoom, and reduced motion;
- proxy integration and no direct Engine access; and
- absence of sensitive URLs, persistence, analytics, and logs.

No testing tool is installed or selected here.

## 18. Explicit exclusions

- runtime code, React components, or route creation;
- dashboard, sidebar, navigation, or unrelated pages;
- date picker, automatic today, map, search, autocomplete, geolocation, or IANA
  zones;
- API/Engine changes, authentication, persistence, analytics, cache, retries,
  or global state;
- charts, PDF, interpretation, predictions, remedies, or judgments; and
- fixture, mock astrology values, or fallback success.

## 19. Implemented runtime boundary

P1.8 Runtime creates `app/panchang/page.tsx`, the eight approved composed
components, a focused client interaction boundary, all specified state
presentations, and synchronized documentation.

The browser submits only to `/api/engine/panchang`; successful data is rendered
only after the existing guard and view-model mapping. Local and Engine
validation focus known fields, page-level failures and success focus their
result heading, and narrow viewports scroll only when that focused heading is
outside the viewport. Values remain in component memory.

No homepage link, dashboard shell, global navigation, another astrology page,
new primitive, external dependency, mock result, Engine change, persistence,
cache, or retry was added.

## 20. Completion criteria

This specification is complete when the route, hierarchy, responsive layouts,
fields/defaults/actions, success and error states, Framework `422`,
accessibility, component reuse, client/server flow, privacy, language,
performance, testing, and bounded runtime task are all explicit and internally
consistent.

## 21. Verification record

- Formatting, linting, type checking, production build, and local route smoke
  are runtime acceptance gates.
- The production route list must include `/panchang` and the existing proxy
  route.
- A local Engine health check on 2026-08-05 could not connect, so no live
  calculation was claimed and no response snapshot was introduced.
- Automated component, accessibility, and proxy integration tests remain
  deferred until a test foundation is approved.
- The next task is **P1.9 — Panchang Verification and Test Foundation**.
