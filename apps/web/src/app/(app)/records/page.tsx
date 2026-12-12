import { PageHeader } from "@/components/layout/page-header";
import { Amount } from "@/components/money/amount";
import { AddRecordDrawer } from "@/components/records/add-record-drawer";
import { RecordRow } from "@/components/records/record-row";
import { Card, CardContent } from "@/components/ui/card";
import { formatDayHeading, formatMonth } from "@/lib/format";
import { MOCK_MONTH, RECORDS, type MoneyRecord } from "@/lib/mock-data";

function groupByDay(records: MoneyRecord[]) {
  const groups = new Map<string, MoneyRecord[]>();
  for (const r of records) {
    const day = r.date.slice(0, 10);
    groups.set(day, [...(groups.get(day) ?? []), r]);
  }
  return [...groups.entries()];
}

export default function RecordsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Înregistrări" description={formatMonth(MOCK_MONTH)} action={<AddRecordDrawer />} />

      {groupByDay(RECORDS).map(([day, records]) => {
        const net = records.reduce(
          (s, r) => s + (r.type === "expense" ? -r.amount : r.type === "income" ? r.amount : 0),
          0,
        );
        return (
          <section key={day} className="space-y-2">
            <div className="flex justify-between px-1 text-xs text-muted-foreground">
              <h2 className="first-letter:uppercase">{formatDayHeading(`${day}T12:00:00`)}</h2>
              <Amount value={net} signed />
            </div>
            <Card className="py-0">
              <CardContent>
                <ul className="divide-y">
                  {records.map((r) => (
                    <RecordRow key={r.id} r={r} />
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>
        );
      })}
    </div>
  );
}
