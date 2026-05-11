---
type: source
tags: [interview, fundamentals, mate-academy, bug-report, classification]
url: https://mate.academy/en/study/qa/qa-manual/bug-reports?learnItemsFilter=Theory&section=theory&theoryId=3886
ingested: 2026-05-09
---

# Mate Academy — Functional & Non-functional bugs (theory)

Third theory page of the **What is a Bug Report** lesson. Short page categorizing bugs into functional and non-functional, with four sub-categories under non-functional.

## The categorization

> Bugs fall into two categories and a few subcategories:

- **Functional bugs** — where we validate a feature against its intended functionality, and if it behaves differently — provide evidence.
- **Non-functional bugs**, which can include:
  - **GUI bugs** — overlapping elements or elements that extend beyond screen boundaries.
  - **Performance issues** — slow page loads or operations that take longer than expected.
  - **Content errors** — incorrect spelling or inappropriate images.
  - **UX problems** — overly complex interfaces that aren't user-friendly.

## External reference

Mate links to a Google Sheets document with **examples of non-functional bugs**:

- https://docs.google.com/spreadsheets/d/1MeDqD0LNQafDWnZkHLlNpOpmhrJ4mbHrXQkXpPl9aGg/edit?usp=sharing

This is a reference asset — the user can drop it into `raw/` for separate ingestion if the example list adds value.

## Quotes worth keeping

> Functional bugs: where we validate a feature against its intended functionality, and if it behaves differently — provide evidence.

## Open questions / gaps to chase

- The bug categorization mirrors the [[concepts/object-of-testing|testing axis 8]] (functional vs non-functional testing). Same caveat applies: 25010 treats Security and Compatibility as top-level characteristics, not "non-functional." Mate's bug list also omits **Security bugs** (XSS, SQLi, auth bypass) and **Compatibility bugs** (works in Chrome, broken in Safari) as named categories. Major gap.
- "Content errors" is a blurry category — sometimes a content error is a functional defect (the help text is wrong about what a button does) and sometimes purely cosmetic (a typo in marketing copy). Worth noting on the concept page.
- Mate doesn't address **regression bugs** as a category — bugs introduced by a recent change. Often tracked separately because they're a signal about engineering process, not just product quality. See [[regression-testing]].
- **Crash / data-loss bugs** as their own category — these are arguably the most consequential class of defect and Mate doesn't single them out.
