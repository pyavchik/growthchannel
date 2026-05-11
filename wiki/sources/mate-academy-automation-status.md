---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, automation, pyramid]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3880
ingested: 2026-05-09
---

# Mate Academy — Degree of Automation (theory)

Sixth theory page of the **Testing Types** lesson. Axis 7 of [[testing-types]]. Also introduces the Testing Pyramid and the first named test-automation tools.

## Two types

### Manual

> Tests performed without testing tools. Frequently changed functionality or tests that fail to stabilize shouldn't be automated or be automated the last. The same is with testing scenarios that can only partially be automated.

### Automated

> Tests executed by testing tools instead of us.

Best candidates for automation:

- Test cases from the **smoke** suite.
- Test cases from the **regression** suite.

## The Testing Pyramid (Mate's framing)

> With the testing pyramid, we can see that autotests can be for:

| Layer | Description (Mate) |
|---|---|
| **Unit** | Tests for separate units, written by developers. Easy and fast to write; plenty of modules with multiple tests each — *should be the most numerous*. |
| **Integration / API** | Check the integration among modules. Created by developers and testers. More complex than units but much faster than e2e — second place. |
| **End-to-end (e2e)** | Automatically check the software from the perspective of the user interface, via tools like Selenium WebDriver, Cypress, Playwright. |

E2E example given:

> The browser opens a page, finds the registration button, clicks on it, finds the registration fields and populates them, finds the registration button and checks if a user is registered after clicking on it.

## Tools named

This is the first page in the lesson series that names specific automation tools:

- **Selenium WebDriver**
- **Cypress**
- **Playwright**

(All three are e2e UI automation tools; Mate doesn't differentiate them on this page.)

## Quotes worth keeping

> Frequently changed functionality or tests that fail to stabilize shouldn't be automated or be automated the last.

> [Unit] there should be most of such tests.

## Open questions / gaps to chase

- Mate's taxonomy here (Unit / Integration-API / E2E) **mixes** the [[testing-levels]] axis (Unit / Integration / System / UAT) with an automation framing. The "E2E" layer of the pyramid roughly corresponds to *system* tests in the levels taxonomy, but Mate uses different labels. Flag on [[testing-pyramid]].
- Pyramid orientation isn't stated explicitly here, but the ordering ("most numerous → less → least") is the standard Cohn pyramid: unit at base, e2e at apex.
- The "Testing Trophy" (Kent C. Dodds' modified pyramid emphasizing integration over unit for frontends) and the "Testing Honeycomb" (microservices: heavy integration) are alternatives Mate doesn't mention. Open thread.
- Tool comparison (Selenium vs Cypress vs Playwright) deserves a topic page once tooling sources are ingested. Mate names them in the same breath without distinguishing them.
- Manual-vs-automated framing is binary here. Reality is closer to a spectrum (semi-automated, augmented manual, etc.) — but binary is fine for interview-level discussion.
