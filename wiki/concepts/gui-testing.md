---
type: concept
tags: [fundamentals, testing-types, non-functional, ui]
sources: 1
updated: 2026-05-09
---

# GUI Testing

Testing that **all interface elements look correct** according to the design — free of visual bugs. ([[sources/mate-academy-by-object-of-testing]])

## Common visual bugs

- Broken images (failing to load).
- Incorrectly sized elements (too large/small, inconsistent layout).
- Overlapping elements making others unclickable.

## "Interface" is broader than "GUI"

Mate Academy makes a useful point: an interface is just **the point where information enters the system**. GUI is one type:

- **Command line interface (CLI)** — data via command line.
- **Voice interface** — data via speech (Alexa, Siri).
- **Hardware interface** — interaction with physical devices.
- **GUI (Graphical User Interface)** — buttons, menus, text fields.

Each has its own testing concerns. GUI testing is the most common but not the only kind of interface testing.

## Basic GUI testing

> Means checking that all elements are positioned properly and don't obstruct each other. To do it well, however, you should know the requirements and have reference designs to compare with. ([[sources/mate-academy-by-object-of-testing]])

In practice, modern GUI testing increasingly relies on **visual regression** tooling — tools that take screenshots and diff them against a baseline:

- Percy
- Applitools
- Chromatic (Storybook)
- Playwright's built-in screenshot diffing

Mate doesn't mention these — significant gap.

## GUI vs Usability

GUI testing checks the *visual layer* — does it look right? [[usability-testing]] checks the *experience* — does it work for users? They're related but distinct: a button can render perfectly (passes GUI) and still be in the wrong place for the workflow (fails usability).

## Related

- [[usability-testing]] — adjacent; covers UX rather than UI.
- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.

## Open threads

- Visual regression tooling (Percy, Applitools, Chromatic) — Mate doesn't cover; common in modern QA.
- Accessibility testing (WCAG, screen readers) is a relative of GUI testing that Mate doesn't address — major gap.
