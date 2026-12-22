---
name: mit-wallet-building-ui
description: Use when building, restyling or reviewing any page, screen, component or layout in mit-wallet's apps/web, adding shadcn components, or formatting amounts, dates and UI text or translations.
---

# Building UI

## Defaults to override

- **Mobile first.** Design and check every screen at 390 px before desktop. On phones the bottom tab bar (`BottomNav`) is the navigation; from `md` up the left `SideNav` takes over. Leave `pb-24` on mobile content so the tab bar never covers it, and respect `env(safe-area-inset-*)`.
- **Shadcn first.** Use `pnpm dlx shadcn@latest add <component>` (run in `apps/web`) before writing a component by hand. The style is `radix-vega` with the neutral base, so keep `components.json` as it is.
- **Semantic tokens only**: `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-muted`, `text-destructive`, `text-info`, `bg-chart-1`…`bg-chart-6`. No raw palette colours (`text-gray-500`, `bg-blue-100`). Dark mode comes from the tokens.
- **The look is "A. Night"** (decision of 2026-12-22): near-black ground, `bg-card` widgets without borders, `bg-primary` blue for the hero card and main action. Dark is the only theme; `<html>` carries `dark`.
- **Colour carries meaning.** `bg-chart-1`…`6` identify budgets, only through `BudgetIcon` and `budgetColor`. `text-info` means over this month; `text-destructive` means over the consolidated budget. Always pair them with `StatusIcon`.
- **English UI copy, never hard-coded.** Every user-facing string goes through the i18n catalog so other languages (Romanian first) can be added later. Write labels as short nouns: "Budgets", "Records", "Remaining". Budget and category names are user data, not UI copy.
- **Pages stay Server Components.** Put interactivity in small `"use client"` children. Mutations go through Server Actions next to the route (`actions.ts`), as in `app/login/`.
- **Data access** happens on the server through `@/lib/supabase/server` (`createClient()` per request). The browser client is only for realtime or client-only needs.

## Layout

- The authenticated shell is `src/app/(app)/layout.tsx`: `SideNav`, `main` and `BottomNav` (with the add button in the middle). There is no top bar; each page has its own `PageHeader`. New authenticated pages go under `src/app/(app)/<route>/page.tsx`, and their nav entry goes in `src/components/layout/nav-items.ts`.
- Every page starts with `<PageHeader title action />` from `@/components/layout/page-header`.
- Spacing: `space-y-3` between widgets, `gap-3` in grids, widgets `rounded-3xl bg-card p-4`, buttons `rounded-full` and at least 44 px high. Form controls use 16 px text so phones do not zoom.
- Feature components go in `src/components/<feature>/` and mock data in `src/lib/mock-data.ts`. Never put mock data inline in pages.

## Money and dates

- Amounts arrive as minor units with a currency. Format them with `formatMoney` from `@/lib/format` ("22.810,38 kr.", "5.280 kr."), and read typed amounts with `parseAmount` from the engine. Never format floats you computed yourself.
- Right-align amounts. Do not use `tabular-nums`: in Schibsted Grotesk it also widens dots and spaces. Overspending follows the colour rule above. Positive amounts stay `text-foreground`, without green.
- Format dates and numbers with the user's locale from their settings, never a hard-coded one. Until settings exist, the defaults are English dates ("9 Dec 2026", "February 2026") and DKK amounts.

## Patterns

Budget row: name with status icon, this month, consolidated. See `Row` in `src/components/budgets/budgets-view.tsx`. Status and amounts come from `lineBalance` in the engine.

Every text comes from the catalog: `import { t } from "@/lib/i18n"`, with the texts in `src/lib/i18n/en.ts`.

Empty state: an icon, one line of text, one action.

```tsx
<div className="flex flex-col items-center py-16 text-center">
  <Icon className="mb-3 size-10 text-muted-foreground" />
  <p className="text-sm font-medium">{title}</p>
  <p className="mt-1 text-xs text-muted-foreground">{description}</p>
  {action}
</div>
```

Add and edit forms open in `RecordSheet`: one `Drawer` (vaul), from the bottom on phones and from the right on desktop.

## Checking your work

Render the page and look at it at phone width. With headless Chrome, `--window-size=500,900` is the narrowest that renders faithfully, because a 390 px window gets cropped. Check for horizontal overflow, the tab bar covering content, and diacritics.
