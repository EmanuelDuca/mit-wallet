import { CircleAlert, CircleCheck } from "lucide-react";
import { Amount } from "@/components/money/amount";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RECONCILIATION_DIFF, TOTAL_IN_ACCOUNTS, TOTAL_IN_BUDGETS } from "@/lib/mock-data";

/** Money in budgets vs. money on accounts. They should match; the difference needs investigating. */
export function ReconciliationCard() {
  const balanced = RECONCILIATION_DIFF === 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Bugete vs. conturi</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Bani în bugete</span>
          <Amount value={TOTAL_IN_BUDGETS} className="font-medium" />
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Bani pe conturi</span>
          <Amount value={TOTAL_IN_ACCOUNTS} className="font-medium" />
        </div>
        <div className="flex items-center justify-between border-t pt-3">
          <span className="flex items-center gap-2 font-medium">
            {balanced ? (
              <CircleCheck className="size-4 text-muted-foreground" />
            ) : (
              <CircleAlert className="size-4 text-destructive" />
            )}
            {balanced ? "Se potrivesc" : "Diferență"}
          </span>
          <Amount value={RECONCILIATION_DIFF} signed className="font-semibold" />
        </div>
        {!balanced && (
          <p className="text-xs text-muted-foreground">
            Pe conturi sunt mai mulți bani decât în bugete. Verifică dacă lipsește o înregistrare sau un venit.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
