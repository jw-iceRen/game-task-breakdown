# Requirement Tree Workflow

Use this file when creating or updating tree-based visualization for game feature breakdown.

## Tree Levels

Use this hierarchy by default:

1. `feature`: player-facing requirement or system requirement.
2. `module`: subsystem or capability under the feature, such as config, client, server, UI, art, audio, VFX, animation, QA.
3. `task`: concrete implementation task.
4. `atomic`: smallest executable child task with one owner, one deliverable, and a testable done check.

Do not force every branch to reach `atomic`. Only near-term or high-risk branches need full depth.

## Node Fields

Each node should have:

- `id`
- `parentId`
- `type`: `feature`, `module`, `task`, `atomic`, or `question`
- `track`
- `title`
- `status`
- `owner`
- `dependsOn`
- `blockedByQuestions`
- `done`
- `evidence`
- `impact`

## Parent Change Rule

When a parent node changes:

1. Find all descendants.
2. Re-evaluate each descendant's title, scope, owner, track, dependencies, done check, acceptance method, and status.
3. If the impact is unclear, mark descendant status as `needs-review`.
4. If the descendant is no longer needed, mark it `defer` or remove it only when the user asks for cleanup.
5. Add an impact note to the parent and affected descendants.

Status `needs-review` means "parent or prerequisite changed; this node must be checked before implementation continues."

## Markdown Shape

Use a tree outline for readability:

```markdown
## 需求树

- REQ-001 Reward claim feature [feature][todo]
  - MOD-001 Config contract [module][done]
    - CFG-001 Define reward fields [atomic][done]
  - MOD-002 Server authority [module][blocked by Q-001]
    - SRV-001 Design claim payload [atomic][blocked]
  - MOD-003 Client click flow [module][todo]
    - CLI-001 Bind button click [atomic][todo]
```

For details, use cards rather than a wide table.

## HTML Tree Requirements

The visual page should:

- Show a collapsible tree as the primary view.
- Show node status, type, track, blockers, and ready/blocked state.
- Allow selecting a node to view details.
- Allow local status changes.
- Show descendants that need re-evaluation when a node changes.
- Keep question answering visible for nodes blocked by questions.
- State that persistence requires AI to update the source Markdown/HTML data.

## Self-Check

- Every non-root node has an existing parent.
- Every parent displays aggregate progress based on descendants.
- Every `dependsOn` ID exists or is marked `external:<name>`.
- Every `blockedByQuestions` ID exists in the question list.
- If a parent changed, every descendant is either updated, marked `needs-review`, or explicitly left unchanged with a reason.
