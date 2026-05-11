# UI Elements Checklist

> Visual / interaction sanity check for any web UI. Pair with the GUI section of `web-app.md`. Vocabulary from `wiki/concepts/ui-elements-glossary.md` — use these terms in bug reports.

## Action terms (verbs to use in bug reports)

| Action | Use when |
|---|---|
| Click | Mouse on desktop |
| Tap | Touch on mobile/tablet |
| Press | Keyboard keys |
| Hold | Press and hold |
| Type | Enter text |
| Hover | Cursor over (no click) |
| Double-click | Two clicks fast |
| Long-press | Hold longer than tap |
| Right-click | Secondary mouse / context menu |
| Swipe | Finger across touchscreen |
| Pinch / spread | Two-finger zoom |
| Drag & drop | Click, hold, move, release |
| Scroll | Move content |

## Element checks

### Buttons

- [ ] Visible label.
- [ ] Standard size and shape across the app.
- [ ] Hover state visible (desktop).
- [ ] Pressed/active state visible.
- [ ] Disabled state visually distinct.
- [ ] Loading state when async.
- [ ] Keyboard-accessible (Enter / Space activates).
- [ ] Focus ring visible.

### Form fields

- [ ] **Label** present and visible (not just placeholder).
- [ ] **Placeholder** is hint, not value (clears on focus).
- [ ] **Helper text** below where appropriate.
- [ ] **Error message** appears inline; references the field by name.
- [ ] Field icon (search magnifier, password eye) functional.
- [ ] Tab order logical.
- [ ] Autocomplete / autofill works.
- [ ] Paste works (and is blocked where intentional, e.g., password confirm).

### Checkboxes / radio buttons / toggles

- [ ] **Checkbox** — independent, multiple selectable.
- [ ] **Radio button** — mutually exclusive within a group.
- [ ] **Toggle** — instant effect (no Save needed).
- [ ] Click target large enough on mobile (44×44 px iOS / 48×48 dp Android).

### Dropdowns / pickers

- [ ] All values visible without truncation.
- [ ] Search-within-dropdown if list is long.
- [ ] Date picker handles month/year navigation, leap years.
- [ ] Time picker handles 12 vs 24-hour locale.
- [ ] Dropdown closes on outside click.

### Dialogs / modals / pop-ups

- [ ] Modal dims background.
- [ ] Cancel / close (X) always works.
- [ ] Esc key closes.
- [ ] Focus trapped inside modal.
- [ ] On close, focus returns to triggering element.

### Navigation

- [ ] Top nav visible on every page.
- [ ] Burger menu (☰) on mobile.
- [ ] Kebab menu (⋮) for contextual options.
- [ ] Breadcrumbs reflect current path.
- [ ] Pagination works (page numbers, prev/next, jump-to).
- [ ] Active nav state visible.

### Output elements

- [ ] **Alerts** prominent for errors/warnings.
- [ ] **Notifications** dismissable.
- [ ] **Tooltips** on hover/focus.
- [ ] **Progress bars** reflect actual progress (not fake).
- [ ] **Badges** for counts (notification dots, cart count).

### Cards / lists / tables

- [ ] Empty state displayed when no data ("No results yet").
- [ ] Loading state displayed when fetching.
- [ ] Error state displayed on fetch failure.
- [ ] Sort and filter functional.
- [ ] Long rows / cards don't overflow.

### Visual checks (GUI bugs)

- [ ] No broken images (404 / not loading).
- [ ] Elements not overlapping.
- [ ] Elements not extending beyond viewport.
- [ ] No horizontal scroll on standard widths.
- [ ] No layout shift after load (CLS).
- [ ] Fonts load (no flash of invisible text).
- [ ] Icons render (no missing-glyph squares).
