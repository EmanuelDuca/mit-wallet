"use client";

import { allocateIncome, FULL_BP, toMinor } from "@mit-wallet/budget-engine";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Amount } from "@/components/money/amount";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPercent } from "@/lib/format";
import { ENVELOPES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function parseAmount(text: string) {
  const n = Number(text.replace(/\./g, "").replace(",", ".").replace(/\s/g, ""));
  return Number.isFinite(n) && n >= 0 ? toMinor(n) : 0;
}

/**
 * New income → split. Starts from the default template; percentages can be changed
 * for this month only. Mockup: nothing is saved yet.
 */
export function AllocationForm({ defaultIncome }: { defaultIncome: string }) {
  const [incomeText, setIncomeText] = useState(defaultIncome);
  const [bps, setBps] = useState<Record<string, number>>(() =>
    Object.fromEntries(ENVELOPES.map((e) => [e.id, e.bp])),
  );

  const income = parseAmount(incomeText);
  const totalBp = Object.values(bps).reduce((s, v) => s + v, 0);
  const valid = totalBp === FULL_BP;

  const split = useMemo(() => {
    if (!valid) return null;
    const level1 = allocateIncome(income, bps);
    return Object.fromEntries(
      ENVELOPES.map((e) => {
        const amount = level1[e.id] ?? 0;
        const children = e.children
          ? allocateIncome(amount, Object.fromEntries(e.children.map((c) => [c.id, c.bp])))
          : {};
        return [e.id, { amount, children }];
      }),
    );
  }, [income, bps, valid]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="income">Venitul lunii (DKK)</Label>
        <Input
          id="income"
          inputMode="decimal"
          value={incomeText}
          onChange={(e) => setIncomeText(e.target.value)}
          className="h-12 text-2xl tabular-nums"
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Total procente</span>
        <span className={cn("font-medium tabular-nums", !valid && "text-destructive")}>
          {formatPercent(totalBp)} {valid ? "" : "· trebuie să fie 100%"}
        </span>
      </div>

      <ul className="space-y-3">
        {ENVELOPES.map((e) => (
          <li key={e.id}>
            <Card className="gap-0 p-4">
              <div className="flex items-center gap-3">
                <span className="flex-1 font-medium">{e.name}</span>
                <div className="flex items-center gap-1">
                  <Input
                    aria-label={`Procent ${e.name}`}
                    inputMode="decimal"
                    value={String((bps[e.id] ?? 0) / 100)}
                    onChange={(ev) => {
                      const n = Number(ev.target.value.replace(",", "."));
                      setBps((prev) => ({ ...prev, [e.id]: Number.isFinite(n) ? Math.round(n * 100) : 0 }));
                    }}
                    className="h-8 w-16 text-right tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
                <span className="w-28 text-right font-semibold">
                  {split ? <Amount value={split[e.id]!.amount} /> : "—"}
                </span>
              </div>
              {e.children && split && (
                <ul className="mt-3 space-y-1 border-t pt-3">
                  {e.children.map((c) => (
                    <li key={c.id} className="flex justify-between text-sm text-muted-foreground">
                      <span>
                        {c.name} · {formatPercent(c.bp)}
                      </span>
                      <Amount value={split[e.id]!.children[c.id] ?? 0} />
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </li>
        ))}
      </ul>

      <Button
        className="w-full"
        disabled={!valid || income === 0}
        onClick={() => toast("Machetă: împărțirea nu se salvează încă.")}
      >
        Împarte venitul
      </Button>
    </div>
  );
}
