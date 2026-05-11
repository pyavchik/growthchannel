---
type: source
tags: [interview, fundamentals, mate-academy, testing-types]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3872
ingested: 2026-05-09
---

# Mate Academy — Code Execution & System Understanding (theory)

First theory page of the **Testing Types** lesson. Introduces the lesson framing ("testing types are approaches/techniques applied at a given level using an appropriate method") and covers two classification axes: *code execution status* and *system understanding*.

## Lesson framing

> Software testing types are the approaches and techniques applied at a given level using an appropriate method to address the test requirements efficiently.

The lesson sidebar lists 7 axes Mate Academy uses to classify testing:

1. **Code execution** — static vs dynamic *(this page)*
2. **System understanding** — black/white/grey box *(this page)*
3. Levels of Testing
4. Scenarios
5. Related to changes
6. Preparation Status
7. Automation Status
8. By object of Testing

(So testing types are not a single taxonomy but multiple cross-cutting axes — important framing for the wiki.)

## Code execution status

### Static testing

> Initially examines the source code and software project documentation to catch and *prevent defects* early in the software testing life cycle.

- Also called **non-execution technique** or **verification testing**.
- Activities: **code review**, **code refactoring** (erasing previous code or its approval), **documentation testing** (seeking logical inaccuracies).
- Advantage: **lower bug cost** — a bug in a working product is more expensive than one caught in review.

### Dynamic testing

> Can be described by methods, levels, and types of underlying quality assurance activities. Performed after the static testing. Part of product **validation**.

- Execution-based.
- Note the *verification vs validation* framing tucked into these definitions: static = verification, dynamic = validation. Worth its own concept page.

## System understanding

Three levels based on how much the tester knows about the system internals:

### Black box

> Testing from the end user's perspective. Performing black box testing, you don't know (or don't think) about how the system works. You only use the system and report bugs as the end-user.

### White box

> Testing with visible code. White box testing requires code understanding because, here, code is the primary source of information about the product.

Example given:

```js
const sum = (a, b) => {
  if (a + b > 0) {
    return 'Positive result';
  }
  return 'Negative result';
};
```

> Knowing how code works, you can find errors and create test scenarios on how to test it.

(The example happens to demonstrate a defect: a sum of 0 returns 'Negative result' even though it's neither positive nor negative — the kind of edge case white-box testing surfaces.)

### Grey box

> Testing in which you partially know how the product works. Testing the product from the position of an end user but using additional tools for better bug localization.

Example: opening browser **DevTools** to identify whether a bug is frontend or backend.

## Quotes worth keeping

> The advantage of static testing is the lower bug cost since a bug in a working product is more expensive.

> Black box: you only use the system and report bugs as the end-user.

> Grey box: testing the product from the position of an end user but using additional tools for better bug localization.

## Open questions / gaps to chase

- The **verification vs validation** distinction is implicit here (static = verification, dynamic = validation) but not named explicitly. Worth its own concept page when a source explicitly defines them.
- Static testing is described as a **defect prevention** activity — this is a contradiction-resolver for the [[concepts/software-testing-goals]] open thread (Mate Academy's "main goals" page omitted defect prevention; here they implicitly bring it back).
- The white-box `sum` example contains an unflagged defect (a+b == 0 → "Negative result"). Mate Academy may have intended this as a teaching moment, or it may be a typo. Worth noting if the lesson elsewhere addresses it.
