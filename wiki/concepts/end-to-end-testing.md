---
type: concept
tags: [fundamentals, testing-types, automation, e2e, levels]
sources: 1
updated: 2026-05-09
---

# End-to-End Testing (E2E)

Automated testing that exercises the software **from the perspective of the user interface**, driving the whole stack as a real user would. ([[sources/mate-academy-automation-status]])

> The browser opens a page, finds the registration button, clicks on it, finds the registration fields and populates them, finds the registration button and checks if a user is registered after clicking on it.

## Where it sits

E2E is the **apex of the [[testing-pyramid|pyramid]]**: fewest tests, broadest scope, slowest, most expensive to maintain. It's also the only automated layer that exercises the full integrated system as a user would — what the lower pyramid layers can't simulate.

In the [[testing-levels]] taxonomy, e2e maps roughly onto **system testing** (sometimes UAT). The labels overlap; senior testers usually pick one taxonomy and stick to it.

## What e2e tests actually verify

- The app loads and renders.
- The user can navigate the real flows (signup, checkout, search, etc.).
- Frontend → backend → database round-trips succeed.
- Cross-cutting concerns: auth, sessions, routing, asset loading.

What e2e *can't* reliably verify:

- Specific business logic — too far from the implementation; lives in [[unit-testing|unit]] or [[integration-testing|integration]] tests.
- Non-functional characteristics under load — that's load/perf testing's job.

## Common tools

Mate Academy names three:

- [[entities/selenium-webdriver]] — the original, most established.
- [[entities/cypress]] — modern, opinionated, browser-only.
- [[entities/playwright]] — Microsoft's newer entrant, multi-browser by design.

## Why e2e tests are expensive

- **Brittle.** UI changes break tests. Selectors drift. Async timing causes flakes.
- **Slow.** Real browsers, real network, real DB. Even a fast suite is minutes.
- **Hard to debug.** A failure could be in the frontend, backend, DB, network, the test infrastructure, or a flaky environment.

This is why the pyramid wants *few* of them — each one is a maintenance commitment.

## Senior judgment

The right number of e2e tests is **just enough to cover the user journeys that matter most**. Often 5–20 well-chosen flows beat 200 mediocre ones.

## Related

- [[testing-pyramid]] — e2e is the apex.
- [[automated-testing]] — e2e is overwhelmingly automated.
- [[system-testing]], [[user-acceptance-testing]] — adjacent in the levels taxonomy.
- [[entities/selenium-webdriver]], [[entities/cypress]], [[entities/playwright]] — tools.
