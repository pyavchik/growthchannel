---
type: concept
tags: [fundamentals, test-design, boundary-values, black-box]
sources: 1
updated: 2026-05-09
---

# Boundary Value Analysis (BVA)

A **[[black-box-testing|black-box]] test design technique** focused on the **edges of equivalence classes** — where most defects live. ([[sources/mate-academy-equivalence-classes-boundary-values]])

> Most of the defects are found by testers exactly at the junction of values that change the program's conditions.

## Why boundaries matter disproportionately

Off-by-one errors. `<=` vs `<`. Inclusive vs exclusive ranges. These are the bugs developers don't catch from writing the code, because the code *looks right* — it's the literal off-by-one on a comparison operator that's wrong. Boundary value analysis is the systematic search for those defects.

## Method (Mate's 3-value rule)

For each boundary, write test cases for:

- One value **on** the boundary.
- One value just **below** the boundary.
- One value just **above** the boundary.

Three values per boundary.

Mate's age-range example (`18–25`, `25–45`, `45+`):

| Boundary | On | Below | Above |
|---|---|---|---|
| 18 | 18 | 17 | 19 |
| 25 | 25 | 24 | 26 |
| 45 | 45 | 44 | 46 |

## The 2-value variant

Some sources use a **2-value** rule: just below + just above (skipping "on"). The argument: a value *on* the boundary is functionally equivalent to one of below/above for testing purposes. Mate doesn't acknowledge the variant but the wiki should: in interviews, the 3-value version is the safer answer ("on, below, above") since it's ISTQB's canonical version.

## Combined with [[equivalence-class-testing]]

Boundary value analysis and equivalence partitioning are **complements, not alternatives**. Senior practice combines them:

> Take **one value at each boundary and one inside the class.** ([[sources/mate-academy-equivalence-classes-boundary-values]])

For Mate's age example, the combined optimal set:

```
First negative class:   0, 3, 17
Second positive class:  18, 21, 25
Third positive class:   26, 30, 45
Fourth positive class:  46, 70
```

This is the senior interview answer when asked "which technique do you use for input validation?" → *Both, combined.*

## When BVA doesn't apply

Boundary value analysis only makes sense for **ordered domains** with boundaries: integer ranges, dates, lengths, sizes, file counts. It doesn't apply to:

- Categorical inputs (Cyrillic vs Latin) — pure equivalence territory.
- Boolean inputs (only two values).
- Set memberships without ordering.

## Floats and BVA

A subtle senior point: for floating-point ranges, "just below 25" depends on representation. `24.99999...` may equal `25` in floating-point comparison. The standard fix is to test with the smallest representable difference (epsilon) — but in practice senior testers prefer to pin down whether the comparison is `<` or `<=` from the spec, and design tests that don't depend on float precision. Mate doesn't cover; flagged as senior nuance.

## Related

- [[equivalence-class-testing]] — the natural pair; combine for optimal coverage.
- [[test-design]] — parent activity.
- [[edge-case]] — boundary values are a systematic subset.
- [[black-box-testing]] — BVA is black-box.
- [[test-case]] — BVA produces test cases.

## Open threads

- 2-value vs 3-value variant — terminology not standardized in Mate; ISTQB defines the 3-value version.
- Multi-dimensional BVA (when boundaries are surfaces, not points) — Mate stays in 1D.
- Automated tools that generate boundary tests from a schema (e.g., property-based testing libraries) — not ingested yet.
