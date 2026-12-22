import { House, List, Mail, Wallet, type LucideIcon } from "lucide-react";
import { t } from "@/lib/i18n";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: t.nav.home, icon: House },
  { href: "/budgets", label: t.nav.budgets, icon: Mail },
  { href: "/records", label: t.nav.records, icon: List },
  { href: "/accounts", label: t.nav.accounts, icon: Wallet },
];
