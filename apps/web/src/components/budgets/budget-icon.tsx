import { ChartNoAxesColumn, GraduationCap, Heart, House, Shield, Ticket, type LucideIcon } from "lucide-react";
import { BUDGETS, type BudgetIcon as IconName } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STYLE: Record<IconName, { icon: LucideIcon; color: string }> = {
  needs: { icon: House, color: "bg-chart-1" },
  education: { icon: GraduationCap, color: "bg-chart-2" },
  fun: { icon: Ticket, color: "bg-chart-3" },
  emergency: { icon: Shield, color: "bg-chart-4" },
  giving: { icon: Heart, color: "bg-chart-5" },
  investments: { icon: ChartNoAxesColumn, color: "bg-chart-6" },
};

export function budgetColor(budgetId: string) {
  const budget = BUDGETS.find((b) => b.id === budgetId);
  return budget ? STYLE[budget.icon].color : "bg-muted";
}

export function BudgetIcon({ budgetId, className }: { budgetId: string; className?: string }) {
  const budget = BUDGETS.find((b) => b.id === budgetId);
  if (!budget) return null;
  const { icon: Icon, color } = STYLE[budget.icon];
  return (
    <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full text-background", color, className)}>
      <Icon className="size-5" />
    </span>
  );
}
