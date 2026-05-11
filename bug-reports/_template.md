# [BUG-XXX] [Title]

> Copy per defect. Filename: `BUG-XXX-short-title.md`. The 7+3 fields below are the wiki's senior-grade bug report structure ([wiki/concepts/bug-report](../wiki/concepts/bug-report.md)).

| Field | Value |
|---|---|
| **Bug ID** | BUG-XXX |
| **Reporter** | |
| **Date filed** | YYYY-MM-DD |
| **Status** | New / Assigned / Open / In Progress / Fixed / Retest / Closed / Rejected |
| **Severity** | S1 Critical / S2 Major / S3 Moderate / S4 Minor (you set — technical impact) |
| **Priority** | P0 / P1 High / P2 Medium / P3 Low (PM sets — business urgency) |
| **Reproducibility** | 100% / 70% / 5/10 / once |
| **Test case** | TC-XXX (the case that exposed it, if any) |
| **Linked requirement** | REQ-XXX (if the bug is a requirement violation) |

---

## 1. Title / Summary

> Concise: *what* + *where* + *under what conditions*. Avoid fluff that doesn't help reproduce.

[e.g., "Order confirmation email not sent when payment method is Apple Pay (Safari/macOS)"]

## 2. Environment

| Dimension | Value |
|---|---|
| Device type | desktop / mobile / tablet |
| OS + version | |
| Browser + version | |
| Browser engine | Blink / Gecko / WebKit |
| Account / role | |
| App / build version | (specific number, **not** "latest") |
| Network | normal / throttled / offline mid-flow |
| Locale | |

## 3. Precondition

- [What must hold *before* the reproduction steps. e.g., "User is logged in with Apple Pay configured."]

## 4. Steps to reproduce

> *Steps to **reproduce** — not "perform." See `wiki/concepts/bug-report.md`.*

1. [Action]
2. [Action]
3. [Action]

## 5. Expected result

- [Specific, observable. Avoid "the application shouldn't crash."]

## 6. Actual result

- [Pinpoint the issue. *"Nothing happens"* is a bad actual result. Be specific.]

## 7. Visual proof

- [ ] Screenshot — `evidence/BUG-XXX-screenshot.png`
- [ ] Video — `evidence/BUG-XXX-recording.mp4`
- [ ] Logs — `evidence/BUG-XXX-console.log`

## Notes

- [Optional: hypothesis, related bugs, suspected root cause, links to similar issues]

## Lifecycle history

| Date | Status change | Notes |
|---|---|---|
| YYYY-MM-DD | New → Assigned | Assigned to [dev] |
| YYYY-MM-DD | Open → In Progress | |
| YYYY-MM-DD | Fixed → Retest | |
