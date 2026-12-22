"use client";

import { ArrowDown, ArrowLeftRight, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BudgetIcon } from "@/components/budgets/budget-icon";
import { StatusIcon } from "@/components/budgets/status-icon";
import { MonthPill, PageHeader } from "@/components/layout/page-header";
import { RecordRow } from "@/components/records/record-row";
import { Button } from "@/components/ui/button";
import { formatMoney, formatMonth } from "@/lib/format";
import { t } from "@/lib/i18n";
import { MOCK_TODAY } from "@/lib/mock-data";
import { useMockStore } from "@/lib/mock-store";
import { cn } from "@/lib/utils";

const heroButton = "h-11 rounded-full bg-primary-deep px-4 text-[15px] font-semibold hover:bg-primary-deep/80";

export function HomeView() {
  const { lines, month, balance, inAccounts, investments, records, openSheet } = useMockStore();
  const flagged = lines
    .filter((l) => l.balance.status !== "ok")
    .sort((a, b) => a.balance.consolidated - b.balance.consolidated);
  const difference = balance.consolidated - inAccounts;

  return (
    <>
      <PageHeader title={t.nav.home} action={<MonthPill>{formatMonth(MOCK_TODAY)}</MonthPill>} />
      <div className="space-y-3">
        <section className="relative overflow-hidden rounded-[28px] bg-primary p-5 text-primary-foreground">
          <div aria-hidden className="absolute -top-36 -right-28 size-75 rounded-full bg-primary-deep/50" />
          <div className="relative">
            <h2 className="font-medium">{t.home.leftThisMonth}</h2>
            <p className="mt-10 text-[42px] leading-tight font-bold tracking-tighter">{formatMoney(balance.left)}</p>
            <p>{t.home.spentOf(formatMoney(month.spent), formatMoney(month.allocated))}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button className={heroButton} onClick={() => openSheet({ kind: "income" })}>
                <ArrowDown /> {t.home.income}
              </Button>
              <Button className={heroButton} onClick={() => openSheet({ kind: "move" })}>
                <ArrowLeftRight /> {t.budgets.moveMoney}
              </Button>
            </div>
          </div>
        </section>

        {flagged.length > 0 && (
          <Widget title={t.home.needsALook} href="/budgets">
            <ul>
              {flagged.map((l) => (
                <li key={l.id} className="flex items-center gap-3 py-2">
                  <BudgetIcon budgetId={l.budgetId} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{l.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {l.balance.status === "over-consolidated"
                        ? t.budgets.inConsolidated(formatMoney(l.balance.consolidated))
                        : t.budgets.overMonthBy(formatMoney(-l.balance.left))}
                    </p>
                  </div>
                  <StatusIcon status={l.balance.status} className="size-5" />
                </li>
              ))}
            </ul>
          </Widget>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Widget title={t.home.consolidated} href="/budgets">
            <p className="text-[21px] font-bold tracking-tight">{formatMoney(balance.consolidated)}</p>
            <p className={cn("flex items-center gap-1 text-sm text-muted-foreground", difference !== 0 && "text-destructive")}>
              {difference === 0 ? (
                <><Check aria-hidden className="size-4 shrink-0 text-success" /> {t.home.matchesAccounts}</>
              ) : (
                t.home.difference(formatMoney(difference))
              )}
            </p>
          </Widget>
          <Widget title={t.home.investments} href="/accounts">
            <p className="text-[21px] font-bold tracking-tight">{formatMoney(investments)}</p>
            <p className="text-sm text-muted-foreground">{t.home.outsideBudgets}</p>
          </Widget>
        </div>

        <Widget title={t.nav.records} href="/records">
          <ul>{records.slice(0, 3).map((r) => <RecordRow key={r.id} record={r} />)}</ul>
        </Widget>
      </div>
    </>
  );
}

function Widget({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-3xl bg-card p-4">
      <h2>
        <Link href={href} className="-m-2 mb-0 flex items-center justify-between p-2 font-medium text-muted-foreground">
          {title} <ChevronRight aria-hidden className="size-4.5" />
        </Link>
      </h2>
      {children}
    </section>
  );
}
