---
type: concept
tags: [fundamentals, definitions, requirements]
sources: 3
updated: 2026-05-09
---

# Software Quality

A characteristic showing how well the software meets **explicit** and **implicit** requirements. ([[sources/mate-academy-what-is-testing]])

> The whole team should work on the quality of the product — not just QA.

## Explicit requirements

Documented expectations. Anything written down in specs, user stories, acceptance criteria, API contracts.

Examples:

- User can log in with a unique login/password pair.
- Login must be unique and contain more than 6 symbols.
- Password length must be more than 8 characters, including digits and capital letters.

## Implicit requirements

Expectations that seem "banal" or "obvious" and are therefore *not* (or cannot be) written down. **Testing implicit requirements is a major part of the tester's job.** ([[sources/mate-academy-what-is-testing]])

Examples:

- The user can log in with a low internet connection.
- The user can paste with `CTRL+V` into the login field, but cannot copy from the password field.
- Further requests should be blocked after the **Login** button is clicked many times.

## Why this distinction matters

Most defects that reach production are violations of *implicit* requirements — the team agreed on the explicit list and built to it, but never wrote down the surrounding expectations. Senior QA is largely the practice of surfacing implicit requirements *before* they become bugs.

## Quality characteristics

Quality decomposes into measurable characteristics. The classic set (ISO 9126 / PURE FM) is **F**unctionality, **R**eliability, **U**sability, **E**fficiency, **M**aintainability, **P**ortability. ([[sources/mate-academy-software-quality-characteristics]])

Of those, only **Functionality** maps to functional requirements; the other five are **non-functional**. So the explicit/implicit axis (this page) and the functional/non-functional axis (the characteristics page) are independent — a non-functional requirement can be either explicit ("p99 latency < 200ms") or implicit ("the page should not feel sluggish"). See [[software-quality-characteristics]] for the full taxonomy.

## Related

- [[software-testing]] — the activity that measures quality.
- [[stakeholder]] — who defines what "quality" means in context.
- [[software-quality-characteristics]] — structured decomposition (ISO 9126 / PURE FM).
- [[entities/iso-9126]], [[entities/iso-iec-25010]] — the underlying standards.

## Open threads

- The 9126 / 25010 transition is now reconciled at the [[software-quality-characteristics]] level via [[sources/wikipedia-iso-iec-9126]]. Remaining gap: a primary source for ISO/IEC 25010 to confirm the full 31 sub-characteristics.
