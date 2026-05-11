---
type: concept
tags: [fundamentals, testing-types, scenarios]
sources: 1
updated: 2026-05-09
---

# Test Scenarios (Positive / Negative)

Axis that classifies tests by **whether the user is acting as expected** ([[positive-testing]]) or **unexpectedly** ([[negative-testing]]). ([[sources/mate-academy-scenarios]])

This is axis 4 of [[testing-types]].

## Why the split matters

The two classes catch different bugs:

- **Positive tests** verify the *happy path* — that the system does what it's supposed to do under the conditions it was designed for. They confirm the feature exists and works.
- **Negative tests** verify the *unhappy paths* — that the system holds up when users do unexpected things, hit boundaries, or actively try to bypass restrictions. They confirm the system is *robust*.

A product can pass every positive test and still be unshippable: a banking app where every successful transfer works perfectly, but you can withdraw more than your balance, is broken.

## Quantitative observation

> There are always more negative scenarios than positive ones. Negative scenarios find more bugs as well. ([[sources/mate-academy-scenarios]])

This is the same insight that drives [[edge-case]] hunting and the focus on [[software-quality|implicit requirements]]: the design space of *unexpected* behavior is much larger than the design space of *expected* behavior, and most production defects live in the former.

## Common interview framing

- *Positive* — valid input, expected flow, system says "yes."
- *Negative* — invalid input, abuse attempts, boundary violations, error paths, system says "no" correctly.

A senior tester is judged less on the positive cases (most people can write those) than on the breadth and quality of their negative cases.

## Related

- [[positive-testing]]
- [[negative-testing]]
- [[testing-types]] — parent umbrella; this is axis 4.
- [[edge-case]] — the raw material for negative test design.
- [[software-quality]] — implicit requirements often surface as negative scenarios.
