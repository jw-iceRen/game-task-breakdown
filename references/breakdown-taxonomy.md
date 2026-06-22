# Game Feature Breakdown Taxonomy

## Atomic Task Rules

A task is atomic enough when:

- It has one owner track.
- It creates, changes, or verifies one deliverable.
- It can be completed without making a product decision mid-task.
- It has clear input artifacts and output artifacts.
- Its done check can be tested by a person or agent.
- It is small enough to complete in one focused implementation pass.

Split further when a near-term task contains "and", spans client and server, mixes asset production with code, or hides several UI states.

Default atomic scope is the current 1-2 sprints or the highest-risk chain. Keep far-future work at board level unless it blocks current implementation.

## Requirement Understanding Checklist

- Feature goal and player value.
- Entry points and exit points.
- User roles, player level gates, tutorial state, paid/free state.
- Online/offline requirement and server authority.
- Data/config source of truth.
- UI states: default, hover/focus, pressed, disabled, loading, success, failure, empty, locked, expired.
- Content quantities: item counts, reward tiers, levels, models, icons, text keys.
- Cross-system dependencies: inventory, currency, shop, quest, combat, matchmaking, social, mail, notification.
- Platform controls: mouse, touch, controller, keyboard, mobile safe area.
- Telemetry, analytics, audit logs, operations tools.

## Tracks and Examples

### CONFIG

- Define config schema and field types.
- Add sample rows and validation rules.
- Define feature flag, rollout rules, fallback values.
- Add localization keys and copy IDs.
- Define asset key naming conventions.
- Define economy/reward/cost values and limits.

### CLIENT

- Add UI component/controller.
- Bind button event, input guard, and debounce.
- Implement local state machine.
- Call server protocol/API and map error codes.
- Update UI after success/failure.
- Trigger audio, VFX, and animation at exact timings.
- Handle timeout, reconnect, duplicate click, stale data, and rollback.
- Emit telemetry event from the correct lifecycle point.

### SERVER

- Define protocol/API route, request, response, and error codes.
- Validate player state, config existence, inventory/currency, cooldowns, permissions.
- Make mutation idempotent where duplicate requests can happen.
- Persist records and write audit logs.
- Handle concurrency and transaction boundaries.
- Expose admin/GM/query support when needed.
- Add telemetry or operational metrics.

### UI/UX

- Wire layout and responsive constraints.
- Define all visual states and copy.
- Specify confirmation, toast, modal, red dot, badge, and notification rules.
- Define loading and retry behavior.
- Specify accessibility hints where relevant.

### ART

- Produce icons, sprites, illustrations, textures, frame variants.
- Export sizes, atlas placement, naming, compression settings.
- Check readability at target resolution.

### SCENE

- Place interactive objects.
- Configure cameras, lighting, collision, navmesh, spawn points.
- Define scene streaming or loading behavior.

### MODEL

- Produce meshes, rigs, materials, LODs, prefabs.
- Validate scale, pivot, sockets, bones, and memory budget.

### AUDIO

- Define SFX keys and timing.
- Add button, success, failure, reward, transition, and ambient/music events.
- Check mixing, ducking, loop points, platform compression.

### VFX

- Define trigger, lifetime, attachment point, color, intensity, and pooling rules.
- Check overdraw, particle count, and low-end device fallback.

### ANIMATION

- Define state machine, clips, transitions, blend times, event hooks.
- Add button press, reward reveal, character/object reaction, and UI transitions.

### QA/ACCEPTANCE

- Normal path.
- Boundary values.
- Error/failure paths.
- Regression with dependent systems.
- Performance and memory.
- Compatibility across platforms/resolutions.
- Localization and asset missing cases.
- Telemetry/log/database evidence.

## Dependency Ordering Pattern

1. Product confirmation and unresolved questions.
2. Config/data contract.
3. Protocol/API contract.
4. Placeholder UI and client flow.
5. Server validation and persistence.
6. Asset/audio/VFX/animation production.
7. Integration hooks.
8. Edge cases and polish.
9. QA, telemetry, acceptance, release checklist.

## Done Check Quality

Bad: "Button works."

Good: "When the enabled Claim button is clicked, it enters loading state within 1 frame, plays `ui_claim_click`, sends `RewardClaimRequest{rewardId}`, ignores repeated clicks until response, shows success toast on code 0, refreshes reward balance, and emits `reward_claim_click` and `reward_claim_result` telemetry."
