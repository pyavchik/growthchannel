---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-09
---

# Smoke Testing

A small, high-priority test suite that determines whether a new **build** is stable enough to justify further testing. ([[sources/mate-academy-related-to-changes]])

> Consists of relatively few tests, but they're the highest priority. Aims to test the performance of the most critical functions.

The name comes from hardware testing: power on the device, see if it smokes. If it doesn't, you proceed to deeper inspection. Same principle for software — smoke tests answer the question, *"is this build worth our time?"*

## What "build" means

> A compiled version of the source code that has been converted into executable software. During testing, multiple builds may be created as bugs are fixed and new features are added.

## Properties

- **Broad and shallow.** Touches the whole product, but doesn't go deep into any feature.
- **Fast.** Should run in minutes, not hours.
- **High-priority.** If smoke fails, no other testing happens — fix the build first.
- **Top candidate for automation.** Smoke tests run on every build, so the per-run cost has to be near-zero.

## What goes in a smoke suite

The minimum set of "the system is fundamentally working":

- The app starts.
- Login works.
- The main user flow completes without crashing.
- Critical integrations (DB, auth provider, payment gateway) respond.

Not:

- Edge cases.
- Detailed feature behavior.
- Negative paths beyond the most basic.

## Vs sanity

[[sanity-testing]] also runs on a new build, but on a *different basis*: smoke is breadth-first across the whole product; sanity is depth-first on the changed area. They can both run on the same build, in that order.

## Related

- [[change-related-testing]] — parent axis.
- [[sanity-testing]] — runs after smoke, narrower scope.
- [[regression-testing]] — runs after sanity.
- [[test-suite]] — smoke tests live in a dedicated [[test-suite|smoke suite]].
- [[testing-types]] — grandparent umbrella.
