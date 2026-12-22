"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  allocateIncome, lineBalance, sumLines,
  type LineBalance, type LineMonth, type Minor,
} from "@mit-wallet/budget-engine";
import {
  ACCOUNTS, BUDGETS, LINES, MOCK_INCOME, RECORDS, SUB_TEMPLATES, TEMPLATE,
  type AccountDef, type BudgetDef, type MoneyRecord,
} from "./mock-data";

export type LineView = { id: string; name: string; budgetId: string; month: LineMonth; balance: LineBalance };
export type BudgetView = BudgetDef & { views: LineView[]; month: LineMonth; balance: LineBalance };
export type Sheet = { kind: "expense" | "income" } | { kind: "move"; to?: string };
type Move = { from: string; to: string; amount: Minor; reason: string };

/** This month's income split over the lines: first by budget, then by sub-budget. */
export function allocateToLines(income: Minor): Record<string, Minor> {
  const byBudget = allocateIncome(income, TEMPLATE);
  return Object.assign(
    {},
    ...BUDGETS.map((b) => {
      const share = byBudget[b.id] ?? 0;
      const sub = SUB_TEMPLATES[b.id];
      return sub ? allocateIncome(share, sub) : { [b.id]: share };
    }),
  );
}

function useStore() {
  const [records, setRecords] = useState<MoneyRecord[]>(RECORDS);
  const [moves, setMoves] = useState<Move[]>([]);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const view = useMemo(() => {
    const total = (match: (r: MoneyRecord) => boolean) =>
      records.filter(match).reduce((s, r) => s + r.amount, 0);
    const moved = (key: "from" | "to", id: string) =>
      moves.filter((m) => m[key] === id).reduce((s, m) => s + m.amount, 0);

    const allocated = allocateToLines(MOCK_INCOME + total((r) => r.type === "income"));
    const lines = LINES.map((l): LineView => {
      const month: LineMonth = {
        opening: l.opening,
        allocated: allocated[l.id] ?? 0,
        spent: l.spent + total((r) => r.lineId === l.id),
        corrections: moved("to", l.id) - moved("from", l.id),
      };
      return { id: l.id, name: l.name, budgetId: l.budget.id, month, balance: lineBalance(month) };
    });
    const budgets = BUDGETS.map((b): BudgetView => {
      const views = lines.filter((l) => l.budgetId === b.id);
      const month = sumLines(views.map((v) => v.month));
      return { ...b, views, month, balance: lineBalance(month) };
    });
    const accounts: AccountDef[] = ACCOUNTS.map((a) => ({
      ...a,
      balance:
        a.balance +
        total((r) => r.accountId === a.id && r.type === "income") -
        total((r) => r.accountId === a.id && r.type === "expense"),
    }));
    const month = sumLines(lines.map((l) => l.month));
    const inAccounts = accounts.filter((a) => a.kind !== "investment").reduce((s, a) => s + a.balance, 0);
    const investments = accounts.filter((a) => a.kind === "investment").reduce((s, a) => s + a.balance, 0);
    return { lines, budgets, accounts, month, balance: lineBalance(month), inAccounts, investments };
  }, [records, moves]);

  return {
    ...view,
    records: [...records].sort((a, b) => b.date.localeCompare(a.date)),
    /** Kept while the sheet animates out, so its content doesn't vanish first. */
    sheet,
    sheetOpen,
    openSheet: (next: Sheet) => {
      setSheet(next);
      setSheetOpen(true);
    },
    closeSheet: () => setSheetOpen(false),
    /** Newest first, so records of the same day keep that order after sorting. */
    addRecord: (r: Omit<MoneyRecord, "id">) =>
      setRecords((all) => [{ ...r, id: `n${all.length}` }, ...all]),
    addMove: (m: Move) => setMoves((all) => [...all, m]),
  };
}

const Context = createContext<ReturnType<typeof useStore> | null>(null);

export function MockStoreProvider({ children }: { children: ReactNode }) {
  return <Context value={useStore()}>{children}</Context>;
}

export function useMockStore() {
  const store = useContext(Context);
  if (!store) throw new Error("useMockStore needs MockStoreProvider");
  return store;
}
