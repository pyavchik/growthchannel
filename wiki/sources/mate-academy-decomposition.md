---
type: source
tags: [interview, fundamentals, mate-academy, decomposition, test-design, test-organization]
url: https://mate.academy/en/study/qa/qa-manual/checklist-decomposition?learnItemsFilter=Theory&section=theory&theoryId=949
ingested: 2026-05-09
---

# Mate Academy — Decomposition (theory)

The single theory page of the **Decomposition** lesson. The URL slug is `checklist-decomposition`, hinting that Mate sees decomposition as the foundation for checklists / test cases (probably covered in a later lesson). Lesson sidebar has only 2 items: Theory (this page) + Useful links.

## Core idea

> The primary objective of decomposition is to break down the website into logical blocks — conducive to testing.

Decomposition is the **organizing activity** between *seeing the product* and *writing tests for it*. You walk through the product and carve it into a tree of folders/sections; tests later go into the appropriate folder.

## Mate's worked example

Imagine a product as a single static page with two columns: "Top read" and "New" publications.

→ Decompose into **two folders**, one per column. Test cases for each section live in that folder.

Now expand: add registration, login, and like/dislike functionality.

→ The decomposition gets new folders and sub-folders for those features.

The decomposition tree grows with the product, but the structure stays *parallel* to the product structure.

## Key recommendations (verbatim)

> Key recommendations for decomposition:
>
> - **Avoid naming blocks with data names that are prone to change**, such as product titles, course names, article titles, etc.
> - **Each new page corresponds to a new level of decomposition (folder).**
> - **Steer clear of unnecessary details.**
> - **Develop tests and decomposition in a manner conducive to reusability.**

## Resources

- **Lesson presentation** (Google Slides): https://docs.google.com/presentation/d/1nU2lr57dOk4Jn_lIBkfFkU7ECDaBUQCbNz9zTre5l0o/edit?usp=sharing

## Quotes worth keeping

> The primary objective of decomposition is to break down the website into logical blocks — conducive to testing.

> Avoid naming blocks with data names that are prone to change.

> Each new page corresponds to a new level of decomposition (folder).

## Open questions / gaps to chase

- Mate's example is web-centric (folders correspond to pages). Decomposition for an API, mobile app, or distributed system uses different organizing principles (endpoints, screens, services). Worth flagging.
- The lesson hints at, but doesn't explicitly state, the **mirror principle**: the test structure should mirror the product structure. Worth making explicit.
- "Avoid data names that change" is a senior-level naming-stability point — worth elevating.
- Several adjacent test-design topics are missing:
  - **Checklist** as an artifact (referenced by the URL slug but not defined here).
  - **Test cases** as an artifact.
  - **Test plan** as a higher-level artifact.
  - **Mind maps** as a decomposition tool (some teams use these instead of folders).
- The relationship between decomposition and **equivalence partitioning** / **test-design techniques** — Mate hinted at "test design techniques" earlier ([[concepts/compatibility-testing]]) but hasn't covered them yet.
- **When to redecompose** — a real senior question. As products evolve, decomposition trees can grow obsolete. Mate doesn't address.
