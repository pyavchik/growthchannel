---
type: concept
tags: [fundamentals, test-design, test-suite, artifact]
sources: 1
updated: 2026-05-09
---

# Test Suite

A **set of [[test-case|test cases]]** that target a particular functionality, feature, or testing goal. ([[sources/mate-academy-what-is-test-case]])

> A Test Suite is a set of Test Cases intended for testing certain functionality.

## Common kinds of suite

Suites are usually named for either:

### What functionality they cover

- Login form suite
- Registration suite
- Checkout suite
- Search suite

(One suite per logical area of the product. The suite structure typically mirrors the [[decomposition]] tree.)

### What testing purpose they serve

- **Smoke suite** — broad, shallow, fast — does the build work at all? See [[smoke-testing]].
- **Sanity suite** — narrow, focused on the changed area. See [[sanity-testing]].
- **Regression suite** — re-runs previously passing cases after a change. See [[regression-testing]].

The same test case can live in multiple suites. A login test case can be in both the *login* functional suite and the *smoke* purpose-driven suite. Most test management tools allow this overlap.

## Why suites matter separately from individual cases

- **Triggering granularity.** Smoke runs every commit; regression runs nightly; UAT runs on release candidates. The triggers are at the suite level, not the case level.
- **Reporting.** Pass-rate and trend data are most useful per suite.
- **Ownership.** Different suites can have different owners (the auth team owns the login suite; the QA platform team owns the smoke suite).
- **Selection.** When you can't run everything, you select by suite, not by case.

## Anti-patterns

- **The "everything" suite.** A suite that runs all cases defeats the purpose of suites. If suites don't constrain what runs, they're just a folder.
- **Stale suites.** Suites that nobody updates accumulate cases for retired features. Audit periodically.
- **Too granular suites.** A suite of one or two cases adds bookkeeping without value. Merge.

## Related

- [[test-case]] — the unit a suite collects.
- [[smoke-testing]], [[sanity-testing]], [[regression-testing]] — purpose-driven suites.
- [[decomposition]] — functional suites typically mirror the decomposition tree.
- [[automation-status-testing]] — automated suites run on CI; manual suites run on demand.
- [[execution-and-pass-rates]] — the two metrics reported per suite cycle.
- [[entities/jira]], [[entities/azure-devops]], [[entities/clickup]] — bug trackers; some have integrated test management.

## Open threads

- **Test plan** as a higher-level artifact (which suites run, when, by whom) — likely a future lesson.
- **Test cycle / test run** — an execution instance of a suite at a point in time.
- Tools dedicated to test management (TestRail, Zephyr, Xray, qTest) — none ingested yet.
