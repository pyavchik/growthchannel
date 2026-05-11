---
type: source
tags: [interview, fundamentals, mate-academy, stlc, qa, qc, role]
url: https://mate.academy/en/study/qa/qa-manual/stlc?learnItemsFilter=Theory&section=theory&theoryId=3917
ingested: 2026-05-09
---

# Mate Academy — QA & QC (theory)

Second theory page of the **STLC** lesson. Three definitions: Tester, QC, QA.

## Tester

> Responsible for executing the test cases, identifying defects, and reporting them to the development team. Testers work on specific testing tasks, such as functional testing, integration testing, performance testing, and regression testing. They ensure that the software meets the specified requirements and quality standards.

## QC (Quality Control)

> A **process-oriented approach** to software testing that focuses on identifying and fixing defects in the software product. QC is a **reactive process** that occurs after the software has been developed. The QC team is responsible for executing the test cases, identifying defects, and reporting them to the development team for fixing. The QC team ensures that the software meets the specified quality standards and that the defects are fixed before release.

## QA (Quality Assurance)

> A **proactive approach** to software testing that focuses on **preventing defects** from occurring in the software product. The QA team is responsible for defining the testing strategy, establishing the testing process, and ensuring the software meets the specified quality standards. QA involves **continuous monitoring and improvement** of the software development process.

## Quotes worth keeping

> QC is a reactive process that occurs after the software has been developed.

> QA is a proactive approach that focuses on preventing defects from occurring.

> QA involves continuous monitoring and improvement of the software development process.

## Open questions / gaps to chase

- **The crisp interview answer**: QC is *reactive + product-focused* (find and fix defects); QA is *proactive + process-focused* (prevent defects). Mate gets this right but doesn't condense it into a memorable form.
- ⚠️ **Industry usage conflates QA and QC.** This is the gotcha:
  - Most companies title testers as "QA Engineer" even when they do *QC* work (executing test cases, finding defects).
  - True "QA" work (process improvement, strategy, prevention) is often distributed across multiple roles or done by senior testers/managers.
  - Senior interview answer: name the discipline definition (Mate's), then acknowledge the title conflation.
- **PDCA cycle** (Plan-Do-Check-Act, Deming) underlies QA philosophy. Mate doesn't mention.
- **Quality Management** as the umbrella over both QA and QC — ISTQB / ISO framing. Mate uses "QA" and "QC" without naming the parent.
- **Quality Management System (QMS)** — formal org-level system. Common in ISO 9001-certified orgs and regulated industries.
- **Lean / Six Sigma / TQM** — quality management methodologies that bridge QA and QC. Senior context.
- **The "Tester" role** Mate names overlaps with the wiki's existing [[concepts/test-engineer]]. The two need reconciliation.
- **QA / QC / V&V relationship** — Mate covered V&V in the prior lesson but doesn't link. The bridge:
  - QA = process activities (planning, reviewing, defining standards) — verification-heavy.
  - QC = product activities (testing, defect finding) — validation-heavy.
- **Mate's "Tester ensures the software meets specified requirements"** — that's a verification/QC framing. A senior tester also validates against user need (validation/QA-leaning work).
