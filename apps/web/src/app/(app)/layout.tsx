import { LogOut } from "lucide-react";
import { BottomNav, SideNav } from "@/components/layout/app-nav";
import { Button } from "@/components/ui/button";
import { signOut } from "@/app/login/actions";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur">
        <span className="font-semibold">Mit Wallet</span>
        <form action={signOut}>
          <Button variant="ghost" size="icon" aria-label="Ieși din cont">
            <LogOut className="size-4" />
          </Button>
        </form>
      </header>
      <div className="flex flex-1">
        <SideNav />
        <main className="min-w-0 flex-1 p-4 pb-24 md:p-6 md:pb-6">
          <div className="mx-auto max-w-4xl">{children}</div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
