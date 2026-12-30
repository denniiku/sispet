# project_sispet_dazzle — PRD (Product & Project Requirements Document)

- **Project Code:** `project_sispet_dazzle`
- **Calendar Tag Format:** `[project_sispet_dazzle] day1` ~ `[project_sispet_dazzle] day30`
- **Parent Ecosystem Identity:** **sisPet Inc., *sc- sistar company** (`https://sispet.sistarcompany.com` · `https://sistarcompany.com`)
- **Principal / Operating Importer (Indonesia):** **PT. SISTAR Indonesia** (`https://sistarcompany.com/pt-sistar-indonesia/`, Bandung, Indonesia — Director: Mr. Ku Dae Hyun / Denny Ku)
- **Manufacturer (Korea):** **SAJO DONGAONE** (Dangjin Plant, South Korea — 20+ years pet nutrition manufacturing)
- **Target Live Domain:** `https://sispet.sistarcompany.com/dazzle`
- **Related Portals:** `https://sistar-medix.sistarcompany.com` · `https://proposal.sistarcompany.com/sistar-fair` · `https://mgnt.sistarcompany.com`
- **Official B2B Desk:** WhatsApp `081 394 411 002` · Email `sispet@sistarcompany.com`
- **Supported Languages:** English (`EN` — Primary) & Bahasa Indonesia (`ID` — Full Bilingual Parity)

---

## 1. Executive Summary & Core Idea (`ttidddd` Baseline)

`project_sispet_dazzle` standardizes and automates the B2B web portal (`sispet.sistarcompany.com/dazzle`), distributor acquisition pipeline, Rolling Purchase Forecast (RPF) supply model, and nationwide 30-day sell-out execution for **DAZZLE** in Indonesia.

1. **Market Sweet Spot (Indonesia):** Indonesia's pet care market ($3.07B in 2026 estimate, ~9.5% CAGR, ~60% pet food share) is heavily cat-led (74.6% cat food dominance; 85% dry kibble) and concentrated around Java (57% economic core) with rapid outer-island e-commerce growth.
2. **Value Proposition:** 100% Pork-Free Korean functional nutrition (lamb, chicken, and salmon recipes), proven Korean market satisfaction (4.9/5 rating, 92% repurchase benchmark), and highly competitive SRP positioning (Rp 115k–133k/kg target range, ~25–45% below comparable peer imports) paired with direct Korean factory supply.
3. **B2B Portal Purpose:** Operate `sispet.sistarcompany.com/dazzle` strictly as an institutional **Zero Public Price B2B Portal** serving national/regional distributors, retail pet shops, veterinary clinics, grooming salons/breeders, and SISTAR Fair partners—converting traffic into structured SKU/container inquiries rather than single-bag D2C checkout.

---

## 2. `ttidddd` Infrastructure Binding

| Framework Node | Binding for `project_sispet_dazzle` |
| :--- | :--- |
| **Targets** | 5 tracked KPI targets (`T-DAZ-01` ~ `T-DAZ-05`) synced to the Project Google Sheet (`Targets_KPI` tab) |
| **Timeline** | Import quota confirmation & inaugural 20ft FCL shipment window -> Q1 2027 Base Net Price validity (through 31 Mar 2027) -> June 2027 Bekasi Pet Expo Launching Event -> 30-Day Execution Loop |
| **Idea** | 100% Pork-Free Korean functional kibble + 20ft FCL (10-pallet) cost advantage + 3-month Fresh-Batch RPF + AI/B2B co-marketing |
| **Domain** | `https://sispet.sistarcompany.com/dazzle` (Local repo path: `C:\projects\sispet\dazzle`) |
| **DF (Data Factory)** | Automated capture of Smart Inquiry Builder leads (`contact-us.html`), WhatsApp B2B inquiries, distributor RPF sheets, and Shopee/Tokopedia/TikTok category price benchmarks |
| **Drive** | Dedicated Google Drive folder (`*SC Drive / sispet / project_sispet_dazzle`) converging proposals, V4 bilingual agreements, SKU specs, pricing sheets, and `storage/kr-detail/` visuals first -> feeding **Gemini LM (NotebookLM)** and auto-syncing to **Dify Knowledge** |
| **Dashboard** | 4-tab Project Google Sheet exposed via GAS (`clasp`) `doGet()` JSON endpoint to `mgnt.sistarcompany.com/01_projects` & `02_dashboard` |

---

## 3. Nutritional Science & 5-Line SKU Specification

### 3.1 Four Proprietary Nutritional Pillars
1. **DAZZLE Palatability Premix:** 99.15% animal-oil-based palatability engineering delivering 2–4x higher intake rates.
2. **3rd-Gen Synbiotics:** Probiotics + prebiotics engineered for >85% verified digestibility.
3. **Boswellia + MSM Complex:** Dual joint and cartilage protection across daily diets.
4. **60% North American Yucca + 100% Pork-Free:** Stool odor reduction combined with clean lamb, chicken, and salmon proteins suited for Indonesian households.

### 3.2 Standardized Product & Packaging Matrix (18-Month Shelf Life)

