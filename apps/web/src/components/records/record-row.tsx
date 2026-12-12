import { ArrowLeftRight, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Amount } from "@/components/money/amount";
import { accountName, CATEGORY_ENVELOPE, envelopeName, leafName, type MoneyRecord } from "@/lib/mock-data";

const ICONS = { expense: ArrowUpRight, income: ArrowDownLeft, transfer: ArrowLeftRight };

export function RecordRow({ r }: { r: MoneyRecord }) {
  const Icon = ICONS[r.type];
  const envelopeId = r.category ? CATEGORY_ENVELOPE[r.category] : undefined;
  const title = r.type === "transfer" ? "Transfer" : (r.payee ?? r.note ?? r.category ?? "");
  const detail =
    r.type === "transfer"
      ? `${accountName(r.accountId)} → ${accountName(r.toAccountId ?? "")}`
      : r.type === "income"
        ? `Venit · ${r.category ?? ""}`
        : envelopeId
          ? r.category && r.category !== leafName(envelopeId)
            ? `${r.category} · ${leafName(envelopeId)}`
            : envelopeName(envelopeId)
          : (r.category ?? "Fără buget");
  const signed = r.type === "expense" ? -r.amount : r.amount;

  return (
    <li className="flex items-center gap-3 py-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
        <Icon className="size-4 text-muted-foreground" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{detail}</p>
      </div>
      <div className="shrink-0 text-right">
        <Amount
          value={signed}
          currency={r.currency}
          signed={r.type === "income"}
          className={r.type === "transfer" ? "text-sm text-muted-foreground" : "text-sm font-medium"}
        />
        {r.type !== "transfer" && <p className="text-xs text-muted-foreground">{accountName(r.accountId)}</p>}
      </div>
    </li>
  );
}
