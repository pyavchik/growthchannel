---
type: concept
tags: [fundamentals, requirements, planning, documentation]
sources: 1
updated: 2026-05-09
---

# Requirements

A **specified functional or physical need** that software must fulfill. ([[sources/mate-academy-requirements]])

> The main criterion for the quality of a requirement is whether the software meets these requirements. ([[sources/mate-academy-requirements]])

The wiki has touched requirements obliquely — through [[software-quality]] (explicit/implicit), [[requirements-traceability-matrix]] (mapping requirements to tests), [[stlc]] (Requirements Analysis is stage 1). This page is the umbrella.

## Types

| Type | Where they live | Page |
|---|---|---|
| **Explicit** | Written documents (specs, ACs, wireframes, marketing materials) | [[software-quality\|software-quality § explicit/implicit]] |
| **Implicit** | User expectations not stated anywhere | [[software-quality\|software-quality § explicit/implicit]] |

## Levels

| Level | Question | Owner |
|---|---|---|
| **Business** | *What* and *why*, not *how* | Business Analyst, PO/PM |
| **User** | How users interact (use cases + user stories) | PO/PM, designers |
| **Product** | What features get built (PRD, SRS, FS) | PO/PM, project team |

## Formats

- **[[use-case]]** — UML actor + system interactions; complex flows.
- **[[user-story]]** — *"As [who], I want [what] so that [why]"* with [[acceptance-criteria]].
- **PRD / SRS** (Product / Software Requirements Specification) — *what* the product does.
- **FS** (Functional Specification) — *how* it's built; technical.

## Roles

- **Business Analyst** — market research, business solutions, business cases.
- **Product Owner / Product Manager** — owns product success from a business perspective.
- **Project Team** — analysis and implementation.

(All are [[stakeholder|stakeholders]] in the broader sense; these are the *requirements-side* stakeholders specifically.)

## Functional vs Non-functional

| | Functional | Non-functional |
|---|---|---|
| Question | *What does it do?* | *How well does it do it?* |
| Format (Mate) | *"The system **must do** X"* | *"The system **shall be** Y"* |
| Examples | "Send confirmation email on order placed" | Performance, security, usability, compatibility |

⚠️ **Mate caveat**: "Implicit requirements" and "non-functional requirements" are **not the same thing**. A requirement can be:

- Explicit + functional ("send confirmation email" — written down, testable feature)
- Explicit + non-functional ("p95 < 200ms" — written down, performance attribute)
- Implicit + functional ("user expects to see their own profile after login" — not written, but a feature)
- Implicit + non-functional ("user expects passwords stored securely" — not written, security attribute)

The wiki had been treating implicit ≈ non-functional loosely; Mate corrects this on [[sources/mate-academy-requirements]].

## Quality criteria

The five "requirements to the requirements" — see [[requirements-quality-criteria]]:

1. **Atomic** — one statement per requirement.
2. **Consistent** — no contradictions.
3. **Unambiguous** — single interpretation.
4. **Complete** — covers all conditions.
5. **Testable** — verifiable.

A requirement that fails any of these is a defect *in the spec* — file it as such before writing tests.

## Where requirements fit in the lifecycle

```
SDLC stage              STLC stage              Wiki concept
──────────              ──────────              ────────────
Requirements   ◄──►     Requirement Analysis ──► requirements (this page)
                                              ──► requirements-quality-criteria
                                              ──► requirements-traceability-matrix
```

The senior tester's first job in a project is **reviewing requirements for quality** — finding ambiguity, gaps, contradictions, untestable phrases — *before* writing any test cases. This is where the cheapest defects are caught (see [[bug-fix-cost]]).

## Related

- [[software-quality]] — explicit/implicit framing.
- [[requirements-traceability-matrix]] — how requirements connect to tests.
- [[stlc]] — Requirements Analysis is stage 1.
- [[user-story]], [[use-case]], [[acceptance-criteria]] — user-level requirement formats.
- [[requirements-quality-criteria]] — the five-point quality check.
- [[stakeholder]] — who provides and signs off requirements.
- [[bug-fix-cost]] — early requirement defects are the cheapest to fix.

## Open threads

- **PRD vs SRS vs FS** — Mate names but doesn't deeply differentiate. Future page.
- **BABOK / IIBA** — Business Analysis Body of Knowledge. Primary source for requirements practices.
- **IEEE 830 / ISO/IEC/IEEE 29148** — formal requirements engineering standards.
- **Requirement elicitation techniques** (interviews, workshops, observation, prototyping) — not yet covered.
