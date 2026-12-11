"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Amount } from "@/components/money/amount";
import type { SpendNode } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/** Categorical hues in fixed order (see globals.css). Colour follows the entity's position, never its rank. */
const HUES = [1, 2, 3, 4, 5, 6].map((n) => `var(--chart-${n})`);
const MAX_SLICES = HUES.length;

const SIZE = 200;
const R_OUTER = 96;
const R_INNER = 66;

function point(r: number, angle: number) {
  return [SIZE / 2 + r * Math.sin(angle), SIZE / 2 - r * Math.cos(angle)] as const;
}

function arcPath(start: number, end: number) {
  // A full circle can't be drawn as one arc: stop just short of it.
  const sweep = Math.min(end - start, Math.PI * 2 - 1e-4);
  const e = start + sweep;
  const large = sweep > Math.PI ? 1 : 0;
  const [x1, y1] = point(R_OUTER, start);
  const [x2, y2] = point(R_OUTER, e);
  const [x3, y3] = point(R_INNER, e);
  const [x4, y4] = point(R_INNER, start);
  return `M${x1} ${y1}A${R_OUTER} ${R_OUTER} 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A${R_INNER} ${R_INNER} 0 ${large} 0 ${x4} ${y4}Z`;
}

type Slice = SpendNode & { color: string };

/** Keeps the definition order; past six parts the smallest fold into "Altele". */
function toSlices(node: SpendNode): Slice[] {
  let parts = node.children;
  if (parts.length > MAX_SLICES) {
    const keep = new Set([...parts].sort((a, b) => b.spent - a.spent).slice(0, MAX_SLICES - 1).map((p) => p.id));
    const rest = parts.filter((p) => !keep.has(p.id));
    parts = [
      ...parts.filter((p) => keep.has(p.id)),
      { id: `${node.id}:other`, name: "Altele", spent: rest.reduce((s, p) => s + p.spent, 0), children: [] },
    ];
  }
  return parts.map((p, i) => ({ ...p, color: HUES[i]! }));
}

/**
 * Where the month's money went, as a ring you can drill into:
 * budgets → sub-budgets → categories.
 */
export function SpendingDonut({ tree }: { tree: SpendNode }) {
  const [path, setPath] = useState<SpendNode[]>([tree]);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const node = path[path.length - 1]!;
  const slices = toSlices(node);
  const total = node.spent;
  const hovered = slices.find((s) => s.id === hoverId);

  const open = (s: SpendNode) => {
    if (s.children.length === 0) return;
    setPath((p) => [...p, s]);
    setHoverId(null);
  };

  let angle = 0;
  const arcs = total
    ? slices
        .filter((s) => s.spent > 0)
        .map((s) => {
          const start = angle;
          angle += (s.spent / total) * Math.PI * 2;
          return { s, d: arcPath(start, angle) };
        })
    : [];

  return (
    <div className="space-y-4">
      <nav aria-label="Nivel" className="flex min-h-8 flex-wrap items-center gap-1 text-sm">
        {path.length > 1 && (
          <button
            type="button"
            onClick={() => setPath((p) => p.slice(0, -1))}
            className="-ml-1 flex size-8 items-center justify-center rounded-md hover:bg-muted"
            aria-label="Înapoi"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
        {path.map((p, i) => (
          <span key={p.id} className="flex items-center gap-1">
            {i > 0 && <span className="text-muted-foreground">›</span>}
            {i < path.length - 1 ? (
              <button type="button" className="text-muted-foreground hover:underline" onClick={() => setPath(path.slice(0, i + 1))}>
                {p.name}
              </button>
            ) : (
              <span className="font-medium">{p.name}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="relative mx-auto aspect-square w-full max-w-60">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full" role="img" aria-label={`Cheltuieli: ${node.name}`}>
          {arcs.length === 0 && (
            <circle cx={SIZE / 2} cy={SIZE / 2} r={(R_OUTER + R_INNER) / 2} fill="none" strokeWidth={R_OUTER - R_INNER} className="stroke-muted" />
          )}
          {arcs.map(({ s, d }) => (
            <path
              key={s.id}
              d={d}
              fill={s.color}
              stroke="var(--background)"
              strokeWidth={2}
              strokeLinejoin="round"
              opacity={hoverId && hoverId !== s.id ? 0.35 : 1}
              className={cn("transition-opacity outline-none", s.children.length > 0 && "cursor-pointer")}
              onPointerEnter={() => setHoverId(s.id)}
              onPointerLeave={() => setHoverId(null)}
              onClick={() => open(s)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
          <p className="line-clamp-2 text-xs text-muted-foreground">{hovered ? hovered.name : "Cheltuit"}</p>
          <Amount value={hovered ? hovered.spent : total} className="text-base font-semibold" />
          {hovered && total > 0 && (
            <p className="text-xs text-muted-foreground">{Math.round((hovered.spent / total) * 100)}%</p>
          )}
        </div>
      </div>

      <ul className="divide-y">
        {slices.map((s) => {
          const drillable = s.children.length > 0;
          const Row = drillable ? "button" : "div";
          return (
            <li key={s.id}>
              <Row
                {...(drillable ? { type: "button" as const, onClick: () => open(s) } : {})}
                onPointerEnter={() => setHoverId(s.id)}
                onPointerLeave={() => setHoverId(null)}
                className={cn(
                  "flex w-full items-center gap-3 py-2.5 text-left text-sm",
                  drillable && "hover:bg-muted/50",
                  s.spent === 0 && "text-muted-foreground",
                )}
              >
                <span className="size-3 shrink-0 rounded-sm" style={{ background: s.color }} aria-hidden />
                <span className="min-w-0 flex-1 truncate">{s.name}</span>
                <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                  {total > 0 ? `${Math.round((s.spent / total) * 100)}%` : ""}
                </span>
                <Amount value={s.spent} className="shrink-0 text-right font-medium" />
                <ChevronRight className={cn("size-4 shrink-0 text-muted-foreground", !drillable && "invisible")} />
              </Row>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
