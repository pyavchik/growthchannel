---
type: source
tags: [interview, fundamentals, mate-academy, checklist, test-design, database, performance]
url: https://mate.academy/en/study/qa/qa-manual/qa-checklist?learnItemsFilter=Theory&section=theory&theoryId=3223
ingested: 2026-05-09
---

# Mate Academy — Test Checklist (theory)

The single content theory page of the **Test Checklist** lesson. Sidebar: this page (Theory) + Useful links.

## Definition

> Outside of testing, a checklist could be a list of items to note, check, remember… but QA-wise, it's a **set of rules or criteria, against which we test a product**.

Two granularity levels:

- **High-level** — "Don't forget to check" / "Check this and that."
- **Low-level** — testing priorities, specific test steps.

This **resolves the open forecast** from [[concepts/decomposition]] (whose URL slug `checklist-decomposition` predicted this lesson would come).

## A web application checklist — six sections

Mate organizes the checklist by testing domain:

1. Functional testing
2. Usability testing
3. Compatibility testing
4. **Database testing** *(new domain — wiki hasn't covered this before)*
5. Security testing
6. Performance testing

Each section is a list of low-level checks. Worth noting examples per domain (selected highlights):

### Functional testing checks

- All mandatory fields validated.
- Asterisk on mandatory fields.
- Numeric fields reject letters.
- Negative numbers handled if allowed.
- **Division by zero handled** (calculations).
- Max field length doesn't truncate.
- Confirmation message on update/delete.
- Special characters in input fields.
- Timeout functionality.
- Sorting functionality.
- All buttons functional.
- JavaScript across browsers (Edge, Firefox, Chrome, Safari, Opera).
- Behavior when cookies are deleted (during / after session).
- Combo/list box data sorted chronologically.

External: Mate links a [Google Sheets registration-form checklist](https://docs.google.com/spreadsheets/d/1S_al3RELhNMs5BWLJJ3cmXLEycnftkxjsPag2kUL884/edit#gid=509807630) as a high-level example.

### Usability testing checks

- Spelling/grammar correct.
- Fonts per requirements.
- Text alignment.
- Tooltips on every field.
- Buttons standard format/size.
- Home links on every page.
- Disabled fields grayed out.
- No broken links/images.
- **Keyboard-only operation** for all fields and buttons.
- Multiple resolutions (640×480, 800×600).

### Compatibility testing checks

- Cross-browser (Edge, Firefox, Chrome, Safari, Opera).
- HTML version compatibility.
- Images, fonts, JavaScript, GIFs across browsers.

### Database testing checks (NEW domain)

> Back-end records are tested and inserted via web or desktop apps. The data displayed in the web app should match the data stored in the database, which is why these tests are usually **handled by developers**.

To create scenarios, testers must:

- Understand functional requirements, business logic, app flow, DB design.
- Understand which actions trigger stored procedures.
- Identify tables affected by DML operations (insert/update/delete).

Sample low-level checks:

- DB name matches spec.
- Tables, columns, types, defaults match spec.
- Column null-ability.
- Primary and foreign keys.
- Stored procedure parameters (count, names, types, required).
- Stored procedures with sample input data and SQL queries.
- DML operations (insert/update/delete) succeed.
- Field length matches between back- and frontend.
- DB names of QA / UAT / production are unique.
- Encrypted data verified.
- DB size and query response time.
- Frontend ↔ backend data parity.
- Invalid data rejected by DB validation.

### Security testing checks

- HTTPS / SSL on pages with sensitive data (passwords, credit cards, security answers).
- Important data displayed encrypted.
- Password rules on registration / forgot / change password.
- Error messages don't display sensitive data.
- Unauthenticated / expired-session users blocked.
- Account locks after multiple wrong passwords.
- Cookies don't store passwords.
- Errors don't reveal app/server/DB info.
- **Immunity against SQL injection.**
- User role permissions enforced (e.g., requester can't access admin).
- Important operations logged.

### Performance testing checks

- Performance, stability, scalability under different loads.
- Architecture supports peak users.
- Optimal configuration sizing.
- Bottleneck identification (app + infrastructure).
- New version doesn't degrade response time.
- Hardware/product handles projected load volumes.

> Performance testing must be **automated** — manual is impractical due to:
>
> - Resource intensity.
> - Inability to act simultaneously.
> - Proper system monitoring isn't viable.
> - Repetitive tasks are difficult.

## NEW: Performance testing tools named

Six tools listed:

- **Apache JMeter**
- **LoadRunner**
- **Silk Performer**
- **Rational Performance Tester**
- **WAPT**
- **NeoLoad**

(Resolves the open thread on [[concepts/performance-testing]] which had JMeter / k6 / Locust / Gatling as forecasts.)

## Quotes worth keeping

> A checklist is a set of rules or criteria, against which we test a product.

> [Performance testing] only viable option here is automation.

## Open questions / gaps to chase

- **Checklist vs test case** — Mate doesn't draw the distinction. Senior framing:
  - **Test case** — formal: ID, preconditions, steps, expected result, status.
  - **Checklist item** — informal: just "what to verify," no formal structure.
  - Many teams use checklists for low-risk areas where full test cases are overkill.
- **Database testing** is named here for the first time in the Mate curriculum — and Mate frames it as "usually handled by developers." That's contestable; many QA orgs have **dedicated database testers** for data-heavy products (BI, analytics, finance). Worth a senior add.
- The **performance-testing tools list** mixes generations:
  - **JMeter** (most popular, free, modern).
  - **LoadRunner** (Micro Focus / OpenText, enterprise, expensive, established).
  - **NeoLoad** (Tricentis, modern, enterprise).
  - **Silk Performer** (Micro Focus, older).
  - **Rational Performance Tester** (IBM, older / legacy).
  - **WAPT** (commercial, niche).
  - **Missing**: k6 (modern, dev-friendly), Locust (Python), Gatling (Scala) — all worth adding.
- **No mention of OWASP** in the security checklist — same omission as the security-testing concept page. Senior add stands.
- The **registration-form checklist Google Sheet** is the highest-leverage external artifact — worth ingesting separately if the user wants a concrete checklist template.
