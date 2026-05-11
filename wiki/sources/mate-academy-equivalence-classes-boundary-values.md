---
type: source
tags: [interview, fundamentals, mate-academy, test-design, equivalence, boundary-values]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=3892
ingested: 2026-05-09
---

# Mate Academy — Equivalence Classes & Boundary Values (theory)

First theory page of the **Test Design Techniques** lesson — the long-awaited content that prior lessons referenced four times without defining. Sidebar items: this page, Decision table, State transition diagram, Pairwise, Risk Testing/RTM/Permission Testing, Summary, Useful links, Tech Check Questions.

## Test design — the umbrella definition

> **Test design** is a testing stage where test cases are designed and created following previously defined quality criteria and testing objectives.

> **Test design techniques** allow higher quality test cases to be created, **reducing the number of tests while covering the entire functions as much as possible**. Test design techniques help to find additional test scenarios and optimize the time spent on testing.

The thesis: *fewer cases, same coverage* — by picking inputs intelligently rather than exhaustively.

## Equivalence Class Testing

> Black box technique that can be applied to all levels of testing. Its essence is in grouping the test data into logical groups or **equivalence classes**, considering that any data elements in the class will have the same effect on the application.

Core insight:

> If one test catches a bug, the others probably will catch it too; if one test doesn't catch a bug, the others probably won't as well.

So pick **one** representative per class — instead of testing all values.

### Mate's worked example

A loan interest calculator based on age:

```
From 18 to 25 years old — 18%
From 25 to 45 years old — 16%
Over 45 years old — 20%
```

Equivalence classes:

- **Positive classes** (lead to a defined result): `18-24`, `25-44`, `45+`.
- **Negative classes** (out of spec): `0`, `1-17`, negative numbers, character input, etc.

Result — pick one value per class:

```
Positive checks: 19, 30, 48
Negative checks: 0, 3, -1, A
```

> ⚠️ Mate's example has an *unflagged ambiguity*: "From 18 **to 25**" and "From 25 to 45" both contain 25. Mate silently treats 25 as belonging to the second class. In real test design, **you'd file the spec ambiguity as a defect before writing the test cases.** This is itself a senior-level point: test design surfaces requirement defects.

## Boundary Value Testing

> Most of the defects are found by testers exactly at the junction of values that change the program's conditions.

Mate's rule:

> Create test cases for each boundary value by choosing one point **on** the boundary, one point just **below** the boundary, and one point just **above** the boundary.

For the same age example, boundaries are:

```
17, 18, 19
24, 25, 26
44, 45, 46
```

## The combined approach

> **In practice, we combine equivalence class and boundary value techniques to reduce the number of test cases.**

Optimal set:

> Take **one value at each boundary and one inside the class.**

For Mate's age example:

```
First negative class:  0, 3, 17
Second positive class: 18, 21, 25
Third positive class:  26, 30, 45
Fourth positive class: 46, 70
```

This is the senior interview answer: equivalence partitioning *and* boundary value analysis are not alternatives but complements.

## Equivalence without boundaries

Equivalence classes apply even when there are no numeric boundaries — categorical inputs, type-based partitions:

Example 1 — a Cyrillic-only name field:

```
- Cyrillics (should accept)
- Latin (shouldn't accept)
- Special characters (shouldn't accept)
- Numbers (shouldn't accept)
- Non-prints (shouldn't accept)
```

Example 2 — Apple phones post-2020 discount:

```
- Apple phones released after 2020 (discount)
- Apple phones released before 2020 (no discount)
- Apple phones [non-phone Apple products] (no discount)
- Phones [non-Apple] (no discount)
```

## Quotes worth keeping

> Test design techniques allow higher quality test cases to be created, reducing the number of tests while covering the entire functions as much as possible.

> If one test catches a bug, the others probably will catch it too; if one test doesn't catch a bug, the others probably won't as well.

> Most of the defects are found by testers exactly at the junction of values that change the program's conditions.

> In practice, we combine equivalence class and boundary value techniques to reduce the number of test cases.

## Open questions / gaps to chase

- Mate's age-range overlap (`18-25` and `25-45`) is unflagged. Senior testers would file this as a spec ambiguity *before* writing tests. The wiki captures this as a senior add.
- **Boundary value analysis** has a **2-value variant** (just above + just below the boundary) and a **3-value variant** (Mate's: on + below + above). Mate gives the 3-value version without naming the alternatives. Worth noting.
- **Equivalence classes for floats** are subtle (representation precision, NaN, ±Infinity). Mate's examples are integers and categorical only.
- The **black-box framing** is clear — Mate calls it black-box. White-box variants exist (statement coverage classes, branch coverage classes) but Mate doesn't address.
- **Multiple-input equivalence** — when two inputs interact, equivalence classes multiply. The technique to handle this is **pairwise / orthogonal array testing** — coming in a later page of this lesson (sidebar item 4).
- The lesson silently uses **Test design** as an umbrella term but doesn't formally introduce a "test design" concept beyond the one-line definition.
