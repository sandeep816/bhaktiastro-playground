# API Integration

## Purpose

BhaktiAstro Playground will consume the existing astrology engine through an
explicit, versioned integration boundary. This document describes the intended
contract, failure model, security posture, and future WordPress, SaaS, and
authentication integration. Exact endpoints and vendors are deferred.

## Current readiness

No API integration is implemented. This repository does not define an engine
base URL, environment variable, endpoint path, authoritative request or
response schema, error envelope, CORS policy, health endpoint, credential
model, or supported compatibility window.

Real-data integration is therefore blocked pending engine-owned evidence. The
current readiness and prerequisite classification are recorded in
[Discovery and Contract Validation](DISCOVERY_AND_CONTRACT_VALIDATION.md).
HTTPS JSON and explicit versioning remain proposed rather than assumed facts.

For the first integration slice, a trusted server-side adapter is preferred
when credentials, sensitive inputs, CORS, or normalization require it. Direct
browser-to-engine requests are rejected by default until a public access
contract proves them safe.

## Boundary rules

- The engine remains the source of truth for calculations and domain rules.
- The playground sends validated product requests through an engine adapter.
- Raw engine responses are decoded and mapped before reaching features or UI.
- Engine-specific types, error codes, and version details terminate in the
  integration layer.
- No fallback calculation is implemented in the playground.
- Contract changes require compatibility review and representative fixtures.

## Proposed request lifecycle

1. Collect and explain the minimum required user inputs.
2. Validate format and completeness in the product.
3. Normalize locale-sensitive values without silently changing meaning.
4. Send a request with an API version and correlation identifier.
5. Apply an explicit timeout and cancellation behavior.
6. Decode the response at runtime.
7. Map engine data into stable product presentation models.
8. Render the result or a normalized, user-safe failure state.
9. Record privacy-safe operational metrics.

## Contract requirements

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

HTTPS with structured JSON is the current proposed baseline, not a final
decision. An API description format and generated client may be adopted after
the engine contract is reviewed.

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

## Resilience and caching

- Retry only transient, safe, and idempotent operations.
- Use bounded exponential backoff and honor server retry guidance.
- Provide cancellation when a user changes inputs or leaves the flow.
- Cache only when correctness, personalization, and data sensitivity permit.
- Never place sensitive requests in shared public caches.
- Include engine version and relevant calculation parameters in any cache key.
- Define stale and invalidation behavior before enabling caching.

## Environment and development policy

- A server-only engine base URL is preferred; the proposed name is
  `BHAKTIASTRO_API_URL`.
- A `NEXT_PUBLIC_` base URL must not be introduced unless direct browser access
  is explicitly approved and requires no secret.
- Missing required configuration must fail clearly rather than select an
  implicit production or mock target.
- Structural placeholders and sanitized, version-labelled engine fixtures may
  support future prototypes.
- Fabricated astrology values must not be presented as real, and API failure
  must never silently return fake successful data.
- Environment files and variable names remain deferred until the access model
  is authoritative.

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

## Open questions

- What engine capabilities and environments are currently available?
- How are engine contracts described and versioned today?
- Does the engine require server-held credentials or per-user authorization?
- What are its latency, quota, idempotency, and retention characteristics?
- Which calculation inputs require authoritative normalization?
- Will WordPress consumers use a shared hosted service or customer-managed
  credentials?
- Which saved-data capability first justifies authentication?
