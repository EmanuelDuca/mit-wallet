# User stories

What the app must do, from the user's point of view. The GitHub slices are built from these stories, and every slice issue names the stories it delivers (for example `US-4.4`).

**Version:** v1, 2026-12-12, confirmed by the owner.

**Sources:**
- **D**: "Project Description — CashFlow" (March 2023): functional requirements and the 11 original user stories.
- **E**: `CashFlow_2018_2026.xlsx`, the system the owner has used since 2018 (see `budget-system.md`).
- **W**: the BudgetBakers Wallet export (`wallet_records.xlsx`), about 2,500 records from 2023 to 2026.
- **C**: decisions from conversations with the owner (see `decisions.md`).

**Priority:**
- **M**: must, for the first usable version.
- **S**: should.
- **C**: could, later.

## Product principles

- **The UI is in English.** Every text goes through a translation catalog, so other languages (Romanian first) can be added without code changes.
- **Multi-user by design.** Each user has their own data, budgets, accounts and settings. For now there is one user, the owner, and public sign-up is disabled.
- **Phone first, equally good on the web.** The app installs on the phone as a PWA and works in the browser.
- **No calculation errors.** Amounts are stored in minor units, and the budget rules are tested against the spreadsheet's figures.

## 1. Access and data safety

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-1.1 | to sign in securely and see only my own data | my financial data stays private | D, C | M |
| US-1.2 | to use the app on my phone (installed) and on the web | I can record on the spot and analyse on a big screen | D, C | M |
| US-1.3 | my data stored in the cloud, with backups and export | I never lose it, as could happen with a paper notebook | D | M |
| US-1.4 | to choose the UI language (English now, others later) | other people can use the app too | C | C |
| US-1.5 | an administrator to be able to create accounts for other users | the app can grow beyond a single user | C | C |

## 2. Accounts

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-2.1 | to create, edit and archive accounts with a type (bank, cash, investment, money owed to me), currency and opening balance | I can track every place where I hold money | D, W | M |
| US-2.2 | to see how my money is spread across accounts and currencies, with the total in my main currency | I know where the money physically is | D, E | M |
| US-2.3 | to transfer between accounts, including between currencies, with the rate used | transfers and withdrawals are not counted as spending | D, W | M |

## 3. Records

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-3.1 | to add an expense quickly: amount, account, budget line or category, date, note | recording takes a few seconds | D | M |
| US-3.2 | to add income by source (salary, scholarship, parents, other) | the split and the special rules are computed correctly | E | M |
| US-3.3 | to edit, delete, search and filter records | mistakes are easy to fix | D | M |
| US-3.4 | my own categories under each sub-budget (for example Canteen under Groceries, Barber under Health) | I keep the detail I am used to from Wallet | W, C | S |
| US-3.5 | to adjust the exchange difference on a transaction in another currency by hand | the amount in my main currency matches what the bank charged | D | S |

## 4. Budget process

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-4.1 | to define my own budgets and sub-budgets (create, rename, archive, reorder) | the system is mine, not a fixed one | D | M |
| US-4.2 | a default percentage template that adds up to 100% | I don't enter percentages every month | D, E | M |
| US-4.3 | to change the percentages for one month only | I can react to an unusual month | E, C | M |
| US-4.4 | new income to be split automatically across budgets and sub-budgets ("budget distribution") | I avoid manual calculation and its errors | D | M |
| US-4.5 | my special rules to apply on their own (Tithe = 10% × (income − scholarship − 6000); one sub-budget takes "the remainder") | the app gives the same numbers as my spreadsheet | E | M |
| US-4.6 | to see each line's **operational budget** for the month: allocated from this month's income, spent, remaining | I know whether I am within budget this month | D, E | M |
| US-4.7 | whatever the operational budget doesn't spend to move automatically into the line's **consolidated budget** (the piggy bank), and to see the total saved up on each line | budgets that aren't spent monthly (clothes, education) build up until needed | E, C | M |
| US-4.8 | to move money between budget lines with an amount and a reason ("budget correction") | I can cover an overspend from another line | D, E | M |
| US-4.9 | to set a spending limit on a budget line and see a **warning on that line** when I go over it, with no push and no messages | I notice in time that I am over | D, C | S |

## 5. Reconciliation and currencies

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-5.1 | to see whether the total of the consolidated budgets equals the total on my accounts, with the difference highlighted | I find forgotten or wrong records | E | M |
| US-5.2 | the app to fetch from an API **the closing rate on the last day of every month** (12 rates per year per currency) | I never type rates by hand, and the whole month uses one rate | D, C | M |
| US-5.3 | balances in other currencies (MDL, USD) to be converted to my main currency at that month's rate | my totals reflect currency movements | D | S |
| US-5.4 | to track investments in USD and my total capital in my main currency and in USD | I see how my wealth grows | E | S |

## 6. Analysis

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-6.1 | to choose the period (month, year, range of months) for all tables and charts | I see how things change over time | D, C | M |
| US-6.2 | to see where the money went: a ring of budgets, and when I tap a slice, a second ring beside it with that slice's sub-budgets or categories | I understand what I spend on | C | M |
| US-6.3 | to compare income and spending per month and per year, with the amount saved | I know whether I am making progress | E, C | S |
| US-6.4 | to see each budget line's spending over time | I notice trends | D | S |
| US-6.5 | to see how my capital has grown over several years (the "5 Ani" sheet) | I have the long view | E | C |
| US-6.6 | to simulate the consolidated budgets N months ahead, assuming constant income and a given monthly spend per line | I can plan ahead | D, C | C |

## 7. Automation and history

| ID | As a user, I want… | so that… | Source | Prio |
|---|---|---|---|---|
| US-7.1 | to import my history from the spreadsheet (2018–2026) | I don't start from zero, and the model is checked against real figures | E | M |
| US-7.2 | to import my Wallet history (2023–2026) using the confirmed category mapping | I also have the detailed transactions | W | M |
| US-7.3 | transactions from Lunar and Revolut to arrive automatically | recording takes less time | C | S |
| US-7.4 | imported transactions to be assigned to budget lines automatically (rules plus AI), so I only confirm the unclear ones | I don't assign every transaction by hand | C | C |

## Clarified with the owner (2026-12-12)

| Question | Answer |
|---|---|
| UI language | English. Texts go through a translation system so more languages can be added later. |
| One user or many | Designed for many users. For now only the owner uses it. |
| Unspent money | The operational budget comes from the month's income. What isn't spent moves into the line's consolidated budget (piggy bank). |
| Limits | Only a warning on the budget line, in the app. No push, no messages. |
| Exchange rates | Automatic, from an API: the closing rate on the last day of the month, 12 per year per currency. |
| Forecasts | A simulation of budget balances N months ahead, with constant income and a given spend per line. Comes later. |

## To verify technically

- **Exchange-rate source (US-5.2).** The API must cover every pair in use (DKK, MDL, USD, RON) and provide history back to 2018. Choose it before the reconciliation slice.
- **The mockups in PR #11** have Romanian texts. They must move to English through the translation catalog.
