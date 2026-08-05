# API Integration

## Purpose

BhaktiAstro Playground consumes the existing astrology engine through an
explicit, versioned integration boundary. This document describes the intended
contract, implemented proxy foundation, failure model, security posture, and
future WordPress, SaaS, and authentication integration.

## Current readiness

P1.6 implements the trusted transport foundation for Engine health and
Panchang. Engine CORS is intentionally disabled, so direct browser access is
unsupported. Browser code calls same-origin Next.js route handlers; only
server-only modules know the Engine origin.

P1.8 provides the first Panchang form and result view. It converts controlled
form strings through the P1.7 contract, calls only the same-origin Panchang
proxy, and renders only guarded/mapped output. Authentication, persistence,
caching, retry, and fake fallback remain absent. Health is a liveness signal
and is not Engine calculation readiness.

## Boundary rules

- The engine remains the source of truth for calculations and domain rules.
- The playground sends validated product requests through an engine adapter.
- Raw engine responses are decoded and mapped before reaching features or UI.
- Engine-specific types, error codes, and version details terminate in the
  integration layer.
- No fallback calculation is implemented in the playground.
- Contract changes require compatibility review and representative fixtures.

## Implemented proxy contract

| Playground route            | Engine route            | Behavior                      |
| --------------------------- | ----------------------- | ----------------------------- |
| `GET /api/engine/health`    | `GET /api/v1/health`    | JSON liveness proxy           |
| `POST /api/engine/panchang` | `POST /api/v1/panchang` | Strict JSON calculation proxy |

Both routes disable caching. The server client uses native `fetch`, rejects
redirects and non-JSON responses, applies a deterministic ten-second timeout,
does not retry, and preserves valid Engine HTTP statuses.

The health success boundary requires `status: "ok"` plus non-empty `app` and
`version` strings. It makes no readiness or dependency-health claim.

### Panchang request boundary

The proxy accepts only the authoritative Engine fields:

| Field              | Local rule                                         |
| ------------------ | -------------------------------------------------- |
| `year`             | required integer, `1900..2100`                     |
| `month`            | required integer, `1..12`                          |
| `day`              | required integer, `1..31`                          |
| `hour`             | optional integer, `0..23`                          |
| `minute`, `second` | optional integer, `0..59`                          |
| `timezone_offset`  | optional finite number, `-12..14`; fixed UTC hours |
| `latitude`         | required finite number, `-90..90`                  |
| `longitude`        | required finite number, `-180..180`                |
| `language`         | optional `"hi"` or `"en"` compatibility field      |
| `ayanamsa`         | optional; only `"lahiri"`                          |

Validation uses exact-key checking, strict JavaScript types, integer/range
checks, and finite-number checks. It performs no scalar coercion. `date`,
`time`, IANA time-zone values, time-zone names, unsupported Ayanamsha values,
booleans as numbers, and arbitrary extra fields are rejected locally and are
never forwarded.

### P1.7 response projection

Successful Panchang data now passes a strict projection before leaving the
proxy. The selected top-level sections are `sunrise`, `sunset`, `moonrise`,
`moonset`, `tithi`, `nakshatra`, `yoga`, `karana`, `vara`, `sun`, and `moon`.
Each selected field is type-checked; numeric values must be finite, integer
indexes must be integers, booleans cannot stand in for numbers, and rise/set
times retain documented nulls.

This is option B, a deliberate projection rather than complete Engine response
validation. Extra Engine top-level and nested fields are not forwarded.
Missing or invalid selected fields produce the safe proxy
`engine_response_invalid` error; values are never repaired, stringified, or
fabricated.

The view-model mapper validates the projection again and produces ordered
timing, Panchang-element, and Sun/Moon technical items. It retains raw numbers,
fixed-offset context, multilingual names, and unavailable timing states without
interpretation or locale/date calculation.

### Implemented browser flow

