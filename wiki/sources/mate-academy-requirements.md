---
type: source
tags: [interview, fundamentals, mate-academy, requirements, user-story, acceptance-criteria]
url: https://mate.academy/en/study/qa/qa-manual/requirements?learnItemsFilter=Theory&section=theory&theoryId=477
ingested: 2026-05-09
---

# Mate Academy — Requirements (theory)

First theory page of the **Requirements** lesson — a substantial single-page treatment covering definition, types, levels, formats, and quality criteria. Sidebar items: this page, Types of Requirements, Requirements quality, Useful links, Summary.

## What is a requirement

> A **requirement** is a specified functional or physical need that a particular software must fulfill. Requirements for an application or a new feature are essential from the perspective of software testing. However, since requirements cannot always be documented, **the main criterion for the quality of a requirement is whether the software meets these requirements**.

## Roles in requirements management

- **Business Analyst** — market research, business solutions, business cases.
- **Product Owner / Product Manager** — fully responsible for software product success from a business perspective.
- **Project Team** — analysis and implementation of provided requirements.

## Types of requirements

### Explicit requirements

> The simplest and easiest to test. They are typically created by stakeholders for the development team, and may include detailed design specifications, acceptance criteria, or wireframes.

> But what if there are no explicit requirements? In such cases, **these requirements are always stated *somewhere*, even when there's no formal design document available** — claims made in user documentation or marketing materials.

### Implicit requirements

> Implicit requirements are the expectations of users that aren't expressly stated. While a design document might not mention performance, usability, availability, and security, these requirements are inherent to modern software.

Mate's worked example: a cloud storage product where modifying a share URL lets you view other users' private content — *"a critical bug: a breach of the implicit requirement that only shared content should be accessible."*

> ⚠️ **Mate's important caveat**: While implicit requirements are sometimes called "non-functional," **this term isn't entirely accurate**. Implicit requirements can pertain to any aspect of a product, including performance and security.

