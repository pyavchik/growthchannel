---
type: concept
tags: [fundamentals, testing-types, code-execution]
sources: 2
updated: 2026-05-09
---

# Dynamic Testing

Testing performed **by executing the code**. Performed after [[static-testing]] and is part of product **validation**. ([[sources/mate-academy-code-execution-and-system-understanding]])

> Dynamic testing can be described by methods, levels, and types of underlying quality assurance activities.

In other words: dynamic testing is the bucket that contains most of what people mean when they say "testing" — running the software with inputs and checking outputs. The Mate Academy lesson's other axes (levels, scenarios, related-to-changes, etc.) all live inside dynamic testing.

## Validation framing

Dynamic testing is mostly **validation** — does the software do what the user actually needs? That's the validation question. ([[validation-and-verification]])

(Compare to [[static-testing]], which is mostly **verification** — does the work product meet its specification?)

The "static = verification / dynamic = validation" mapping is **correlated, not definitional** — UAT is dynamic *and* validation; a code walkthrough comparing code to requirements is static *and* verification, but a walkthrough comparing it to user need would be static validation. See [[validation-and-verification]] for the proper distinction (target of comparison).

## Forms

Dynamic testing is the umbrella for:

- Functional tests (inputs → expected outputs)
- Non-functional tests (performance, load, security in execution)
- Test levels (unit, integration, system, acceptance) — see [[testing-types]] axis 3
- Most of what's in the rest of the [[testing-types]] axes

## Related

- [[static-testing]] — the complement; non-execution.
- [[testing-types]] — parent axis (code execution status).

## Open threads

- The Mate Academy definition is unusually thin — defines dynamic testing largely by what it *isn't* (not static). Better treatment expected from later lesson pages and from ISTQB sources.
