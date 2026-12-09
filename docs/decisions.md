# Decizii

Cele mai noi sus. Fiecare decizie are motivul ei. Schimbă una doar cu un motiv nou.

| Data | Decizie | De ce |
|---|---|---|
| 2026-12-09 | Planificare în **GitHub Issues + Project „Mit Wallet”**, nu ClickUp/Notion | Task-urile stau lângă cod; AI-ul le actualizează cu `gh`; un PR cu „Closes #N” închide task-ul. |
| 2026-12-09 | Supabase cloud în **eu-west-1 (Irlanda)**, funcțiile Vercel în **dub1** | Proiectul exista deja acolo; funcțiile stau lângă bază. |
| 2026-12-09 | Înregistrare publică **oprită**; un singur user, creat manual | Aplicație personală. RLS pe `user_id` rămâne obligatoriu oricum. |
| 2026-12-09 | Next.js **Cache Components oprit** | Toate datele sunt per utilizator și dinamice; caching-ul n-ar aduce nimic și complică fiecare pagină. |
| 2026-12-09 | **Node 26 LTS**, pnpm 10 | Ultima versiune LTS. pnpm 12 există, dar schimbă configurația; nu merită acum. |
| 2026-12-09 | Bani ca **întregi în unități minore** (øre) | Fără erori de rotunjire; împărțirea folosește metoda celui mai mare rest, ca totalul să fie exact. |
| 2026-12-09 | Logica de buget **doar în `packages/budget-engine`** | Testabilă izolat; trecerea pe mobil nativ schimbă doar interfața. |
| 2026-12-09 | **Felii verticale**; Docker doar prin Supabase local | Fiecare funcționalitate merge cap-coadă; Supabase local oferă izolarea fără Docker separat pe funcționalitate. |
| 2026-12-09 | **Web-first: Next.js + PWA**; mobil nativ (Capacitor sau Expo) mai târziu | Fără cont Apple Developer; un singur cod; PWA-ul se instalează pe telefon. |
| 2026-12-09 | Backend **Supabase** (Postgres, Auth, Edge Functions, pg_cron) | Fără server propriu; Enable Banking rulează în Edge Functions cu cheia în secrete. |
| 2026-12-09 | Reconstruit de la zero pe branch-ul `rebuild` (merge în `main` prin #2) | Vechea machetă Next.js nu urma modelul de buget. Codul vechi rămâne în `develop`. |
| 2026-12-09 | Interfața în **română**, codul în **engleză** | Utilizatorul gândește bugetul în română (categoriile din Excel). |
