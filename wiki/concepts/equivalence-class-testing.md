---
type: concept
tags: [fundamentals, test-design, equivalence, black-box]
sources: 1
updated: 2026-05-09
---

# Equivalence Class Testing (Equivalence Partitioning)

A **[[black-box-testing|black-box]] test design technique** that groups input values into **equivalence classes** — sets of inputs the system treats identically. ([[sources/mate-academy-equivalence-classes-boundary-values]])

> Any data elements in the class will have the same effect on the application.

Test **one representative per class**, not all values.

## The core insight

> If one test catches a bug, the others probably will catch it too; if one test doesn't catch a bug, the others probably won't as well. ([[sources/mate-academy-equivalence-classes-boundary-values]])

Inputs that behave identically are interchangeable for testing purposes. Picking one from each class gives you *coverage of behavior*; picking all of them just gives you *more cases that fail or pass together*.

## Method

1. **Identify input ranges, types, or categories** the spec mentions.
2. **Form positive equivalence classes** — inputs that lead to defined behavior.
3. **Form negative equivalence classes** — inputs that should be rejected (out of range, wrong type, malformed).
4. **Pick one representative** from each class.
5. **Write one test case per representative.**

## Mate's age example

Spec: loan interest rate by age — 18–25 → 18%, 25–45 → 16%, 45+ → 20%.

| Class | Type | Representative |
|---|---|---|
| 18–24 | Positive | 19 |
| 25–44 | Positive | 30 |
| 45+ | Positive | 48 |
| 0 | Negative | 0 |
| 1–17 | Negative | 3 |
| Negative numbers | Negative | -1 |
| Non-numeric input | Negative | "A" |

Seven test cases instead of all 100+ valid ages.

## Equivalence without numeric ranges

Equivalence classes apply to **categorical** inputs too. Mate's examples:

**Cyrillic-only "Name" field:**

```
Cyrillics       → accept (positive)
Latin           → reject (negative)
Special chars   → reject (negative)
Numbers         → reject (negative)
Non-prints      → reject (negative)
```

**Apple phones post-2020 discount:**

```
Apple, post-2020 → discount (positive)
Apple, pre-2020  → no discount (negative-ish)
Non-phone Apple  → no discount
Non-Apple phones → no discount
```

## How equivalence pairs with [[boundary-value-analysis]]

Equivalence picks one value *per class*. Boundary picks values *at the class edges*. Senior practice is to combine: **one value at each boundary plus one inside the class**. See [[boundary-value-analysis]] for the combined approach.

## Senior gotchas

- **Spec ambiguities surface during equivalence partitioning.** Mate's age example has an overlap at 25 (in both `18-25` and `25-45`). The senior move: file the ambiguity as a defect *before* writing the test cases.
- **Equivalence classes for floats** need special care — representation precision, `NaN`, `±Infinity` are their own classes.
- **Multi-input equivalence** is exponential — if you have 5 fields each with 4 classes, you'd need 4⁵ = 1024 cases to cover all combinations. The fix is [[pairwise-testing]] — covers all *pairs* of inputs in O(n²) cases instead of O(n^k).

## Related

- [[boundary-value-analysis]] — the natural complement.
- [[test-design]] — the parent activity.
- [[black-box-testing]] — equivalence is a black-box technique.
- [[positive-testing]], [[negative-testing]] — equivalence classes split naturally into these.
- [[test-case]] — what equivalence partitioning produces.

## Open threads

- White-box equivalence (input classes derived from code branches) — Mate doesn't cover.
- Pairwise testing for multi-input cases — coming.
- Tools (PICT, ACTS) that automate combinatorial test design — none ingested yet.
