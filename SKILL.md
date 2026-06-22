---
name: game-task-breakdown
description: Generate and maintain a game requirement management system with TXT source files, atomic task execution files, decision records, dependency chains, visual HTML entry points, and optional local write-back server. Use when the user asks to clarify game/version requirements, split game features into atomic AI-executable tasks, create or update docs/v3.x-style requirement folders, visualize progress, update task status, track requirement trees/dependencies/blockers/questions/decisions, compare versions, or write acceptance docs for gameplay systems, UI flows, client/server work, content pipelines, art/audio/VFX/animation work, or any game feature document.
---

# Game Task Breakdown

## Purpose

Use this skill to turn game feature requirements into a maintainable requirement management system, not just a one-off task list.

Default output folder:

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

TXT files are the maintainable source of truth. `index.html` is the task workbench: source reader, overview dashboard, requirement tree, dependency chain, next-action view, decision panel, acceptance status, consistency checker, export surface, and optional write-back UI. `server.js` is optional and is only needed when the user explicitly wants HTML actions to write back to TXT files.

If the user request is unclear, create or update `requirements.txt` first and optionally generate a high-level `index.html`; do not immediately split every feature into atomic tasks.

## Core Workflow

1. **Read and restate the requirement**
   - Identify the feature goal, player-facing behavior, affected screens, gameplay rules, data/config needs, online/offline assumptions, and dependencies.
   - Restate the feature in clear product language before decomposing it.

2. **Confirm the feature boundary**
   - List what is in scope, out of scope, and assumed.
   - If the document is unclear, first list all questions and contradictions.
   - Continue with explicit assumptions when the user has not stopped you for answers.

3. **Choose the output layer**
   - Requirement words: "整理需求", "明确功能", "所有功能", "版本范围", "主需求" -> create/update `requirements.txt`.
   - Execution words: "拆任务", "原子级", "施工单", "下一步怎么做", "按步骤让 AI 做" -> first check `requirements.txt`, then create/update `atomic-tasks.txt` and `dependency-chains.txt`.
   - Progress words: "看进度", "可视化", "看板", "卡在哪", "先做什么" -> create/update `index.html`.
   - Acceptance words: "验收", "测试", "边界", "证据" -> create/update `acceptance-checklist.txt`.
   - Decision words: "决策", "回答问题", "HTML 里做决策", "写回" -> create/update `decisions.txt`, `open-questions.txt`, and `index.html`; add `server.js` only for write-back mode.
   - Version comparison words: "对比版本", "v3.x", "新版本" -> create a new same-structure `docs/v3.x/` folder.
   - If unclear, default to `requirements.txt` plus a high-level `index.html`.
   - Read `references/layered-output-strategy.md` for the layered workflow.

4. **Build the implementation model**
   - Build a requirement tree first: feature requirement -> module capability -> implementation task -> atomic child task.
   - Each tree node must have an ID, parent ID, status, owner/track, done check, and impact rule.
   - Split the feature by interaction flow, state changes, data model, protocol/API, client code, server code, config, assets, UI, scene, model, animation, VFX, audio/music, localization, telemetry, QA, and release operations.
   - For each player action, describe the exact chain: input -> UI response -> sound/VFX/animation -> client event -> local validation -> protocol/API -> server validation -> state mutation -> response -> UI refresh -> persistence/telemetry.

5. **Audit before atomizing**
   - Do not immediately split every future system into hundreds of tasks.
   - Run the decomposition audit from `references/decomposition-audit.md`.
   - Mark each item `keep`, `split`, or `defer`.
   - Atomize only `split` items that are in the current sprint, block near-term work, or carry high product/technical risk.

6. **Decompose selected items to atomic tasks**
   - Continue splitting selected items until each task has one owner type, one concrete deliverable, clear inputs, clear output, and a testable done condition.
   - Use IDs such as `CFG-001`, `CLI-014`, `SRV-006`, `UI-003`, `ART-002`, `QA-011`.
   - Avoid vague tasks like "implement button". Prefer "Bind ClaimButton.onClick to dispatch RewardClaimRequested with rewardId, play click SFX, show pressed state for 120ms, disable while request pending."

7. **Create dependencies and sequence**
   - Mark blockers, prerequisites, parallelizable tracks, and integration points.
   - Model task chains explicitly: task dependencies, question blockers, unlock conditions, and external dependencies.
   - Read `references/dependency-question-flow.md` when a task cannot start until another task is done or until a question is answered.
   - Read `references/requirement-tree-workflow.md` when creating or updating a visual tree. If a parent node changes, re-evaluate every descendant node for scope, status, dependency, done check, and acceptance impact.
   - Surface risky unknowns early: server authority, rollback, race conditions, asset naming, platform input differences, performance budgets, missing config, and unclear UX states.

