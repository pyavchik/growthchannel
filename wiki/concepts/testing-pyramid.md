---
type: concept
tags: [fundamentals, automation, strategy, pyramid]
sources: 1
updated: 2026-05-09
---

# Testing Pyramid

A heuristic for **how to distribute automated tests** across [[testing-levels|levels]]: many at the base (unit), fewer in the middle (integration), fewest at the top (end-to-end). ([[sources/mate-academy-automation-status]])

```
            ╱ E2E ╲          ← fewest
           ╱─────────╲
          ╱  API /   ╲       ← medium
         ╱  Integration╲
        ╱───────────────╲
       ╱      Unit       ╲   ← most
       ─────────────────────
```

## The three layers

### Unit (base) — most tests

> Tests for separate units, written by developers. Easy and fast to write; plenty of modules with multiple tests each — there should be most of such tests. ([[sources/mate-academy-automation-status]])

Cheap, fast, narrow scope. Each test runs in milliseconds. Failures point at a single function.

### Integration / API (middle) — fewer

> Check the integration among modules. Created by both developers and testers. More complex than units but much faster than e2e — second place. ([[sources/mate-academy-automation-status]])

Test contracts between modules and services. Slower than unit tests because they often require setup (databases, ephemeral containers, recorded responses). But still faster than e2e by an order of magnitude.

### End-to-end (apex) — fewest

> Automatically check the software work from the perspective of the user interface, via tools like [[entities/selenium-webdriver|Selenium WebDriver]], [[entities/cypress|Cypress]], [[entities/playwright|Playwright]]. ([[sources/mate-academy-automation-status]])

Drive a real browser (or app) against a real or near-real backend. Slowest, most expensive to maintain, most brittle — but the only layer that proves *the whole thing actually works as a user would experience it*.

## Why the shape matters

The pyramid's shape encodes a cost/feedback trade-off:

- **Unit tests** are fastest and most localized — failures point at one function. So you want many.
- **E2E tests** catch *real* failures the lower layers can't see — but they're slow, brittle, and tell you "something broke" without saying where. So you want few.
- An **inverted pyramid** (lots of e2e, few unit) is the classic anti-pattern: you wait minutes for feedback, every refactor breaks twenty tests, and bug localization is impossible.

## ⚠️ Naming caveat: pyramid layers vs testing levels

Mate Academy's pyramid uses **Unit / Integration-API / E2E** as layer names. The [[testing-levels]] axis uses **Unit / Integration / System / UAT**. The two taxonomies overlap but don't map cleanly:

- "E2E" in the pyramid ≈ *system* testing in the levels axis (and sometimes UAT).
- "Integration" in the pyramid is a *narrower* idea than "integration" in the levels axis (the pyramid usually means service-level integration; the levels axis includes module-level integration too).

In practice, treat the two taxonomies as cousins, not synonyms. For interview answers, name your taxonomy explicitly.

## Open threads (alternatives to the pyramid)

- **Testing Trophy** (Kent C. Dodds) — for frontend-heavy products, integration tests carry more weight than unit tests; the shape is closer to a trophy than a pyramid.
- **Testing Honeycomb** — for microservices, integration is the largest middle band because most defects live at service boundaries.
- **Inverted Pyramid** — anti-pattern; named only to be avoided.
- These deserve their own pages once a source covers them.

## Related

- [[automated-testing]] — what the pyramid distributes.
- [[testing-levels]] — the orthogonal level taxonomy.
- [[testing-types]] — grandparent.
- [[unit-testing]], [[integration-testing]], [[system-testing]], [[end-to-end-testing]] — per-layer pages.
