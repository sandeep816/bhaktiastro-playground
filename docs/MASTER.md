# Master Plan

## Purpose

This document is the navigation hub and current source of truth for
BhaktiAstro Playground. It records the repository boundary, governing
principles, documentation ownership, and decisions that apply across the
product.

If documents disagree, resolve the conflict in this order:

1. Repository boundary and principles in this document.
2. The document that owns the relevant topic.
3. The most recent entry in `CHANGELOG.md`.

## Repository boundary

BhaktiAstro Playground owns the visual product:

- user journeys and interaction design;
- visual presentation of astrological inputs and results;
- reusable UI patterns and product-level state;
- client-side validation and formatting;
- adapters for external APIs and delivery channels;
- product telemetry, accessibility, and experience quality.

The existing astrology engine, maintained elsewhere, owns:

- astronomical and astrological calculations;
- chart generation and domain algorithms;
- ephemeris or reference datasets;
- interpretation rules and domain validation;
- canonical engine schemas and engine-specific versioning.

The playground must consume engine capabilities through a versioned contract.
It must never copy engine logic into presentation components.

## Guiding principles

1. **Engine-independent presentation** — UI code depends on product contracts,
   not engine implementation details.
2. **Progressive disclosure** — begin with clear summaries and allow users to
   explore deeper astrological detail.
3. **Trust through context** — explain data provenance, assumptions, time zone,
   and calculation status where they affect meaning.
4. **Accessible by default** — keyboard use, semantic structure, contrast,
   reduced motion, and assistive technology are acceptance criteria.
5. **Channel-neutral core** — web, WordPress, and SaaS surfaces should share
   product concepts without sharing deployment assumptions.
6. **Privacy by design** — birth data and account data are sensitive and should
   be minimized, protected, and given explicit retention rules.
7. **Evidence before commitment** — validate journeys and contracts before
   locking in frameworks or vendors.

## Goals

- Create a coherent, welcoming visual experience around engine output.
- Enable rapid, measurable product experiments.
- Define stable boundaries that allow the engine and visual product to evolve
  independently.
- Prepare for embeddable WordPress experiences and a multi-tenant SaaS product.
- Establish an authentication path without making identity a prerequisite for
  anonymous exploration.

## Non-goals

- Building or maintaining the astrology engine.
- Defining canonical astrological truth in this repository.
- Committing to a framework, hosting provider, CMS plugin model, or billing
  vendor during the documentation milestone.
- Persisting sensitive birth data before privacy and retention requirements are
  approved.
- Supporting every astrological tradition or chart type in the first release.

## Documentation ownership

| Topic                                         | Owning document                        |
| --------------------------------------------- | -------------------------------------- |
| Product promise, audiences, use cases         | `PRODUCT_VISION.md`                    |
| System design and folder boundaries           | `ARCHITECTURE.md`                      |
| Release sequence and milestone criteria       | `ROADMAP.md`                           |
| Technology evaluation and constraints         | `TECH_STACK.md`                        |
| Design foundations, tokens, and naming        | `DESIGN_SYSTEM.md`                     |
| Experience and accessibility rules            | `UI_GUIDELINES.md`                     |
| UI taxonomy and component responsibilities    | `COMPONENTS.md`                        |
| Engine, WordPress, SaaS, and auth integration | `API_INTEGRATION.md`                   |
| Current-state and contract validation         | `DISCOVERY_AND_CONTRACT_VALIDATION.md` |
| Panchang screen layout and UX                 | `PANCHANG_SCREEN_UX.md`                |
| Repository history                            | `CHANGELOG.md`                         |

## Decision status

| Decision                        | Status   | Current direction                                         |
| ------------------------------- | -------- | --------------------------------------------------------- |
| Engine separation               | Accepted | Remote, versioned contract; no domain logic duplication   |
| Application framework           | Accepted | Next.js 15, React 19, TypeScript, and App Router          |
| Design system direction         | Accepted | Deep indigo, neutral surfaces, muted gold; WCAG 2.2 AA    |
| Theme token implementation      | Accepted | CSS variables, Tailwind mapping, system light/dark modes  |
| UI primitive strategy           | Accepted | Project-owned, native-first, dependency-free components   |
| API transport and schema format | Accepted | Server-only HTTPS JSON proxy to Engine `/api/v1`          |
| Engine integration readiness    | Partial  | Proxy plus Panchang UI contract/mapping implemented       |
| Panchang route and screen UX    | Accepted | `/panchang`; bounded by `PANCHANG_SCREEN_UX.md`           |
| WordPress delivery model        | Deferred | Compare embed, web component, and plugin shell            |
| SaaS tenancy model              | Deferred | Design tenant context at boundaries before implementation |
| Authentication provider         | Deferred | Use standards-based auth behind an application session    |
| Persistence and retention       | Deferred | Minimize storage until privacy requirements are approved  |

P1.7 adds the typed form, selected response projection, display model, UI-state,
and error-mapping boundaries. It does not claim Engine readiness from health or
authorize a Panchang form/result screen. Visual implementation still requires
approved content, interaction, fixture, and integration-test work.

P1.8 approves `/panchang` and its bounded hierarchy, responsive layout,
interaction, accessibility, state presentation, component plan, and privacy
rules. Runtime implementation remains a separate task.

## Change discipline

- Update the owning document when a decision or requirement changes.
- Record user-visible or architecture-significant changes in `CHANGELOG.md`.
- Mark unresolved choices as **Proposed** or **Deferred**, not as settled facts.
- Introduce formal architecture decision records when implementation begins and
  decisions need alternatives, rationale, and consequences preserved.
