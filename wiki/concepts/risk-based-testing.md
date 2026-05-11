---
type: concept
tags: [fundamentals, test-design, risk, prioritization, strategy]
sources: 1
updated: 2026-05-09
---

# Risk-Based Testing

A test strategy where **test effort is allocated proportional to risk** — high-risk areas get more, deeper, earlier testing; low-risk areas get less or none. ([[sources/mate-academy-risk-rtm-permission]])

> Risk testing focuses on identifying and testing the most critical and high-risk areas of an application or system.

(Mate calls it "Risk Testing"; the industry-standard term is **risk-based testing**.)

## The formal model

Risk in QA is typically computed as:

```
Risk = Probability × Impact
```

(Some teams use **Likelihood × Severity**; same idea.)

- **Probability** — how likely is a defect in this area? Driven by complexity, change rate, team experience, third-party dependencies.
- **Impact** — if a defect *did* hit, how bad? Driven by user count affected, data sensitivity, regulatory exposure, revenue impact.

A risk matrix (typically 5×5) plots these against each other, producing risk scores. Testing budget is then assigned by score.

(Mate doesn't give the formal model. This is a senior add.)

## Steps (Mate's framing)

1. Identify high-risk areas of the system.
2. Define test scenarios/cases that target those areas.
3. Prioritize tests based on impact and likelihood.
4. Execute tests to validate behavior under risk scenarios.

## Connection to [[severity-and-priority]]

Risk-based testing is *the reason* test case priority should sometimes flip from "positive scenarios first" to "negative scenarios first":

- Default (Mate's heuristic): positive scenarios get Critical priority because they cover the happy path most users hit.
- **Risk-based override**: in contexts where the *cost of a negative-path failure* dominates (security, payments, healthcare, life-safety), negative-path bypass tests get Critical priority *first*.

This was the open thread on [[positive-testing]] that the wiki has been carrying. Risk-based testing is the formal name of the override.

## Heuristic sources of risk

Areas worth scoring high by default:

- **New or recently-changed code** — defect probability concentrates here.
- **Code with high cyclomatic complexity** — more branches = more places to be wrong.
- **Code touched by inexperienced contributors** — Mate-Academy-onboarding-style risk.
- **Integration points** — between services, with third parties, with the database.
- **Money / data / auth** — high impact when wrong.
- **Code with no tests** — by definition, untested risk.
- **Code with a recent bug history** — defect-prone areas tend to stay defect-prone (clustering).

## Risk reduction over time

A senior point Mate misses: **track whether testing actually reduces residual risk**. If you test the high-risk areas and bugs keep coming, the testing isn't reducing risk — it's just busywork. Re-evaluate the risk model.

## Related

- [[test-design]] — risk-based testing is a strategy for test design, not a technique like equivalence/boundary/etc.
- [[severity-and-priority]] — risk drives priority assignment.
- [[positive-testing]] — risk-based override of the positive-first heuristic.
- [[security-testing]] — the highest-risk area in most products.
- [[bug-categories]] — bug-history-by-category feeds the risk model.
- [[execution-and-pass-rates]] — pass rate on high-risk areas is the metric that matters most.

## Open threads

- **Risk matrix as a formal artifact** — 5×5 grid, scoring conventions; not yet sourced.
- **ISTQB risk-based testing strategy** — formal approach with phases (analysis, identification, assessment, mitigation); not yet sourced.
- **Risk burndown** as a release metric — senior-relevant; needs a source.
