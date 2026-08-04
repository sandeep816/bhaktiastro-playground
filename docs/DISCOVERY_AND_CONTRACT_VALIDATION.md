# Discovery and Contract Validation

## Document status

- **Milestone:** 0.2 — Discovery and Contract Validation
- **Validation baseline:** commit `da5d7a1`
- **Repository branch:** `docs/0-2-discovery-contract-validation`
- **Scope:** repository documentation, current application foundation, public
  UI contracts, design tokens, and future integration boundaries
- **Runtime changes:** none

This document records what is implemented, what is only proposed, and what must
be known before the Playground can display authoritative BhaktiAstro Engine
data. It does not validate the external engine itself because no authoritative
endpoint description, reachable environment, or response fixture is present in
this repository.

## 1. Executive conclusion

The local application foundation is internally coherent and buildable. The
Next.js application, Tailwind token layer, public primitive exports, and P1.5
documentation agree after the narrow corrections recorded below.

Real engine integration is **not ready**. The repository has no API base URL,
environment contract, authoritative request or response schemas, error
envelope, CORS policy, health contract, version compatibility statement, or
approved engine fixtures. Building an application shell or empty module routes
would not resolve those blockers. The recommended next task is therefore a
documentation and external-contract task: **BhaktiAstro Engine API Contract
Specification**.

## 2. Repository state

### Runtime and tooling

| Area               | Current state                                                                   |
| ------------------ | ------------------------------------------------------------------------------- |
| Application        | Private `bhaktiastro-playground` package, version `0.1.0`                       |
| Framework          | Next.js `15.5.22`                                                               |
| UI runtime         | React and React DOM `19.2.8`                                                    |
| Language           | TypeScript `5.9.3`, strict mode                                                 |
| Package manager    | pnpm `10.15.1` through Corepack                                                 |
| Routing            | Next.js App Router                                                              |
| Styling            | Tailwind CSS `4.3.3`, CSS-first `@theme inline`, semantic CSS custom properties |
| Static analysis    | ESLint `9.39.5` with Next core-web-vitals and TypeScript rules                  |
| Formatting         | Prettier `3.9.6` and EditorConfig                                               |
| Imports            | `@/*` maps to the repository root                                               |
| Next configuration | Empty typed configuration; no runtime customization                             |
| Public assets      | No product assets; `public/.gitkeep` only                                       |

The only production dependencies are Next.js, React, and React DOM. Development
dependencies are limited to TypeScript, Tailwind/PostCSS, ESLint, Prettier, and
their type/configuration packages. No component library, API client, schema
validator, state library, form library, authentication package, icon library,
or test framework is installed.

### Scripts and commands

| Script         | Command                     | Purpose                            |
| -------------- | --------------------------- | ---------------------------------- |
| `dev`          | `next dev`                  | Local development server           |
| `build`        | `next build`                | Optimized production build         |
| `start`        | `next start`                | Serve an existing production build |
| `format`       | `prettier --write .`        | Mutating format command            |
| `format:check` | `prettier --check .`        | Non-mutating format validation     |
| `lint`         | `eslint . --max-warnings=0` | Lint with zero warning tolerance   |
| `typecheck`    | `tsc --noEmit`              | Type validation                    |

The normal validation sequence is:

