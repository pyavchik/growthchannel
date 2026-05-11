---
type: concept
tags: [reference, glossary, ui, bug-report, terminology]
sources: 1
updated: 2026-05-09
---

# UI Elements Glossary

Terminology for describing UI elements and user actions in [[bug-report|bug reports]] and test documentation. Using consistent vocabulary makes bugs faster to triage and reproduce. ([[sources/mate-academy-ui-elements-guide]])

## Action terms

What the user does to the UI.

| Term | Description | Platform |
|---|---|---|
| Click | Pressing and releasing a mouse button | Desktop |
| Tap | Touching and releasing on a touchscreen | Mobile / tablet |
| Press | Physically pushing a key on a keyboard | All |
| Hold | Pressing and holding an element | All |
| Type | Pressing keys to input text | All |
| Swipe | Moving a finger across a touchscreen without lifting | Touch |
| Pinch / spread | Using two fingers to zoom in or out | Touch |
| Drag & drop | Click, hold, move, release | Desktop / touch |
| Slide-down | Reveals special menus (e.g., notification shade on mobile) | Touch |
| Hover | Cursor over an element without clicking | Desktop |
| Double-click | Two clicks in rapid succession | Desktop |
| Long-press | Hold longer than a normal tap | Touch |
| Right-click / context menu | Secondary mouse button to open a menu | Desktop |
| Scroll | Move content up/down/sideways | All |

(Mate's source covers the first 9; the rest are common-knowledge additions flagged on [[sources/mate-academy-ui-elements-guide]] as a gap.)

## Identifier terms

Names for kinds of UI surfaces.

| Term | Description |
|---|---|
| **Field** | An input area where the user enters text or data on a form |
| **Dialogue** | A pop-up window that appears before/after an action, often modal |
| Panel | Groups related tools or controls (e.g., a toolbar) |
| Button | Executes an action when activated |
| Icon | Visual shortcut to an action |
| Tab | Groups actions or content under a common heading |

> ⚠️ Mate Academy's source has the *Field* and *Dialogue* descriptions misaligned — Mate's "Field" row reads "A pop-up window appearing to prompt user action," which is actually a Dialogue. The wiki uses the correct industry definitions above. See [[sources/mate-academy-ui-elements-guide]].

## Input elements

Where users put data in.

- **Checkbox** — independent on/off choice; multiple may be selected.
- **Radio button** — mutually exclusive choice from a group; exactly one selected.
- **Dropdown** — single selection from a collapsed list (also: select).
- **Button** — triggers an action.
- **Toggle (switch)** — on/off, often used for instant settings (no Save).
- **Date picker** — calendar UI for selecting a date.
- **Time picker** — UI for selecting a time.
- **Dialogue (pop-up)** — modal that interrupts flow to ask for input or confirmation.

## Field anatomy

The pieces that make up a single input field:

- **Label** — what the field is for (above or beside the input).
- **Placeholder text** — gray hint text inside the empty field; disappears when typing.
- **Helper text** — supplementary instruction shown below the field.
- **Error / validation message** — appears when input is invalid.
- **Field icons** — small icons inside or alongside the field (search magnifier, password eye, calendar).
- **Textarea** — a field that allows multiple lines.
- **Search field** — a field specifically for queries; usually has a search icon.

## Output elements

Where the system gives information back.

- **Alert** — high-attention message (often red/yellow) for warnings or errors.
- **Badge** — small numeric or status indicator on another element (e.g., notification count on a bell icon).
- **Charts** — visualizations of data (bar, pie, line, etc.).
- **Notification** — short message about a recent event (often dismissable, often appears top-right).
- **Tooltip** — short text on hover/focus that explains an element.
- **Progress bar** — visual indicator of completion.

## Navigation & structure

- **Navigation** — main menu structure (often the top bar of an app).
- **Burger menu** — three horizontal lines (☰) that opens a hidden menu, common on mobile.
- **Kebab menu** — three vertical dots (⋮) that opens contextual options.
- **Sidebar** — vertical panel on the side of the screen, often for navigation or filters.
- **Pagination** — controls for moving across pages of content (← 1 2 3 → ).
- **Breadcrumbs** — trail showing path through a hierarchy (`Home > Products > Shoes`).

## Container / layout elements

- **Slider** — UI control for selecting a value within a range by dragging.
- **Tags / chips** — small labels representing a property, filter, or selection.
- **Image carousel** — scrollable/cyclable horizontal series of images.
- **Form** — a grouped set of fields submitted together.
- **Card** — a self-contained block of content with a consistent layout, typically used in lists/grids.

## Why this glossary matters

When a bug report says "the dropdown didn't close after selection," the developer knows exactly what to inspect. When it says "the thing that opens with the arrow didn't go away when I picked something," everyone wastes time on terminology before they can even look at the bug. Vocabulary discipline is one of the cheapest senior-level wins in QA documentation.

## Related

- [[bug-report]] — where this terminology gets used.
- [[gui-testing]] — testing the visual layer of these elements.
- [[usability-testing]] — tests how well these elements *work* for users.

## Open threads

- **Accessibility terminology** (focus state, ARIA roles, screen-reader labels, keyboard navigation order) — major missing area, important for senior QA in 2026.
- **Mobile-specific patterns** (bottom sheet, action sheet, tab bar, FAB) — Mate's lens is web-centric. Worth adding when a mobile-focused source is ingested.
- **Design-system-specific terminology** (Material's "elevation," Apple HIG's "destructive action," etc.) — context-dependent; defer.
