---
type: concept
tags: [fundamentals, taxonomy]
sources: 7
updated: 2026-05-09
---

# Testing Types

> Approaches and techniques applied at a given level using an appropriate method to address the test requirements efficiently. ([[sources/mate-academy-code-execution-and-system-understanding]])

There is no single taxonomy of testing types. Instead, testing is classified along **multiple cross-cutting axes**, and any given test sits at the intersection of several axes (e.g., "an automated black-box integration regression test").

## Axes (Mate Academy framing)

The Mate Academy *Testing Types* lesson lists seven axes. Each gets its own page as material accumulates:

| # | Axis | Sub-types | Page |
|---|---|---|---|
| 1 | Code execution | Static, Dynamic | [[static-testing]], [[dynamic-testing]] |
| 2 | System understanding | Black box, White box, Grey box | [[black-box-testing]], [[white-box-testing]], [[grey-box-testing]] |
| 3 | Levels of testing | Unit, Integration, System, UAT (incl. alpha/beta) | [[testing-levels]] |
| 4 | Scenarios | Positive, Negative | [[test-scenarios]] |
| 5 | Related to changes | Smoke, Sanity, Regression, Retesting | [[change-related-testing]] |
| 6 | Preparation status | Scripted, Exploratory, Ad-Hoc, Monkey | [[preparation-status-testing]] |
| 7 | Automation status | Manual, Automated (with [[testing-pyramid]] for distribution) | [[automation-status-testing]] |
| 8 | Object of testing | Functional vs Non-functional (L10n, i18n, Usability, GUI, Security, Compatibility, Performance) | [[object-of-testing]] |

## Why this matters for senior QA

Senior testers don't pick "a type"; they pick a **combination across axes**. "We need automated black-box regression of the checkout flow at the system level" is a sentence that names four axes at once. Knowing the axes lets you describe test strategy precisely.

## Related

- [[software-testing]] — the overall activity these types subdivide.
- [[software-testing-goals]] — what these types serve.

## Open threads

- Six axes still un-ingested — fill in as further Mate Academy pages or other sources arrive.
- ISTQB's **test types** vs **test levels** distinction is more rigorous than Mate Academy's — they treat "levels" (unit/integration/system/acceptance) and "types" (functional/non-functional/structural/change-related) as orthogonal. Reconcile when an ISTQB source is ingested.
