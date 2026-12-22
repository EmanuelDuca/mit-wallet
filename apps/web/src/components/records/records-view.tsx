"use client";

import { MonthPill, PageHeader } from "@/components/layout/page-header";
import { formatMonth } from "@/lib/format";
import { t } from "@/lib/i18n";
import { MOCK_TODAY } from "@/lib/mock-data";
import { useMockStore } from "@/lib/mock-store";
import { RecordRow } from "./record-row";

export function RecordsView() {
  const { records } = useMockStore();
  return (
    <>
      <PageHeader title={t.nav.records} action={<MonthPill>{formatMonth(MOCK_TODAY)}</MonthPill>} />
      <ul className="rounded-3xl bg-card px-4 py-2">
        {records.map((r) => <RecordRow key={r.id} record={r} />)}
      </ul>
    </>
  );
}
