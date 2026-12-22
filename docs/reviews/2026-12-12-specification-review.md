# Specification review — 2026-12-12

A review of the product documentation (`user-stories.md`, `budget-system.md`, `decisions.md`, `STATUS.md`, `AGENTS.md`), the GitHub slices (#3–#10), the slice 1 mockups (PR #11), the spreadsheet `CashFlow_2018_2026.xlsx` (2023–2026 sheets, values and formulas) and the Wallet export (2,511 records).

**This is a review, not a specification change.** Nothing in the official documents changes until the owner answers the open questions in section 9.

**Confidentiality.** Evidence is described by month and by percentage only, with no amounts, because the repository is public.

**Classification:**
- **Critical**: financial correctness or data integrity.
- **Important**: needed for a reliable V1.
- **Improvement**: valuable but not blocking.
- **Future**: outside V1.

**Status labels:**
- **Confirmed**: already decided by the owner.
- **Proposed**: this review's suggestion, awaiting the owner.

---

## 0. What the data shows

The rules in `budget-system.md` were checked against the spreadsheet's values and formulas for every month from January 2023 to December 2026 (48 months). They were also compared with the Wallet export.

| # | Finding | Class |
|---|---|---|
| D1 | **Allocation does not always equal income.** In 3 months the level-1 allocations add up to more or less than the month's income, one of them over-allocated by about 4%. In January and February 2026, the Needs sub-budgets added up to less than Needs: up to 16% of Needs was allocated to no line. The reason is that Rent was a percentage of Needs while the other sub-budgets were percentages of (Needs − Rent). | Critical |
| D2 | **Negative allocations happen.** The Tithe formula, 10% × (income − scholarship − 6000), is negative when income is low (January 2026). Gifts to others is "the remainder of Giving after Tithe and Presents", so it is negative whenever Tithe exceeds its share (2 months). | Critical |
| D3 | **Carry-over is exact:** `consolidated(m) = consolidated(m−1) + remaining(m)` holds for every line, **except in 20 of 47 months, which contain manual adjustments.** Most adjustments are corrections that net to zero, such as +3000 Rent and −3000 Clothes. In at least 5 months (2023-04, 2025-01, 2026-01, 2026-09, 2026-12) they do **not** net to zero: money was added to or removed from the budgets outside of income. | Critical |
| D4 | **Consolidated balances go negative** and stay negative for months: several lines at the end of 2023, 2024 and 2025. The spreadsheet allows spending beyond both the operational and the consolidated budget. | Critical |
| D5 | **Remaining was overwritten by hand** in 2 cells: the budget existed, but "remaining" was set to 0. | Important |
| D6 | **The budget line is chosen per transaction, not derived from the category.** From 2024 on, the spreadsheet's monthly spending total matches Wallet's almost to the krone. The split across budget lines, however, differs a lot from the confirmed category → line mapping. For example, transport-category spending is charged to Emergency expenses in many months. The category is only a default. | Critical |
| D7 | **Wallet is not a reliable source for income or for 2023.** Wallet records start in earnest in August 2023, and almost no spending is recorded in March–July 2023. Wallet marks top-ups between your own accounts (for example Apple Pay top-ups to Revolut) as Income. Its monthly income differs from the spreadsheet's in about 15 months. | Critical |
| D8 | **Investments leave the budget system.** Spending from the Investments line is the purchase of investments. The holdings (USD) are tracked separately, and capital = budget total + investment holdings × rate. The investment fund's balance drops sharply when an investment is bought (November 2024). | Critical |
| D9 | **Reconciliation was done only occasionally.** "Where the money is" is filled in for only 1–2 months per year, and when filled in, the accounts do not match the budget total. History cannot be reconciled to zero. | Important |
| D10 | **Exchange rates.** EUR was also tracked in 2023 (`Euro/DKK`). There is a "loss from exchange differences" row in 2024. Rates were entered by hand each month. | Important |
| D11 | **Tithe is sometimes a fixed manual amount** instead of the formula. | Important |
| D12 | **Rule shapes.** The two parents have different bases: Needs sub-budgets are percentages of Needs, while Investments and Giving sub-budgets are percentages of income. Both Needs (Rent) and Giving (Gifts to others) have a **remainder line**. | Important |

**Consequence.** "Reproduce the spreadsheet's numbers" (`AGENTS.md`) can't be a literal acceptance criterion: the spreadsheet contains leaks, overrides and unexplained adjustments. The engine should be correct by construction, and the migration should record the historical deviations explicitly, so that imported balances still match the spreadsheet month by month (see section 8).

---

## 1. Strengths of the existing specification

- **The five foundations are already there.** Accounts, distribution, operational budget, consolidated budget and reconciliation each have stories (US-2.x, US-4.4, US-4.6, US-4.7, US-5.1).
- **The methodology comes from real use**, not invention: `budget-system.md` reflects the spreadsheet's formulas.
- **Sound technical foundations:**
  - money in integer minor units;
  - largest-remainder splitting;
  - budget logic isolated in `budget-engine`;
  - golden tests;
  - RLS on `user_id`.
- **Stories are traceable** to sources (D/E/W/C) and prioritised. Decisions carry their reasons.
- **The Wallet category mapping is confirmed** and documented.
- **Delivery uses vertical slices**, with issues on a board.

## 2. Missing requirements

Proposals; all need owner confirmation.

| ID | Story (as a user, I want…) | Value | Source | Prio | Class | Note |
|---|---|---|---|---|---|---|
| US-2.4 | to set my main currency | totals, budgets and reports use it | Review, C | M | Important | Per user; also needed for multi-user. |
| US-2.5 | to confirm an account's real balance and see the difference against the app | I catch missing records per account, not only in total | Review, E | M | Critical | Per-account half of reconciliation (D9). |
| US-3.6 | to record refunds and reversals against the original budget line | a refund restores the budget instead of counting as income | Review | M | Critical | Otherwise a refund inflates income and the allocation. |
| US-3.7 | to split one transaction across several budget lines | a mixed purchase is charged correctly | Review | S | Improvement | |
| US-3.8 | to choose the budget line on each transaction, with the category only suggesting a default | my budgets match how I actually decide | D6 | M | Critical | Not in the earlier proposals; found in the data. |
| US-4.10 | to configure how each line is allocated: percentage of income, percentage of its parent, fixed amount, formula with excluded income sources and a fixed deduction, or remainder, in a defined order | my method is configuration, not code | Review, D12 | M | Critical | Limited to these rule types in V1; no generic rule language. |
| US-4.11 | to review and close a month | closed months are stable and carry-over happens exactly once | Review | M | Critical | Enforces FI-11 and FI-12. |
| US-4.12 | past months to keep the rules and percentages that applied then | history recalculates the same way | Review, D1 | M | Critical | Could be merged with US-4.3: a monthly override is a version. |
| US-4.13 | to set opening balances for accounts and budget lines when I start | I begin from my real current position | Review | M | Critical | Also the landing point for the migration. |
| US-4.14 | to record a budget adjustment with a reason when money enters or leaves the budgets outside income | historical and real-world adjustments stay traceable | D3 | M | Critical | Different from a correction (US-4.8), which moves money between lines and nets to zero. |
| US-5.5 | to see currency gains and losses separately from spending | valuation changes don't look like errors | Review, D10 | S | Important | Depends on Q11. |
| US-7.5 | imports to detect duplicates and be safe to run twice | history is never counted twice | Review | M | Critical | Merge with US-7.6 as one "safe import" story. |
| US-7.6 | to preview, validate and undo an import | a bad import is harmless | Review | M | Critical | |
| US-7.7 | recurring income and expenses | less manual entry | Review | S | Future | After bank sync, most recurring items arrive by themselves. |

## 3. Contradictions and ambiguities

| # | Issue | Class | Proposed resolution |
|---|---|---|---|
| C1 | US-4.7 says leftovers "move automatically" into the consolidated budget. The spreadsheet has no separate move: the consolidated budget is a running balance. | Important | Define one ledger per line (section 4). "Operational" is the month's view of that ledger, not a separate pot. |
| C2 | "The engine must reproduce the spreadsheet" (`AGENTS.md`) conflicts with D1–D5. | Critical | Engine correct by construction; historical deviations are imported as explicit adjustments (section 8). |
| C3 | The category → budget line mapping is treated as deterministic (US-7.2) but isn't (D6). | Critical | The budget line is a field on the transaction; the mapping gives the default only. |
| C4 | US-7.1 covers 2018–2026, but 2018–2022 use other main currencies (MDL, RON), and the decision only covers DKK. | Critical | Q7: decide the history scope for V1. |
| C5 | US-5.2 asks for the month's closing rate, which does not exist during the current month. | Important | Proposed: a provisional latest rate until the month closes (Q10). |
| C6 | US-5.3 (conversion) is Should, but US-5.1 (Must) depends on it. | Important | Promote US-5.3 to M. |
| C7 | The V1 goal is to "replace the spreadsheet and Wallet without losing capabilities", yet the yearly overview (US-6.3) and multi-year capital (US-6.5) are S/C, although the spreadsheet has them ("Grafice Anuale", "5 Ani"). | Important | Promote US-6.3 to M and US-6.5 to S. |
| C8 | PR #11's mockups predate the 2026-12-12 decisions: Romanian texts, and no operational/consolidated split. | Important | Q17. |
| C9 | Rounding: the spreadsheet keeps fractions of øre (for example 1,140.519); the app rounds every allocation to øre. | Important | FI-04: the rounding residue goes to the parent's remainder line, or to the largest share when there is none. Golden tests allow ±1 øre per line per month. |

## 4. Operational and consolidated budgets — proposed definitions

**Proposed.** This model is consistent with the spreadsheet (D3 and D4) and with the owner's 2026-12-12 answer.

For each budget line *L* and month *m*:

| Term | Definition |
|---|---|
| Opening consolidated `O(L,m)` | `C(L,m−1)`. For the first month: the opening balance (US-4.13). |
| Allocation `A(L,m)` | The line's share of the month's distributable income, computed with the rule version valid for *m* (US-4.10, US-4.12). |
| Spending `S(L,m)` | Expenses charged to *L* in *m*, minus refunds (US-3.6). |
| Operational remaining `R(L,m)` | `A − S`. Monthly discipline. |
| Corrections `K(L,m)` | Transfers between lines (they net to zero across lines) plus adjustments (they don't; US-4.14). |
| Available now | `O + A − S + K`. Real capacity, shown during the month. |
| Closing consolidated `C(L,m)` | `O + R + K`, fixed when the month closes (US-4.11). |

The brief's example: O = 5,000; A = 1,500; S = 800 → R = 700, C = 5,700. ✓

| Situation | Proposed behaviour | Evidence |
|---|---|---|
| Spending exceeds the operational budget, but consolidated funds cover it | Allowed. R is negative (the operational line is shown as overspent); C drops but stays ≥ 0. | Normal in the spreadsheet |
| Spending exceeds both | Allowed. C becomes negative and the line shows a warning. Owner to confirm (Q5). | D4 |
| No income in a month | A = 0 for every line; spending reduces C. | — |
| Several incomes in a month | Allocation is **per month**, on the month's total distributable income, and recalculated as income is added. | Spreadsheet formulas use the month total |
| Transfer between lines | A correction: −x on one line and +x on the other in the same month. Total unchanged (FI-03). | D3 |
| Historical transaction added, edited or deleted | Open month: recalculate. Closed month: reopen it, which recalculates every later month, or record an adjustment in the current month (Q9). | — |
| Archiving a line that still holds funds | Not allowed until its balance is moved to other lines (Q12). | — |
| A new month begins | Nothing is posted. The previous month stays open until it is closed. Carry-over is only `O(m) = C(m−1)` and is applied exactly once (FI-11). | — |

**Allocation order (proposed V1 rule set, D12):**
1. Fixed amounts and formulas, for example Tithe = 10% × (income − excluded sources − fixed deduction), or a monthly manual amount.
2. Percentage lines, of income or of the parent.
3. Remainder lines (at most one per parent): the parent's allocation minus its other children.

**Edge cases in the rule set:**
- **Negative results** (D2): kept and shown, or floored at zero with the difference taken from somewhere else. This is not decided (Q2).
- **Rounding:** largest remainder at each level. Any residue goes to the remainder line.

## 5. Reconciliation — proposed model

For a point in time *t* (any day of an open month, or the end of a closed month), in the main currency:

```
Accounts in the budget perimeter (bank, cash, receivables) valued at rate r(t)
  = Σ consolidated budget balances (available now)
  + unallocated capital (if allowed, Q14)
  + unrealised FX revaluation since the amounts were booked
  + unexplained difference          ← the only part that means a data-quality issue
```

- **Investment accounts sit outside the budget perimeter** (D8). Buying an investment is spending on the Investments line plus a transfer into the investment account. Capital = perimeter accounts + investment holdings at market or rate value (US-5.4).
- **Each perimeter account is also checked individually** (US-2.5): the confirmed real balance minus the computed balance gives an account-level difference.
- **Fees** are expenses; **rounding** never exceeds the documented ±1 øre per line (FI-04); **receivables** ("Datornici") are a perimeter account.
- **During an open month** a provisional rate is used. **After closing**, the month-end rate is used and the reconciliation result is stored with the month.
- **Legitimate vs. data-quality differences:** FX revaluation and investment valuation are explained, labelled components. Only the residue is flagged as an error.

## 6. Multi-currency — evaluation of the proposed approach

| Proposal | Assessment |
|---|---|
| Current month: provisional latest rate | Recommended. It doesn't change the confirmed month-end method for closed months. **Needs owner approval** (Q10). |
| Closed month: final month-end rate | Confirmed decision. |
| Historical months: stored rates | Yes. Rates are stored per (currency, month) and never refetched silently. A correction creates a new version that is applied only when the month is recalculated. |
| Actual currency transfers: actual rate | Yes. The transaction stores both amounts. The difference against the month rate is a realised FX gain or loss (US-3.5, US-5.5). |
| Weekends and holidays | The month-end rate is the last published rate on or before the last calendar day. |
| Missing rate | The month can't close until a rate exists. Manual entry is allowed but marked as manual. |
| Minor units | Per currency (DKK, RON, MDL, USD and EUR all have 2 decimals). Conversion rounds to the target's minor unit (`convert()`). |
| Provider | **To verify:** coverage of DKK, MDL, USD, RON and EUR with history back to 2018. MDL is the risky one. A second source may be needed for it, for example the issuing central bank. |
| US-5.3 S → M | Recommended (C6). |

## 7. Proposed priority changes

| Story | From → To | Why |
|---|---|---|
| US-3.4 Categories | S → M | Needed for US-3.8 defaults, US-6.2 drill-down and the Wallet import. |
| US-5.3 Conversion | S → M | Reconciliation depends on it (C6). |
| US-5.4 Investments | S → M (accounts and holdings); valuation stays S | D8: the reconciliation perimeter needs it. |
| US-6.3 Yearly overview | S → M | The spreadsheet has it (C7). |
| US-6.5 Capital over years | C → S | The spreadsheet has it (C7). |
| US-7.2 Wallet import | M, rescoped | Transactions and categories from August 2023; budget lines and income from the spreadsheet (section 8). |

## 8. Historical migration — proposed strategy

**Authority per concept (proposed):**

| Concept | Authoritative source | Why |
|---|---|---|
| Monthly income per source and month assignment | Spreadsheet | D7 |
| Allocation (percentages and amounts per line) | Spreadsheet | It is the budget system |
| Spending per budget line per month | Spreadsheet | D6 |
| Individual transactions (date, payee, account, category) | Wallet, from 2023-08 | Detail the spreadsheet lacks |
| Consolidated balances | Spreadsheet ("Banii în Buget") | Target to match |
| Account balances | Wallet (computed) plus the owner's confirmed current balances | — |
| Exchange rates | Provider; spreadsheet rates kept as reference | D10 |

**Method:**
1. **Wallet transactions** become records with category, account and payee. Each one is assigned a budget line by the mapping, then **adjusted per month so that the totals per line equal the spreadsheet** (D6). Where per-transaction assignment can't be recovered, the month gets one "reclassification" adjustment per line, with a reason.
2. **Spreadsheet income** becomes income records. Wallet "Income" records become transfers or are dropped when they are top-ups (D7). Duplicates between the two sources are matched on month, amount and account.
3. **Historical deviations** (D1, D3, D5) become explicit adjustments (US-4.14), so that imported consolidated balances equal the spreadsheet month by month. Each adjustment is tagged `import:deviation` with the month and the cell it comes from.
4. **Idempotency:** every imported row gets a source key (file, sheet or record, row hash). A re-import upserts instead of inserting. Each import is a batch that can be previewed, validated and undone (US-7.5, US-7.6).
5. **Validation report** per month: income, allocation per line, spending per line and consolidated per line, each compared with the spreadsheet. The report shows differences > 1 øre.
6. **Early use:** before the full migration is built, one or two representative months (for example February and March 2026) become the engine's golden fixtures. **These fixtures contain real figures, so they must not live in a public repository** (Q16).

## 9. Open questions for the owner

**Answered on 2026-12-22** (see `../decisions.md`): Q4, Q5, Q6, Q8, Q13, Q17. For Q8 the owner chose differently from the recommendation: no "budget month" field. The other questions are still open.

Ordered by impact. A recommendation is given where the evidence supports one.

| # | Question | Recommendation |
|---|---|---|
| Q1 | Historical allocations that don't sum to income or to the parent (D1). Must the app reproduce them, or always allocate exactly 100%? | Always 100% (FI-01). History matches through import adjustments. |
| Q2 | A negative allocation (Tithe when income is low; Gifts to others when Tithe exceeds its share): keep it negative, or floor it at 0? If floored, where does the difference go? | — |
| Q3 | The manual adjustments that don't net to zero (2023-04, 2025-01, 2026-01, 2026-09, 2026-12): what were they (reconciliation fixes, money from outside, corrections)? | Model them as adjustments with a reason (US-4.14). |
| Q4 | Confirm that each transaction's budget line can differ from its category's default (D6). | Yes. |
| Q5 | May a consolidated balance go negative, as in the spreadsheet (D4)? | Allow it, with a warning on the line. |
| Q6 | Confirm the investment model: buying an investment is spending on the Investments line, and the holdings live in investment accounts outside the budget perimeter (D8). | Yes. |
| Q7 | History scope for V1: only 2023–2026 (DKK era), or also 2018–2022 (MDL, RON)? Full detail or yearly summaries? | Full detail 2023–2026; summaries for 2018–2022 for the multi-year chart. |
| Q8 | Income month: can an income received at the end of one month belong to the next month's budget? Who chooses? | A "budget month" field on income, defaulting to the date's month. |
| Q9 | Editing a closed month: reopen and recalculate the following months, or post an adjustment in the current month? | Reopen and recalculate, with a warning and a log. |
| Q10 | Current month: use the latest available rate provisionally until the month closes? | Yes. |
| Q11 | Should currency revaluation of MDL and USD balances be shown as separate gains and losses? | Yes, in reconciliation. |
| Q12 | Archiving a line that holds money: require moving the balance first? | Yes. |
| Q13 | Month close: a manual action by you, or automatic at month end with the option to reopen? | Manual, with a reminder. |
| Q14 | Can money exist on accounts without belonging to a budget line ("unallocated capital")? | No in V1, except investment accounts. |
| Q15 | Keep the Tithe manual amount as a monthly override of the formula (D11)? | Yes. |
| Q16 | Golden fixtures need real figures. Make the repository private, or keep the fixtures outside it? | Make it private. |
| Q17 | PR #11 (Romanian mockups, older model): close it as a design reference, or rework it? | Close it as a reference and rebuild the screens in M1/M2. |
| Q18 | Currencies used besides DKK, MDL, USD and RON: EUR (2023)? Others? | — |
| Q19 | Is ±1 øre per line per month acceptable against the spreadsheet's unrounded figures? | Yes. |

## 10. Risks

| Risk | Class | Mitigation |
|---|---|---|
| Real financial figures in a public repository (golden fixtures, review evidence) | Critical | Q16; fixtures outside the repo until it is private. |
| Double counting income or spending between the spreadsheet and Wallet | Critical | Authority table and duplicate matching (section 8); FI-06. |
| Treating the category mapping as the budget assignment | Critical | US-3.8; migration reclassification. |
| Recalculation cascades when history is edited | Critical | Derived balances: balances are computed from movements, never stored as editable numbers. Month close with snapshots; FI-12. |
| A provider without MDL history | Important | Verify before M3; a second source or manual rates marked as manual. |
| Over-engineering the rule engine | Important | Only the five rule types in US-4.10; no expression language. |
| Mockups diverging from the model | Improvement | Q17. |

## 11. Documentation changes (proposed)

| Document | Action | Responsibility |
|---|---|---|
| `product-vision.md` | New, short | Purpose, the five concepts, V1 = replace the spreadsheet and Wallet without losing capabilities. |
| `user-stories.md` | Update after Q&A | Add the accepted new stories and priority changes. IDs stay stable. |
| `budget-system.md` | Keep | Methodology and the owner's configuration as the first configuration of the rule set. |
| `business-rules.md` | New | Sections 4–6 once confirmed: ledger definitions, allocation order, edge cases, month close, FX. |
| `financial-invariants.md` | New | FI-01 … FI-12 with rules and test scenarios. Drafted after the Q&A, because several invariants depend on Q1, Q2, Q5 and Q9. |
| `domain-model.md` | New | Entities: user, account, transaction (with budget line and category), category, budget line, rule version, month, allocation, correction or adjustment, FX rate, import batch. |
| `architecture.md` | New, short | What is now spread across `AGENTS.md` and `decisions.md`: the stack, derived balances, where the engine runs. |
| `roadmap.md` | New | Milestones, dependencies, slices. Replaces the plan table in `STATUS.md`. |
| `decisions.md` | Append | The answers to section 9. |

## 12. Roadmap and dependencies (proposed)

| Milestone | Contents (stories) | Depends on |
|---|---|---|
| **M1 Financial foundation** | US-1.1–1.3, US-2.1–2.5, US-3.1–3.3, US-3.6, US-3.8, US-4.13 (account opening balances), FX rate storage with manual entry | — |
| **M2 Budget engine** | US-4.1–4.8, US-4.10–4.12, US-4.13 (budget opening balances), US-4.14, US-3.4; golden fixtures from 2 months | M1 |
| **M3 Integrity and migration** | US-5.1–5.3, US-5.5, FX provider, month close, US-7.1, US-7.2, US-7.5, US-7.6 | M2 |
| **M4 Financial intelligence** | US-6.1–6.6, US-5.4 valuation, US-4.9 limits | M2 (M3 for history) |
| **M5 Automation** | US-7.3, US-7.4, US-7.7, US-1.4, US-1.5 | M3 |

**Key dependencies:**
- Transactions with a budget line (US-3.8) come before the engine.
- Rule versions (US-4.12) come before any import.
- Month close (US-4.11) comes before the FX provider is useful for closed months.
- Reconciliation (US-5.1) needs conversion (US-5.3) and investments as accounts (US-5.4).
- Imports (US-7.x) need dedup and undo (US-7.5, US-7.6).

GitHub issues are not changed until the owner approves this roadmap.
