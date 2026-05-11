# Web App Testing Checklist — 6 domains

> Use this as a starting point for any web app. Pair with `02-decomposition.md` (which areas) and `wiki/concepts/checklist.md` (high-level vs low-level granularity). Items below are **low-level** ones drawn from Mate's *Test Checklist* lesson plus senior additions.

> ⚠️ **Customize per project.** Drop items that don't apply; add items specific to your product (payments, integrations, regulatory). The senior signal is judgment about *what to keep*, not coverage for its own sake.

---

## 1. Functional testing

- [ ] All mandatory fields validated.
- [ ] Asterisk shown on mandatory fields.
- [ ] Optional fields don't show error messages when empty.
- [ ] Numeric fields reject letters; letter-only fields reject digits.
- [ ] Negative numbers handled (where allowed).
- [ ] **Division by zero** handled in calculations.
- [ ] Max field length doesn't truncate; pop-up confirms limit.
- [ ] Confirmation message on update / delete operations.
- [ ] Special characters in input fields don't break the form.
- [ ] Timeout / session expiry handled.
- [ ] Sorting works (ascending / descending).
- [ ] All buttons functional and visually responsive on click.
- [ ] All redirects correct (login → dashboard, logout → home, etc.).
- [ ] Error pages: 404, 500, network failure, expired session.
- [ ] File upload works for all expected types and sizes.
- [ ] File download works; correct file is delivered.
- [ ] Email functionality (confirmations, notifications, password reset).
- [ ] JavaScript works across browsers.
- [ ] Cookie deletion handled (during session and after).
- [ ] Combo / list box data sorted as designed.
- [ ] Leap years handled (Feb 29 inputs).

## 2. Usability testing

- [ ] Spelling and grammar correct site-wide.
- [ ] Fonts and font sizes per design.
- [ ] Text alignment consistent.
- [ ] Error messages match the field they refer to.
- [ ] Tooltips present where needed.
- [ ] Field labels and placeholders distinct (placeholder is hint, not value).
- [ ] Spacing consistent between labels, columns, rows.
- [ ] Buttons standard format and size.
- [ ] Home / logo links present on every page.
- [ ] Disabled fields visually distinct (grayed out).
- [ ] No broken links (404 on click).
- [ ] No broken / missing images.
- [ ] Confirmation messages on update / delete.
- [ ] Site usable at multiple resolutions (1920×1080, 1366×768, 768×1024).
- [ ] Frustration test: complete a primary flow without consulting docs.
- [ ] All tabs / accordions / modals work properly.
- [ ] Scroll bars appear only when needed.
- [ ] Form data preserved on validation error.
- [ ] Page titles present and meaningful.
- [ ] **Keyboard-only operation** — every flow completable via keyboard.
- [ ] Tab order is logical.

## 3. Compatibility testing

> **Test by browser engine** ([wiki/entities/browser-rendering-engines](../wiki/entities/browser-rendering-engines.md)) — one per engine covers the family.

- [ ] **Chrome** (Blink) — default desktop.
- [ ] **Firefox** (Gecko) — alternative desktop.
- [ ] **Safari** (WebKit) — macOS desktop + all iOS browsers.
- [ ] Edge / Opera (Blink) — spot-check if user analytics show usage.
- [ ] HTML rendering correct across engines.
- [ ] Images display correctly across browsers.
- [ ] Fonts render correctly (web fonts loaded, fallbacks).
- [ ] JavaScript executes correctly on all engines.
- [ ] Animated GIFs / videos play across browsers.
- [ ] Mobile breakpoints work (test ≤ 480px, 768px, 1024px+).
- [ ] **iOS Safari** specifically (different from desktop Safari for some quirks).
- [ ] **Android Chrome** specifically.
- [ ] Touch gestures (tap, swipe, pinch) work on mobile.

For complex matrices (5+ browsers × 4+ OSes × 3+ devices), reduce via [pairwise-testing](../wiki/concepts/pairwise-testing.md).

## 4. Database testing

> Often handled by developers, but senior QA in data-heavy products tests the DB directly. See `wiki/concepts/database-testing.md`.

