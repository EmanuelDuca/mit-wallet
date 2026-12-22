/**
 * Money is always an integer number of minor units (øre, bani, cents).
 * Never store or add amounts as floating-point major units.
 */
export type Minor = number;

export function toMinor(major: number): Minor {
  return Math.round(major * 100);
}

export function toMajor(minor: Minor): number {
  return minor / 100;
}

/**
 * Reads an amount typed by a person: "186", "186,4", "186.40", "1.250" or "1.250,75".
 * A comma is always the decimal separator; a dot is one unless it groups thousands.
 * Returns null when the text is not a positive amount with at most two decimals.
 */
export function parseAmount(text: string): Minor | null {
  let t = text.replace(/\s/g, "");
  if (/^\d{1,3}(\.\d{3})+(,\d{0,2})?$/.test(t)) t = t.replaceAll(".", "");
  const m = /^(\d{1,9})(?:[.,](\d{0,2}))?$/.exec(t);
  if (!m) return null;
  const minor = Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0"));
  return minor > 0 ? minor : null;
}
