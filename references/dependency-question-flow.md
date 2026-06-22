# Dependency and Question Flow

Use this file when tasks have prerequisite tasks, external dependencies, or questions that must be answered before work can start.

## Concepts

- `dependsOn`: task IDs that must be `done` before this task should start.
- `blockedByQuestions`: question IDs that must have answers before this task should start.
- `external`: dependency that is outside the current document. Write it as `external:<name>`.
- `ready`: a derived state meaning all `dependsOn` tasks are `done` and all blocking questions are answered.

## TXT Output

Add a chain section when dependencies matter:

```markdown
## 任务链路

### Chain A: Reward Claim

CFG-001(done) -> SRV-001(review) -> CLI-001(blocked by Q-001) -> QA-001(todo)

Blocked questions:
- Q-001: Reward claim should be server-authoritative or client-predicted?
```

Add a question section:

```markdown
## 疑问与回答

### Q-001 Reward claim authority

- Status: open
- Blocks: SRV-001, CLI-001
- Question: Reward claim should be server-authoritative or client-predicted?
- Answer:
- Decision impact: affects request lifecycle, rollback, and duplicate click behavior.
```

## AI Update Rules

1. If a task has unfinished `dependsOn`, keep it `blocked` or `todo` and write the blocking IDs.
2. If a task has open `blockedByQuestions`, mark it `blocked` and write which question blocks it.
3. When a question is answered, update the question status to `answered`, write the answer, and re-check blocked tasks.
4. When all prerequisites and questions are cleared, move the task from `blocked` to `todo` unless implementation has already started.
5. Never mark a dependent task `done` until its own done check is satisfied, even if prerequisites are done.

## Visual Board Requirements

The HTML board should show:

- A dependency chain panel.
- A question panel with answer text input.
- A visual marker for blocked tasks.
- A "ready" indicator for tasks whose prerequisites are cleared.
- Local status changes in the page, plus clear instruction that persistence requires updating TXT source files or using `server.js` write-back mode.

## Self-Check

- Every `dependsOn` ID exists in the current task list or is marked `external:<name>`.
- Every `blockedByQuestions` ID exists in the question list.
- Every open question lists the tasks it blocks.
- Every blocked task explains whether it is blocked by a task, a question, or an external dependency.
