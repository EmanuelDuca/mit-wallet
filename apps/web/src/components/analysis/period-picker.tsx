"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatMonth, formatPeriod } from "@/lib/format";
import { monthsBetween, periodHref, shiftPeriod, withKind, type Bounds, type Period, type PeriodKind } from "@/lib/period";
import { cn } from "@/lib/utils";

const KINDS: { kind: PeriodKind; label: string }[] = [
  { kind: "month", label: "Lună" },
  { kind: "year", label: "An" },
  { kind: "range", label: "Interval" },
];

/** Month / year / range switcher. The period lives in the URL. */
export function PeriodPicker({ period, bounds }: { period: Period; bounds: Bounds }) {
  const router = useRouter();
  const prev = shiftPeriod(period, -1, bounds);
  const next = shiftPeriod(period, 1, bounds);
  const months = monthsBetween(bounds.first, bounds.last).reverse();
  const go = (p: Period) => router.push(periodHref(p), { scroll: false });

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1" role="tablist" aria-label="Perioadă">
        {KINDS.map(({ kind, label }) => (
          <Link
            key={kind}
            href={periodHref(withKind(period, kind, bounds))}
            scroll={false}
            role="tab"
            aria-selected={period.kind === kind}
            className={cn(
              "rounded-md py-1.5 text-center text-sm text-muted-foreground",
              period.kind === kind && "bg-background font-medium text-foreground shadow-sm",
            )}
          >
            {label}
          </Link>
        ))}
      </div>

      {period.kind === "range" ? (
        <div className="grid grid-cols-2 gap-3">
          {(["from", "to"] as const).map((end) => (
            <div key={end} className="space-y-1">
              <p className="text-xs text-muted-foreground">{end === "from" ? "De la" : "Până la"}</p>
              <Select value={period[end]} onValueChange={(m) => go({ ...period, [end]: m })}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map((m) => (
                    <SelectItem key={m} value={m}>
                      {formatMonth(m)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <StepButton target={prev} label="Perioada anterioară">
            <ChevronLeft />
          </StepButton>
          <p className="font-medium">{formatPeriod(period)}</p>
          <StepButton target={next} label="Perioada următoare">
            <ChevronRight />
          </StepButton>
        </div>
      )}
    </div>
  );
}

function StepButton({ target, label, children }: { target: Period | null; label: string; children: React.ReactNode }) {
  if (!target) {
    return (
      <Button variant="outline" size="icon" disabled aria-label={label}>
        {children}
      </Button>
    );
  }
  return (
    <Button asChild variant="outline" size="icon" aria-label={label}>
      <Link href={periodHref(target)} scroll={false}>
        {children}
      </Link>
    </Button>
  );
}
