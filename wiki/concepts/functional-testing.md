---
type: concept
tags: [fundamentals, testing-types, functional]
sources: 1
updated: 2026-05-09
---

# Functional Testing

Testing the system **against its functional requirements** — feeding it inputs and examining outputs to verify it does what it's specified to do. ([[sources/mate-academy-by-object-of-testing]])

> The most crucial testing type, because without functionality, there would be no use of all other aspects of the system.

## Properties

- **Black-box by default.** Functional testing ignores the internal mechanism and focuses solely on outputs from inputs.
- **Driven by requirements.** Each test maps to a documented functional requirement.
- **Lives at system and acceptance levels.** Mate's framing: "Functional testing is usually performed within the system and acceptance levels." ([[sources/mate-academy-by-object-of-testing]])

## What it's *not*

- Not [[non-functional-testing]] — performance, security, usability, compatibility, etc., are separate concerns.
- Not necessarily [[black-box-testing]] (though commonly is) — functional tests can be white-box if the code structure makes that easier.
- Not necessarily at the system level only — unit and integration tests are also functional in the broader sense.

## Mapping to ISO 25010

In [[entities/iso-iec-25010|ISO/IEC 25010]] this corresponds to **Functional Suitability** — and its sub-characteristics: completeness, correctness, appropriateness. See [[software-quality-characteristics]].

## Related

- [[non-functional-testing]] — the complement.
- [[object-of-testing]] — parent axis.
- [[software-quality-characteristics]] — Functional Suitability sub-characteristics.
- [[user-acceptance-testing]] — typically functional.
- [[system-testing]] — typically functional.
