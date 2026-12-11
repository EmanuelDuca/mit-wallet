---
name: mit-wallet-building-ui
description: Use when building, restyling or reviewing any page, screen, component or layout in mit-wallet's apps/web, adding shadcn components, or formatting amounts, dates and Romanian UI text.
---

# Building UI

## Defaults to override

- **Mobile first.** Design and check every screen at 390 px before desktop. On phones the bottom tab bar (`BottomNav`) is the navigation; from `md` up the left `SideNav` takes over. Leave `pb-24` on mobile content so the tab bar never covers it, and respect `env(safe-area-inset-*)`.
- **Shadcn first.** Use `pnpm dlx shadcn@latest add <component>` (run in `apps/web`) before writing a component by hand. The style is `radix-vega` with the neutral base, so keep `components.json` as it is.
- **Semantic tokens only**: `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-muted`, `text-destructive`, `ring-foreground/10`. No raw palette colours (`text-gray-500`, `bg-blue-100`). Dark mode comes from the tokens.
- **No brand accent colours.** The palette is neutral. The one meaningful colour is `text-destructive` for overspent budgets and negative balances. Charts are the exception: categorical series use `var(--chart-1)` … `var(--chart-6)` in that fixed order (validated for colour blindness, light and dark). Colour follows the item, never its rank; past six parts fold the rest into "Altele". Pair every colour with a name and amount in a list (see `components/analysis/spending-donut.tsx`).
- **Romanian UI copy, English code.** Use correct diacritics (ă â î ș ț). Write labels as short nouns: "Bugete", "Înregistrări", "Rămas".
- **Pages stay Server Components.** Put interactivity in small `"use client"` children. Mutations go through Server Actions next to the route (`actions.ts`), as in `app/login/`.
- **Data access** happens on the server through `@/lib/supabase/server` (`createClient()` per request). The browser client is only for realtime or client-only needs.

## Layout

- The authenticated shell is `src/app/(app)/layout.tsx`: a sticky header (`h-14`), `SideNav`, `main`, and `BottomNav`. New authenticated pages go under `src/app/(app)/<route>/page.tsx`, and their nav entry goes in `src/components/layout/nav-items.ts`.
- Every page starts with `<PageHeader title description action />` from `@/components/layout/page-header`.
- Spacing: `space-y-6` between sections, `gap-4` in grids, cards `rounded-xl`. Stat rows use `grid-cols-2 md:grid-cols-4 gap-4`.
- Feature components go in `src/components/<feature>/` and mock data in `src/lib/mock-data.ts`. Never put mock data inline in pages.

## Money and dates

- Amounts arrive as minor units with a currency. Format them with `Intl.NumberFormat("da-DK", { style: "currency", currency })` (for example "22.810,38 kr."). Never format floats you computed yourself.
- Right-align amounts and use `tabular-nums`. Negative amounts and overspending get `text-destructive`. Positive amounts stay `text-foreground`, without green.
- Dates use the `ro-RO` locale ("9 dec. 2026"). Month names are Romanian ("Februarie 2026").

## Patterns

Budget row: name, spent/allocated, progress, remaining.

```tsx
<div className="space-y-1.5">
  <div className="flex justify-between text-sm">
    <span className="font-medium">{name}</span>
    <span className="tabular-nums text-muted-foreground">{spent} / {allocated}</span>
  </div>
  <Progress value={pct} className="h-2" />
  <p className={cn("text-xs tabular-nums", remaining < 0 ? "text-destructive" : "text-muted-foreground")}>
    {remainingLabel} rămas
  </p>
</div>
```

Empty state: an icon, one line of text, one action.

```tsx
<div className="flex flex-col items-center py-16 text-center">
  <Icon className="mb-3 size-10 text-muted-foreground" />
  <p className="text-sm font-medium">{title}</p>
  <p className="mt-1 text-xs text-muted-foreground">{description}</p>
  {action}
</div>
```

On phones, add and edit forms open in a bottom `Drawer` (vaul). On desktop they open in a right `Sheet`.

## Checking your work

Render the page and look at it at phone width. With headless Chrome, `--window-size=500,900` is the narrowest that renders faithfully, because a 390 px window gets cropped. Check for horizontal overflow, the tab bar covering content, and diacritics.
