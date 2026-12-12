/**
 * Mock data for slice 1 (screen mockups). Nothing here is real money.
 *
 * - Budget structure and template percentages follow the owner's spreadsheet
 *   (docs/budget-system.md).
 * - Account names and spending categories follow the owner's BudgetBakers Wallet export.
 * - Every amount, date, payee and balance is invented. The repo is public:
 *   never paste real records here.
 *
 * The roll-ups below (spent per envelope, balances) are stand-ins so the screens show
 * consistent numbers. Slice 3 moves this logic into packages/budget-engine with tests.
 */
import { allocateIncome, convert, toMinor, type Minor } from "@mit-wallet/budget-engine";
import { addMonths, monthsBetween } from "@/lib/period";

export const MOCK_MONTH = "2026-12";
export const MAIN_CURRENCY = "DKK";

// ---------------------------------------------------------------------------
// Envelopes (plicuri): level 1 shares of income, level 2 shares of the parent.

export type EnvelopeDef = {
  id: string;
  name: string;
  /** Basis points: of income for level 1, of the parent for level 2. */
  bp: number;
  children?: EnvelopeDef[];
};

export const ENVELOPES: EnvelopeDef[] = [
  {
    id: "necesitati",
    name: "Necesități",
    bp: 4500,
    children: [
      { id: "chirie", name: "Chirie", bp: 6000 },
      { id: "transport", name: "Transport", bp: 500 },
      { id: "cumparaturi", name: "Cumpărături", bp: 2500 },
      { id: "haine", name: "Haine", bp: 500 },
      { id: "medicina", name: "Medicină și frumusețe", bp: 500 },
    ],
  },
  { id: "educatie", name: "Educație", bp: 300 },
  { id: "distractie", name: "Distracție", bp: 400 },
  { id: "ce-cheltuieli", name: "C.E. Cheltuieli", bp: 1000 },
  {
    id: "donatii",
    name: "Donații",
    bp: 800,
    children: [
      { id: "zecime", name: "Zecime", bp: 8000 },
      { id: "daruri", name: "Daruri", bp: 1000 },
      { id: "cadouri", name: "Cadouri", bp: 1000 },
    ],
  },
  {
    id: "investitii",
    name: "Investiții",
    bp: 3000,
    children: [
      { id: "backup", name: "Backup", bp: 1000 },
      { id: "fond", name: "Fond de investiții", bp: 9000 },
    ],
  },
];

/** Leaf envelopes: the ones spending is booked against. */
export type LeafEnvelope = EnvelopeDef & { parent?: EnvelopeDef };

export const LEAF_ENVELOPES: LeafEnvelope[] = ENVELOPES.flatMap((e): LeafEnvelope[] =>
  e.children ? e.children.map((c) => ({ ...c, parent: e })) : [e],
);

export function leafName(id: string) {
  return LEAF_ENVELOPES.find((e) => e.id === id)?.name ?? id;
}

export function envelopeName(id: string) {
  const leaf = LEAF_ENVELOPES.find((e) => e.id === id);
  if (!leaf) return id;
  return leaf.parent ? `${leaf.parent.name} › ${leaf.name}` : leaf.name;
}

// ---------------------------------------------------------------------------
// Categories from Wallet, mapped to the envelope they draw from.
// The mapping is a first guess, to be confirmed in review (see the PR).

export const CATEGORY_ENVELOPE: Record<string, string> = {
  Cumpărături: "cumparaturi",
  Magazin: "cumparaturi",
  "Cantină / Restaurant": "cumparaturi",
  Abonamente: "cumparaturi",
  Chirie: "chirie",
  "Energie, utilități": "chirie",
  Casă: "chirie",
  Telefon: "chirie",
  "Transport public": "transport",
  Taxi: "transport",
  Haine: "haine",
  Sănătate: "medicina",
  Frizerie: "medicina",
  Educație: "educatie",
  Distracții: "distractie",
  Călătorii: "distractie",
  "Evenimente din viață": "distractie",
  Altele: "ce-cheltuieli",
  "Taxe, comisioane": "ce-cheltuieli",
  Zecime: "zecime",
  Daruri: "daruri",
  Cadouri: "cadouri",
  Economii: "backup",
  Investiții: "fond",
  "Apartament (Realty)": "fond",
};

