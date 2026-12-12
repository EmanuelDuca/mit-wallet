import { toMajor, type Minor } from "@mit-wallet/budget-engine";

const moneyFormatters = new Map<string, Intl.NumberFormat>();

/** "22.810,38 kr." Amounts are minor units; the currency decides the symbol. */
export function formatMoney(amount: Minor, currency = "DKK", opts: { signed?: boolean } = {}) {
  let f = moneyFormatters.get(currency);
  if (!f) {
    f = new Intl.NumberFormat("da-DK", { style: "currency", currency });
    moneyFormatters.set(currency, f);
  }
  const text = f.format(toMajor(Math.abs(amount)));
  if (amount < 0) return `−${text}`;
  return opts.signed && amount > 0 ? `+${text}` : text;
}

/** "9 dec. 2026" */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso),
  );
}

/** "joi, 10 decembrie" */
export function formatDayHeading(iso: string) {
  return new Intl.DateTimeFormat("ro-RO", { weekday: "long", day: "numeric", month: "long" }).format(
    new Date(iso),
  );
}

/** "Decembrie 2026" */
export function formatMonth(yearMonth: string) {
  const text = new Intl.DateTimeFormat("ro-RO", { month: "long", year: "numeric" }).format(
    new Date(`${yearMonth}-01T12:00:00`),
  );
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** 3500 bp → "35%" */
export function formatPercent(bp: number) {
  return `${(bp / 100).toLocaleString("ro-RO", { maximumFractionDigits: 2 })}%`;
}

/** "ian." for a "YYYY-MM" month. */
export function formatMonthAbbr(yearMonth: string) {
  return new Intl.DateTimeFormat("ro-RO", { month: "short" }).format(new Date(`${yearMonth}-01T12:00:00`));
}

/** "Decembrie 2026", "Anul 2026" or "mar. 2026 – aug. 2026". */
export function formatPeriod(p: { kind: "month" | "year" | "range"; from: string; to: string }) {
  if (p.kind === "month") return formatMonth(p.from);
  if (p.kind === "year") return `Anul ${p.from.slice(0, 4)}`;
  const short = (m: string) => `${formatMonthAbbr(m)} ${m.slice(0, 4)}`;
  return p.from === p.to ? formatMonth(p.from) : `${short(p.from)} – ${short(p.to)}`;
}
