---
name: mit-wallet-modeling-budgets
description: Use when changing budget, allocation, rollover, transfer, reconciliation, currency or money logic in mit-wallet, editing packages/budget-engine, or designing tables for budgets, accounts and transactions.
---

# Modeling budgets

The spec is the owner's spreadsheet, summarised in `docs/budget-system.md`. Read it before changing any budget rule. The app must reproduce the spreadsheet's numbers. When the app and the spreadsheet disagree, the spreadsheet is right unless the owner says otherwise.

## Rules

- **Money is an integer number of minor units** (`Minor` in `src/money.ts`). Convert at the edges with `toMinor` / `toMajor`. No float arithmetic on amounts anywhere: not in SQL (`bigint`), not in React.
- **Percentages are basis points** (1% = 100 bp). A month's top-level allocation sums to exactly 10 000.
- **Splits must sum exactly** to the whole. Use the largest-remainder method (`allocateIncome`). A part may then differ from the Excel value by ≤ 1 øre. Assert that tolerance in tests, not exact equality.
- **All budget logic lives in `packages/budget-engine`**: pure functions, no I/O, no React, no Supabase. UI and SQL call the engine; they never re-implement a rule.
- **Every rule gets a golden test** built from real spreadsheet values (month, inputs, expected outputs), citing the month in the test name.
- **Every amount carries its currency.** DKK is the main currency. Conversions store the rate used, and history is never recomputed with today's rate.
- **Transfers between budgets are explicit records** (amount, from, to, reason), never silent edits to a balance.

## Database

- Every table has `user_id uuid not null references auth.users`, RLS enabled, and policies on `auth.uid() = user_id`. That holds even though there is one user.
- Grant table access explicitly in the migration. The cloud project does not auto-grant new tables to the Data API.
- Amounts: `bigint` minor units plus `currency char(3)`.
- After a migration, regenerate types with `pnpm db:types`.

## Engine conventions

- ESM with explicit `.ts` import extensions (`./money.ts`). Tests sit next to code as `*.test.ts` and run with Vitest.
- Run with `pnpm --filter @mit-wallet/budget-engine test`.
