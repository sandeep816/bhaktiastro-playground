# Architecture

## Architectural intent

BhaktiAstro Playground is a presentation and product orchestration layer around
an external astrology engine. The architecture should protect that boundary,
allow visual experiments to change quickly, and avoid tying product concepts to
one delivery channel.

## Context

```text
User
  |
  v
BhaktiAstro Playground
  |-- visual experiences and interaction state
  |-- product contracts and presentation mapping
  |-- channel adapters
  |
  +--> Astrology Engine API (external repository/system)
  +--> Identity Provider (future)
  +--> Product Data Services (future SaaS)
  +--> WordPress Host (future distribution channel)
```

The browser or host surface should not require knowledge of engine internals.
An integration boundary translates versioned engine responses into stable
product models.

## Logical layers

### 1. Experience layer

Routes, screens, page composition, interaction flows, and channel-specific
entry points. It coordinates features but does not calculate astrology.

### 2. Feature layer

User-facing capabilities such as data entry, chart viewing, interpretation
exploration, comparison, or saved profiles. Each feature owns its interaction
state and composes shared components.

### 3. UI layer

Design tokens, primitives, accessible controls, layout patterns, feedback, and
domain visualization components. Components consume presentation-ready models.

### 4. Product domain layer

Product-facing types and mappings used to present concepts consistently. These
types are not replacements for engine domain models; they are deliberately
limited view models such as a labeled placement, chart legend item, or result
summary.

### 5. Integration layer

API clients, request validation, response decoding, version negotiation, error
normalization, authentication attachment, caching policy, and observability.
Engine payload types terminate here.

### 6. Platform layer

Runtime configuration, telemetry, feature flags, storage abstractions, security
controls, and delivery-channel adapters.

Dependencies should point inward toward stable product contracts. UI components
must not import a generated engine client directly.

## Future request flow

```text
Input UI
  -> feature validation
  -> product request contract
  -> engine adapter
  -> versioned engine API
  -> response decoding and normalization
  -> presentation model
  -> result UI
```

Errors follow the same boundary. Transport errors, validation errors, engine
errors, and authentication errors should become a small, user-safe product
error model before reaching the UI.

## Folder strategy

The repository currently contains one Next.js App Router application at the
root, one homepage, a canonical token stylesheet, project-owned UI primitives,
and documentation:

```text
/
├── app/                     # Root UI plus same-origin Engine proxy routes
├── components/ui/           # Current public primitive implementation
├── lib/contracts/           # Minimal Engine transport types and pure guards
├── lib/server/              # Server-only Engine configuration/client logic
├── styles/globals.css       # Canonical tokens and Tailwind mappings
├── public/                  # Reserved; no product assets yet
└── docs/                    # Product and architecture documentation
```

The following remains a future-oriented strategy, not a direction to create
these folders now:

```text
/
├── docs/                    # Product and architecture documentation
├── apps/                    # Deployable channel entry points
│   ├── web/                 # Standalone web experience
│   └── wordpress/           # WordPress-specific shell or package
├── packages/                # Reusable, independently bounded modules
│   ├── ui/                  # Tokens, primitives, and general patterns
│   ├── astrology-ui/        # Domain visualization components
│   ├── product-models/      # Stable presentation contracts
│   ├── engine-client/       # External engine adapter
│   ├── auth/                # Provider-neutral identity boundary
│   └── observability/       # Logging, metrics, and tracing helpers
├── tests/                   # Cross-package and end-to-end verification
└── tooling/                 # Shared development and release configuration
```

This shape should be adopted only if multiple deployable surfaces or packages
are justified. A simpler structure is preferred while there is a single
application.

Within a future application, organize by product feature rather than by file
type:

```text
features/
└── chart-explorer/
    ├── components/
    ├── models/
    ├── services/
    ├── state/
    └── tests/
```

Shared code should be promoted only after real reuse is demonstrated. A
`shared` or `utils` dumping ground should be avoided.

## Runtime boundaries

- Secrets and privileged engine credentials must remain server-side.
- Public configuration must be explicitly allow-listed.
- Birth data should be transmitted only to services required for the active
  request.
- Browser storage must not contain sensitive data by default.
- Server and client responsibilities will be selected per validated journey
  and engine contract. The accepted Next.js foundation does not weaken the
  security boundary.

## Future WordPress architecture

WordPress is a delivery channel, not the product domain. Candidate approaches
are:

1. A link or iframe to a hosted experience.
2. A web component or small JavaScript embed for focused tools.
3. A WordPress plugin that provides blocks, configuration, and a hosted API
   connection.

The chosen option must isolate styles, support responsive containers, avoid
exposing secrets in WordPress pages, and define version compatibility. Domain
logic remains in the engine; the plugin or embed is a shell and integration
adapter.

## Future SaaS architecture

A SaaS offering may introduce workspaces, profiles, saved results, entitlements,
branding, billing, and audit needs. Tenant context must enter at authenticated
server boundaries and be enforced in every data access path. The UI should not
be the security boundary.

Anonymous exploration and authenticated workspace behavior should use the same
product contracts where practical. SaaS-specific capabilities should be
composed around the core experience instead of forking it.

## Quality attributes

- **Accessibility:** WCAG 2.2 AA target for supported user journeys.
- **Performance:** fast first meaningful interaction and controlled
  visualization cost.
- **Reliability:** explicit loading, retry, timeout, and partial-failure states.
- **Security:** least privilege, input validation, safe output handling, and
  dependency review.
- **Privacy:** data minimization, clear consent, defined retention, and deletion.
- **Observability:** correlation IDs and privacy-safe metrics across the
  playground-to-engine boundary.
- **Portability:** product contracts must not depend on a single framework or
  host API.

## Current validation boundary

The repository-local architecture and UI foundation are validated in
[Discovery and Contract Validation](DISCOVERY_AND_CONTRACT_VALIDATION.md).
P1.6 now implements the approved trusted server boundary:

```text
Browser
  -> same-origin Next.js /api/engine/*
  -> server-only native-fetch client
  -> BhaktiAstro Engine /api/v1/*
  -> strict selected Panchang projection
  -> product view model
  -> future visual screen
```

The Engine origin is available only through `BHAKTIASTRO_ENGINE_URL` in
server-only modules. Engine CORS remains disabled and browser code must not call
the Engine directly. The proxy validates and allow-lists Panchang request
fields, disables caching, and does not calculate, persist, or log astrology
data.

Health is liveness only. Successful Panchang responses now terminate at an
explicit 11-section projection and then map into presentation-ready timing,
element, and planet items. Transport fields do not cross into future visual
components. Form conversion, mapping, and error normalization are pure and
contain no network, date/time, or astrology calculation.

The UI-state union keeps success data exclusive to `success`; failed states do
not retain stale results. Caching, persistence, fixtures, a form, and the visual
screen remain absent.

## Deferred decisions

- Monorepo tooling and package boundaries.
- State management and data-fetching libraries.
- Application shell, navigation, and route expansion.
- Hosting and edge/runtime provider.
- Generated-client tooling and complete non-visual Engine response typing.
- WordPress distribution model.
- Identity, database, billing, analytics, and feature-flag vendors.
