# KALoop (UMSKAL EcoMart): Labuan International Campus Circular and Coastal E-Commerce Prototype

**Institution:** Universiti Malaysia Sabah Kampus Antarabangsa Labuan (UMSKAL), Jalan Sungai Pagar, 87000 W.P. Labuan  
**Course:** IE12103 E-Commerce (Semester 1 2026/2027)  
**Faculty:** Faculty of Computing and Informatics (FCI UMSKAL, `HC12` Multimedia and `HC13` Business Computing / E-Commerce)  
**Instructor:** Dr Dinna M.N.  
**Malaysian Socio-Economic Driver (10-10 MySTIE):** Environment and Biodiversity  
**Mapped UN SDGs:** SDG 12 (Responsible Consumption & Production), SDG 13 (Climate Action), SDG 11 (Sustainable Cities & Communities)

---

## 1. Quick Start (Zero Build Step Required)

Open `index.html` directly in any modern browser, or serve locally:

```bash
# Option A: Python static server
python -m http.server 8080

# Option B: Node.js serve
npx serve .
```

---

## 2. UMSKAL-Exclusive Ecosystem Coverage

- **UMSKAL Faculties & Programmes:**
  - **FCI UMSKAL:** `HC12` (Multimedia Technology) & `HC13` (Business Computing / E-Commerce)
  - **FKAL (Fakulti Kewangan Antarabangsa Labuan):** `HE19` (International Finance), `HE20` (International & Offshore Banking), `HE21` (Islamic Finance), `HE22` (International Marketing), `HE23` (International Financial Economics)
- **UMSKAL Residential Colleges:** `Kolej Kediaman Alpha`, `Kolej Kediaman Beta`, and `Kolej Kediaman Mutiara`
- **UMSKAL Smart EcoLocker Pickup Hubs:**
  1. `Menara UMSKAL Lobby EcoLocker`
  2. `Perpustakaan UMSKAL Foyer`
  3. `Dewan Utama (DU) & Podium Atrium`
  4. `Kolej Kediaman Alpha & Beta Hub`
  5. `Kolej Kediaman Mutiara & Anjung Siswa`
- **Coastal Sustainability Context:** `Pantai Sungai Pagar` shoreline plastic & driftwood upcycling along the South China Sea.

---

## 3. File Architecture Overview (Section 4 & Step 5 Viva Reference)

| File | Responsibility |
|---|---|
| `index.html` | Semantic HTML5 single-page storefront with full-viewport UMSKAL scroll-morphing background stage, Menara UMSKAL skyline, sticky navbar, live Sem 1 sustainability ledger, UMSKAL Programme AI Recommender, Marketplace toolbar & grid, Driver/SDG bento showcase, EcoCart drawer, Checkout/Sell modals, and UMSKAL EcoBot AI widget. |
| `styles.css` | Tokenized CSS Custom Properties system (`--ums-navy-*`, `--ums-gold-*`, `--eco-emerald-*`, `--biome-*`) with Light/Dark mode overrides, frosted glassmorphic cards, multi-plane parallax windows, infinite marquee, cursor spotlight sheen, and 3 responsive breakpoints (`1060px`, `768px`, `480px`). |
| `main.js` | Modular vanilla ES6+ logic split into documented modules: (1) 16-item UMSKAL catalog and studio vector SVG generator, (2) `localStorage` persistence, (3) Natural Language Smart Search regex parser, (4) UMSKAL Programme Smart AI Recommender, (5) EcoCart, Carbon Calculator, Promo Engine (`UMSKAL10`, `SISWA5`, `AIBUNDLE10`) and Checkout Receipt generator, (6) Peer to peer UMSKAL Seller Listing form, (7) UMSKAL EcoBot Hybrid AI Concierge (Local NLP intent engine plus optional live `gemini-2.5-flash` REST integration), (8) DOM Event Delegation, (9) 60fps Spatial-Cached Multi-Depth 3D Parallax and Tilt Engine, (10) Live UMSKAL Activity Pulse and Counter Engine, and (11) Continuous 8-Section Multi-Plane Parallax Transition Sky, Horizon and Canvas World Engine. |

---

## 4. Step 6 Free Hosting Deployment Guide

- **GitHub Pages:** Push `index.html`, `styles.css`, `main.js`, and `README.md` to a GitHub repository -> **Settings > Pages > Deploy from branch (`main` / root)**.
- **Netlify / Vercel:** Drag-and-drop the project folder into Netlify Drop (`app.netlify.com/drop`) or import the Git repository in Vercel with Framework Preset = `Other` (static).
