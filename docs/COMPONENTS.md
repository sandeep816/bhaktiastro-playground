# Component Architecture

## Relationship to the design system

This document owns component boundaries, contracts, state ownership, and
maturity. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) owns component naming, visual
foundations, standard state treatments, token layers, and accessibility
requirements. Neither document authorizes component implementation by itself.

## Purpose

This document defines the component taxonomy and ownership model. It records
the implemented P1.5 primitive slice while keeping all other categories
future-facing. It does not authorize additional implementation.

## Component principles

- Components receive explicit, presentation-ready data.
- Engine request or response objects do not cross into visual components.
- Accessibility behavior is part of the component contract.
- Composition is preferred over large configuration surfaces.
- State is kept as close as possible to the interaction that owns it.
- Shared components are created from demonstrated reuse, not predicted reuse.
- Channel-specific behavior is wrapped at the edge.

## Proposed taxonomy

### Foundations

Design tokens and non-visual policies:

- color, typography, spacing, sizing, and elevation;
- motion and reduced-motion rules;
- breakpoints or container-query conventions;
- iconography and domain symbol semantics;
- localization and formatting conventions.

### Primitives

Small accessible building blocks:

- button, link, icon, and text;
- text field, select, checkbox, radio, and field message;
- heading, divider, surface, stack, cluster, and grid;
- dialog, disclosure, tabs, tooltip, and live region.

Primitives must not know about astrology or engine transport.

#### P1.5 implemented inventory

The first primitive slice is project-owned and dependency-free:

| Primitive                      | Contract summary                                                                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                       | Native button; primary, secondary, outline, ghost, and destructive variants; small, medium, and large sizes; disabled and loading states |
| `Input`                        | Native text input with disabled, read-only, placeholder, focus, and `aria-invalid` styling                                               |
| `Textarea`                     | Native multiline input with the same field states and vertical resize                                                                    |
| `Select`                       | Native single select; no custom listbox, search, multi-select, or portal behavior                                                        |
| `Label`                        | Native label with `htmlFor` association and a visual disabled state                                                                      |
| `Card`                         | Minimal header, title, description, content, and footer composition                                                                      |
| `Badge`                        | Neutral and technical information, success, warning, and error variants                                                                  |
| `Alert`                        | Technical status container with title and description composition; urgent errors use `alert`, other statuses use `status`                |
| `Separator`                    | Horizontal native separator; decorative by default and optionally semantic                                                               |
| `Spinner` / `LoadingIndicator` | Accessible loading label with small, medium, and large sizes and reduced-motion compliance                                               |

Public imports come from `components/ui/index.ts`. Internal class composition
and shared field styling are not public component contracts. All styling
consumes semantic Tailwind mappings; the primitives contain no raw color
values, product state, engine knowledge, or client-only state.

The public barrel contains 10 primitive families, 18 runtime export names, and
14 TypeScript type export names. None of the current primitives declares a
Client Component boundary. Exact props, limitations, native semantics, and
deferred behavior are inventoried in
[Discovery and Contract Validation](DISCOVERY_AND_CONTRACT_VALIDATION.md).

Vertical separators, custom selects, icon-only buttons, dismissible alerts,
domain form composition, navigation, overlays, and the remaining proposed
taxonomy are deferred.

#### P1.7 Panchang product boundary

No component is added by P1.7. Future Panchang components will receive only the
validated `PanchangViewModel`, which contains:

- four ordered timing items with explicit available/unavailable state;
- five ordered element items with multilingual names, technical details, and
  nullable end times;
- Sun and Moon technical position items with raw finite numbers.

The future feature owns an explicit discriminated state union: `idle`,
`validating`, `submitting`, `success`, `validation_error`,
`engine_validation_error`, `engine_technical_error`, `proxy_error`, and
`unavailable`. Only `success` contains a result. Error objects keep source/code
separate from safe titles and messages.

#### P1.8 implemented Panchang composition

[Panchang Screen Layout and UX](PANCHANG_SCREEN_UX.md) owns the contract for
these eight implemented composed components:

