---
type: concept
tags: [fundamentals, sdlc, verification, validation, qa-philosophy]
sources: 1
updated: 2026-05-09
---

# Validation & Verification (V&V)

Two complementary testing concerns, each answering a distinct question. ([[sources/mate-academy-validation-verification]])

| | Question | Compare against | Activities |
|---|---|---|---|
| **Verification** | "Are we building the product **right**?" | The spec | Requirements review, design review, [[static-testing\|code review/inspection/walkthrough]], traceability checks |
| **Validation** | "Are we building the **right** product?" | The user's actual need | [[functional-testing]], [[system-testing]], [[user-acceptance-testing\|UAT]], alpha/beta, demos |

The famous Boehm formulation (Barry Boehm, *Software Engineering Economics*, 1981) is what gets quoted in interviews — even when interviewers don't know the citation.

## The crisp distinction

- **Verification** asks: *Does this match the spec?*
- **Validation** asks: *Does this solve the actual problem?*

A product can pass all verification (spec is met) and fail validation (the spec was wrong). This is the most consequential class of defect — building exactly what was asked for, when what was asked for was wrong. Validation catches it. Verification can't.

## Mate's "verification early / validation late" framing — with caveat

> ⚠️ Mate frames verification as **early-stage / static** and validation as **late-stage / dynamic**. This is a Waterfall-era framing and **too clean**:
>
> - **UAT is validation but is dynamic** (running the system).
> - **A walkthrough comparing code to requirements** is verification (against spec); a walkthrough comparing code to *user needs* would be validation — same activity, different lens.
> - **In Agile**, validation happens *continuously* via customer feedback within sprints; you don't wait for late-stage UAT.
>
> The structurally correct distinction is the *target of comparison*:
> - Verification → spec.
> - Validation → user need.
> Static/dynamic and early/late are correlated patterns, not the definition.

## Mapping onto the wiki

V&V threads through several existing concepts:

| Wiki page | V&V relation |
|---|---|
| [[static-testing]] | Most static activities are verification (Mate calls static testing "verification testing") |
| [[dynamic-testing]] | Most dynamic activities are validation; Mate calls dynamic testing "part of product validation" |
| [[v-model]] | The V's right side pairs each test stage with a dev stage; bottom three (Unit/Integration/System) are mostly verification, top (Acceptance) is validation |
| [[functional-testing]] | Validates feature behavior matches spec — sits in both buckets |
| [[user-acceptance-testing]] | Pure validation: does this solve the user's problem? |
| [[testing-types]] | Cross-cuts axes — V&V is orthogonal to the testing-type taxonomy |

## Common V&V activities

### Verification activities

- Requirements review (the spec is reviewed before code).
- Design review.
- [[static-testing|Code review, inspection, walkthrough]].
- Traceability check ([[requirements-traceability-matrix]]).
- Conformance testing — does the build match the spec?

### Validation activities

- UAT (formal user testing of the working product).
- Alpha and beta testing.
- Customer demos / usability testing.
- Prototype evaluation.
- Production telemetry on actual user behavior.

## Independent V&V (IV&V) — senior context

In safety-critical industries (NASA, FDA, defense, nuclear), V&V is conducted by an **organizationally independent team** — not the people who built or specified the product. Reduces conformance-bias.

When you see "IV&V" in a job description, it's signal that the product is regulated.

## Common interview gotcha

Q: "What's the difference between verification and validation?"

Bad answers:

- "Verification is static, validation is dynamic." *(Mate's framing, too clean — UAT is dynamic validation.)*
- "Verification is at the start, validation is at the end." *(Waterfall framing, breaks down in Agile.)*

Good answer:

- "Verification asks 'are we building it to spec' — comparing the product to documented requirements. Validation asks 'are we building the right thing' — comparing the product to user need. They can both happen early or late, statically or dynamically; the difference is what you're comparing against."

## Related

- [[sdlc]] — V&V threads through the lifecycle.
- [[static-testing]] — primarily verification.
- [[dynamic-testing]] — primarily validation, but with verification components.
- [[v-model]] — the named SDLC model that explicitly pairs verification with each dev stage.
- [[user-acceptance-testing]] — the canonical validation activity.
- [[requirements-traceability-matrix]] — verification artifact.

## Open threads

- **Boehm's *Software Engineering Economics*** (1981) — primary source ingest needed to back the famous formulation.
- **IEEE 1012** — formal V&V standard.
- **ISTQB glossary** — alternative authoritative wording.
- **Independent V&V (IV&V)** — its own page when a regulated-industry source is ingested.
- **"Definition of Done" as the verification standard in Agile** — bridge to [[agile]] open thread.
