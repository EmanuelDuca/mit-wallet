import { allocateIncome, type AllocationTemplate, type Minor } from "@mit-wallet/budget-engine";
import { budgetColor } from "@/components/budgets/budget-icon";
import { formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { BUDGETS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/** How a new income is distributed over the budgets by the percentage template. */
export function IncomeSplit({ amount, template }: { amount: Minor; template: AllocationTemplate }) {
  const split = allocateIncome(amount, template);
  return (
    <section className="rounded-2xl bg-background p-4">
      <h3 className="pb-1 text-sm text-muted-foreground">{t.add.split}</h3>
      <ul>
        {BUDGETS.map((b) => (
          <li key={b.id} className="flex items-center gap-2.5 py-1">
            <span aria-hidden className={cn("size-3 rounded-full", budgetColor(b.id))} />
            <span className="flex-1">{b.name}</span>
            <span className="w-12 text-right text-muted-foreground">{(template[b.id] ?? 0) / 100}%</span>
            <span className="w-28 text-right font-semibold">{formatMoney(split[b.id] ?? 0)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
