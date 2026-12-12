"use client";

import { ChevronLeft, ChevronRight, MousePointerClick } from "lucide-react";
import { useState } from "react";
import { Amount } from "@/components/money/amount";
import type { SpendNode } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/** Categorical hues in fixed order (see globals.css). Colour follows the entity's position, never its rank. */
const HUES = [1, 2, 3, 4, 5, 6].map((n) => `var(--chart-${n})`);
const MAX_SLICES = HUES.length;

const SIZE = 200;
const R_OUTER = 96;
const R_INNER = 64;

type Slice = SpendNode & { color: string };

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

const pct = (part: number, total: number) => (total > 0 ? `${Math.round((part / total) * 100)}%` : "");

type PanelProps = {
  node: SpendNode;
  slices: Slice[];
  /** The slice opened on the right; the others are dimmed. */
  activeId?: string | null;
  hoverId: string | null;
  onHover: (id: string | null) => void;
  onPick: (s: Slice) => void;
};

function Ring({ node, slices, activeId, hoverId, onHover, onPick }: PanelProps) {
  const total = node.spent;
  const focus = slices.find((s) => s.id === hoverId) ?? slices.find((s) => s.id === activeId);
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
  const dimmed = (id: string) => (hoverId ? hoverId !== id : activeId ? activeId !== id : false);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-56">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full" role="img" aria-label={`Cheltuieli: ${node.name}`}>
        {arcs.length === 0 && (
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={(R_OUTER + R_INNER) / 2}
            fill="none"
            strokeWidth={R_OUTER - R_INNER}
            className="stroke-muted"
          />
        )}
        {arcs.map(({ s, d }) => (
          <path
            key={s.id}
            d={d}
            fill={s.color}
            stroke="var(--background)"
            strokeWidth={2}
            strokeLinejoin="round"
            opacity={dimmed(s.id) ? 0.3 : 1}
            className="cursor-pointer transition-opacity"
            onPointerEnter={(e) => e.pointerType === "mouse" && onHover(s.id)}
            onPointerLeave={() => onHover(null)}
            onClick={() => onPick(s)}
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[22%] text-center">
        <p className="line-clamp-2 text-[10px] leading-tight text-muted-foreground sm:text-xs">
          {focus ? focus.name : node.name}
        </p>
        <Amount value={focus ? focus.spent : total} className="text-xs font-semibold sm:text-base" />
        {focus && <p className="text-[10px] text-muted-foreground sm:text-xs">{pct(focus.spent, total)}</p>}
      </div>
    </div>
  );
}

function Legend({ node, slices, activeId, hoverId, onHover, onPick }: PanelProps) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-muted-foreground">{node.name}</p>
      <ul className="divide-y">
        {slices.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onPick(s)}
              onPointerEnter={(e) => e.pointerType === "mouse" && onHover(s.id)}
              onPointerLeave={() => onHover(null)}
              aria-pressed={activeId === s.id}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-1 py-2.5 text-left text-sm hover:bg-muted/50",
                activeId === s.id && "bg-muted",
                s.spent === 0 && "text-muted-foreground",
                hoverId === s.id && "bg-muted/50",
              )}
            >
              <span className="size-3 shrink-0 rounded-sm" style={{ background: s.color }} aria-hidden />
              <span className="min-w-0 flex-1 truncate">{s.name}</span>
              <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                {pct(s.spent, node.spent)}
              </span>
              <Amount value={s.spent} className="shrink-0 text-right font-medium" />
              <ChevronRight
                className={cn("size-4 shrink-0 text-muted-foreground", s.children.length === 0 && "invisible")}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Where the month's money went. The left ring is the current level; tapping a slice
 * opens what it is made of in a second ring on the right. Tapping a slice on the right
 * moves one level deeper: budgets → sub-budgets → categories.
 */
export function SpendingDonut({ tree }: { tree: SpendNode }) {
  const [path, setPath] = useState<SpendNode[]>([tree]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const node = path[path.length - 1]!;
  const slices = toSlices(node);
  const opened = slices.find((s) => s.id === openId && s.children.length > 0);
  const openedSlices = opened ? toSlices(opened) : [];

  const pickLeft = (s: Slice) => {
    setHoverId(null);
    setOpenId((cur) => (cur === s.id || s.children.length === 0 ? null : s.id));
  };
  const pickRight = (s: Slice) => {
    setHoverId(null);
    if (!opened || s.children.length === 0) return;
    setPath((p) => [...p, opened]);
    setOpenId(s.id);
  };
  const goTo = (depth: number) => {
    setOpenId(path[depth + 1]?.id ?? null);
    setPath(path.slice(0, depth + 1));
  };

  const left = { node, slices, activeId: opened?.id, hoverId, onHover: setHoverId, onPick: pickLeft };
  const right = opened && { node: opened, slices: openedSlices, hoverId, onHover: setHoverId, onPick: pickRight };

  return (
    <div className="space-y-4">
      <nav aria-label="Nivel" className="flex min-h-8 flex-wrap items-center gap-1 text-sm">
        {path.length > 1 && (
          <button
            type="button"
            onClick={() => goTo(path.length - 2)}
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
              <button type="button" className="text-muted-foreground hover:underline" onClick={() => goTo(i)}>
                {p.name}
              </button>
            ) : (
              <span className="font-medium">{p.name}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="grid grid-cols-2 items-center gap-3 md:gap-6">
        <Ring {...left} />
        {right ? (
          <Ring {...right} />
        ) : (
          <div className="mx-auto flex aspect-square w-full max-w-56 flex-col items-center justify-center rounded-full border border-dashed p-6 text-center">
            <MousePointerClick className="mb-2 size-5 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Apasă pe o felie ca să vezi din ce e făcută</p>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <Legend {...left} />
        {right && <Legend {...right} />}
      </div>
    </div>
  );
}
