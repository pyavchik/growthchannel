---
type: concept
tags: [fundamentals, testing-types, system-understanding]
sources: 1
updated: 2026-05-09
---

# White Box Testing

Testing with **visible source code**. Code is the primary source of information about the product. ([[sources/mate-academy-code-execution-and-system-understanding]])

> Knowing how code works, you can find errors and create test scenarios on how to test it.

## What it covers

- Tests targeting specific branches, paths, conditions in the code.
- Coverage-driven testing (statement/branch/path coverage).
- Unit testing typically lives here — the test author knows the implementation.

## Mate Academy's example

```js
const sum = (a, b) => {
  if (a + b > 0) {
    return 'Positive result';
  }
  return 'Negative result';
};
```

> ⚠️ The example as written has a defect: when `a + b == 0`, the function returns `'Negative result'`, even though zero is neither positive nor negative. White-box testing is precisely how you'd find this — looking at the condition `> 0` vs the return strings exposes the missing case. Whether Mate Academy intended this as a teaching moment or shipped it accidentally is unclear.

## Why it matters

White-box tests can target **internal edge cases** — branches, error paths, off-by-one boundaries — that black-box tests have no good way of reaching. The cost: they're tightly coupled to the implementation, so refactoring requires rewriting tests.

Senior judgment: which behaviors deserve white-box tests (algorithmic core, security-critical paths) vs which should stay black-box (UI flows, public APIs).

## Related

- [[black-box-testing]] — the complement.
- [[grey-box-testing]] — middle ground.
- [[testing-types]] — parent axis (system understanding).
- [[static-testing]] — overlaps; code review is white-box static testing.

## Open threads

- Coverage metrics (statement, branch, path, MC/DC) belong here — the Mate Academy source doesn't mention them. Add when a coverage-focused source is ingested.
