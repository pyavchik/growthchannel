---
type: source
tags: [interview, fundamentals, mate-academy, test-design, risk-based, rtm, permissions]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=3897
ingested: 2026-05-09
---

# Mate Academy — Risk Testing, RTM, Permission Testing (theory)

Fifth theory page of the **Test Design Techniques** lesson. Triple-header — three brief topics on one page.

## Risk Testing

> Risk testing focuses on identifying and testing the most **critical and high-risk areas** of an application or system. This approach aims to identify potential issues and vulnerabilities that can have a significant impact on the system's functionality, security, or reliability.

Steps:

> Identifying the high-risk areas of the system, defining test scenarios and test cases that target those areas, **prioritizing tests based on their potential impact and likelihood of occurrence**, and executing tests to validate the system's behavior under various risk scenarios.

## Requirements Traceability Matrix (RTM)

> A document used in test design to ensure that all system requirements are met through appropriate testing.

> The RTM is typically created at the beginning of the testing process and serves as a reference for the testers throughout the testing cycle. It maps the requirements to the corresponding test cases, ensuring that each requirement is tested and completed on time. The RTM also helps to ensure a **one-to-one relationship between the requirements and the test cases**, allowing for easy tracking of the testing progress.

## Permission Testing

> Permission testing focuses on verifying whether a user or system has the appropriate access and permissions to perform certain actions or access specific resources. It is a **crucial part of security testing**.

Examples Mate gives:

- Users can only access their own account information.
- Users can only perform authorized actions (transferring funds, viewing transaction history).
- Users cannot perform unauthorized actions (modifying another user's account).
- Different user roles (customer, administrator) have correctly enforced permission levels.

## Quotes worth keeping

> Risk testing focuses on identifying and testing the most critical and high-risk areas.

> Permission testing is a crucial part of security testing.

## Open questions / gaps to chase

- **Risk testing.** Mate's coverage is brief and skips:
  - The **formal model: Risk = Probability × Impact** (or some teams use Likelihood × Severity). Real risk-based testing builds a risk matrix and prioritizes by score.
  - The **risk matrix** as an artifact (5×5 grid is standard).
  - **Risk reduction over time** — track whether testing actually reduces residual risk; otherwise risk-based testing is theater.
  - Connection to [[severity-and-priority]] — risk-based testing uses risk to drive priority assignment.
  - Connection to ISTQB's **risk-based testing strategy** as a formal approach.
- **RTM.** Mate's "one-to-one relationship" claim is **wrong** in practice:
  - Real RTMs are **many-to-many** — one requirement may need many test cases (positive + negative + boundary + integration); one test case may verify multiple requirements.
  - The "completeness" property is what matters: every requirement has *at least one* test case linked.
  - **Bidirectional traceability** — forward (req → tests) and backward (tests → req) — is the senior framing.
  - **Tooling** — Jira (with Xray/Zephyr), DOORS, ReqIF, Polarion handle RTMs natively. Spreadsheets are common in smaller orgs but break at scale.
- **Permission Testing.** Mate's coverage is fine but stops at examples without naming:
  - **OWASP** Top 10 — "Broken Access Control" has been #1 for several years (since 2021). Authorization vs authentication distinction.
  - **RBAC, ABAC, ACLs** — the three standard authorization models.
  - **Vertical vs horizontal privilege escalation** — vertical (user → admin), horizontal (user A → user B's data).
  - **Indirect object reference (IDOR)** as a specific permission-bypass class — *the* most common authz vulnerability.
  - **Permission testing matrix** — usually a roles × actions grid; large products generate hundreds.
- All three topics are on the same page but only loosely related. They share the theme "ways to focus test design on high-impact areas" — but RTM is more a tracking document, permission is a security domain, risk is a prioritization strategy. Not really a single "technique" the way equivalence/boundary/decision-table/state-transition/pairwise are.