export const CATEGORIES = Object.keys(CATEGORY_ENVELOPE);

// ---------------------------------------------------------------------------
// Accounts (from the Wallet export) with invented balances.

export type AccountKind = "bank" | "cash" | "investment" | "receivable";

export type Account = {
  id: string;
  name: string;
  kind: AccountKind;
  currency: string;
  balance: Minor;
  /** Units of DKK per one unit of the account currency, entered monthly. */
  rateToMain: number;
  synced?: boolean;
};

export const ACCOUNTS: Account[] = [
  { id: "lunar", name: "Lunar", kind: "bank", currency: "DKK", balance: toMinor(19440.55), rateToMain: 1, synced: true },
  { id: "revolut-dkk", name: "Revolut DKK", kind: "bank", currency: "DKK", balance: toMinor(6312.9), rateToMain: 1, synced: true },
  { id: "revolut-travel", name: "Revolut Travel", kind: "bank", currency: "DKK", balance: toMinor(1150), rateToMain: 1, synced: true },
  { id: "cash", name: "Cash", kind: "cash", currency: "DKK", balance: toMinor(300), rateToMain: 1 },
  { id: "datornici", name: "Datornici", kind: "receivable", currency: "DKK", balance: toMinor(1500), rateToMain: 1 },
  { id: "mdl-cash", name: "Cash MDL", kind: "cash", currency: "MDL", balance: toMinor(4550), rateToMain: 0.378 },
  { id: "victoriabank", name: "Victoriabank", kind: "bank", currency: "MDL", balance: toMinor(2875.4), rateToMain: 0.378 },
  { id: "investitii-usd", name: "Investiții", kind: "investment", currency: "USD", balance: toMinor(1144.73), rateToMain: 6.79 },
];

export const ACCOUNT_KIND_LABEL: Record<AccountKind, string> = {
  bank: "Bancă",
  cash: "Numerar",
  investment: "Investiții",
  receivable: "Datorii de primit",
};

export function accountName(id: string) {
  return ACCOUNTS.find((a) => a.id === id)?.name ?? id;
}

export function accountInMain(a: Account): Minor {
  return a.currency === MAIN_CURRENCY ? a.balance : convert(a.balance, a.rateToMain);
}

// ---------------------------------------------------------------------------
// Records for the mock month. Invented payees, Wallet-style categories.

export type RecordType = "expense" | "income" | "transfer";

export type MoneyRecord = {
  id: string;
  date: string;
  type: RecordType;
  /** Always positive; the type gives the sign. */
  amount: Minor;
  currency: string;
  accountId: string;
  /** Destination account for transfers. */
  toAccountId?: string;
  category?: string;
  payee?: string;
  note?: string;
};

let seq = 0;
function rec(
  date: string,
  type: RecordType,
  amount: number,
  accountId: string,
  rest: Partial<MoneyRecord> = {},
): MoneyRecord {
  seq += 1;
  return {
    id: `r${seq}`,
    date: `2026-12-${date}`,
    type,
    amount: toMinor(amount),
    currency: "DKK",
    accountId,
    ...rest,
  };
}

