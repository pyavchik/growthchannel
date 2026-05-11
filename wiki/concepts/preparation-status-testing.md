---
type: concept
tags: [fundamentals, testing-types, preparation]
sources: 1
updated: 2026-05-09
---

# Preparation Status (Axis)

Axis that classifies tests by **how much documentation/preparation exists before execution**. Axis 6 of [[testing-types]]. ([[sources/mate-academy-preparation-status]])

The four types form a rough spectrum from *most structured* to *least structured*:

| Type | Documented test cases? | Familiar with product? | Page |
|---|---|---|---|
| [[scripted-testing]] | Yes (full) | Yes | [[scripted-testing]] |
| [[exploratory-testing]] | No (designed in-flight) | Yes (or learning) | [[exploratory-testing]] |
| [[ad-hoc-testing]] | No | Either | [[ad-hoc-testing]] |
| [[monkey-testing]] | No (random/automated) | N/A | [[monkey-testing]] |

## Why the axis matters

Different preparation modes find different defects:

- **Scripted** — finds regressions and confirms known requirements. Fails to find what nobody thought to script.
- **Exploratory** — finds *novel* defects: things the spec didn't predict, things scripted tests can't anticipate.
- **Ad-hoc** — finds the obvious things a fresh pair of eyes notices.
- **Monkey/fuzz** — finds robustness defects: crashes, hangs, security holes from malformed input.

A senior tester picks a *mix* across this axis. Pure scripted testing misses the long tail of the unexpected; pure exploratory misses regressions and provides poor traceability.

## Industry vs Mate Academy

> ⚠️ Mate Academy inverts the standard definitions of *exploratory* and *ad-hoc*. The canonical (Cem Kaner / James Bach) definition of **exploratory testing** is *simultaneous* learning, design, and execution — which Mate calls "ad-hoc." This wiki uses the industry-standard definitions on each individual page. See [[exploratory-testing]] and [[ad-hoc-testing]] for the discrepancy in detail.

## Related

- [[testing-types]] — parent umbrella; this is axis 6.
