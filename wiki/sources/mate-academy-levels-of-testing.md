---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, levels]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3873
ingested: 2026-05-09
---

# Mate Academy — Levels of Testing (theory)

Second theory page of the **Testing Types** lesson. Defines the four progressive testing levels.

## Definition

> Software testing levels describe stages of software development when testing is conducted.

Four progressive levels, each operating at a larger scope than the previous:

## 1. Unit testing

Also: module / component / unit testing.

- Tests the **smallest testable part** of the software system.
- Verifies a single unit meets its requirements and functions as expected.
- "**Unit testing is automated.**"
- Performed by **developers**, not the testing team.

## 2. Integration testing

- Verifies that **combined units work well together**.
- Aims to detect flaws in the **interactions among modules**.
- "**Integration testing is automated.**"
- Written by both developers and testers.

## 3. System testing

- Tests the **complete integrated system**.
- Verifies compliance with specified **functional and technical requirements** and **quality standards**.
- "Should be performed in an environment as close as possible to the actual environment (production)."
- "All testing activities known to you are performed — both **manual and automated**."

## 4. User Acceptance Testing (UAT)

- The **last stage** of the testing process.
- Validates the product against **end-user requirements and accuracy**.
- The final step that helps the team decide whether the product is **ready for release**.
- Focuses on **general system quality**: content, UI, performance.
- May be followed by **alpha** and **beta** testing:
  - **Alpha** — testing by a *limited number of people*, sometimes team members, but **not by the development team**.
  - **Beta** — testing by a *limited number of end users* who signed up for the beta program.
- > The meaning of alpha and beta testing might differ depending on the team.

## Quotes worth keeping

> System testing should be performed in an environment as close as possible to the actual environment (production).

> The meaning of alpha and beta testing might differ depending on the team.

## Open questions / gaps to chase

- "Unit testing is automated" / "Integration testing is automated" are described as if definitional. **They aren't** — automation is a property of the *automation status* axis (axis 7 in [[testing-types]]), not of the levels axis. Most unit/integration tests are automated in practice, but the levels are conceptually independent of automation. Worth flagging on the concept pages.
- The "Acceptance" level is sometimes split into **User Acceptance** (UAT) and **Operational Acceptance** (OAT) — Mate Academy folds them together. Mention when an ISTQB or other source distinguishes them.
- The classic "**Testing Pyramid**" (Mike Cohn / Martin Fowler) directly parametrizes this taxonomy — many unit, fewer integration, fewer system, fewest E2E. Mate doesn't bring it up; worth its own concept page when a source covers it.