- [ ] DB name matches spec.
- [ ] Tables, columns, types, defaults match spec.
- [ ] Column nullability correct.
- [ ] Primary and foreign keys defined correctly.
- [ ] DB names of QA / UAT / production are unique.
- [ ] Stored procedure parameters correct (count, names, types).
- [ ] Stored procedures handle missing parameters gracefully.
- [ ] Insert / update / delete operations succeed.
- [ ] Frontend ↔ backend data parity.
- [ ] Field length matches between back- and frontend.
- [ ] Encrypted data stored encrypted.
- [ ] DB size and query response time acceptable.
- [ ] Invalid data rejected by validation.

## 5. Security testing

> See `wiki/concepts/security-testing.md` and `wiki/concepts/permission-testing.md`. Modern reference: **OWASP Top 10**.

- [ ] HTTPS / TLS on **all** pages (not just sensitive ones).
- [ ] Sensitive data (passwords, credit cards) submitted only via HTTPS.
- [ ] Sensitive data displayed encrypted / masked where appropriate.
- [ ] Password rules enforced (length, complexity, on registration / forgot / change).
- [ ] Error messages don't reveal sensitive data ("user not found" vs "incorrect password" — pick one).
- [ ] Unauthenticated / expired sessions cannot navigate authenticated pages.
- [ ] Account locks after multiple wrong passwords.
- [ ] Cookies don't store passwords.
- [ ] Errors don't reveal app/server/DB info (stack traces, paths, queries).
- [ ] **SQL injection** immunity tested (single quotes, `OR 1=1`, etc.).
- [ ] **XSS** immunity tested (`<script>alert(1)</script>` in every input).
- [ ] **CSRF** tokens on state-changing requests.
- [ ] **Authorization matrix** verified — see `wiki/concepts/permission-testing.md`:
  - [ ] Anonymous can't access authenticated content.
  - [ ] User A can't access User B's data (IDOR).
  - [ ] Regular user can't access admin endpoints (vertical escalation).
- [ ] Role permissions enforced server-side, not just client-side.
- [ ] Important operations written to log files; data is traceable.
- [ ] **OWASP Top 10** checked against the latest list.

## 6. Performance testing

> See `wiki/concepts/performance-testing.md`. Tools: [JMeter](../wiki/entities/jmeter.md), [LoadRunner](../wiki/entities/loadrunner.md), [NeoLoad](../wiki/entities/neoload.md), k6, Locust.

- [ ] Page load time under [target ms] at p50.
- [ ] p95 page load time under [target ms].
- [ ] Time-to-interactive under [target ms].
- [ ] **Load test** (Mate) — system stable at near-peak load.
- [ ] **Stress test** — system fails gracefully past peak.
- [ ] **Volume test** — DB performance with realistic data volume.
- [ ] **Spike test** — system handles sudden surge.
- [ ] **Endurance / soak test** (senior add) — sustained load over hours catches memory leaks.
- [ ] **Scalability test** (senior add) — adding resources improves performance ~linearly.
- [ ] Concurrent user limit handled gracefully (not silent corruption).
- [ ] Bottlenecks identified (app, DB, network, CDN).
- [ ] Performance hasn't regressed vs prior release.
- [ ] Critical user journeys budgeted with explicit thresholds.

---

## Senior addition: Localization & Accessibility (skip if not applicable)

### Localization

- [ ] All UI strings translated (no English bleed-through).
- [ ] Currency, date, time formatted for locale.
- [ ] Right-to-left languages render correctly.
- [ ] Long translations don't break layout (German, Russian often longest).

### Accessibility

- [ ] **WCAG 2.1 AA** — minimum target for most products.
- [ ] All interactive elements keyboard-accessible.
- [ ] Focus visible on all interactive elements.
- [ ] Screen reader navigates correctly (test with NVDA / VoiceOver).
- [ ] Color contrast meets 4.5:1 for body text.
- [ ] Form fields have associated labels.
- [ ] Images have alt text.
- [ ] Page has logical heading structure (h1 → h2 → h3).

---

## Done checklist for the cycle

- [ ] All applicable items above checked.
- [ ] Items not applicable explicitly noted (don't silently skip).
- [ ] Failing checks filed as bug reports in `bug-reports/`.
- [ ] Cycle report (`04-test-cycle-report.md`) updated with category breakdown.