The `/panchang` client boundary sends `POST /api/engine/panchang` with the
converted request and `cache: "no-store"`. It never imports the server Engine
client or reads the Engine origin. Each submission removes the previous result,
does not retry, and classifies non-success responses through the P1.7 mapper.
Successful JSON must pass the response projection and view-model mapping before
the UI receives it; unknown or invalid success data becomes unavailable.

The screen keeps input and result state only in React component memory. It does
not write URLs, cookies, browser storage, analytics, or logs.

## Request lifecycle

1. Collect and explain the minimum required user inputs.
2. Validate format and completeness in the product.
3. Normalize locale-sensitive values without silently changing meaning.
4. Send the approved request through the same-origin server proxy.
5. Apply the server client's timeout and cancellation behavior.
6. Decode the response at runtime.
7. Map engine data into stable product presentation models.
8. Render the result or a normalized, user-safe failure state.
9. Record privacy-safe operational metrics.

## Remaining contract requirements

The future engine contract should define:

- base URLs and environment separation;
- authentication or request-signing method;
- API and schema version negotiation;
- request and response schemas with examples;
- canonical date, time, time-zone, locale, coordinate, and identifier formats;
- validation and domain error structures;
- idempotency expectations;
- timeout, retry, rate-limit, and quota behavior;
- partial result semantics;
- deprecation and compatibility windows;
- correlation and trace propagation;
- data storage and processing expectations.

The current Engine slice uses structured JSON under `/api/v1`. A generated
client may be considered only if later contract breadth justifies it.

## Product error model

Integration errors should be normalized into categories such as:

- `invalid_input` — the user can correct supplied data;
- `ambiguous_input` — location, time zone, or another value needs confirmation;
- `unsupported_request` — the engine does not support the requested capability;
- `rate_limited` — retry timing or quota guidance is available;
- `temporarily_unavailable` — retry may succeed;
- `incompatible_version` — product and engine versions cannot safely interact;
- `unauthorized` or `forbidden` — session or entitlement action is required;
- `unexpected` — a traceable failure with a safe generic message.

Internal details should be logged only in approved, privacy-safe systems. They
must not be rendered to the user.

### Implemented transport error distinction

- Local invalid/non-JSON requests return HTTP `400` with Playground proxy
  schema `1.0`, `source: "playground_proxy"`, a stable error code, safe message,
  and non-sensitive details.
- Engine framework validation remains HTTP `422` with its `detail` array. The
  proxy retains `type`, `loc`, and `msg` while removing Engine `input` and
  context values that could echo sensitive request data.
- Engine Panchang technical errors retain their HTTP status and exact
  `schema_version`, `error`, `message`, and `details` envelope.
- Missing/malformed server configuration returns a safe local `500`.
- Network/timeout failures and invalid/non-JSON Engine responses return a safe
  local `502`.

Local failures never expose the Engine origin, request body, exception text, or
stack trace. They never become fake successful astrology data.

## Resilience and caching

The P1.6 foundation explicitly disables fetch and proxy-response caching and
performs no retry. The following are future policies, not current behavior:

- Retry only transient, safe, and idempotent operations.
- Use bounded exponential backoff and honor server retry guidance.
- Provide cancellation when a user changes inputs or leaves the flow.
- Cache only when correctness, personalization, and data sensitivity permit.
- Never place sensitive requests in shared public caches.
- Include engine version and relevant calculation parameters in any cache key.
- Define stale and invalidation behavior before enabling caching.

## Environment and development policy

- `BHAKTIASTRO_ENGINE_URL` is the required server-only Engine origin.
- It has no `NEXT_PUBLIC_` equivalent and must never enter browser bundles.
- The value must be an HTTP(S) origin without credentials, a path, query, or
  fragment. It is normalized through the platform URL parser.
- Production requires HTTPS. Development has no implicit localhost fallback;
  `.env.example` documents an explicit safe local value.
- Missing, empty, or malformed configuration fails deterministically before
  an Engine request and returns an environment-safe proxy error.
- No secret value is committed.
- Structural placeholders and sanitized, version-labelled engine fixtures may
  support future prototypes.
- Fabricated astrology values must not be presented as real, and API failure
  must never silently return fake successful data.

