import { RefreshCw } from "lucide-react";
import { ReconciliationCard } from "@/components/accounts/reconciliation-card";
import { PageHeader } from "@/components/layout/page-header";
import { Amount } from "@/components/money/amount";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ACCOUNT_KIND_LABEL, ACCOUNTS, accountInMain, TOTAL_IN_ACCOUNTS, type Account } from "@/lib/mock-data";

const GROUPS: { title: string; filter: (a: Account) => boolean }[] = [
  { title: "Danemarca · DKK", filter: (a) => a.currency === "DKK" && a.kind !== "receivable" },
  { title: "Moldova · MDL", filter: (a) => a.currency === "MDL" },
  { title: "Investiții · USD", filter: (a) => a.currency === "USD" },
  { title: "Datorii de primit", filter: (a) => a.kind === "receivable" },
];

function AccountRow({ a }: { a: Account }) {
  const foreign = a.currency !== "DKK";
  return (
    <li className="flex items-center gap-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 text-sm font-medium">
          {a.name}
          {a.synced && (
            <Badge variant="secondary" className="gap-1">
              <RefreshCw className="size-3" /> sincronizat
            </Badge>
          )}
        </p>
        <p className="text-xs text-muted-foreground">
          {ACCOUNT_KIND_LABEL[a.kind]}
          {foreign && ` · curs ${a.rateToMain.toLocaleString("ro-RO")} DKK/${a.currency}`}
        </p>
      </div>
      <div className="text-right">
        <Amount value={a.balance} currency={a.currency} className="text-sm font-medium" />
        {foreign && <Amount value={accountInMain(a)} className="block text-xs text-muted-foreground" />}
      </div>
    </li>
  );
}

export default function AccountsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Conturi" description="Unde stau fizic banii" />

      <Card>
        <CardContent>
          <p className="text-xs text-muted-foreground">Total în DKK</p>
          <Amount value={TOTAL_IN_ACCOUNTS} className="text-2xl font-semibold" />
        </CardContent>
      </Card>

      {GROUPS.map((g) => {
        const accounts = ACCOUNTS.filter(g.filter);
        if (accounts.length === 0) return null;
        return (
          <section key={g.title} className="space-y-2">
            <h2 className="px-1 text-xs text-muted-foreground">{g.title}</h2>
            <Card className="py-0">
              <CardContent>
                <ul className="divide-y">
                  {accounts.map((a) => (
                    <AccountRow key={a.id} a={a} />
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>
        );
      })}

      <ReconciliationCard />
    </div>
  );
}
