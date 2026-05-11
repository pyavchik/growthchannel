---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-09
---

# Sanity Testing

A narrow, focused test pass on a new build that verifies **the specific functionality just changed actually works**. ([[sources/mate-academy-related-to-changes]])

> Performed after receiving a new build. The goal is to determine that the proposed functionality works as expected. If the sanity test fails, the build is rejected to save the time and costs of more precise testing.

> The definition of sanity may vary depending on the source and company. ([[sources/mate-academy-related-to-changes]])

## Properties

- **Narrow and shallow.** Focused on the changed area, not the whole product.
- **Performed after [[smoke-testing|smoke]]** (or sometimes instead of it).
- **Performed before [[regression-testing|regression]].**
- **Fail-fast.** A failing sanity test rejects the build immediately — saves time before running expensive regression suites.

## Smoke vs sanity (cleaned up)

| Property | Smoke | Sanity |
|---|---|---|
| Scope | Whole product | Just the changed area |
| Depth | Shallow | Shallow |
| Goal | Build is *deployable* | Change is *intact* |
| Cadence | Every build | Every build that contains a relevant change |

## ⚠️ Mate Academy claim flagged

> Mate Academy claims: "**Sanity tests cannot be automated** as they always have different tests on various parts of the product."

This is **wrong** as stated. Sanity tests are absolutely automatable — modern CI pipelines often run a sanity subset automatically against the changed module. The claim seems to confuse "sanity testing" with "exploratory/ad-hoc testing." A senior interviewer asking "what's automatable in your pipeline?" expects sanity to be on the list.

The defensible version of the claim: *because sanity scope shifts with each change, you may not have a permanent fixed sanity suite — but the individual tests are usually drawn from the existing automated test base, not hand-executed.*

## Related

- [[change-related-testing]] — parent axis.
- [[smoke-testing]] — runs first, broader scope.
- [[regression-testing]] — runs after sanity.
- [[testing-types]] — grandparent umbrella.
