---
type: concept
tags: [fundamentals, test-design, security, authorization, permissions]
sources: 1
updated: 2026-05-09
---

# Permission Testing

Testing that **users and systems have only the access they should have** — and that everything else is correctly denied. ([[sources/mate-academy-risk-rtm-permission]])

Permission testing is the **authorization** layer of [[security-testing]]. (Authentication asks *who you are*; authorization asks *what you're allowed to do*. Permission testing tests authorization.)

> Permission testing is a crucial part of security testing.

## What gets tested

Mate's examples:

- Users can only access their *own* account information.
- Users can only perform actions they're authorized to perform (transfer funds, view their transactions).
- Users **cannot** perform actions they're not authorized to perform (modify another user's account).
- Different roles (customer, administrator, support) have correctly enforced permission levels.

## The two attack patterns to test

Senior framing — these are the patterns industry calls out:

### Vertical privilege escalation

A regular user gains *higher* privileges than they should — user → admin.

- Hidden admin URLs accessible without admin role check.
- API endpoints that don't enforce role on the server.
- Tampering with role values in tokens / cookies / form fields.

### Horizontal privilege escalation

A regular user gains access to *another* user's data at the same role level — user A → user B's records.

- **Insecure Direct Object Reference (IDOR)** — `/api/orders/123` lets you fetch order 123 even if it's not yours.
- Predictable IDs without ownership checks.

IDOR is one of the single most common authorization vulnerabilities in real systems.

## OWASP context

> ⚠️ **"Broken Access Control" has been #1 in the OWASP Top 10** since 2021 (current top of the list as of last public release). Permission testing is the testing-side counterpart to this category.

(Mate doesn't mention OWASP at all. Major gap.)

## Authorization models — what you're testing against

You can't test permissions without knowing the *model*:

| Model | What it means | Example |
|---|---|---|
| **ACL** (Access Control List) | Per-resource list of allowed users/groups | File system permissions |
| **RBAC** (Role-Based Access Control) | Permissions assigned to roles; users assigned to roles | Most enterprise apps |
| **ABAC** (Attribute-Based) | Permissions evaluated from attributes (user dept, document classification, time) | Government / regulated systems |
| **ReBAC** (Relationship-Based) | Permissions from graph relationships (Google Drive sharing, Notion) | Modern collaborative tools |

In an interview, knowing which model the system uses tells you what your test matrix needs to cover.

## The test matrix shape

Permission testing produces a **roles × actions × resources** grid:

|  | Read own | Read other | Write own | Write other | Admin action |
|---|---|---|---|---|---|
| Anonymous | ✗ | ✗ | ✗ | ✗ | ✗ |
| Authenticated user | ✓ | ✗ | ✓ | ✗ | ✗ |
| Moderator | ✓ | ✓ | ✓ | ✗ | ✗ |
| Admin | ✓ | ✓ | ✓ | ✓ | ✓ |

For each `✗`, an attempted action should be denied. Most permission bugs are missing `✗` — the system permits something it shouldn't.

This is naturally a [[decision-table-testing|decision table]] — the senior connection.

## Test the negative paths

The most consequential permission bugs are *unauthorized actions that succeed*. So permission testing leans heavily on [[negative-testing]]: try to do things you shouldn't be able to do, with each role.

- Anonymous user trying to view authenticated content.
- User A trying to modify user B's profile.
- Regular user calling admin-only API endpoints directly.
- User trying to escalate role via tampered token.
- User accessing resources by ID guessing.

## Related

- [[security-testing]] — permission testing is its authorization sub-domain.
- [[negative-testing]] — most permission tests are negative (denial paths).
- [[decision-table-testing]] — roles × actions × resources is naturally tabular.
- [[risk-based-testing]] — permission failures are typically high-impact, hence high-risk; deserve early focus.
- [[bug-categories]] — permission bugs are *security bugs*, a category Mate omits from non-functional bugs.
- [[entities/iso-iec-25010]] — Security is a top-level characteristic, including authorization.

## Open threads

- **OWASP Top 10** as a reference document — Mate has never sourced it; high interview value.
- **IDOR as a specific named bug class** — deserves its own page when a security source is ingested.
- **JWT / OAuth / SAML / OIDC** as auth/authz protocols — none ingested.
- **Penetration testing** as a method (vs vulnerability scanning, vs unit-level permission tests) — open thread on [[security-testing]].
- **Authorization libraries** (Casbin, OpenFGA, AWS IAM, OPA) — entity pages when sourced.
