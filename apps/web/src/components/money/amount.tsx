import type { Minor } from "@mit-wallet/budget-engine";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

/** A money amount: tabular digits, red when negative. */
export function Amount({
  value,
  currency = "DKK",
  signed,
  className,
}: {
  value: Minor;
  currency?: string;
  signed?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("tabular-nums whitespace-nowrap", value < 0 && "text-destructive", className)}>
      {formatMoney(value, currency, { signed })}
    </span>
  );
}
