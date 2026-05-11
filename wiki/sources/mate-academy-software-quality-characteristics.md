---
type: source
tags: [interview, fundamentals, mate-academy, iso-9126]
url: https://mate.academy/en/study/qa/qa-manual/what-is-qa?learnItemsFilter=Theory&section=theory&theoryId=3869&videoId=1409
ingested: 2026-05-09
---

# Mate Academy — Software Quality Characteristics (theory)

Second theory page of the "What is QA" lesson. Introduces ISO 9126 software quality characteristics and the **PURE FM** mnemonic.

## Key takeaways

- Quality is relative: a bug-free product can still fail by being unpopular, uncompetitive, or unprofitable. End-user satisfaction is one face of quality; the structured face is a set of measurable characteristics.
- The lesson uses **ISO 9126** (six characteristics). Worth remembering — ISO 9126 was superseded by ISO/IEC 25010 in 2011, which expands to eight characteristics. Mate Academy still teaches the older model.
- **The six characteristics (PURE FM):** Portability, Usability, Reliability, Efficiency, Functionality, Maintainability.
- **Reliability** is explicitly tied to *implicit* requirements; its sub-attributes are **stability**, **security**, **recoverability**.
- **Efficiency** has two sides: **technical** (resource use) and **business** (competitiveness, profitability) — interesting framing not always present in other definitions.
- **Maintainability** is described in operational terms: deploy times, bug-fix turnaround, microservice splits — i.e., quality of the *codebase*, not just the product.

## The six characteristics in detail

| Characteristic | Definition | Examples |
|---|---|---|
| Functionality | How the product complies with requirements; how well it satisfies described functions | Login form logs the user in; registration form creates a new user |
| Reliability | Stability + security + recoverability under load and failure | 200 parallel login sessions; 100 new accounts/min; recovers fast from crashes |
| Usability | Convenience, pleasantness, learnability | Time-to-proficiency for a new user |
| Efficiency | Technical (resource use) + business (competitiveness, profitability) | "Are we better than competitors? Are we profitable?" |
| Maintainability | Ease of maintenance, modification, metric collection | Code review/refactoring lift it; 2-day fix turnaround; 30-min deploy; microservice split |
| Portability | Moving between systems of similar architecture | Transferring installed program files to another computer; reinstalling from distribution |

## Quotes worth keeping

> Quality is quite a relative concept. Our product may be bug-free but not profitable.

> Reliability concerns more with IMplicit requirements.

## Open questions / gaps to chase

- Mate Academy teaches ISO 9126 (deprecated). Modern reference is **ISO/IEC 25010** — adds **Compatibility** and **Security** as top-level characteristics, splits Efficiency into Performance Efficiency, etc. → ingest a 25010 source and flag the contradiction.
- The "Efficiency: business" sub-attribute is unusual — most quality models treat business outcomes as a separate concern (product/market fit), not a quality characteristic. Worth noting as a Mate-Academy framing choice.
- No mention of **non-functional vs functional** requirements as a top-level axis — but Functionality vs the other five maps directly onto that distinction. Worth making explicit on the [[concepts/software-quality]] page.
