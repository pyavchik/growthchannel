# SeniorQA — Web App Testing Template

A **clonable template repo** for testing any web app, plus an LLM-maintained QA knowledge base.

## How to use

```bash
# Each time you start testing a new web app:
git clone <this-repo-url> my-app-qa
cd my-app-qa

# Read the playbook
open PLAYBOOK.md

# Edit the numbered templates in place; copy per-instance templates as you go.
# When you're done, push my-app-qa/ to its own repo or keep it private.
```

## What's in here

```
SeniorQA/
├── README.md              ← you are here
├── PLAYBOOK.md            ← the start-to-finish QA workflow
│
├── 01-test-plan.md        ← edit in place per project
├── 02-decomposition.md    ← edit in place per project
├── 03-rtm.csv             ← edit in place per project
├── 04-test-cycle-report.md ← edit at end of cycle
│
├── test-cases/            ← _template.md → copy per area
├── bug-reports/           ← _template.md → copy per defect
├── checklists/            ← starter web-app + UI-elements checklists
├── evidence/              ← screenshots, videos, logs
├── reports/               ← cycle reports go here
│
├── reference/             ← cheat sheets (one-page each)
│   ├── testing-principles.md
│   ├── severity-priority.md
│   ├── bug-lifecycle.md
│   └── test-design-quick.md
│
├── wiki/                  ← deep knowledge base (the LLM Wiki)
│   ├── concepts/          ← 85 concept pages
│   ├── entities/          ← 21 tool/standard entities
│   ├── sources/           ← 53 ingested sources
│   └── index.md
│
└── raw/                   ← drop new sources here for the wiki LLM to ingest
```

## Workflow at a glance

| Phase | File | What you do |
|---|---|---|
| 1. Plan | `01-test-plan.md` | Fill in scope, strategy, criteria, schedule |
| 2. Decompose | `02-decomposition.md` | Carve the product into testing folders |
| 3. Design | `test-cases/` | Write test cases per decomposed area |
| 4. Trace | `03-rtm.csv` | Map requirements → test cases |
| 5. Execute | run cases, log defects in `bug-reports/` | |
| 6. Report | `04-test-cycle-report.md` | Compile metrics, retro |

The full walkthrough is in [`PLAYBOOK.md`](PLAYBOOK.md).

## When you need depth

The cheat sheets in `reference/` cover the most-used material. For deeper questions, the `wiki/` is a 53-source, 85-concept, 21-entity knowledge base on senior QA practice. Start at `wiki/index.md`.

## Maintaining the wiki

The wiki schema (`wiki/CLAUDE.md`) tells an LLM how to ingest new sources, file them, and update concept pages. Drop articles, specs, or notes into `raw/` and ask the LLM to ingest. The wiki grows over time.
