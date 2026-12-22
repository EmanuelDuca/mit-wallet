import { previewExpense, type LineBalance, type LineMonth, type Minor } from "@mit-wallet/budget-engine";
import { StatusIcon } from "@/components/budgets/status-icon";
import { formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** What the line has left this month and in its consolidated budget, after the typed expense. */
export function LineEffect({ month, amount }: { month: LineMonth; amount: Minor }) {
  const after = previewExpense(month, amount);
  return (
    <div aria-live="polite" className="rounded-2xl bg-background p-4">
      <div className="grid grid-cols-2 gap-4">
        <Figure label={t.budgets.leftThisMonth} value={after.left} negative="text-info" />
        <Figure label={t.budgets.consolidated} value={after.consolidated} negative="text-destructive" />
      </div>
      {(amount > 0 || after.status !== "ok") && (
        <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
          <StatusIcon status={after.status} className="mt-0.5" />
          {message(after)}
        </p>
      )}
    </div>
  );
}

function message(after: LineBalance) {
  if (after.status === "over-consolidated") return t.add.overConsolidated(formatMoney(-after.consolidated));
  if (after.status === "over-month") return t.add.overMonth(formatMoney(-after.left));
  return t.add.after;
}

function Figure({ label, value, negative }: { label: string; value: Minor; negative: string }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={cn("text-xl font-bold tracking-tight", value < 0 && negative)}>{formatMoney(value)}</p>
    </div>
  );
}
