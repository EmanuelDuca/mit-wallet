"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { parseAmount } from "@mit-wallet/budget-engine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatAmountInput, formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useMockStore } from "@/lib/mock-store";
import { AmountField, Field, SelectField, controlClass } from "./field";
import { LineOptions } from "./line-options";

/** A budget correction (US-4.8). Suggests the overspent line and the amount that covers it. */
export function MoveMoneyForm({ initialTo }: { initialTo?: string }) {
  const { budgets, lines, addMove, closeSheet } = useMockStore();
  const byBalance = [...lines].sort((a, b) => a.balance.consolidated - b.balance.consolidated);
  const target = lines.find((l) => l.id === initialTo) ?? byBalance[0]!;
  const [to, setTo] = useState(target.id);
  const [from, setFrom] = useState(byBalance.findLast((l) => l.id !== target.id)!.id);
  const [text, setText] = useState(
    target.balance.consolidated < 0 ? formatAmountInput(-target.balance.consolidated) : "",
  );
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();
  const amount = parseAmount(text);
  const name = (id: string) => lines.find((l) => l.id === id)?.name ?? "";

  function submit(e: FormEvent) {
    e.preventDefault();
    if (amount === null) return setError(t.add.invalidAmount);
    if (from === to) return setError(t.move.sameLine);
    addMove({ from, to, amount, reason: reason.trim() });
    toast(t.move.saved(formatMoney(amount), name(from), name(to)));
    closeSheet();
  }

  return (
    <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 pb-4">
        <AmountField label={t.add.amount} value={text} error={error} onChange={(v) => { setText(v); setError(undefined); }} />
        <SelectField id="from" label={t.move.from} value={from} onChange={(v) => { setFrom(v); setError(undefined); }}>
          <LineOptions budgets={budgets} amounts />
        </SelectField>
        <SelectField id="to" label={t.move.to} value={to} onChange={(v) => { setTo(v); setError(undefined); }}>
          <LineOptions budgets={budgets} amounts />
        </SelectField>
        <Field id="reason" label={t.move.reason}>
          <Input id="reason" placeholder={t.move.reasonPlaceholder} value={reason} onChange={(e) => setReason(e.target.value)} className={controlClass} />
        </Field>
      </div>
      <div className="px-5 pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <Button type="submit" className="h-13 w-full rounded-full text-base font-bold">{t.move.save}</Button>
      </div>
    </form>
  );
}
