---
type: concept
tags: [fundamentals, testing-types, automation]
sources: 1
updated: 2026-05-09
---

# Automation Status (Axis)

Axis that classifies tests by **whether a human or a machine executes them**. Axis 7 of [[testing-types]]. ([[sources/mate-academy-automation-status]])

| Type | Page |
|---|---|
| [[manual-testing]] | [[manual-testing]] |
| [[automated-testing]] | [[automated-testing]] |

## What goes in which bucket

Best candidates for automation:

- Stable, repeated test cases — [[smoke-testing|smoke]] and [[regression-testing|regression]] suites are the canonical examples.
- Tests where the same behavior is verified every release.
- High-volume input variations (data-driven tests, fuzzing).

Better left manual (or automated last):

- Frequently changing functionality — automation cost > automation benefit until the area stabilizes.
- Tests that won't stabilize (flaky tests).
- Scenarios that can only be partially automated (e.g., visual judgment, UX flow review).
- [[exploratory-testing|Exploratory]] sessions.

> Frequently changed functionality or tests that fail to stabilize shouldn't be automated or be automated the last. ([[sources/mate-academy-automation-status]])

This is the senior-level intuition: **automation is an investment**, not a default. The decision to automate a test should be based on its expected lifetime value vs the cost to write and maintain it.

## Independence from level

Automation status is *independent* of [[testing-levels]] — a unit test can in principle be manual (just unusual), and an end-to-end test can in principle be automated (the modern norm). See the caveat noted on `unit-testing.md` and `integration-testing.md`.

## Related

- [[testing-types]] — parent umbrella; this is axis 7.
- [[testing-pyramid]] — the standard distribution of *automated* tests across [[testing-levels|levels]].
