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
