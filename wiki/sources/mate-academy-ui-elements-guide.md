---
type: source
tags: [interview, fundamentals, mate-academy, bug-report, ui, glossary]
url: https://mate.academy/en/study/qa/qa-manual/bug-reports?learnItemsFilter=Theory&section=theory&theoryId=8456
ingested: 2026-05-09
---

# Mate Academy — UI Element Guide (theory)

Second theory page of the **What is a Bug Report** lesson. A vocabulary/terminology reference for describing UI elements and actions in [[bug-report|bug reports]] and test documentation.

> Throughout this course, we'll need to accurately describe interface elements and their interactions in test documentation. Hence, we should master the terminology for UI elements and actions.

## Standard UI Terminology — Action Terms

| Term | Description |
|---|---|
| Click | Pressing and releasing a mouse button (desktop) |
| Tap | Touching and releasing on a touchscreen (mobile/tablet) |
| Press | Physically pushing a button on a keyboard |
| Hold | Pressing and holding a UI element such as buttons |
| Type | Pressing keys to input text |
| Swipe | Moving a finger across a touchscreen without lifting |
| Pinch / spread | Using two fingers to zoom in or out on a touch surface |
| Drag&Drop | Moving items by clicking, holding, and dragging them |
| Slide-down | Used to reveal special menus |

## Standard UI Terminology — Identifier Terms (as Mate gives them)

| Term | Description (per Mate) |
|---|---|
| **Field** | "A pop-up window appearing to prompt user action" |
| **Dialogue** | "A pop-up window that appears before/after an action" |
| Panel | Groups related tools or controls, like a toolbar |
| Button | Executes an action when activated |
| Icon | Represents a shortcut to an action |
| Tab | Groups actions or content under a common heading |

> ⚠️ **Definition error in the source.** Mate Academy's row for **Field** says "A pop-up window appearing to prompt user action" — that description is clearly meant for **Dialogue** (or possibly for a generic Modal). A *field* is a text input area on a form. Mate appears to have copy-pasted/misaligned rows in their identifier table. The wiki's glossary page uses the correct industry definition for "Field."

## Common Input Elements (illustrated, no text descriptions on the source)

Mate shows visuals for: Checkbox, Radio Button, Dropdown, Button, Toggle, Date picker, Time picker, Dialogue (pop-up).

## Fields (illustrated)

Mate shows visuals for: Field, Search field, Label, Placeholder text, Helper text, Error/validation message, Textarea, Field icons.

## Common Output Elements (illustrated)

Mate shows visuals for: Alert, Badge, Charts.

## Other Common Elements (illustrated)

Mate shows visuals for: Navigation, Burger menu, Kebab menu, Sidebar, Pagination, Breadcrumbs, Tooltip, Progress bar, Slider, Notification, Tags/chips, Image carousel, Form, Card.

## Quotes worth keeping

> Throughout this course, we'll need to accurately describe interface elements and their interactions in test documentation.

## Open questions / gaps to chase

- Mate gives only visual definitions for input/output/other elements (no text descriptions). The wiki's glossary page fills in standard text definitions, drawn from general UI/UX terminology.
- The Field/Dialogue row mix-up is a quality issue worth noting if a senior interview goes deep on terminology.
- Common gestures missing from Mate: **double-click**, **long-press**, **right-click / context menu**, **scroll**, **hover** (no equivalent on touch). Worth adding to the glossary.
- Accessibility-relevant elements missing: **focus state**, **ARIA roles**, **screen-reader labels** — Mate doesn't address. Major gap for senior QA.
