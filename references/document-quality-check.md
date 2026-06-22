# Document Quality Check

Run this check before finalizing `requirements.txt`, `atomic-tasks.txt`, `dependency-chains.txt`, `index.html`, `acceptance-checklist.txt`, `decisions.txt`, or `open-questions.txt`.

## requirements.txt

- Answers "what to build".
- Answers "what not to build".
- Lists version goal and player experience goal.
- Lists all in-scope features.
- Defines player flow and system rules.
- Defines unlock/progress rules.
- Separates UI/art/audio/VFX direction from implementation chores.
- Lists open questions and risk.
- Defines requirement-level acceptance scope.

## atomic-tasks.txt

- Each task has exactly one owner.
- Each task has exactly one deliverable.
- Each task lists input files/materials when known.
- Each task lists output files/artifacts when known.
- Each task lists dependency IDs or `external:<name>`.
- Each blocked task has a reason.
- Each Done check is directly verifiable.
- Each task has an `AI next step`.
- Scope is current 1-2 sprints or highest-risk chain only.

## dependency-chains.txt

- Every chain has ordered nodes.
- Every blocked item names a blocker.
- Every unlock condition is observable.
- Parallelizable work is listed separately.
- Every referenced task/question ID exists or is marked `external:<name>`.

## index.html

- Node count matches the TXT source scope.
- Requirement tree includes all feature nodes.
- Dependency chain view exposes prerequisites and blockers.
- Ready/blocked state is derivable from dependencies and questions.
- Status totals match actual node statuses.
- Every `parentId` exists unless root.
- Every dependency ID exists or is marked `external:<name>`.
- Every question ID exists in the question list.
- If write-back is promised, `server.js` exists and only writes allowed TXT files.

## acceptance-checklist.txt

- Every acceptance item maps to a requirement or atomic task.
- Steps are executable.
- Expected results are observable.
- Boundary cases are listed.
- Failure cases are listed.
- Evidence type is specified: screenshot, log, DB/config record, telemetry, build/test result, or user confirmation.

## decisions.txt

- Every decision has a time.
- Every decision names the original question.
- Every decision lists chosen option, reason, and impact.
- Impacted requirements/tasks are listed.

## open-questions.txt

- Every open question lists the requirement/task IDs it blocks.
- Every question has a recommended owner or decision source.
- Questions that are answered are moved or copied into `decisions.txt`.

## Separation Check

- Requirements describe results/rules.
- Tasks describe implementation actions.
- Acceptance describes proof.
- Decisions describe selected options and reasons.
- Do not merge all four into one sentence.
