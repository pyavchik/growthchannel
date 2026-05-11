---
type: concept
tags: [fundamentals, testing-types, preparation]
sources: 1
updated: 2026-05-09
---

# Scripted Testing

Testing executed against **pre-written [[test-case|test cases]] or test scripts**. The tester follows the documented steps and records pass/fail. ([[sources/mate-academy-preparation-status]])

> Mate Academy calls this "test case testing." The industry-standard term is **scripted testing** (or sometimes **test-case-driven testing**). This wiki uses *scripted testing* as the canonical name.

## Relation to test cases and suites

Scripted testing operates against [[test-case|test cases]] grouped into [[test-suite|test suites]]. The script can be:

- A documented procedure for a human to follow.
- An automated implementation in code (a "test script" in the narrower sense).

## Properties

- **Repeatable.** Same script, same result (modulo flakiness).
- **Traceable.** Each script ties to a requirement; coverage is measurable.
- **Automatable.** Most automated tests are scripted tests, with the script encoded in code rather than prose.
- **Brittle.** When the product changes, scripts must be updated. A script that no one updates is worse than no script.

## When scripted testing earns its keep

- **Regression** — see [[regression-testing]]. Scripted is the natural fit; you're re-running known cases.
- **Compliance** — auditors want to see "what was tested" and "what was the result." Scripts produce that paper trail.
- **Repetitive verification** — payments, security flows, anything where the same behavior must be confirmed every release.
- **Cross-team handoff** — a scripted test can be run by anyone; an exploratory session needs the original tester's judgment.

## Limits

- Scripts only test what the script's author thought of. They can't find the unknown unknowns — that's [[exploratory-testing]]'s job.
- Outdated scripts give false confidence: they pass not because the product is correct, but because the script no longer reflects what the product does.

## Related

- [[test-case]] — the procedure a script implements.
- [[test-suite]] — collection of related cases/scripts.
- [[preparation-status-testing]] — parent axis.
- [[exploratory-testing]] — the unscripted complement.
- [[regression-testing]] — most regression is scripted.
- [[testing-types]] — grandparent umbrella.