8. **Produce deliverables**
   - `requirements.txt` using `assets/requirements-template.txt` when clarifying scope.
   - `atomic-tasks.txt` only for current 1-2 sprints or highest-risk chains; do not overwrite requirements with execution details.
   - `dependency-chains.txt` for prerequisite order, blockers, unlock conditions, and parallelizable work.
   - `open-questions.txt` and `decisions.txt` for unresolved questions and chosen decisions.
   - `index.html` using `assets/progress-board-template.html` as the task workbench when the user asks for visualization, next steps, status updates, decision handling, source reading, export, or a main entry.
   - `server.js` using `assets/server-template.js` only when the user asks for HTML write-back.
   - `acceptance-checklist.txt` when the user asks to write acceptance documents.

## Fixed Output Model

Do not mix requirement, task, and acceptance language in the same sentence.

- Requirement: describe result and rules. Example: "Visitors cannot claim owner machine output."
- Task: describe the implementation action. Example: "Add `PlotAccess.Owner` validation in `machine claim action`."
- Acceptance: describe proof. Example: "Visitor direct claim request returns `FORBIDDEN_VISITOR` and no inventory mutation occurs."

Use these files:

- `requirements.txt`: source of truth for what to build.
- `atomic-tasks.txt`: execution sheet for the current 1-2 sprints or highest-risk chain.
- `dependency-chains.txt`: task order, blockers, unlock conditions, and parallel work.
- `open-questions.txt`: unresolved questions and what they block.
- `decisions.txt`: chosen options, reasons, impact scope, and decision time.
- `index.html`: main task workbench with TXT source reading, overview dashboard, requirement tree, dependency chain, next-action view, progress stats, blockers, acceptance status, decision input, consistency checks, export, and optional save-back.
- `acceptance-checklist.txt`: QA steps, boundary cases, and evidence.
- `server.js`: optional local service so `index.html` can write decisions/status back to TXT files.

When the user asks to "重新拆分所有功能":

1. Generate or update `requirements.txt`.
2. Generate or update `index.html` with all feature nodes.
3. Mark high-risk branches that need atomic splitting.
4. Select the near-term sprint scope yourself unless the user provides one.
5. Add `atomic-tasks.txt` and `dependency-chains.txt` for that scope only.
6. Keep later art/audio/VFX/scene/model systems in requirements and board nodes until they enter near-term implementation.

## Required Output Shape

For `requirements.txt`, use `assets/requirements-template.txt` and include these sections:

```markdown
# [Version Name] 主需求文档
## 版本目标
## 玩家体验目标
## 功能范围
## 不做范围
## 核心玩家流程
## 系统规则
## 数据与权限规则
## UI/交互需求
## 美术/音频/VFX 需求
## 解锁与进度规则
## 风险与开放问题
## 验收口径
```

For `atomic-tasks.txt`, include these sections:

```markdown
# [Feature Name] 原子任务文档
## Sprint 范围
## 拆分充分性检查
## 当前执行链路
## 原子任务总览
## 原子任务详情
## 依赖与阻塞
## 状态更新记录
```

Do not use a wide Markdown table for full task details. Wide tables are hard to read in document editors. Use a compact table only for scanning:

```markdown
| ID | Track | Task | Status |
|----|-------|------|--------|
| CLI-001 | CLIENT | Bind reward claim click flow | todo |
```

Then write each task as a compact detail card:

```markdown
### CLI-001 Bind reward claim click flow

- Track: CLIENT
- Owner: Client
- Status: todo
- Inputs: `RewardPanel`, `rewardId`, `RewardClaimRequest`
- Output: click handler and request lifecycle
- Dependencies: CFG-001, SRV-001
- Done check: click sends rewardId, handles loading/success/error, and prevents duplicate request.
- AI next step: edit `RewardPanelController`, add pending guard, add result mapping tests.
```

Statuses: `todo`, `doing`, `blocked`, `review`, `done`, `needs-review`.

Run the statistical self-check before finalizing:

- Summary task count equals detail-card count.
- HTML `NODES` atomic/task count equals TXT task count when both exist.
- Status totals match actual tasks.
- Every dependency ID exists, or is marked `external:<name>`.
- Each atomic task has one owner, one deliverable, and a testable done check.
- `requirements.txt` answers "what to build" and "what not to build".

Read `references/document-quality-check.md` before finalizing any generated deliverable.

## Decomposition Tracks

Read `references/breakdown-taxonomy.md` when performing a full breakdown. Use it as the checklist for tracks, atomic task criteria, and acceptance coverage.

Minimum tracks to consider:

