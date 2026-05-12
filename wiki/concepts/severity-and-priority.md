---
type: concept
tags: [fundamentals, bug-report, triage, classification]
sources: 1
updated: 2026-05-12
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

## Scope as a severity multiplier — when it's legitimate

The canonical severity scale is defined per-instance: severity describes the technical impact of *one occurrence* of the bug. But many real defects don't occur once — they occur across a whole template, section, or class of pages, all from a single root cause.

When the per-instance impact is small but the *scope is wide*, severity becomes ambiguous. The senior calibration is to allow a **one-level multiplier** above the per-instance classification, with explicit guardrails so it doesn't become a backdoor for inflation:

- **The rule.** A defect affecting an entire template, section, or class of pages may be nudged up one severity level above its per-instance classification. The reasoning must be recorded in the bug description so the audit trail is explicit.
- **Worked examples.**
  - A single page missing a `<link rel="canonical">` tag is **S4** (cosmetic, no functional impact). Ten articles missing canonical *because of a shared template* is **S3** — the scope makes it worth tracking and fixing in a normal release cycle, not deferring as hygiene work.
  - A single page with a CORS-blocked tracking pixel might be **S3**. The same error on 35 content pages with measurable telemetry loss is **S2** — because the multiplier crosses a threshold of *systemic customer impact*.

### Guardrails

- **Only one level of nudge.** *S4 → S3* or *S3 → S2* is reasonable. *S4 → S2* means the bug is mis-classified, not multiplied — go back and re-read the matrix.
- **Apply only when scope is confirmed.** A template-level fix, evidence of multi-page recurrence, or a single source of truth that *demonstrably* renders on many pages. Don't apply to single-page bugs that *could* affect more pages in theory.
- **The multiplier is a severity adjustment, not a priority adjustment.** Priority remains the PM / owner call about urgency.
- **Single-source breakage rendered widely is different from distributed breakage.** A typo in one template that renders on every page is *one cosmetic bug rendered N times* (severity unchanged). Ten independent template files all missing the same element is *N defects of the same class* (severity multiplier applies). The distinction is whether the fix is one place or N places.

### Why this rule exists

Severity inflation is a real failure mode (see "Senior nuance" above). A blanket "scope = nudge up" rule would let every bug filer inflate by re-framing scope. The guardrails above keep the rule meaningful: scope multiplies severity only when the bug is *genuinely systemic*, not when the rendering is repetitive.

## Related

- [[bug-report]] — severity and priority are fields on the bug report.
- [[bug-categories]] — a different classification axis (functional / non-functional).
- [[stakeholder]] — priority is set by stakeholders; this is a concrete instance of the role.

## Open threads

- **SLA-per-cell** — the concrete operational layer (response/resolution times per severity × priority combination) — needs a source.
- ~~**Severity calibration** — how teams keep severity meaningful when filers are tempted to inflate — senior-relevant; needs a source.~~ *Partially addressed by the "Scope as a severity multiplier" section above. Still open: how to detect inflation across a team systematically (calibration audits, severity distribution dashboards).*
