---
type: concept
tags: [fundamentals, decomposition, test-design, test-organization, planning]
sources: 1
updated: 2026-05-09
---

# Decomposition

The activity of **breaking a product into logical blocks for testing** — typically a tree of folders or sections, one per chunk of functionality. ([[sources/mate-academy-decomposition]])

> The primary objective of decomposition is to break down the website into logical blocks — conducive to testing.

Decomposition sits **between** observing the product and writing tests for it. You can't write good test cases without first knowing what units they should target; decomposition is what defines those units.

## The mirror principle

A good decomposition **mirrors the product structure**. A web app with `/login`, `/dashboard`, `/settings` decomposes into three top-level folders. Each folder contains tests for that page.

When the product gains a new feature (say, "like/dislike"), the decomposition gains a new folder. When pages have sub-pages, the decomposition has sub-folders. The shape stays parallel.

## Mate's worked example

A static page with two columns ("Top read", "New"):

```
product/
├── top-read/
└── new/
```

Add registration, login, and like/dislike:

```
product/
├── top-read/
│   └── like-dislike/
├── new/
│   └── like-dislike/
├── registration/
└── login/
```

(Sub-folder placement depends on whether like/dislike is a per-section or global feature.)

## Key recommendations

### Avoid naming blocks with data names that change

Don't name a folder "Top 10 JavaScript Courses Spring 2026." The list changes; the folder doesn't. Name it "Course list" or "Featured courses" — names that survive content updates.

This is a senior-level naming-stability point: structural names beat content names.

### Each new page = a new decomposition level

Pages are the natural unit of decomposition for web apps. Adding a page should always correspond to adding a folder; this keeps the structure predictable for reviewers.

### Steer clear of unnecessary details

Decomposition is a tree, not a list. Avoid splitting a section into sub-folders unless there's testing value in the split. Over-decomposition is as bad as under-decomposition.

### Build for reusability

Test structure should be reusable across releases. If your decomposition forces rewrites every sprint, it's wrong.

## Beyond Mate's web framing

The "page = folder" rule is web-centric. For other product types:

- **API** — decompose by endpoint, then by HTTP method, then by response code class.
- **Mobile app** — by screen and navigation flow, sometimes by platform variations.
- **Distributed system / microservices** — by service, then by boundary (HTTP, queue, DB).
- **Embedded / hardware** — by component or feature module, often crossing the firmware/software boundary.

The principle holds: decomposition mirrors the product's natural seams.

## Decomposition in practice

Output of decomposition is usually one of:

- A folder structure in a test management tool (TestRail, Zephyr, Xray).
- A folder structure in source control for automated tests (`tests/login/`, `tests/checkout/`).
- A **mind map** — visual tree representation; some teams prefer this for early-stage decomposition before formalizing into folders.
- An outline document — bullet hierarchy that later becomes folders.

## When decomposition gets stale

Real products evolve in ways that can break decomposition:

- **Refactors** that combine or split features.
- **Renames** at the product level (the "Profile" page becomes "Account").
- **New cross-cutting features** (search, notifications) that don't fit into the page-mirror tree.

A senior tester revisits decomposition periodically — not on every change, but enough that the tree stays a useful map of the product. (Mate doesn't address this; flagged as an open thread.)

## Related

- [[software-testing]] — decomposition is a planning step within the broader testing activity.
- [[bug-report]] — the "Where did it happen?" field of a bug report is, effectively, a path through the decomposition tree.
- [[ui-elements-glossary]] — vocabulary used inside decomposed sections to describe what's there.

## Open threads

- **Checklist** — now sourced. See [[checklist]] — the lighter cousin of [[test-case]], with high-level / low-level granularity. The forecast paid off: the URL slug `checklist-decomposition` correctly predicted the relationship.
- **Test cases**, **test plan** as higher-level artifacts — also likely future lessons.
- **Mind mapping** as a decomposition tool — common in practice, missing here.
- **Test-design techniques** — now sourced. Decomposition produces *what* to test; [[test-design]] (and per-technique pages) produces *which inputs* per case.
- **When to redecompose** — practical senior question; Mate silent.
