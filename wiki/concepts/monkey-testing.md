---
type: concept
tags: [fundamentals, testing-types, preparation, automation, robustness]
sources: 1
updated: 2026-05-09
---

# Monkey Testing

Automated testing where the program **randomly and chaotically exercises** the system under test. ([[sources/mate-academy-preparation-status]])

The mental model: a monkey hammering on a keyboard. No goal, no script, just inputs.

## Two flavors

Mate Academy gives only "random and chaotic," but the standard distinction matters:

### Dumb monkey

Purely random inputs — random clicks anywhere on the screen, random keystrokes, random API calls with random payloads.

- Cheap to write.
- Catches **crash-class** defects — null derefs, unhandled exceptions, infinite loops, memory issues.
- Won't catch logic bugs (it'll never produce a *meaningful* sequence of actions).

### Smart monkey

Random inputs *constrained to valid shapes* — random clicks on actual buttons, random keystrokes within text fields, random but well-formed API requests.

- More expensive to set up (needs a model of valid input).
- Catches more interesting defects: state corruption, race conditions, edge cases the developer didn't think of.
- Bridge to **fuzz testing** and **property-based testing**.

## Modern descendants

Monkey testing is the spiritual ancestor of:

- **Fuzz testing** (AFL, libFuzzer, Jazzer) — security-oriented input mutation.
- **Property-based testing** (QuickCheck, Hypothesis, fast-check) — generates inputs that satisfy a stated property.
- **UI fuzzing** (Android Monkey, Chaos Monkey for distributed systems).

The common thread: *the tester doesn't enumerate inputs; they specify a generator and let the machine search for failures.*

## Why senior QA cares

Monkey/fuzz testing is one of the few approaches that scales sub-linearly with product size — adding more code doesn't proportionally add more monkey-testing effort. It also reliably finds the class of defects that scripted and exploratory testing systematically miss.

## Related

- [[preparation-status-testing]] — parent axis.
- [[edge-case]] — monkey testing is one of the highest-yield ways to find them at scale.
- [[testing-types]] — grandparent umbrella.

## Open threads

- Property-based testing and fuzzing deserve their own pages once a tooling source is ingested.
- "Chaos engineering" (Netflix's Chaos Monkey, Gremlin, etc.) is monkey-testing at the *infrastructure* layer — distinct enough to need its own page later.
