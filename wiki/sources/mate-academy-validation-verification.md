---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, verification, validation]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3907
ingested: 2026-05-09
---

# Mate Academy — Validation & Verification (theory)

Fifth theory page of the **SDLC** lesson. Defines two long-standing terms the wiki has been using informally since the very first ingests.

## Verification

> **Verification** evaluates whether the software meets the specified requirements and has been developed according to the design and development standards. Verification is typically done at the **early stages** of the development cycle, and it involves reviewing the software documentation and design, **code inspection, walkthroughs, and other static testing techniques**.

Question it answers: **"Are we building the product right?"**

## Validation

> **Validation** evaluates whether the software meets the customer's needs and expectations. Validation is typically done at the **later stages** of the development cycle, and it involves **dynamic testing techniques, such as functional testing, user acceptance testing (UAT), and system testing**.

Question it answers: **"Are we building the right product?"**

## Quotes worth keeping

> Verification answers the `Are we building the product right?` question.

> Validation answers the `Are we building the right product?` question.

## Open questions / gaps to chase

- The "**Are we building the product right? / Are we building the right product?**" framing is widely attributed to **Barry Boehm** (~1981, *Software Engineering Economics*). Mate doesn't cite him. Senior interviews appreciate the citation.
- **IEEE 1012** is the formal V&V standard. **ISTQB** glossary defines them similarly. Wiki should reference both.
- Mate's **"verification = static / validation = dynamic"** framing is **too clean**:
  - UAT is validation but it's *dynamic*.
  - A code walkthrough comparing code to requirements is verification, but a walkthrough comparing it to *user needs* is validation — same activity, different lens.
  - The cleaner framing: verification = compare against the *spec*; validation = compare against the *user need*. Static/dynamic is correlated but not identical.
- **Agile blurs V&V.** Continuous user feedback during sprints validates as the product is built; you don't wait for UAT. Mate's "verification early / validation late" framing is a Waterfall framing.
- **Connection to existing wiki pages** — the wiki has been using the terms implicitly:
  - [[static-testing]] = "verification testing" (Mate's own earlier framing).
  - [[dynamic-testing]] = "part of product validation" (Mate's own earlier framing).
  - [[v-model]] — the right side of the V is verification + validation testing.
  - All three should now formally cross-link to a V&V concept page.
- **V&V activities Mate doesn't enumerate**:
  - Verification: requirements review, design review, code review, code inspections, walkthroughs, traceability check.
  - Validation: UAT, alpha/beta, demo to stakeholders, customer acceptance, prototype evaluation.
- **Independent V&V (IV&V)** — V&V conducted by an organizationally independent team. Common in safety-critical (NASA, FDA-regulated software, defense). Senior context.
