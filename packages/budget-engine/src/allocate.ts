import type { Minor } from "./money.ts";

/** Share of income per envelope, in basis points (1% = 100 bp). Must sum to 10 000. */
export type AllocationTemplate = Record<string, number>;

export const FULL_BP = 10_000;

/**
 * Splits income across envelopes by percentage.
 * Uses the largest-remainder method so the parts always add up to the income exactly.
 */
export function allocateIncome(income: Minor, template: AllocationTemplate): Record<string, Minor> {
  if (!Number.isInteger(income)) throw new Error("income must be in minor units (integer)");
  const entries = Object.entries(template);
  const total = entries.reduce((s, [, bp]) => s + bp, 0);
  if (total !== FULL_BP) {
    throw new Error(`allocation must sum to 100%, got ${total / 100}%`);
  }

  const raw = entries.map(([key, bp]) => {
    const exact = (income * bp) / FULL_BP;
    const floor = Math.floor(exact);
    return { key, floor, remainder: exact - floor };
  });

  let leftover = income - raw.reduce((s, r) => s + r.floor, 0);
  const order = [...raw].sort((a, b) => b.remainder - a.remainder);
  for (const r of order) {
    if (leftover <= 0) break;
    r.floor += 1;
    leftover -= 1;
  }

  return Object.fromEntries(raw.map((r) => [r.key, r.floor]));
}
