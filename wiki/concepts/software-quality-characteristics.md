---
type: concept
tags: [fundamentals, definitions, iso-9126, iso-25010, non-functional]
sources: 3
updated: 2026-05-09
---

# Software Quality Characteristics

A structured decomposition of [[software-quality]] into measurable attributes. Two reference models matter:

- **[[entities/iso-9126|ISO 9126]]** (deprecated 2011) — six characteristics. Mate Academy still teaches this one.
- **[[entities/iso-iec-25010|ISO/IEC 25010]]** (current, since 2011) — eight characteristics, 31 sub-characteristics.

> Quality is quite a relative concept. Our product may be bug-free but not profitable. ([[sources/mate-academy-software-quality-characteristics]])

## ISO 9126 — the six characteristics (PURE FM)

PURE FM is a Mate Academy mnemonic, not the standard's own ordering:

- **P**ortability
- **U**sability
- **R**eliability
- **E**fficiency
- **F**unctionality
- **M**aintainability

### Full sub-characteristics (authoritative — per [[sources/wikipedia-iso-iec-9126]])

| Characteristic | Sub-characteristics |
|---|---|
| Functionality | Suitability, Accuracy, Interoperability, **Security**, Functionality compliance |
| Reliability | **Maturity**, **Fault tolerance**, Recoverability, Reliability compliance |
| Usability | Understandability, Learnability, Operability, Attractiveness, Usability compliance |
| Efficiency | **Time behaviour**, **Resource utilization**, Efficiency compliance |
| Maintainability | Analyzability, Changeability, **Stability**, Testability, Maintainability compliance |
| Portability | Adaptability, Installability, Co-existence, Replaceability, Portability compliance |

> ⚠️ **Contradiction with Mate Academy.** [[sources/mate-academy-software-quality-characteristics]] lists Reliability as *stability + security + recoverability*. The actual ISO 9126 standard ([[sources/wikipedia-iso-iec-9126]]) has Reliability as *Maturity + Fault tolerance + Recoverability + Reliability compliance*. **Security** belongs to **Functionality**, and **Stability** belongs to **Maintainability**. If asked in an interview, follow the standard, not Mate Academy.

> ⚠️ **Contradiction with Mate Academy.** [[sources/mate-academy-software-quality-characteristics]] gives Efficiency as *technical + business*. The standard ([[sources/wikipedia-iso-iec-9126]]) has *Time behaviour + Resource utilization + Efficiency compliance*. "Business efficiency" is **not in the standard** — Mate Academy invented the framing. Useful intuition; not what the standard says.

### What the characteristics actually mean

- **Functionality** — does the software do what it's supposed to? (Includes Security as a sub-characteristic, in the 9126 framing.)
- **Reliability** — does it keep working under load and failure? *Maturity* (defects per release), *Fault tolerance* (graceful degradation), *Recoverability* (how fast crashes are recovered from).
- **Usability** — is it understandable, learnable, operable, attractive?
- **Efficiency** — performance under resource constraint. *Time behaviour* (latency, throughput), *Resource utilization* (CPU, memory, network).
- **Maintainability** — how easy to change without breaking. Includes *Stability* (how change-resistant the software is to side effects, i.e., low coupling) — not the same as "stability of operation," which would be a Reliability concern.
- **Portability** — moving between systems/environments. *Adaptability*, *Installability*, *Co-existence* (with other software), *Replaceability*.

## ISO/IEC 25010 — the eight characteristics

The 2011 successor adds **Compatibility** and elevates **Security** to a top-level characteristic. Renames Functionality → Functional Suitability and Efficiency → Performance Efficiency. ([[sources/wikipedia-iso-iec-9126]])

See [[entities/iso-iec-25010]] for the full list and changes.

## Functional vs non-functional

Of the 9126 six, only **Functionality** maps to functional requirements. The other five are **non-functional**. Same applies to 25010 (Functional Suitability is the functional bucket; everything else is non-functional). ([[concepts/software-quality]])

## Internal / external / quality-in-use metrics

ISO 9126 distinguishes three metric types ([[entities/iso-9126]]):

- **Internal** — static, no runtime (code review, complexity metrics).
- **External** — runtime (latency, error rate, throughput).
- **Quality in use** — real users with real product (task completion, satisfaction).

This is a useful interview-level distinction.

## Testing each characteristic

Each top-level characteristic has a corresponding testing approach:

| Characteristic (9126 → 25010) | Testing concept |
|---|---|
| Functionality / Functional Suitability | [[functional-testing]] |
| Reliability | _not yet covered by a source_ |
| Usability | [[usability-testing]], [[gui-testing]] |
| Efficiency / Performance Efficiency | [[performance-testing]] |
| Maintainability | [[static-testing]] |
| Portability | adjacent to [[compatibility-testing]] / [[localization-testing]] |
| Compatibility *(25010 only)* | [[compatibility-testing]] |
| Security *(top-level in 25010)* | [[security-testing]] |

Plus the i18n architectural concern: [[internationalization-testing]].

## Related

- [[software-quality]] — the umbrella concept.
- [[software-testing]] — what we use to assess these characteristics.
- [[entities/iso-9126]] — the deprecated source standard.
- [[entities/iso-iec-25010]] — current standard.
- [[non-functional-testing]] — the testing-side umbrella for everything except Functional Suitability.

## Open threads

- The full 31-sub-characteristic 25010 list isn't on the 25010 entity page yet — needs a primary or higher-quality source than Wikipedia.
- Mate Academy's "business efficiency" framing is non-standard but not useless — it points at a real concern (is the product profitable? competitive?). Worth a topic-page treatment of "where business outcomes belong in a quality model" once more sources arrive.
