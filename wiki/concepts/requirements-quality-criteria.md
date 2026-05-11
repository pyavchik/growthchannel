---
type: concept
tags: [fundamentals, requirements, quality, ieee-830]
sources: 1
updated: 2026-05-09
---

# Requirements Quality Criteria

The **five canonical criteria** for evaluating whether a [[requirements|requirement]] is well-written. Sometimes called *"requirements to the requirements."* ([[sources/mate-academy-requirements]])

These derive from **IEEE 830** and **ISO/IEC/IEEE 29148** — the formal requirements engineering standards. Mate doesn't cite them; senior interviews appreciate the citation.

## The five

1. **Atomic** — one thing per requirement.
2. **Consistent** — no contradictions with other requirements or external docs.
3. **Unambiguous** — single interpretation; objective.
4. **Complete** — all conditions covered.
5. **Testable** — can be verified through testing.

## 1. Atomicity

> Should be the simplest possible statement that can't be split into smaller pieces.

Bad:
```
The system shall provide the opportunity to book the flight, purchase a ticket,
reserve a hotel room, reserve a car, and provide information about attractions.
```

Good (5 separate atomic requirements):
```
The system shall provide the opportunity to book the flight.
The system shall provide the opportunity to purchase a ticket.
...
```

**Why it matters for testers**: an atomic requirement maps cleanly to a [[test-case|test case]]. A compound requirement maps to ambiguity — does each clause need its own test? When one clause fails, does the whole requirement fail?

## 2. Consistency

> Does not contradict any other requirement, and aligns with all authoritative external documentation.

Includes terminology — calling the same input field "prompt" in one requirement and "cue" in another is itself an inconsistency.

**Why it matters for testers**: inconsistent requirements produce conflicting test cases. Surface inconsistencies before writing tests.

## 3. Unambiguity

> Has only one interpretation and expresses objective facts.

Mate's example — *"The system shall not accept passwords longer than 15 characters."*

Three possible interpretations:

- Block typing past 15 chars.
- Truncate to 15 chars.
- Display an error after submission.

Good (unambiguous):

```
The system shall not accept passwords longer than 15 characters.
If the user enters more than 15 characters while choosing the password,
an error message shall ask the user to correct it.
```

**Why it matters for testers**: each interpretation produces different tests. The senior move is to **file ambiguity as a defect against the spec** before deriving test cases — see [[bug-fix-cost]] (defects in requirements are the cheapest to fix).

## 4. Completeness

> Should be fully stated in one place with no missing information, describing all possible conditions.

Mate's example:

```
REQ1: A destination country does not need to be displayed for flights within the U.S.
REQ2: For overseas flights, the system shall display a destination country.
```

What about Canada and Mexico? Neither "within the U.S." nor "overseas." The combined requirements have a gap.

**Why it matters for testers**: gaps produce untested code paths. Surface them at requirements review, when fixing them is cheap.

## 5. Testability

> Should be verifiable through testing, with clear, precise, and unambiguous wording.

The most operationally important criterion. Mate's "watch out for" lists:

| Category | Words to watch for |
|---|---|
| Untestable adjectives | robust, safe, accurate, effective, efficient, expandable, flexible, maintainable, reliable, user-friendly, adequate |
| Untestable adverbs | quickly, safely, in a timely manner |
| Nonspecific | etc., and/or |
| Modifying phrases | as appropriate, as required, if necessary |
| Vague words | manage, handle |
| Indefinite pronouns | few, many, most, several |

Bad:
```
The system shall resist concurrent usage by many users.
```

Good:
```
The system shall resist concurrent usage by 1,200 users.
```

The fix is always **replacing vague language with concrete numbers, conditions, or observable outcomes**.

## Senior framing

A senior tester's first job in a project is **reviewing requirements against these five criteria** — *before* writing any test cases. Each requirement that fails any criterion is a defect *in the spec*. Filed and fixed before code is the cheapest place on [[bug-fix-cost|Boehm's curve]].

This activity is one of the highest-leverage uses of QA time. The defects you find here cost ~1× to fix. The same defects shipping to production cost 100-1000×.

## INVEST — the user-story-specific variant

For [[user-story|user stories]] specifically, the **INVEST** criteria apply (Bill Wake, ~2003):

- **I**ndependent
- **N**egotiable
- **V**aluable
- **E**stimable
- **S**mall
- **T**estable

INVEST overlaps with these five but is more story-shaped. See [[user-story]].

## Related

- [[requirements]] — parent concept.
- [[user-story]] — INVEST is the story-specific variant.
- [[bug-fix-cost]] — economic argument for catching requirement defects early.
- [[test-case]] — what well-written requirements translate into.
- [[validation-and-verification]] — verification is checking the *spec* matches what's wanted; quality criteria are how you check the spec itself.

## Open threads

- **IEEE 830** and **ISO/IEC/IEEE 29148** — primary sources for the formal requirements engineering standards.
- **BABOK** (Business Analysis Body of Knowledge) — IIBA's primary source.
- Some sources add **Verifiable** (subset of testable), **Traceable** (links to a business need), **Feasible** (achievable). Mate's five are the dominant subset.
