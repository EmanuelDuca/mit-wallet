import { ChevronRight, HandCoins } from "lucide-react";
import Link from "next/link";
import { ReconciliationCard } from "@/components/accounts/reconciliation-card";
import { MonthlyBars } from "@/components/analysis/monthly-bars";
import { PeriodPicker } from "@/components/analysis/period-picker";
import { SpendingDonut } from "@/components/analysis/spending-donut";
import { PageHeader } from "@/components/layout/page-header";
import { Amount } from "@/components/money/amount";
import { AddRecordDrawer } from "@/components/records/add-record-drawer";
import { RecordRow } from "@/components/records/record-row";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPeriod } from "@/lib/format";
import {
  FIRST_MONTH,
  MOCK_MONTH,
  monthlyTotals,
  overspentIn,
  recordsBetween,
  spendingTree,
  summarize,
  yearlyTotals,
} from "@/lib/mock-data";
import { parsePeriod, periodHref } from "@/lib/period";

const BOUNDS = { first: FIRST_MONTH, last: MOCK_MONTH };

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3 sm:block">
      <p className="text-xs text-muted-foreground">{label}</p>
      <Amount value={value} className="text-base font-semibold sm:block md:text-lg" />
    </div>
  );
}

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const period = parsePeriod(await searchParams, BOUNDS);
  const records = recordsBetween(period.from, period.to);
  const totals = summarize(records);
  const multiMonth = period.from !== period.to;
  const overspent = period.kind === "month" ? overspentIn(period.from) : [];
  const years = yearlyTotals();

  return (
    <div className="space-y-6">
      <PageHeader title="Acasă" description={formatPeriod(period)} action={<AddRecordDrawer />} />

      <PeriodPicker period={period} bounds={BOUNDS} />

      <Card>
        <CardContent className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          <Stat label="Venit" value={totals.income} />
          <Stat label="Cheltuit" value={totals.spent} />
          <Stat label={multiMonth ? "Economisit" : "Rămas"} value={totals.remaining} />
        </CardContent>
      </Card>

      {multiMonth && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Cheltuieli pe luni</CardTitle>
          </CardHeader>
          <CardContent>
            <MonthlyBars months={monthlyTotals(period.from, period.to)} />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Unde s-au dus banii</CardTitle>
        </CardHeader>
        <CardContent>
          <SpendingDonut key={`${period.from}-${period.to}`} tree={spendingTree(records)} />
        </CardContent>
      </Card>

      {overspent.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bugete depășite în {formatPeriod(period).toLowerCase()}</CardTitle>
            <CardAction>
              <Link href="/budgets" className="text-sm text-muted-foreground">
                Bugete
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {overspent.map((e) => (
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
          <CardTitle className="text-base">Pe ani</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {years.map((y) => {
              const yearPeriod = { kind: "year" as const, from: `${y.key}-01`, to: `${y.key}-12` };
              return (
                <li key={y.key}>
                  <Link href={periodHref(yearPeriod)} scroll={false} className="flex items-center gap-3 py-3 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-medium">{y.key}</span>
                        <span className="text-xs text-muted-foreground">
                          economisit <Amount value={y.income - y.spent} className="text-sm font-semibold text-foreground" />
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                        venit <Amount value={y.income} /> · cheltuit <Amount value={y.spent} />
                      </span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              );
            })}
          </ul>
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
            {records.slice(0, 5).map((r) => (
              <RecordRow key={r.id} r={r} />
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
