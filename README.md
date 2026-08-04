# BhaktiAstro Playground

BhaktiAstro Playground is the visual product layer for exploring and presenting
astrology experiences powered by the existing BhaktiAstro engine.

This repository is **not** the astrology engine. It will not calculate charts,
interpret astrological data, or duplicate domain logic. Its responsibility is
the user experience: interfaces, interaction patterns, visualizations, content
presentation, and the adapters required to consume engine capabilities.

## Repository status

The repository now contains the minimal application foundation: Next.js 15,
React 19, TypeScript, the App Router, Tailwind CSS, ESLint, Prettier, and pnpm.
Feature work, engine integration, authentication, forms, shared components, and
business logic have not started.

## Product goals

- Make complex astrological output approachable, visual, and trustworthy.
- Support focused experiments without coupling the product to engine internals.
- Establish reusable experience patterns for web, WordPress, and future SaaS
  delivery.
- Keep integration, presentation, and domain responsibilities clearly
  separated.
- Build accessibility, responsiveness, privacy, and observability into future
  implementation decisions.

## Non-goals

- Reimplementing or forking the astrology engine.
- Owning astronomical calculations, ephemeris data, or interpretation rules.
- Selecting a production framework before requirements are validated.
- Shipping a CMS, billing platform, or identity provider in the initial phase.
- Treating experimental interfaces as production promises.

## Documentation map

| Document                                   | Purpose                                                            |
| ------------------------------------------ | ------------------------------------------------------------------ |
| [Master plan](docs/MASTER.md)              | Source of truth, principles, decisions, and document map           |
| [Product vision](docs/PRODUCT_VISION.md)   | Audience, outcomes, goals, and non-goals                           |
| [Architecture](docs/ARCHITECTURE.md)       | System boundaries, layers, and folder strategy                     |
| [Roadmap](docs/ROADMAP.md)                 | Phased release plan and exit criteria                              |
| [Technology stack](docs/TECH_STACK.md)     | Technology selection principles and candidate capabilities         |
| [UI guidelines](docs/UI_GUIDELINES.md)     | Visual, interaction, responsive, and accessibility standards       |
| [Components](docs/COMPONENTS.md)           | Proposed component taxonomy and contracts                          |
| [API integration](docs/API_INTEGRATION.md) | Future engine API, WordPress, SaaS, and authentication integration |
| [Changelog](docs/CHANGELOG.md)             | Human-readable history of repository changes                       |

## Working agreement

Before implementation begins, material product or architecture decisions should
be reflected in these documents. Experimental findings may change the plan;
when they do, update the relevant document and record the change in the
changelog.

## Current milestone

See [ROADMAP.md](docs/ROADMAP.md) for release phases. The documentation and
application foundations are complete; product discovery and contract validation
remain the next milestone.
