import { NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { formatMoney } from "@/lib/format";
import type { BudgetView } from "@/lib/mock-store";

/** Budget lines grouped by budget. With `amounts`, each shows its consolidated budget. */
export function LineOptions({ budgets, amounts }: { budgets: BudgetView[]; amounts?: boolean }) {
  return budgets.map((b) => {
    const options = b.views.map((l) => (
      <NativeSelectOption key={l.id} value={l.id}>
        {amounts ? `${l.name}: ${formatMoney(l.balance.consolidated)}` : l.name}
      </NativeSelectOption>
    ));
    return b.views.length > 1 ? (
      <NativeSelectOptGroup key={b.id} label={b.name}>{options}</NativeSelectOptGroup>
    ) : (
      options
    );
  });
}
