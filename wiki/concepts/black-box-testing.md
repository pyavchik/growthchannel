---
type: concept
tags: [fundamentals, testing-types, system-understanding]
sources: 1
updated: 2026-05-09
---

# Black Box Testing

Testing from the **end user's perspective**, with no knowledge of (or attention to) the system internals. ([[sources/mate-academy-code-execution-and-system-understanding]])

> You only use the system and report bugs as the end-user.

## What it covers

- Functional tests against requirements/acceptance criteria.
- UI flows, end-to-end scenarios.
- Anything driven by the public interface (API contracts, UI, CLI) without reference to implementation.

## Why it matters

Black-box tests survive refactoring. Because they don't depend on internal structure, you can rewrite the implementation without rewriting the tests — as long as the externally observable behavior stays the same. This is the property that makes black-box tests durable.

The trade-off: black-box tests can't easily target specific code branches or internal edge cases. For those you need [[white-box-testing]] or [[grey-box-testing]].

## Related

- [[white-box-testing]] — the complement: testing with full code visibility.
- [[grey-box-testing]] — middle ground.
- [[testing-types]] — parent axis (system understanding).
- [[edge-case]] — black-box tests typically focus on user-visible edges (boundary inputs, missing data); internal edges need white-box.

## Open threads

- The relationship between **black box** (system understanding axis) and **acceptance/E2E testing** (test level axis) — most acceptance tests are black-box, but the two axes are independent. Mate Academy doesn't draw this out; reconcile when a more rigorous source arrives.