- `PanchangPage`;
- `PanchangCalculatorForm`;
- `PanchangResultPanel`;
- `PanchangTimingGrid`;
- `PanchangElementsGrid`;
- `PanchangCelestialSummary`;
- `PanchangEmptyState`; and
- `PanchangErrorState`.

Fieldsets remain local to the form until real complexity demonstrates a
separate boundary. The composition reuses only existing primitives and native
semantic elements. It authorizes no new primitive, navigation, dashboard, or
other domain screen.

`PanchangPage` owns component-memory form/result state and the browser
submission flow. `PanchangCalculatorForm` renders the four ordered fieldsets.
`PanchangResultPanel` selects exactly one discriminated UI state, while the
three result compositions receive only mapped view-model data. Empty and error
components render no raw transport payload or fabricated domain value.

### Patterns

Reusable interaction compositions:

- form section and error summary;
- date, time, place, and time-zone entry;
- step flow and review panel;
- loading, empty, unavailable, and retry states;
- summary card, detail panel, filter bar, and data table;
- consent notice and sensitive-data disclosure.

### Astrology UI

Domain-aware presentation components:

- chart frame and accessible chart summary;
- planet, sign, house, and aspect labels;
- placement list and aspect matrix;
- chart legend and selection details;
- interpretation section and methodology note.

These components may understand product-facing astrology concepts but must not
calculate them.

### Features

Journey-specific compositions:

- chart input;
- chart explorer;
- interpretation explorer;
- future comparison or transit experiences;
- future saved profiles and history.

Features coordinate components, product state, and integration services.

### Channel shells

Deployment-specific composition:

- standalone web shell;
- WordPress embed, block, or plugin shell;
- SaaS workspace shell;
- authentication and entitlement gates.

Channel shells may provide navigation, configuration, and session context, but
must not fork core feature behavior.

## Contract shape

A component contract should document:

- purpose and non-responsibilities;
- required and optional inputs;
- emitted events;
- controlled or uncontrolled state behavior;
- loading, empty, error, and disabled behavior;
- keyboard and focus interaction;
- accessible name and description requirements;
- responsive and localization behavior;
- privacy implications;
- test scenarios.

## State ownership

| State                                       | Preferred owner              |
| ------------------------------------------- | ---------------------------- |
| Open/closed, selected tab, local disclosure | Component or pattern         |
| In-progress form values and validation      | Feature                      |
| Normalized result view model                | Feature/product model layer  |
| Engine request, retry, cache, compatibility | Integration layer            |
| Current user and session                    | Auth/platform boundary       |
| Workspace, tenant, entitlements             | SaaS shell/platform boundary |
| Theme and locale                            | Application or channel shell |

Do not introduce global state for convenience. Cross-cutting state requires a
documented owner, lifecycle, persistence policy, and reset behavior.

## Visualization contracts

Visualizations should accept normalized geometry or presentation data, not
derive astrological results. Their contracts must include:

- stable identifiers for interactive marks;
- labels and descriptions independent of color;
- selection and focus state;
- textual or tabular alternatives;
- deterministic ordering;
- handling for dense, missing, or partial data;
- export behavior if export is a product requirement.

## Component maturity

Proposed maturity levels:

1. **Experimental** — local to a prototype; API may change freely.
2. **Candidate** — reused in more than one context and accessibility-reviewed.
3. **Stable** — documented, tested, versioned, and safe for channel reuse.
4. **Deprecated** — replacement and removal path documented.

Only stable components should be exposed to WordPress or external consumers.

## Documentation and testing expectations

When implementation begins, reusable components should include:

- examples for normal, edge, and failure states;
- interaction and accessibility notes;
- automated behavior and accessibility checks;
- visual regression coverage where appearance communicates meaning;
- contract tests for integration-facing view models;
- a changelog entry for breaking changes.

P1.5 has no approved automated test framework. Its initial primitive contracts
therefore use format, lint, typecheck, production-build, and static
accessibility validation. Automated behavior, accessibility, and visual
regression coverage remain required before candidate or stable maturity.
