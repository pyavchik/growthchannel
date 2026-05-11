---
type: concept
tags: [fundamentals, stlc, gates, planning, agile]
sources: 2
updated: 2026-05-09
---

# Entry and Exit Criteria

The **formal gates** that define when a testing stage can *start* (entry) and when it can be considered *done* (exit). ([[sources/mate-academy-stlc]])

> Entry criteria ensure the testing team has a stable environment and the necessary resources to conduct the testing activities.

> Exit criteria ensure that the testing team has thoroughly tested the software and it is ready for production release.

Without explicit criteria, "ready" and "done" are subjective — and subjective gates produce arguments. Senior testers write criteria into the [[test-plan]] up front.

## Entry criteria — common items

Mate's list:

- Software build is available for testing.
- Test environment set up and ready.
- Necessary test data available.
- Testing tools installed and configured.
- Test plan and test cases reviewed and approved.
- Development team has completed unit testing.

Add (general practice):

- Smoke test on the build passed.
- Definition of Ready met for the items in scope.
- Stakeholders have signed off the test plan.

## Exit criteria — common items

Mate's list:

- High-priority defects resolved.
- Test cases executed and pass successfully.
- Software meets user requirements and is fit for purpose.
- Performance meets requirements.
- Compatible with intended OSes / browsers / platforms.
- Documentation and reports complete.

Add (general practice):

- Test [[execution-and-pass-rates|execution and pass rates]] above the agreed threshold (e.g., 100% executed, ≥95% passed, with no critical-priority unfinished items).
- Defect leakage / escape rate below threshold.
- All test cases mapped to requirements via the [[requirements-traceability-matrix|RTM]].
- Risk register reviewed and accepted.

## Suspension criteria — the third gate

Mate's *Test Plan* lesson introduces a **third type of criterion** beyond entry and exit. ([[sources/mate-academy-test-plan-detailed]])

> Suspension specifies the critical suspension criteria for a test. **If the suspension criteria are met during testing, the active test cycle will be suspended until the criteria are resolved.**

In other words: when do we *stop* the test cycle mid-flight? Common suspension triggers:

- A **showstopper / blocker bug** is discovered that prevents most testing from running.
- The **test environment becomes unstable** (server down, DB corrupted).
- A **critical dependency fails** (third-party API unavailable, build broken).
- **Resource availability collapses** (key tester unavailable, environment access revoked).

Suspension criteria are typically paired with **resumption criteria**: what must be true to *restart* the cycle.

The full triplet from ISTQB's perspective:

| Gate | Question |
|---|---|
| **Entry** | When can we start? |
| **Suspension** | When must we pause mid-cycle? |
| **Exit** | When can we declare done? |

(Plus the implicit **resumption criteria** to come back from suspension.)

Without suspension criteria, teams either soldier through a broken cycle (wasting effort) or stop ad-hoc (no shared understanding of when to resume).

## The senior framing

Entry / exit criteria are the **operational version** of [[test-plan|test plan]] commitments. Three properties make them senior-grade:

- **Specific and measurable.** "Testing is done when most tests pass" is theater. "100% of P1 cases executed, 95% pass, 0 P0 defects open" is a gate.
- **Negotiated, not declared.** Both QA and product/dev sign off on the criteria.
- **Explicit.** Documented in the test plan, posted publicly, referenced at every status meeting.

## In Scrum: Definition of Ready / Definition of Done

Agile's [[scrum|Scrum]] community has its own version:

- **Definition of Ready (DoR)** ≈ Entry criteria for an item to enter a sprint.
- **Definition of Done (DoD)** ≈ Exit criteria for an item to be marked complete.

The 2020 Scrum Guide elevated DoD to a **commitment** of the Increment artifact — alongside the Product Goal and Sprint Goal. DoD is where QA negotiates quality gates in Agile teams.

## When criteria fail

A gate that's never triggered is decorative. Common failure modes:

- **Criteria not measured.** "Pass rate ≥ 95%" but nobody computes it.
- **Criteria waived under pressure.** "We'll fix the bug after release." Senior QA pushes back; this is *the* moment QA earns its seat.
- **Criteria too vague.** "Quality is acceptable." Vagueness is a non-criterion.
- **Criteria don't change.** The same DoD across three years of product evolution stops mapping to current quality bars.

## Related

- [[stlc]] — entry/exit criteria gate STLC stages.
- [[test-plan]] — where criteria are documented.
- [[scrum]] — Scrum's DoR / DoD are entry/exit criteria for sprint items.
- [[execution-and-pass-rates]] — common metric in exit criteria.
- [[requirements-traceability-matrix]] — completeness gate often appears in exit criteria.
- [[severity-and-priority]] — criteria typically reference severity/priority thresholds (e.g., "no P0/P1 open").
- [[smoke-testing]] — passing a smoke test is a typical entry criterion.

## Open threads

- **Definition of Done / Ready** as their own concept pages — heavily Agile, deserve dedicated coverage. Forecast on [[agile]].
- **Quality gates** as a CI/CD construct (failing builds block merge) — modern automated version of exit criteria.
- **Release readiness review** — formal stakeholder gate. Common in regulated industries.
