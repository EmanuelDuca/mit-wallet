import type { ReactNode } from "react";

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-4 px-1 pb-4">
      <h1 className="text-[28px] leading-tight font-bold tracking-tight">{title}</h1>
      {action}
    </div>
  );
}

export function MonthPill({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-card px-4 py-2.5 text-[15px] font-semibold">{children}</span>;
}
