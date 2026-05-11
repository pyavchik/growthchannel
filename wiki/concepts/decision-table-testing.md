---
type: concept
tags: [fundamentals, test-design, decision-table, black-box]
sources: 1
updated: 2026-05-09
---

# Decision Table Testing

A **[[black-box-testing|black-box]] test design technique** for systems with **complex business logic** expressible as combinations of conditions. ([[sources/mate-academy-decision-table]])

A decision table lays out:

- **Rows of conditions** (inputs / states).
- **Columns of rules** (combinations of condition values).
- **Output rows** (the result for each rule).

The table makes the rule-space explicit — if a rule is missing, the gap is visible; if two rules contradict, it's visible too.

## Mate's worked example — login

| Conditions | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
|---|---|---|---|---|
| Username correct? | F | T | F | T |
| Password correct? | F | F | T | T |
| → Output | Error | Error | Error | Home |

Two binary conditions = 2² = 4 rules. Three binary conditions = 8 rules. n binary conditions = 2ⁿ rules.

## When to use

- The system has multiple **conditions** that combine to produce different outputs.
- The conditions are **mostly boolean** (or can be reduced to equivalence classes).
- You want **explicit, auditable** coverage of the rule space.

Common applications: authentication/authorization, pricing rules, eligibility logic, business rules engines.

## Pragmatic case-collapsing — Mate's pattern

Mate suggests collapsing the 4-rule login table down to **two priority cases**:

1. **One positive case** (Rule 4) — confirm the success path works.
2. **One negative case** (any of Rules 1, 2, 3) — confirm rejection works.

> ⚠️ **Senior caveat.** This collapsing is fine when the failure modes are *truly equivalent*. They often aren't:
>
> - If the system shows "user not found" vs "incorrect password" as different errors, the difference is **security-relevant** (it leaks whether the username exists). All three rejection rules should be tested.
> - If validation messages are field-specific, each rejection deserves its own case.
>
> Don't collapse cases without checking that the collapse is safe.

## The non-binary case

Mate says decision tables aren't recommended for conditions with more than two values. That's overstated:

- A condition with **k** values multiplies the rule count by k. Three 3-valued conditions = 27 rules. Five 4-valued conditions = 1024 rules.
- The fix: combine with [[equivalence-class-testing]]. Reduce each multi-valued condition to its equivalence classes first, *then* build the table over the classes.

So the practical limit isn't "binary only" — it's "few enough condition × value combinations to be tractable."

## Full vs collapsed tables

- **Full table** — every combination of condition values explicitly. Mate's login example is full.
- **Collapsed (limited-entry) table** — uses `-` ("don't care") when an output doesn't depend on a particular condition for that rule. Reduces row count when conditions are partially independent.

Senior interview answer: know both forms; collapsed tables are more common in practice.

## When decision tables don't help

- Conditions are continuous (use [[boundary-value-analysis]] instead).
- Logic is sequential / state-dependent — the order of inputs matters. Use **state transition** testing (next page in this lesson).
- Rules are too numerous to enumerate — use **pairwise** testing instead.

## Related

- [[test-design]] — parent activity.
- [[equivalence-class-testing]] — reduce multi-valued conditions to classes before tabulating.
- [[boundary-value-analysis]] — for continuous conditions.
- [[black-box-testing]] — decision tables are black-box.
- [[test-case]] — what decision tables produce.

## Open threads

- **Cause-effect graphs** — visual decision-table cousin; not covered here.
- **BDD / Cucumber `Examples:` blocks** — modern decision-table-as-test-data; not yet ingested.
- **Tools that auto-generate test cases from decision tables** — Spec Explorer and similar; not ingested.
- **State-transition** testing for sequential logic — coming in the next lesson page.
