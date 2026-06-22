# Decomposition Audit

Use this audit before splitting tasks into atomic work. The goal is to split only what needs it, not to produce a task ocean.

## Audit Questions

For each task, check:

- Does it have exactly one owner?
- Does it have exactly one deliverable?
- Is the done check directly verifiable?
- Does the title or done check contain big words such as "and", "plus", "also", "all", "complete", "entire", "和", "以及", "同时", "全部", "所有", "完整"?
- Does it cross multiple tracks such as SERVER + CLIENT + UI + QA?
- Does it require a product decision before implementation?
- Is it needed in the current 1-2 sprints or highest-risk chain?

## Audit Decisions

- `keep`: already clear enough for the current layer.
- `split`: too broad, risky, cross-track, or needed soon; create atomic tasks.
- `defer`: valid work, but not needed in the near-term sprint; keep it on the board.

## Atomic Naming Verbs

Use concrete task titles. Prefer verbs that create an inspectable artifact.

### CONFIG

- list config fields
- compare existing config
- define value range
- decide fallback rule
- write localization copy
- mark feature flag

### SERVER

- design payload
- design response
- define error code
- mark integration point
- review boundary rule
- implement validation
- add idempotency guard
- write persistence check

### CLIENT

- list UI nodes
- map gate state
- design state table
- bind click handler
- add pending guard
- map response code
- trigger audio event
- trigger VFX event
- update local store

### UI/UX

- write button copy
- define button state matrix
- define empty state
- define loading state
- define error toast
- specify focus/hover/pressed behavior

### SCENE

- list acceptance points
- check object ID
- check prompt position
- verify collision
- verify camera framing

### ART

- export icon
- define asset key
- check atlas import
- verify resolution readability

### AUDIO

- define SFX key
- assign trigger timing
- verify mix level
- check loop point

### VFX

- define trigger point
- set lifetime
- check pooling
- verify low-end fallback

### ANIMATION

- define clip
- set transition
- add event hook
- verify timing

### QA

- write test case
- record evidence
- mark Studio-only check
- verify boundary
- verify regression

## Statistical Self-Check

Before finalizing any generated docs:

- Summary task count equals detail-card count.
- HTML `NODES` count equals TXT source task/node count when both exist.
- Status totals match actual tasks.
- Every dependency ID exists in the same document, or is explicitly marked `external`.
- `review` means implementation or document basis exists but acceptance evidence is missing.
- `done` means the done check is satisfied and evidence exists.
