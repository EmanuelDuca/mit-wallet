import { Info, TriangleAlert } from "lucide-react";
import type { LineStatus } from "@mit-wallet/budget-engine";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Info: over this month. Warning: over the consolidated budget. Nothing when within budget. */
export function StatusIcon({ status, className }: { status: LineStatus; className?: string }) {
  if (status === "ok") return null;
  const over = status === "over-consolidated";
  const Icon = over ? TriangleAlert : Info;
  return (
    <Icon
      role="img"
      aria-hidden={false}
      aria-label={over ? t.budgets.overConsolidated : t.budgets.overMonth}
      className={cn("size-4 shrink-0", over ? "text-destructive" : "text-info", className)}
    />
  );
}
