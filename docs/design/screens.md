# Screen map

Every screen the first usable version needs, with the stories it delivers. **Status:** proposed on 2026-12-22, awaiting the owner.

Phone navigation: **Home · Budgets · Add (+) · Records · Accounts**. Analysis opens from Home; Settings opens from the header.

| Screen | What the user does there | Stories |
|---|---|---|
| Login | Signs in | US-1.1 |
| Home | Sees what is left this month, lines over budget, consolidated total against accounts, latest records | US-4.6, US-4.7, US-5.1 |
| Budgets | Sees every line: this month next to consolidated, with info and warning icons | US-4.6, US-4.7 |
| Budget line | Sees one line's months, records and corrections | US-4.6, US-4.7 |
| Move money | Moves an amount between lines, with a reason | US-4.8 |
| Budget setup | Edits lines, the percentage template, special rules, one month's percentages | US-4.1, US-4.2, US-4.3, US-4.5 |
| Add record | Adds an expense, income or account transfer | US-2.3, US-3.1, US-3.2, US-3.8, US-3.9 |
| Income split | Checks how new income is distributed | US-4.4, US-4.5 |
| Records | Searches, filters, edits, deletes | US-3.3 |
| Accounts | Sees accounts, currencies and the total; adds, edits, archives | US-2.1, US-2.2 |
| Close month | Checks accounts and rates, then closes or reopens the month | US-4.11, US-5.1, US-5.2 |
| Analysis | Chooses a period; two-ring spending chart | US-6.1, US-6.2 |
| Import | Imports the spreadsheet and Wallet history | US-7.1, US-7.2 |
| Settings | Exports data | US-1.3 |

## Main flows

1. **Add an expense:** + → amount → category (suggests the line) → see this month and consolidated → save. Always saves.
2. **Receive income:** + → Income → amount, source, date → check the split → save.
3. **Cover an overspent line:** Home or Budgets → the line → Move money → source line, amount, reason.
4. **Close the month:** reminder on Home → check accounts → resolve the difference → close.
