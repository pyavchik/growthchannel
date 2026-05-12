---
type: topic
tags: [qa-process, interview]
sources: 0
updated: 2026-05-11
---

# Bootstrapping a QA process at a startup (first QA hire)

A practical 5-step recipe for the first QA engineer at a startup to establish a working QA process in their first weeks, sequenced so each step unblocks the next.

## When this applies

- You are the **first dedicated QA** at a small or growth-stage company.
- Engineering exists; QA process does not — there's no test strategy, no formal bug template, no test management tooling adopted, no smoke suite.
- The product is live (or near-live). You may or may not have app credentials on day one.
- Stakeholders expect you to *design* the process, not inherit one. Compare [[concepts/qa-vs-qc]] — this is QA work in the proper sense.

## The 5 steps, in order

The sequence matters: each step produces an artifact the next step depends on.

### Step 1 — Product recon

Before any process design, build a mental map of what the product *is*. Even without app login, a surprising amount is reachable:

- **Sitemap.xml** lists every indexed public URL — fastest catalog of marketing surface.
- **Knowledge Center / Help docs** often reveal the product's functional areas more directly than the marketing site (every help article = a feature that needs testing).
- **Browser console errors** on a cold load are immediate bug candidates and tell you about the tech stack (analytics, pixels, third-party SDKs).
- **External links from "Sign in"** reveal the actual app domain (often a different host than marketing).
- **Demo-request / contact forms** are testable surface and frequently have trivial bugs (reCAPTCHA timeouts, validation gaps).

Output: a one-page map of product surfaces, an initial list of bug candidates, and a working hypothesis of the component breakdown. See [[concepts/decomposition]] for the framing.

### Step 2 — Tracker structure (Jira or equivalent)

Stand up the structural skeleton in the issue tracker. Three artifacts:

1. **Components** — one per major product surface from Step 1. Components are how you'll route bugs to the right owner and how you'll slice regression coverage later.
2. **Labels** — a small vocabulary used across tickets: `smoke`, `regression`, `customer-reported`, `needs-repro`, `flaky`, `qa-process`. Labels are free text in Jira, so this is a discipline convention, not a system constraint.
3. **Seed Epics** — the parent containers for your work. The canonical six:
   - *QA Process Foundation* (strategy, bug template, DoD, release checklist)
   - *Smoke Suite v1* (release-blocking critical path)
   - *Regression Suite v1* (broader coverage by area)
   - *Customer Issue Intake* (Slack/support → validated bug pipeline)
   - *Test Environment & Test Data* (accounts, seed data, env access)
   - *Recon Findings* (whatever Step 1 surfaced)

Gotcha: in standard Atlassian APIs / MCPs, **components must be created in the UI** — they're not creatable via REST. Don't waste time looking for the endpoint. See [[entities/jira]].

### Step 3 — Test-management folder structure

Mirror the component list as folders in your [[entities/zephyr]] / TestRail / TestLink instance — one root folder per component, plus a top-level `Smoke` folder. Don't over-structure on day one; you'll restructure once after writing 20–30 cases and the natural seams become clear.

Don't pre-create channel-specific or feature-specific subfolders before you have cases that need them — see [[concepts/test-suite]] for the principle: organization follows content, not the other way around.

### Step 4 — Smoke suite v1 (10–15 cases)

Write the *release-blocking* critical path first. See [[concepts/smoke-testing]] for what smoke is and isn't — at this stage you're capturing the "if these fail we don't ship" path, nothing more.

Standard smoke-suite anatomy for a web app:

- Authentication: login, invalid login, logout, password reset.
- The product's primary noun: create / read / update one of whatever the product makes (campaign, order, document, profile…).
- The product's primary verb: launch / publish / execute / submit the noun.
- Reporting / dashboard: the main read surface loads and renders data.
- Export: the primary output path produces a non-empty artifact.
- Billing / settings: any page touched on every release.

Each case follows [[concepts/test-case]] structure: precondition, steps with [[concepts/severity-and-priority]] high, explicit expected results. Link every case back to the *Smoke Suite v1* epic from Step 2 so traceability is one click.

If you don't have app credentials yet, **write the cases anyway** with intentionally generic selectors. The intent and structure are correct on day one; the specific UI wording is a 30-minute pass once you log in.

### Step 5 — Test strategy doc + bug report template

Now — and only now — write the strategy. Doing it earlier produces an idealized document detached from what you've seen. By Step 5 you have the recon, the structure, and the smoke suite to ground it in.

**Test strategy** (Confluence / wiki / Jira description — pick one and stick to it): What you test manually vs. defer, what's out of scope (e.g. performance, security beyond basics), the release cadence and gates, severity/priority matrix per [[concepts/severity-and-priority]], DoD additions for engineering tickets. See [[concepts/test-strategy]] for what belongs in here.

**Bug report template**: a single Confluence page / pinned ticket that every QA bug in the project will follow. Standard fields per [[concepts/bug-report]]: summary, environment, steps, expected, actual, severity, priority, attachments, reporter, source channel. Add **reproducibility rate** and **precondition** as standard fields — see [[concepts/bug-report]] for why these matter at this level. Update [[concepts/bug-lifecycle]] mapping to whatever Jira workflow you've adopted.

## What to defer

Bootstrapping is about coverage breadth and process clarity. Defer:

- **Test automation** — see [[concepts/automated-testing]]. Wait until manual smoke is stable and you understand the product. Building Playwright before you understand the product produces brittle tests of the wrong things.
- **Performance / load testing** — see [[concepts/non-functional-testing]]. Different skill set, different tools (e.g. JMeter, k6 — see [[entities/jmeter]]). Worth doing eventually; not in week one.
- **Security testing** beyond basic checks — leave to a dedicated security pass or specialists.
- **Full regression suite** — you'll grow it feature-by-feature. Don't try to write 500 cases up front; they'll be wrong.
- **Sophisticated test data infrastructure** — start with a manually seeded test account.

## Signs the bootstrap is "done"

- [ ] First release has used the smoke suite as a gate (pass = ship, fail = block).
- [ ] First customer-reported issue has gone through the intake pipeline and been filed as a clean bug ticket.
- [ ] Engineering reads bug tickets and doesn't ask for clarification — the template is doing its job.
- [ ] You can answer "what does QA cover here" by pointing at the strategy doc and the regression folder structure.

From there, growth is feature-by-feature regression expansion (see [[concepts/regression-testing]]) and only after that, automation.

## Why this sequencing

The temptation is to start with strategy ("write the strategy doc, then test against it"). That order produces a strategy document that is generic and disconnected from the product. The reverse — recon first, then structure, then smoke, then strategy — produces a strategy document that *describes what you're actually doing*, which is the only kind anyone reads.

The smoke suite, written before the strategy, also forces you to make every key decision concretely: what severity matters, what "ready to test" means, what "fixed" means. Those decisions become the strategy doc — they don't need to be invented in the abstract.

## Related

- [[concepts/test-strategy]] — the abstract concept being instantiated in Step 5
- [[concepts/smoke-testing]] — the abstract concept being instantiated in Step 4
- [[concepts/bug-report]] — the abstract concept being instantiated in Step 5
- [[concepts/regression-testing]] — what Step 4 grows into post-bootstrap
- [[concepts/decomposition]] — the framing behind Step 2's component breakdown
- [[concepts/entry-and-exit-criteria]] — where smoke pass/fail becomes a release gate
- [[entities/jira]], [[entities/zephyr]] — the typical tooling for Steps 2 and 3
