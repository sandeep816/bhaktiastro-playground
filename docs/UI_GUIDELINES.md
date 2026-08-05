# UI Guidelines

## Relationship to the design system

This document owns product-level experience, content, and interaction guidance.
[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) is the normative source for visual
foundations, semantic tokens, responsive layout patterns, accessibility
requirements, component naming, and theme intent.

## Experience character

BhaktiAstro Playground should feel calm, clear, contemplative, and precise.
Visual warmth is welcome, but decoration must not obscure hierarchy, data, or
controls. The interface should respect spiritual and cultural subject matter
without relying on stereotypes or ornamental excess.

## Core rules

- Lead with the user's task and the meaning of the result.
- Reveal technical detail progressively.
- Use plain language first; define astrological terms in context.
- Keep input values and calculation assumptions easy to review and correct.
- Never use urgency, fear, or certainty to drive engagement.
- Distinguish calculated facts, interpretive content, and editorial guidance.
- Provide useful states for loading, empty data, partial results, and failure.

## Design foundations

Future tokens should cover:

- semantic color roles rather than component-specific color names;
- typography roles for display, heading, body, label, annotation, and data;
- spacing and sizing based on a consistent scale;
- radii, borders, elevation, opacity, and focus treatment;
- motion duration and easing, including reduced-motion behavior;
- visualization roles for planets, signs, houses, aspects, and emphasis.

Token names should describe purpose, such as `color-text-muted`, not appearance,
such as `gray-500`. Domain colors must remain distinguishable without color
alone and work across supported themes.

## Layout and responsive behavior

- Begin with narrow viewports and enhance for available space.
- Prefer fluid containers and intrinsic layout over device-specific breakpoints.
- Keep reading measures comfortable and dense data visually grouped.
- Avoid horizontal scrolling for core content; specialized charts may use a
  clearly communicated pan or zoom interaction.
- WordPress embeds must adapt to their container, not assume the full viewport.
- Preserve task progress and context when layout changes.

## Forms and birth data

- Explain why date, exact time, location, and time zone are requested.
- Separate location selection from time-zone confirmation.
- Show accepted formats and locale behavior.
- Do not silently invent an unknown birth time.
- Make uncertainty explicit and explain its effect on results.
- Validate near the field, summarize submission errors, and move focus
  appropriately.
- Let users review the normalized inputs sent for calculation.
- State storage and retention behavior before saving sensitive data.

## Result presentation

Recommended information hierarchy:

1. calculation status and input context;
2. concise orientation or summary;
3. primary visualization;
4. key themes or notable placements;
5. expandable technical detail;
6. methodology, assumptions, and next actions.

Every visualization needs a text equivalent or structured representation.
Legends, labels, tooltips, and selection states must be usable with keyboard and
touch as well as a pointer.

## Accessibility

Target WCAG 2.2 AA for supported flows.

- Use semantic HTML and native controls wherever possible.
- Provide a visible, high-contrast focus indicator.
- Maintain logical heading, focus, and reading order.
- Ensure text and meaningful graphics meet contrast requirements.
- Do not encode meaning by color, position, shape, or motion alone.
- Support zoom and text reflow without loss of content or function.
- Respect reduced-motion and high-contrast preferences.
- Announce async status changes without moving focus unexpectedly.
- Give charts accessible names, descriptions, summaries, and data alternatives.
- Test with keyboard, screen readers, touch, and browser zoom.

## Content and tone

- Use concise, non-judgmental language.
- Prefer “may,” “can,” and “is often associated with” for interpretation.
- Avoid fatalistic predictions and harmful claims.
- Localize dates, times, and numbers while preserving a reviewable canonical
  value where accuracy matters.
- Explain recoverable errors in user terms; do not expose stack traces,
  internal codes, or engine payloads.

## Feedback states

Each interactive feature should define:

- initial and empty states;
- active, hover, focus, selected, and disabled states;
- validation and submission states;
- loading with an honest indication of progress;
- recoverable and non-recoverable errors;
- offline, timeout, rate-limit, and incompatible-engine states where relevant;
- success and follow-up actions.

Skeletons should resemble the final layout and not imply that results already
exist. Avoid endless spinners; provide a timeout path and retry guidance.

## Motion

Motion should explain change, preserve orientation, or connect cause and effect.
It should not decorate every interaction. Avoid flashing, large parallax, and
motion that competes with reading. Reduced-motion mode should remove
non-essential animation without hiding state changes.

## Approved Panchang screen behavior

The first Engine-backed screen follows
[Panchang Screen Layout and UX](PANCHANG_SCREEN_UX.md). Its approved baseline
is:

- `/panchang` with English UI chrome and separately labelled multilingual
  Engine names;
- explicit date/coordinate entry, visible fixed-offset limitations, and no
  automatic current date;
- a 22rem form/flexible-result desktop layout collapsing below 1024px;
- no stale result during validation or submission;
- field-level plus summary validation, deterministic focus, and distinct
  Engine/proxy/unavailable states; and
- no interpretation, judgment colors, fake results, persistence, or direct
  browser Engine access.

Detailed field, state, responsive, accessibility, and privacy criteria live in
the owning specification.

## Review checklist

Before a UI is considered ready:

- the main task is clear without astrological expertise;
- all states and error paths are designed;
- inputs and assumptions can be reviewed;
- keyboard and assistive technology paths are complete;
- responsive behavior is verified in containers and full pages;
- sensitive-data handling is visible and accurate;
- language is respectful, non-deterministic, and reviewed;
- performance is tested with representative engine output.
