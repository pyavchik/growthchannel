# Test Plan — [project name]

> Edit this file in place per project. The structure follows Mate's 8-step process; see `wiki/concepts/test-plan.md` for the full rationale.

**Owner:** [QA lead]  •  **Last updated:** [YYYY-MM-DD]  •  **Status:** Draft / Active / Complete

---

## 1. Product analysis

| Question | Answer |
|---|---|
| Who will use it? | |
| What is it used for? | |
| How does it work? | |

## 2. Test strategy

**Testing types in scope:**

- [ ] Functional
- [ ] Usability
- [ ] Compatibility (browsers / OSes / devices)
- [ ] Database
- [ ] Security
- [ ] Performance
- [ ] Localization (if multi-locale)
- [ ] Accessibility (if relevant)

**Effort estimate:** [person-days]

**Risks:**

- [risk 1]
- [risk 2]

## 3. Test objectives

**Features to test (in scope):**

- [feature 1]
- [feature 2]

**Out of scope (explicit — see senior tip in `wiki/concepts/test-plan.md`):**

- [feature X — why excluded]

## 4. Test criteria

### Entry criteria — when can testing start?

- [ ] Software build available for testing.
- [ ] Test environment set up and ready.
- [ ] Test data available.
- [ ] Tools installed and configured.
- [ ] Test plan and test cases reviewed and approved.
- [ ] Development team has completed unit testing.
- [ ] Smoke test on the build passed.

### Suspension criteria — when do we stop the cycle mid-flight?

- [ ] Critical/showstopper bug discovered that blocks most testing.
- [ ] Test environment becomes unstable.
- [ ] Critical dependency unavailable.

### Exit criteria — when can we declare done?

- [ ] All P0/P1 defects resolved.
- [ ] Pass rate ≥ [X]% of executed cases.
- [ ] 100% execution of planned cases (or critical-only-skipped justified).
- [ ] All test cases mapped to requirements via RTM.
- [ ] Required documentation complete.

## 5. Resource planning

| Resource | Person / details |
|---|---|
| QA lead | |
| Testers | |
| Tools | Jira, TestRail, [other] |
| Test environments | [URL / spec] |

## 6. Test environment

| Dimension | Details |
|---|---|
| Browsers (by engine) | Chrome (Blink), Firefox (Gecko), Safari (WebKit) |
| Operating systems | |
| Devices | |
| Test data | |
| Max concurrent users | |
| Hardware requirements | |

## 7. Schedule

| Milestone | Date |
|---|---|
| Planning complete | |
| Test cases complete | |
| Environment ready | |
| Test execution start | |
| Test execution end | |
| Reports / sign-off | |

## 8. Test deliverables

- [x] This test plan
- [ ] Decomposition (`02-decomposition.md`)
- [ ] Test cases in `test-cases/`
- [ ] RTM (`03-rtm.csv`)
- [ ] Bug reports in `bug-reports/`
- [ ] Test cycle report (`04-test-cycle-report.md`)