## Privacy and security

Birth date, exact birth time, location, and derived charts may be sensitive.

- Collect and transmit only what the active feature requires.
- Keep privileged API credentials on a trusted server boundary.
- Encrypt transport and any approved stored data.
- Redact sensitive fields from URLs, logs, analytics, and error reports.
- Define retention, export, correction, and deletion before persistence.
- Protect endpoints with validation, rate limiting, abuse controls, and
  least-privilege credentials.
- Perform threat modeling before public alpha and before account features.

## Future authentication

Anonymous use should remain available where risk and engine policy allow.
Authentication should be introduced for capabilities such as saved profiles,
history, teams, entitlements, or billing.

Proposed direction:

- use a standards-based identity flow;
- establish a secure application session rather than exposing provider tokens
  broadly to UI code;
- represent identity through a provider-neutral product contract;
- separate authentication (who the user is) from authorization (what the user
  may access);
- require reauthentication for sensitive account actions;
- support session expiry, logout, account linking, export, and deletion;
- do not store passwords in this repository's application unless an approved
  architecture explicitly requires it.

Identity provider selection is deferred.

## Future WordPress integration

WordPress integration should consume a stable hosted product/API contract. It
must not connect directly to private engine credentials from browser code.

Candidate models:

| Model                 | Strength                                           | Tradeoff                                     |
| --------------------- | -------------------------------------------------- | -------------------------------------------- |
| Hosted link or iframe | Strong isolation and simplest upgrades             | Less native layout and navigation            |
| Web component/embed   | More native page composition                       | Style, runtime, and compatibility complexity |
| Plugin with blocks    | Best author workflow and server-side configuration | Highest maintenance and security surface     |

Any selected model must define:

- allowed origins and Content Security Policy behavior;
- signed or short-lived configuration where required;
- style and script isolation;
- responsive container behavior;
- consent and analytics ownership;
- version support and update mechanism;
- degraded behavior when the engine or hosted product is unavailable.

WordPress user identity must not be treated as SaaS identity without an
explicit, secure account-linking design.

## Future SaaS integration

A future SaaS control plane may provide:

- user and workspace records;
- saved profiles and result history;
- tenant configuration and branding;
- feature entitlements, quotas, and billing state;
- audit events and administrative controls.

Every request for tenant-owned data must carry trusted tenant context derived
from the server session. Data access must enforce tenant scope independently of
UI routing. Engine calls should include only the tenant or user context the
engine truly needs.

Billing providers should report state through verified server-side events.
Entitlements should be evaluated by an application service, not inferred from
client-visible billing fields.

## Testing strategy

Future integration verification should include:

- schema and decoder unit tests;
- recorded, sanitized representative fixtures;
- consumer-driven or equivalent contract tests with the engine;
- compatibility tests across supported API versions;
- timeout, cancellation, retry, rate-limit, and partial-result tests;
- authorization and tenant-isolation tests;
- end-to-end tests against a controlled non-production environment;
- checks that sensitive data is absent from logs and analytics.

No runtime test framework is installed. P1.6 therefore relies on isolated pure
guards plus formatting, linting, TypeScript checking, production build, and
route/build smoke validation. Automated route and live Engine integration tests
remain required before the Panchang experience can be treated as complete.

P1.7 adds no fixture: the authoritative documentation confirms structure but
does not provide a value set that can be checked in without copying a current
Engine output or inventing astrology values. Contract fixtures and automated
guard/mapping tests remain deferred.

P1.8 adds build and route smoke coverage through existing tooling only. A local
Engine health check on 2026-08-05 could not connect, so a real calculation
smoke remains pending. Automated component, accessibility, and proxy
integration coverage is deferred until test tooling is explicitly approved.

## Open questions

- What are its latency, quota, idempotency, and retention characteristics?
- Which authoritative Panchang response fixture should drive complete
  transport typing and product mapping?
- Does a future credential contract require server-held authentication?
- Will WordPress consumers use a shared hosted service or customer-managed
  credentials?
- Which saved-data capability first justifies authentication?
