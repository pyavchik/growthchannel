---
type: concept
tags: [fundamentals, testing-types, non-functional, ux]
sources: 1
updated: 2026-05-09
---

# Usability Testing

Testing **how easy and pleasant** it is to use a product. ([[sources/mate-academy-by-object-of-testing]])

> A product may be convenient to use but have a poor interface, or vice versa.

Maps to the **Usability** characteristic in [[entities/iso-9126|ISO 9126]] / [[entities/iso-iec-25010|ISO/IEC 25010]] (see [[software-quality-characteristics]]).

## What gets checked

- Are all design elements consistent in style?
- Can users solve their problem with minimal steps?
- Are there unwanted horizontal scrolls?
- Are there hints / tooltips where users would need them?
- How comfortable, intuitive, and visually appealing is it?

> If you join a team and feel pain or discomfort while using the product, the end users will likely feel the same. ([[sources/mate-academy-by-object-of-testing]])

This is one of the source's strongest senior-level points — usability is often subjective, and a tester's *firsthand discomfort* is genuine signal.

## UI vs UX

The two terms are constantly conflated. The crisp distinction:

- **UI (User Interface)** — how visually appealing the product is. The look.
- **UX (User Experience)** — how convenient and intuitive it is to use. The feel.

> If you run an A/B test with a new homepage design and clicks increase but purchases decrease — the new UI may look better, while the UX became worse and less intuitive. ([[sources/mate-academy-by-object-of-testing]])

A product can have great UI and bad UX (pretty but confusing) or bad UI and great UX (ugly but functional — Mate's example: old government/university websites). [[gui-testing]] is closer to UI testing; usability testing tests UX.

## A/B testing

Frequently used during usability work, but a much broader technique:

> New functionality is shown only to half of users (randomly selected when connecting to the product), and the results of both groups (old design vs new design) are compared to decide whether to keep or replace the design or functionality.

A/B testing is **product experimentation** more than QA — it's how teams decide between two valid designs by measuring real user behavior. Most modern A/B tests aren't usability per se; they're conversion/engagement experiments.

(Worth its own concept page once a real A/B-testing source is ingested.)

## Related

- [[gui-testing]] — adjacent; covers the visual layer specifically.
- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
- [[software-quality-characteristics]] — Usability is a top-level characteristic in 9126/25010.

## Open threads

- A/B testing deserves its own page once a dedicated source is ingested.
- Modern usability frameworks (Nielsen's heuristics, accessibility/WCAG) — Mate doesn't mention; major gap.
- The Instagram example as "great usability" is contested in 2026 — Instagram is widely criticized for dark patterns. Cosmetic flag.
