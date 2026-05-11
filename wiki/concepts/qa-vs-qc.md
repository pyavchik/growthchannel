---
type: concept
tags: [fundamentals, qa, qc, philosophy, role, interview]
sources: 1
updated: 2026-05-09
---

# QA vs QC

**Quality Assurance (QA)** and **Quality Control (QC)** are two distinct disciplines often confused — and routinely conflated by job titles. ([[sources/mate-academy-qa-qc]])

## The crisp distinction

| | **QA** (Quality Assurance) | **QC** (Quality Control) |
|---|---|---|
| **Orientation** | Process | Product |
| **Approach** | **Proactive** — prevent defects | **Reactive** — find and fix defects |
| **Timing** | Before / during development | After development |
| **Activities** | Process design, standards, reviews, training | Testing, defect logging, regression |
| **Question it answers** | "Are we doing things right?" | "Did the result come out right?" |

The senior interview answer in one sentence:

> **QC is reactive and product-focused; QA is proactive and process-focused.**

## What the QC team does (Mate's framing)

> Identifying and fixing defects in the software product. QC is a reactive process that occurs after the software has been developed. ([[sources/mate-academy-qa-qc]])

Concrete activities:

- Executing [[test-case|test cases]].
- Identifying defects, filing [[bug-report|bug reports]].
- [[retesting|Retesting]] fixes.
- Tracking defects through the [[bug-lifecycle|lifecycle]].
- Compliance against the [[test-plan]].

This is the day-to-day work of most testers in industry.

## What the QA team does (Mate's framing)

> Defining the testing strategy, establishing the testing process, and ensuring the software meets the specified quality standards. QA involves continuous monitoring and improvement of the software development process. ([[sources/mate-academy-qa-qc]])

Concrete activities:

- Owning the [[test-strategy]].
- Defining standards, [[entry-and-exit-criteria]], **Definition of Done**.
- Process review and improvement (retrospectives, postmortems).
- Tooling decisions, automation strategy.
- Training, mentorship, hiring.
- Cross-team coordination.

This is the work of senior testers, QA leads, and QA directors.

## Where the [[test-engineer|Tester]] role fits

Mate names "Tester" as a third role, distinct from QC. In practice:

- **Tester** ≈ a person doing **QC work** at a tactical level — running cases, logging defects.
- **QC** is the *discipline* the tester operates within.
- **QA** is the discipline that defines *how* QC happens.

A single person can wear all three hats; the *disciplines* are distinct, not the people.

## ⚠️ Industry title-conflation reality

Senior interview gotcha that Mate doesn't address:

- **Most "QA Engineer" job titles describe QC work.** Job postings titled "QA Engineer" are usually asking for someone to write and run test cases, file bugs, regression-test — pure QC activities.
- **True "QA" work** (process design, strategy, standards) often falls to senior QA managers, QA directors, or is distributed across the team.
- **Senior testers** routinely do both: they execute test cases (QC) *and* improve the process / mentor / shape strategy (QA).

When asked "what's the difference between QA and QC?" in an interview, the senior answer is:

> "Discipline-wise, QA is proactive process work and QC is reactive product testing. In practice, most companies title both roles as 'QA Engineer' even when the work is mostly QC. I do both — execute test cases day-to-day, and own [specific QA work the candidate does] — like the test strategy doc, automation decisions, or the retrospective process."

## PDCA — the philosophy underlying QA

The classic quality cycle (Deming, mid-20th century):

```
   Plan ──► Do ──► Check ──► Act ──► Plan ──► ...
```

- **Plan** — define quality goals and how to achieve them.
- **Do** — execute (build, test).
- **Check** — measure outcomes against goals.
- **Act** — improve based on what was learned.

QA *as a discipline* is essentially institutionalized PDCA on the development process. Mate doesn't name it; senior interviews appreciate the citation.

## QMS — the org-level umbrella

In larger / regulated organizations, QA and QC sit inside a **Quality Management System (QMS)** — a formal documented system covering policies, processes, and responsibilities. ISO 9001 is the canonical QMS standard.

If an interviewer asks "what's a QMS?", the answer is "the org-wide system QA and QC operate within." Common in finance, medical, defense, automotive.

## Connection to V&V

The wiki already has [[validation-and-verification]]. The relationships:

- **QA** is mostly **verification work** — process review, standard compliance, "are we building it the right way?"
- **QC** is mostly **validation work** — testing the working product, "does this match what was specified?"

(QA also does validation when it monitors actual quality outcomes, but the day-to-day work is verification-leaning.)

## Connection to Bug Fix Cost

[[bug-fix-cost]] explains *why* QA matters more than QC long-term:

- QC catches defects late → 10-100× cost of fixing them.
- QA prevents defects → the cheap end of the curve.

A team running pure-QC mode is firefighting. A team that invests in QA shifts the curve to the left.

## Related

- [[test-engineer]] — the role; usually does both QA and QC work.
- [[stlc]] — the process QA designs and QC executes within.
- [[validation-and-verification]] — V&V maps onto QA/QC philosophically.
- [[bug-fix-cost]] — economic argument for QA over pure QC.
- [[test-plan]], [[test-strategy]] — QA artifacts.
- [[test-case]], [[bug-report]] — QC artifacts.

## Open threads

- **PDCA / Deming** as primary source — needs ingestion.
- **QMS / ISO 9001** — formal standard.
- **Lean / Six Sigma / TQM** — quality management methodologies.
- **Job title vs discipline** — could be a topic page on its own about how QA roles are described in industry.
