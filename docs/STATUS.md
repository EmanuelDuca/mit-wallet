# Where we stopped

> Updated at the end of every work session. Last update: **2026-12-22**.

## In short

**We are designing the app before building features.**
- The user stories are confirmed (`docs/user-stories.md`).
- The specification review (`docs/reviews/2026-12-12-specification-review.md`) raised 19 questions. The 6 that shape the screens were answered on 2026-12-22 (`docs/decisions.md`). The other 13 are open and must be answered before the budget engine and the import.

**Work in progress:** branch `design-foundation`, direction **A. Night** chosen by the owner.
- **Works, with invented data in the browser's memory:** Home, Budgets, Add record (expense and income), Move money. Records and Accounts are simple lists. Data: `apps/web/src/lib/mock-data.ts` and `mock-store.tsx`; a refresh resets it.
- **Engine:** `lineBalance`, `previewExpense`, `sumLines`, `parseAmount`, with tests.
- **Not built yet:** period picker, account transfers, editing records, budget setup, close month, analysis, import, settings.
- **Prototype limits:** only December 2026 dates; Tithe and the "remainder" rules are not applied.

**Next step:**
1. The owner tries the prototype and confirms the screen map (`docs/design/screens.md`).
2. Design the remaining must-have screens the same way.
3. Re-cut the GitHub slices from the user stories, in English, then connect the screens to Supabase slice by slice.

**Reference:** the first mockups are in the closed [PR #11](https://github.com/EmanuelDuca/mit-wallet/pull/11), branch `slice-1-mockups`.

## The plan (before the re-cut)

The board is at GitHub → repo `mit-wallet` → **Projects** tab → **Mit Wallet**.

| Slice | Issue | State |
|---|---|---|
| 0 — Foundation: monorepo, login, PWA, deploy | [#10](https://github.com/EmanuelDuca/mit-wallet/issues/10) | ✅ Done |
| 1 — Mockups of the key screens (mock data) | [#3](https://github.com/EmanuelDuca/mit-wallet/issues/3) | 🎨 Redesign in progress (PR #11 closed) |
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
