import type { Minor } from "@mit-wallet/budget-engine";
import { toMajor } from "@mit-wallet/budget-engine";

const amount = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
  trailingZeroDisplay: "stripIfInteger",
});
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" });

/** "5.280 kr." or "186,40 kr." with a true minus sign. */
export const formatMoney = (value: Minor) => amount.format(toMajor(value)).replace("-", "−");
/** Text for an amount field, in the form `parseAmount` reads: "80,50" or "80". */
export const formatAmountInput = (value: Minor) =>
  toMajor(value).toFixed(value % 100 === 0 ? 0 : 2).replace(".", ",");
/** `isoDate` is a plain "YYYY-MM-DD" date. */
export const formatDay = (isoDate: string) => day.format(new Date(`${isoDate}T00:00:00Z`));
export const formatMonth = (isoDate: string) => month.format(new Date(`${isoDate}T00:00:00Z`));
