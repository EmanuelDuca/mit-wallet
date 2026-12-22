"use client";

import { LogOut } from "lucide-react";
import { signOut } from "@/app/login/actions";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useMockStore } from "@/lib/mock-store";

export function AccountsView() {
  const { accounts, inAccounts } = useMockStore();
  return (
    <>
      <PageHeader
        title={t.nav.accounts}
        action={
          <form action={signOut} className="md:hidden">
            <Button variant="secondary" size="icon" className="size-11 rounded-full" aria-label={t.login.signOut}>
              <LogOut />
            </Button>
          </form>
        }
      />
      <div className="px-1 pb-5">
        <p className="text-muted-foreground">{t.accounts.total}</p>
        <p className="text-[28px] leading-tight font-bold tracking-tight">{formatMoney(inAccounts)}</p>
        <p className="text-sm text-muted-foreground">{t.accounts.totalHint}</p>
      </div>
      <ul className="space-y-2">
        {accounts.map((a) => (
          <li key={a.id} className="flex items-center justify-between gap-3 rounded-3xl bg-card px-4 py-3.5">
            <div>
              <p className="font-semibold">{a.name}</p>
              <p className="text-sm text-muted-foreground">{t.accounts.kind[a.kind]}</p>
            </div>
            <p className="font-semibold whitespace-nowrap">{formatMoney(a.balance)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