```text
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

### Pages and browser-visible behavior

There is one route, `/`, implemented by `app/page.tsx`. There are no route
handlers or additional pages. The root layout supplies English document
language, metadata, global styles, and a server-rendered body.

The homepage displays:

- “BhaktiAstro Playground”;
- “Visual development environment for BhaktiAstro Engine”;
- one static “UI Primitive Preview” containing the implemented controls and
  status treatments.

There is no navigation, dashboard shell, form submission, client state, API
request, authentication, astrology calculation, persistence, analytics, or
business behavior.

## 3. Implemented foundation

| Foundation             | Validation result                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| Next.js and App Router | Implemented; one statically renderable route                                                                 |
| React and TypeScript   | React 19 and strict TypeScript are configured                                                                |
| Tailwind 4             | Implemented through PostCSS and CSS-first theme mapping                                                      |
| Absolute imports       | `@/*` resolves from repository root                                                                          |
| Themes                 | Light root values and system-preference dark overrides exist                                                 |
| Token groups           | Color, typography, spacing, sizing, radius, border, elevation, motion, focus, status, and chart tokens exist |
| UI primitives          | Ten public primitive families are implemented locally                                                        |
| Homepage preview       | Implemented as static verification, not a product workflow                                                   |
| Accessibility baseline | Native controls, focus styles, semantic labels/status, target sizing, and reduced motion exist               |
| Quality scripts        | Format check, lint, typecheck, and production build exist                                                    |

Nothing in this inventory marks engine integration, feature routes, domain
components, forms, authentication, testing automation, WordPress delivery, or
SaaS behavior as implemented.

## 4. Public UI contract inventory

`components/ui/index.ts` is the only public UI barrel. It exposes **10 primitive
families**, **18 runtime export names**, and **14 TypeScript type export names**.
`field-styles.ts` and `lib/class-names.ts` are internal and are not public UI
contracts.

All current UI files omit `"use client"`. They can render in Server Component
trees. Native interactive behavior still works in the browser without a React
client boundary. `forwardRef` is used only by `Button`, `Input`, `Textarea`, and
`Select`.

### Runtime exports

| Family    | Runtime exports                                                                   | Source          | Native element or composition                 |
| --------- | --------------------------------------------------------------------------------- | --------------- | --------------------------------------------- |
| Alert     | `Alert`, `AlertTitle`, `AlertDescription`                                         | `alert.tsx`     | `div`, `h3`, and `p` composition              |
| Badge     | `Badge`                                                                           | `badge.tsx`     | `span`                                        |
| Button    | `Button`                                                                          | `button.tsx`    | `button` with optional `Spinner`              |
| Card      | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | `card.tsx`      | Structural `div`, `h2`, and `p` composition   |
| Input     | `Input`                                                                           | `input.tsx`     | `input`                                       |
| Label     | `Label`                                                                           | `label.tsx`     | `label`                                       |
| Select    | `Select`                                                                          | `select.tsx`    | Native single `select`                        |
| Separator | `Separator`                                                                       | `separator.tsx` | Horizontal `hr`                               |
| Spinner   | `Spinner`, `LoadingIndicator`                                                     | `spinner.tsx`   | Status `span`; `LoadingIndicator` is an alias |
| Textarea  | `Textarea`                                                                        | `textarea.tsx`  | `textarea`                                    |

### Type exports

The public type names are `AlertProps`, `AlertVariant`, `BadgeProps`,
`BadgeVariant`, `ButtonProps`, `ButtonSize`, `ButtonVariant`, `InputProps`,
`LabelProps`, `SelectProps`, `SeparatorProps`, `SpinnerProps`, `SpinnerSize`,
and `TextareaProps`. Card subcomponents intentionally expose inferred native
attribute contracts rather than named public prop types.

### Per-family contracts

#### Button

- **Variants:** `primary`, `secondary`, `outline`, `ghost`, `destructive`.
- **Sizes:** `small`, `medium`, `large`.
- **Important props:** native button attributes plus `variant`, `size`,
  `loading`, and `loadingLabel`.
- **Behavior:** defaults `type` to `button`; loading disables the native button
  and exposes `aria-busy` and `aria-disabled`; disabled and loading states
  cannot be activated from the keyboard.
- **Sizing:** small and medium retain a minimum 44px height; large uses 48px.
- **Dependencies:** React, internal class helper, semantic Tailwind tokens, and
  the internal Spinner contract.
- **Limitations:** no polymorphic element, link behavior, icons, icon-only size,
  toggle state, or asynchronous state ownership.

#### Input

- **Variants and sizes:** none.
- **Important props:** all native input attributes; `type` defaults to `text`.
- **Behavior:** native keyboard behavior; shared styles cover focus, disabled,
  read-only, placeholder, and `aria-invalid`.
- **Dependencies:** React, the internal class helper, and private field styles.
- **Limitations:** no embedded label, description, error association,
  formatting, validation, or form state.

#### Textarea

- **Variants and sizes:** none; minimum visual height is 96px.
- **Important props:** all native textarea attributes.
- **Behavior:** native keyboard behavior, vertical resizing, and the same
  focus, disabled, read-only, placeholder, and invalid styling as Input.
- **Limitations:** no auto-resize, counter, validation, or embedded field
  composition.

#### Select

- **Variants and sizes:** none.
- **Important props:** all native select attributes and native option children.
- **Behavior:** browser-native focus, keyboard, selection, disabled, and invalid
  behavior.
- **Limitations:** single native selection only; no custom listbox, search,
  multi-select, portal, virtualization, or placeholder abstraction.

#### Label

- **Variants and sizes:** none.
- **Important props:** native label attributes, including `htmlFor`, plus a
  visual `disabled` prop.
- **Behavior:** native label activation when correctly associated.
- **Limitations:** `disabled` changes Label styling only; it does not disable or
  identify an associated control automatically.

#### Card

- **Variants and sizes:** none.
- **Important props:** native attributes for each fixed structural element.
- **Behavior:** presentation-only composition with no state or interaction.
- **Limitations:** fixed `h2` CardTitle and `h3` AlertTitle require consumers to
  preserve a valid page heading hierarchy; no interactive card or polymorphism.

#### Badge

- **Variants:** `neutral`, `information`, `success`, `warning`, `error`.
- **Sizes:** one compact presentation.
- **Important props:** native span attributes plus `variant`.
- **Behavior:** non-interactive status text; technical state only.
- **Limitations:** no automatic semantics or accessible name. Consumers must
  supply visible text and must not use technical status colors as astrology
  interpretation.

#### Alert

- **Variants:** `information`, `success`, `warning`, `error`.
- **Sizes:** none.
- **Important props:** native div attributes plus `variant`; `role` remains
  overridable.
- **Behavior:** error defaults to `role="alert"`; other variants default to
  `role="status"`; title and description are optional compositions.
- **Limitations:** no icon, dismissal, focus movement, timeout, or state owner.
  Consumers must avoid using a live role for static content that should not be
  announced.

#### Separator

- **Variants and sizes:** horizontal only.
- **Important props:** native `hr` attributes plus `decorative`.
- **Behavior:** decorative by default using presentation semantics and
  `aria-hidden`; `decorative={false}` exposes separator semantics.
- **Limitations:** no vertical orientation.

#### Spinner and LoadingIndicator

- **Sizes:** `small`, `medium`, `large` map to 16px, 20px, and 24px.
- **Important props:** native span attributes plus `label` and `size`.
- **Behavior:** `role="status"` with screen-reader-only loading text; visual
  animation is hidden from assistive technology.
- **Dependencies:** existing global reduced-motion rule constrains animation.
- **Limitations:** indeterminate only; no progress value, cancellation, timeout,
  or delayed-display policy. `LoadingIndicator` is the same implementation, not
  a second component.

## 5. Design-token contract validation

### Audit result

The canonical token source is `styles/globals.css`; no competing Tailwind
configuration or second token stylesheet exists.

| Audit                                       | Result                                                                |
| ------------------------------------------- | --------------------------------------------------------------------- |
| Root token definitions                      | 123                                                                   |
| Tailwind `@theme inline` mappings           | 73                                                                    |
| Semantic color/status/chart tokens          | 38                                                                    |
| Dark overrides                              | 41: all 38 semantic color/status/chart tokens plus 3 elevation tokens |
| Chart series                                | 8 neutral series, plus grid and axis                                  |
| Unresolved `var()` references               | 0                                                                     |
| Unexpected duplicate definitions            | 0                                                                     |
| Raw color literals outside token stylesheet | 0                                                                     |
| Component-specific custom tokens            | 0                                                                     |

Expected duplicate names are the light definitions and their dark overrides.
Foundation values that do not change by theme—typography, spacing, sizing,
radius, border widths, and motion—inherit from `:root`.

### Token groups

- **Surface and content:** `background`, `foreground`, `surface`,
  `surface-elevated`, `surface-muted`, `text-muted`, `text-subtle`.
- **Actions and emphasis:** primary, secondary, and accent pairs.
- **Structure and interaction:** `border`, `input`, `focus-ring`.
- **Technical status:** success, warning, error, and information, each with
  foreground and surface support.
- **Charts:** eight neutral series plus grid and axis.
- **Foundation:** interface/technical typography, type roles, 4px spacing
  scale, control/layout sizing, radii, borders, elevations, and motion.
- **Tailwind aliases:** semantic color utilities, type roles, spacing,
  containers, shadows, and easing.

The audited semantic values are:

| Token                                                                  | Light                             | Dark                              |
| ---------------------------------------------------------------------- | --------------------------------- | --------------------------------- |
| `--background`                                                         | `#f8f7f4`                         | `#11131a`                         |
| `--foreground`                                                         | `#1d2433`                         | `#f3f4f6`                         |
| `--surface`                                                            | `#ffffff`                         | `#191c25`                         |
| `--surface-elevated`                                                   | `#ffffff`                         | `#222632`                         |
| `--surface-muted`                                                      | `#f0f1f3`                         | `#272b36`                         |
| `--primary`                                                            | `#3730a3`                         | `#a5b4fc`                         |
| `--primary-foreground`                                                 | `#ffffff`                         | `#171340`                         |
| `--secondary`                                                          | `#e8eaf1`                         | `#303746`                         |
| `--secondary-foreground`                                               | `#252c3a`                         | `#f3f4f6`                         |
| `--accent`                                                             | `#a16207`                         | `#f0c36a`                         |
| `--accent-foreground`                                                  | `#ffffff`                         | `#3b2500`                         |
| `--border`                                                             | `#c5c9d1`                         | `#4b5261`                         |
| `--input`                                                              | `#7c8493`                         | `#697386`                         |
| `--focus-ring`                                                         | `#4338ca`                         | `#c7d2fe`                         |
| `--text-muted`                                                         | `#4b5563`                         | `#c2c7d0`                         |
| `--text-subtle`                                                        | `#64748b`                         | `#9aa3b2`                         |
| `--success` / `--success-foreground` / `--success-surface`             | `#166534` / `#ffffff` / `#dcfce7` | `#4ade80` / `#062b14` / `#12331f` |
| `--warning` / `--warning-foreground` / `--warning-surface`             | `#92400e` / `#ffffff` / `#fef3c7` | `#fbbf24` / `#3b2500` / `#3b2b0d` |
| `--error` / `--error-foreground` / `--error-surface`                   | `#b91c1c` / `#ffffff` / `#fee2e2` | `#f87171` / `#3b0a0a` / `#3d1717` |
| `--information` / `--information-foreground` / `--information-surface` | `#1d4ed8` / `#ffffff` / `#dbeafe` | `#60a5fa` / `#071e3d` / `#122b46` |

| Chart token        | Light     | Dark      |
| ------------------ | --------- | --------- |
| `--chart-series-1` | `#4f46e5` | `#818cf8` |
| `--chart-series-2` | `#c2410c` | `#fb923c` |
| `--chart-series-3` | `#0f766e` | `#2dd4bf` |
| `--chart-series-4` | `#7e22ce` | `#c084fc` |
| `--chart-series-5` | `#0369a1` | `#38bdf8` |
| `--chart-series-6` | `#be123c` | `#fb7185` |
| `--chart-series-7` | `#4d7c0f` | `#a3e635` |
| `--chart-series-8` | `#a16207` | `#facc15` |
| `--chart-grid`     | `#c5c9d1` | `#3e4554` |
| `--chart-axis`     | `#64748b` | `#9aa3b2` |

The implemented non-color foundation names are:

- typography: `--font-interface`, `--font-technical`,
  `--font-size-{display,heading-1..4,body-large,body,body-small,label,caption,data}`,
  matching line heights, weights, and heading/display letter spacing;
- spacing: `--space-{0,1,2,3,4,5,6,8,10,12,16,20,24}`;
- sizing: control heights, minimum touch target, icon sizes, shell dimensions,
  content widths, table rows, modal widths, and drawer width;
- radii: `--radius-{none,sm,md,lg,xl,pill}`;
- borders/focus: default and strong border widths, divider width, border style,
  focus-ring width, and focus-ring offset;
- elevation: `--elevation-{flat,raised,overlay,modal}`;
- motion: `--duration-{immediate,fast,standard,deliberate}` and
  `--motion-ease-{standard,entrance,exit}`.

The components consume semantic utility names rather than raw values. Technical
status colors appear only in Badge, Alert, invalid fields, and destructive
Button treatment. The homepage pairs status colors with visible text.

Global `:focus-visible` supplies an outline. Buttons and fields additionally
use the semantic ring with an offset. The global reduced-motion media query
reduces animation and transition duration and constrains iteration count; this
also applies to Spinner.

### Accepted token-layer clarification

The design-system model describes optional raw color primitive aliases such as
`--color-indigo-700`, but P1.4 intentionally recorded and implemented the
initial palette directly on semantic variables. No unresolved reference or
runtime conflict results. Separate raw color aliases remain deferred until
reuse or theming complexity justifies the additional layer; semantic variables
remain the only component-facing color contract.

## 6. Component contract validation

| Primitive | Documentation/runtime match                 | State validation                                           | Gap                                                                       |
| --------- | ------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------- |
| Button    | Variants, sizes, loading, and exports match | Native disabled, focus ring, `aria-busy`, minimum target   | Loading uses disabled mechanics; cancellation belongs to a future feature |
| Input     | Native contract matches                     | Disabled, read-only, focus, placeholder, invalid styling   | Error text association is not composed                                    |
| Textarea  | Native contract matches                     | Same field states; vertical resize                         | No auto-resize or counter                                                 |
| Select    | Native-only decision matches                | Native keyboard/disabled; shared focus and invalid styling | No custom select behavior                                                 |
| Label     | `htmlFor` and visual disabled match         | Native association                                         | Disabled styling is not propagated                                        |
| Card      | Six runtime exports match                   | Non-interactive                                            | Fixed heading levels require composition care                             |
| Badge     | Five variants match                         | Visible text required                                      | No inherent status role                                                   |
| Alert     | Four variants and three exports match       | Live-role defaults documented                              | Static alerts may need an explicit non-live role                          |
| Separator | Horizontal and decorative default match     | Native/presentation semantics                              | Vertical behavior deferred                                                |
| Spinner   | Two runtime names and three sizes match     | Status label and reduced motion                            | No determinate progress                                                   |

There are no hidden runtime dependencies, duplicate primitive names, or client
directives. Public exports resolve during type checking and production build.

## 7. Accessibility contract

### Currently supported

- Native button, input, textarea, select, label, and separator behavior.
- Browser keyboard behavior for all native controls.
- Global and component-level visible focus treatment.
- Explicit label/control association through `htmlFor` and `id`.
- Invalid styling driven by `aria-invalid`.
- Button loading communication through `aria-busy`; Spinner supplies
  screen-reader-only status text.
- Button and field minimum target heights of at least 44px.
- System-preference dark tokens with documented representative contrast.
- Reduced-motion handling for animation and transitions.
- Visible status words in the preview, so color is not the only cue.

### Not yet validated

No automated browser accessibility tool, component test runner, screen-reader
test, forced-colors test, touch-device test, browser zoom/reflow audit, or
cross-browser matrix exists. The representative P1.4 contrast calculations are
documented, but the full rendered experience has not received an independent
WCAG audit. The project therefore targets WCAG 2.2 AA and must not claim full
conformance.

## 8. Future application-shell boundary

The shell is not the next approved implementation task. When contract evidence
and a representative journey justify a shell task, its smallest proposed
boundary is:

| Concept                | Proposed shell scope                                 | Current decision                                  |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| Root application shell | Shared landmark and responsive composition           | Proposed for a later shell task                   |
| Content region         | Main landmark, width, gutters, skip destination      | Proposed for that same task                       |
| Page header            | Reusable title/description/status/action structure   | Proposed only when a real route needs it          |
| Sidebar                | Desktop primary navigation                           | Deferred until multiple useful destinations exist |
| Mobile navigation      | Accessible equivalent to approved primary navigation | Deferred with Sidebar                             |
| Topbar                 | Global utilities only                                | Deferred; no current global utility exists        |
| Breadcrumb             | Hierarchical location aid                            | Deferred until route depth demonstrates need      |
| Theme control          | Manual preference control                            | Deferred; system preference remains sufficient    |
| Responsive behavior    | Mobile-first content order and navigation adaptation | Required when shell work is approved              |

An empty dashboard, duplicated sidebar/topbar navigation, or links to
unimplemented modules are outside this boundary.

## 9. Proposed navigation information architecture

This information architecture is **proposed, not approved**. A destination
should not appear in primary navigation until it offers a real, permitted
experience or an explicitly approved internal tool.

| Destination | Purpose                                                     | Status                | Route candidate | Engine dependency                          | Before engine integration?                    | Audience                      |
| ----------- | ----------------------------------------------------------- | --------------------- | --------------- | ------------------------------------------ | --------------------------------------------- | ----------------------------- |
| Overview    | Orient users and expose available experiences               | Homepage preview only | `/`             | None for orientation                       | Yes, if it describes only available work      | Product-facing                |
| Panchang    | Date/location Panchang experience                           | Unimplemented         | `/panchang`     | High                                       | No, except an approved structural prototype   | Product-facing                |
| Kundali     | Birth-chart input and result exploration                    | Unimplemented         | `/kundali`      | High                                       | No, except an approved structural prototype   | Product-facing                |
| Matchmaking | Explain and present an approved comparison contract         | Unimplemented         | `/matchmaking`  | High                                       | No                                            | Product-facing                |
| Prediction  | Present supported timing/prediction output with limitations | Unimplemented         | `/prediction`   | High                                       | No                                            | Product-facing                |
| Reports     | View or export approved generated reports                   | Unimplemented         | `/reports`      | High; may later need persistence           | No                                            | Product-facing                |
| Validation  | Inspect contracts, fixtures, and engine compatibility       | Unimplemented         | `/validation`   | High                                       | Only after an internal-tool scope is approved | Internal-only by default      |
| Settings    | User, theme, calculation, or workspace preferences          | Unimplemented         | `/settings`     | Depends on settings; auth for account data | No current need                               | Product-facing when justified |

## 10. API contract validation

| Contract area              | Current state                                                                                                |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Integration implementation | None                                                                                                         |
| API base URL               | Undefined                                                                                                    |
| Transport                  | HTTPS JSON is proposed, not approved                                                                         |
| Versioning                 | Explicit API/schema version negotiation is proposed                                                          |
| Environment variables      | None defined                                                                                                 |
| Request validation         | Product format validation plus authoritative server/engine validation is intended; tool and schemas unknown  |
| Response validation        | Runtime decoding is required; tool and schemas unknown                                                       |
| Errors                     | Proposed normalized product categories exist; engine envelope mapping is unknown                             |
| Time zone                  | Canonical IANA zone and explicit location/time assumptions are required; engine field contract unknown       |
| Browser/API boundary       | Server-side adapter is preferred when credentials, privacy, CORS, or normalization require it                |
| Fetching                   | Server-first is proposed for initial read/result rendering; client fetching only for justified interactivity |
| Mock data                  | Structural placeholders are allowed; fabricated astrology output is not an authoritative result              |
| Development fallback       | API failure must remain a visible failure; it must never silently return fake astrology data                 |

No endpoint path, request field, response field, or FastAPI-specific behavior is
authoritative in this repository. The external engine may use FastAPI, but that
assertion must be validated against engine-owned documentation before it affects
Playground code.

## 11. Engine integration prerequisites

| Prerequisite                      | Classification      | Evidence or gap                                                    |
| --------------------------------- | ------------------- | ------------------------------------------------------------------ |
| Reachable non-production engine   | Unavailable         | No base URL or connectivity contract                               |
| Authoritative API description     | Unavailable         | No OpenAPI document or equivalent is referenced                    |
| Strict request contracts          | Unavailable         | Required conceptually, fields unknown                              |
| Response schemas and examples     | Unavailable         | No authoritative payload or fixture                                |
| CORS policy                       | Unavailable         | Browser access is not approved                                     |
| Environment configuration         | Unavailable         | No variable names or validation behavior exist                     |
| Error envelope                    | Partially available | Product categories proposed; engine mapping absent                 |
| Time-zone handling                | Partially available | IANA/context requirements documented; engine representation absent |
| Health/readiness endpoint         | Unavailable         | No path or semantics documented                                    |
| Endpoint/API version stability    | Unavailable         | Versioning intent exists; supported versions and windows absent    |
| Authentication/signing            | Deferred            | Need and credential model are unknown                              |
| Rate limits/timeouts/retries      | Deferred            | Principles exist; authoritative limits do not                      |
| Sanitized representative fixtures | Unavailable         | Testing strategy requires them; none are checked in                |

The unavailable contract and environment items block real-data integration.
They do not block documentation, token, or primitive maintenance.

## 12. Mock and static data policy

| Data form                     | Decision                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| Placeholder copy              | Approved for layout and content hierarchy when clearly generic                           |
| Structural mock data          | Proposed for visual prototypes when labelled as mock and free of fabricated claims       |
| Checked-in response fixtures  | Approved only when sanitized, traceable to an authoritative engine version, and labelled |
| Hand-written astrology values | Rejected as a source of truth or realistic result                                        |
| Current engine snapshots      | Proposed only as noncanonical, version-labelled fixtures with provenance                 |
| Fake successful API responses | Rejected as production fallback behavior                                                 |

Mocks must never cross the production integration boundary silently. API
failure, schema mismatch, or unavailable engine state must remain visible and
must not be converted into invented astrology output.

## 13. State-management decision

The current foundation needs no React state, URL state, query library, global
store, or form library.

For the first approved integration slice:

- prefer Server Components for initial data loading and presentation;
- use Client Components only around interactions that require browser state;
- keep transient interaction state local;
- use URL state only for non-sensitive, shareable navigation/filter state;
- do not place birth details, coordinates, or other sensitive inputs in URLs;
- defer TanStack Query until client-side caching/revalidation requirements are
  demonstrated;
- reject a global store until multiple owners and reset/persistence rules are
  documented;
- evaluate a form library only after form and validation complexity is known.

## 14. Form strategy decision

Future forms should start with native controls and the existing primitives.
This is a proposed strategy, not authorization to implement forms.

- Feature code owns in-progress values and client-side usability validation.
- Server/integration boundaries repeat authoritative validation before engine
  requests.
- Runtime request validation must follow the approved engine schema; a library
  choice is deferred.
- Date and time remain explicit, reviewable values; unknown birth time is never
  invented.
- Location selection and IANA time-zone confirmation are separate concerns.
- Latitude/longitude include units, sign/hemisphere convention, precision, and
  engine-supported ranges.
- Advanced calculation settings require authoritative defaults, meanings, and
  compatibility rules.
- Field errors need programmatic descriptions; submission failures need an
  error summary and deliberate focus movement.

## 15. Theme strategy validation

Dark mode currently follows `prefers-color-scheme`; there is no manual control,
theme manager, client script, cookie, or persistence.

A future shell should not add a theme switch merely because a shell exists. A
manual choice remains deferred until product need is established. If approved,
the implementation must define system/light/dark precedence, persistence,
server-visible initial preference where possible, and a pre-paint strategy that
avoids hydration mismatch or a theme flash. A third-party theme manager is not
currently necessary. Keyboard access, accessible naming, forced-colors
behavior, and contrast in every mode would be acceptance criteria.

## 16. Proposed route strategy

| Route          | Proposed purpose                      | Status                            | API dependency                   | Approval                                                 | First visual milestone?                              |
| -------------- | ------------------------------------- | --------------------------------- | -------------------------------- | -------------------------------------------------------- | ---------------------------------------------------- |
| `/`            | Overview and available experiences    | Implemented as foundation preview | None                             | Current route approved; future overview content proposed | Yes                                                  |
| `/panchang`    | Panchang journey                      | Unimplemented                     | Required                         | Proposed only                                            | Candidate only if selected as representative journey |
| `/kundali`     | Kundali journey                       | Unimplemented                     | Required                         | Proposed only                                            | Candidate only if selected instead                   |
| `/matchmaking` | Comparison journey                    | Unimplemented                     | Required                         | Proposed only                                            | No without explicit selection                        |
| `/prediction`  | Prediction result experience          | Unimplemented                     | Required                         | Proposed only                                            | No                                                   |
| `/reports`     | Report list/view/export               | Unimplemented                     | Required; persistence may follow | Proposed only                                            | No                                                   |
| `/validation`  | Internal contract/fixture validation  | Unimplemented                     | Required                         | Proposed internal route                                  | Possible only in an approved internal-tool task      |
| `/settings`    | Product/account/workspace preferences | Unimplemented                     | Variable; auth for account state | Proposed only                                            | No                                                   |

Stable paths should be introduced only with approved route purpose and contract.
No route should be created as an empty navigation target.

## 17. Future environment contract

No environment file or variable exists today.

- Prefer a server-only `BHAKTIASTRO_API_URL` for the engine base URL.
- A public `NEXT_PUBLIC_BHAKTIASTRO_API_URL` is rejected by default and may be
  introduced only if direct browser access, CORS, credential exposure, privacy,
  and abuse controls are explicitly approved.
- Missing server configuration should fail validation with a clear
  environment-safe error before an engine request.
- Production must require HTTPS and an approved environment/version.
- Local development may target an explicitly configured non-production engine;
  it must not silently substitute fabricated data.
- Public variables contain no secret, token, signing key, private host, or
  sensitive tenant configuration.

Variable names remain proposed until the engine access model is authoritative.
No `.env` or example file should be added before that decision.

## 18. Error and loading UX contracts

Future features must define:

- **Initial:** required context and valid next action are clear.
- **Loading:** honest status is announced; layout remains stable; timeout and
  cancellation behavior are defined where relevant.
- **Success:** technical completion and provenance are explicit.
- **Empty:** absence is explained without implying an engine failure.
- **Validation error:** identifies the input, problem, and correction.
- **API error:** maps to a user-safe category with retry guidance when safe.
- **Unavailable:** explains temporary or permanent inability.
- **Partial data:** identifies what succeeded, what is missing, and whether the
  result remains meaningful.
- **Stale data:** introduced only if caching is approved; engine version,
  freshness, and refresh action must be visible.

Technical status is separate from astrology interpretation. A successful
request does not mean a favorable result; an astrology score is not an API
health indicator.

## 19. Security and privacy boundary

- Do not persist birth dates, exact times, coordinates, location names, or
  comparison-person data by default.
- Do not place sensitive birth or relationship details in URL paths or query
  parameters.
- Transmit only fields required by the active engine request.
- Keep privileged credentials and tenant context at trusted server boundaries.
- Do not log full personal input, raw payloads, or derived charts without an
  approved redaction and retention policy.
- Do not use browser storage before a documented need, lifecycle, and deletion
  behavior exist.
- Do not add analytics before explicit approval, consent requirements, data
  minimization, and deletion behavior are defined.
- “Bride” and “groom” data receives the same sensitive-data treatment as any
  person profile; neutral labels remain preferred where requirements permit.

## 20. Performance assumptions

The current homepage is statically generated and has no network or client-state
work. Production dependencies are limited to Next.js, React, and React DOM.
The validation build reports a 123 B route payload and 102 kB shared first-load
JavaScript for `/`. Server Components remain the default to minimize client
boundaries.

Future risks include dense tables, responsive chart rendering, accessible
alternatives, export/print work, and engine latency. Dynamic imports are
justified only for measured, non-critical client-heavy visualization or editor
code. API work must define latency budgets, timeout, cancellation, and
streaming/partial-result semantics before optimizing. No cache, prefetch, or
visualization optimization is approved yet.

## 21. Testing strategy

| Layer               | Current availability | Future purpose                                            |
| ------------------- | -------------------- | --------------------------------------------------------- |
| Static checks       | Available            | Formatting, linting, type checking, production build      |
| Unit tests          | Deferred             | Pure mapping, validation, and utility behavior            |
| Component tests     | Deferred             | Primitive/pattern behavior and state contracts            |
| Accessibility tests | Deferred             | Automated rules plus keyboard/screen-reader manual review |
| Integration tests   | Deferred             | Adapter behavior, errors, timeouts, and server boundaries |
| End-to-end tests    | Deferred             | Representative journeys against controlled environments   |
| Visual regression   | Deferred             | Theme, responsive, state, and visualization stability     |
| API contract tests  | Deferred and blocked | Authoritative schema and version compatibility            |

Tool adoption requires a separate evidence-based decision. P1.5's lockfile
mention of Playwright is only an optional Next.js peer declaration; Playwright
is not installed or configured.

## 22. Documentation discrepancies

| Discrepancy                                                                                                           | Classification         | Resolution                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| `ARCHITECTURE.md` said only documentation existed and deferred the already accepted framework                         | Corrected in this task | Records the current single-app structure and accepted framework                                                 |
| `TECH_STACK.md` still timed UI framework selection after a future prototype                                           | Corrected in this task | Separates accepted foundation from deferred product tooling                                                     |
| ROADMAP 0.3 proposed establishing tokens/primitives already delivered by P1.4/P1.5                                    | Corrected in this task | 0.3 now applies and evaluates the existing foundation                                                           |
| Original 0.2 exit criteria implied an authoritative tested engine journey could be completed from repository evidence | Corrected in this task | 0.2 is the repository validation gate; API specification is the next blocker-removal task                       |
| `DESIGN_SYSTEM.md` retained future-tense component, token, and font statements after P1.4/P1.5                        | Corrected in this task | Statements now distinguish implemented foundation from deferred components and font delivery                    |
| Token-layer prose implied raw color aliases that P1.4 did not implement                                               | Accepted clarification | Semantic variables are the canonical initial palette; raw aliases remain deferred                               |
| `README.md` says shared components have not started, but P1.5 primitives exist                                        | Accepted clarification | README is outside this task's update list; `COMPONENTS.md` and this inventory are authoritative for current UI  |
| `UI_GUIDELINES.md` describes implemented token groups in future tense                                                 | Accepted clarification | DESIGN_SYSTEM owns current token status; UI_GUIDELINES remains intent guidance and is outside this update scope |
| MASTER's framework non-goal refers to the initial documentation milestone                                             | Accepted clarification | It is historical scope, not a current framework decision                                                        |
| Engine transport, schema, environment, and health assumptions remain unknown                                          | Material blocker       | Must be resolved by the recommended API contract task before real integration                                   |
| Hosting, manual theme, state/form libraries, WordPress, SaaS, and authentication vendors remain undecided             | Deferred decision      | None is required for the current foundation                                                                     |

## 23. Risk register

| Risk                                      | Impact | Likelihood   | Mitigation                                                                 | Owner layer               | Blocking?                   |
| ----------------------------------------- | ------ | ------------ | -------------------------------------------------------------------------- | ------------------------- | --------------------------- |
| UI built against undocumented engine APIs | High   | High         | Complete authoritative API contract specification first                    | Integration/engine owners | Yes, for real data          |
| Astrology logic duplicated in Playground  | High   | Medium       | Keep calculations engine-owned; map only presentation models               | Architecture/integration  | Yes if proposed             |
| Fake mock output appears authoritative    | High   | Medium       | Label mocks; require provenance; never use fake production fallback        | Product/testing           | Yes for realistic prototype |
| Dependencies installed before need        | Medium | Medium       | Separate decision with representative requirement and maintenance review   | Technical governance      | No                          |
| Excess Client Components                  | Medium | Medium       | Server-first default; isolate interactive boundaries                       | Experience/feature        | No                          |
| Inaccessible custom controls              | High   | Medium       | Native-first; require behavior/a11y validation before custom widgets       | UI                        | Yes for affected control    |
| Theme hydration mismatch                  | Medium | Low now      | Keep system-only; define pre-paint/persistence contract before manual mode | Platform/UI               | No                          |
| Sensitive birth data stored or logged     | High   | Medium       | No persistence by default; redact URLs/logs/storage                        | Platform/integration      | Yes for data features       |
| Route churn and empty destinations        | Medium | Medium       | Add routes only with approved purpose and representative journey           | Experience                | No                          |
| Component taxonomy drift                  | Medium | Medium       | Keep barrel/docs inventory and maturity review synchronized                | UI governance             | No                          |
| Design-token divergence                   | Medium | Low          | Maintain one canonical stylesheet and automated reference audit            | Design system             | No                          |
| Engine version or error incompatibility   | High   | High         | Version contract, runtime decoding, fixtures, contract tests               | Integration/engine owners | Yes                         |
| Chart/table performance harms access      | Medium | Medium later | Benchmark representative data with accessible alternatives                 | Visualization/feature     | No current work             |

## 24. Decision register

| Decision                       | Status                                | Current direction                                                                                              |
| ------------------------------ | ------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Application-shell timing       | Proposed                              | Wait until a representative journey or internal tool demonstrates shell needs                                  |
| Route strategy                 | Proposed                              | Add stable routes only with approved purpose; `/` remains the sole current route                               |
| Navigation scope               | Proposed                              | Do not expose empty module destinations; sidebar/mobile navigation require multiple useful routes              |
| State management               | Proposed                              | Server-first, local state for real interactions, no global/query library yet                                   |
| Form strategy                  | Proposed                              | Native-first; feature validation plus authoritative server validation                                          |
| Theme strategy                 | Approved current / Deferred future    | System preference is current; manual switching and persistence are deferred                                    |
| API integration boundary       | Approved                              | Versioned adapter; runtime decoding; UI receives presentation models, never raw engine payloads                |
| Mock-data policy               | Approved boundary / Proposed fixtures | No fabricated authoritative results or silent fallback; sanitized versioned fixtures require engine provenance |
| Test-tool adoption             | Deferred                              | Select tools only with the first behavior/contract testing requirement                                         |
| Privacy defaults               | Approved                              | No persistence, sensitive URLs, browser storage, or analytics by default                                       |
| Direct browser-to-engine calls | Rejected by default                   | Prefer a trusted server boundary unless a public API contract proves direct access safe                        |
| Dashboard-first implementation | Rejected for the next task            | It does not remove the current engine contract blocker                                                         |

## 25. Recommended next task

### BhaktiAstro Engine API Contract Specification

- **Task type:** documentation, external contract discovery, and
  consumer/provider alignment.
- **Purpose:** establish the minimum authoritative contract required for one
  representative read/calculation journey before any API client, module page,
  or application shell is built.
- **Suggested branch:** `docs/engine-api-contract-specification`
- **Suggested commit:** `docs(api): specify engine integration contract`

#### Allowed files

- a new `docs/ENGINE_API_CONTRACT.md`;
- `docs/API_INTEGRATION.md`;
- `docs/ARCHITECTURE.md`;
- `docs/ROADMAP.md`;
- `docs/TECH_STACK.md`;
- `docs/MASTER.md`;
- `docs/CHANGELOG.md`;
- sanitized, engine-provided example payloads only if provenance, engine
  version, and noncanonical status are documented.

#### Prohibited files and work

- `app/`, `components/`, `lib/`, `styles/`, and runtime configuration;
- package or lockfile changes;
- environment files;
- API client implementation;
- application shell, routes, navigation, forms, or domain components;
- copied calculation logic or invented endpoint schemas;
- authentication, persistence, WordPress, or SaaS implementation.

#### Dependencies

No npm dependency. The task depends on access to engine-owned documentation or
an engine maintainer who can confirm:

- non-production base URL and reachability;
- authoritative API description and version;
- one representative endpoint and strict request/response examples;
- error envelope, time-zone rules, partial-data behavior, and identifiers;
- health/readiness behavior;
- CORS and credential model;
- timeout, rate-limit, retention, and compatibility expectations.

#### Acceptance criteria

- one representative journey is selected;
- every request and response field is authoritative and versioned;
- sanitized valid, invalid, and failure examples have provenance;
- server/browser boundary and environment-variable names are decided;
- error normalization and time-zone mapping are explicit;
- health, CORS, credential, timeout, and compatibility rules are recorded;
- unknowns retain owners and blocking status;
- no runtime code, dependency, or fabricated astrology value is introduced;
- the next thin implementation task can be scoped without inventing a contract.

## 26. Completion record

The 0.2 repository validation is complete when this document and its owning
documents are committed, source and docs checks pass, and runtime behavior
remains unchanged. External engine contract readiness is intentionally not
claimed; it is the blocking subject of the recommended next task.
