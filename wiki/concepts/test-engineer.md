---
type: concept
tags: [role, fundamentals, career]
sources: 2
updated: 2026-05-09
---

# Test Engineer

A person who performs [[software-testing]]. The same role appears under several titles: **QA Engineer**, **Test Engineer**, **SDET** (software developer specializing in testing). ([[sources/mate-academy-test-engineer-responsibility]])

> Although it is impossible to find all bugs, testing helps to find the most crucial ones.

## Core responsibilities

The Mate Academy framing lists four:

### 1. Review and analyze requirements

Check whether requirements actually capture what stakeholders want. Surface gaps, ambiguities, contradictions *before* they reach implementation. This is where the cheapest defects are caught — in the spec, not the code.

### 2. Help developers understand edge cases

Surface [[edge-case|edge cases]] — situations that are hard to reproduce but produce bugs. The tester's job is partly to *enumerate* the inputs and conditions developers wouldn't think to handle.

### 3. Help developers release "without bugs"

With the explicit caveat: *it's impossible to find all bugs.* Testing finds the most crucial ones. The goal is risk reduction, not zero-defect guarantee.

### 4. Help management make release decisions

Provide [[stakeholder|stakeholders]] with the information they need to answer: *Are we ready to release?* Bug counts, severity distribution, coverage of critical paths.

## Framing: collaborator, not gatekeeper

All four responsibilities are framed as **helping** — devs, management, the team. Testing as a collaborative advisory function, not as a gate that says yes/no. Senior testers in particular operate this way: their authority is in the quality of their information, not in a veto.

## Title disambiguation

Industry uses these titles inconsistently:

- **QA Engineer** — *should* mean process-focused (per [[qa-vs-qc|QA discipline]]) but in practice describes the same work as Test Engineer.
- **Test Engineer** — narrower: test design and execution. Closest to Mate's "Tester" role.
- **SDET** — engineering-heavy: builds automation frameworks, infra, tooling.
- **QC Engineer** — rare title; explicitly describes [[qa-vs-qc|QC discipline]] (testing the product).

The wiki's [[qa-vs-qc]] page makes the discipline distinction crisp. **Job titles vs disciplines** is a senior interview gotcha — most "QA Engineer" titles describe QC work in practice.

## Tester / QC / QA — the three layers

Mate's *QA & QC* lesson page names three things: Tester (the person), QC (the discipline of finding defects), QA (the discipline of preventing them).

A senior tester operates across all three:

- As a **Tester**, runs cases, files bugs, retests fixes.
- Doing **QC** work, ensures the build meets spec before release.
- Doing **QA** work, contributes to test plans, retros, automation strategy, training.

See [[qa-vs-qc]] for the full discipline-vs-job-title nuance.

## Related

- [[software-testing]] — the activity.
- [[software-testing-goals]] — what the role is in service of.
- [[qa-vs-qc]] — the disciplines the role operates within.
- [[bug-report]] — the role's primary written output.
- [[edge-case]] — a key tool of the trade.
- [[stakeholder]] — who the role reports findings to.

## Open threads

- The Mate Academy responsibility list reads as junior scope. Senior responsibilities (test strategy, automation framework ownership, release-gate ownership, mentoring, hiring) are missing — note when ingesting senior-track sources.
- "Find bugs" framing vs context-driven testing's "learn about the product" framing — the contradiction is worth a topic page once both schools are represented in sources.
