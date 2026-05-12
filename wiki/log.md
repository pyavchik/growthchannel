# Log

Append-only. Each entry: `## [YYYY-MM-DD] <op> | <subject>`. Greppable via `grep "^## \[" wiki/log.md | tail -10`.

## [2026-05-12] file | topics/test-case-authoring-conventions
- new pages: wiki/topics/test-case-authoring-conventions.md
- touched: wiki/index.md
- notes: filed during the Marketing Site Zephyr buildout. Surfaced as gaps while applying the wiki standard to MKT-SMK-01/MKT-REG-08 authoring: case-naming pattern, the "if the title has *and* it's two cases" filter for the one-assertion rule, single-vs-dual COVERAGE link convention (anchored by GROW-T18/T56 → bug pattern), steps fidelity (selector-precise where access permits), authoring cadence (per case / per pair / per batch) with a default-to-per-case-when-new rule, and five review anti-patterns beyond Mate's two. Transferable — no Growth Channel specifics in the page body, only as illustrative anchors.

## [2026-05-09] init | wiki scaffolded
- created: CLAUDE.md, wiki/index.md, wiki/log.md
- layout: raw/, wiki/{sources,concepts,entities,topics}/
- notes: schema based on the LLM Wiki gist; domain is senior QA engineering

## [2026-05-09] ingest | Mate Academy — What is Testing (theory)
- source: wiki/sources/mate-academy-what-is-testing.md
- new pages: concepts/software-testing, concepts/software-quality, concepts/stakeholder
- touched: wiki/index.md
- notes: first theory page of the "What is QA" lesson on Mate Academy. Covers: definition of testing, stakeholders, software quality, explicit vs implicit requirements. Lesson has many more items (videos, quizzes, more theory pages) — not yet ingested.

## [2026-05-09] ingest | Mate Academy — Software Quality Characteristics (theory)
- source: wiki/sources/mate-academy-software-quality-characteristics.md
- new pages: concepts/software-quality-characteristics, entities/iso-9126
- touched: concepts/software-quality (added characteristics section; resolved non-functional open thread; bumped sources to 2), wiki/index.md
- forward refs created: entities/iso-iec-25010 (not yet a page — known gap, surface on next lint)
- notes: ISO 9126's six characteristics with PURE FM mnemonic. Mate Academy teaches the deprecated 9126; modern reference is 25010. Flagged "business efficiency" as a non-standard framing.

## [2026-05-09] ingest | Mate Academy — Software Testing Goals (theory)
- source: wiki/sources/mate-academy-software-testing-goals.md
- new pages: concepts/software-testing-goals
- touched: concepts/software-testing (added Goals section, bumped sources to 2), wiki/index.md
- notes: short bulleted page; six goals expanded with rationale on the concept page. Flagged absence of "defect prevention" vs ISTQB framing as an open thread.

## [2026-05-09] ingest | Mate Academy — Test Engineer Responsibility (theory)
- source: wiki/sources/mate-academy-test-engineer-responsibility.md
- new pages: concepts/test-engineer, concepts/edge-case
- touched: concepts/software-testing (added test-engineer link), wiki/index.md
- notes: defines the role + four responsibilities. Source conflates QA Engineer / Test Engineer / SDET; flagged for a future disambiguation topic page. Responsibility list reads as junior scope — note when ingesting senior-track sources.

## [2026-05-09] ingest | Mate Academy — What is QA (Summary, recap page)
- source: wiki/sources/mate-academy-what-is-qa-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap page; content identical to the four prior theory sources. Treated as a landing page, not independent corroboration — no source counts bumped. New artifact: lesson slide deck (Google Slides URL). Slides not yet ingested; user can drop them into raw/ if visuals add anything beyond text.

## [2026-05-09] ingest | Wikipedia — ISO/IEC 9126
- source: wiki/sources/wikipedia-iso-iec-9126.md
- new pages: entities/iso-iec-25010 (resolves a forward-ref gap from the prior ingest)
- touched: entities/iso-9126 (full rewrite — added history, four-part structure, full sub-characteristics, defect vs nonconformity, sources to 2), concepts/software-quality-characteristics (full rewrite — added 25010 section, full sub-characteristics, two contradiction flags, sources to 2), concepts/software-quality (sources to 3, resolved 9126/25010 open thread), wiki/index.md
- contradictions surfaced (⚠️):
  - Reliability sub-attributes: Mate Academy says stability/security/recoverability; ISO 9126 says Maturity/Fault tolerance/Recoverability/Reliability compliance. Security is under Functionality; Stability is under Maintainability. Mate is wrong.
  - Efficiency sub-attributes: Mate Academy invented "technical/business" framing; ISO 9126 has Time behaviour/Resource utilization. Already suspected; Wikipedia confirms.
- notes: high-leverage source — touched 4 pages and resolved/sharpened multiple open threads. Wikipedia is tertiary; primary 25010 source still wanted. McCall 1977 GE model and full 25010 sub-characteristic list are the next gaps.

## [2026-05-09] ingest | Mate Academy — Code Execution & System Understanding (theory)
- source: wiki/sources/mate-academy-code-execution-and-system-understanding.md
- new pages: concepts/testing-types (umbrella with 8 axes), concepts/static-testing, concepts/dynamic-testing, concepts/black-box-testing, concepts/white-box-testing, concepts/grey-box-testing
- touched: concepts/software-testing (added testing-types link), concepts/software-testing-goals (partially walked back the "defect prevention missing" open thread — Mate does recognize it, just not on the goals page), wiki/index.md
- notes: opens the "Testing Types" lesson. Sets up the umbrella concept (testing classifies along multiple axes — 8 of them). White-box example contains an unflagged defect (a+b==0 returns 'Negative'); flagged in source page. Verification-vs-validation framing is implicit (static=verification, dynamic=validation) — left as an open thread for a source that names it explicitly.

## [2026-05-09] ingest | Mate Academy — Levels of Testing (theory)
- source: wiki/sources/mate-academy-levels-of-testing.md
- new pages: concepts/testing-levels (axis page), concepts/unit-testing, concepts/integration-testing, concepts/system-testing, concepts/user-acceptance-testing
- touched: concepts/testing-types (filled in axis 3 row, sources to 2), wiki/index.md
- notes: 4-level taxonomy (Unit → Integration → System → UAT). UAT covers alpha/beta as sub-types. Flagged Mate's "unit testing is automated"/"integration testing is automated" framing as practically true but conceptually wrong (automation is axis 7, independent of level). Open thread: Testing Pyramid (Cohn/Fowler) deserves its own page; UAT vs OAT split missing.

## [2026-05-09] ingest | Mate Academy — Scenarios (theory)
- source: wiki/sources/mate-academy-scenarios.md
- new pages: concepts/test-scenarios (axis page), concepts/positive-testing, concepts/negative-testing
- touched: concepts/testing-types (filled in axis 4 row, sources to 3), concepts/edge-case (cross-linked to negative-testing and test-scenarios), wiki/index.md
- notes: positive vs negative scenarios. Mate's framing of "negative" is narrow — leans on bypass/abuse/authorization, glosses over invalid-input/error-path coverage. Flagged on the negative-testing page with the broader industry framing. Also flagged Mate's "positive tests always have highest priority" as a default-but-not-universal claim (risk-based testing flips this for security-critical systems).

## [2026-05-09] ingest | Mate Academy — Relative to Changes (theory)
- source: wiki/sources/mate-academy-related-to-changes.md
- new pages: concepts/change-related-testing (axis page), concepts/smoke-testing, concepts/sanity-testing, concepts/regression-testing, concepts/retesting
- touched: concepts/testing-types (filled in axis 5 row, sources to 4), wiki/index.md
- contradictions surfaced (⚠️):
  - Mate claims "sanity tests cannot be automated" — wrong. Sanity tests are absolutely automatable; Mate seems to confuse sanity with exploratory/ad-hoc testing. Flagged on sanity-testing.md.
- notes: Smoke (broad/shallow) → Sanity (narrow/shallow on changed area) → Regression (previously passing tests). Retesting is distinct from regression and frequently confused — separate concept page makes the distinction crisp. Surfaced regression-suite curation as a senior open thread; test-impact-analysis tooling is missing.