export const RECORDS: MoneyRecord[] = [
  rec("10T18:26", "expense", 102.14, "revolut-dkk", { category: "Cumpărături", payee: "Lidl" }),
  rec("10T12:05", "expense", 48, "lunar", { category: "Cantină / Restaurant", payee: "Cantina" }),
  rec("09T17:40", "expense", 24, "revolut-dkk", { category: "Transport public", payee: "Rejsekort" }),
  rec("09T08:15", "expense", 1000, "lunar", { category: "Investiții", note: "Transfer lunar în fond" }),
  rec("08T19:02", "expense", 312.5, "revolut-dkk", { category: "Magazin", payee: "Netto" }),
  rec("08T10:30", "transfer", 1000, "lunar", { toAccountId: "revolut-dkk", note: "Top-up" }),
  rec("07T21:59", "expense", 878.25, "revolut-dkk", { category: "Educație", payee: "Asociație profesională" }),
  rec("07T08:51", "expense", 446.02, "revolut-travel", { category: "Călătorii", payee: "Bilete avion" }),
  rec("06T14:20", "expense", 420, "lunar", { category: "Haine", payee: "H&M" }),
  rec("06T11:00", "expense", 230, "cash", { category: "Frizerie", payee: "Frizerie" }),
  rec("05T08:00", "income", 1200, "lunar", { category: "Bursă (SU)", payee: "SU" }),
  rec("05T20:10", "expense", 189.9, "lunar", { category: "Distracții", payee: "Cinema" }),
  rec("05T09:00", "expense", 299, "lunar", { category: "Telefon", payee: "Operator mobil" }),
  rec("04T18:45", "expense", 641.75, "revolut-dkk", { category: "Cumpărături", payee: "Rema 1000" }),
  rec("04T13:15", "expense", 350, "lunar", { category: "Cadouri", note: "Cadou zi de naștere" }),
  rec("03T16:30", "expense", 120, "revolut-dkk", { category: "Taxi", payee: "Taxi" }),
  rec("03T09:10", "expense", 89, "lunar", { category: "Abonamente", payee: "Streaming" }),
  rec("02T19:00", "expense", 1500, "lunar", { category: "Zecime" }),
  rec("02T12:00", "expense", 54.5, "lunar", { category: "Cantină / Restaurant", payee: "Cantina" }),
  rec("01T10:00", "expense", 5200, "lunar", { category: "Chirie", payee: "Proprietar" }),
  rec("01T09:30", "expense", 460, "lunar", { category: "Energie, utilități", payee: "Furnizor energie" }),
  rec("01T08:00", "income", 21380, "lunar", { category: "Salariu", payee: "Angajator" }),
  rec("01T07:00", "income", 6.45, "lunar", { category: "Alte surse", note: "Dobândă" }),
  rec("01T06:00", "expense", 500, "lunar", { category: "Economii", note: "Backup" }),
];

// ---------------------------------------------------------------------------
// Invented history for the months before the mock month, so periods and years
// can be compared. Deterministic: the same numbers on every render.

export const FIRST_MONTH = "2025-01";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** [category, typical amount, times per month, chance the month has it, account] */
const MONTHLY_PATTERN: [string, number, number, number, string][] = [
  ["Chirie", 5200, 1, 1, "lunar"],
  ["Energie, utilități", 460, 1, 1, "lunar"],
  ["Telefon", 299, 1, 1, "lunar"],
  ["Cumpărături", 330, 5, 1, "revolut-dkk"],
  ["Magazin", 240, 3, 1, "revolut-dkk"],
  ["Cantină / Restaurant", 52, 6, 1, "lunar"],
  ["Abonamente", 89, 1, 1, "lunar"],
  ["Transport public", 24, 6, 1, "revolut-dkk"],
  ["Taxi", 120, 1, 0.3, "revolut-dkk"],
  ["Haine", 420, 1, 0.5, "lunar"],
  ["Frizerie", 230, 1, 0.5, "cash"],
  ["Sănătate", 320, 1, 0.3, "lunar"],
  ["Educație", 880, 1, 0.25, "revolut-dkk"],
  ["Distracții", 190, 2, 0.8, "lunar"],
  ["Călătorii", 1600, 1, 0.25, "revolut-travel"],
  ["Evenimente din viață", 600, 1, 0.1, "lunar"],
  ["Altele", 220, 1, 0.4, "lunar"],
  ["Zecime", 1500, 1, 1, "lunar"],
  ["Daruri", 300, 1, 0.5, "lunar"],
  ["Cadouri", 350, 1, 0.4, "lunar"],
  ["Economii", 500, 1, 1, "lunar"],
  ["Investiții", 2200, 1, 1, "lunar"],
];