| Line Type | Product Name | Commercial & Trial SKUs | Packaging & Pallet Loading Spec | B2B Status |
| :--- | :--- | :--- | :--- | :--- |
| **Dry Core 1** | **DAZZLE CAT Chicken & Salmon** (FLUTD / Urinary Care) | `1.50 Kg` · `15.00 Kg` · `70g` Sample | `1.50 Kg` Zipper Bag (10 EA/box, 36 boxes = 360/pallet) · `15.00 Kg` Air-Valve No Air-Hole (60/pallet) · `70g` (`150 pcs/box = 10.50 Kg`, 36 boxes = 5,400 pcs/pallet) | Active Import Quota / Annex A Core |
| **Dry Core 2** | **DAZZLE DOG Lamb & Rice, Small Breed** (5mm Kibble) | `1.50 Kg` · `15.00 Kg` · `70g` Sample | Same pallet architecture (`360` / `60` / `5,400` per pallet) | Active Import Quota / Annex A Core |
| **Dry Core 3** | **DAZZLE DOG Lamb & Rice** (All-Stage 7mm Kibble) | `1.50 Kg` · `15.00 Kg` · `70g` Sample | Same pallet architecture (`360` / `60` / `5,400` per pallet) | Active Import Quota / Annex A Core |
| **2nd-Gen Soft 1** | **DAZZLE DOG Soft Hand Cook — Tear Stains** | `40g` (`0.04 Kg`) · `800g` (`0.80 Kg`) | `40g` (200 EA/box, 7,200/pallet) · `800g` (`200g x 4` inner packs, 12 EA/box, 432/pallet) | Functional Showcase / Future SKU Expansion (Art. 2.2) |
| **2nd-Gen Soft 2** | **DAZZLE DOG Soft Hand Cook — Bronchi** | `40g` (`0.04 Kg`) · `800g` (`0.80 Kg`) | `40g` (200 EA/box, 7,200/pallet) · `800g` (`200g x 4` inner packs, 12 EA/box, 432/pallet) | Functional Showcase / Future SKU Expansion (Art. 2.2) |

---

## 4. B2B Commercial Model, Container Economics & Governance

### 4.1 Strict Separation: Public Web vs. Confidential B2B Desk
- **Zero Public Price Policy (Public Web):** Never display wholesale net prices, discount percentages, or fixed retail price tags on `sispet.sistarcompany.com/dazzle`. All product cards and detail pages route buyers to the Smart Inquiry Builder (`contact-us.html`), WhatsApp B2B Desk (`081 394 411 002`), or `sispet@sistarcompany.com`.
- **Confidential B2B Commercial Baseline (Internal Proposals & Annex A Agreements Only):**
  - **Price Term & Validity:** **DDP Jakarta Port** (excluding local inland transport from Jakarta Port to distributor warehouse unless agreed in writing), valid through **Q1 2027 (31 March 2027)**.
  - **Annex A Base Net Prices (Dry Core):** `1.50 Kg` = **Rp 109,450 / bag**; `15.00 Kg` = **Rp 949,300 / bag**; `70g` Sample = **Rp 6,050 / pc** (**Rp 907,500 / box** of 150 pcs = `10.50 Kg`).
  - **FX Adjustment Clause:** Review and negotiate in good faith if **IDR/USD fluctuates by ±2% or more** from the agreed signing reference rate.
  - **Payment & Goods Release:** **50% advance** upon Order Confirmation to initiate production; **50% balance** upon arrival at PT. SISTAR Indonesia warehouse. **100% full payment confirmation required prior to warehouse goods release.**

### 4.2 Shipment Scale Economics & 30-Day Nationwide Sell-Out Simulation
- **Option A (1/2 of 20ft Container — Discussion Baseline):** ~4.33–5 pallets, 1,010 commercial bags, 0 free trial samples, base 45% off SRP, 33.7 bags/day target.
- **Option B (Recommended Full 20ft FCL — 10 Pallets):** 2,040 commercial bags + **5,400 pcs of 70g trial samples (1 full pallet)**, up to 50% off SRP + up to 5% RPF promotional support.
  - **30-Day Nationwide Sell-Out Benchmark:** **68 bags/day** (42 Cat + 26 Dog) across 6 regional provinces = **Rp 415.9M monthly net invoice** (Rp 831.8M retail value).
  - **Target Channel Mix:** **70% Offline** (`40%` Pet Shops = 816 bags / 27.2 per day; `15%` Vet Clinics = 306 bags / 10.2 per day; `15%` Breeders & Spas = 306 bags / 10.2 per day) + **30% Online Marketplace** (612 bags / 20.4 per day across Shopee, Tokopedia, TikTok).

