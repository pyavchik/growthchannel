---
type: concept
tags: [fundamentals, testing-types, non-functional]
sources: 1
updated: 2026-05-09
---

# Non-Functional Testing

Testing **everything other than** "does this feature work as specified" — performance, security, usability, compatibility, localization, etc. ([[sources/mate-academy-by-object-of-testing]])

## What's in scope

Mate Academy enumerates seven types in this lesson:

- [[localization-testing]] (L10n)
- [[internationalization-testing]] (i18n)
- [[usability-testing]]
- [[gui-testing]]
- [[security-testing]]
- [[compatibility-testing]]
- [[performance-testing]]

(There are more in real projects: accessibility, reliability/availability, recoverability, maintainability, portability — see [[software-quality-characteristics]].)

## Why it matters separately

A product can pass every [[functional-testing|functional]] test and still be unshippable: too slow, insecure, unusable, broken on the user's actual browser. Non-functional testing catches the *quality* issues that functional testing systematically misses.

For senior QA roles, non-functional testing is often the **majority** of the work — functional testing is broadly automated, while many non-functional concerns remain expensive and human-judgment-heavy.

## Mapping to ISO 25010

Non-functional testing roughly maps onto every [[entities/iso-iec-25010|25010]] characteristic *other than* Functional Suitability:

- Performance Efficiency → [[performance-testing]]
- Compatibility → [[compatibility-testing]]
- Usability → [[usability-testing]], [[gui-testing]]
- Reliability → not yet covered by an ingested source
- Security → [[security-testing]]
- Maintainability → typically tested via [[static-testing|static analysis]]
- Portability → adjacent to [[compatibility-testing]] and [[localization-testing]]

> ⚠️ As noted on [[object-of-testing]], "non-functional" is a useful shorthand but slightly muddled under modern standards: 25010 treats Security and Compatibility as their own characteristics rather than lumping them under "non-functional."

> ⚠️ A second caveat from Mate's *Requirements* lesson ([[sources/mate-academy-requirements]]): **"non-functional" and "implicit" are NOT the same thing.** A requirement can be explicit + non-functional ("p95 < 200ms" written in spec) or implicit + functional ("user expects to see their own profile after login" — not written, but a feature). The wiki's earlier loose mapping of implicit ≈ non-functional is incorrect. See [[requirements]] for the proper four-quadrant breakdown.

## Related

- [[functional-testing]] — the complement.
- [[object-of-testing]] — parent axis.
- [[software-quality-characteristics]] — the canonical taxonomy of what's "non-functional."
