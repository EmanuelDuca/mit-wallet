"use client";

import { useSyncExternalStore } from "react";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { t } from "@/lib/i18n";
import { useMockStore } from "@/lib/mock-store";
import { AddRecordForm } from "./add-record-form";
import { MoveMoneyForm } from "./move-money-form";

const DESKTOP = "(min-width: 768px)";

function useIsDesktop() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(DESKTOP);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
}

/** Add record and Move money: from the bottom on phones, from the right on desktop. */
export function RecordSheet() {
  const { sheet, sheetOpen, closeSheet } = useMockStore();
  const desktop = useIsDesktop();
  const text = sheet?.kind === "move" ? t.move : t.add;
  return (
    <Drawer open={sheetOpen} onOpenChange={(open) => !open && closeSheet()} direction={desktop ? "right" : "bottom"}>
      <DrawerContent className="text-[15px] data-[vaul-drawer-direction=bottom]:max-h-[94dvh] data-[vaul-drawer-direction=bottom]:rounded-t-[28px]">
        <DrawerHeader className="px-5 pb-3 text-left group-data-[vaul-drawer-direction=bottom]/drawer-content:text-left">
          <DrawerTitle className="text-xl font-bold">{text.title}</DrawerTitle>
          <DrawerDescription className="sr-only">{text.description}</DrawerDescription>
        </DrawerHeader>
        {sheet?.kind === "move" && <MoveMoneyForm initialTo={sheet.to} />}
        {sheet && sheet.kind !== "move" && <AddRecordForm initialType={sheet.kind} />}
      </DrawerContent>
    </Drawer>
  );
}
