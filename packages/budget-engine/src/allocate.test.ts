import { describe, expect, it } from "vitest";
import { allocateIncome, type AllocationTemplate } from "./allocate.ts";
import { toMinor } from "./money.ts";

// Golden data: CashFlow 2026, February (DKK). Income 22 810,38.
const feb2026: AllocationTemplate = {
  necesitati: 5000,
  educatie: 500,
  distractie: 400,
  ceCheltuieli: 1000,
  donatii: 600,
  investitii: 2500,
};

describe("allocateIncome", () => {
  it("reproduces the February 2026 budget from the spreadsheet (within 1 øre)", () => {
    // Exact values as the Excel formulas compute them, in DKK.
    const excel = {
      necesitati: 11405.19,
      educatie: 1140.519,
      distractie: 912.4152,
      ceCheltuieli: 2281.038,
      donatii: 1368.6228,
      investitii: 5702.595,
    };
    const result = allocateIncome(toMinor(22810.38), feb2026);
    for (const [key, value] of Object.entries(excel)) {
      expect(Math.abs(result[key]! - value * 100), key).toBeLessThanOrEqual(1);
    }
  });

  it("always sums to the income exactly", () => {
    const income = toMinor(20141.0);
    const result = allocateIncome(income, feb2026);
    const sum = Object.values(result).reduce((a, b) => a + b, 0);
    expect(sum).toBe(income);
  });

  it("rejects a template that does not sum to 100%", () => {
    expect(() => allocateIncome(100, { a: 5000, b: 4000 })).toThrow(/100%/);
  });
});
