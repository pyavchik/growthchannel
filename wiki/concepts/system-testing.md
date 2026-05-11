---
type: concept
tags: [fundamentals, testing-types, levels]
sources: 1
updated: 2026-05-09
---

# System Testing

Testing of the **complete integrated system** as a whole. Verifies compliance with specified **functional and technical requirements** and **quality standards**. ([[sources/mate-academy-levels-of-testing]])

> System testing should be performed in an environment as close as possible to the actual environment (production).

## What it does

- Tests the product as users will actually experience it — fully assembled, on production-like infrastructure.
- Catches **emergent behavior** that lower levels can't see: state across requests, performance under load, deployment configuration, multi-service interactions, observability.
- "All testing activities known to you are performed — both **manual and automated**."

## What "production-like environment" means

A staging environment that mirrors prod in the dimensions that matter: same OS, same DB engine and version, same orchestration (Kubernetes config, network policies), realistic data volume, similar traffic patterns. The closer to prod, the more bugs surface; the further from prod, the cheaper to maintain. Senior judgment lives in this trade-off.

## What gets tested at this level

- Full user flows end-to-end (signup → use → cancel).
- Cross-cutting [[software-quality-characteristics]]: performance, security, reliability, usability — these can only be assessed at the system level.
- Configuration: feature flags, environment variables, secrets management.
- Deployment: rollouts, rollbacks, migrations, zero-downtime guarantees.

## Why it matters

This is the last level *before* the user touches the product (UAT is technically next, but UAT is closer to validation than to defect-finding). System testing is where you discover that the architecture diagram doesn't match the running system.

## Related

- [[testing-levels]] — parent axis; level 3.
- [[integration-testing]] — the level below; system testing assumes integration already works.
- [[user-acceptance-testing]] — the level above; UAT validates fitness-for-purpose, system testing validates implementation.
- [[software-quality-characteristics]] — system testing is where the non-functional characteristics get measured.
