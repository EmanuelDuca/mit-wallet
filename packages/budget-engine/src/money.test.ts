import { describe, expect, it } from "vitest";
import { convert, toMinor } from "./money.ts";

describe("convert", () => {
  it("converts MDL to DKK and rounds to the øre", () => {
    // 4 551,45 MDL at 0,378 DKK/MDL = 1 720,4481 DKK
    expect(convert(toMinor(4551.45), 0.378)).toBe(172045);
  });

  it("rejects non-integer amounts and non-positive rates", () => {
    expect(() => convert(10.5, 1)).toThrow();
    expect(() => convert(100, 0)).toThrow();
  });
});
