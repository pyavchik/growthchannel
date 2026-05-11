---
type: entity
tags: [standard, quality, iso, current]
sources: 1
updated: 2026-05-09
---

# ISO/IEC 25010

International standard for software product quality, published **2011-03-01** as part of the **SQuaRE** series (Systems and software Quality Requirements and Evaluation). Successor to [[iso-9126]]. ([[sources/wikipedia-iso-iec-9126]])

## Status

- **Current standard** for software quality models (as of last source).
- Replaces [[iso-9126]] (which had been the standard since 1991, revised 2001).

## The eight characteristics

Expanded from ISO 9126's six. Total: **8 characteristics, 31 sub-characteristics**.

1. **Functional Suitability** (was "Functionality")
2. **Performance Efficiency** (was "Efficiency")
3. **Compatibility** *(new)*
4. **Usability**
5. **Reliability**
6. **Security** *(promoted from a Functionality sub-characteristic to top-level, with 5 sub-characteristics: confidentiality, integrity, non-repudiation, accountability, authenticity)*
7. **Maintainability**
8. **Portability**

## Notable changes from [[iso-9126]]

- **Functionality → Functional Suitability** with refined sub-characteristics.
- **Efficiency → Performance Efficiency**.
- **Compatibility** newly added at the top level.
- **Security** elevated from Functionality sub-characteristic → top-level characteristic. This reflects how the world changed between 2001 and 2011: security stopped being a "feature" and became a property of the whole system.
- **Usability** gained sub-characteristics: *user error protection*, *accessibility*.
- **Reliability** gained: *availability*.
- **Maintainability** gained: *modularity*, *reusability*.

## Why this matters for senior QA

- Most modern enterprise QA processes reference 25010, not 9126.
- The promotion of **Security** to a top-level characteristic mirrors how it's organized inside engineering teams (dedicated security functions, threat modeling as a quality gate).
- The addition of **Compatibility** acknowledges that software increasingly lives in ecosystems — backwards compatibility, cross-browser, cross-platform — rather than as standalone products.

## Related

- [[iso-9126]] — predecessor; still taught in some QA courses (e.g., Mate Academy).
- [[concepts/software-quality-characteristics]] — concept page covering both standards' decompositions.
- [[concepts/software-quality]] — umbrella concept.

## Open threads

- Need a primary source — Wikipedia is tertiary. Ingest the actual ISO/IEC 25010:2011 document or a high-quality secondary write-up to confirm sub-characteristic details.
- The full 31-sub-characteristic list is not on this page yet — only the changed ones are listed. Expand once a more detailed source is ingested.
