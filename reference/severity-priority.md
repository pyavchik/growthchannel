# Cheat sheet: Severity vs Priority

> Two **independent** axes for triaging defects. Confusing them is a junior tell. Full treatment: [`../wiki/concepts/severity-and-priority.md`](../wiki/concepts/severity-and-priority.md).

## The crisp distinction (one sentence)

> **Severity = technical impact (tester sets it). Priority = business urgency (PM sets it).**

| | Severity | Priority |
|---|---|---|
| Question | How bad is the bug? | How urgent is fixing it? |
| Owner | **Tester** | **Product / triage** |
| Mate's scale | S1 / S2 / S3 / S4 | P1 / P2 / P3 (with P0 escape) |
| Other scales | Critical/High/Med/Low; Bugzilla 5-level | Now/Next/Later; Urgent/High/Normal/Low |

## Severity (4 levels — Mate / ISTQB)

| Level | Name | Description | Sub-types |
|---|---|---|---|
| **S1** | Critical | Data loss, system hangs, crashes | **Blocker** (obstructs functionality), **Showstopper** (prevents release) |
| **S2** | Major | Affects multiple modules; **has workarounds** | |
| **S3** | Moderate | UI / functional bugs in one module | |
| **S4** | Minor | Typos, missing icons, layout issues | |

## Priority (3 levels + P0)

| Level | Name | Meaning |
|---|---|---|
| **P0** | Immediate | Can't register / can't pay / broken on demo day |
| **P1** | High | Top of the queue this release |
| **P2** | Medium | Slated for the next release |
| **P3** | Low | Addressed as time permits |

## The matrix — they're independent

| | Low priority | High priority |
|---|---|---|
| **High severity** | Rare edge case (e.g., 50,000-char input crashes) | Production outage, data loss |
| **Low severity** | Cosmetic typo on rarely-visited page | Visible typo on home page or demo screen |

## The senior framing

Two independent axes means a bug can be:

- **High severity, low priority** — bad when it happens, but rare → not urgent.
- **Low severity, high priority** — minor, but visible → fix today.

Confusing the axes (treating them as the same metric) corrupts both signals.

## Calibration warning

**Severity inflation is real.** Testers tempted to file every bug at S1 to "make it get fixed" undermine the signal. Senior testers calibrate against actual technical impact, even when frustrated.

## SLA per cell (mature teams)

Operational mature teams attach response/resolution SLAs to each severity × priority cell:

| Cell | Ack SLA | Fix SLA |
|---|---|---|
| S1 + P0 | 1h | 24h |
| S1 + P1 | 4h | 1 week |
| S2 + P1 | 1 day | 1 sprint |
| S3 + P3 | 1 sprint | when convenient |
| ... | ... | ... |

Define your SLAs in `01-test-plan.md` if your team operates this way.

## Two priorities — same word, different meanings

The wiki's `concepts/test-case.md` notes a separate ambiguity:

- **Bug priority** (this page) — how urgently the bug must be fixed.
- **Test case priority** — which test cases run first in suite execution.

Same word, different artifacts, different decisions. In a sentence, name which.