### 4.3 Fresh-Batch RPF, Import Permits & All-Inclusive 5% Promo Cap
- **Import Quota Alignment:** Active import permits (`14058/PI.500/F/08/2026` and `14054/PI.500/F/08/2026`, valid through end of January 2027) require timely order confirmation and rolling replenishment planning.
- **3-Month Lead-Time Fresh-Batch RPF:** Order-based manufacturing with zero stale factory stock; minimum 3-month production/delivery lead time governed by mutually agreed Rolling Purchase Forecasts (RPF).
- **All-Inclusive Promotional Cap (Max 5%):** Subject to agreed RPF, PT. SISTAR Indonesia allocates up to **5% of net invoiced value (net of taxes)** in the launch year. All sample allocations (including 70g packs), online campaigns, and the **Bekasi Pet Expo (June 2027)** launch event count inside this 5% cap and require prior written mutual approval.
- **SISTAR Fair & AI Commerce Synergy:** Link eligible RPF partners to `proposal.sistarcompany.com/sistar-fair` programs (Volume-wise Deal, Buy-Back, Zone-Delivery, Loyalty Credit, Korea Business Tour, and SISTAR AI Commerce support).

---

## 5. Portal Audit & Remediation Requirements (`sispet.sistarcompany.com/dazzle`)

1. **Legacy Footer & E-Commerce Clutter Removal:** Strip legacy scraped text (`© 2025, Dazzle Petfoods Korea, Inc.`, `Copyright 2026 © Flatsome Theme`, retail credit-card/payment icons) and remove misplaced `Beauty` business category links.
2. **Unified B2B Contact Routing:** Consolidate split phone numbers (`0857-2218-1825` vs `081 394 411 002`) under the primary sisPet B2B Desk (`081 394 411 002` + `sispet@sistarcompany.com`), or explicitly label secondary regional support only if authorized.
3. **Corporate Hierarchy Alignment:** Maintain consistent attribution across header, hero, catalog, and footer: **sisPet Inc., *sc- sistar company** (Ecosystem Hub) and **PT. SISTAR Indonesia** (Official Principal & Importer in Indonesia, linked to `https://sistarcompany.com/pt-sistar-indonesia/`).
4. **Bilingual (`EN` / `ID`) & Asset Integrity:** Verify all `*.html` and `id__*.html` routes, Smart Inquiry Builder SKU payloads (`1.50 Kg`, `15.00 Kg`, `70g x 150`), `storage/kr-detail/` product imagery, `<link rel="canonical">`, and `/dazzle/sitemap.xml`.

---

## 6. `ppdmcccpp` Operational Deliverable Matrix & Google Sheet Schema

### 6.1 `ppdmcccpp` Scope
- **Pipeline:** Web/WhatsApp Lead -> Smart Inquiry Cart -> GAS Sheet Log -> Offer Sheet / V4 Agreement -> RPF Lock -> DDP Jakarta Port Delivery.
- **Project:** `project_sispet_dazzle` bounded unit under `C:\projects\sispet\dazzle` and `mgnt_sistar`.
- **Development:** Static EN/ID B2B portal + GAS (`clasp`) Lead/RPF/20ft-FCL Simulator & Dashboard JSON API.
- **Management:** 4-tab Google Sheet KPI tracking + `[project_sispet_dazzle] day1`~`day30` Google Calendar sync.
- **Content:** `storage/kr-detail/` localized infographics, Google Flow / Pomelli B2B visuals, Shopee/TikTok co-marketing kits.
- **Curriculum:** 5,400-pack `70g` palatability trial conversion SOP for pet shops & clinical nutritional brief for vet clinics.
- **Platforms:** `sispet.sistarcompany.com/dazzle`, `sispet.sistarcompany.com`, `mgnt.sistarcompany.com`, Indonesian marketplaces.
- **Proposals:** Executive ID/EN 20ft FCL Distribution Proposal, Bilingual Distribution Agreement V4, SISTAR Fair B2B Promo Suite.

### 6.2 Standardized 4-Tab Project Google Sheet (`mgnt.sistarcompany.com/02_dashboard` Backend)
- **`Project_Meta`:** `project_code`, `project_name`, `status`, `phase`, `start_date`, `target_end_date`, `current_day`, `total_days`, `overall_progress_pct`, `automation_pct`, `data_infra_ready`, `owner`, `sheet_url`, `drive_url`, `lm_url`, `domain_url`, `last_updated`
- **`Targets_KPI`:** `target_id` (`T-DAZ-01` Portal Clean-up & QA, `T-DAZ-02` 20ft FCL Order & Quota Execution, `T-DAZ-03` 68 Bags/Day Channel Rollout, `T-DAZ-04` 3-Month RPF & 5% Promo Governance, `T-DAZ-05` Drive-LM-Dify & GAS/Muse/Aside Automation), `category`, `target_title`, `kpi_metric`, `target_value`, `current_value`, `progress_pct`, `due_date`, `status`, `blocker`, `next_action`, `updated_at`
- **`Action_Plan_30D`:** `day_num`, `scheduled_date`, `calendar_title` (`[project_sispet_dazzle] day?`), `category` (`Data Infra` / `Automation` / `ppdmcccpp`), `task_title`, `status`, `linked_target_id`, `calendar_event_id`, `output_drive_url`
- **`Daily_Logs`:** `date`, `day_tag`, `summary`, `linked_target_ids`, `deliverable_link`, `automation_gain`