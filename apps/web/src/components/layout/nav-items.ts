import { House, ListOrdered, PiggyBank, Wallet, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Acasă", icon: House },
  { href: "/records", label: "Înregistrări", icon: ListOrdered },
  { href: "/budgets", label: "Bugete", icon: PiggyBank },
  { href: "/accounts", label: "Conturi", icon: Wallet },
];
