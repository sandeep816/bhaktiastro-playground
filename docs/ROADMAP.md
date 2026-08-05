# Release Roadmap

The roadmap is outcome-based. Dates should be added only when ownership,
capacity, and external engine availability are known.

## 0.1 — Documentation foundation

**Goal:** establish product scope and architectural boundaries before code.

Deliverables:

- repository purpose, goals, and non-goals;
- product vision and experience principles;
- architecture and future folder strategy;
- technology selection criteria;
- UI and component guidelines;
- API, WordPress, SaaS, and authentication integration direction;
- documentation changelog.

Exit criteria:

- all foundational documents agree that the engine is external;
- major technology and vendor choices are visibly marked as deferred;
- future implementation has an explicit boundary and decision process.

## 0.1.1 — Application foundation

**Goal:** establish a minimal, validated application shell without product
features.

Deliverables:

- Next.js 15 and React 19 with TypeScript and the App Router;
- Tailwind CSS, ESLint, Prettier, pnpm, and absolute imports;
- empty boundaries for future components, utilities, styles, and public assets;
- a minimal homepage with no navigation or feature behavior.

Exit criteria:

- linting, formatting, type checking, and the production build pass without
  warnings;
- no astrology calculations, API integration, forms, authentication, shared UI
  components, or business logic exist.

## P1.3 — Design system foundation

**Goal:** define a reusable, accessible, and spiritually refined visual system
without changing application code.

Deliverables:

- product personality and restrained visual direction;
- semantic color, typography, spacing, sizing, radius, border, and elevation
  systems;
- responsive layouts, accessibility requirements, component naming, states,
  and data-visualization rules;
- astrology-specific presentation guidance that remains separate from
  technical status and engine logic;
- an explicit implementation boundary for P1.4.

Exit criteria:

- `DESIGN_SYSTEM.md` is consistent with product, UI, component, and
  architecture boundaries;
- light and dark mode intent is documented without CSS or theme implementation;
- no dependencies, components, pages, or application configuration are changed.

## P1.4 — Design token and theme implementation

**Goal:** implement the approved foundation as theme tokens without building
product components or the application shell.

**Status:** Implemented.

Delivered:

- CSS variables and Tailwind theme mapping;
- initial light and dark semantic palettes with recorded contrast results;
- typography, spacing, sizing, radius, border, shadow, and motion tokens;
- Geist-first typography tokens with dependency-free system fallbacks;
- system-preference dark mode, visible focus treatment, chart tokens, and
  reduced-motion behavior;
- a minimal homepage token preview retaining the original content.

Exclusions:

- shadcn/ui or another component library;
- dashboard shell, navigation, forms, charts, API integration, authentication,
  or astrology calculations.

Exit criteria:

- format, lint, typecheck, and production build pass;
- light and dark tokens are explicit and consistently mapped through Tailwind;
- no prohibited dependency or feature implementation is introduced.

## P1.5 — UI primitive foundation

**Goal:** establish the first accessible primitive component contracts and
implement only the approved primitive scope.

**Status:** Implemented.

Delivered:

- project-owned `Button`, `Input`, `Textarea`, native `Select`, `Label`, `Card`,
  `Badge`, `Alert`, `Separator`, and `Spinner`/`LoadingIndicator` primitives;
- explicit public exports from `components/ui/index.ts`;
- semantic-token styling for light and dark modes;
- native semantics, visible focus, disabled, invalid, read-only, loading, and
  reduced-motion behavior where applicable;
- a compact homepage preview with no product workflow or business logic.

No component, class-composition, icon, or accessibility dependency was added.
Automated component and accessibility tests remain deferred until a test
foundation is approved; P1.5 was validated with formatting, linting, type
checking, production build, and static accessibility review.

P1.5 does not authorize a dashboard shell, navigation, domain forms, domain
components, API integration, authentication, or astrology logic.

## P1.6 — BhaktiAstro Engine server proxy foundation

**Goal:** establish the smallest trusted, same-origin transport boundary for
the approved Engine health and Panchang contracts.

**Status:** Implemented.

Delivered:

- server-only `BHAKTIASTRO_ENGINE_URL` validation with no implicit fallback;
- native-fetch Engine client with a ten-second timeout, no retries, redirects,
  or caching;
- same-origin `GET /api/engine/health` and `POST /api/engine/panchang` route
  handlers mapped to Engine `/api/v1` routes;
- strict local Panchang request guards with exact keys, ranges, finite-number
  checks, and no scalar coercion;
- distinct forwarding for Engine framework `422`, Engine technical error
  schema `1.0`, and Playground-owned proxy failures;
- a strict unknown JSON boundary for successful Panchang responses pending
  full response typing.

No form, result UI, application shell, navigation, authentication, caching,
external dependency, or astrology calculation was introduced.

The next task is the focused Panchang integration contract and UI planning
slice: establish representative Engine fixtures, complete response typing and
mapping, and define the form/result states before building either screen.

## P1.7 — Panchang UI contract and response mapping

**Goal:** create a safe typed product boundary between the Panchang proxy and a
future visual screen without building that screen.

**Status:** Implemented.

Delivered:

- ordered form-string contract for the exact current request fields, with
  visible documented defaults and strict conversion to transport numbers;
- strict runtime projection of the 11 approved first-screen response sections;
- deterministic, interpretation-free timing, element, and planet view model;
- explicit idle, validating, submitting, success, validation, Engine, proxy,
  and unavailable states;
- pure mapping for local, framework `422`, Engine technical, proxy, and invalid
  response failures.

The projection intentionally selects approved display fields and rejects a
response when any selected field is invalid. It does not copy the complete
Engine schema. No structural fixture was added because no verified,
non-fabricated value set is available in this repository.

