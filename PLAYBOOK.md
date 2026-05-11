# Web App Testing Playbook

Start-to-finish workflow for testing **any web application**. Each phase points at a template you fill in (numbered files at the root) plus the wiki concept pages that go deeper.

The shape follows the [[wiki/concepts/stlc|STLC]] — six phases — adapted for web apps specifically.

---

## Phase 0. Get oriented

Before doing anything else, capture the basics about the product.

**Questions to answer (Mate's Step 1: Analyze the Product):**

- *Who will use it?* — primary users, roles, permissions.
- *What is it used for?* — primary jobs-to-be-done.
- *How does it work?* — major flows, integrations, data shape.

**Drop any source material you have into `raw/`** — specs, design docs, PRDs, marketing copy, screenshots. The wiki LLM can ingest them later if you want them in the knowledge base.

**Output:** mental model + Phase 1 inputs.

---

## Phase 1. Requirement Analysis

> The senior tester's first job in a project is **reviewing requirements for quality** — before writing any test cases. Defects caught here are the cheapest to fix.

**What you do:**

1. Read all available requirements (specs, user stories, designs, marketing copy).
2. Score each against the **5 quality criteria** ([wiki/concepts/requirements-quality-criteria](wiki/concepts/requirements-quality-criteria.md)):
   - **Atomic** — one statement per requirement.
   - **Consistent** — no contradictions.
   - **Unambiguous** — single interpretation.
   - **Complete** — covers all conditions.
   - **Testable** — verifiable.
3. **File any failing requirement as a defect against the spec** — before writing tests.
4. Identify implicit requirements likely to bite you (security, performance, accessibility — see [wiki/concepts/software-quality](wiki/concepts/software-quality.md)).

**Senior tip:** ambiguous wording (*"quickly", "many users", "as appropriate"*) is a defect. The cost to fix it now: ~1×. After code: 5–20×. After release: 100–1000×. See [wiki/concepts/bug-fix-cost](wiki/concepts/bug-fix-cost.md).

**Output:** annotated requirements + a list of spec defects to file.

---

## Phase 2. Test Plan

Fill in **`01-test-plan.md`** at the project root. This is the tactical document for *this* test cycle.

The 8-step process ([wiki/concepts/test-plan](wiki/concepts/test-plan.md)):

1. Analyze the product (already done in Phase 0).
2. Develop test strategy — testing types in scope, effort, costs, risks.
3. Define test objectives — features to test + goals.
4. Define test criteria — entry, **suspension**, exit ([wiki/concepts/entry-and-exit-criteria](wiki/concepts/entry-and-exit-criteria.md)).
5. Resource planning.
6. Plan test environment.
7. Schedule and estimation.
8. Test deliverables.

**Senior tip — exit criteria must include a severity threshold**, not just pass rate. *"95% passed"* with critical-severity bugs open isn't done. See [wiki/concepts/severity-and-priority](wiki/concepts/severity-and-priority.md).

**Output:** a filled-in `01-test-plan.md`.

---

## Phase 3. Decomposition

Fill in **`02-decomposition.md`** at the project root.

> Break the web app into a tree of folders. Each folder gets test cases later. ([wiki/concepts/decomposition](wiki/concepts/decomposition.md))

**The mirror principle:** the test structure mirrors the product structure. Each page → a folder. Cross-cutting features (auth, search, notifications) get their own folders.

**Senior tip:** name folders for *structure* not for *current content*. "Course list" survives content changes; "Top 10 JS courses Spring 2026" doesn't.

**Output:** a folder tree in `02-decomposition.md` matching the product.

---

## Phase 4. Test Design

For each decomposed area, design test cases in `test-cases/<area>/` (copy from `test-cases/_template.md`).

**Pick the technique per area** ([wiki/concepts/test-design](wiki/concepts/test-design.md)):

| Situation | Technique | Wiki page |
|---|---|---|
| Numeric/range inputs | Equivalence + Boundary | [equivalence-class-testing](wiki/concepts/equivalence-class-testing.md), [boundary-value-analysis](wiki/concepts/boundary-value-analysis.md) |
| Categorical inputs | Equivalence | [equivalence-class-testing](wiki/concepts/equivalence-class-testing.md) |
| Decision logic (auth, eligibility, pricing) | Decision tables | [decision-table-testing](wiki/concepts/decision-table-testing.md) |
| Stateful flows (cart, OAuth, bug lifecycle) | State transition | [state-transition-testing](wiki/concepts/state-transition-testing.md) |
| Multi-input combinations (browser × OS × device) | Pairwise | [pairwise-testing](wiki/concepts/pairwise-testing.md) |
| Limited time | Risk-based prioritization | [risk-based-testing](wiki/concepts/risk-based-testing.md) |

**Run each case through the 6-domain web-app checklist** at `checklists/web-app.md`:

- Functional ✓
- Usability ✓
- Compatibility (browser × OS × device) ✓
- Database ✓
- Security ✓
- Performance ✓

**Use the [wiki/concepts/ui-elements-glossary](wiki/concepts/ui-elements-glossary.md)** vocabulary in your cases — terminology consistency is a senior win.

**Output:** test cases organized by decomposition; checklist coverage.

---

## Phase 5. Trace

Fill in **`03-rtm.csv`**. Map requirements → test cases.

**Real RTMs are many-to-many** — see [wiki/concepts/requirements-traceability-matrix](wiki/concepts/requirements-traceability-matrix.md). One requirement → multiple cases (positive, negative, boundary). One case → multiple requirements.

**Output:** completed RTM showing every requirement is covered.

---

## Phase 6. Test Environment

Match Mate's environment-planning questions ([wiki/concepts/test-plan](wiki/concepts/test-plan.md)):

- **Browsers**: which engines? See [wiki/entities/browser-rendering-engines](wiki/entities/browser-rendering-engines.md). Test one per engine: Chrome (Blink), Firefox (Gecko), Safari (WebKit).
- **OS / device**: requirements-driven. Use [pairwise-testing](wiki/concepts/pairwise-testing.md) to reduce the matrix.
- **Capacity**: max concurrent users? Hardware/software requirements?
- **User account types**: roles, permissions, premium tiers.

**Senior add — set up a smoke test on the build** before serious testing starts. If it fails, the build is rejected; don't waste a tester's day on it. See [wiki/concepts/smoke-testing](wiki/concepts/smoke-testing.md).

**Output:** environment ready, smoke passed.

---

## Phase 7. Test Execution

Run the cases. For each:

- **Pass**: mark in test management tool / RTM.
- **Fail**: file a bug report in `bug-reports/<bug-id>.md` (copy from `_template.md`).
- **Blocked**: mark + note the blocker.
- **Skipped**: note why.

For each bug filed:

- Use the **7+3 fields** ([wiki/concepts/bug-report](wiki/concepts/bug-report.md)): title, environment, steps to reproduce, expected, actual, visual proof, severity, priority + reproducibility rate, precondition, version.
- **Steps to *reproduce*** (not "perform" — that's for test cases). See the wiki for the terminology distinction.
- **Severity** = technical impact (you set). **Priority** = business urgency (PM sets). They're independent. See [wiki/concepts/severity-and-priority](wiki/concepts/severity-and-priority.md).
- **If a developer rejects with "can't reproduce"** — run the 3-step protocol on [wiki/concepts/bug-lifecycle](wiki/concepts/bug-lifecycle.md): re-replicate from your report, reproduce on dev's machine, try a third team member's machine.

**Senior add — exploratory testing** alongside scripted. The Pesticide Paradox ([wiki/concepts/testing-principles](wiki/concepts/testing-principles.md)) says scripted suites stop finding new bugs over time. See [wiki/concepts/exploratory-testing](wiki/concepts/exploratory-testing.md).

**Output:** test cycle complete; bugs filed; fixes retested.

---

## Phase 8. Report and Close

Fill in **`04-test-cycle-report.md`**.

**Metrics to report** ([wiki/concepts/execution-and-pass-rates](wiki/concepts/execution-and-pass-rates.md)):

- **Execution rate** = Executed / Planned.
- **Pass rate** — say which formula: Passed / Executed *or* Passed / Planned.
- **Defect distribution** by severity, priority, category.
- **Reopen rate** if available.
- **Trend** vs prior cycles (more important than the snapshot number).

**Hold a retrospective** — what would you do differently next cycle? (Connects to [wiki/concepts/agile](wiki/concepts/agile.md) and [wiki/concepts/scrum](wiki/concepts/scrum.md).)

**Senior add — the report should answer one question for stakeholders**: *Are we ready to release?* Tie metrics to the exit criteria from Phase 2.

**Output:** report; retro notes; next-cycle improvements queued.

---

## Quick reference

| When you need... | Look at... |
|---|---|
| The 7 testing principles | `reference/testing-principles.md` |
| Severity vs Priority | `reference/severity-priority.md` |
| Bug lifecycle states | `reference/bug-lifecycle.md` |
| Test design technique chooser | `reference/test-design-quick.md` |
| Web-app checklist | `checklists/web-app.md` |
| UI element vocabulary | `checklists/ui-elements.md` |
| Deeper on any concept | `wiki/concepts/<name>.md` |
| Tools | `wiki/entities/<name>.md` |

## When you finish a cycle

If the wiki taught you something new — you flagged a class of bug, refined a process, found a technique that worked — drop a note into `raw/` and have the wiki LLM ingest it on a future session. The wiki grows.
