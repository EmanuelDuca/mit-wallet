import { BottomNav, SideNav } from "@/components/layout/app-nav";
import { RecordSheet } from "@/components/records/record-sheet";
import { t } from "@/lib/i18n";
import { MockStoreProvider } from "@/lib/mock-store";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <MockStoreProvider>
      <div className="flex min-h-dvh">
        <SideNav />
        <main className="mx-auto w-full max-w-2xl min-w-0 flex-1 px-4 text-[15px] pt-[calc(1.25rem+env(safe-area-inset-top))] pb-28 md:pb-10">
          {children}
          <p className="px-1 pt-6 text-sm text-muted-foreground">{t.prototype}</p>
        </main>
      </div>
      <BottomNav />
      <RecordSheet />
    </MockStoreProvider>
  );
}
