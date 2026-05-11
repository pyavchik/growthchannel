---
type: concept
tags: [fundamentals, testing-types, levels]
sources: 1
updated: 2026-05-09
---

# Unit Testing

Testing of the **smallest testable part** of a software system — a function, class, or module — in isolation. ([[sources/mate-academy-levels-of-testing]])

Also called **module testing** or **component testing**.

## What it does

- Verifies each unit meets its requirements and functions as expected.
- Targets logic errors *inside* the unit boundary, not interactions across boundaries.

## Who and how

- **Performed by developers**, not the testing team.
- "**Unit testing is automated.**" (Mate framing — see caveat in [[testing-levels]]: automation is conceptually independent of level.)
- Tooling: JUnit / TestNG (Java), pytest / unittest (Python), Jest / Vitest (JS), Go's `testing` package, etc.

## Why it matters

Unit tests are the **base of the [[testing-pyramid]]**: cheapest to run, fastest feedback, narrowest scope. A failing unit test localizes the bug to a single function. A failing system test could mean almost anything.

Unit tests also enable **safe refactoring** — if behavior is captured in unit tests, you can rewrite the implementation and the tests verify nothing broke.

## Limits

- Unit tests can't catch interface mismatches between units — that's [[integration-testing]].
- Unit tests can't catch emergent behavior of the whole system — that's [[system-testing]].
- High unit-test coverage is **not** evidence of correctness; it's evidence that *each unit* matches *the developer's mental model of that unit*. If the mental model is wrong, every test passes and the product still doesn't work. (Hence the need for higher-level tests.)

## Related

- [[testing-levels]] — parent axis; level 1.
- [[white-box-testing]] — unit tests are typically white-box (developer knows the implementation).
- [[integration-testing]] — the next level up.
