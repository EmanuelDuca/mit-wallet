import { describe, expect, it } from "vitest";
import { lineBalance, previewExpense, sumLines, type LineMonth } from "./line.ts";

const line = (over: Partial<LineMonth> = {}): LineMonth => ({
  opening: 5000_00,
  allocated: 1500_00,
  spent: 800_00,
  corrections: 0,
  ...over,
});

describe("lineBalance", () => {
  it("moves what the month did not spend into the consolidated budget", () => {
    expect(lineBalance(line())).toEqual({ left: 700_00, consolidated: 5700_00, status: "ok" });
  });

  it("is over-month when the consolidated budget covers the overspend", () => {
    expect(lineBalance(line({ spent: 2000_00 }))).toEqual({
      left: -500_00,
      consolidated: 4500_00,
      status: "over-month",
    });
  });

  it("is over-consolidated when nothing covers the overspend", () => {
    expect(lineBalance(line({ opening: 0, spent: 1500_01 })).status).toBe("over-consolidated");
  });

  it("stays ok when everything is spent to the last øre", () => {
    expect(lineBalance(line({ opening: 0, spent: 1500_00 })).status).toBe("ok");
  });

  it("is over-consolidated when an old debt is larger than the month's leftover", () => {
    expect(lineBalance(line({ opening: -1000_00 })).status).toBe("over-consolidated");
  });

  it("applies corrections to the consolidated budget only", () => {
    const b = lineBalance(line({ corrections: -200_00 }));
    expect(b.left).toBe(700_00);
    expect(b.consolidated).toBe(5500_00);
  });
});

describe("previewExpense", () => {
  it("shows the effect without changing the line", () => {
    const l = line();
    expect(previewExpense(l, 1000_00).status).toBe("over-month");
    expect(l.spent).toBe(800_00);
  });
});

describe("sumLines", () => {
  it("keeps the total unchanged by a transfer between lines", () => {
    const before = lineBalance(sumLines([line(), line()])).consolidated;
    const after = lineBalance(
      sumLines([line({ corrections: -300_00 }), line({ corrections: 300_00 })]),
    ).consolidated;
    expect(after).toBe(before);
  });
});
