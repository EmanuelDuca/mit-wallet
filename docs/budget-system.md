# Sistemul de buget (specificația)

Sursa: `CashFlow_2018_2026 (version 1).xlsx`, o foaie pe an. Aplicația trebuie să reproducă cifrele din Excel. Testele din `packages/budget-engine` se construiesc din aceste cifre.

## Ideea

Buget pe „plicuri”, ca bugetele publice: **tot venitul dintr-o lună se împarte pe bugete prin procente**, cheltuielile se iau din bugete, iar ce rămâne într-un buget se **reportează** în luna următoare.

## Venituri (pe surse)

`Salariu`, `Bursa`, `Părinți`, `Alte surse`. Venitul total al lunii e baza pentru alocare.

## Bugetele (2023–2026, DKK)

| Buget | Sub-bugete | Procent tipic 2026 |
|---|---|---|
| 1. Necesități | Chirie, Transport, Cumpărături, Haine (Shopping), Medicină (Proceduri) | 30–50% |
| 2. Educație | — | 2–5% |
| 3. Distracție | — | 3–5% |
| 4. C.E. Cheltuieli (urgențe) | — | 7–10% |
| 5. Donații | Zecime, Daruri, Cadouri | 5–6% |
| 6. Investiții | Backup, Fond de investiții | 25–40% |

Procentele de nivel 1 însumează **100%** în fiecare lună și se schimbă de la o lună la alta. În aplicație: un **șablon implicit**, ajustabil pe lună.

## Reguli speciale (din formulele Excel)

- **Sub-bugetele Necesități:** procente din bugetul Necesități. **Chirie = 100% − suma celorlalte sub-bugete** (Chirie ia restul).
  - Ianuarie–februarie 2026: celelalte sub-bugete se calculau din (Necesități − Chirie). Din martie, direct din Necesități.
- **Zecime** = 10% × (venit total − bursă − 6000). În unele luni e o sumă fixă manuală (de exemplu 1000). **Daruri** = procentul său × venit − Zecime.
- **Investiții** = Backup + Fond de investiții (procente din venit).

## Pe lună: Buget / Cheltuit / Rămas

Pentru fiecare buget și sub-buget: `Rămas = Buget alocat − Cheltuit`. Poate fi negativ (depășire).

## „Banii în Buget”: soldul reportat

`Sold(lună) = Sold(luna precedentă) + Rămas(lună) ± transferuri manuale`.
Transferurile între bugete sunt manuale (de exemplu `+3000` la Chirie, `−3000` la Haine) și trebuie înregistrate explicit, cu sumă și motiv.

## „Structura banilor”: reconciliere

Unde stau fizic banii: **Lunar**, **Revolut**, **Cash** (DKK), **MDL** (Moldova), **investiții în USD**. Suma soldurilor din bugete trebuie să fie egală cu suma banilor din conturi. Diferența e o eroare de înregistrare de investigat.

## Valute

- **DKK** = valuta principală (din 2023). 2018, 2019, 2021, 2022: MDL. 2020: RON.
- USD: pentru investiții și raportarea capitalului, cu **curs lunar** introdus manual (`Dolari/DKK`).
- În aplicație: sume în unități minore (øre), fiecare cu codul valutei, plus cursul folosit la conversie.

## Cifre de referință (pentru teste golden)

Februarie 2026: venit **22 810,38 DKK**, procente Necesități 50 · Educație 5 · Distracție 4 · C.E. 10 · Donații 6 · Investiții 25 →
Necesități 11 405,19 · Educație 1 140,519 · Distracție 912,4152 · C.E. 2 281,038 · Donații 1 368,6228 · Investiții 5 702,595.

## Categoriile din Wallet → bugete

Exportul BudgetBakers Wallet (`wallet_records.xlsx`, doar local, nu se pune în repo) are ~2 500 de înregistrări din 2023 până în 2026. Câmpurile sunt `account, category, currency, amount, type, payment_type, note, date, transfer, payee, labels`.

Conturi: Revolut-DKK, Lunar, MDL-Cash, Victoriabank (MDL), Revolut-Travel, Cash, Datornici. Valute: DKK și MDL.

Fiecare categorie trage dintr-un singur sub-buget. Confirmat de proprietar pe 2026-12-11:

| Sub-buget | Categorii Wallet |
|---|---|
| Chirie (cheltuieli pe casă) | Rent, Housing, House, Energy/Utilities, Phone |
| Transport | Public transport, Transport, Transportation, Taxi, Car |
| Cumpărături | Cumparaturi, Magazin, Groceries, Food, Cantina/Restaurant, Subscription |
| Haine | Shopping |
| Medicină (și frumusețe) | Health, Health care, Drug-store, Frezerie, Wellness/beauty |
| Educație | Education, Advisory (IDA) |
| Distracție | Distractii, Travel, Long trip, Holiday/trips, Bar/cafe, Life events |
| C.E. Cheltuieli | Altele, Others, Charges/Fees, Unknown expense, Maintenance |
| Zecime | Zecime, Donation, Charity |
| Daruri | Daruri |
| Cadouri | Gifts, Gifts/joy |
| Backup | Savings |
| Fond de investiții | Investment(s), Financial investments, Realty (investiții în apartament) |

`Transfer, withdraw` înseamnă transfer între conturi, nu cheltuială. `Salary` și `Income` sunt venituri. `SU` e bursa (SU), tot venit: sursa `Bursa`, care contează la Zecime. Categoria `C.E.Cheltuieli` din Wallet merge la bugetul C.E. Cheltuieli. Importul (felia 4) folosește această mapare.
