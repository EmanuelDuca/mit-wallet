import { toMajor } from "@mit-wallet/budget-engine";
import { AllocationForm } from "@/components/income/allocation-form";
import { PageHeader } from "@/components/layout/page-header";
import { formatMonth } from "@/lib/format";
import { INCOME, MOCK_MONTH } from "@/lib/mock-data";

export default function IncomePage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <PageHeader
        title="Venit nou"
        description={`${formatMonth(MOCK_MONTH)} · procentele pornesc din șablon și se pot schimba doar pentru luna asta`}
      />
      <AllocationForm defaultIncome={toMajor(INCOME).toFixed(2).replace(".", ",")} />
    </div>
  );
}
