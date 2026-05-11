---
type: source
tags: [interview, fundamentals, mate-academy, test-design, recap]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=326
ingested: 2026-05-09
---

# Mate Academy — Test Design Techniques (Summary)

The lesson's **summary page**. Consolidates all 5 prior content theory pages on a single screen with anchors. Sections: Equivalence Class Testing, Boundary Value Testing, Decision Table Testing, State Transition Diagram, Pairwise Technique, Risk Testing, Requirements Traceability Matrix, Permission Testing.

## Status: recap, not independent corroboration

Text is essentially identical to the five prior content theory pages already in the wiki:

- [[mate-academy-equivalence-classes-boundary-values]]
- [[mate-academy-decision-table]]
- [[mate-academy-state-transition-diagram]]
- [[mate-academy-pairwise]]
- [[mate-academy-risk-rtm-permission]]

Treat this URL as the **landing page for the lesson**. *No source counts bumped on concept pages.*

## ⚠️ Internal inconsistency surfaced

The Summary contains a **direct contradiction** with the original Pairwise theory page:

| Page | Claim |
|---|---|
| [[mate-academy-pairwise]] (original) | "Most defects are caused by the interaction of **at least** two factors." |
| This Summary | "Most defects are caused by the interaction of **at most** two factors." |

These are **opposite** statements:

- **"At least 2"** — defects involve *2 or more* factors interacting; pairwise might be insufficient and you'd need 3-way or higher.
- **"At most 2"** — defects involve *1 or 2 factors* (mostly); pairwise is *enough* because higher-order interactions are rare.

The empirically correct version (per Kuhn & Wallace at NIST) is **"at most 2"** — most defects in studied systems involve only 1 or 2 factors interacting. The Summary aligns with this; the original Pairwise page is a typo.

The wiki's [[concepts/pairwise-testing]] page already captured the empirical finding correctly via NIST citations, so the contradiction doesn't require a wiki revision — but it's worth knowing for interview answers: cite the empirical research, not Mate's wording.

## Slide deck

- **Lesson presentation** (Google Slides): https://docs.google.com/presentation/d/1JvDSU4U_Mp27vwgcv8s3XPgmgLPObWktOfrb2y081XA/edit#slide=id.g887ed34094_0_0

## Verifies prior items still stand

The Summary repeats verbatim:

- The age-range overlap (`18-25` vs `25-45` both contain 25) — **still unflagged in the Summary**, confirming Mate hasn't fixed the spec ambiguity. Senior add (file as defect) holds.
- The 3-value BVA rule (on/below/above) — confirmed.
- The "two-cases-cover-it" decision table heuristic — confirmed; the wiki's pushback (failure modes can leak info) holds.
- The "arrows are tests" STD framing — confirmed; the wiki's coverage hierarchy (state/transition/N-switch) holds.
- The RTM "one-to-one" claim — **still wrong in the Summary**, confirming it's the official Mate framing; the wiki's many-to-many correction holds.
- All Mate-omitted topics — OWASP, formal risk model, FSM/Mealy/Moore, Kuhn-Wallace citation, authorization models — none added in the Summary, so the wiki's senior adds are still incremental value.

## Open questions / gaps to chase

- The at-least/at-most contradiction in Mate's own materials is itself a discipline lesson: even authoritative-looking sources have internal inconsistencies; verify with primary research.
- Slide deck visuals may add value if downloaded.
