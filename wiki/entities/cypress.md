---
type: entity
tags: [tool, automation, e2e, browser]
sources: 1
updated: 2026-05-09
---

# Cypress

A modern **JavaScript-based end-to-end testing tool**, opinionated and developer-friendly. ([[sources/mate-academy-automation-status]])

Runs tests *inside* the browser (rather than driving it externally) — gives it some unique strengths (time-travel debugging, automatic waiting, real DOM access) and one structural limitation (the in-browser model historically restricted multi-tab and multi-domain scenarios).

## Position in the ecosystem

- **Modern & opinionated** — an "all-in-one" framework: runner, assertion library, mocking, dashboard.
- **JavaScript / TypeScript only.** A constraint vs Selenium's polyglot story; an advantage if your team is JS-first.
- **Strong DX** — live-reload, time-travel, screenshots/video out of the box.
- **Known limits**: historically Chromium-family focused, with multi-domain and multi-tab restrictions (some have been relaxed in recent versions).

## Related

- [[concepts/end-to-end-testing]] — the activity.
- [[concepts/testing-pyramid]] — apex layer.
- [[selenium-webdriver]], [[playwright]] — alternatives.

## Open threads

- Cypress vs Playwright is a frequent interview comparison — deserves a topic page once a comparing source is ingested.
- Component testing in Cypress (post-v10) is a separate use-case that doesn't fit the e2e-only framing — note when relevant.
