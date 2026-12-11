import { HandCoins } from "lucide-react";
import Link from "next/link";
import { EnvelopeCard } from "@/components/budgets/envelope-card";
import { PageHeader } from "@/components/layout/page-header";
import { Amount } from "@/components/money/amount";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatMonth } from "@/lib/format";
import { FIGURES, MOCK_MONTH, MONTH_SUMMARY, TOTAL_IN_BUDGETS } from "@/lib/mock-data";

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Bugete"
        description={formatMonth(MOCK_MONTH)}
        action={
          <Button asChild size="sm" variant="outline">
            <Link href="/income">
              <HandCoins /> Venit nou
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Alocat luna asta</p>
            <Amount value={MONTH_SUMMARY.income} className="text-base font-semibold" />
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Total în bugete</p>
            <Amount value={TOTAL_IN_BUDGETS} className="text-base font-semibold" />
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        <span className="font-medium text-foreground">Sold</span> = ce a rămas în buget din lunile trecute plus luna asta.
        Apasă pe un buget pentru sub-bugete.
      </p>

      <div className="space-y-3">
        {FIGURES.map((e) => (
          <EnvelopeCard key={e.id} envelope={e} />
        ))}
      </div>
    </div>
  );
}
