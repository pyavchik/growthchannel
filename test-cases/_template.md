# [TC-XXX] Test Case Title

> Copy this template per test case. Filename: `<area>/TC-XXX-short-title.md` (one folder per decomposition area). See `wiki/concepts/test-case.md` for the full structure rationale, including the "Steps to Perform vs Steps to Reproduce" terminology distinction.

| Field | Value |
|---|---|
| **Test Case ID** | TC-XXX |
| **Title** | [self-describing — by the title alone, the reader should know what to check] |
| **Area** | [from `02-decomposition.md`] |
| **Type** | Functional / GUI / Performance / Security / Compatibility / Usability / Database |
| **Priority** | Critical / High / Medium / Low |
| **Automation status** | Automated / Candidate / Not a candidate |
| **Linked requirement(s)** | REQ-XXX (from `03-rtm.csv`) |
| **Author** | |
| **Date** | YYYY-MM-DD |

## Preconditions

- [What must be true before the steps run. e.g., "User is logged in as a paid subscriber."]
- [Test data: e.g., "User account `test123` with password `Test123!` exists."]

## Test data

- [Inline data, or link to attachments]

## Steps to perform

> *Steps to **perform** — not "reproduce." See `wiki/concepts/test-case.md` for why.*

1. [Action]
2. [Action]
3. [Action]

## Expected result

- [Specific, testable, observable outcome]
- [Multiple bullets for multi-part expected results]

## Execution status

| Cycle | Date | Status | Notes |
|---|---|---|---|
| 1 | YYYY-MM-DD | Passed / Failed / Blocked / Skipped | (link to bug-report if Failed) |

## Attachments / evidence

- [Link to file in `evidence/`]