## [2026-05-09] ingest | Mate Academy — Level of Preparation (theory)
- source: wiki/sources/mate-academy-preparation-status.md
- new pages: concepts/preparation-status-testing (axis page), concepts/exploratory-testing, concepts/ad-hoc-testing, concepts/scripted-testing, concepts/monkey-testing
- touched: concepts/testing-types (filled in axis 6 row, sources to 5), wiki/index.md
- contradictions surfaced (⚠️):
  - **Major one.** Mate inverts the canonical definitions of exploratory and ad-hoc. Industry standard (Kaner): exploratory = simultaneous learning/design/execution; ad-hoc = unstructured/opportunistic. Mate's "exploratory" is sequential (planning→performing→research) and Mate's "ad-hoc" describes the simultaneous version. Wiki uses industry-standard definitions on each page; flagged in axis page and both concept pages.
- notes: Mate's "test case testing" renamed to canonical "scripted testing." Mate's "monkey testing" definition expanded with smart vs dumb monkey distinction and connection to fuzz/property-based testing. Open threads: SBTM (Session-Based Test Management), property-based testing, chaos engineering — all need their own pages once a source covers them. Need a primary Kaner/Bach source to firm up the exploratory definition.

## [2026-05-09] ingest | Mate Academy — Degree of Automation (theory)
- source: wiki/sources/mate-academy-automation-status.md
- new pages: concepts/automation-status-testing (axis page), concepts/manual-testing, concepts/automated-testing, concepts/testing-pyramid (resolves prior open thread!), concepts/end-to-end-testing, entities/selenium-webdriver, entities/cypress, entities/playwright
- touched: concepts/testing-types (axis 7 row, sources to 6), concepts/testing-levels (resolved Testing Pyramid open thread, sources to 2), concepts/unit-testing (linked to testing-pyramid), concepts/integration-testing (linked to testing-pyramid), wiki/index.md
- notes: high-leverage page — single source created 8 new pages (4 concepts in the automation axis, plus pyramid + e2e, plus 3 entities for tools). Resolved the Testing Pyramid open thread that's been hanging since the levels ingest. Flagged the layer-naming clash (pyramid uses Unit/Integration/E2E; levels axis uses Unit/Integration/System/UAT) — they overlap but don't map cleanly. Open threads: Testing Trophy/Honeycomb alternatives; Selenium-vs-Cypress-vs-Playwright topic page; test-suite-maintenance economics.

## [2026-05-09] ingest | Mate Academy — Object of Testing (theory)
- source: wiki/sources/mate-academy-by-object-of-testing.md
- new pages: concepts/object-of-testing (axis page), concepts/functional-testing, concepts/non-functional-testing, concepts/localization-testing, concepts/internationalization-testing, concepts/usability-testing, concepts/gui-testing, concepts/security-testing, concepts/compatibility-testing, concepts/performance-testing, entities/browser-rendering-engines
- touched: concepts/testing-types (axis 8 row — last axis filled, sources to 7), concepts/software-quality-characteristics (added Testing-each-characteristic table cross-linking to all the new test concepts; sources to 3), wiki/index.md
- notes: largest single ingest of the session (10 concepts + 1 entity from one source). Closes axis 8 — *all 8 testing-types axes are now ingested*. Bridged the [[testing-types]] axis taxonomy to the [[software-quality-characteristics]] taxonomy by mapping each ISO characteristic to a testing-type concept page. Many open threads opened: A/B testing as its own page (now with multiple linkers); per-vulnerability pages for XSS/SQLi/CORS/MITM/DoS; SAST/DAST/IAST/pentest/threat-modeling methods; OWASP Top 10; endurance & scalability testing; performance tooling (JMeter, k6, Locust, Gatling); visual-regression tooling; accessibility/WCAG; cloud testing platforms (BrowserStack, SauceLabs). Soft caveat noted: Mate folds Security and Compatibility under "non-functional" but 25010 makes them top-level characteristics — the "non-functional" label is a useful shorthand, not strictly correct.

## [2026-05-09] ingest | Mate Academy — Testing Types (Summary, recap page)
- source: wiki/sources/mate-academy-testing-types-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap page consolidating all 7 prior theory pages; content identical (often word-for-word). Treated as a landing page, not independent corroboration — no source counts bumped on concept pages. Confirms the existing flagged contradictions are the *official* Mate Academy framing (not page-level quirks): "sanity cannot be automated", inverted exploratory/ad-hoc definitions. New artifact: lesson slide deck URL captured on the source page.

## [2026-05-09] ingest | Mate Academy — Testing Types: Useful Links (reading list)
- source: wiki/sources/mate-academy-testing-types-useful-links.md
- new pages: none
- touched: wiki/index.md
- notes: this page is the lesson's reading list (6 external articles) — pointers, not content. Cataloged with per-link mapping to the wiki page each could expand, plus a suggested ingestion priority. None ingested. Notable: the reading list doesn't cover the wiki's hardest open threads (exploratory definitions, Testing Pyramid origin, security methods, performance tooling, automation tool comparison) — those will need separate sourcing.

