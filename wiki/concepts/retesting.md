---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-09
---

# Retesting (Confirmation Testing)

Testing a **specific bug** after it has been fixed, to confirm the fix actually fixes it. ([[sources/mate-academy-related-to-changes]])

> If a fixed bug doesn't pass the test — it is reported again.

Also called **confirmation testing**.

## Mechanics

1. A bug is reported (see [[bug-report]]) with a reproducible test case.
2. A developer claims to have fixed it.
3. The tester re-runs *that specific test case* against the new build.
4. If it passes, the fix is confirmed.
5. If it fails, the bug is reopened (or a new bug is filed) and goes back to the developer.

## Vs regression

The two are commonly confused. The crisp distinction:

| | Retesting | [[regression-testing|Regression]] |
|---|---|---|
| Target | The *one* failing test for the specific bug | All *previously passing* tests |
| Goal | Did the fix work? | Did the fix break anything else? |
| Scope | Tiny (one test, possibly two or three related) | Large (a whole suite or impact-based subset) |
| When | Immediately after a bug is fixed | Same time, but a separate concern |

Both should run after any bug fix: retesting confirms the fix; regression confirms the fix didn't introduce new breakage.

## Related

- [[change-related-testing]] — parent axis.
- [[regression-testing]] — distinct, frequently confused.
- [[testing-types]] — grandparent umbrella.
- [[test-engineer]] — verifying fixes is part of the role's day-to-day.
- [[bug-lifecycle]] — *Retest* is a named state in the bug lifecycle.
