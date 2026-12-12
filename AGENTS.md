# Mit Wallet

Envelope-budgeting app, multi-user by design (one user today: the owner). Income is split into budgets by percentage; spending is drawn from each month's operational budget; leftovers move into each line's consolidated budget; and the budget total is reconciled against the real accounts (Lunar, Revolut, cash). What the app must do is in `docs/user-stories.md`. The spec is the owner's spreadsheet `CashFlow_2018_2026.xlsx`; the engine must reproduce its numbers.

All code changes are made by AI agents. Keep things explicit, typed and tested.

## Start here

1. **`docs/STATUS.md`**: where we stopped and what comes next. Read it first in every session; update it at the end.
2. The plan: GitHub issues labelled `felie` (one per slice) and the Project board "Mit Wallet".

| Doc | What |
|---|---|
| `docs/STATUS.md` | Current state, slice table, next step, open problems |
| `docs/budget-system.md` | The budgeting spec, taken from the owner's spreadsheet |
| `docs/user-stories.md` | What the app must do: user stories (US-x.y) with sources and priorities. Slices deliver stories. |
| `docs/decisions.md` | Decision log, with the reason for each decision |

| Skill (`.claude/skills/`) | Load when |
|---|---|
| `mit-wallet-working-in-slices` | Starting or ending a session, branches, PRs, issues, STATUS |
| `mit-wallet-modeling-budgets` | Any budget, money, currency logic or budget-related schema |
| `mit-wallet-building-ui` | Any page, component or styling in `apps/web` |
| `mit-wallet-operating-infrastructure` | Supabase, Vercel, CI, env vars, local stack, users |

## Layout

| Path | What |
|---|---|
| `apps/web` | Next.js 16 app (App Router, shadcn radix-vega, Tailwind v4). Responsive, installable as a PWA. Read `apps/web/AGENTS.md` before touching Next.js code. |
| `packages/budget-engine` | Pure TypeScript budget rules: allocation, rollover, transfers, reconciliation. No I/O, no React. |
| `supabase/` | Local Supabase config, SQL migrations, Edge Functions. |
| `scripts/` | One-off Node scripts (run with Node 26 type stripping, no build step). |

## Rules

- **Node 26** (`.nvmrc`), **pnpm** workspaces. Run `fnm use` (owner) or `nvm use` (agent) first.
- **Money is integer minor units** (øre). Never floats for amounts. Use `toMinor` / `toMajor` from the engine.
- **Budget logic lives only in `packages/budget-engine`**, never in components or SQL. Every rule gets a test; prefer golden tests built from the spreadsheet.
- **Main currency is DKK.** Other currencies (MDL, USD, RON) are stored with their own currency code plus the FX rate used.
- **Mobile first.** Every screen must work at 390 px wide before desktop. Bottom nav on phones, sidebar from `md` up.
- **UI text is English and goes through the i18n catalog**, never hard-coded, so other languages (Romanian first) can be added later. Code and identifiers are English. All docs, decisions, issues, PRs and commits are in English.
- **Multi-user by design, one user for now.** Every table has `user_id` and row-level security; settings (currency, language, budget template) are per user. Public sign-up stays disabled; create users with `pnpm user:create`.
- Secrets never go in `NEXT_PUBLIC_*` variables or the client bundle.
- Work in vertical slices: migration → engine → server code → UI → test, one feature at a time.

## Commands

```bash
pnpm install
pnpm db:start            # local Supabase in Docker (Studio at http://127.0.0.1:54323)
pnpm dev                 # web app at http://localhost:3000
pnpm test                # all package tests
pnpm typecheck && pnpm lint
pnpm db:reset            # re-apply migrations + seed locally
pnpm user:create <email> <password>
```

## Never

- Merge a PR. The owner merges.
- Commit the spreadsheet, bank data or `.env*` files (except `.env.example`). The repo is public.
- Print the Supabase secret key or ask for passwords in chat.
- Run `supabase config push` against production without a diff (see the infrastructure skill).
