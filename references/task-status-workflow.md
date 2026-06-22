# Task Status Workflow

Use this file when updating progress, continuing work from a progress document, or deciding whether a task can move between `todo`, `doing`, `blocked`, `review`, `done`, and `needs-review`.

## Status Meanings

- `todo`: task is defined but has not started.
- `doing`: this is the current active task, or partial implementation exists but the main deliverable is not complete.
- `blocked`: work cannot continue because a product decision, asset, permission, external environment, API, or dependency is missing.
- `review`: implementation or document basis exists, but acceptance evidence is missing.
- `done`: the task done check is satisfied and evidence exists.
- `needs-review`: parent requirement, prerequisite, or linked decision changed; this node must be re-evaluated before work continues.

## AI Update Rules

1. Set at most one or a small focused batch of tasks to `doing` before starting implementation.
2. Do not mark `done` just because code was edited. Require evidence matching the task's done check.
3. If a task cannot proceed, set `blocked` and write the exact missing input or decision.
4. If implementation is complete but acceptance is not verified, set `review`.
5. When a task becomes `done`, check whether dependent tasks can move from `blocked` to `todo`.
6. Keep TXT task status and HTML `NODES` status synchronized when both files exist.
7. When a question answer unblocks tasks, update the question record, re-check each blocked task, and append a progress update record that names the answer and affected tasks.
8. When a parent requirement node changes, mark descendants as `needs-review` unless each descendant is immediately re-evaluated and updated.

## Evidence Checklist

Acceptable evidence includes:

- Code file changed at the expected class/function/module.
- Config row/schema/feature flag exists.
- Protocol/API route, request, response, and error mapping exist.
- Asset file exists with expected name/path/import key.
- UI screenshot or local browser inspection shows expected state.
- Test, build, lint, or manual verification passed.
- Client/server logs show expected event, request, response, or persistence.
- User explicitly confirms the task is accepted.

## Progress Update Record

When updating a progress document, append a short record:

```markdown
### YYYY-MM-DD HH:mm Task Status Update

- Current task: CLI-001
- Changed: CLI-001 todo -> doing
- Evidence:
  - Edited `RewardPanelController`
  - Added pending request guard
- Next:
  - Add server response mapping
  - Verify duplicate click behavior
- Blockers:
  - Need final SFX key for success state
```

## HTML Board Sync

When editing `index.html` output:

- Update the task object's `status`.
- Keep status values lowercase: `todo`, `doing`, `blocked`, `review`, `done`, `needs-review`.
- Add or update `evidence` when useful.
- Keep title short. Put long verification notes in `done`.
- If `QUESTIONS` exists, update `answer`, `status`, and `blocks`.
- If `dependsOn` or `blockedByQuestions` exists, keep it synchronized with `dependency-chains.txt` and `open-questions.txt`.