- `CONFIG`: tables, tuning values, rewards, feature flags, localization keys, remote config.
- `CLIENT`: UI controllers, input handling, local state, animation triggers, audio/VFX calls, request lifecycle, error states.
- `SERVER`: protocol/API, validation, persistence, transactions, concurrency, idempotency, anti-cheat, logging.
- `UI/UX`: layout, button states, empty/loading/error/success states, copy, accessibility, controller/touch/mouse behavior.
- `ART`: icons, sprites, concept art, illustrations, textures.
- `SCENE`: level/scene placement, cameras, collision, lighting, nav, spawn points.
- `MODEL`: characters, props, rigs, LODs, materials.
- `AUDIO`: click SFX, feedback SFX, ambient/music, ducking, mixing.
- `VFX`: hit, reward, transition, state feedback, performance budget.
- `ANIMATION`: button press, character/object animation, transitions, timing hooks.
- `QA/ACCEPTANCE`: scenario, edge, regression, performance, compatibility, telemetry checks.

## Interaction Chain Detail

For every important user action, write a chain like:

```markdown
### 点击 [ButtonName]
1. Input: player taps/clicks [button] while [state].
2. UI: pressed state starts, disabled/loading state rules.
3. Audio: play [SFX key] at [timing].
4. VFX/Animation: trigger [effect/anim] with [duration].
5. Client code: call [class.method/event] with [payload].
6. Validation: check [client-side conditions].
7. Protocol/API: send [route/message] with [fields].
8. Server code: validate [authority rules], mutate [data], persist [table].
9. Response: success/failure payload and error codes.
10. Client result: update [state/store/UI], refresh [widgets].
11. Telemetry: emit [event] with [properties].
12. Edge cases: rapid click, timeout, disconnect, insufficient item, stale config.
```

## Task Status Updates

When the user asks to view progress, continue work, update a task, or mark a task complete, read `references/task-status-workflow.md`.

Core rule: the AI should update task status only from observable evidence: code change, asset file, config row, server route, passing test, verified screenshot, log, or explicit user confirmation. Use `doing` for the currently active task, `review` for implemented but not accepted, and `done` only after the done check is satisfied.

If a task is blocked by unanswered questions or unfinished prerequisites, also read `references/dependency-question-flow.md`. Show the chain in both TXT source files and HTML when useful.

If a feature requirement or parent node changes, read `references/requirement-tree-workflow.md` and mark all descendant nodes as `needs-review` or re-evaluate them immediately. Do not silently keep child tasks unchanged after parent scope changes.

## Visual Task Workbench HTML

When creating `index.html`, build a task workbench:

1. Copy `assets/progress-board-template.html` to `index.html`.
2. Replace the `NODES`, `QUESTIONS`, and title values with generated data.
3. Keep it single-file HTML unless the user asks for a framework app.
4. Read and display TXT source files inside the HTML; never rely on opening raw TXT pages as the main UX.
5. Include an overview home page: version goal, current risks, recommended next work, blockers, and completion.
6. Include filters by track/status, summary counts, dependency notes, progress bars, click feedback, and Chinese/English UI switching.
7. Support two fixed visual perspectives:
   - Requirement tree view: see which feature goal each task belongs to.
   - Dependency chain view: see what must happen first, what is blocked, and what is ready.
8. Link the two views: clicking a dependency ID in the tree should select/highlight the matching chain node when it exists.
9. Add a next-step view listing ready tasks, blocked tasks, high-risk tasks, and review tasks.
10. Require a reason/evidence/blocker/review note when changing status; do not allow silent status changes.
11. Show open-question impact before answering: which tasks unlock and which TXT files need sync.
12. Add data consistency checks: TXT-vs-HTML node counts, question counts, missing dependency IDs, missing question IDs, orphan parent IDs, and status totals.
13. Search across requirements, tasks, questions, decisions, acceptance items, and source file paragraphs.
14. In static mode, support exporting updated TXT files for manual save.
15. In interactive write-back mode, also copy `assets/server-template.js` to `server.js` and use local HTTP endpoints to update TXT files.
16. Default language must be Chinese.

The tree node JSON shape is:

```json
[
  {
    "id": "REQ-001",
    "parentId": null,
    "type": "feature",
    "track": "FEATURE",
    "title": "Reward claim feature",
    "status": "todo",
    "owner": "Design",
    "dependsOn": [],
    "blockedByQuestions": [],
    "done": "Feature scope, rules, entry, and result states are confirmed.",
    "evidence": ""
  }
]
```

Question JSON shape:

```json
[
  {
    "id": "Q-001",
    "question": "Reward claim should be server-authoritative or client-predicted?",
    "answer": "",
    "status": "open",
    "blocks": ["CLI-001", "SRV-001"]
  }
]
```

## Acceptance Docs

When the user asks to write acceptance documentation, use `assets/acceptance-checklist-template.txt` and produce `acceptance-checklist.txt` where every task has:

- acceptance goal
- prerequisites
- step-by-step verification method
- expected result
- boundary cases
- failure cases
- data/config checks
- client/server/log/telemetry evidence
- pass/fail criteria

Acceptance criteria must be observable and testable. Avoid "works normally"; write the exact state, value, visual, sound, animation, response code, database mutation, or log expected.
