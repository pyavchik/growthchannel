# Cheat sheet: Test Design Technique Chooser

> Pick the right technique for the input shape. Full treatment: [`../wiki/concepts/test-design.md`](../wiki/concepts/test-design.md).

## Decision tree

```
What does the input look like?
│
├─ Numeric range / ordered domain
│   ├─ Want efficient coverage? ─────────► Equivalence + Boundary Value
│   └─ See: equivalence-class-testing.md, boundary-value-analysis.md
│
├─ Categorical / type-based input
│   └─────────────────────────────────► Equivalence Classes only
│       (no boundaries to test)
│
├─ Multi-condition decision logic
│   └─────────────────────────────────► Decision Table
│       (auth rules, eligibility, pricing tiers)
│
├─ Stateful flow (order matters)
│   └─────────────────────────────────► State Transition
│       (cart, OAuth, bug lifecycle, login retry)
│
├─ Multi-input combinations (k inputs × n values)
│   └─────────────────────────────────► Pairwise (covering arrays)
│       (browser × OS × device, feature flags × user roles)
│
├─ Limited time / unequal stakes
│   └─────────────────────────────────► Risk-based prioritization
│       (focus on high-risk, high-impact areas)
│
└─ Need traceability / coverage proof?
    └─────────────────────────────────► RTM (mapping to requirements)
```

## Quick-reference table

| Technique | When | Reduces from | Reduces to |
|---|---|---|---|
| **Equivalence classes** | Same-behavior inputs | All values per parameter | One per class |
| **Boundary value** | Numeric ranges | Random sampling | On / below / above each boundary |
| **Decision table** | Combinations of conditions | All possible rules | Explicit rule × output table |
| **State transition** | Stateful systems | All paths | Every transition (+ invalid ones) |
| **Pairwise** | Multi-input | n^k combos | O(n²) cases |
| **Risk-based** | Constrained time | All areas equally | Time proportional to risk |

## Senior workflow — combine techniques

The pieces stack:

1. **Equivalence classes** to reduce *values* per parameter (don't test all 1000 strings — test one per behavior class).
2. **Boundary value analysis** at the edges of those classes (on, below, above).
3. **Pairwise** to reduce *combinations* of those reduced parameters.
4. **Decision tables** for any logic that depends on combinations of conditions.
5. **State transition** for any flow where order matters.
6. **Risk-based prioritization** to allocate time across all of the above.

## Common mistakes

- **Skipping the spec review** before designing — ambiguous requirements produce ambiguous tests. Run the spec through [`../wiki/concepts/requirements-quality-criteria.md`](../wiki/concepts/requirements-quality-criteria.md) first.
- **Decision table over a non-binary domain without equivalence first** — table explodes. Reduce values to classes, *then* tabulate.
- **State transition without negative transitions** — covering only valid paths misses the most consequential bugs (e.g., jumping past payment in a cart flow).
- **Pairwise without constraints** — generates impossible combinations (Safari + Linux). Use a tool that supports constraints (PICT, ACTS).

## Empirical anchors (cite in interviews)

- **Pairwise (2-way) finds 67–93% of defects** in real systems (Kuhn & Wallace, NIST 2002–2008). 3-way: 89–98%. 4–6-way: ~100%. Connects to the *Pareto* principle (80/20 of defects from 20% of code).
- **Boundary value analysis works because off-by-one errors cluster at boundaries** — the most common defect class.
- **Equivalence partitioning works because** if one test in a class catches a bug, others probably will; if one doesn't, others probably won't either.
