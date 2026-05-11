---
type: concept
tags: [fundamentals, testing-types, code-execution]
sources: 2
updated: 2026-05-09
---

# Static Testing

Testing performed **without executing the code**. Examines source code and project documentation to catch and prevent defects early in the [[software-testing|testing]] lifecycle. ([[sources/mate-academy-code-execution-and-system-understanding]])

Also called:

- **Non-execution technique**
- **Verification testing** — checking that the work product meets its specification (does the code match what we said we'd build?)

## Activities

- **Code review** — inspection of source code by humans (peer review, design review).
- **Code refactoring** — restructuring existing code without changing behavior; the act of refactoring exposes defects, dead code, and poor structure.
- **Documentation testing** — reading specs, designs, requirements for logical inaccuracies, contradictions, ambiguities.

## Why static testing matters

> The advantage of static testing is the lower bug cost since a bug in a working product is more expensive. ([[sources/mate-academy-code-execution-and-system-understanding]])

This is the **shift-left** principle. The numbers behind it are on [[bug-fix-cost]]: roughly an order-of-magnitude cost increase per SDLC stage (Boehm). A defect found in code review is fixed in minutes; the same defect found in production may take days, an outage, and a postmortem.

Static testing is also the part of testing most aligned with **defect prevention** rather than defect detection — relevant to a known open thread on [[software-testing-goals]] where Mate Academy's six-goal list omits "prevention."

## Related

- [[dynamic-testing]] — the complement; execution-based.
- [[testing-types]] — parent axis (code execution status).
- [[software-testing-goals]] — defect prevention partially resolved by static testing.

## Open threads

- Verification vs validation now sourced — see [[validation-and-verification]]. Static = mostly verification, but the static/dynamic split is *correlated with* V&V, not identical to it.
- Modern static testing also includes **linters**, **static analyzers** (SonarQube, ESLint, mypy), **SAST** (security static analysis). Mate Academy doesn't mention these — expand when a tooling source arrives.
