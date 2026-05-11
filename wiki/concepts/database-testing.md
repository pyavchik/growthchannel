---
type: concept
tags: [fundamentals, testing-types, database, backend, non-functional]
sources: 1
updated: 2026-05-09
---

# Database Testing

Verifying that **back-end records** (the database state) match what the application says — and that the database itself behaves correctly. ([[sources/mate-academy-test-checklist]])

> The data displayed in the web app should match the data stored in the database.

This is a domain Mate's prior lessons skipped entirely; the *Test Checklist* lesson introduces it.

## What gets tested

Mate's checklist groups database tests into:

### Schema verification

- Database name matches spec.
- Tables, columns, types, defaults match spec.
- Column nullability.
- Primary and foreign keys defined correctly.
- DB names of QA / UAT / production are unique (so test environments don't write to prod).

### Stored procedures

- Number, names, types of parameters.
- Required vs optional parameters tested.
- Behavior when parameters are deleted.
- Sample input data tests.
- Verification that procedures return saved values.

### Data integrity / DML

- Insert / update / delete operations succeed.
- Behavior of flags in tables.
- Frontend ↔ backend data parity (what the UI shows = what's in the DB).
- Field length matches between back- and frontend.
- Data is appropriately saved after page submission.

### Performance

- DB size and query response time.
- Behavior under load (overlaps with [[performance-testing]]).

### Security

- Encrypted data verified (overlaps with [[security-testing]]).
- Invalid data rejected by validation.

## Who does it — Mate's claim, with caveat

> These tests are usually **handled by developers**. ([[sources/mate-academy-test-checklist]])

> ⚠️ **Contestable.** Many QA orgs have **dedicated database testers** for data-heavy products (BI / analytics tools, finance/payment systems, healthcare data, ETL pipelines). For standard CRUD apps Mate's claim holds; for data-product companies it doesn't.

Senior signal: knowing when database testing is its own discipline (not just a developer side-task) tells the interviewer you've worked on data-heavy products.

## Prerequisites for the tester

> To create appropriate scenarios, testers must:
>
> - Understand functional requirements, business logic, app flow, DB design.
> - Understand which actions trigger stored procedures.
> - Identify tables affected by DML operations.

In other words: a database tester needs to read SQL fluently, understand schema design, and know how the app's actions translate into DB writes. Senior-level work.

## Where it sits in the testing stack

| Layer | Tests |
|---|---|
| UI / E2E | What the user sees |
| API / Service | What the request/response carries |
| **Database** | What's actually persisted, schema integrity, stored procedures |

Database testing is the deepest non-infrastructure layer. A defect that the UI shows but the DB doesn't store is a *frontend* bug; one that the DB stores wrongly is a *database* bug; getting clarity on which layer the bug lives in is half of triage.

## Common tools (general knowledge — Mate doesn't name)

- **SQL clients** — DBeaver, pgAdmin, MySQL Workbench, DataGrip.
- **Database testing frameworks** — DBUnit (Java), pytest-postgresql, Testcontainers (containerized DBs for integration tests).
- **Data quality / pipeline testing** — dbt tests, Great Expectations.
- **Database load testing** — sysbench, pgbench, custom JMeter setups.

(None of these have entity pages yet; defer until a tooling source ingests them.)

## Related

- [[non-functional-testing]] — database testing is non-functional in Mate's framing, though many checks are functional in nature.
- [[object-of-testing]] — database testing is missing from Mate's axis 8 list of non-functional types but really belongs there.
- [[bug-categories]] — database bugs are a *category* (data integrity, schema, query performance) Mate's bug-categorization page also missed.
- [[integration-testing]] — DB testing often happens at the integration level (real DB, real schemas).
- [[security-testing]] — encryption, SQL injection overlap.
- [[performance-testing]] — query response time overlaps.

## Open threads

- **Object of testing axis update** — database testing is a real non-functional type Mate's axis 8 list omits. The wiki could surface this as a gap on [[object-of-testing]].
- **Database bug categories** — schema bugs, integrity bugs, slow-query bugs — not enumerated on [[bug-categories]].
- **ETL / data pipeline testing** — distinct from web-app DB testing; needs its own page when sourced.
- **Migration testing** (DB schema changes between versions) — major area Mate doesn't cover; needs its own page.
- **Tools** — DBeaver, Testcontainers, dbt, Great Expectations — defer.