function generateHistory(): MoneyRecord[] {
  const out: MoneyRecord[] = [];
  const rand = mulberry32(2026);
  const vary = (amount: number) => Math.round(amount * (0.7 + rand() * 0.6) * 100) / 100;
  const day = () => String(1 + Math.floor(rand() * 28)).padStart(2, "0");
  for (let month = FIRST_MONTH; month < MOCK_MONTH; month = addMonths(month, 1)) {
    const salary = month < "2026-01" ? 20141 : 21380;
    const push = (r: Omit<MoneyRecord, "id" | "currency">) =>
      out.push({ ...r, id: `h${out.length + 1}`, currency: "DKK", amount: r.amount });
    push({ date: `${month}-01T08:00`, type: "income", amount: toMinor(salary), accountId: "lunar", category: "Salariu", payee: "Angajator" });
    if (rand() < 0.3) {
      push({ date: `${month}-05T08:00`, type: "income", amount: toMinor(1200), accountId: "lunar", category: "Bursă (SU)", payee: "SU" });
    }
    for (const [category, base, times, chance, accountId] of MONTHLY_PATTERN) {
      if (rand() > chance) continue;
      for (let i = 0; i < times; i++) {
        const fixed = category === "Chirie" || category === "Zecime" || category === "Economii";
        push({
          date: `${month}-${fixed ? "01" : day()}T12:00`,
          type: "expense",
          amount: toMinor(fixed ? base : vary(base)),
          accountId,
          category,
        });
      }
    }
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

/** Every record, newest first: invented history plus the hand-written mock month. */
export const ALL_RECORDS: MoneyRecord[] = [...RECORDS, ...generateHistory()];

/** Records whose month is between `from` and `to` (YYYY-MM, inclusive). */
export function recordsBetween(from: string, to: string) {
  return ALL_RECORDS.filter((r) => {
    const m = r.date.slice(0, 7);
    return m >= from && m <= to;
  });
}

const sumOf = (records: MoneyRecord[], type: RecordType) =>
  records.filter((r) => r.type === type).reduce((s, r) => s + r.amount, 0);

export function summarize(records: MoneyRecord[]) {
  const income = sumOf(records, "income");
  const spent = sumOf(records, "expense");
  return { income, spent, remaining: income - spent };
}

export type PeriodTotals = { key: string; income: Minor; spent: Minor };

export function monthlyTotals(from: string, to: string): PeriodTotals[] {
  return monthsBetween(from, to).map((m) => ({ key: m, ...summarize(recordsBetween(m, m)) }));
}

export function yearlyTotals(): PeriodTotals[] {
  const years = [...new Set(ALL_RECORDS.map((r) => r.date.slice(0, 4)))].sort();
  return years.map((y) => ({ key: y, ...summarize(recordsBetween(`${y}-01`, `${y}-12`)) }));
}

// ---------------------------------------------------------------------------
// Month figures (stand-ins until slice 3).

export const INCOME: Minor = sumOf(RECORDS, "income");

/** Balance of each leaf envelope at the start of the mock month (invented). */
const CARRIED_IN: Record<string, number> = {
  chirie: 1820,
  transport: 410.3,
  cumparaturi: 2650.1,
  haine: 2980,
  medicina: -380.4,
  educatie: 3900,
  distractie: 950,
  "ce-cheltuieli": 4800,
  zecime: 6900,
  daruri: 1450,
  cadouri: 600,
  backup: 200,
  fond: 3200,
};

export type EnvelopeFigures = {
  id: string;
  name: string;
  bp: number;
  allocated: Minor;
  spent: Minor;
  /** allocated − spent, this month. */
  remaining: Minor;
  /** Balance carried in from last month. */
  carriedIn: Minor;
  /** carriedIn + remaining: the money left in the envelope ("Banii în buget"). */
  balance: Minor;
  children: EnvelopeFigures[];
};

function spentOn(records: MoneyRecord[], leafId: string): Minor {
  return records
    .filter((r) => r.type === "expense" && r.category && CATEGORY_ENVELOPE[r.category] === leafId)
    .reduce((s, r) => s + r.amount, 0);
}

/** Allocation of the month's income and spending per envelope, for one month's records. */
export function computeFigures(records: MoneyRecord[], withCarried = false): EnvelopeFigures[] {
  const income = sumOf(records, "income");
  const leaf = (def: EnvelopeDef, allocated: Minor): EnvelopeFigures => {
    const spent = spentOn(records, def.id);
    const carriedIn = withCarried ? toMinor(CARRIED_IN[def.id] ?? 0) : 0;
    const remaining = allocated - spent;
    return { id: def.id, name: def.name, bp: def.bp, allocated, spent, remaining, carriedIn, balance: carriedIn + remaining, children: [] };
  };
  const level1 = allocateIncome(income, Object.fromEntries(ENVELOPES.map((e) => [e.id, e.bp])));
  return ENVELOPES.map((def) => {
    const allocated = level1[def.id] ?? 0;
    if (!def.children) return leaf(def, allocated);
    const split = allocateIncome(allocated, Object.fromEntries(def.children.map((c) => [c.id, c.bp])));
    const children = def.children.map((c) => leaf(c, split[c.id] ?? 0));
    const spent = children.reduce((s, c) => s + c.spent, 0);
    const carriedIn = children.reduce((s, c) => s + c.carriedIn, 0);
    return { id: def.id, name: def.name, bp: def.bp, allocated, spent, remaining: allocated - spent, carriedIn, balance: carriedIn + allocated - spent, children };
  });
}

export const FIGURES = computeFigures(RECORDS, true);

export const MONTH_SUMMARY = summarize(RECORDS);

export const TOTAL_IN_BUDGETS: Minor = FIGURES.reduce((s, e) => s + e.balance, 0);
export const TOTAL_IN_ACCOUNTS: Minor = ACCOUNTS.reduce((s, a) => s + accountInMain(a), 0);
/** Positive: more money on accounts than in budgets. */
export const RECONCILIATION_DIFF: Minor = TOTAL_IN_ACCOUNTS - TOTAL_IN_BUDGETS;

/** Sub-budgets that spent more than their share of one month's income. */
export function overspentIn(month: string) {
  return computeFigures(recordsBetween(month, month))
    .flatMap((e) => (e.children.length ? e.children : [e]))
    .filter((e) => e.remaining < 0);
}

// ---------------------------------------------------------------------------
// Spending breakdown for the drill-down chart: budget → sub-budget → category.

export type SpendNode = { id: string; name: string; spent: Minor; children: SpendNode[] };

function withSpent(id: string, name: string, children: SpendNode[]): SpendNode {
  return { id, name, spent: children.reduce((s, c) => s + c.spent, 0), children };
}

export function spendingTree(records: MoneyRecord[]): SpendNode {
  const categoryNodes = (leafId: string): SpendNode[] => {
    const byCategory = new Map<string, Minor>();
    for (const r of records) {
      if (r.type !== "expense" || !r.category || CATEGORY_ENVELOPE[r.category] !== leafId) continue;
      byCategory.set(r.category, (byCategory.get(r.category) ?? 0) + r.amount);
    }
    return [...byCategory].map(([name, spent]) => ({ id: `${leafId}:${name}`, name, spent, children: [] }));
  };
  return withSpent(
    "all",
    "Toate bugetele",
    ENVELOPES.map((e) =>
      withSpent(
        e.id,
        e.name,
        e.children ? e.children.map((c) => withSpent(c.id, c.name, categoryNodes(c.id))) : categoryNodes(e.id),
      ),
    ),
  );
}
