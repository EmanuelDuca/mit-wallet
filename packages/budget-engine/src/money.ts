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
 * Converts an amount to another currency with the given rate
 * (units of the target currency per one unit of the source currency).
 * Rounds to the nearest minor unit.
 */
export function convert(amount: Minor, rate: number): Minor {
  if (!Number.isInteger(amount)) throw new Error("amount must be in minor units (integer)");
  if (!(rate > 0)) throw new Error("rate must be positive");
  return Math.round(amount * rate);
}
