# CropConnect — AI Harvest-to-Market Coordination Platform

**Tagline:** Plan Smarter. Harvest Together. Sell Better.  
**Category:** Agriculture / Agritech (Bangladesh)  
**Target SDG:** UN SDG 2, Target 2.3 — Improving productivity and incomes of small-scale food producers

> **Frontend Preview Notice:**  
> This repository currently contains the static frontend application and simulated demonstration datasets. Backend services, database persistence, authentication, and live AI inference engines are not included in this build.

---

## 1. Product Overview

CropConnect is an AI-first harvest-to-market coordination web platform designed for smallholder vegetable farmers, wholesale buyers, retail procurement teams, agricultural equipment owners, and local cooperatives in Bangladesh.

**Core Product Message:**  
*"CropConnect does not just help farmers find buyers. It aims to help them coordinate the entire journey from harvest planning to a better-informed selling decision."*

---

## 2. The Bangladesh-Specific Problem & Proposed Solution

Smallholder farmers in Bangladesh make interconnected harvest decisions with incomplete visibility:
- When should perishable crops (such as tomatoes in Gazipur) be harvested?
- Will a buyer and pickup slot actually be ready on harvest morning?
- After deducting crate labor, local haulage, and transport fees, does a higher quoted price still yield more net cash?
- Can neighboring small farms combine produce (`500 + 350 + 450 = 1,300 kg`) to meet a `1,200 kg` wholesale buyer threshold?

**AI-First Differentiation:**  
Instead of acting like a plain produce listing marketplace, CropConnect demonstrates a four-part coordination intelligence experience (`Harvest Intelligence + FairPrice & Net Return + Group Selling + Equipment Coordination`) with transparent expense math and explicit uncertainty flags.

---

## 3. User Roles

1. **Smallholder Farmers** (`/demo/farmer`, `/demo/harvest`, `/demo/plans`)
2. **Wholesale Buyers & Retail Procurement Teams** (`/marketplace`, `/demo/buyer`)
3. **Agricultural Equipment & Transport Owners** (`/demo/equipment`)
4. **Local Cooperatives & Aggregators** (`/demo/cooperative`)

---

## 4. Frontend Technology Stack

- **Framework:** Next.js `16.5.0` (App Router) configured with `output: "export"` and `images: { unoptimized: true }`
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`#176B3A` primary green, `#103B2A` deep forest, `#65A66F` leaf green, `#F7F9F5` canvas, `#D9A441` harvest gold, `#173326` dark text)
- **Icons & Charts:** `lucide-react`, `recharts`
- **Motion:** `framer-motion` (restrained, honoring `prefers-reduced-motion`)
- **State:** React Context (`src/context/DemoContext.tsx`) + static local JSON/TypeScript fixtures

---

## 5. Installation & Static Deployment

