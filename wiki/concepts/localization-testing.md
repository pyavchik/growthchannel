---
type: concept
tags: [fundamentals, testing-types, non-functional, l10n]
sources: 1
updated: 2026-05-09
---

# Localization Testing (L10n)

Testing whether an application **works correctly according to local culture or settings** — linguistic, cultural, regional. ([[sources/mate-academy-by-object-of-testing]])

The "10" in L10n refers to the 10 letters between the L and n in *Localization*.

## What gets checked

- Are all interface elements properly translated?
- Currency, date, time formatting correct for the region?
- Culturally appropriate content?
  - Mate's example: **Nokia avoids the number 4** in phone models for the Asian market — culturally unlucky.
- No layout breakage from translation? (Translated strings often grow — German/French ~30% longer than English; Asian languages can be much shorter or much taller depending on script.)

## Common bugs

- Layout overflow when translated text is longer than expected.
- Date formats: `MM/DD/YYYY` (US) vs `DD/MM/YYYY` (UK) vs `YYYY-MM-DD` (ISO).
- Currency symbols misplaced or hardcoded (`$` vs `€` vs Polish `zł`).
- Right-to-left scripts (Arabic, Hebrew) not mirroring layouts.
- Pluralization rules — English has 2, Russian has 4, Arabic has 6.
- Tokens in source strings not honored: `"Hello, {name}"` translated as `"Bonjour, {nom}"` breaking interpolation.

## L10n vs i18n

- **[[internationalization-testing|i18n]]** is the *enablement* — designing the product so it *can* be localized.
- **L10n** is the *act* — adapting to a specific locale.

i18n is an architectural property of the codebase; L10n is a per-locale activity. Without i18n, L10n is a constant retrofit. With i18n, L10n is a translation/adaptation pass per locale.

## Related

- [[internationalization-testing]] — paired complement.
- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
