---
type: concept
tags: [fundamentals, testing-types, scenarios]
sources: 1
updated: 2026-05-09
---

# Positive Testing

Testing how the system behaves when the user **acts as expected**: fills required fields with valid data, doesn't try to overcome restrictions, follows the happy path. ([[sources/mate-academy-scenarios]])

> Positive test cases are always executed first and obtain the highest priority.

## What positive tests prove

That the system **does what it's supposed to do under the conditions it was designed for**. Login with valid credentials → user is logged in. Submit a valid form → form is accepted. Click "Buy" with money in the account → purchase completes.

These are the tests that demonstrate the feature *exists* and *works in the normal case*.

## Why positive ≠ sufficient

Passing every positive test only proves the happy path is intact. It says nothing about robustness — see [[negative-testing]] for the complement.

## Priority claim — flagged

Mate Academy says positive tests "always" have the highest priority. This is the **default** in many shops but not universal.

> ⚠️ In [[risk-based-testing]], priority follows risk, not happy-path coverage. For security-critical systems (payments, authentication, healthcare data), negative tests for bypass attempts are often executed first because the *cost* of a negative-path failure is higher than the cost of a positive-path failure. Don't assume "positive first" is a rule for all contexts.

## Related

- [[test-scenarios]] — the parent axis.
- [[negative-testing]] — the complement.
- [[testing-types]] — grandparent umbrella.
