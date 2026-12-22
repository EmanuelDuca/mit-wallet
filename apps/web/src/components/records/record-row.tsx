import { ArrowDown } from "lucide-react";
import { BudgetIcon } from "@/components/budgets/budget-icon";
import { formatDay, formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { LINES, type MoneyRecord } from "@/lib/mock-data";

export function RecordRow({ record }: { record: MoneyRecord }) {
  const line = LINES.find((l) => l.id === record.lineId);
  return (
    <li className="flex items-center gap-3 py-2">
      {line ? (
        <BudgetIcon budgetId={line.budget.id} />
      ) : (
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-foreground text-background">
          <ArrowDown className="size-5" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{record.title}</p>
        <p className="truncate text-sm text-muted-foreground">
          {line?.name ?? t.add.income}, {formatDay(record.date)}
        </p>
      </div>
      <p className="font-semibold whitespace-nowrap">
        {formatMoney(record.type === "expense" ? -record.amount : record.amount)}
      </p>
    </li>
  );
}
