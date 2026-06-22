# Game Task Breakdown

English | [简体中文](README.zh-CN.md)

Game Task Breakdown is a Codex skill for turning game feature requirements into a structured, maintainable delivery system. It helps an AI assistant produce requirement documents, atomic task sheets, dependency chains, acceptance checklists, decision records, open-question logs, and a single-file HTML task workbench.

The skill is designed for game production work where feature scope, client/server behavior, content pipelines, UI states, art/audio/VFX dependencies, and QA evidence all need to stay connected.

## What It Generates

The default output structure is:

```text
docs/v3.x/
  index.html
  requirements.txt
  atomic-tasks.txt
  dependency-chains.txt
  acceptance-checklist.txt
  decisions.txt
  open-questions.txt
  server.js
```

- `requirements.txt`: source of truth for product goals, player experience, scope, rules, and acceptance boundaries.
- `atomic-tasks.txt`: current sprint or high-risk implementation tasks, small enough for one focused AI execution pass.
- `dependency-chains.txt`: prerequisites, blockers, unlock conditions, and parallelizable work.
- `acceptance-checklist.txt`: observable QA steps, boundary cases, failure cases, and required evidence.
- `decisions.txt`: selected options, reasons, timestamps, and impact scope.
- `open-questions.txt`: unresolved questions and the tasks or requirements they block.
- `index.html`: visual task workbench with TXT source reading, overview, requirement tree, dependency-chain view, next-action view, decision panel, consistency checks, export, and optional write-back.
- `server.js`: optional local write-back service for interactive boards.

## Installation

Copy this repository into your Codex skills directory:

```powershell
git clone https://github.com/jw-iceRen/game-task-breakdown.git "$env:USERPROFILE\.codex\skills\game-task-breakdown"
```

Restart Codex or refresh skills after installation. Then invoke the skill by name:

```text
Use $game-task-breakdown to break this game feature document into requirements, tasks, progress visualization, and acceptance checks.
```

## Recommended Usage

Start with requirements when the feature is not yet stable:

```text
Use $game-task-breakdown to organize the main requirements for this version before splitting atomic tasks.
```

Generate execution tasks only after near-term scope is clear:

```text
Use $game-task-breakdown to split the current sprint into atomic tasks and mark dependencies and blockers.
```

Create a task workbench when coordination matters:

```text
Use $game-task-breakdown to generate an index.html workbench with source reading, requirement tree, dependency chain, next steps, blockers, status summary, and consistency checks.
```

Write acceptance material when implementation is ready for QA:

```text
Use $game-task-breakdown to generate an acceptance checklist for these tasks, including boundaries, failure cases, and evidence requirements.
```

## Design Principles

- TXT files are the maintainable source of truth.
- HTML is a visual entry point, not the canonical data store.
- Requirements describe what to build and what not to build.
- Tasks describe implementation actions.
- Acceptance describes proof.
- Decisions record selected options and impact.
- Atomic tasks should have one owner, one deliverable, and one testable done condition.

## Repository Layout

```text
.
  SKILL.md
  README.md
  README.zh-CN.md
  assets/
    *-template.txt
    progress-board-template.html
    server-template.js
  references/
    breakdown-taxonomy.md
    decomposition-audit.md
    dependency-question-flow.md
    document-quality-check.md
    layered-output-strategy.md
    requirement-tree-workflow.md
    task-status-workflow.md
  agents/
    openai.yaml
```

## Privacy and Project Safety

This repository contains only generic skill instructions, reusable templates, and sample placeholder data. It should not contain private project names, credentials, customer data, proprietary design documents, production endpoints, or local machine paths.

Before publishing changes, run a quick scan such as:

```powershell
rg -n "(secret|token|password|api[_-]?key|authorization|bearer|confidential|internal|C:\\\\|Users\\\\|F:\\\\)" .
```

Review any matches before committing.

## Language Switching on GitHub

GitHub repository READMEs do not provide a built-in automatic language switcher. The common open-source convention is to maintain separate README files and link them at the top:

- `README.md`: default language, commonly English.
- `README.zh-CN.md`: Simplified Chinese documentation.
- A top link such as `English | 简体中文` connects both files.

For a real button-based language switcher, use GitHub Pages or a documentation framework such as Docusaurus, VitePress, or MkDocs.

## License

This project is released under the MIT License. See `LICENSE`.
