"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { parseAmount } from "@mit-wallet/budget-engine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelectOption } from "@/components/ui/native-select";
import { formatMoney } from "@/lib/format";
import { t } from "@/lib/i18n";
import { CATEGORIES, INCOME_SOURCES, MOCK_MONTH, MOCK_TODAY, TEMPLATE } from "@/lib/mock-data";
import { useMockStore } from "@/lib/mock-store";
import { cn } from "@/lib/utils";
import { AmountField, Field, SelectField, controlClass } from "./field";
import { IncomeSplit } from "./income-split";
import { LineEffect } from "./line-effect";
import { LineOptions } from "./line-options";

const TYPES = ["expense", "income"] as const;

export function AddRecordForm({ initialType }: { initialType: "expense" | "income" }) {
  const { budgets, lines, accounts, addRecord, closeSheet } = useMockStore();
  const [type, setType] = useState(initialType);
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();
  const [category, setCategory] = useState(CATEGORIES[0]!.id);
  const [lineId, setLineId] = useState(CATEGORIES[0]!.line);
  const [source, setSource] = useState(INCOME_SOURCES[0]!);
  const [accountId, setAccountId] = useState("lunar");
  const [date, setDate] = useState(MOCK_TODAY);
  const [note, setNote] = useState("");

  const amount = parseAmount(text);
  const line = lines.find((l) => l.id === lineId);

  function chooseCategory(id: string) {
    setCategory(id);
    const suggested = CATEGORIES.find((c) => c.id === id);
    if (suggested) setLineId(suggested.line);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (amount === null || !line) {
      setError(t.add.invalidAmount);
      document.getElementById("amount")?.focus();
      return;
    }
    const expense = type === "expense";
    const fallback = expense ? CATEGORIES.find((c) => c.id === category)?.name : source;
    addRecord({
      type,
      amount,
      accountId,
      date,
      title: note.trim() || fallback || "",
      lineId: expense ? lineId : undefined,
    });
    toast(expense ? t.add.saved(formatMoney(amount), line.name) : t.add.incomeSaved(formatMoney(amount)));
    closeSheet();
  }

  return (
    <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 pb-4">
        <fieldset className="grid grid-cols-2 gap-1 rounded-full bg-background p-1">
          <legend className="sr-only">{t.add.type}</legend>
          {TYPES.map((value) => (
            <label
              key={value}
              className={cn(
                "grid h-11 cursor-pointer place-items-center rounded-full font-semibold text-muted-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring",
                type === value && "bg-secondary text-foreground",
              )}
            >
              <input type="radio" name="type" className="sr-only" checked={type === value} onChange={() => setType(value)} />
              {t.add[value]}
            </label>
          ))}
        </fieldset>

        <AmountField
          label={t.add.amount}
          value={text}
          error={error}
          onChange={(v) => { setText(v); setError(undefined); }}
        />

        {type === "expense" ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <SelectField id="category" label={t.add.category} value={category} onChange={chooseCategory}>
                {CATEGORIES.map((c) => <NativeSelectOption key={c.id} value={c.id}>{c.name}</NativeSelectOption>)}
              </SelectField>
              <SelectField id="line" label={t.add.line} value={lineId} onChange={setLineId}>
                <LineOptions budgets={budgets} />
              </SelectField>
            </div>
            {line && <LineEffect month={line.month} amount={amount ?? 0} />}
          </>
        ) : (
          <>
            <SelectField id="source" label={t.add.source} value={source} onChange={setSource}>
              {INCOME_SOURCES.map((s) => <NativeSelectOption key={s} value={s}>{s}</NativeSelectOption>)}
            </SelectField>
            {amount !== null && <IncomeSplit amount={amount} template={TEMPLATE} />}
          </>
        )}

        <div className="grid grid-cols-2 gap-3">
          <SelectField id="account" label={t.add.account} value={accountId} onChange={setAccountId}>
            {accounts.filter((a) => a.kind !== "investment").map((a) => (
              <NativeSelectOption key={a.id} value={a.id}>{a.name}</NativeSelectOption>
            ))}
          </SelectField>
          <Field id="date" label={t.add.date}>
            <Input
              id="date"
              type="date"
              required
              min={MOCK_MONTH.first}
              max={MOCK_MONTH.last}
              value={date}
              onChange={(e) => e.target.value && setDate(e.target.value)}
              className={controlClass}
            />
          </Field>
        </div>
        <Field id="note" label={t.add.note}>
          <Input id="note" placeholder={t.add.notePlaceholder} value={note} onChange={(e) => setNote(e.target.value)} className={controlClass} />
        </Field>
      </div>
      <div className="px-5 pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <Button type="submit" className="h-13 w-full rounded-full text-base font-bold">{t.add.save}</Button>
      </div>
    </form>
  );
}
