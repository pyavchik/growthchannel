---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, scenarios]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3875
ingested: 2026-05-09
---

# Mate Academy — Scenarios (theory)

Third theory page of the **Testing Types** lesson. Covers the *Scenarios* axis: positive vs negative testing.

## Definitions

### Positive testing

> Testing how the system will proceed in cases when the user behaves as we expect: fills in required fields with valid data and doesn't try to overcome system restrictions.

Two operational claims about positive tests:

- "**Always executed first.**"
- "**Obtain the highest priority.**"

### Negative testing

> Testing how the system will proceed when the user behaves in a way we don't expect. Checks whether users can **intentionally or accidentally overcome system restrictions**.

Mate Academy's examples — all framed around bypass attempts:

- Withdraw more money from the account than it has.
- Send information to a server that will damage it or other users.
- Change the application settings so the user cannot use the app.

## Quantitative claim

> As with implicit requirements, there are always more negative scenarios than positive ones. Negative scenarios find more bugs as well.

This connects to two earlier wiki concepts: [[concepts/software-quality]] (negative cases violate implicit requirements) and [[concepts/edge-case]] (most edge cases are negative).

## Worked examples

| Scenario | Outcome on `pass` |
|---|---|
| `Students of the Frontend Course cannot access Java topics.` | If JS students can't access Java, test passes. |
| `User without a subscription cannot buy more than 3 games per day.` | If they *can* buy more, test fails. |

Both examples test that **restrictions hold** — i.e., the system correctly says "no."

## Quotes worth keeping

> Positive test cases are always executed first and obtain the highest priority.

> There are always more negative scenarios than positive ones. Negative scenarios find more bugs as well.

## Open questions / gaps to chase

- Mate Academy's framing of "negative testing" leans heavily on *bypass / abuse / restriction enforcement*. The classic broader meaning **also** includes:
  - Invalid input handling (wrong type, out-of-range, malformed).
  - Error path coverage (network failure, timeout, partial state).
  - Boundary violations.
  - Mate's framing isn't wrong, but it's narrower than usual. Note when a fuller source arrives.
- The claim that "positive tests always have highest priority" is contested. Risk-based testing schools argue priority should follow *risk*, which often means negative paths (security, money) should be tested *first*. Worth flagging.
- The Mate examples (Frontend/Java access, subscription tier limits) are arguably testing **authorization rules**, which is closer to **functional testing of restrictions** than to "negative testing" in the input-validation sense. The framing conflates two related but distinct ideas.
