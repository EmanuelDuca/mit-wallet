import type { Minor } from "@mit-wallet/budget-engine";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

/** Share of the month's allocation already spent; full and red when overspent. */
export function BudgetProgress({ allocated, spent, className }: { allocated: Minor; spent: Minor; className?: string }) {
  const over = spent > allocated;
  const pct = allocated > 0 ? Math.min(100, (spent / allocated) * 100) : spent > 0 ? 100 : 0;
  return (
    <Progress
      value={pct}
      aria-label={over ? "Buget depășit" : `${Math.round(pct)}% cheltuit`}
      className={cn("h-2", over && "[&>[data-slot=progress-indicator]]:bg-destructive", className)}
    />
  );
}
