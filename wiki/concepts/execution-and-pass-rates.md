---
type: concept
tags: [fundamentals, test-case, metrics, reporting]
sources: 1
updated: 2026-05-09
---

# Execution Rate & Pass Rate

Two **headline metrics** for a test cycle: how much of the planned testing actually ran, and how much of what ran passed. ([[sources/mate-academy-execution-pass-rates]])

## Execution rate

```
Execution rate = (Executed / Planned) * 100
```

What it measures: **execution discipline.** Did the team actually run what they said they would?

Mate's target: **~90%+**, with the critical caveat:

> Unexecuted test percentages must not include critical checks.

A 95% execution rate where the missing 5% is all P3 cosmetics is fine. A 95% execution rate where the missing 5% is the auth suite is not — the metric is meaningless if it's not calibrated against [[severity-and-priority|priority]].

## Pass rate

Two valid formulas — they measure different things:

```
Pass rate = (Passed / Executed) * 100   ← quality of what was tested
Pass rate = (Passed / Planned)  * 100   ← quality + execution discipline
```

### Why the two formulas matter

A team plans 100 cases, executes 50, all pass:

| Formula | Result | What it says |
|---|---|---|
| Passed / Executed | 100% | "Everything we tested works." |
| Passed / Planned | 50% | "Only half the planned testing demonstrably works." |

Both are true; they describe different things. Mate gives both formulas without picking a preferred one. Senior signal: **say which one you mean** when you report. "85% pass rate of executed cases" is more honest than "85% pass rate."

Mate's target for both is **~90%**, with the same critical caveat:

> Not-passed test cases must not include critical checks.

## ⚠️ The "90% target" is heuristic, not universal

Real targets vary by context:

- **Regulated / safety-critical** (medical devices, avionics, payments) — 100% on critical-path suites is non-negotiable.
- **Mature consumer apps** — 90–95% is typical; below that, ship is delayed.
- **Early-stage / experimental** — 70% can be acceptable if the unfinished 30% isn't blocking.

Don't quote "90%" as a universal rule in interviews — say "in most contexts, 90% is the heuristic."

## Trend > single number

A snapshot pass rate is one data point. The **trend across cycles** is what tells you about engineering health:

- **Rising trend** — test gaps being closed; the area is stabilizing.
- **Stable** — the team is at steady state.
- **Declining** — either the product is regressing, or the test suite is rotting (false failures, environment issues, flaky tests).

A stable 85% is a better signal than a 90% that's been falling for three releases. Mate doesn't make this point; it's a senior add.

## Adjacent metrics Mate doesn't introduce

These often get conflated with pass rate but measure different things:

| Metric | What it measures |
|---|---|
| **Defect detection rate** | Bugs found by testing / total bugs (test + escape). High = QA catches them; low = users do. |
| **Code / test coverage** | % of code lines or branches exercised by automated tests. Different question entirely. |
| **Reopen rate** | % of fixed bugs that get reopened. Signal about fix quality. See [[bug-lifecycle]]. |
| **Mean time to detect** | How long from defect introduction to discovery. |
| **Mean time to resolve** | How long from discovery to fix verified. |

Senior testers track several of these together; pass rate alone misleads.

## Tooling

Test management products compute execution rate and pass rate automatically: [[entities/testrail]], [[entities/zephyr]], [[entities/qase]], [[entities/testlink]]. CI dashboards and bug trackers ([[entities/jira]], [[entities/azure-devops]]) often show derived metrics too.

## Related

- [[test-case]] — the unit being counted.
- [[test-suite]] — the grouping pass rates are reported against.
- [[severity-and-priority]] — pass rate is meaningful only when calibrated against priority.
- [[bug-lifecycle]] — reopen rate (a related metric) lives here.

## Open threads

- Defect detection rate, coverage, MTTD/MTTR — each warrants its own page once a metrics-focused source is ingested.
- **Flake rate** — % of tests that fail intermittently — a real maintenance signal absent from Mate's framing.
