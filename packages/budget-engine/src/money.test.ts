import { describe, expect, it } from "vitest";
import { parseAmount } from "./money.ts";

describe("parseAmount", () => {
  it.each([
    ["186", 186_00],
    ["186,4", 186_40],
    ["186.40", 186_40],
    ["186,", 186_00],
    ["1.250", 1250_00],
    ["1.250,75", 1250_75],
    ["12 500", 12500_00],
    ["0,05", 5],
  ])("reads %s", (text, minor) => expect(parseAmount(text)).toBe(minor));

  it.each(["", "0", "abc", "-5", "1,234", "1,2,3", "1.25,00"])("rejects %j", (text) =>
    expect(parseAmount(text)).toBeNull(),
  );
});
