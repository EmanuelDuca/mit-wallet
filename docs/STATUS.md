# Where we stopped

> Updated at the end of every work session. Last update: **2026-12-12**.

## In short

**We paused coding to do the analysis first.**
- The user stories are written and confirmed in `docs/user-stories.md`, based on the 2023 project description, the spreadsheet and the Wallet export.
- The new decisions are in `docs/decisions.md`: English UI with i18n, multi-user by design, operational vs. consolidated budget, limits as warnings, monthly closing exchange rates from an API.

**Next step:**
1. The owner sends the second analysis document, if there is one.
2. Re-cut the GitHub slices from the user stories. Each issue names the stories it delivers. Issues are rewritten in English.

## Work in progress

**Slice 1 mockups: [PR #11](https://github.com/EmanuelDuca/mit-wallet/pull/11), open and not merged.** Branch `slice-1-mockups`, preview at https://mit-wallet-git-slice-1-mockups-mit-wallet.vercel.app.
- **Screens:** Home with period picker (month / year / range), two-ring spending chart, spend per month and per year; Budgets; Records with quick add; New income → split; Accounts.
- **Data:** all of it is invented mock data in `apps/web/src/lib/mock-data.ts`.
- **Before merging:** the texts are still in Romanian and must move to English through an i18n catalog. Budgets also need the operational vs. consolidated split from `budget-system.md`.

## The plan (before the re-cut)

The board is at GitHub → repo `mit-wallet` → **Projects** tab → **Mit Wallet**.

| Slice | Issue | State |
|---|---|---|
| 0 — Foundation: monorepo, login, PWA, deploy | [#10](https://github.com/EmanuelDuca/mit-wallet/issues/10) | ✅ Done |
| 1 — Mockups of the key screens (mock data) | [#3](https://github.com/EmanuelDuca/mit-wallet/issues/3) | 🔍 In review (PR #11) |
| 2 — Accounts and manual records | [#4](https://github.com/EmanuelDuca/mit-wallet/issues/4) | Planned |
| 3 — Budgets: % split, spending, carry-over, transfers | [#5](https://github.com/EmanuelDuca/mit-wallet/issues/5) | Planned |
| 4 — Import the spreadsheet history | [#6](https://github.com/EmanuelDuca/mit-wallet/issues/6) | Planned |
| 5 — Reconciliation of budgets ↔ accounts | [#7](https://github.com/EmanuelDuca/mit-wallet/issues/7) | Planned |
| 6 — Enable Banking: Lunar + Revolut | [#8](https://github.com/EmanuelDuca/mit-wallet/issues/8) | Planned |
| 7 — Analysis and charts | [#9](https://github.com/EmanuelDuca/mit-wallet/issues/9) | Planned |

Issue numbers don't follow slice order, so use the table. The issues are still in Romanian until the re-cut.

## What exists in the code (`main`)

- **`apps/web`:** login, layout (bottom bar on phones, left menu on desktop) and empty pages.
- **`packages/budget-engine`:** money in øre and `allocateIncome` (percentage split), tested on February 2026.
- **`supabase/`:** local configuration only. **No migrations or tables yet.**

## Open items

- [ ] The GitHub token (`GITHUB_TOKEN`) lacks the `project` scope, so the agent can't move cards on the board. Add it under GitHub → Settings → Developer settings → Tokens (classic).
- [ ] The repo is **public**. For a personal finance app, private is better (Settings → Change visibility).
- The source files stay local in `~/Downloads` and **never go in the repo**:
  - `CashFlow_2018_2026 (version 1).xlsx`
  - `wallet_records.xlsx`
  - `Project Description_CashFLow.docx`

## How to restart

```bash
cd ~/Repositories/mit-wallet
fnm use            # Node 26
pnpm install
pnpm db:start      # local Supabase (Docker Desktop must be running)
pnpm dev           # http://localhost:3000 — dev@mit-wallet.local / dev-password-123
```

Then ask Claude "where did we stop?" or "continue with slice X".
