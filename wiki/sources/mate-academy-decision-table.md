---
type: source
tags: [interview, fundamentals, mate-academy, test-design, decision-table]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=3893
ingested: 2026-05-09
---

# Mate Academy — Decision Table (theory)

Second theory page of the **Test Design Techniques** lesson. Covers decision tables.

## Definition

> Decision table testing can be used when the system implements **complex business logic** and when this logic can be represented as a **combination of conditions**.

## Mate's worked example — login

Login form has Username, Password, Login button. The 2-input 2-state decision table:

| Conditions | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
|---|---|---|---|---|
| Username (T/F) | F | T | F | T |
| Password (T/F) | F | F | T | T |
| Output (E/H) | E | E | E | H |

Legend:

```
T – Correct username/password
F – Wrong username/password
E – An error message is displayed
H – Home screen is displayed
```

Interpretations:

- Rule 1: both wrong → error.
- Rule 2: username right, password wrong → error.
- Rule 3: username wrong, password right → error.
- Rule 4: both right → home screen.

## Mate's case-collapsing rule

Rather than four cases, Mate suggests two priorities:

- **One positive scenario:** correct username + password → home.
- **One negative scenario from {Rules 1, 2, 3}:** establishes that wrong inputs produce error.

> All other checks will be of lower priority, since we have already tested two main scenarios — the user can log in with the correct data and cannot with the incorrect one. If we need to test separate validation messages for fields — these are separate checks.

This is interesting senior-level pragmatism: a 4-row table doesn't necessarily mean 4 test cases. Pick the rules that matter most.

## Mate's caveat

> This technique is not recommended if the logic can have more values than **T** and **F**.

(That is: when conditions are non-binary, the table explodes. Decision tables work best when conditions are boolean.)

## Quotes worth keeping

> Decision table testing can be used when the system implements complex business logic and when this logic can be represented as a combination of conditions.

> All other checks will be of lower priority, since we have already tested two main scenarios — the user can log in with the correct data and cannot with the incorrect one.

> This technique is not recommended if the logic can have more values than T and F.

## Open questions / gaps to chase

- **Mate's caveat is overstated.** Decision tables *do* work for non-binary conditions, but each condition with k values multiplies the rule count by k. The technique scales to any value count; it just becomes impractical past small k. The combination with [[concepts/equivalence-class-testing]] resolves this — pick *one representative per class*, then build the decision table on classes, not raw values.
- **Full vs collapsed decision tables** — Mate's example shows the full 2² table. Real-world tables often collapse rules with "don't care" (`-`) entries when an output is independent of a condition. Senior interviews care about this.
- **Mate's "two-cases-cover-it" rule has a hidden assumption** — that *any* failure mode among rules 1, 2, 3 looks the same to the user. If wrong-username and wrong-password produce *different* error messages (one says "user not found", the other says "incorrect password"), that's a leak between failures and a security weakness; you'd want all three rejection rules tested separately. This is real — a senior would push back on Mate's collapsing rule.
- **Decision tables vs cause-effect graphs** — historically the same family. Cause-effect graphs are visual; decision tables are tabular. Mate covers only tables.
- **Connection to BDD / Gherkin Scenario Outlines** — Cucumber's `Examples:` blocks are essentially decision tables. Mate doesn't mention BDD.
- **Tooling** — TestRail and Excel both support decision tables; specialized tools (e.g., Spec Explorer) generate test cases automatically from decision logic. Not yet ingested.
