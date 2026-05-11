---
type: concept
tags: [fundamentals, testing-types, non-functional, i18n]
sources: 1
updated: 2026-05-09
---

# Internationalization Testing (i18n)

Testing whether the product is **designed to be localizable** — i.e., whether the architecture supports any culture, region, or language without code changes. ([[sources/mate-academy-by-object-of-testing]])

The "18" in i18n refers to the 18 letters between i and n in *Internationalization*.

> Internationalization is the process of designing and developing a product so that it can later be localized for any culture, region, or language.

## What gets checked

- Are user-visible strings extracted from code into resource files?
- Do date, time, number, currency formatters honor the user's locale?
- Does the UI support **bidirectional text** (LTR/RTL)? Mate's example: an Arabic music app needs the playback controls mirrored.
- Does it handle **vertical text** (some Asian language modes)?
- Does it handle character-set growth (UTF-8/Unicode end-to-end)?
- Are images/icons free of culture-specific assumptions (a hand gesture, a green checkmark, etc.)?

## i18n vs l10n

| | i18n | l10n |
|---|---|---|
| What | Architecture/enablement | Per-locale adaptation |
| When | Build time / dev time | Per-locale rollout |
| Who | Engineers | Translators + testers |
| Frequency | Once (then maintained) | Once per locale |

i18n done well makes l10n cheap. i18n done poorly makes l10n expensive — every new locale requires code changes, and bugs surface in production.

## A common senior gotcha

Adding i18n *retroactively* to a product that wasn't designed for it is brutal: hardcoded strings everywhere, ad-hoc date formats, layout assumptions baked into CSS. The interview-level senior point: i18n is a property to design *in*, not bolt on.

## Related

- [[localization-testing]] — paired complement.
- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