Prerequisites: **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Validation & Static Export Build

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` outputs a pure static site to `out/`, ready for deployment on Vercel, Netlify, Cloudflare Pages, or GitHub Pages without a server runtime.

---

## 6. Complete Route Map

| Route | Description |
| :--- | :--- |
| `/` | Product landing page: hero, coordination problem, 4-part AI system, harvest journey, Plan A/B preview, group selling, equipment, target users, and role portals |
| `/login` | Unified Role Selection page (`Farmer`, `Equipment Owner`, `Marketplace Customer`) |
| `/login/farmer` | Simulated Farmer demo login → `/dashboard/farmer` |
| `/login/equipment-owner` | Simulated Equipment Owner demo login → `/dashboard/equipment-owner` |
| `/login/customer` | Simulated Marketplace Customer demo login → `/dashboard/customer` |
| `/dashboard/farmer` | Role-based Farmer Dashboard (My Farm, Harvest Planner, AI Preview, FairPrice, Produce Listing, Buyer Offers, Equipment Booking, Notifications, Profile) |
| `/dashboard/equipment-owner` | Role-based Equipment Owner Dashboard (My Equipment, Add/Edit Demo Forms, Calendar, Booking Requests, History, Hypothetical Earnings, Profile) |
| `/dashboard/customer` | Role-based Marketplace Customer Dashboard (Browse, Search, Crop & 64-District Filters, Saved Products, Offer Submission, Order History, Profile) |
| `/demo/judge` | **90-Second Guided Product Walkthrough**: 6-scene walkthrough (`Problem → Harvest Plan → Explainable AI → Compare Plans → Group Selling → Coordinate & Next Steps`) |
| `/demo/ai-intelligence` | **AI Intelligence Center**: Modules A–D (Harvest Timeline, FairPrice Net Return, Group Selling Network, Equipment Slots) + Explainable AI & Planned Architecture |
| `/demo/farmer` | Standalone Farmer Workspace preview |
| `/demo/harvest` | 4-step Harvest Planner using full 64-district `BangladeshLocationSelector` + validation |
| `/demo/plans` | Plan A (`BDT 14,700` net) vs Plan B (`BDT 14,000` net) comparison, `BDT 700` difference, Recharts chart, expandable evidence |
| `/marketplace` | Interactive produce marketplace with crop search, division/district filters, detail modal, and simulated buyer offer form |
| `/demo/buyer` | Buyer demand & sample offer simulation across crops and districts |
| `/demo/equipment` | Equipment owner workspace & scheduling (Tractor, Pump, Harvester, Mini-Pickup) with service area selector & booking modal |
| `/demo/cooperative` | Cooperative cluster coordination preview (`500 + 350 + 450 = 1,300 kg` vs `1,200 kg` buyer demand) |
| `/how-it-works` | Stakeholder journeys, timeline diagram, and planned AI capabilities |

---

## 7. Guided Walkthrough

1. Click **Guided Demo** in the header (or visit `/demo/judge`).
2. Step manually through Scenes 1–6 using **Next Step** / **Back** or jump directly between scenes.
3. Click **Reset Demo** at any time to restore the initial Gazipur `500 kg` tomato scenario.

---

## 8. Fictional Datasets & Bangladesh Location Attribution

- **Fictional Scenarios (`src/data/demo-*.ts`):** Gazipur sample farmer (`Md. Rafiqul Islam`, Sreepur), Plan A (`BDT 35/kg`, `BDT 17,500` gross, `BDT 2,800` expenses, `BDT 14,700` net) vs Plan B (`BDT 31/kg`, `BDT 15,500` gross, `BDT 1,500` expenses, `BDT 14,000` net), cluster farmers (`500 + 350 + 450 = 1,300 kg`), buyer demands, marketplace listings, and equipment calendars. Every AI preview displays `"AI Feature Preview — Simulated Data, No Live AI"`.
- **Bangladesh Administrative Dataset (`src/data/bangladesh/`):**
  - Source: [`nuhil/bangladesh-geocode`](https://github.com/nuhil/bangladesh-geocode) (MIT License), built from **Bangladesh Bureau of Statistics (BBS)** / **UN OCHA HDX COD-AB** boundaries (CC BY-IGO, snapshot retrieved `2026-11-11`).
  - Verified Counts: **8 Divisions**, **64 Districts**, **495 Upazilas**, **12 City Corporations**, **4,540 Unions** (0 orphan records, 100% unique IDs and bilingual English/Bangla labels; `unions.json` is dynamically imported only when an upazila is selected to keep the initial bundle lightweight).
  - Genuine Coverage Gaps Reported: 6 newer upazilas (`Guimara`, `Naldanga`, `Eidgaon`, `Madhyanagar`, `Dasar`, `Shayestaganj`) and the 12 urban City Corporations do not have union records in `unions.json`; `BangladeshLocationSelector` handles these cleanly via manual ward/area entry.

---

## 9. Asset Credits, AI Tooling & Roadmap

- **Local Images (`public/images/*.jpg`):** AI-generated illustrative agricultural visuals created specifically for this product preview; no unverified external stock URLs are used.
- **Icons:** `lucide-react` (ISC License).
- **Planned Backend & AI Roadmap:** See [`docs/future-ai-architecture.md`](./docs/future-ai-architecture.md) for the planned server-side solver, deterministic constraint filters, and grounded Bangla/English explanation architecture.

---

## 10. Known Limitations

- Client-side React Context state resets upon full page reload.
- Market prices, buyer offers, cooperative clusters, and unit economics are illustrative fixtures; field validation in Gazipur is pending.
