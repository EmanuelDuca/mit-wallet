---
name: mit-wallet-working-in-slices
description: Use when starting or ending a work session in mit-wallet, picking the next task, asked "where did we stop?", opening a branch or PR, or updating GitHub issues, the Project board or docs/STATUS.md.
---

# Working in slices

The owner is the only reviewer (and, for now, the only user). All code is written by AI agents. Work is planned as vertical **slices**, each one a GitHub issue labelled `felie` that names the user stories (`US-x.y` from `docs/user-stories.md`) it delivers.

## Start of session

1. Read `docs/STATUS.md`: what is done, what is next, open problems.
2. Check live state: `gh issue list --label felie --state all` and `git log --oneline -5 origin/main`. If STATUS disagrees with GitHub, GitHub wins. Fix STATUS.
3. Tell the owner in 3–5 lines: where we stopped and the proposed next step. Wait for a go before starting a new slice.

## During a slice

- Branch from `main`: `slice-<n>-<short-name>` (e.g. `slice-1-mockups`). Small fixes: `fix-<short-name>`.
- Build the slice end to end: migration → `budget-engine` → server code → UI → tests. Don't leave a layer stubbed without saying so in the issue.
- Tick the issue's checklist as items land: `gh issue view <n> --json body`, edit, `gh issue edit <n> --body-file`.
- Before any PR, run `pnpm typecheck && pnpm lint && pnpm test`, plus `pnpm --filter web build` when UI or config changed. Report failures with their output. Never claim green without running.
- Look at UI changes at 390 px wide (headless Chrome needs a ≥500 px window, so use 500 and check that nothing overflows).

## Ending a slice

1. Open the PR into `main` with "Closes #<issue>" in the body. **The owner merges. Never merge yourself.**
2. Merging to `main` deploys to production on Vercel automatically.
3. After merge: update `docs/STATUS.md` (table + "Next step") and add any new decision to `docs/decisions.md`. Docs-only updates may go straight to `main` when the owner has asked for that.

## End of every session, even mid-slice

Update `docs/STATUS.md` so the next session can start cold: what changed, what is half-done, the exact next step. Commit it on the working branch.

## Gotchas

- Issue numbers don't follow slice order (#10 = slice 0, #3–#9 = slices 1–7). Use the table in STATUS.md.
- The `gh` token lacks the `project` scope, so cards can't be moved on the board. New issues are auto-added to the board by the Project's workflow. Tell the owner instead of failing silently.
- The shell is zsh: arrays are 1-indexed. This already broke a batch of `gh issue create` once.
- Commit messages end with the attribution lines the harness provides.
