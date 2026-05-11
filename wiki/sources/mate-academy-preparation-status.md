---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, preparation]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3878
ingested: 2026-05-09
---

# Mate Academy — Level of Preparation (theory)

Fifth theory page of the **Testing Types** lesson. Axis 6 of [[testing-types]]. Four types based on how much preparation/documentation precedes testing.

## The four types (Mate's framing)

### Exploratory

> A type of testing aimed at exploring the product more while testing. Consists of three stages, **performed one after another**: planning, performing, research.

Example given:

> You already know the product and have plenty of test cases. New features are added over time, which you also describe with tests. But to improve your test cases, you performed testing without them. You've planned which scenarios you would test, executed them, and got some results.

### Ad-Hoc

> Product testing without test cases that **differs from exploratory in that the planning, performing, and research stages co-occur**. You don't know the product and have no clue how to test it. You're getting familiar with the product and testing it simultaneously.

### Test case testing

> Speaks for itself — you have testing documentation and use it while testing.

### Monkey

> An automated test where the program randomly and chaotically exploits the program.

## Quotes worth keeping

> Exploratory consists of three stages, performed one after another: planning, performing, research.

> Ad-Hoc differs from exploratory in that the planning, performing, and research stages co-occur.

## Open questions / gaps to chase

> ⚠️ **Major contradiction with industry standard.** Mate Academy's definitions of exploratory and ad-hoc are essentially **inverted** from the canonical Cem Kaner / James Bach definitions:
>
> - **Industry standard exploratory testing** = *simultaneous* learning, test design, and test execution. The whole point is concurrency. Kaner's definition: "simultaneous learning, test design, and test execution."
> - **Industry standard ad-hoc testing** = unstructured, undocumented, opportunistic — typically when you already know the product but want to poke at it freely.
>
> Mate Academy reverses these: their "exploratory" is sequential (planning then performing then research), and their "ad-hoc" is the simultaneous one. **In an interview, give the industry-standard definitions, not Mate's.** This is a meaningful trap.

- "Monkey testing" — Mate's definition is impoverished. Real monkey/fuzz testing has structure:
  - **Dumb monkey** — purely random inputs (clicks, keystrokes).
  - **Smart monkey** — random but constrained to valid input shapes; a bridge to property-based testing and fuzzing.
  - Used heavily for stress testing, robustness, and security (modern fuzzing tools like AFL, libFuzzer, Jazzer).
- The term "test case testing" is non-standard. The industry term is **scripted testing** — testing executed against pre-written test cases. The wiki should use "scripted testing" as the canonical name with "test case testing" as a synonym.
