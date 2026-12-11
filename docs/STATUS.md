# Unde am rămas

> Actualizat la finalul fiecărei sesiuni de lucru. Ultima actualizare: **2026-12-11**.

## Pe scurt

**Felia 1 (machete) e în review** pe branch-ul `slice-1-mockups`: Acasă, Bugete, Înregistrări (cu adăugare rapidă), Venit nou → împărțire, Conturi. Totul pe date fictive din `apps/web/src/lib/mock-data.ts`. Nimic nu se salvează încă.

**Următorul pas:** proprietarul verifică PR-ul pe telefon (maparea categoriilor Wallet → bugete e confirmată, în afară de House și Life events). Ajustările se fac pe același branch; după merge urmează felia 2 ([#4](https://github.com/EmanuelDuca/mit-wallet/issues/4)).

## Planul

Board: GitHub → repo `mit-wallet` → tab **Projects** → **Mit Wallet**.

| Felie | Issue | Stare |
|---|---|---|
| 0 — Fundația: monorepo, login, PWA, publicare | [#10](https://github.com/EmanuelDuca/mit-wallet/issues/10) | ✅ Gata |
| 1 — Macheta ecranelor cheie (date fictive) | [#3](https://github.com/EmanuelDuca/mit-wallet/issues/3) | 🔍 În review |
| 2 — Conturi și înregistrări manuale | [#4](https://github.com/EmanuelDuca/mit-wallet/issues/4) | Planificată |
| 3 — Bugete: alocare %, cheltuieli, reportare, transferuri | [#5](https://github.com/EmanuelDuca/mit-wallet/issues/5) | Planificată |
| 4 — Importul istoricului din Excel | [#6](https://github.com/EmanuelDuca/mit-wallet/issues/6) | Planificată |
| 5 — Reconciliere bugete ↔ conturi | [#7](https://github.com/EmanuelDuca/mit-wallet/issues/7) | Planificată |
| 6 — Enable Banking: Lunar + Revolut | [#8](https://github.com/EmanuelDuca/mit-wallet/issues/8) | Planificată |
| 7 — Analize și grafice | [#9](https://github.com/EmanuelDuca/mit-wallet/issues/9) | Planificată |

Numerele issue-urilor nu urmează ordinea feliilor. Folosește tabelul.

## Ce există deja în cod

- `apps/web`: login, layout (bară jos pe telefon, meniu stânga pe desktop). Pe branch-ul feliei 1: machetele tuturor ecranelor pe date fictive.
- `packages/budget-engine`: bani în øre, `allocateIncome` (împărțire procentuală), `convert` (curs valutar), testate.
- `supabase/`: doar configurația locală. **Nu există încă nicio migrare sau tabel.**

## De rezolvat / de reținut

- [ ] Token-ul GitHub (`GITHUB_TOKEN`) nu are permisiunea `project`, deci AI-ul nu poate muta cardurile pe board. Se adaugă din GitHub → Settings → Developer settings → Tokens (classic).
- [ ] Repo-ul e **public**. Pentru o aplicație de finanțe personale e de preferat privat (Settings → Change visibility).
- Excel-ul sursă (`CashFlow_2018_2026 (version 1).xlsx`) e doar local, în `~/Downloads`. **Nu se pune în repo**, fiindcă repo-ul e public.
- Exportul din BudgetBakers Wallet (`wallet_records.xlsx`) e tot doar local, în `~/Downloads`. Se folosește la import în felia 4. **Nu se pune în repo.**

## Cum reîncepi

```bash
cd ~/Repositories/mit-wallet
fnm use            # Node 26
pnpm install
pnpm db:start      # Supabase local (Docker Desktop trebuie să ruleze)
pnpm dev           # http://localhost:3000 — dev@mit-wallet.local / dev-password-123
```

Apoi îi spui lui Claude: „continuăm cu felia X” sau „unde am rămas?”.
