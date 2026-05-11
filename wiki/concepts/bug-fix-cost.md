---
type: concept
tags: [fundamentals, sdlc, bug-fix-cost, shift-left, economics]
sources: 1
updated: 2026-05-09
---

# Bug Fix Cost

The principle that **defects cost exponentially more to fix the later they're found** — and the numbers behind that principle. ([[sources/mate-academy-bug-fix-cost]])

> It is more cost-effective to identify and fix bugs early in the software development process, before they become more complex and expensive to resolve. ([[sources/mate-academy-bug-fix-cost]])

## Boehm's curve (the numbers Mate omits)

Barry Boehm (*Software Engineering Economics*, 1981) published the canonical data — roughly an order-of-magnitude cost increase per SDLC stage:

| Stage bug found | Relative cost |
|---|---|
| Requirements | 1× |
| Design | ~5× |
| Coding | ~10× |
| Testing | ~20× |
| **Production / post-release** | **100–1000×** |

A bug caught in requirements review for $100 of effort costs $10,000–$100,000 if it ships. The exact numbers vary by source (Capers Jones gives different multipliers; IBM Systems Sciences Institute reports defect-in-design costs ~6.5× more in production), but **the shape is consistent across studies**: exponential.

(General-knowledge framing; primary Boehm source not yet ingested.)

## Why exponential?

Mate doesn't explain the *mechanism*. It's not magic — five compounding causes:

1. **More stakeholders per stage.** A requirements bug touches one PM. A coding bug touches devs + reviewers. A testing bug touches devs + testers. A production bug touches everyone + customers + maybe legal.
2. **Rework cascades.** Fixing a requirements defect post-coding means re-doing design, re-coding, re-testing. The artifact graph downstream of the bug all needs touching.
3. **Production overhead.** Incident response. Customer comms. Support tickets. Hotfix release. Possibly rollbacks.
4. **Brand damage.** A bug visible to users costs trust. Trust is expensive to rebuild.
5. **Regulatory exposure.** In regulated industries (finance, medical, security), production bugs trigger audit, disclosure, and remediation requirements.

## The practical response: Shift-Left

The "shift-left" movement is the industry's name for the practice of pushing testing earlier:

- **Static testing** (code review, walkthroughs, requirements review) — verification at near-zero downstream cost.
- **TDD / BDD** — tests written before code.
- **Per-commit CI** — defects caught in seconds, not days.
- **Feature flags** — defects caught in beta cohorts, not blast-radius releases.
- **Production observability** — metrics catch defects in minutes, not days.

Mate uses the principle (testing early is cheaper) but doesn't name the movement. **Shift-left** is the proper term.

## How modern practices flatten the curve

The 100–1000× post-release multiplier assumed a *waterfall* world. In modern DevOps:

- **Hotfix in hours, not weeks** — production cost drops from 1000× to ~5–10×.
- **Canary deployments** — defects affect 1% of users for 30 minutes, not 100% for a release cycle.
- **Feature flags** — instant rollback without redeploy.
- **Strong observability** — defects detected in minutes, not customer reports.

The curve is still real. It's just less catastrophic at the right edge than Boehm measured in 1981.

## How to use this in conversations

- **Justifying QA investment.** "We catch X bugs at code review for $Y; if those reached production they'd cost $Z" — the curve gives you the multiplier to argue for the budget.
- **Justifying shift-left tools.** Linters, type checkers, design reviews — each is justified by where on the curve they catch defects.
- **Senior interview material.** "What's your philosophy on QA?" — citing the curve and the shift-left response is a senior-level answer.

## Connections elsewhere in the wiki

- [[software-testing-goals]] — goal #1 is "early discovery of unmet risks" — this is the *why* behind that goal.
- [[static-testing]] — explicitly framed by Mate as "lower bug cost since a bug in a working product is more expensive." Now sourced quantitatively.
- [[waterfall-model]] — "high price for an error" claim is now sourced.
- [[v-model]] — the V's left-side reviews are early-stage interventions on this curve.
- [[agile]] — short feedback loops keep the team on the cheap part of the curve.

## Related

- [[sdlc]] — the curve operates over the SDLC.
- [[software-testing-goals]] — economic argument behind goal #1.
- [[static-testing]] — primary shift-left lever.

## Open threads

- **Boehm's primary source** (*Software Engineering Economics*, 1981) — needs ingestion.
- **Capers Jones** alternative numbers — secondary research.
- **NIST 2002 cost study** — economic-impact source.
- **Shift-left** as its own concept page — the movement deserves coverage independent of bug-fix-cost.
- **Cost-per-defect metric** as an actual operational measure — needs a source.
