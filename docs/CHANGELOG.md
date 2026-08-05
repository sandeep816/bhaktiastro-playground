# Changelog

All notable changes to BhaktiAstro Playground will be documented here.

The repository contains an application foundation but no distributable product
release. Version headings will follow semantic versioning when distributable
software exists. Until then, entries use milestone labels and dates.

## Unreleased

### Added

- Initial documentation architecture for the visual product.
- Product goals, non-goals, audience, and experience principles.
- Separation between the playground and the external astrology engine.
- Proposed logical architecture and future folder strategy.
- Release roadmap from documentation foundation through stable product.
- Technology selection principles with all application choices deferred.
- UI, accessibility, component, and visualization guidelines.
- Future engine API, WordPress, SaaS, and authentication integration direction.
- Minimal Next.js 15 and React 19 application foundation using TypeScript and
  the App Router.
- Tailwind CSS, ESLint, Prettier, EditorConfig, pnpm, and absolute import
  configuration.
- Empty `components`, `lib`, and `public` boundaries for future work.
- Minimal homepage identifying the playground and its purpose.
- Complete design-system foundation covering visual direction, semantic color,
  typography, spacing, sizing, radius, elevation, responsive layouts,
  accessibility, component conventions, data visualization, and
  astrology-specific presentation.
- Semantic light and dark theme tokens for color, typography, spacing, sizing,
  radius, borders, elevation, motion, focus, technical status, and chart data.
- Tailwind 4 CSS-first mappings for the approved semantic token system.
- Project-owned, dependency-free UI primitives for buttons, native fields,
  labels, cards, technical badges and alerts, horizontal separators, and
  loading indicators.
- Explicit primitive exports through `components/ui/index.ts`.
- Compact homepage primitive preview without a product workflow.
- Discovery and contract validation record covering the current repository,
  public UI exports, tokens, accessibility, future shell/routes, engine/API
  prerequisites, privacy, testing, discrepancies, risks, and decisions.
- Server-only BhaktiAstro Engine configuration and native-fetch client
  foundation for health and Panchang.
- Same-origin `GET /api/engine/health` and `POST /api/engine/panchang` proxy
  route handlers.
- Strict dependency-free Panchang request guards and distinct Playground proxy,
  Engine framework `422`, and Engine technical error transport.
- Safe `.env.example` contract for `BHAKTIASTRO_ENGINE_URL`.
- Strict Panchang form-string conversion, selected response projection,
  display view model, UI-state union, and source-aware error mapping.
- Panchang screen layout and UX specification covering route, hierarchy,
  responsive layouts, form behavior, result/error states, accessibility,
  privacy, component plan, and runtime boundary.
- Product-facing `/panchang` calculator with the four approved input groups,
  same-origin proxy submission, and exact P1.7 UI-state handling.
- Eight approved Panchang composed components for form, result selection,
  timing, elements, celestial summaries, empty state, and safe errors.
- Responsive mapped-result presentation and accessible field, live-region,
  error-summary, and result-focus behavior.

### Changed

- Recorded the application framework and foundation tooling as accepted
  technology decisions.
- Established P1.4 Design Token and Theme Implementation as the next
  design-system task, with component and feature implementation explicitly
  excluded.
- Implemented P1.4 using system-preference dark mode, dependency-free
  Geist-first font stacks, and a minimal homepage token preview.
- Established P1.5 UI Primitive Foundation as the next incomplete task without
  pre-authorizing a component library.
- Completed P1.5 with a native-first implementation and no new dependencies;
  automated component testing remains deferred until a test foundation is
  approved.
- Reconciled stale architecture, technology, roadmap, component, design-system,
  and API-readiness statements with the implemented foundation.
- Completed the repository-local 0.2 validation gate and identified
  BhaktiAstro Engine API Contract Specification as the next prerequisite.
- Implemented P1.6 using the approved Engine `/api/v1` contract, fixed numeric
  UTC offsets, Lahiri-only Ayanamsha, server-only access, no retries, and no
  caching.
- Replaced the generic Panchang success boundary with an explicit projection of
  the 11 approved first-screen sections; full Engine payload typing and
  structural fixtures remain deferred.
- Approved `/panchang` as the first product-facing Engine-backed screen and
  bounded its future runtime implementation without adding application code.
- Completed the bounded P1.8 runtime without dependencies, a homepage link,
  navigation, another route, mock astrology data, or fallback calculation.

### Constraints

- No astrology calculations, authentication, dashboard shell, navigation, fake
  data, persistence, analytics, cache, retry, or additional product module has
  been introduced.

## Changelog practice

Future entries should use these categories where applicable:

- `Added` for new capabilities or documents.
- `Changed` for material behavior or architecture changes.
- `Deprecated` for capabilities planned for removal.
- `Removed` for removed capabilities.
- `Fixed` for corrections.
- `Security` for security-related changes that are safe to disclose.
