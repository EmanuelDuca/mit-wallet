"use client";

import Link from "next/link";
import { useState } from "react";
import { Amount } from "@/components/money/amount";
import { formatMonth, formatMonthAbbr } from "@/lib/format";
import type { PeriodTotals } from "@/lib/mock-data";
import { periodHref } from "@/lib/period";
import { cn } from "@/lib/utils";

/**
 * Spending per month as columns, one hue. Hover or tap shows the month's figures;
 * the link under each column opens that month.
 */
export function MonthlyBars({ months }: { months: PeriodTotals[] }) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const max = Math.max(1, ...months.map((m) => m.spent));
  const total = months.reduce((s, m) => s + m.spent, 0);
  const average = Math.round(total / Math.max(1, months.length));
  const active = months.find((m) => m.key === activeKey);
  const labelEvery = months.length > 12 ? 3 : 1;

  return (
    <div className="space-y-3">
      <div className="flex min-h-10 items-end justify-between gap-3 text-sm">
        {active ? (
          <>
            <div>
              <p className="text-xs text-muted-foreground">{formatMonth(active.key)}</p>
              <Amount value={active.spent} className="font-semibold" />
            </div>
            <p className="text-right text-xs text-muted-foreground">
              din venit <Amount value={active.income} className="text-foreground" />
            </p>
          </>
        ) : (
          <>
            <div>
              <p className="text-xs text-muted-foreground">Media pe lună</p>
              <Amount value={average} className="font-semibold" />
            </div>
            <p className="text-right text-xs text-muted-foreground">Apasă pe o lună</p>
          </>
        )}
      </div>

      <div className="flex h-40 items-end gap-1 border-b" onPointerLeave={() => setActiveKey(null)}>
        {months.map((m) => (
          <button
            key={m.key}
            type="button"
            aria-label={`${formatMonth(m.key)}: cheltuit`}
            onPointerEnter={() => setActiveKey(m.key)}
            onClick={() => setActiveKey(m.key)}
            className="flex h-full min-w-0 flex-1 items-end justify-center"
          >
            <span
              className={cn(
                "w-full max-w-6 rounded-t-[4px] bg-chart-1 transition-opacity",
                activeKey && activeKey !== m.key && "opacity-40",
              )}
              style={{ height: `${Math.max(1, (m.spent / max) * 100)}%` }}
            />
          </button>
        ))}
      </div>

      <div className="flex gap-1">
        {months.map((m, i) => (
          <Link
            key={m.key}
            href={periodHref({ kind: "month", from: m.key, to: m.key })}
            scroll={false}
            className="min-w-0 flex-1 whitespace-nowrap text-center text-[10px] text-muted-foreground hover:text-foreground"
          >
            {i % labelEvery === 0
              ? `${formatMonthAbbr(m.key).replace(".", "")}${labelEvery > 1 ? ` ${m.key.slice(2, 4)}` : ""}`
              : ""}
          </Link>
        ))}
      </div>
    </div>
  );
}
