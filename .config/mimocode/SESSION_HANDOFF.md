# Session Handoff (reusable across projects)

Drop this section into any project's memory file (`MEMORY.md`, `.mdc`,
`AGENTS.md`, `.voidrules`, etc.). It's the bridge between conversations —
a closed chat does not carry context forward on its own; this is how
continuity happens instead.

## Rules

**At the start of every session:**
- Read "Current session state" below before doing anything else.
- If a task is marked in progress, resume from there instead of asking the
  developer to re-explain. Re-verify the last claimed state before trusting
  it — don't assume "done" means done.

**Before ending a session (task finished, blocked, or conversation about to
close):**
- Update "Current session state" with:
  - **Task:** what was being worked on.
  - **Status:** not started / in progress / blocked / done-but-unverified /
    verified complete.
  - **Files touched:** exact paths.
  - **Next step:** the single next concrete action — not a vague summary.
  - **Open questions:** anything the developer needs to decide before work
    can continue.
- Never mark a task "verified complete" without actually verifying it live
  or by whatever means the project defines. If verification wasn't run,
  say so explicitly — "done, unverified" is not the same as "done."
- Keep only the current task's state here. Once a task is verified complete
  and handed off, clear this section rather than letting it accumulate a
  history — that belongs in commit messages or changelogs, not here.

## Current session state

- **Task:** _(none logged yet)_
- **Status:** —
- **Files touched:** —
- **Next step:** —
- **Open questions:** —
- **Last updated:** _(date)_
