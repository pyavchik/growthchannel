---
type: concept
tags: [fundamentals, testing-types, automation]
sources: 1
updated: 2026-05-09
---

# Automated Testing

Tests **executed by tools instead of a human**. ([[sources/mate-academy-automation-status]])

> Automated tests are executed by testing tools instead of us.

## Best candidates for automation

- **Smoke** suites — run on every build, must be fast.
- **Regression** suites — re-run frequently, value compounds.
- High-volume cases — data-driven, parameterized, fuzz/property tests.
- Tests where the cost of *missing* a regression is high (payments, security, auth).

## What lives at each level (the [[testing-pyramid]])

| Layer | Volume | Tools |
|---|---|---|
| [[unit-testing|Unit]] | Most | JUnit, pytest, Jest, Go `testing`, etc. |
| [[integration-testing\|Integration / API]] | Medium | Same frameworks + test doubles, Postman, REST Assured, Pact |
| [[end-to-end-testing\|End-to-end (E2E)]] | Fewest | [[entities/selenium-webdriver\|Selenium]], [[entities/cypress\|Cypress]], [[entities/playwright\|Playwright]] |

The shape (lots of unit, few e2e) is intentional — see [[testing-pyramid]] for the rationale.

## When *not* to automate

- Frequently changing functionality.
- Tests that won't stabilize (flaky).
- Scenarios that can only be partially automated.
- Subjective/UX checks that need human judgment.

## The maintenance reality

> Automation is a debt instrument: easy to write, expensive to maintain.

Every automated test is a permanent commitment to keep working. As the product changes, tests break. A test suite that grows faster than the team's ability to maintain it becomes a *drag* on velocity, not an asset. This is the part of automation that junior practitioners under-budget.

(General-knowledge framing; not source-backed yet — leave for a future source on test-suite maintenance.)

## Related

- [[manual-testing]] — the complement.
- [[automation-status-testing]] — parent axis.
- [[testing-pyramid]] — distribution shape for automated tests.
- [[entities/selenium-webdriver]], [[entities/cypress]], [[entities/playwright]] — common e2e tools.
