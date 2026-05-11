---
type: concept
tags: [fundamentals, testing-types, taxonomy]
sources: 1
updated: 2026-05-09
---

# Object of Testing (Axis)

Axis that classifies tests by **what aspect of the product they target** — the *object* under test. Axis 8 of [[testing-types]]. ([[sources/mate-academy-by-object-of-testing]])

The top-level split is **functional vs non-functional**. Most other quality characteristics live under non-functional.

| Type | Targets | Page |
|---|---|---|
| [[functional-testing]] | Does the system *do what it's supposed to*? | [[functional-testing]] |
| [[non-functional-testing]] | Does it satisfy quality characteristics *beyond* "does it work"? | [[non-functional-testing]] |

## Non-functional types covered by this lesson

Mate Academy's *Object of Testing* page enumerates seven non-functional types:

| Type | Page | Mapped 25010 characteristic |
|---|---|---|
| Localization (L10n) | [[localization-testing]] | Compatibility / Usability |
| Internationalization (i18n) | [[internationalization-testing]] | (architectural enabler) |
| Usability | [[usability-testing]] | Usability |
| GUI | [[gui-testing]] | Usability (presentation layer) |
| Security | [[security-testing]] | Security (top-level in 25010) |
| Compatibility | [[compatibility-testing]] | Compatibility (top-level in 25010) |
| Performance | [[performance-testing]] | Performance Efficiency |

(The mapping is approximate — Mate Academy and ISO 25010 use overlapping but not identical taxonomies. See [[software-quality-characteristics]] for the standard side.)

## A taxonomy gripe worth noting

> ⚠️ Mate Academy puts Security and Compatibility under "non-functional." In **[[entities/iso-iec-25010|ISO/IEC 25010]]** these are *top-level characteristics* — they aren't really "non-functional," they're separate quality dimensions. The "non-functional" label is a useful interview-level shorthand but isn't strictly correct under modern standards.

## Related

- [[testing-types]] — parent umbrella; this is axis 8.
- [[software-quality-characteristics]] — the orthogonal characteristic taxonomy this axis tries to test.
