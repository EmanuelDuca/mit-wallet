import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";

/** 48 px high with 16 px text, so phones don't zoom in on focus. */
export const controlClass = "h-12 rounded-xl px-3 text-base md:text-base";

export function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <Label htmlFor={id} className="text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function SelectField({ id, label, value, onChange, children }: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <Field id={id} label={label}>
      <NativeSelect
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full [&_select]:h-12 [&_select]:rounded-xl [&_select]:pl-3 [&_select]:text-base"
      >
        {children}
      </NativeSelect>
    </Field>
  );
}

export function AmountField({ label, value, error, onChange }: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <Label htmlFor="amount" className="text-muted-foreground">{label}</Label>
      <div className="flex items-baseline gap-2">
        <Input
          id="amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          autoFocus
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "amount-error" : undefined}
          className="h-16 rounded-none border-0 bg-transparent px-0 text-5xl font-bold tracking-tighter shadow-none focus-visible:ring-0 aria-invalid:ring-0 md:text-5xl dark:bg-transparent"
        />
        <span className="text-2xl font-bold text-muted-foreground">kr.</span>
      </div>
      {error && <p id="amount-error" role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
