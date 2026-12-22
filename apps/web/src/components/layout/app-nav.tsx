"use client";

import { LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { useMockStore } from "@/lib/mock-store";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem } from "./nav-items";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Bottom tab bar on phones, with the add button in the middle. */
export function BottomNav() {
  const pathname = usePathname();
  const { openSheet } = useMockStore();
  const tab = ({ href, label, icon: Icon }: NavItem) => (
    <Link
      key={href}
      href={href}
      aria-current={isActive(pathname, href) ? "page" : undefined}
      className={cn(
        "flex min-h-12 flex-col items-center justify-center gap-1 text-xs font-semibold text-muted-foreground",
        isActive(pathname, href) && "text-foreground",
      )}
    >
      <Icon className="size-5.5" />
      {label}
    </Link>
  );
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-5 items-center px-2 py-2.5">
        {NAV_ITEMS.slice(0, 2).map(tab)}
        <button
          type="button"
          aria-label={t.nav.add}
          onClick={() => openSheet({ kind: "expense" })}
          className="mx-auto grid size-13 place-items-center rounded-full bg-foreground text-background"
        >
          <Plus className="size-6" />
        </button>
        {NAV_ITEMS.slice(2).map(tab)}
      </div>
    </nav>
  );
}

/** Left sidebar from tablet width up. */
export function SideNav() {
  const pathname = usePathname();
  const { openSheet } = useMockStore();
  return (
    <nav className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-1 border-r p-4 md:flex">
      <span className="px-3 py-3 text-lg font-bold">{t.app.name}</span>
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(pathname, href) ? "page" : undefined}
          className={cn(
            "flex h-11 items-center gap-3 rounded-xl px-3 font-medium text-muted-foreground hover:bg-card",
            isActive(pathname, href) && "bg-card text-foreground",
          )}
        >
          <Icon className="size-5" />
          {label}
        </Link>
      ))}
      <Button className="mt-4 h-11 rounded-full" onClick={() => openSheet({ kind: "expense" })}>
        <Plus /> {t.nav.add}
      </Button>
      <form action={signOut} className="mt-auto">
        <Button variant="ghost" className="h-11 w-full justify-start rounded-xl px-3 text-muted-foreground">
          <LogOut /> {t.login.signOut}
        </Button>
      </form>
    </nav>
  );
}