(This contradicts the wiki's earlier framing on [[non-functional-testing]] which used the implicit/non-functional mapping loosely. Worth flagging.)

## Levels of requirements

### Business requirements

> Define a project's business needs and the criteria for its success. They describe **why** a project is needed, **whom** it will benefit, **when** and **where** it will take place, and what standards will be used to evaluate it. These requirements focus on the project's business needs rather than its implementation details — outlining the **what** and **why** rather than the **how**.

### User requirements

Divided into **use cases** and **user stories**.

#### Use Case

> Each use case is a list of steps needed to achieve a goal, typically defining interactions between a role (known in UML as an "actor") and a system. The actor can be a human or an external system.

Steps:

1. Identify roles (e.g., bank employee, client, system).
2. Determine required actions.
3. Start the use case — system reacts to every action.
4. Result: comprehensive graph showing all role-system interactions.

#### User Story

> A user story is an informal, general explanation of a software feature written from the end user's perspective.

Format:

```
As [who], I want [what] so that [why]
```

Example: *"As a manager, I want to be able to understand my colleagues' progress, so I can better report our success and failures."*

> User stories usually contain **acceptance criteria**, which are points that help determine whether the user story was implemented correctly. These criteria **must be precise and unambiguous**. A well-written criterion should specify what exactly should be tested in the context of a user story.

> For testers, it's crucial that the criteria are testable. **If a criterion cannot be tested, it's impossible to confirm that the user story was implemented correctly.**

### Product requirements

> Managed using a **product backlog** — a comprehensive list of new features, changes, bug fixes, infrastructure changes, etc. Items take various formats; user stories are the most common.

Two key documents:

- **Software Requirements Specification (SRS / PRD — Product Requirements Document)** — *what* the program should do. Non-technical, excludes details on *how*.
- **Functional Specification (FS)** — *how* the product will be made and function. Technical: database design, server code, etc. Should always be kept up to date.

## Functional vs. Non-Functional Requirements

### Functional requirements

> Specify the functionality, features, and behavior. Need to be **clear, simple, and unambiguous**. Format: *"The system **must do** [requirement]."*

### Non-functional requirements

> Describe the product's **quality attributes**: performance, usability, reliability, security. Format: *"The system **shall be** [requirement]."*

Mate enumerates 6 categories of non-functional:

- **Architectural constraints** — hardware/system requirements.
- **User & human factors** — user profiles, skill levels.
- **Performance metrics** — response time, throughput.
- **Documentation requirements** — what user-facing docs need to exist.
- **Security measures** — authentication, vulnerability protection.
- **UI and architecture design** — design guidelines, architectural patterns (e.g., SOA).

## Requirements Quality Criteria ("Requirements to the Requirements")

Five criteria — this is *the* canonical list for evaluating requirement quality:

### Atomicity

> Should be the simplest possible statement that can't be split into smaller pieces.

Bad: *"The system shall provide the opportunity to book the flight, purchase a ticket, reserve a hotel room, reserve a car, and provide information about attractions."*

Good: split into 5 separate atomic requirements.

### Consistency

> Does not contradict any other requirement, and aligns with all authoritative external documentation.

Includes terminology — "prompt" vs "cue" used inconsistently is itself an inconsistency.

### Unambiguity

> Has only one interpretation and expresses objective facts.

Mate's example: *"The system shall not accept passwords longer than 15 characters"* is ambiguous — does it block typing, truncate, or display an error?

Good: *"The system shall not accept passwords longer than 15 characters. If the user enters more than 15 characters while choosing the password, an error message shall ask the user to correct it."*

### Completeness

> Should be fully stated in one place with no missing information, describing all possible conditions.

Mate's example: *"REQ1: destination country not displayed for flights within the U.S. REQ2: For overseas flights, the system shall display a destination country"* — but what about Canada and Mexico (neither within U.S. nor overseas)?

### Testability

> Should be verifiable through testing, with clear, precise, and unambiguous wording.

Mate's "watch out for" lists:

- **Untestable adjectives**: robust, safe, accurate, effective, efficient, expandable, flexible, maintainable, reliable, user-friendly, adequate.
- **Untestable adverbs**: quickly, safely, in a timely manner.
- **Nonspecific**: etc., and/or.
- **Modifying phrases**: as appropriate, as required, if necessary.
- **Vague words**: manage, handle.
- **Indefinite pronouns**: few, many, most, several.

Bad: *"The system shall resist concurrent usage by many users."*

Good: *"The system shall resist concurrent usage by 1,200 users."*

## Quotes worth keeping

> Implicit requirements are the expectations of users that aren't expressly stated... While implicit requirements are sometimes called "non-functional," this term isn't entirely accurate.

> The system **must do** [functional requirement]. The system **shall be** [non-functional requirement].

> If a criterion cannot be tested, it's impossible to confirm that the user story was implemented correctly.

## Slide deck

- https://docs.google.com/presentation/d/1X0zuviHB0eZkm1TjFIAUcDDSuuVIHE9pATXHBbQtp2o/edit?usp=sharing

## External resources Mate links

- [SRS document with example](https://krazytech.com/projects/sample-software-requirements-specificationsrs-report-airline-database)
- [Product Requirements Document](https://www.productplan.com/glossary/product-requirements-document/)
- [Functional Specification Document](https://www.nopio.com/blog/functional-specification-document/)
- [How to write clear user stories (dou.ua, Ukrainian)](https://dou.ua/lenta/articles/clear-user-stories/)

## Open questions / gaps to chase

- ⚠️ **Mate flags that "implicit = non-functional" is inaccurate.** This contradicts the wiki's loose framing on [[non-functional-testing]]. Update.
- **Forecasts resolved**: User story (forecast on [[concepts/agile]]); Acceptance criteria (forecast on [[concepts/agile]]). Now sourced.
- **NEW concept**: Use case + UML actor.
- **NEW concept**: Requirements quality criteria (atomic/consistent/unambiguous/complete/testable).
- **NEW concept**: SRS / PRD / FS formal document types.
- **NEW roles**: Business Analyst, PO/PM in requirements management — overlaps with [[stakeholder]] but more specific.
- **INVEST criteria** for user stories specifically — Independent, Negotiable, Valuable, Estimable, Small, Testable. Mate doesn't use this name; the wiki should.
- **3 C's of user stories** (Ron Jeffries) — Card, Conversation, Confirmation. Senior framing.
- **BABOK / IIBA** — Business Analysis Body of Knowledge. Formal source for requirements practices.
- **IEEE 830 / ISO/IEC/IEEE 29148** — formal requirements engineering standards. The 5 quality criteria are derived from these.
- "Functional = must do, non-functional = shall be" — Mate's mnemonic is clean but slightly contestable. Real specs mix verbs.
