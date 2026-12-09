# Mit Wallet

Personal envelope-budgeting app for one user. Income is split into budgets ("plicuri") by percentage, spending is drawn from those budgets, leftovers roll over, and the budget total is reconciled against the real accounts (Lunar, Revolut, cash). The spec is the owner's spreadsheet `CashFlow_2018_2026.xlsx`; the engine must reproduce its numbers.

All code changes are made by AI agents. Keep things explicit, typed and tested.

## Layout

| Path | What |
|---|---|
| `apps/web` | Next.js 16 app (App Router, shadcn radix-vega, Tailwind v4). Responsive, installable as a PWA. Read `apps/web/AGENTS.md` before touching Next.js code. |
| `packages/budget-engine` | Pure TypeScript budget rules: allocation, rollover, transfers, reconciliation. No I/O, no React. |
| `supabase/` | Local Supabase config, SQL migrations, Edge Functions. |
| `scripts/` | One-off Node scripts (run with Node 26 type stripping, no build step). |

## Rules

- **Node 26** (`.nvmrc`), **pnpm** workspaces. Run `nvm use` first.
- **Money is integer minor units** (øre). Never floats for amounts. Use `toMinor` / `toMajor` from the engine.
- **Budget logic lives only in `packages/budget-engine`**, never in components or SQL. Every rule gets a test; prefer golden tests built from the spreadsheet.
- **Main currency is DKK.** Other currencies (MDL, USD, RON) are stored with their own currency code plus the FX rate used.
- **Mobile first.** Every screen must work at 390 px wide before desktop. Bottom nav on phones, sidebar from `md` up.
- **UI text is Romanian**, code and identifiers are English.
- **Single user.** Public sign-up is disabled; create the user with `pnpm user:create`. Every table still has `user_id` and row-level security.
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

## Style

Visual rules (neutral palette, tokens, cards, typography): `.claude/skills/mit-wallet-style.md`. Its "Page Shell" section is outdated; the current shell is `apps/web/src/app/(app)/layout.tsx`.
