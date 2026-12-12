"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Amount } from "@/components/money/amount";
import { BudgetProgress } from "@/components/budgets/budget-progress";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { formatPercent } from "@/lib/format";
import type { EnvelopeFigures } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function Figures({ e }: { e: EnvelopeFigures }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">
          <Amount value={e.spent} /> din <Amount value={e.allocated} />
        </span>
        <span className="text-xs text-muted-foreground">
          rămas <Amount value={e.remaining} className="font-medium text-foreground" />
        </span>
      </div>
      <BudgetProgress allocated={e.allocated} spent={e.spent} />
    </div>
  );
}

function ChildRow({ e }: { e: EnvelopeFigures }) {
  return (
    <li className="space-y-1.5 py-3">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">
          {e.name} <span className="font-normal text-muted-foreground">· {formatPercent(e.bp)}</span>
        </span>
        <span className="text-xs text-muted-foreground">
          sold <Amount value={e.balance} className="font-medium text-foreground" />
        </span>
      </div>
      <Figures e={e} />
    </li>
  );
}

/** One level-1 envelope: month figures, carried balance, and its sub-budgets. */
export function EnvelopeCard({ envelope: e }: { envelope: EnvelopeFigures }) {
  const [open, setOpen] = useState(false);
  const hasChildren = e.children.length > 0;
  const overspentChildren = e.children.filter((c) => c.remaining < 0).length;

  const header = (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="font-semibold">
          {e.name} <span className="text-sm font-normal text-muted-foreground">· {formatPercent(e.bp)} din venit</span>
        </p>
        {overspentChildren > 0 && (
          <p className="mt-0.5 text-xs text-destructive">
            {overspentChildren === 1 ? "1 sub-buget depășit" : `${overspentChildren} sub-bugete depășite`}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2 text-right">
        <div>
          <p className="text-xs text-muted-foreground">Sold</p>
          <Amount value={e.balance} className="font-semibold" />
        </div>
        {hasChildren && (
          <ChevronDown className={cn("size-4 text-muted-foreground transition-transform", open && "rotate-180")} />
        )}
      </div>
    </div>
  );

  if (!hasChildren) {
    return (
      <Card className="gap-3 p-4">
        {header}
        <Figures e={e} />
      </Card>
    );
  }

  return (
    <Card className="gap-0 p-0">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className="block w-full space-y-3 p-4 text-left" aria-label={`${e.name}: sub-bugete`}>
          {header}
          <Figures e={e} />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="divide-y border-t px-4">
            {e.children.map((c) => (
              <ChildRow key={c.id} e={c} />
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
