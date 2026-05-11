---
type: source
tags: [interview, fundamentals, mate-academy, bug-report, severity, priority]
url: https://mate.academy/en/study/qa/qa-manual/qa-bug-reports-in-details?learnItemsFilter=Theory&section=theory&theoryId=3884
ingested: 2026-05-09
---

# Mate Academy — Priority & Severity (theory)

Second theory page of the **Bug Reports in details** lesson. Resolves an open thread on [[concepts/bug-report]] — Mate now treats severity and priority as **separate fields with separate owners**, contradicting the lumped "Severity/priority" framing in the introductory bug-report lesson.

## Severity

> Although not commonly used, severity gauges the error's impact on system functionality, typically assigned by testers.

Four levels:

| Level | Name | Description |
|---|---|---|
| **S1** | Critical | Most severe impact: data loss, system hangs, crashes. |
| **S2** | Major | Affects multiple software modules and their performance, but has **workarounds**. |
| **S3** | Moderate | UI or functional bugs within a *single* module. |
| **S4** | Minor | Typos, missing icons, layout problems. |

S1 has named sub-types:

- **Blocker** — completely obstructs functionality access.
- **Showstopper** — prevents a release unless resolved.

## Priority

> Priority determines how urgently a bug needs fixing, often decided by the **product owner or manager**.

Three levels:

| Level | Name | Description |
|---|---|---|
| **P1** | High | Highest priority. Sometimes `P0` for immediate action — e.g., issues preventing user registration or affecting key functionalities. |
| **P2** | Medium | Bugs slated for correction in the next release. |
| **P3** | Low | Low-priority tasks and bugs, addressed as time permits. |

## The relationship — examples Mate gives

Two examples that crisply illustrate severity ≠ priority:

| Bug | Severity | Priority | Why |
|---|---|---|---|
| System hangs when 50,000 characters typed in search | High (S1) | Low (P3) | Rare edge case; few users will trigger it |
| Typo "Sing In with Famebook" on the main page | Low (S4) | High (P1) | Highly visible; brand/perception damage |

> Notice that infrequent system hangs (S1) affecting few users might be lower priority, and such bugs may not always be fixed due to their complex reproducibility.

## Quotes worth keeping

> Severity gauges the error's impact on system functionality, typically assigned by testers.

> Priority determines how urgently a bug needs fixing, often decided by the product owner or manager.

> Infrequent system hangs (S1) affecting few users might be lower priority, and such bugs may not always be fixed due to their complex reproducibility.

## Open questions / gaps to chase

- ⚠️ Mate says severity is "**not commonly used**." This is contestable — many teams use both (especially in safety-critical software, healthcare, finance). Some teams downplay severity in favor of priority; others treat severity as the primary signal. The claim is closer to "not always tracked separately in lightweight setups" than "not used in industry." Flag.
- The S1/S2/S3/S4 4-level scale is one of several conventions. Other common scales:
  - **Critical / High / Medium / Low** (no S-prefix).
  - **Blocker / Critical / Major / Minor / Trivial** (5-level Bugzilla scale).
  - **1–5 numeric** without names.
  - Worth noting on the concept page.
- The P1/P2/P3 (sometimes P0–P3) scale is similarly conventional. Some teams use **Now / Next / Later / Maybe**; some use named tiers. Worth noting.
- **SLA per severity/priority combination** — Mate doesn't address. Real teams attach response/resolution SLAs to each level. Senior-relevant.
- The matrix example image is referenced but not described — visual; user could view the page if they want the specific matrix.
