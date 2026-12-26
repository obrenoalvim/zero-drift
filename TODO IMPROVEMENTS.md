# TODO IMPROVEMENTS

### PreCompact hook for mid-session reinforcement
- **Category:** Feature
- **What:** `hooks/hooks.json` only wires a `SessionStart` hook. Drift is described as something that creeps in as context fills up, but the rules are only re-injected at the very start of a session, not around compaction/summarization events.
- **Where:** hooks/hooks.json, hooks/inject.js
- **Why:** A `PreCompact` (or equivalent) hook re-injecting the same `additionalContext` could reinforce the rules exactly when drift risk is highest, which is the stated problem the skill exists to solve.
- **Risk:** New hook wiring is easy to add safely, but changes what gets injected and when — flagging instead of doing it silently since it changes plugin runtime behavior.
- **Effort:** Low
