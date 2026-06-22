# TXT Source and HTML Entry Strategy

Use this file when deciding which artifact to create or update.

## Default Folder

Use a versioned folder:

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

TXT files are the maintainable source. HTML is the main task workbench for source reading, progress tracking, dependency navigation, decision handling, consistency checking, export, and optional write-back. `server.js` is optional write-back support.

## Source Files

### requirements.txt

Answers:

- What should be built?
- What is the player experience?
- What are the system rules?
- What is out of scope?
- Which features must exist?

Do not write detailed construction steps here.

### atomic-tasks.txt

Answers:

- What is the next step?
- Who owns it?
- What are the inputs?
- What are the outputs?
- What is the Done check?
- What does it depend on?

Tasks must be small enough for one AI execution pass.

Default scope is current 1-2 sprints or the highest-risk chain only.

### dependency-chains.txt

Answers:

- Which task must happen first?
- Which task is blocked by which question?
- Which task can run in parallel?
- Which completion unlocks which downstream work?

### acceptance-checklist.txt

Answers:

- How to accept?
- Which files/config/UI/server/data should be checked?
- Which static checks or tests should run?
- What means failure?
- What evidence is required?

### decisions.txt

Records:

- Question.
- Chosen option.
- Reason.
- Impacted requirements and tasks.
- Decision time.

### open-questions.txt

Tracks unresolved questions and the requirement/task IDs they block.

## HTML Modes

### Static Mode

Use `index.html` as a task workbench and reader/viewer. It may embed generated data or fetch TXT files, but the TXT source remains the truth. Static HTML should support exporting updated TXT files for manual save and should not promise stable local write-back.

### Interactive Write-Back Mode

Use `index.html + server.js` when the user asks to make decisions or update task status from HTML and write back to TXT. The local service exposes simple file read/write endpoints limited to the expected TXT files.

## Routing Rules

- "整理需求", "明确功能", "所有功能", "当前版本", "主需求": update `requirements.txt`.
- "拆任务", "原子级", "施工", "逐步实现": check `requirements.txt`, then update `atomic-tasks.txt` and `dependency-chains.txt`.
- "看进度", "可视化", "看板", "卡在哪": update `index.html`.
- "验收", "测试", "边界", "证据": update `acceptance-checklist.txt`.
- "决策", "回答问题", "写回": update `decisions.txt`, `open-questions.txt`, and add `server.js` if HTML write-back is requested.
- "对比版本", "v3.x", "新版本": create a new same-structure version folder.

## Default Flow

If the user is unclear:

1. Create or update `requirements.txt`.
2. Create or update high-level `index.html` if visual tracking is useful.
3. Do not create `atomic-tasks.txt` until near-term sprint scope or high-risk branches are selected.

When the user asks to "根据 v3 文档拆任务":

1. Create or update `requirements.txt`.
2. Create or update `atomic-tasks.txt`.
3. Create or update `dependency-chains.txt`.
4. Create or update `acceptance-checklist.txt`.
5. Create or update `open-questions.txt`.
6. Create or update `decisions.txt`.
7. Create or update `index.html`.
8. Add `server.js` only if write-back is requested.

## Separation Rule

Keep these distinct:

- Requirement: result/rule.
- Task: implementation action.
- Acceptance: proof method.
- Decision: selected option and why.

Example:

- Requirement: Visitors cannot claim owner machine output.
- Task: Add `PlotAccess.Owner` validation in `machine claim action`.
- Acceptance: Visitor direct claim request returns `FORBIDDEN_VISITOR` and no inventory mutation occurs.
- Decision: Server authority is required because inventory mutation must be trusted.
