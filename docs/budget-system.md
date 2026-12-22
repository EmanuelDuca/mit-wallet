# Budget system (specification)

Source: `CashFlow_2018_2026 (version 1).xlsx`, one sheet per year. The app must reproduce the spreadsheet's numbers, and the tests in `packages/budget-engine` are built from them.

Budget and category names are the owner's own labels. The original spreadsheet label is shown in parentheses where it differs.

## The idea

Envelope budgeting, modelled on public budgets. **All of a month's income is split across budgets by percentage.** Spending is taken from the budgets, and whatever a budget does not spend **carries over**.

## Income (by source)

Sources: Salary (`Salariu`), Scholarship (`Bursa`), Parents (`Părinți`), Other (`Alte surse`). The month's total income is the base for allocation.

## Budgets (2023–2026, DKK)

| Budget | Sub-budgets | Typical share in 2026 |
|---|---|---|
| 1. Needs (`Necesități`) | Rent (`Chirie`), Transport, Groceries (`Cumpărături`), Clothes (`Haine`, "Shopping"), Health (`Medicină`, "Proceduri") | 30–50% |
| 2. Education (`Educație`) | — | 2–5% |
| 3. Fun (`Distracție`) | — | 3–5% |
| 4. Emergency expenses (`C.E. Cheltuieli`) | — | 7–10% |
| 5. Giving (`Donații`) | Tithe (`Zecime`), Gifts to others (`Daruri`), Presents (`Cadouri`) | 5–6% |
| 6. Investments (`Investiții`) | Backup, Investment fund (`Fond de investiții`) | 25–40% |

Level-1 percentages add up to **100%** every month and change from month to month. In the app this is a **default template**, adjustable per month.

## Special rules (from the spreadsheet formulas)

- **Needs sub-budgets** are percentages of the Needs budget. **Rent = 100% − the sum of the other sub-budgets**: Rent takes the remainder.
  - January–February 2026: the other sub-budgets were computed from (Needs − Rent). From March on, directly from Needs.
- **Tithe** = 10% × (total income − scholarship − 6000). Some months use a fixed manual amount instead (for example 1000). **Gifts to others** = its percentage × income − Tithe.
- **Investments** = Backup + Investment fund (percentages of income).

## Operational budget (per month): allocated / spent / remaining

The operational budget is the share of **this month's** income that goes to each budget line. For every budget and sub-budget: `Remaining = Allocated − Spent`. It can be negative (overspent).

## Consolidated budget (the "piggy bank", `Banii în Buget`)

Whatever the operational budget does not spend moves automatically into the line's **consolidated budget**: everything saved up on that line over the months. Some budgets are not spent every month (Clothes, Education, Emergency expenses), so they build up here until they are needed.

`Consolidated(month) = Consolidated(previous month) + Remaining(month) ± manual transfers`.

Transfers between budget lines are manual (for example `+3000` to Rent, `−3000` from Clothes). Each one is recorded explicitly, with an amount and a reason.

## Limits (warnings)

A budget line can have a spending limit. Going over it only shows a **warning on that budget line**, inside the app. No push notifications, e-mails or messages.

## Where the money is (`Structura banilor`): reconciliation

The money physically sits in **Lunar**, **Revolut**, **Cash** (DKK), **MDL** (Moldova) and **investments in USD**. The total of the consolidated budgets must equal the total on the accounts, not counting investments: those sit outside the budgets (decision of 2026-12-22). A difference is a recording error to investigate.

## Currencies

- **DKK** is the main currency (since 2023). 2018, 2019, 2021 and 2022 were in MDL, and 2020 in RON.
- USD is used for investments and for reporting capital.
- **Exchange rates** come automatically from an API. The app uses the closing rate on the last day of each month, so **12 rates per year per currency**. In the spreadsheet the rate (`Dolari/DKK`) was entered by hand.
- In the app, amounts are stored in minor units (øre), each with its currency code and the rate used to convert it.

## Reference figures (for golden tests)

February 2026: income **22,810.38 DKK**, percentages Needs 50 · Education 5 · Fun 4 · Emergency 10 · Giving 6 · Investments 25 →
Needs 11,405.19 · Education 1,140.519 · Fun 912.4152 · Emergency 2,281.038 · Giving 1,368.6228 · Investments 5,702.595.

## Wallet categories → budget lines

The BudgetBakers Wallet export (`wallet_records.xlsx`) is kept only locally and never goes in the repo. It holds about 2,500 records from 2023 to 2026, with the fields `account, category, currency, amount, type, payment_type, note, date, transfer, payee, labels`.

- **Accounts:** Revolut-DKK, Lunar, MDL-Cash, Victoriabank (MDL), Revolut-Travel, Cash, Datornici (money others owe).
- **Currencies:** DKK and MDL.

Every category suggests one sub-budget by default; the owner can choose another line on any transaction (decision of 2026-12-22). The owner confirmed this default mapping on 2026-12-11:

| Sub-budget | Wallet categories |
|---|---|
| Rent (all housing costs) | Rent, Housing, House, Energy/Utilities, Phone |
| Transport | Public transport, Transport, Transportation, Taxi, Car |
| Groceries | Cumparaturi, Magazin, Groceries, Food, Cantina/Restaurant, Subscription |
| Clothes | Shopping |
| Health (and beauty) | Health, Health care, Drug-store, Frezerie (barber), Wellness/beauty |
| Education | Education, Advisory (IDA membership) |
| Fun | Distractii, Travel, Long trip, Holiday/trips, Bar/cafe, Life events |
| Emergency expenses | Altele, Others, Charges/Fees, Unknown expense, Maintenance, C.E.Cheltuieli |
| Tithe | Zecime, Donation, Charity |
| Gifts to others | Daruri |
| Presents | Gifts, Gifts/joy |
| Backup | Savings |
| Investment fund | Investment(s), Financial investments, Realty (apartment investments) |

Other categories:
- `Transfer, withdraw` is a transfer between accounts, not spending.
- `Salary` and `Income` are income.
- `SU` is the scholarship, also income. It belongs to the Scholarship source, which matters for the Tithe rule.

The Wallet import uses this mapping (US-7.2).
