# Decisions

Newest first. Every decision has its reason; change one only for a new reason.

| Date | Decision | Why |
|---|---|---|
| 2026-12-12 | **All documentation, decisions, issues and development are in English.** | The owner's request. One language for everything that is written down. |
| 2026-12-12 | **Analysis before code.** User stories live in `docs/user-stories.md`; slices are re-cut from them. | Build the product from documented requirements, not assumptions. |
| 2026-12-12 | UI in **English**, with every text in an **i18n catalog**. Replaces the 2026-12-09 Romanian UI decision. | Requirement from the 2023 project description. Other languages, Romanian first, can be added without code changes. |
| 2026-12-12 | **Multi-user by design**, one user for now; public sign-up stays disabled. | Each user has their own budgets, accounts and settings. Nothing is written for a single user. |
| 2026-12-12 | **Operational budget** (from the month's income) plus a **consolidated budget** per line (the piggy bank). The month's leftover moves into the consolidated budget automatically. | Some budgets are not spent every month and build up until needed, as in the spreadsheet. |
| 2026-12-12 | **Spending limits** are only a warning on the budget line: no push, no messages. | The owner wants information, not interruption. |
| 2026-12-12 | **Exchange rates come automatically from an API**: the closing rate on the last day of each month, 12 per year per currency. | No manual entry; one rate for the whole month, as in the spreadsheet. |
| 2026-12-09 | Planning in **GitHub Issues + the "Mit Wallet" Project**, not ClickUp or Notion. | Tasks live next to the code; the agent updates them with `gh`; a PR with "Closes #N" closes the task. |
| 2026-12-09 | Supabase cloud in **eu-west-1 (Ireland)**, Vercel functions in **dub1**. | The project already existed there; functions sit next to the database. |
| 2026-12-09 | Public sign-up **disabled**; users are created manually (see also 2026-12-12). | Personal app for now. RLS on `user_id` is mandatory anyway. |
| 2026-12-09 | Next.js **Cache Components off**. | All data is per user and dynamic; caching would add nothing and complicate every page. |
| 2026-12-09 | **Node 26 LTS**, pnpm 10. | Latest LTS. pnpm 12 exists but changes configuration; not worth it now. |
| 2026-12-09 | Money as **integer minor units** (øre). | No rounding errors; splitting uses the largest-remainder method so totals are exact. |
| 2026-12-09 | Budget logic **only in `packages/budget-engine`**. | Testable in isolation; a native mobile app later only changes the UI. |
| 2026-12-09 | **Vertical slices**; Docker only through local Supabase. | Each feature works end to end; local Supabase gives the isolation without a Docker setup per feature. |
| 2026-12-09 | **Web-first: Next.js + PWA**; native mobile (Capacitor or Expo) later. | No Apple Developer account; one codebase; the PWA installs on the phone. |
| 2026-12-09 | Backend on **Supabase** (Postgres, Auth, Edge Functions, pg_cron). | No server of our own; Enable Banking runs in Edge Functions with the key in secrets. |
| 2026-12-09 | Rebuilt from scratch on the `rebuild` branch (merged into `main` through #2). | The old Next.js mockup did not follow the budget model. The old code stays on `develop`. |
| 2026-12-09 | ~~UI in **Romanian**~~ (replaced 2026-12-12); code in **English**. | — |
