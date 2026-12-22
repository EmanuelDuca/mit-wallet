"use client";

import { ArrowLeftRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { lineBalance, type LineMonth } from "@mit-wallet/budget-engine";
import { MonthPill, PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { formatMoney, formatMonth } from "@/lib/format";
import { t } from "@/lib/i18n";
import { MOCK_TODAY } from "@/lib/mock-data";
import { useMockStore, type BudgetView } from "@/lib/mock-store";
import { cn } from "@/lib/utils";
import { BudgetIcon, budgetColor } from "./budget-icon";
import { StatusIcon } from "./status-icon";

const columns = "grid w-full grid-cols-[minmax(0,1fr)_5.5rem_6rem] items-center gap-1";

export function BudgetsView() {
  const { budgets, month, balance, openSheet } = useMockStore();
  const [open, setOpen] = useState<string | null>("needs");
  const [openLine, setOpenLine] = useState<string | null>(null);

  return (
    <>
      <PageHeader title={t.nav.budgets} action={<MonthPill>{formatMonth(MOCK_TODAY)}</MonthPill>} />
      <div className="flex justify-between gap-4 px-1 pb-3">
        <Total label={t.budgets.leftThisMonth} value={balance.left} />
        <Total label={t.budgets.consolidated} value={balance.consolidated} className="text-right" />
      </div>
      <div aria-hidden className="flex h-3.5 gap-0.75 px-1">
        {budgets.map((b) => (
          <span key={b.id} className={cn("rounded-sm", budgetColor(b.id))} style={{ flexGrow: b.month.allocated / month.allocated }} />
        ))}
      </div>
      <div className={cn(columns, "px-4 pt-5 pb-2 text-right text-[13px] font-medium text-muted-foreground")}>
        <span className="col-start-2">{t.budgets.thisMonth}</span>
        <span>{t.budgets.consolidated}</span>
      </div>

      <ul className="space-y-2">
        {budgets.map((b) => (
          <li key={b.id} className="rounded-[22px] bg-card px-4 py-1">
            <Row
              name={b.name}
              month={b.month}
              icon={<BudgetIcon budgetId={b.id} className="size-9" />}
              expanded={open === b.id}
              onToggle={() => setOpen(open === b.id ? null : b.id)}
            />
            {open === b.id && <Opened budget={b} openLine={openLine} onLine={setOpenLine} />}
          </li>
        ))}
      </ul>
      <Button className="mt-4 h-13 w-full rounded-full text-base font-bold" onClick={() => openSheet({ kind: "move" })}>
        <ArrowLeftRight className="size-5" /> {t.budgets.moveMoney}
      </Button>
    </>
  );
}

function Opened({ budget, openLine, onLine }: {
  budget: BudgetView;
  openLine: string | null;
  onLine: (id: string | null) => void;
}) {
  const [only] = budget.views;
  if (budget.views.length === 1 && only) return <Detail lineId={only.id} month={only.month} />;
  return (
    <ul className="border-t py-1 pl-3">
      {budget.views.map((l) => (
        <li key={l.id}>
          <Row
            sub
            name={l.name}
            month={l.month}
            expanded={openLine === l.id}
            onToggle={() => onLine(openLine === l.id ? null : l.id)}
          />
          {openLine === l.id && <Detail lineId={l.id} month={l.month} />}
        </li>
      ))}
    </ul>
  );
}

function Row({ name, month, icon, sub, expanded, onToggle }: {
  name: string;
  month: LineMonth;
  icon?: ReactNode;
  sub?: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { left, consolidated, status } = lineBalance(month);
  return (
    <button type="button" aria-expanded={expanded} onClick={onToggle} className={cn(columns, sub ? "min-h-11" : "min-h-14")}>
      <span className={cn("flex min-w-0 items-center gap-2 text-left", sub ? "font-medium" : "font-semibold")}>
        {icon}
        <span className="truncate">{name}</span>
        <StatusIcon status={status} />
      </span>
      <span className={cn("text-right whitespace-nowrap", left < 0 && "text-info")}>{formatMoney(left)}</span>
      <span className={cn("text-right font-bold whitespace-nowrap", consolidated < 0 && "text-destructive")}>
        {formatMoney(consolidated)}
      </span>
    </button>
  );
}

/** Spending against this month's budget, and a shortcut to cover the line. */
function Detail({ lineId, month }: { lineId: string; month: LineMonth }) {
  const { openSheet } = useMockStore();
  const { status } = lineBalance(month);
  const used = month.allocated > 0 ? Math.min(100, (100 * month.spent) / month.allocated) : 100;
  return (
    <div className="space-y-2 pb-4 text-sm text-muted-foreground">
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full",
            status === "over-consolidated" ? "bg-destructive" : month.spent > month.allocated ? "bg-info" : "bg-foreground",
          )}
          style={{ width: `${used}%` }}
        />
      </div>
      <p>{t.budgets.spentOf(formatMoney(month.spent), formatMoney(month.allocated))}</p>
      {month.corrections !== 0 && <p>{t.budgets.corrections(formatMoney(month.corrections))}</p>}
      <Button variant="secondary" className="h-11 rounded-full px-4 font-semibold" onClick={() => openSheet({ kind: "move", to: lineId })}>
        <ArrowLeftRight /> {t.budgets.moveMoney}
      </Button>
    </div>
  );
}

function Total({ label, value, className }: { label: string; value: number; className?: string }) {
  return (
    <div className={className}>
      <p className="text-muted-foreground">{label}</p>
      <p className="text-[27px] leading-tight font-bold tracking-tight">{formatMoney(value)}</p>
    </div>
  );
}
