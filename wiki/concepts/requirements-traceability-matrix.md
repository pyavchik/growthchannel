---
type: concept
tags: [fundamentals, test-design, traceability, documentation, rtm]
sources: 1
updated: 2026-05-09
---

# Requirements Traceability Matrix (RTM)

A document that **maps system requirements to the test cases that verify them**. Used to ensure no requirement is left untested. ([[sources/mate-academy-risk-rtm-permission]])

> The RTM is typically created at the beginning of the testing process and serves as a reference for the testers throughout the testing cycle. It maps the requirements to the corresponding test cases, ensuring that each requirement is tested and completed on time.

## The shape of an RTM

A two-axis matrix:

| Requirement ID | Description | Test Case 1 | Test Case 2 | … |
|---|---|---|---|---|
| REQ-001 | User can log in | TC-001 ✓ | TC-005 ✓ | |
| REQ-002 | Password ≥ 8 chars | TC-002 ✓ | TC-008 ✓ | TC-012 ✓ |
| REQ-003 | Login retries lock account | TC-006 ✓ | | |

(Real RTMs may include status: Not Run / Passed / Failed / Blocked, plus links to the actual test case IDs.)

## ⚠️ Mate's "one-to-one" claim is wrong

> The RTM also helps to ensure a one-to-one relationship between the requirements and the test cases. ([[sources/mate-academy-risk-rtm-permission]])

In practice, the relationship is **many-to-many**:

- One requirement typically needs **multiple test cases** — positive, negative, boundary, integration. *"Password ≥ 8 chars"* needs cases for 7 chars (negative), 8 chars (boundary), 9 chars (positive), special characters, etc.
- One test case may verify **multiple requirements** — a checkout flow E2E test exercises auth, cart, payment, inventory, and notification requirements all at once.

What the RTM *actually* enforces is **completeness**: every requirement has *at least one* test case linked. The senior framing.

## Bidirectional traceability

The senior add: an RTM should support both directions.

| Direction | Question | Use |
|---|---|---|
| **Forward** (requirement → tests) | "Which tests verify this requirement?" | Coverage; pre-release sign-off |
| **Backward** (test → requirement) | "Which requirement does this test verify?" | Defending tests during cleanup; impact analysis when reqs change |

A test case with no traceable requirement is a candidate for retirement (or signals a missing requirement).

## When RTMs really matter

- **Regulated software** — medical (FDA), avionics (DO-178C), automotive (ISO 26262), nuclear. RTM is a deliverable; auditors look for it.
- **Contract software** — proving that delivered software meets contracted requirements.
- **High-stakes consumer software** — payments, healthcare, identity.

## When RTMs become bureaucracy

- Fast-moving consumer products with rapidly changing requirements — by the time the RTM is built, the reqs have moved.
- Agile / lean teams using user stories rather than formal requirements.
- Teams that *generate* the RTM but don't *use* it for any decision.

(Mate doesn't note this trade-off. Senior add.)

## Tooling

| Tool | Strength |
|---|---|
| Spreadsheets (Excel, Google Sheets) | Cheap; common in small orgs; breaks at scale |
| [[entities/jira\|Jira]] + Xray / [[entities/zephyr\|Zephyr]] | Native traceability if both reqs and tests live in the same Jira |
| [[entities/testrail\|TestRail]] | Has its own traceability features when integrated with Jira |
| IBM DOORS, ReqIF, Polarion | Heavyweight requirements-management tools used in regulated industries |

(Mate names no tool. The wiki uses its existing entity pages.)

## Related

- [[test-case]] — what the RTM points at on one axis.
- [[test-design]] — RTM is created during test design.
- [[risk-based-testing]] — RTM coverage *plus* risk score gives the prioritized testing plan.
- [[entities/jira]], [[entities/testrail]], [[entities/zephyr]] — common tools.

## Open threads

- IBM DOORS, ReqIF, Polarion as separate entity pages — defer until a regulated-industry source is ingested.
- The trade-off between RTM rigor and Agile velocity — needs a source.
- Forward vs backward traceability metrics (% of reqs with linked tests; % of tests with linked reqs) — senior-relevant; not sourced.