## [2026-05-09] ingest | Mate Academy — Bug Reports Structure (theory)
- source: wiki/sources/mate-academy-bug-reports-structure.md
- new pages: concepts/bug-report
- touched: concepts/software-testing (linked bug-report on its outputs list), concepts/test-engineer (added bug-report as a Related), concepts/retesting (linked bug-report in mechanics), wiki/index.md
- notes: opens a new lesson — "What is a Bug Report." First theory page covers descriptive vs prescriptive reports + seven essential fields (Title, Environment, Steps, Expected, Actual, Visuals, Severity/Priority). Surfaced senior-level severity-vs-priority distinction (Mate lumps them; they're distinct — severity = technical impact set by tester, priority = business urgency set by triage). Several open threads: severity-vs-priority page, error/defect/failure taxonomy, bug-tracking tool entities (Jira/Linear/GitHub Issues), triage workflow.

## [2026-05-09] ingest | Mate Academy — UI Element Guide (theory)
- source: wiki/sources/mate-academy-ui-elements-guide.md
- new pages: concepts/ui-elements-glossary (single reference page, not 30+ stub pages)
- touched: concepts/bug-report (cross-linked to glossary), wiki/index.md
- contradictions surfaced (⚠️):
  - Mate's identifier table has misaligned rows: "Field" is described as "A pop-up window appearing to prompt user action," which is actually a Dialogue. The wiki uses correct industry definitions (Field = input area on a form). Flagged on both the source page and the glossary.
- notes: this is a vocabulary/glossary page, not conceptual material. Decision: collapse 30+ tiny terms into one reference page rather than creating individual stubs. Added common-knowledge gestures Mate omits (hover, double-click, long-press, right-click, scroll). Open threads: accessibility terminology (focus, ARIA, screen-reader labels), mobile-specific patterns (bottom sheet, FAB), design-system-specific terms.

## [2026-05-09] ingest | Mate Academy — Functional & Non-functional bugs (theory)
- source: wiki/sources/mate-academy-functional-nonfunctional-bugs.md
- new pages: concepts/bug-categories (thin classifier; cross-links to existing testing-type pages rather than duplicating descriptions)
- touched: concepts/bug-report (cross-linked to bug-categories), wiki/index.md
- notes: short page. Mate's bug categorization parallels [[object-of-testing]] axis 8 (functional/non-functional). Sub-categories: GUI, performance, content, UX. Flagged Mate's notable omissions: Security bugs and Compatibility bugs (both top-level 25010 characteristics — they're not "non-functional misc"). Also noted other useful crosscutting categorizations: regression bugs, crash/data-loss bugs, race conditions, spec bugs. Decision: bug-categories.md is a thin classifier page that links to existing testing-type concept pages rather than duplicating their content.

## [2026-05-09] ingest | Mate Academy — What is a Bug Report (Summary, recap page)
- source: wiki/sources/mate-academy-bug-reports-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap covering Structure + Categorization. Notable: the Summary does NOT include the UI Element Guide, treating it as reference material rather than learnable content. Confirms the existing flags hold (severity/priority lumped; Security and Compatibility absent from non-functional bug list) — they're consistent across all Mate pages, not page-level quirks. Two new artifacts captured: lesson slide deck and a Google Sheets of non-functional bug examples; not yet ingested.

## [2026-05-09] ingest | Mate Academy — Bug Reports: Useful Links (reading list)
- source: wiki/sources/mate-academy-bug-reports-useful-links.md
- new pages: none
- touched: wiki/index.md
- notes: richer reading list than Testing Types — three sections: bug-report templates (Short + Extended Google Sheets), self-check checklists (bug report + UI element), 5 articles. The Extended template is the highest-leverage candidate because it likely covers the wiki's flagged "missing fields" gap on bug-report.md. Bug Investigation article would open a new concept page (the diagnostic activity between observing and reporting). Same caveat as Testing Types Useful Links: doesn't cover the hardest open threads (severity-vs-priority, error/defect/failure, triage workflow, bug-tracking tools).

## [2026-05-09] ingest | Mate Academy — Bug Report Fields (Bug Reports in details lesson, theory)
- source: wiki/sources/mate-academy-bug-report-fields.md
- new pages: none
- touched: concepts/bug-report (significant expansion: Environment sub-fields, Steps quality bar, Expected/Actual specificity, NEW Additional Fields section with reproducibility rate / precondition / version; sources to 2; partially resolved the Additional Fields open thread), wiki/index.md
- notes: opens a new lesson — "Bug Reports in details" — Mate's deep-dive sequel. Sidebar shows three more pages incoming (Priority & Severity, Bug Lifecycle, Summary, Useful Links, Tech-Check) which will resolve more wiki open threads. This first page expands the existing bug-report.md significantly: Environment sub-fields, "shortest path" steps guidance, "nothing happens is bad" expected/actual guidance, and reproducibility rate / precondition / version as additional fields. Quote captured: "Aim for 100% reproducibility when accurately localized." Open threads still alive: Bug ID, reporter/assignee, network/browser/viewport/locale environment fields, triage workflow.

## [2026-05-09] ingest | Mate Academy — Priority & Severity (Bug Reports in details lesson, theory)
- source: wiki/sources/mate-academy-priority-severity.md
- new pages: concepts/severity-and-priority (combined page since the relationship is the point)
- touched: concepts/bug-report (replaced the senior-distinction section with a brief pointer to the new page; sources to 3; resolved the severity-vs-priority open thread), wiki/index.md
- notes: **Resolves a major open thread.** The wiki had been single-sourcing the severity/priority distinction from general knowledge; Mate now provides a primary source. Severity = 4 levels (S1 Critical / S2 Major / S3 Moderate / S4 Minor) with S1 sub-types (Blocker, Showstopper); set by tester. Priority = 3 levels (P1 / P2 / P3) sometimes P0; set by PM. Captured Mate's two crisp examples (50k-char search hang = high severity, low priority; "Sing In with Famebook" typo = low severity, high priority). Flagged Mate's "severity is not commonly used" as contestable. Open threads opened: SLA-per-cell (severity × priority response/resolution times); severity calibration / inflation; alternative scale conventions.

## [2026-05-09] ingest | Mate Academy — Bug Lifecycle (Bug Reports in details lesson, theory)
- source: wiki/sources/mate-academy-bug-lifecycle.md
- new pages: concepts/bug-lifecycle, entities/jira, entities/azure-devops, entities/clickup
- touched: concepts/bug-report (added Lifecycle section pointing to bug-lifecycle, removed status-workflow open thread, added Related links to bug-lifecycle/severity-and-priority/3 trackers), concepts/retesting (linked to bug-lifecycle since Retest is a state), wiki/index.md
- notes: **Resolves the second major open thread (status workflow).** Full state machine: New → Assigned → Open → In Progress → Fixed → Retest → Closed, with five rejection branches off Open (Deferred, Rejected duplicate / not-a-bug / third-party / can't-reproduce). Captured Mate's "can't reproduce" 3-step protocol — senior-tester gold. Flagged states Mate omits: Reopened, Need More Info, Won't Fix, Ready for Test, Triage. First named entities for bug-tracking tools: Jira (dominant enterprise, configurable, JQL), Azure DevOps (Microsoft suite, Test Plans), ClickUp (flexible newer entrant, lighter). Two open threads opened: lifecycle metrics (time-in-state, reopen rate), workflow comparison topic across trackers.

## [2026-05-09] ingest | Mate Academy — Bug Reports in details (Summary, recap page)
- source: wiki/sources/mate-academy-bug-reports-in-details-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap consolidating the 3 theory pages. No new content. Captured the lesson's full reference set in one place (slide deck + 2 bug-report templates + 2 checklists). Confirms the lesson's content is consistent. Ingestion of the Extended template remains the highest-leverage external artifact for the user to pursue if they want to harden bug-report.md further.

## [2026-05-09] ingest | Mate Academy — Decomposition (theory)
- source: wiki/sources/mate-academy-decomposition.md
- new pages: concepts/decomposition
- touched: concepts/software-testing (added decomposition to Related), wiki/index.md
- notes: opens a new short lesson — "Decomposition" — only 2 sidebar items (Theory + Useful links). URL slug `checklist-decomposition` hints checklists are coming in a future lesson. Concept = breaking a product into a tree of folders for tests; structure mirrors product structure. Mate's framing is web-centric (page = folder); concept page generalizes to API/mobile/distributed/embedded. Made the *mirror principle* explicit (Mate alludes but doesn't state). Added "When decomposition gets stale" senior-level subsection. Open threads: checklist artifact, test cases, test plan, mind mapping, test-design techniques (equivalence partitioning, boundary-value analysis, etc.), redecomposition cadence.

## [2026-05-09] ingest | Mate Academy — What is Test Case (theory)
- source: wiki/sources/mate-academy-what-is-test-case.md
- new pages: concepts/test-case, concepts/test-suite
- touched: concepts/scripted-testing (linked to test-case/test-suite, added subsection), concepts/regression-testing (added test-case/test-suite to Related), concepts/smoke-testing (added test-suite to Related), wiki/index.md
- notes: opens a new lesson — "Test Cases" (6 items in sidebar). **Closes a long-standing gap**: the wiki had been using "test case" terminology since the very first ingest without a definition. Both test-case and test-suite now exist as proper concept pages with cross-links into the testing-type pages that reference them. Surfaced senior-level distinctions Mate doesn't draw: test case vs test script vs test charter; "no size standard" vs the practical "atomic, one-assertion-per-case" rule; test plan / test cycle / test run as higher-level artifacts. Open threads: test case structure (next theory page in this lesson), test plan, test management tools (TestRail/Zephyr/Xray), test charters for exploratory.

## [2026-05-09] ingest | Mate Academy — Why We Need Test Cases (theory)
- source: wiki/sources/mate-academy-why-we-need-test-cases.md
- new pages: entities/testrail, entities/zephyr, entities/qase, entities/testlink
- touched: concepts/test-case (added Why-we-use, Workflow, Anti-patterns sections; linked to all 4 new test-management entities; sources to 2), wiki/index.md
- notes: 5 reasons (coverage discipline, time optimization, progress tracking, hotspot tracing, doc substitute) + 2 anti-patterns (no inter-case dependency, no over-detailing) + workflow tips. **First time Mate names test management tools** — created entity pages for TestRail (most popular), Zephyr (Jira-aligned), Qase (modern, free tier), TestLink (open-source). Surfaced "RA" as Requirements Analysis (likely SDLC lesson coming) and "test design techniques" alluded to again (third time — equivalence partitioning / boundary value / decision tables / pairwise; likely a lesson coming). Added missing reason: regression safety net.

## [2026-05-09] ingest | Mate Academy — Test Case Structure (theory)
- source: wiki/sources/mate-academy-test-case-structure.md
- new pages: none
- touched: concepts/test-case (massive Structure section: 7 core fields + 4 additional; explicit "Steps to Perform vs Steps to Reproduce" terminology callout; execution-status table; Mate's positive-only-Critical heuristic with risk-based exception flag; "two priorities, same word" callout disambiguating bug priority vs test case priority; sources to 3), wiki/index.md
- notes: comprehensive structure reference. Three senior-level moves on top of Mate: (1) the **Steps to Perform vs Steps to Reproduce** terminology distinction is a precise interview-relevant point Mate makes explicit and the wiki captures prominently; (2) Mate's "only positive scenarios get Critical priority" heuristic is captured as a *default* with the risk-based exception flagged — this softens but doesn't cancel the earlier wiki note on positive-testing.md; (3) explicitly disambiguated the two unrelated *priority* fields (bug priority vs test-case priority — same word, different artifacts, different decisions). "Test design techniques" alluded to a fourth time without definition; logged as the strongest pending open thread.

## [2026-05-09] ingest | Mate Academy — Execution Rate & Pass Rate (theory)
- source: wiki/sources/mate-academy-execution-pass-rates.md
- new pages: concepts/execution-and-pass-rates (combined since the two metrics are paired and small)
- touched: concepts/test-case (added Reporting & metrics section pointing to the new page), concepts/test-suite (added link in Related), wiki/index.md
- notes: short page with clear formulas. Two senior moves on top of Mate: (1) the **two pass-rate formulas** (Passed/Executed vs Passed/Planned) measure *different* things — Mate gives both without picking; the wiki forces honesty by naming what each measures and recommends specifying which is reported; (2) **trend > single number** added — a stable 85% beats a declining 90%. Also noted "exclude critical from the unexecuted/not-passed bucket" rule that Mate buries (the metric is meaningless without severity calibration). Adjacent metrics flagged as missing: defect detection rate, coverage, reopen rate, MTTD/MTTR, flake rate.

## [2026-05-09] ingest | Mate Academy — Test Cases (Summary, recap page)
- source: wiki/sources/mate-academy-test-cases-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap consolidating all 4 theory pages. **Notable structural difference**: this lesson has no separate Useful Links page — the Summary folds in the resource list (slide deck, guru99 article, test case checklist, UI elements checklist). Only Tech-check Questions remains after this. Confirms across the lesson that Mate's framing is consistent: "Steps to Perform vs Steps to Reproduce" terminology, "only positive scenarios get Critical priority" heuristic, two pass-rate formulas without a preferred choice. The wiki's senior adds (specify-which-formula, severity calibration of pass rate, trend over snapshot, two-priorities-same-word) all remain unsouced gaps Mate doesn't fill — those are the wiki's incremental value over the curriculum.

## [2026-05-09] ingest | Mate Academy — Equivalence Classes & Boundary Values (Test Design Techniques lesson, theory)
- source: wiki/sources/mate-academy-equivalence-classes-boundary-values.md
- new pages: concepts/test-design (umbrella for the lesson), concepts/equivalence-class-testing, concepts/boundary-value-analysis
- touched: concepts/test-case (resolved test-design-techniques open thread), concepts/edge-case (linked to BVA + equivalence), concepts/decomposition (resolved open thread; framed decomposition vs test-design relationship), concepts/compatibility-testing (resolved related open thread), wiki/index.md
- notes: **Long-awaited lesson — closes the test-design-techniques thread alluded to four times in prior lessons** (compatibility-testing, decomposition, why-we-need-test-cases, test-case-structure). Sidebar shows 8 items in the lesson; this first page covers two of the most-asked techniques. Senior moves: (1) flagged Mate's age-range overlap (`18-25` vs `25-45` both contain 25) as an unflagged spec ambiguity — file-as-defect-before-test is the senior move; (2) noted 2-value vs 3-value BVA variants (Mate gives the ISTQB-canonical 3-value); (3) framed the relationship: decomposition gives *what* to test, test-design gives *which inputs*; (4) noted multi-input equivalence is exponential and pairwise testing (later in lesson) is the fix. Open threads opened: white-box test design (statement/branch/path/MC-DC), float boundaries, automated test-design tools (PICT, ACTS), property-based testing as a generator-based alternative to manual equivalence design.

## [2026-05-09] ingest | Mate Academy — Decision Table (Test Design Techniques lesson, theory)
- source: wiki/sources/mate-academy-decision-table.md
- new pages: concepts/decision-table-testing
- touched: concepts/test-design (filled in Decision tables row, sources to 2), wiki/index.md
- notes: Mate's worked example is the 2x2 login decision table. Three senior moves on top of Mate: (1) **pushed back on Mate's "two-cases-cover-it" rule** — the collapsing is unsafe when failure modes differ (e.g., user-not-found vs incorrect-password leak security info); senior testers don't collapse without checking; (2) **Mate's "binary only" caveat is overstated** — decision tables work for k-valued conditions, just with k^n explosion; the fix is combining with equivalence-class-testing first to reduce values to classes; (3) **Full vs collapsed (limited-entry) tables** introduced — Mate gives full only; collapsed tables with don't-cares are common in practice. Open threads: cause-effect graphs (visual cousin), BDD/Cucumber Examples blocks, auto-generation tooling (Spec Explorer).

## [2026-05-09] ingest | Mate Academy — State Transition Diagram (Test Design Techniques lesson, theory)
- source: wiki/sources/mate-academy-state-transition-diagram.md
- new pages: concepts/state-transition-testing
- touched: concepts/test-design (filled in State transition row, sources to 3), concepts/bug-lifecycle (cross-linked as the worked STD example), wiki/index.md
- notes: Mate's coverage is brief (3 paragraphs). Wiki adds significant senior depth: (1) **coverage hierarchy** — state coverage / transition coverage (Mate's "arrows are tests") / 1-switch / N-switch (Chow) / all-paths; (2) **invalid-transition testing** — Mate stops at valid transitions; senior testers also probe transitions that *shouldn't* be possible (e.g., trying to jump from Cart to Delivered, or reopen a Closed bug invalidly) — these find the most consequential bugs; (3) **bug-lifecycle is itself an STD** — cross-linked the wiki's existing concept page as the canonical worked example; (4) **formal underpinnings** — FSM, Mealy/Moore machines, mentioned for embedded/safety-critical interview depth; (5) **tooling** — UML, Mermaid, PlantUML, XState named. Open threads: per-domain examples (OAuth, payment, order workflows), executable state-machine tools (XState), formal verification.

## [2026-05-09] ingest | Mate Academy — Pairwise (Test Design Techniques lesson, theory)
- source: wiki/sources/mate-academy-pairwise.md
- new pages: concepts/pairwise-testing
- touched: concepts/test-design (filled in Pairwise row, sources to 4), concepts/equivalence-class-testing (resolved forecast), concepts/compatibility-testing (resolved forecast), wiki/index.md
- notes: Mate's coverage is *very* brief (3 short paragraphs, no worked example, no tools named). Wiki adds substantial depth: (1) **the 70-85% claim has citation** — Kuhn & Wallace (NIST 2002–2008) on real defect databases; gives concrete percentages by N-way coverage (2-way: 67–93%, 3-way: 89–98%, 4-6-way: ~100%); (2) **worked example** filled in (4-param × 3-value: 81 → 9 cases); (3) **combination with equivalence partitioning** named explicitly — equivalence reduces values, pairwise reduces combinations; (4) **constraints** noted (Browser=Safari → OS=macOS/iOS); (5) **tools pre-mentioned** (PICT, ACTS, Hexawise, AllPairs) before Useful Links ingest; (6) **Pairwise vs orthogonal arrays distinction** — pairwise = covering array (≥1 occurrence); orthogonal = same-count occurrence; (7) **DOE heritage** noted (Taguchi, fractional factorial). Resolved two prior forecasts: equivalence-class-testing.md and compatibility-testing.md both pointed at "pairwise coming"; both now point at the new page.

## [2026-05-09] ingest | Mate Academy — Risk Testing, RTM, Permission Testing (Test Design Techniques lesson, theory)
- source: wiki/sources/mate-academy-risk-rtm-permission.md
- new pages: concepts/risk-based-testing, concepts/requirements-traceability-matrix, concepts/permission-testing
- touched: concepts/test-design (filled in last row — all 6 techniques now linked; sources to 5; added a note that these three aren't really one "technique"), concepts/security-testing (linked to permission-testing), concepts/positive-testing (resolved risk-based forecast — now links to actual page), concepts/test-case (test-design-techniques thread now fully resolved with all 8 technique pages listed), wiki/index.md
- contradictions surfaced (⚠️):
  - Mate's RTM "one-to-one relationship" claim is **wrong**. Real RTMs are many-to-many; what matters is *coverage completeness* (every req has ≥1 test case). Bidirectional traceability is the senior framing.
- notes: Mate's coverage is brief on all three. Wiki adds substantial senior context: (1) **risk = probability × impact** formal model named (Mate omits); risk matrix mentioned; (2) RTM many-to-many vs Mate's one-to-one — corrected; bidirectional traceability added; (3) permission testing connected to **OWASP Top 10 #1 Broken Access Control** (Mate doesn't mention OWASP at all), to authorization models (RBAC/ABAC/ACL/ReBAC), and to the named attack patterns (vertical/horizontal escalation, IDOR). Permission testing now connects naturally to bug-categories (security bugs Mate omits) and decision-table-testing (the roles × actions × resources grid is a decision table). Resolved the long-standing risk-based-flip-priority thread on positive-testing.md.

## [2026-05-09] ingest | Mate Academy — Test Design Techniques (Summary, recap page)
- source: wiki/sources/mate-academy-test-design-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap consolidating all 5 theory pages. **Internal contradiction surfaced**: the original Pairwise page says "interaction of *at least* two factors"; the Summary says "*at most* two factors". These are opposite claims. The empirically correct version per Kuhn & Wallace (NIST) is "at most" — most defects involve only 1 or 2 factors interacting. The wiki's pairwise-testing.md already captured the empirical truth via the NIST citation, so no revision needed — but interesting that Mate is internally inconsistent on this. All other Mate framings hold consistent across the lesson (age-range overlap unflagged, RTM still one-to-one, OWASP unmentioned, etc.) — the wiki's senior adds remain incremental value.

## [2026-05-09] ingest | Mate Academy — Test Checklist (theory)
- source: wiki/sources/mate-academy-test-checklist.md
- new pages: concepts/checklist, concepts/database-testing, entities/jmeter, entities/loadrunner, entities/neoload
- touched: concepts/decomposition (resolved checklist forecast — URL slug `checklist-decomposition` paid off), concepts/performance-testing (resolved tooling open thread; sources to 2; linked to JMeter/LoadRunner/NeoLoad entity pages), concepts/bug-categories (added database bugs as missing category), wiki/index.md
- notes: substantial ingest — Mate's largest single-page since the Object of Testing one. Two forecast resolutions: **(1)** the *checklist* concept the wiki forecast back at the decomposition lesson is now sourced; **(2)** performance-testing tooling thread closed with three new entity pages. **Brand-new domain introduced**: [[database-testing]] — schema, integrity, stored procedures, DML, query perf — wholly skipped by Mate's prior lessons. Senior moves: (1) pushed back on Mate's "DB testing is usually handled by developers" — contestable for data-heavy products which often have dedicated DB testers; (2) **checklist vs test case distinction** Mate doesn't draw clearly — the wiki adds the senior framing (when to pick which); (3) added k6/Locust/Gatling as modern open-source tools Mate omits despite naming the older proprietary ones; (4) flagged database testing as a missing axis-8 testing type and database bugs as a missing bug-category. Open threads: ETL/data-pipeline testing, migration testing (DB schema versioning), several DB tools (DBeaver, Testcontainers, dbt, Great Expectations).

## [2026-05-09] ingest | Mate Academy — SDLC overview, Waterfall, V-Model (theory)
- source: wiki/sources/mate-academy-sdlc-overview-waterfall-v-model.md
- new pages: concepts/sdlc (umbrella), concepts/waterfall-model, concepts/v-model
- touched: concepts/test-case (resolved RA forecast — RA = Requirements Analysis, the SDLC first stage), concepts/testing-levels (cross-linked to v-model since the four levels map directly onto V-Model dev stages), wiki/index.md
- notes: opens a new lesson — "Software Development Life Cycle" (9 sidebar items: this overview, Agile, Scrum, Kanban, V&V, Bug Fix Cost, Summary, Tech-Check, Useful links). **Resolves long-standing RA forecast**: the abbreviation that surfaced in why-we-need-test-cases lesson now properly anchored as "Requirements Analysis." Senior moves: (1) **the V-Model = the [[testing-levels]] axis with artifact mappings** — same four levels (Unit/Integration/System/Acceptance), but V-Model adds the documentary basis each level tests against; major synthesis between two existing wiki concepts; (2) Mate's "waterfall is usually not used" overstated for regulated industries (finance, defense, medical, aerospace) — wiki captures both views; (3) testers' historical dislike of waterfall (testing only at the end → late discovery + compressed schedules) flagged as the driver of the move to Agile. Verification vs Validation surface here informally; formal definitions deferred to V&V page (sidebar item 5). Open threads: iterative/spiral/RAD/DevOps lifecycles, hybrid models (Water-Scrum-Fall), W-model variants.

## [2026-05-09] ingest | Mate Academy — Agile (SDLC lesson, theory)
- source: wiki/sources/mate-academy-agile.md
- new pages: concepts/agile
- touched: concepts/sdlc (filled in Agile row, sources to 2), wiki/index.md
- notes: Mate's coverage is solid on the workflow (8 steps + pros/cons) but **completely omits the Agile Manifesto** — the foundational document any senior interview will reference. Wiki adds: (1) **the four Agile values + twelve principles** (Manifesto, 2001) — flagged as primary-source-needed but captured from general knowledge; (2) **Scrum/Kanban/XP are frameworks, not "types"** — sub-distinction matters in interviews; (3) **Agile vs Waterfall QA shift table** — gatekeeper → embedded; single late phase → continuous; frozen reqs → negotiated; (4) **Definition of Done / Definition of Ready / user story / acceptance criteria / story points / velocity** flagged as concepts the wiki will need but Mate hasn't named yet. Mate's 8-step list mixes events with phases (stand-up/review/retro are ceremonies; planning/dev/testing are phases) — flagged. Continuous testing as a discipline also flagged for its own page.

## [2026-05-09] ingest | Mate Academy — Scrum (SDLC lesson, theory)
- source: wiki/sources/mate-academy-scrum.md
- new pages: concepts/scrum
- touched: concepts/sdlc (filled in Scrum row, sources to 3), concepts/agile (scrum forecast resolved), wiki/index.md
- notes: Mate covers framework definition, sprints (1-4 weeks), three roles (PO/SM/Dev Team), and two estimation methods (story points, man-hours). Senior moves: (1) **Mate doesn't reference the Scrum Guide** (Schwaber & Sutherland, 2020) — major gap for senior interviews; (2) **Outdated terminology** — "Development Team" was replaced with simply "Developers" in 2020 Scrum Guide; (3) **Mate names 4 events; Scrum has 5** — added the Sprint itself as the container event, plus Daily Scrum (not "stand-up") as proper formal name; (4) **Three artifacts + three commitments** (2020 Scrum Guide additions) — Product Backlog/Sprint Backlog/Increment paired with Product Goal/Sprint Goal/Definition of Done — Mate names only "backlog"; (5) **Mate's "story points vs man-hours" framing is muddled** — backlog estimation is in story points; hours sometimes appear at sub-task level; planning poker is the proper assignment technique; (6) **Velocity** introduced as the forecast metric Mate omits; (7) **QA's place in Scrum** — embedded in Developers, not separate; DoD is the QA-facing commitment. Open threads: Scrum Guide ingestion, DoD/DoR/user story/acceptance criteria/velocity concept pages, Planning poker, scaled Agile (SAFe/LeSS/Nexus).

## [2026-05-09] ingest | Mate Academy — Kanban (SDLC lesson, theory)
- source: wiki/sources/mate-academy-kanban.md
- new pages: concepts/kanban
- touched: concepts/sdlc (filled in Kanban row, sources to 4), concepts/agile (kanban forecast resolved), wiki/index.md
- notes: Mate's coverage is thin (4 brief steps). Wiki adds substantial senior context: (1) **Toyota origin** — Taiichi Ohno 1940s, Anderson 2010 software adaptation; (2) **6 core practices** of Anderson's Kanban Method (Mate names ~3); (3) **Key metrics** — Lead time, Cycle time, Throughput, WIP — and **Little's Law** (Lead = WIP/Throughput) as the fundamental theorem; (4) **Cumulative Flow Diagram (CFD)** as the standard analytics chart; (5) **Pull vs push** as structural difference vs Scrum (push); (6) **Kanban vs Scrum comparison table** — high-frequency interview question Mate doesn't address; (7) **Scrumban hybrid** noted as common practice; (8) **QA in Kanban** — `In Test` column with WIP limit prevents the classic QA bottleneck. Open threads: David Anderson book, Lean software dev (Poppendieck), Theory of Constraints (Goldratt), CFD topic page.

## [2026-05-09] ingest | Mate Academy — Validation & Verification (SDLC lesson, theory)
- source: wiki/sources/mate-academy-validation-verification.md
- new pages: concepts/validation-and-verification (combined since the relationship is the point)
- touched: concepts/sdlc (V&V open thread resolved, sources to 5), concepts/static-testing (sources to 2; resolved V&V thread), concepts/dynamic-testing (sources to 2; expanded validation framing with proper static/dynamic vs V&V caveat), concepts/v-model (sources to 2; resolved V&V thread), wiki/index.md
- notes: **Resolves a long-pending forecast** — the wiki has been using "verification" and "validation" informally since the very first ingests (static-testing.md, dynamic-testing.md), with several open threads pointing to "when V&V is sourced." Now sourced. Senior moves: (1) **Cited Boehm** (1981, *Software Engineering Economics*) for the famous "Are we building the right product? / Are we building the product right?" formulation — Mate doesn't cite him; senior interviews appreciate it; (2) **Pushed back on Mate's "verification = static / validation = dynamic"** framing — UAT is dynamic *and* validation; the correct distinction is target-of-comparison (spec vs user need), not static/dynamic; (3) noted Agile blurs V&V — Mate's "verification early / validation late" is a Waterfall framing; (4) **Independent V&V (IV&V)** introduced as senior-context for regulated industries; (5) gave the proper "common interview gotcha" answer — bad answers + good answer for the V/V interview question. Open threads: Boehm primary source, IEEE 1012 standard, ISTQB glossary, IV&V page.

## [2026-05-09] ingest | Mate Academy — Bug Fix Cost (SDLC lesson, theory)
- source: wiki/sources/mate-academy-bug-fix-cost.md
- new pages: concepts/bug-fix-cost
- touched: concepts/sdlc (resolved Bug Fix Cost open thread, sources to 6), concepts/static-testing (linked Boehm's curve to the "lower bug cost" claim Mate made earlier), concepts/waterfall-model ("late discovery is expensive" claim now references bug-fix-cost), concepts/software-testing-goals (goal #1 "early discovery" now sources Boehm), wiki/index.md
- notes: Mate gives the *concept* but no numbers. Wiki adds **Boehm's classic curve** (1× requirements → 5× design → 10× coding → 20× testing → 100-1000× production), citing the same Boehm whose V&V formulation we sourced last ingest. Plus: (1) **Why exponential** — five compounding causes (more stakeholders, rework cascades, production overhead, brand damage, regulatory exposure); (2) **Shift-Left** named as the practical response (Mate uses the principle, not the term); (3) **Modern flattening** — DevOps + canary + feature flags + observability flatten the rightmost edge; (4) practical "how to use this in conversations" framing for senior interviews. The concept page now serves as the *economic* anchor for shift-left, static testing, and the "early discovery" testing goal.

## [2026-05-09] ingest | Mate Academy — SDLC (Summary, recap page)
- source: wiki/sources/mate-academy-sdlc-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap consolidating all 6 content theory pages (SDLC overview/Waterfall/V-Model, Agile, Scrum, Kanban, V&V, Bug Fix Cost). No new content. The Summary repeats every framing the wiki has been flagging — confirming all senior adds remain incremental value Mate doesn't capture: waterfall-still-used, Agile Manifesto missing, Scrum's outdated "Development Team" terminology, Scrum's missing 5th event + artifact-commitment pairs, Kanban's missing metrics/Little's Law, V&V's static/dynamic conflation, Bug Fix Cost's missing numbers. Notable structural detail: SDLC lesson keeps Useful Links as a separate sidebar item (different from Test Cases lesson which folded resources into the Summary).

## [2026-05-09] ingest | Mate Academy — Software Testing Life Cycle (theory)
- source: wiki/sources/mate-academy-stlc.md
- new pages: concepts/stlc, concepts/test-plan, concepts/test-strategy, concepts/entry-and-exit-criteria
- touched: concepts/sdlc (cross-linked STLC as the testing-side parallel), concepts/test-case (test-plan forecast resolved), concepts/agile (DoD/DoR forecast partly resolved via entry-and-exit-criteria), wiki/index.md
- notes: opens a new lesson — "Software Testing Life Cycle." 6 sidebar items: this overview, QA & QC, Testing Principles, Summary, Useful links, Tech Check. **Resolves multiple long-standing forecasts in one ingest**: (1) **Test Plan** — forecast on test-case.md; now sourced; (2) **Test Strategy** — paired with test plan; new; (3) **Entry/Exit Criteria** — also resolves the Agile DoD/DoR forecast since they're the parent concept. Senior moves: (1) **STLC ↔ SDLC parallel** made explicit (Mate doesn't draw it; the wiki's two pages now cross-link); (2) **ISTQB STLC vs Mate's STLC** comparison — Mate has 6 stages, ISTQB has 5; both acceptable in interviews; (3) **STLC in Agile** — Mate's framing is Waterfall-shaped (sequential, single-cycle); in Agile all 6 stages happen per sprint; (4) **Test plan vs test strategy variance** — some sources treat strategy as a *section* of plan, others as separate; Mate's "cross-project" framing is closer to ISTQB; (5) **DoR/DoD as Scrum-named entry/exit criteria** — explicit cross-link between Agile artifacts and STLC concepts; (6) flagged Mate's *closing summary* of QA documentation curiously omits the Test Plan even though it's a deliverable in stage 2.

## [2026-05-09] ingest | Mate Academy — QA & QC (STLC lesson, theory)
- source: wiki/sources/mate-academy-qa-qc.md
- new pages: concepts/qa-vs-qc
- touched: concepts/test-engineer (sources to 2; integrated Tester/QC/QA three-layer framing; refreshed title-disambiguation section using the discipline distinction), wiki/index.md
- notes: **THE canonical senior interview question** finally sourced. Mate's framing is correct (QC = reactive + product; QA = proactive + process). Senior moves: (1) **Industry title-conflation** flagged — most "QA Engineer" titles describe QC work in practice; the discipline-vs-job-title distinction is a senior gotcha; (2) **PDCA cycle** (Deming Plan-Do-Check-Act) named as the underlying QA philosophy; (3) **QMS / ISO 9001** introduced as the org-level umbrella; (4) **Connection to V&V** drawn explicitly — QA ≈ verification work, QC ≈ validation work; (5) **Connection to Bug Fix Cost** — QA-centric teams shift the cost curve to the cheap left side; pure QC teams firefight on the right side; (6) provided the **"crisp interview answer in one sentence"** — *QC is reactive and product-focused; QA is proactive and process-focused* — plus the senior nuance about job titles. Open threads: PDCA primary source, ISO 9001, Lean/Six Sigma/TQM, dedicated job-title-vs-discipline topic page.

## [2026-05-09] ingest | Mate Academy — Testing Principles (STLC lesson, theory)
- source: wiki/sources/mate-academy-testing-principles.md
- new pages: concepts/testing-principles
- touched: wiki/index.md
- notes: **The other canonical senior interview question** — the seven ISTQB testing principles. Mate names all 7 verbatim but doesn't cite ISTQB. Senior moves: (1) **Cited ISTQB** as the source; (2) **Cited Dijkstra** for principle #1 (1969 quote on testing showing presence not absence); (3) **Cited Pareto** for principle #4; (4) **Cross-linked every principle to existing wiki concept pages** — #1→testing-as-investigation; #2→test-design + risk-based-testing; #3→bug-fix-cost; #4→risk-based-testing + bug-categories; #5→regression-testing + exploratory-testing; #6→test-strategy; #7→V&V + software-quality. Major synthesis moment: the seven principles are a *philosophy* the wiki has been encoding in practice across many separate concept pages; the principles concept page now ties them together. Provided the "common interview gotcha" answer for "can you guarantee bug-free?" Open threads: ISTQB syllabus primary source, Dijkstra primary source, the rumored "8th principle" (Quality is everyone's responsibility) that's not in the official list.

## [2026-05-09] ingest | Mate Academy — STLC (Summary, recap page)
- source: wiki/sources/mate-academy-stlc-summary.md
- new pages: none
- touched: wiki/index.md
- notes: lesson recap consolidating all 3 content theory pages (STLC stages, QA & QC, Testing Principles). No new content. Notable structural detail: this Summary has **no slide deck link** (unlike SDLC Summary which had one). Confirms all wiki senior adds remain Mate-untouched: ISTQB attribution, Dijkstra/Pareto citations, industry title-conflation gotcha, test-plan-omitted-from-closing-summary inconsistency, 6-vs-5 STLC stages variance with ISTQB. Pattern is now firmly consistent across every Mate Summary page: the Summary repeats Mate's framings verbatim; the wiki's senior corrections, citations, and cross-page synthesis remain incremental value.

## [2026-05-09] ingest | Mate Academy — Test Plan (theory)
- source: wiki/sources/mate-academy-test-plan-detailed.md
- new pages: none
- touched: concepts/test-plan (sources to 2; added Mate's 8-step authoring process; flagged the test-plan-vs-test-strategy framing inconsistency vs the STLC lesson), concepts/entry-and-exit-criteria (sources to 2; added **Suspension criteria** as the third gate type — the wiki triplet is now entry/suspension/exit), wiki/index.md
- notes: opens a short dedicated lesson — "Test Plan" — only 2 sidebar items (Theory + Useful links). Three notable items: (1) **Mate introduces Suspension criteria** for the first time — the third gate type alongside entry and exit. The wiki's entry-and-exit-criteria.md page is upgraded to cover the full ISTQB triplet plus implicit resumption criteria; (2) ⚠️ **Internal Mate inconsistency** — this lesson treats Test Strategy as **Step 2 *inside* the Test Plan**, while the STLC lesson treated them as **separate cross-project documents**. The wiki already noted the variance on test-strategy.md; Mate confirms the inconsistency by holding both views across two lessons; (3) **Mate's 8-step process is pedagogical, not industry standard** — IEEE 829 and ISTQB structure plans differently. The wiki captures both views without picking. Open threads: the "execution rate must be 100%" claim is overstated for real-world projects; living-document framing for Agile.

## [2026-05-09] ingest | Mate Academy — Requirements (theory)
- source: wiki/sources/mate-academy-requirements.md
- new pages: concepts/requirements (umbrella), concepts/user-story, concepts/use-case, concepts/acceptance-criteria, concepts/requirements-quality-criteria
- touched: concepts/agile (user-story + acceptance-criteria forecasts resolved), concepts/non-functional-testing (added Mate's caveat that implicit ≠ non-functional — corrects wiki's earlier loose mapping), wiki/index.md
- notes: **Massive single-page ingest** — Mate's first Requirements theory page covers definition, roles (BA/PO-PM/team), types (explicit/implicit), levels (business/user/product), formats (use-case + user story + PRD/SRS/FS), functional-vs-non-functional, and the 5 quality criteria. **Resolves multiple long-standing forecasts**: (1) **User Story** — forecast on agile.md; now sourced with the canonical *As [who] I want [what] so that [why]* format; (2) **Acceptance Criteria** — forecast on agile.md; now sourced as the testable conditions that gate stories. Senior moves: (1) **Cited IEEE 830 / ISO 29148** for the 5 quality criteria; (2) **Added INVEST criteria** for user stories specifically (Bill Wake) — Mate uses general criteria but doesn't name INVEST; (3) **Added 3 C's framing** (Card/Conversation/Confirmation, Ron Jeffries); (4) ⚠️ **Mate corrects a wiki framing**: "implicit ≠ non-functional" — the wiki had been treating these loosely. Updated non-functional-testing.md with the proper four-quadrant breakdown (explicit×functional, explicit×non-functional, implicit×functional, implicit×non-functional); (5) **Functional/non-functional verb mnemonic** captured: "must do" (functional) vs "shall be" (non-functional). Open threads: BABOK / IIBA, 3 Amigos meetings, story splitting techniques, epic/theme/initiative hierarchy, Cucumber/BDD as a tool entity.

## [2026-05-09] ingest | Mate Academy — Jira and TestRail (overview theory)
- source: wiki/sources/mate-academy-jira-testrail-overview.md
- new pages: entities/asana, entities/trello, entities/focalboard, entities/testomat, entities/testim
- touched: wiki/index.md
- notes: opens a new lesson — "TestRail & Jira" — sidebar has overview, Jira Overview, Jira Board, Useful links, Tech Check. Five new tool entity pages from Mate's alternatives lists. ⚠️ **Mate category mistake flagged**: Mate lists **Testim as a TestRail alternative** — that's wrong. Testim is *test automation* (Selenium/Cypress competitor), not test management (TestRail/Zephyr competitor). The entity page calls this out explicitly as a senior interview gotcha. Other entities are properly categorized: Asana/Trello/Focalboard are PM/issue-tracker alternatives to Jira; Testomat is a real TestRail alternative. Open thread: PM-vs-bug-tracker-vs-test-management distinction is fuzzy in Mate's coverage; senior interview answer should name the *primary* category for each tool.

## [2026-05-09] ingest | Mate Academy — Jira Overview (theory)
- source: wiki/sources/mate-academy-jira-overview.md
- new pages: none
- touched: entities/jira (sources to 2; major expansion with Issue Types section [Epic/Story/Task/Bug/Sub-task hierarchy], Issue Linking section [relates-to/blocks/blocked-by], comprehensive Issue Fields list including the "comments hold critical context" senior tip), concepts/user-story (sources to 2; Epic forecast resolved — Epic now sourced via Jira; Theme/Initiative still pending as scaled-Agile concepts), wiki/index.md
- notes: hands-on Jira walkthrough. Significant additions to entities/jira: (1) **Epic → Story/Task/Bug → Sub-task hierarchy** captured; (2) **Issue linking semantics** (relates-to/blocks/blocked-by) — the block / blocked-by are senior-relevant for surfacing dependencies; (3) **Full issue field list** with the senior tip "comments hold critical context that often disappears in handoffs"; (4) **Mate's closing line** — *"setting up efficient processes in Jira" is part of the QA role* — aligns with the wiki's qa-vs-qc framing where QA work includes process design. Resolves the Epic forecast on user-story.md. Theme/Initiative remain pending (scaled-Agile concepts).

## [2026-05-09] ingest | Mate Academy — Jira Board (theory)
- source: wiki/sources/mate-academy-jira-board.md
- new pages: none
- touched: entities/jira (sources to 3; added Workflow Customization subsection + Sprint Mechanics section), wiki/index.md
- notes: hands-on continuation of Jira mechanics: sprint workflow (estimate → drag to sprint backlog → start sprint), time logging (Log work feature), custom workflow configuration (Manage workflow, replacing default any-to-any transitions with explicit ones). Mate's worked example workflow: To Do → In Progress → In Review → Testing → Done. **The "QA designs workflows" thread continues** — Mate now states it twice in this lesson, reinforcing the wiki's qa-vs-qc framing. Time logging vs story points reinforced as complementary (estimate up front, track actual). Real-world workflow complexity (validators, conditions, post-functions) flagged as senior gap Mate skips.

## [2026-05-11] query | Bootstrapping QA process at a startup (synthesized from real bootstrap session)
- new pages: topics/qa-process-bootstrap-startup
- touched: wiki/index.md (Topics section: first entry — was previously empty)
- notes: filed as a topic, not from a source. Triggered by the user asking "what about our internal wiki?" during a live session bootstrapping QA for Growth Channel (Jira project GROW + Zephyr Scale + Confluence pending). The 5-step recipe (recon → tracker structure → test-management folders → smoke suite → strategy + bug template) is the actual sequence executed in that session, generalized. Cross-refs into [[concepts/test-strategy]], [[concepts/smoke-testing]], [[concepts/bug-report]], [[concepts/regression-testing]], [[concepts/decomposition]], [[concepts/entry-and-exit-criteria]], [[concepts/qa-vs-qc]], [[entities/jira]], [[entities/zephyr]]. **Captures one operational gotcha** worth surfacing to future selves: Jira components cannot be created via Atlassian REST API / MCP — UI only. Three other candidate wiki updates from the same session (a public-site-recon pattern, operational additions to entities/jira and entities/zephyr, a new entities/mcp-atlassian page) were proposed but the user opted to file only this synthesis topic for now. Tagged `interview` because the recipe answers a real senior-QA interview question ("how would you stand up QA at a new company?"). Topics section was empty before this entry — this is the first one.

## [2026-05-11] query | Marketing-site audit recipe + bug-report "visual proof at file time" senior tip
- new pages: topics/marketing-site-audit-recipe
- touched: concepts/bug-report (added "Visual proof — capture at file time, not later" subsection under the seven essential fields; senior tip codifies a lesson from a live bug-filing session), wiki/index.md (Topics: 2 entries now)
- notes: filed from operational practice, not from an ingested source. The audit recipe generalises the actual pattern executed in a Growth Channel session — Python crawler for link status, Playwright for console/network, curl for redirect chains, triage by suppressing known-noise — into a cross-job recipe. Sister page to topics/qa-process-bootstrap-startup (Step 1 of that recipe is essentially "run this audit"). The bug-report addition captures three senior-only points Mate doesn't mention: (1) deferred "screenshot to be attached" rots; (2) capturing proof doubles as fact-checking the diagnosis — real example: corrected a wrong root-cause in the same session; (3) per-bug-type artifact taxonomy (UI / runtime / network / backend / performance). Cross-refs into [[concepts/smoke-testing]], [[concepts/regression-testing]], [[concepts/decomposition]], [[concepts/security-testing]], [[entities/playwright]]. Open threads: TypeScript reference implementation, automated Jira filing from CI, sibling a11y/performance recipes.

## [2026-05-11] query | "Test case per bug" — senior nuance added to regression-testing
- new pages: none
- touched: concepts/regression-testing (added section "Add a regression test for every bug we find — when this rule helps and when it hurts" — covers the conventional rule, the senior nuance, per-bug triage signals, test-the-feature-not-the-bug-shape principle, and when a regression test isn't the right artifact at all)
- notes: filed from a live session question — user asked whether "create a test case for every bug" is good practice. The conventional advice is reductive; the senior version replaces a blanket rule with a per-bug triage decision (signal table included). Adds three "non-regression-test" durable safeguards: content-lint / synthetic audit / perf budget. Calls out that the test should encode the feature's expected behavior, not the specific bug shape, with a worked example (a NaN-coordinate map bug should produce "renders a working map with marker" not "doesn't throw NaN"). No new sources ingested — operational synthesis. Cross-refs [[bug-report]] (the Expected field is the assertion the test should encode).

## [2026-05-11] query | Plan a Playwright automation suite for Growth Channel (tiered, deferred-auth shape)
- new pages: topics/playwright-suite-tiered
- touched: index.md (added new topic under Topics)
- notes: filed from a live planning session. User wanted a Playwright automation plan starting from the existing scripts/site-audit.mjs and scripts/site-audit-batch.mjs, with marketing-site synthetics and bug-regression tests built now, app-level tests deferred until a test account is provisioned. Pulled 12 open GROW bugs from Jira; 11 are regressable from the public site (GROW-8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18), 1 is app-only (GROW-7) and parked for the deferred tier. The wiki page is the transferable methodology — three tiers (synthetics / bug-regression / deferred-app), soft-assert vs hard-assert split, noise-allowlist discipline with required reason comments, Jira-ID spec naming convention, the "scaffold the seam, leave it empty" pattern for the deferred tier, and the migration from ad-hoc chromium.launch() scripts to @playwright/test. Closes the open thread on line 137 of topics/marketing-site-audit-recipe. The Growth Channel-specific operational doc (concrete URL inventory, bug list with assertion type per ticket, CI cadence) is being filed separately in Confluence GCQA as "QA Automation Initiative v1," not in the wiki — per the wiki/project separation rule.

## [2026-05-12] query | Senior nuance added to regression-testing — locator drift / silent false-negatives
- new pages: none
- touched: concepts/regression-testing (added section "Locator drift: when a regression spec silently stops asserting" — covers the failure mode where a regression spec's locator depends on a surface property that drifts, causing skip-on-not-found to silently pass while the bug remains live; the two-part cure (match by the bug's actual signal, treat "found nothing" as an intentional assertion not a defensive skip); worked example from a live finding where a CTA-text-based locator missed and the spec skipped while the bug was reproducible in production)
- notes: filed from a live session. User asked to manually verify GROW-12 on /meta-ads-request-demo because the page "looked fine." Investigation revealed the regression spec was giving a false-negative: it matched the link by visible CTA text and skipped on not-found, while the actual dead-link href was on the page (and on two others). Rewrote the spec to match by href pattern; failed red on all 3 affected pages. The wiki nuance generalizes the lesson — the right locator for a regression spec is the property whose unchanged presence IS the bug; anything more fragile (visible text, css class, aria-label) is a false-negative waiting to happen. Also re-verified GROW-12 on Jira with comment documenting the rewrite. Cross-refs [[bug-report]] (the Expected field as the basis for the assertion).

## [2026-05-12] lint | Wiki updates from live GROW-9/12/15 audit session — transferable lessons captured
- new pages: none
- touched: concepts/severity-and-priority, concepts/bug-report, topics/marketing-site-audit-recipe, topics/playwright-suite-tiered
- notes: filed from a live session that audited all 12 GROW bugs against the wiki severity/priority framework + Strategy v1 matrix, plus a series of bug-report and automation rewrites that surfaced transferable lessons.
  (1) concepts/severity-and-priority — added new H2 "Scope as a severity multiplier — when it's legitimate" with rule + guardrails + worked examples. Partially closes the open thread on severity calibration (now: how to detect inflation systematically remains open).
  (2) concepts/bug-report — added two new subsections. Under "Steps to reproduce — quality bar": "Make it readable by any role" (manual numbered path + optional speed-up snippet, never one without the other) and "Match the bug's signal, not paraphrased surface text" (bug-report analogue of the locator-drift principle from concepts/regression-testing). New H2 "Description vs comments — what belongs where": dense actionable description vs append-only audit-trail comments, plus a practical rule that meta-commentary about the ticket itself belongs in comments.
  (3) topics/marketing-site-audit-recipe — expanded "Suppress bot-detection noise" step with a Known bot-block patterns table (LinkedIn 999, Facebook 400/403, Wellfound/AngelList 403, X 400/403, Instagram 401) + 4-rule discipline list (justification comments required, browser-verify before adding, never allowlist your own site, periodic audit). Replaces the previous 3-line bullet list.
  (4) topics/playwright-suite-tiered — added new H2 "Reporting and triage" before "Senior gotchas". Covers Allure vs Playwright HTML choice, the test-parameters-not-step-titles pattern with navigate() helper, metadata fixtures (tagRegression/tagSynthetics) instead of per-test boilerplate, the allure.issue(url, name) signature gotcha, the --reporter=<name> CLI flag replacing the config array (footgun), and video: retain-on-failure as a near-free triage win.
  Triggered by: GROW-12 v1 false-negative + Steps to Reproduce paraphrasing problem, GROW-15 bash-only Steps + scope-multiplier discussion, GROW-9 severity-S2-tbc resolution with intermittency data, and the Allure-report polish thread (parameter chips, parentSuite override, issue() signature). The Confluence Strategy v1 already has the Growth-Channel-specific scope multiplier rule (page 425985 v3); the wiki now has the cross-job transferable version. Cross-refs added between bug-report and regression-testing on the locator/signal principle.
