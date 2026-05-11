---
type: entity
tags: [tool, automation, e2e, browser]
sources: 1
updated: 2026-05-09
---

# Selenium WebDriver

The longest-established **browser automation tool** for end-to-end testing. ([[sources/mate-academy-automation-status]])

Provides a programming interface (W3C WebDriver standard) to drive a real browser — clicks, typing, navigation, assertions — from code in many languages (Java, Python, C#, JS, Ruby, etc.).

## Position in the ecosystem

- **Oldest** of the major options; broad ecosystem, libraries, language bindings.
- **Standard.** WebDriver is now a W3C standard, implemented by browsers directly.
- **Generally seen as more verbose** than newer tools like [[playwright]] or [[cypress]] — boilerplate for waits, element handling, parallelism.
- **The default for legacy projects**; new greenfield projects often pick Playwright instead.

## Common pairings

- **Test runners**: TestNG, JUnit, pytest, Mocha.
- **BDD frameworks**: Cucumber, SpecFlow, Behave.
- **Grid / parallelization**: Selenium Grid, BrowserStack, SauceLabs.

## Related

- [[concepts/end-to-end-testing]] — the activity Selenium drives.
- [[concepts/testing-pyramid]] — Selenium tests live at the apex.
- [[cypress]], [[playwright]] — adjacent tools.

## Open threads

- Comparison topic with Cypress and Playwright (selectors, waits, parallel model, debugging) deserves its own topic page.
