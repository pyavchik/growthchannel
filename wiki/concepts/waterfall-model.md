---
type: concept
tags: [fundamentals, sdlc, methodology, sequential]
sources: 1
updated: 2026-05-09
---

# Waterfall Model

The **strictly sequential SDLC model**. Each stage completes fully before the next begins; no skipping, no returning. ([[sources/mate-academy-sdlc-overview-waterfall-v-model]])

> Change to the next stage is possible only after the end of the previous one.

## The five stages

```
Requirements ──► Design ──► Implementation ──► Verification ──► Maintenance
     │            │              │                  │              │
     └─ frozen ──┴──────────────┴──────────────────┴──── no return ┘
```

1. **Collection of requirements** — analyze and document what to build.
2. **Architectural design** — how the system will be structured.
3. **Implementation** — write the code per design.
4. **Verification** — test against the requirements.
5. **Maintenance** — fix and evolve in production.

## When waterfall earns its keep

- **Stable, well-understood requirements** — banking systems, regulated software, government contracts.
- **Heavy compliance / audit needs** — RTM and sign-off documents at each stage are mandatory.
- **Low cost of upfront analysis** vs cost of change after deployment.

> Nowadays, waterfall in its classic form is usually not used. ([[sources/mate-academy-sdlc-overview-waterfall-v-model]])

But Mate's claim is regional: in modern startup / consumer-product contexts it's true; in finance / defense / medical / aerospace it's still very much used (often as a hybrid).

## Pros (Mate's framing)

- Convenient reporting/tracking — everything documented.
- Stable assigned tasks — work to plan.
- Clarity of process.
- Up-front estimation possible.

## Cons (Mate's framing)

- Difficulty maintaining heavy documentation.
- Lack of flexibility — high price for an error.
- **Errors only surface at the verification stage** — late discovery is expensive (see [[bug-fix-cost]] for the order-of-magnitude curve).

## Why testers historically dislike waterfall

Testing is the *fourth* of five stages — meaning testers see the product only after it's "done." This creates two QA pathologies:

1. **Late discovery of fundamental issues** — by the time tests find a design flaw, redesign is enormously expensive.
2. **Compressed test schedule** — when implementation runs over (it always does), the test stage gets squeezed because the deadline is fixed.

These pathologies drove the move to iterative models (Agile, Scrum) where testing happens continuously rather than once at the end.

## Pros for testers (the contrarian view)

- **Clear scope** — no requirements drift mid-test cycle.
- **Documented baseline** — know exactly what to test against.
- **Time for thorough exploration** — test stage is its own block.

In regulated contexts these advantages can outweigh the disadvantages.

## Related

- [[sdlc]] — parent.
- [[v-model]] — direct descendant; adds explicit dev↔test mappings on the verification stage.
- [[testing-levels]] — the levels exist in waterfall but compressed into the single verification stage.
- [[bug-report]] — bug-fix cost grows with how late in the lifecycle a defect is found; waterfall amplifies this.

## Open threads

- **Why waterfall persists in regulated industries** — needs a source.
- **Hybrid water-scrum-fall** — modern variants that keep waterfall's documentation rigor but allow some iteration. Common in regulated but modernizing orgs.
