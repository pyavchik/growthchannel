---
type: entity
tags: [tool, automation, e2e, browser]
sources: 1
updated: 2026-05-09
---

# Playwright

A modern **browser automation tool** from Microsoft, designed for cross-browser end-to-end testing. ([[sources/mate-academy-automation-status]])

Drives Chromium, Firefox, and WebKit through a unified API. Multi-language SDK (JS/TS, Python, Java, .NET).

## Position in the ecosystem

- **Newer** than [[selenium-webdriver|Selenium]] and [[cypress|Cypress]]; rapidly gaining adoption.
- **Multi-browser by design** — Chromium / Firefox / WebKit all first-class.
- **Multi-language** — unlike Cypress (JS-only).
- **Auto-waiting** — most actions wait for actionability automatically; less manual `wait` boilerplate than Selenium.
- **Built-in tracing & reporting** — debug-friendly out of the box.

## Common pairings

- Default test runner is `@playwright/test`.
- Often paired with **Cucumber** for BDD or **TestNG/JUnit** when used from Java.
- Used heavily for **visual regression** and **API testing** in addition to UI e2e.

## Related

- [[concepts/end-to-end-testing]] — the activity.
- [[concepts/testing-pyramid]] — apex layer.
- [[selenium-webdriver]], [[cypress]] — alternatives.

## Open threads

- Playwright vs Cypress vs Selenium comparison topic — high interview value.
- Playwright also has a **component testing** mode and **API testing** features that escape the strict e2e framing — note when ingesting a tooling-deep source.
