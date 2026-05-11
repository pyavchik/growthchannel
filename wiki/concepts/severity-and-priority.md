---
type: concept
tags: [fundamentals, bug-report, triage, classification]
sources: 1
updated: 2026-05-09
---

# Severity and Priority

The two **independent** axes for classifying [[bug-report|bug reports]] for triage:

- **Severity** — how bad is the bug? (Technical impact.)
- **Priority** — how urgently must we fix it? (Business urgency.)

> Severity gauges the error's impact on system functionality, typically assigned by **testers**.
> Priority determines how urgently a bug needs fixing, often decided by the **product owner or manager**. ([[sources/mate-academy-priority-severity]])

## Why they're separate

Severity and priority answer different questions and are set by different people. A bug can be high on one axis and low on the other:

| Bug | Severity | Priority | Why |
|---|---|---|---|
| Search hangs at 50,000-char input | **High (S1)** | Low (P3) | Severe when triggered; almost never triggered |
| Typo "Sing In with Famebook" on home page | Low (S4) | **High (P1)** | Trivial bug; highly visible; brand damage |

This independence is the **senior-level point**. If severity and priority were the same thing, no team would track both. Confusing them — or letting one drive the other automatically — is a junior tell.

## Severity (Mate's 4-level scale)

| Level | Name | Description |
|---|---|---|
| **S1** | Critical | Data loss, system hangs, crashes |
| **S2** | Major | Affects multiple modules, *has workarounds* |
| **S3** | Moderate | UI / functional bugs in a *single* module |
| **S4** | Minor | Typos, missing icons, layout issues |

S1 has named sub-types:

- **Blocker** — completely obstructs access to functionality.
- **Showstopper** — prevents a release until resolved.

## Priority (Mate's 3-level scale, with P0 escape hatch)

| Level | Name | Description |
|---|---|---|
| **P1** | High | Highest priority. Sometimes **P0** for immediate action (e.g., users can't register) |
| **P2** | Medium | Slated for the next release |
| **P3** | Low | Addressed as time permits |

## Other common scales (worth knowing)

Mate's scales are common but not universal. Other conventions:

- **Severity** — *Critical / High / Medium / Low* (no S-prefix); 5-level *Blocker / Critical / Major / Minor / Trivial* (Bugzilla); pure 1–5 numeric.
- **Priority** — *Now / Next / Later / Maybe*; named tiers like *Urgent / High / Normal / Low*.

In an interview, name the scale your team uses and explain how you'd map onto another scale if asked.

## Owners — the senior point

| Field | Owner | Why |
|---|---|---|
| Severity | **Tester** | Severity is a *technical* judgment about impact; testers are best-positioned to assess. |
| Priority | **Product owner / manager / triage** | Priority is a *business* call about when to spend engineering time; the PM/triage owner sees the broader roadmap. |

A tester filing a bug at S1 doesn't mean the bug gets fixed first — only that they think the impact is critical. The triage owner then weighs that against everything else in flight to set priority.

## Senior nuance

- **Severity may not be tracked.** Mate notes severity is "not commonly used." This understates a real divergence: some teams (lightweight, startup) only track priority and let severity be implicit; others (regulated, safety-critical) treat severity as primary and priority as derived. Both approaches exist; no single answer is right.
- **Reproducibility weighs in.** A bug that's S1 but reproduces 1/100 times often gets de-prioritized vs an S2 bug that reproduces every time. See [[bug-report]] for the reproducibility-rate field.
- **SLAs per cell.** Mature teams attach response/resolution SLAs to each severity × priority cell — e.g., "S1+P0 = ack within 1h, fix within 24h."
- **Severity inflation is a real failure mode.** Testers tempted to file every bug at S1 to "make it get fixed" undermine the whole signal. Senior testers calibrate.

## Related

- [[bug-report]] — severity and priority are fields on the bug report.
- [[bug-categories]] — a different classification axis (functional / non-functional).
- [[stakeholder]] — priority is set by stakeholders; this is a concrete instance of the role.

## Open threads

- **SLA-per-cell** — the concrete operational layer (response/resolution times per severity × priority combination) — needs a source.
- **Severity calibration** — how teams keep severity meaningful when filers are tempted to inflate — senior-relevant; needs a source.
