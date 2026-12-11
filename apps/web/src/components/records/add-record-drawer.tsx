"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACCOUNTS, ENVELOPES, type RecordType } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const TYPES: { value: RecordType; label: string }[] = [
  { value: "expense", label: "Cheltuială" },
  { value: "income", label: "Venit" },
  { value: "transfer", label: "Transfer" },
];

/** Quick add: amount, envelope, account. Mockup only: nothing is saved yet. */
export function AddRecordDrawer({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<RecordType>("expense");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    toast("Machetă: înregistrarea nu se salvează încă.");
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        {trigger ?? (
          <Button size="sm">
            <Plus /> Adaugă
          </Button>
        )}
      </DrawerTrigger>
      <DrawerContent>
        <form onSubmit={submit} className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle>Înregistrare nouă</DrawerTitle>
            <DrawerDescription>Sumă, buget și cont. Restul e opțional.</DrawerDescription>
          </DrawerHeader>

          <div className="space-y-4 px-4">
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1" role="radiogroup" aria-label="Tip">
              {TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  role="radio"
                  aria-checked={type === t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    "rounded-md py-1.5 text-sm text-muted-foreground",
                    type === t.value && "bg-background font-medium text-foreground shadow-sm",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Sumă (DKK)</Label>
              <Input id="amount" inputMode="decimal" placeholder="0,00" autoFocus className="h-12 text-2xl tabular-nums" />
            </div>

            {type === "expense" && (
              <div className="space-y-2">
                <Label>Buget</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Alege bugetul" />
                  </SelectTrigger>
                  <SelectContent>
                    {ENVELOPES.map((e) =>
                      e.children ? (
                        <SelectGroup key={e.id}>
                          <SelectLabel>{e.name}</SelectLabel>
                          {e.children.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      ) : (
                        <SelectItem key={e.id} value={e.id}>
                          {e.name}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className={cn("grid gap-4", type === "transfer" && "grid-cols-2")}>
              <AccountSelect label={type === "transfer" ? "Din contul" : "Cont"} defaultValue="lunar" />
              {type === "transfer" && <AccountSelect label="În contul" defaultValue="revolut-dkk" />}
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Notă</Label>
              <Input id="note" placeholder="ex. Lidl" />
            </div>
          </div>

          <DrawerFooter>
            <Button type="submit">Salvează</Button>
            <DrawerClose asChild>
              <Button variant="outline">Renunță</Button>
            </DrawerClose>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}

function AccountSelect({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select defaultValue={defaultValue}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ACCOUNTS.filter((a) => a.kind !== "investment").map((a) => (
            <SelectItem key={a.id} value={a.id}>
              {a.name} · {a.currency}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
