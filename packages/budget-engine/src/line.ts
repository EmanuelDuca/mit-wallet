import type { Minor } from "./money.ts";

/** One budget line's movements in a month. All amounts are minor units. */
export type LineMonth = {
  /** Consolidated budget at the end of the previous month. */
  opening: Minor;
  /** The line's share of this month's income (the operational budget). */
  allocated: Minor;
  /** Expenses charged to the line this month, as a positive number. */
  spent: Minor;
  /** Net budget corrections this month: money moved in minus money moved out. */
  corrections: Minor;
};

/**
 * - `ok`: within this month's budget.
 * - `over-month`: spent more than this month's allocation, covered by the consolidated budget.
 * - `over-consolidated`: the line has nothing left at all.
 */
export type LineStatus = "ok" | "over-month" | "over-consolidated";

export type LineBalance = {
  /** Allocated − spent. Negative when the month is overspent. */
  left: Minor;
  /** Opening + left + corrections. Negative when the line is overspent in total. */
  consolidated: Minor;
  status: LineStatus;
};

export function lineBalance({ opening, allocated, spent, corrections }: LineMonth): LineBalance {
  const left = allocated - spent;
  const consolidated = opening + left + corrections;
  return { left, consolidated, status: statusOf(left, consolidated) };
}

/** What the line would look like after one more expense. Never blocks: overspending is allowed. */
export function previewExpense(line: LineMonth, amount: Minor): LineBalance {
  return lineBalance({ ...line, spent: line.spent + amount });
}

/** Adds up lines, for example the sub-budgets of one budget. */
export function sumLines(lines: LineMonth[]): LineMonth {
  return lines.reduce(
    (t, l) => ({
      opening: t.opening + l.opening,
      allocated: t.allocated + l.allocated,
      spent: t.spent + l.spent,
      corrections: t.corrections + l.corrections,
    }),
    { opening: 0, allocated: 0, spent: 0, corrections: 0 },
  );
}

function statusOf(left: Minor, consolidated: Minor): LineStatus {
  if (consolidated < 0) return "over-consolidated";
  if (left < 0) return "over-month";
  return "ok";
}
