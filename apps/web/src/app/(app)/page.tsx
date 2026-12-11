import { ChevronRight, HandCoins } from "lucide-react";
import Link from "next/link";
import { ReconciliationCard } from "@/components/accounts/reconciliation-card";
import { SpendingDonut } from "@/components/analysis/spending-donut";
import { PageHeader } from "@/components/layout/page-header";
import { Amount } from "@/components/money/amount";
import { AddRecordDrawer } from "@/components/records/add-record-drawer";
import { RecordRow } from "@/components/records/record-row";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMonth } from "@/lib/format";
import { MOCK_MONTH, MONTH_SUMMARY, OVERSPENT, RECORDS, SPENDING_TREE } from "@/lib/mock-data";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <Amount value={value} className="block truncate text-base font-semibold md:text-lg" />
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Acasă" description={formatMonth(MOCK_MONTH)} action={<AddRecordDrawer />} />

      <Card>
        <CardContent className="grid grid-cols-3 gap-3">
          <Stat label="Venit" value={MONTH_SUMMARY.income} />
          <Stat label="Cheltuit" value={MONTH_SUMMARY.spent} />
          <Stat label="Rămas" value={MONTH_SUMMARY.remaining} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Unde s-au dus banii</CardTitle>
        </CardHeader>
        <CardContent>
          <SpendingDonut tree={SPENDING_TREE} />
        </CardContent>
      </Card>

      <Button asChild variant="outline" className="w-full justify-between">
        <Link href="/income">
          <span className="flex items-center gap-2">
            <HandCoins /> Venit nou → împarte pe bugete
          </span>
          <ChevronRight />
        </Link>
      </Button>

      <ReconciliationCard />

      {OVERSPENT.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bugete depășite luna asta</CardTitle>
            <CardAction>
              <Link href="/budgets" className="text-sm text-muted-foreground">
                Toate
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {OVERSPENT.map((e) => (
                <li key={e.id} className="flex justify-between">
                  <span>{e.name}</span>
                  <Amount value={e.remaining} className="font-medium" />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ultimele înregistrări</CardTitle>
          <CardAction>
            <Link href="/records" className="text-sm text-muted-foreground">
              Toate
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ul className="-my-3 divide-y">
            {RECORDS.slice(0, 5).map((r) => (
              <RecordRow key={r.id} r={r} />
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
