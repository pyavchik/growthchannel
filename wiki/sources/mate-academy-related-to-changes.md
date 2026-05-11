---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, change-related]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3876
ingested: 2026-05-09
---

# Mate Academy — Relative to Changes (theory)

Fourth theory page of the **Testing Types** lesson. Axis 5 of [[testing-types]]. Names four types: smoke, sanity, regression, retesting.

## Smoke testing

> Consists of relatively few tests, but they're the highest priority. Aims to test the performance of the most critical functions. Results decide if a **build** is stable enough for further testing.

- **Build** (defined inline): "a compiled version of the source code that has been converted into executable software. During testing, multiple builds may be created as bugs are fixed and new features are added."

## Sanity testing

> Performed after receiving a new build. The goal is to determine that the proposed functionality works as expected. If the sanity test fails, the build is rejected to save the time and costs of more precise testing.

Mate's smoke-vs-sanity comparison (verbatim):

- *"Smoke tests are the top candidates for automatization as they're performed foremost and frequently; sanity tests cannot be automated as they always have different tests on various parts of the product."*
- *"Smoke tests cover the whole product; sanity tests cover only the changed pieces of the product."*
- *"Smoke tests are general tests throughout the whole product; sanity tests test only required features."*
- *"Sanity tests are performed after the smoke ones (or instead of them) and before the regression tests."*

> The definition of sanity may vary depending on the source and company.

## Regression testing

> Confirms that a recent program or code change has not adversely affected existing features. A full or partial selection of already executed test cases re-executed to ensure existing functionalities work fine. The number of tests in regression suite depends on the available tests. If there are many tests — only those tests that relate to the change module are executed, or those with the highest priority.

## Retesting (confirmation)

> Testing a particular bug after it has been fixed. If a fixed bug doesn't pass the test — it is reported again.

## Quotes worth keeping

> Smoke tests cover the whole product; sanity tests cover only the changed pieces of the product.

> Regression confirms that a recent code change has not adversely affected existing features.

## Open questions / gaps to chase

- **"Sanity tests cannot be automated"** — this is **wrong** as stated. Sanity tests are absolutely automatable; in modern CI pipelines they often run as a quick post-deploy check. Mate seems to be conflating "sanity testing" with "exploratory/ad-hoc testing." Flag clearly on the concept page.
- The smoke-vs-sanity distinction Mate gives is muddled. The cleaner industry framing:
  - **Smoke** = broad and shallow (does the whole system come up at all?).
  - **Sanity** = narrow and shallow (does the specific area I just changed work?).
  - Mate's "smoke = whole product / sanity = changed pieces" tracks this, but the "automation" claim contradicts it.
- **Retesting vs regression** — these are often confused. The wiki page should make the distinction crisp:
  - *Retesting* = re-running the *one* failing test against a fix.
  - *Regression* = re-running *previously passing* tests to make sure nothing else broke.
- The **regression suite curation problem** (which tests stay in regression as the suite grows?) is a senior-level question Mate doesn't address.
