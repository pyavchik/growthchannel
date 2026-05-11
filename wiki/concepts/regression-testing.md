---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-09
---

# Regression Testing

Re-running already-executed tests after a change to confirm that **previously working features still work**. ([[sources/mate-academy-related-to-changes]])

> Confirms that a recent program or code change has not adversely affected existing features. A full or partial selection of already executed test cases re-executed to ensure existing functionalities work fine.

The whole point: a fix or a new feature can break something far away in the code. Regression catches that.

## Full vs partial regression

> The number of tests in regression suite depends on the available tests. If there are many tests — only those tests that relate to the change module are executed, or those with the highest priority. ([[sources/mate-academy-related-to-changes]])

In practice:

- **Full regression** — every regression test runs. Reserved for major releases, big refactors, or scheduled cadence (nightly, pre-release).
- **Partial / impact-based regression** — only tests touching the changed module run. Cheaper and faster; standard for per-commit CI.
- **Risk-based regression** — only the highest-priority tests run, regardless of where the change was. Used when the suite is too large for full and the change is too cross-cutting for impact-based.

## The regression suite curation problem

A live regression suite grows monotonically — every new feature adds tests, but tests rarely get retired. Senior judgment lives here:

- Which tests still test something that *can* fail?
- Which tests are slow, flaky, or duplicate of others?
- Which areas of the product have outsized regression risk and deserve more coverage?

A 30-minute suite that catches 95% of regressions is more valuable than a 4-hour suite that catches 99% — because the 30-minute suite actually runs on every commit, while the 4-hour suite gets bypassed.

(Mate Academy doesn't address curation; flagged as an open thread.)

## Vs retesting

[[retesting]] re-runs **the one test** that exposed a specific bug, against the fix.
Regression re-runs **previously passing tests**, looking for new failures.

They serve different purposes and are commonly confused.

## Related

- [[change-related-testing]] — parent axis.
- [[retesting]] — distinct but often confused.
- [[smoke-testing]], [[sanity-testing]] — both run before regression.
- [[test-case]], [[test-suite]] — the regression suite is the canonical large [[test-suite]].
- [[testing-types]] — grandparent umbrella.

## Open threads

- Regression suite curation as a senior skill — needs a real source.
- Test selection algorithms (test impact analysis, change-based test selection in modern CI) — Mate doesn't mention; worth its own page when a tooling source is ingested.
