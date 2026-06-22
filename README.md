# Game Task Breakdown

Game Task Breakdown is a Codex skill for turning game feature requirements into a structured, maintainable delivery system. It helps an AI assistant produce requirement documents, atomic task sheets, dependency chains, acceptance checklists, decision records, open-question logs, and a single-file HTML progress board.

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
- `index.html`: visual progress board with requirement tree and dependency-chain views.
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
Use $game-task-breakdown to整理这个版本的主需求，先不要拆成原子任务。
```

Generate execution tasks only after near-term scope is clear:

```text
Use $game-task-breakdown to拆当前 sprint 的原子任务，并标出依赖和阻塞问题。
```

Create a progress board when coordination matters:

```text
Use $game-task-breakdown to生成 index.html 看板，展示需求树、依赖链、阻塞项和状态统计。
```

Write acceptance material when implementation is ready for QA:

```text
Use $game-task-breakdown to为这些任务生成验收清单，包含边界、失败场景和证据要求。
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

## License

This project is released under the MIT License. See `LICENSE`.
