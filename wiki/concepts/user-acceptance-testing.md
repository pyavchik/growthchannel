---
type: concept
tags: [fundamentals, testing-types, levels, release]
sources: 1
updated: 2026-05-09
---

# User Acceptance Testing (UAT)

The **last stage** of the testing process. Validates the product against **end-user requirements and accuracy** to decide whether it's ready for release. ([[sources/mate-academy-levels-of-testing]])

UAT focuses on **general system quality**: content, UI, performance, fitness-for-purpose — *not* on finding new defects. By the time UAT runs, defects should mostly have been caught at lower levels.

## Position in the lifecycle

UAT is the **release gate** more than a defect-finding stage. It answers: *does this product, as built, actually serve the user need we set out to address?* That's a validation question (compare to verification, which earlier levels handle).

## Alpha and beta testing

UAT may be followed by:

### Alpha testing

> Testing the product by a *limited number of people, sometimes even by team members, but not by the development team members*.

In other words: people who know the company but didn't build the feature. Internal employees acting as users.

### Beta testing

> Performed by a *limited number of end users who signed up for the beta testing program*.

External users, opt-in. Real users in real conditions, but with the understanding that the software is pre-release.

> The meaning of alpha and beta testing might differ depending on the team. ([[sources/mate-academy-levels-of-testing]])

This caveat is honest: the alpha/beta distinction is conventional, not standardized. Some teams use the terms exactly as above; some flip them; some skip alpha entirely; some run beta as "early access" indefinitely.

## Why UAT matters separately from system testing

[[system-testing]] checks the product against the *specification*. UAT checks the product against the *user need*. The two can diverge — a system that perfectly meets a flawed spec will pass system testing and fail UAT. Catching that gap before release is UAT's whole point.

## Open threads

- Some sources split this level into **User Acceptance** (UAT, business-fitness) and **Operational Acceptance** (OAT, ops-readiness: backups, monitoring, runbooks). Mate Academy folds them together. Note when an ISTQB or distinct source separates them.
- The relationship to **release decision-making** is the natural bridge to [[stakeholder]] and [[software-testing-goals]] goal #4 ("help management make decisions: are we ready to release?").

## Related

- [[testing-levels]] — parent axis; level 4.
- [[system-testing]] — the level below; UAT assumes the system already works.
- [[stakeholder]] — UAT typically involves stakeholders directly.
- [[software-testing-goals]] — release-decision support is a stated goal of testing.
