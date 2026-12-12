/**
 * Time periods for analysis screens. Months are "YYYY-MM" strings, which sort correctly as text.
 * A period lives in the URL (?p=month&m=…, ?p=year&y=…, ?p=range&from=…&to=…) so it survives
 * reloads and the back button.
 */

export type PeriodKind = "month" | "year" | "range";

export type Period = { kind: PeriodKind; from: string; to: string };

export type Bounds = { first: string; last: string };

export function addMonths(month: string, n: number) {
  const [y, m] = month.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthsBetween(from: string, to: string) {
  const out: string[] = [];
  for (let m = from; m <= to; m = addMonths(m, 1)) out.push(m);
  return out;
}

const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const YEAR_RE = /^\d{4}$/;

function clamp(month: string, { first, last }: Bounds) {
  return month < first ? first : month > last ? last : month;
}

function yearPeriod(year: string, bounds: Bounds): Period {
  return { kind: "year", from: clamp(`${year}-01`, bounds), to: clamp(`${year}-12`, bounds) };
}

type SearchParams = Record<string, string | string[] | undefined>;

export function parsePeriod(sp: SearchParams, bounds: Bounds): Period {
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const kind = get("p");
  if (kind === "year") {
    const y = get("y");
    return yearPeriod(y && YEAR_RE.test(y) ? y : bounds.last.slice(0, 4), bounds);
  }
  if (kind === "range") {
    const from = get("from");
    const to = get("to");
    if (from && to && MONTH_RE.test(from) && MONTH_RE.test(to)) {
      const [a, b] = from <= to ? [from, to] : [to, from];
      return { kind: "range", from: clamp(a, bounds), to: clamp(b, bounds) };
    }
    return { kind: "range", from: clamp(addMonths(bounds.last, -2), bounds), to: bounds.last };
  }
  const m = get("m");
  const month = clamp(m && MONTH_RE.test(m) ? m : bounds.last, bounds);
  return { kind: "month", from: month, to: month };
}

export function periodHref(p: Period, path = "/") {
  const q =
    p.kind === "month"
      ? `p=month&m=${p.from}`
      : p.kind === "year"
        ? `p=year&y=${p.from.slice(0, 4)}`
        : `p=range&from=${p.from}&to=${p.to}`;
  return `${path}?${q}`;
}

/** The same kind of period, one step earlier (−1) or later (+1); null at the edge of the data. */
export function shiftPeriod(p: Period, dir: -1 | 1, bounds: Bounds): Period | null {
  if (p.kind === "year") {
    const y = String(Number(p.from.slice(0, 4)) + dir);
    if (`${y}-12` < bounds.first || `${y}-01` > bounds.last) return null;
    return yearPeriod(y, bounds);
  }
  const len = monthsBetween(p.from, p.to).length;
  const from = addMonths(p.from, dir * len);
  const to = addMonths(p.to, dir * len);
  if (from < bounds.first || to > bounds.last) return null;
  return { kind: p.kind, from, to };
}

/** Switch kind, keeping the period anchored on its last month. */
export function withKind(p: Period, kind: PeriodKind, bounds: Bounds): Period {
  if (kind === "month") return { kind, from: p.to, to: p.to };
  if (kind === "year") return yearPeriod(p.to.slice(0, 4), bounds);
  return p.kind === "range" ? p : { kind, from: clamp(addMonths(p.to, -2), bounds), to: p.to };
}
