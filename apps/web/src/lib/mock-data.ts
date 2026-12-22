/**
 * Invented data for the clickable prototype. Nothing here is real money, and the repo is
 * public: never paste real records here. Replaced by Supabase data slice by slice.
 */
import { toMinor, type AllocationTemplate, type Minor } from "@mit-wallet/budget-engine";

export const MOCK_TODAY = "2026-12-22";
export const MOCK_MONTH = { first: "2026-12-01", last: "2026-12-31" };
export const MOCK_INCOME = toMinor(24_000);

export type BudgetIcon =
  | "needs" | "education" | "fun" | "emergency" | "giving" | "investments";

export type BudgetDef = {
  id: string;
  name: string;
  icon: BudgetIcon;
  /** Sub-budgets, or the budget itself when it has none. */
  lines: LineDef[];
};
export type LineDef = { id: string; name: string; opening: Minor; spent: Minor };

const line = (id: string, name: string, opening: number, spent: number): LineDef => ({
  id,
  name,
  opening: toMinor(opening),
  spent: toMinor(spent),
});

export const BUDGETS: BudgetDef[] = [
  {
    id: "needs",
    name: "Needs",
    icon: "needs",
    lines: [
      line("rent", "Rent", 0, 6480),
      line("transport", "Transport", 450, 262),
      line("groceries", "Groceries", 1390, 2754),
      line("clothes", "Clothes", 2240, 420),
      line("health", "Health", 1110, 230),
    ],
  },
  { id: "education", name: "Education", icon: "education", lines: [line("education", "Education", 4150, 0)] },
  { id: "fun", name: "Fun", icon: "fun", lines: [line("fun", "Fun", 150, 1100)] },
  { id: "emergency", name: "Emergency", icon: "emergency", lines: [line("emergency", "Emergency", 10_500, 600)] },
  { id: "giving", name: "Giving", icon: "giving", lines: [line("giving", "Giving", 530, 1500)] },
  { id: "investments", name: "Investments", icon: "investments", lines: [line("investments", "Investments", 4200, 5000)] },
];

export const LINES = BUDGETS.flatMap((b) => b.lines.map((l) => ({ ...l, budget: b })));

/** Basis points of income per budget. */
export const TEMPLATE: AllocationTemplate = {
  needs: 4500, education: 300, fun: 400, emergency: 1000, giving: 800, investments: 3000,
};
/** Basis points of the parent budget per sub-budget. */
export const SUB_TEMPLATES: Record<string, AllocationTemplate> = {
  needs: { rent: 6000, transport: 500, groceries: 2500, clothes: 500, health: 500 },
};

/** Each category suggests a line; the user can choose another one. */
export const CATEGORIES = [
  { id: "groceries", name: "Groceries", line: "groceries" },
  { id: "canteen", name: "Canteen", line: "groceries" },
  { id: "transport", name: "Public transport", line: "transport" },
  { id: "clothes", name: "Clothes", line: "clothes" },
  { id: "barber", name: "Barber", line: "health" },
  { id: "entertainment", name: "Entertainment", line: "fun" },
  { id: "travel", name: "Travel", line: "fun" },
  { id: "courses", name: "Courses", line: "education" },
  { id: "gifts", name: "Gifts", line: "giving" },
  { id: "other", name: "Other", line: "emergency" },
];
export const INCOME_SOURCES = ["Salary", "Scholarship", "Parents", "Other"];

export type AccountDef = {
  id: string;
  name: string;
  kind: "bank" | "cash" | "converted" | "investment";
  /** Balance in DKK before the records below. */
  balance: Minor;
};
export const ACCOUNTS: AccountDef[] = [
  { id: "lunar", name: "Lunar", kind: "bank", balance: toMinor(21_490) },
  { id: "revolut", name: "Revolut", kind: "bank", balance: toMinor(7034) },
  { id: "cash", name: "Cash", kind: "cash", balance: toMinor(350) },
  { id: "mdl", name: "MDL accounts", kind: "converted", balance: toMinor(1500) },
  { id: "investments", name: "Investments", kind: "investment", balance: toMinor(48_200) },
];

export type MoneyRecord = {
  id: string;
  type: "expense" | "income";
  /** Always positive; the type gives the sign. */
  amount: Minor;
  title: string;
  date: string;
  accountId: string;
  /** Expenses only. */
  lineId?: string;
};
export const RECORDS: MoneyRecord[] = [
  { id: "r1", type: "expense", amount: toMinor(186), title: "Lidl", date: "2026-12-22", accountId: "revolut", lineId: "groceries" },
  { id: "r2", type: "expense", amount: toMinor(140), title: "Cinema", date: "2026-12-21", accountId: "lunar", lineId: "fun" },
  { id: "r3", type: "expense", amount: toMinor(48), title: "Rejsekort", date: "2026-12-20", accountId: "revolut", lineId: "transport" },
];
