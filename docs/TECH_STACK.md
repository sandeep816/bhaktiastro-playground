# Technology Stack

## Status

The application foundation uses Next.js 15, React 19, TypeScript, the App
Router, Tailwind CSS, ESLint, Prettier, and pnpm. Hosting, visualization,
integration, authentication, persistence, analytics, and product-level state
choices remain deferred.

## Accepted foundation

| Area                  | Selection                  |
| --------------------- | -------------------------- |
| Application framework | Next.js 15 with App Router |
| UI runtime            | React 19                   |
| Language              | TypeScript                 |
| Styling foundation    | Tailwind CSS               |
| Static analysis       | ESLint                     |
| Formatting            | Prettier and EditorConfig  |
| Package manager       | pnpm                       |

## Selection principles

Future technology choices should:

- fit the validated user journey and visualization complexity;
- preserve the external-engine boundary;
- support accessible, responsive, progressively enhanced interfaces;
- provide strong type and schema validation at integration boundaries;
- support server-side secret handling where required;
- allow deterministic component, contract, and end-to-end testing;
- produce observable, secure, and maintainable deployments;
- avoid locking product contracts to a framework or vendor;
- have a healthy maintenance and security posture.

## Capability and decision status

| Area              | Required capabilities                                            | Status or timing                 |
| ----------------- | ---------------------------------------------------------------- | -------------------------------- |
| Language          | Strong contracts, maintainability, browser and server support    | Accepted: TypeScript             |
| UI framework      | Component composition, accessibility, rendering flexibility      | Accepted: Next.js and React      |
| Styling           | Tokens, themes, responsive layout, style isolation for embeds    | Accepted foundation: Tailwind 4  |
| Visualization     | Accessible SVG/canvas strategy, interaction, performance         | After chart experiments          |
| Schema validation | Runtime decoding of engine responses and useful errors           | Minimal explicit guards accepted |
| Testing           | Unit, component, accessibility, contract, and browser coverage   | Before first relevant behavior   |
| API layer         | Server-side boundary, timeouts, safe error transport             | P1.6 foundation implemented      |
| Hosting           | Required runtime, preview environments, rollback, regional needs | Before alpha                     |
| Auth              | Standards-based flows and secure application sessions            | Before account features          |
| Data storage      | Tenant isolation, encryption, retention, deletion, auditability  | Before persistence               |
| Analytics         | Consent, minimization, product questions, deletion support       | Before beta                      |
| WordPress         | Isolation, packaging, compatibility, update mechanism            | WordPress track                  |

## Baseline technical expectations

Regardless of specific tools:

- Engine inputs and outputs are decoded at runtime, not trusted by type
  declarations alone.
- UI consumes normalized product models rather than raw transport objects.
- Secrets never ship in public assets.
- Environments have explicit, validated configuration.
- Automated checks cover formatting, contracts, accessibility, and critical
  journeys.
- Dependency versions and security updates are managed deliberately.
- Production changes have preview, monitoring, rollback, and incident paths.

## Implemented Engine transport foundation

P1.6 uses platform APIs only:

- Next.js App Router route handlers provide the browser-facing same-origin
  boundary;
- native `fetch` performs server-only Engine requests with `cache: "no-store"`,
  redirect rejection, and a ten-second `AbortSignal` timeout;
- TypeScript types plus explicit runtime guards validate the narrow transport
  contract without Zod or another schema dependency;
- `server-only` import markers prevent Engine origin and client logic from
  entering Client Component graphs.

There are no retries, cache layer, third-party HTTP client, query library,
global state, form library, or authentication dependency. Complete Panchang
response decoding and an automated integration-test framework remain deferred.

## Visualization considerations

Astrological charts may require SVG, canvas, or a hybrid. Selection should be
based on:

- semantic alternatives for assistive technologies;
- responsive resizing and high-density displays;
- keyboard and pointer interaction;
- export or print requirements;
- rendering cost with realistic data;
- theming and host-page isolation;
- deterministic output for testing.

No visualization library should be chosen before a representative chart is
benchmarked and reviewed for accessibility.

## WordPress considerations

The standalone product stack must not assume it can run unchanged inside
WordPress. Evaluate:

- iframe isolation versus native-page integration;
- web component browser support and style encapsulation;
- block-editor authoring needs;
- Content Security Policy and cross-origin rules;
- asset loading, caching, version compatibility, and update channels;
- server-side proxying where credentials or signed requests are required.

## SaaS considerations

Technology choices for SaaS must additionally support:

- tenant-scoped authorization and data access;
- secure sessions and identity linking;
- background jobs and idempotent workflows where needed;
- audit events, quotas, and entitlement checks;
- regional, retention, export, and deletion requirements;
- billing integration without embedding billing state in UI components.

## Decision process

Before selecting a significant technology:

1. Record the user and operational requirements it must satisfy.
2. Compare a small set of credible options using the same criteria.
3. Build the smallest representative spike when uncertainty is material.
4. Document the decision, alternatives, consequences, owner, and review date.
5. Update this document and `CHANGELOG.md`.

## Explicitly deferred

- Monorepo tooling and future package boundaries.
- Third-party component and design-system libraries.
- Charting and visualization libraries.
- Hosting, database, identity, analytics, CMS, and billing vendors.

The next technology task should complete the Panchang response contract and
representative fixture strategy. It does not require a library selection
unless the focused integration task demonstrates that explicit guards are no
longer maintainable.
