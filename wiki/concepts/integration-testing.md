---
type: concept
tags: [fundamentals, testing-types, levels]
sources: 1
updated: 2026-05-09
---

# Integration Testing

Testing that verifies **combined units work well together**. The target is the **interactions among modules**, not the modules themselves. ([[sources/mate-academy-levels-of-testing]])

## What it does

- Detects flaws in the *interfaces* between modules: wrong contract assumptions, mismatched data formats, ordering issues, dependency-injection gone wrong.
- Catches the class of bug that unit tests can't see: each unit passes its own tests, but the combination doesn't behave correctly.

## Who and how

- "**Integration testing is automated.**" (Mate framing — same caveat as [[unit-testing]]: automation is conceptually independent of level.)
- Written by **both developers and testers**.
- Tooling overlaps with unit testing (the same frameworks usually run integration tests) but typically requires test doubles (mocks, fakes, in-memory DBs, ephemeral containers).

## Common shapes

- **Module-to-module integration** — function-level interfaces inside one process.
- **Service integration** — one service calling another (HTTP, gRPC, message queue).
- **DB integration** — code interacting with a real (or near-real) database.
- **Third-party integration** — code interacting with an external API; usually with sandboxed credentials or recorded responses.

## Why it matters

Most bugs in microservice systems live at the integration layer. A single service's unit tests can be perfect and the system can still fail because two services disagree on a data shape. Integration testing is where those mismatches surface cheaply (before [[system-testing]] or production).

## Related

- [[testing-levels]] — parent axis; level 2.
- [[testing-pyramid]] — integration is the middle band.
- [[unit-testing]] — the level below; integration assumes units already work.
- [[system-testing]] — the level above; integration is a subset of system but with narrower scope.
- [[grey-box-testing]] — most integration testing is grey-box: the tester knows the boundaries but not all internals.
