---
type: concept
tags: [fundamentals, bug-report, classification]
sources: 1
updated: 2026-05-09
---

# Bug Categories

Classification of [[bug-report|bugs]] for triage, routing, and statistics. Mate Academy uses a top-level **functional / non-functional** split with four non-functional subcategories. ([[sources/mate-academy-functional-nonfunctional-bugs]])

The categorization parallels the [[object-of-testing]] testing axis — it's the same distinction applied to defects rather than to test approaches.

## The two top-level categories

### Functional bugs

> A feature doesn't behave as its specified functionality requires.

Found by [[functional-testing]]. The feature's *job* — login, checkout, search, save — is broken.

Examples:

- "Show Password" button does nothing.
- Submitting a valid form returns a 500.
- Search results don't include items that match the query.

### Non-functional bugs

Defects in qualities *other than* "does the feature work." Typically found by [[non-functional-testing]] sub-types.

## The four non-functional sub-categories (Mate)

| Sub-category | Description | Found by |
|---|---|---|
| **GUI bug** | Overlapping elements; elements extending beyond screen boundaries; broken images; sizing issues. | [[gui-testing]] |
| **Performance issue** | Slow page loads; operations that take longer than expected. | [[performance-testing]] |
| **Content error** | Incorrect spelling; inappropriate images; placeholder text in production. | Often manual review or [[localization-testing]] |
| **UX problem** | Overly complex interfaces; high step count; non-intuitive flows. | [[usability-testing]] |

## Two important categories Mate omits

> ⚠️ The Mate framing has notable holes — these are **bugs in the wild**, not edge-case categories:

### Security bugs

XSS, SQL injection, broken authentication, missing authorization, sensitive data exposure. Found by [[security-testing]]. In [[entities/iso-iec-25010|ISO/IEC 25010]] Security is a top-level characteristic — security bugs deserve their own category, not to be folded under "non-functional misc."

### Compatibility bugs

Works in Chrome, broken in Safari. Works on Android 13, broken on Android 11. Found by [[compatibility-testing]]. Like Security, Compatibility is a top-level 25010 characteristic.

## Other useful categorizations Mate doesn't give

These cut across functional/non-functional:

- **Crash / data-loss bugs** — the most consequential class. Even a "minor" crash that loses user data is a high-severity bug.
- **Regression bugs** — defects introduced by a recent change. Tracked separately because they're a signal about engineering process: high regression count = test gap or unstable codebase. See [[regression-testing]].
- **Race conditions / concurrency bugs** — timing-dependent failures that resist simple repro steps. Hardest class to triage.
- **Spec bugs** — the implementation matches the spec, but the spec is wrong. The defect is upstream of code. Often surface in [[user-acceptance-testing]].

## Why categorize at all

Bug categories drive:

- **Routing** — GUI bug → frontend dev; performance issue → backend or infra.
- **Triage cadence** — security goes to a triage path with shorter SLAs.
- **Reporting** — "this release had 12 functional bugs and 40 GUI bugs" tells leadership different things than just "52 bugs."
- **Pattern detection** — if 70% of recent bugs are content errors, the problem may be in the localization workflow, not the engineering team.

## Related

- [[bug-report]] — bugs are filed as bug reports; categorization is one of the report's metadata fields.
- [[object-of-testing]] — the parallel split on the testing side.
- [[functional-testing]], [[non-functional-testing]] — what surfaces each category.
- [[gui-testing]], [[performance-testing]], [[security-testing]], [[compatibility-testing]], [[usability-testing]], [[localization-testing]] — testing types that surface specific sub-categories.

## Open threads

- Severity vs Priority crossed with category — which categories *trend* high-severity vs high-priority? Senior-level pattern recognition. Worth a topic page.
- Industry-standard taxonomies (e.g., **OWASP** for security categories, **WCAG** levels for accessibility) — none ingested yet.
- **Database bugs** as a named category — schema bugs, data integrity, query performance, stored-procedure bugs. Surfaced via [[database-testing]] but not on Mate's bug-category list.
