# De Club — Noordkaap 2026

Onze 14-daagse roadtrip naar het noordelijkste punt van Europa, met de Peugeot 205. Juni 2026.

**Route:** Appelscha → Hamburg → Stockholm → Nordkapp → Tromsø → Andenes (walvissen!) → Lofoten → Trollstigen → Geiranger → Lysebotn → Hirtshals → thuis.

## Wat zit er in de app

- **Home** — overzicht met alle 14 dagen als cards met foto's
- **Dag-views** — per dag: foto, route, highlights, slapen (camping én hotel), eten (budget én uitpakken), tankstations, tips
- **De 205 technisch handboek** — pre-trip checklist, gereedschapslijst, 10 pech-scenario's met diagnose + fix, SOS-nummers
- **Noodcontacten** — gedeeld voor de hele club, iedereen vult z'n eigen gegevens in
- **Checklist & paklijst** — met vinkjes en voortgangsbalk, opgeslagen op je telefoon
- **Budget-overzicht** — per categorie

---

## Installatie (eerste keer)

### Wat je nodig hebt
1. **Node.js** op je computer — [nodejs.org](https://nodejs.org) (LTS-versie)
2. **GitHub account** — [github.com](https://github.com)
3. **Vercel account** — [vercel.com](https://vercel.com) (inloggen met GitHub)

### Stap 1 — Lokaal draaien

Open een terminal in deze map en typ:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Je ziet de app.

---

## Op GitHub zetten

1. Ga naar [github.com/new](https://github.com/new)
2. Repository naam: `noordkaap-2026` (of wat je wilt)
3. Kies **Private** of **Public** naar wens
4. **NIET** README/gitignore/license aanvinken (hebben we al)
5. Klik **Create repository**
6. In je terminal, in de app-map:

```bash
git init
git add .
git commit -m "eerste versie"
git branch -M main
git remote add origin https://github.com/JOUWNAAM/noordkaap-2026.git
git push -u origin main
```

Vervang `JOUWNAAM` door je GitHub gebruikersnaam.

---

## Op Vercel zetten

1. Ga naar [vercel.com/new](https://vercel.com/new)
2. Klik **Import** naast je `noordkaap-2026` repository
3. Alle instellingen standaard laten, klik **Deploy**
4. Na ~1 minuut staat de site live op `noordkaap-2026.vercel.app` (of een vergelijkbare URL)

Elke keer dat je `git push` doet, deployt Vercel automatisch opnieuw.

---

## Noodcontacten gedeeld maken (Vercel KV)

**Zonder KV:** Noodcontacten werken wel, maar worden alleen lokaal op elke telefoon opgeslagen. Niet gedeeld tussen clubleden.

**Met KV:** Alle clubleden zien elkaars contacten. Wanneer iemand z'n gegevens bijwerkt, ziet iedereen de update.

### KV instellen (eenmalig, ~3 minuten)

1. In Vercel dashboard, open je project
2. Klik **Storage** tab bovenin
3. Klik **Create Database** → kies **KV** (Redis) → **Continue**
4. Naam: `noordkaap-kv` → klik **Create**
5. Vercel vraagt **Connect to Project** → kies je project → **Connect**
6. Vercel voegt automatisch de env vars toe (`KV_REST_API_URL` en `KV_REST_API_TOKEN`)
7. Ga naar **Deployments** → klik op de laatste deployment → **Redeploy**

Klaar! De noodcontacten worden nu gedeeld tussen alle clubleden.

> **Kosten:** Vercel KV heeft een gratis tier van 30.000 commands per maand. Voor een club van 10 mensen die af en toe hun contacten bijwerken = ruim voldoende.

---

## Foto's veranderen

In `data/days.ts` staat per dag een Unsplash-URL onder `image`. Vervang door eigen foto's:

**Optie 1 — Andere Unsplash foto:**
Zoek op [unsplash.com](https://unsplash.com) → klik foto → rechtermuisknop op "Download free" → "Copy link". Plak als nieuwe URL.

**Optie 2 — Eigen foto:**
1. Zet foto in `public/photos/` (bv. `public/photos/dag1.jpg`)
2. Gebruik in `days.ts`: `image: "/photos/dag1.jpg"`

---

## Reisdata aanpassen

Alle inhoud staat in de `data/` map:

- `data/days.ts` — de 14 dagen (route, slapen, eten, tips, foto's)
- `data/info.ts` — paklijst, documenten, budget
- `data/peugeot.ts` — technisch handboek, pech-scenario's

Open deze bestanden in een code-editor (VS Code is gratis), pas aan, sla op. Lokaal refresh je de browser, online doe je `git commit` + `git push`:

```bash
git add .
git commit -m "reisdata bijgewerkt"
git push
```

Binnen 30 seconden staat de nieuwe versie online.

---

## Projectstructuur

```
noordkaap-app/
├── app/
│   ├── page.tsx           # hoofdrouter
│   ├── layout.tsx         # HTML skelet
│   ├── globals.css        # styling + fonts
│   └── api/contacts/      # noodcontacten API
├── components/
│   ├── Home.tsx           # startscherm
│   ├── DayView.tsx        # dag detail
│   ├── PeugeotView.tsx    # 205 handboek
│   ├── ContactsView.tsx   # noodcontacten
│   └── InfoView.tsx       # paklijst + budget
├── data/
│   ├── days.ts            # 14 dagen reisdata
│   ├── info.ts            # paklijst, budget
│   ├── peugeot.ts         # technisch handboek
│   └── contacts-types.ts  # typing voor contacten
└── README.md              # dit bestand
```

---

## Tot aan het einde van Europa