The following documentation task, **P1.8 — Panchang screen layout and UX
specification**, is recorded below.

## P1.8 — Panchang screen layout and UX specification

**Goal:** approve the first Engine-backed screen behavior before React
implementation.

**Status:** Documentation complete.

Delivered in [Panchang Screen Layout and UX](PANCHANG_SCREEN_UX.md):

- product-facing `/panchang` purpose with no navigation requirement;
- exact hierarchy and desktop, tablet, and mobile layouts;
- fields, defaults, interactions, loading, success, and error presentation;
- accessibility, privacy, language, visual, performance, and test criteria;
- smallest component inventory, primitive reuse, and client/server boundary;
- explicit P1.8 Runtime implementation scope.

This documentation milestone created no route, dependency, fixture, or mock
result. Its bounded runtime task is recorded below.

## P1.8 Runtime — Panchang visual screen

**Goal:** implement the approved first Engine-backed visual workflow without
adding another product module.

**Status:** Implemented.

Delivered:

- server-rendered `/panchang` route metadata with a focused client interaction
  boundary;
- the eight approved composed components and explicit feature barrel;
- four ordered input groups using the P1.7 string conversion contract;
- same-origin submission through `POST /api/engine/panchang`;
- exact idle, validating, submitting, success, local validation, Engine
  validation, Engine technical, proxy, and unavailable state handling;
- mapped Timing, Panchang Elements, and Sun/Moon technical output only;
- approved responsive layout, wrapping, live feedback, and focus behavior.

No dependency, homepage link, navigation, dashboard, mock result, fallback
calculation, persistence, or additional route was added. Automated
component/integration tests remain deferred because no test runner is approved,
and live Engine calculation verification was unavailable because no Engine was
running locally.

The next incomplete task is **P1.9 — Panchang Verification and Test
Foundation**: approve the smallest test tooling, cover contracts and screen
state behavior, and verify the real proxy flow against a controlled running
Engine without expanding product scope.

## 0.2 — Discovery and contract validation

**Goal:** reconcile the implemented repository foundation, identify the
contracts required by the first user journey, and prevent implementation from
depending on unvalidated engine assumptions.

**Status:** Implemented as a repository validation gate. External engine
contract specification remains blocked on engine-owned evidence.

Delivered:

- exact repository, dependency, script, page, token, and public UI inventories;
- source-to-document component and design-token validation;
- accessibility support and untested-boundary record;
- proposed shell, navigation, route, state, form, theme, environment, error,
  privacy, performance, and testing contracts;
- API readiness and engine prerequisite classification;
- mock-data policy, discrepancy register, risk register, and decision register;
- one evidence-based next task with explicit scope.

The original assumption that repository discovery could also validate a tested
engine journey was too broad: no authoritative API description, base URL, or
fixture is available here. The next recommended task is **BhaktiAstro Engine API
Contract Specification**, defined in
`DISCOVERY_AND_CONTRACT_VALIDATION.md`. It precedes runtime integration and does
not authorize an application shell.

## 0.3 — Visual prototype

**Goal:** prove the interaction and visual language with realistic data.

Candidate work:

- apply and evaluate the established design tokens and accessible primitives;
- prototype input, loading, error, summary, and detail states;
- verify responsive and keyboard behavior;
- validate chart rendering performance and comprehension;
- use contract fixtures before depending on a live production engine.

Exit criteria:

- representative journey works across agreed viewports and input methods;
- usability findings are incorporated;
- accessibility review has no critical issues;
- prototype learnings are reflected in architecture and components docs.

## 0.4 — Engine-connected alpha

**Goal:** connect the validated experience to a non-production engine
environment.

Candidate work:

- implement the versioned integration adapter;
- normalize validation, timeout, compatibility, and service errors;
- add privacy-safe observability and correlation;
- confirm caching and sensitive-data handling;
- add contract and end-to-end tests.

Exit criteria:

- supported requests render accurate, traceable results;
- failure states are usable and do not expose internal data;
- contract compatibility is tested;
- operational and privacy checks are documented.

## 0.5 — Public playground beta

**Goal:** release a stable anonymous experience to a limited audience.

Candidate work:

- production deployment and monitoring;
- feedback and analytics with consent-aware data collection;
- performance and accessibility hardening;
- content review and support documentation;
- abuse prevention and rate-limit behavior.

Exit criteria:

- target reliability and performance measures are met;
- critical accessibility and security findings are resolved;
- feedback supports either iteration or broader distribution.

## 1.0 — Stable visual product

**Goal:** establish a supported product contract and dependable core experience.

Candidate work:

- stabilize public journeys and component contracts;
- formalize engine compatibility policy;
- publish support, privacy, and release practices;
- define deprecation and rollback procedures.

Exit criteria:

- documented service ownership and operational readiness;
- versioned release process and rollback path;
- validated product success measures.

## Post-1.0 tracks

These tracks are independent and should proceed only after validation:

### WordPress distribution

- compare hosted embed, web component, and plugin/block approaches;
- pilot a focused tool with one publishing environment;
- document compatibility, updates, configuration, and support.

### SaaS capabilities

- introduce accounts only for clear saved or collaborative value;
- validate workspace and tenant requirements;
- add profiles, history, entitlements, or billing incrementally;
- complete data lifecycle and account deletion flows.

### Expanded experiences

- add chart types, comparisons, timing tools, or editorial experiences based on
  evidence and engine support;
- evolve the visualization language without breaking established contracts.

## Release rules

- A phase may change after research; update this document and the changelog.
- Features do not advance when engine accuracy, privacy, accessibility, or
  security acceptance criteria are unmet.
- WordPress and SaaS are product tracks, not prerequisites for the core
  playground.
- Semantic versioning will be adopted when distributable software exists.
