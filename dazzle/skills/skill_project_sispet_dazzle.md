---
name: project_sispet_dazzle
description: Standardize, maintain, and automate the DAZZLE Indonesia B2B pet nutrition sub-portal (sispet.sistarcompany.com/dazzle), B2B distribution proposals, 20ft FCL & Rolling Purchase Forecast (RPF) simulations, bilingual EN/ID static HTML pages, and @mgnt-project Google Sheet/Drive/Dify workflows under C:\projects\sispet\dazzle for sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia.
---

# project_sispet_dazzle

## Summary

Operate as the dedicated domain, frontend, B2B commercial, and workflow-automation skill for **`project_sispet_dazzle`** (`C:\projects\sispet\dazzle` -> `https://sispet.sistarcompany.com/dazzle`). Enforce **PT. SISTAR Indonesia** and **sisPet Inc., \*sc- sistar company** brand governance, protect confidential B2B pricing via the **Zero Public Price Policy** on all public web assets, keep bilingual (`EN` / `ID`) SKU specifications synchronized, and connect daily execution to the `@mgnt-project` 4-tab Google Sheet, Google Drive, Gemini LM, and Dify Knowledge pipeline.

## When to Use

- Auditing, editing, or deploying HTML, CSS, JS, or `storage/` assets inside `C:\projects\sispet\dazzle` (`sispet.sistarcompany.com/dazzle`).
- Synchronizing English (`*.html`) and Bahasa Indonesia (`id__*.html` or bilingual toggle) copy, SKU specifications, Smart Inquiry Builder (`contact-us.html`) payloads, or SEO/sitemap tags.
- Cleaning up legacy scraped theme artifacts, unifying WhatsApp/email B2B conversion funnels, or linking `/dazzle` with `sispet.sistarcompany.com`, `sistarcompany.com/pt-sistar-indonesia/`, and `proposal.sistarcompany.com/sistar-fair`.
- Drafting offline B2B distribution proposals, 20ft FCL vs. 1/2 container sell-out simulations, Rolling Purchase Forecast (RPF) schedules, or bilingual (`ID`/`EN`) distribution agreement addenda.
- Running `[project_sispet_dazzle] day?` tasks, generating GAS/`clasp` automations, Muse AI / Aside AI browser routines, Flow / Pomelli media prompts, or updating `Targets_KPI` rows for `mgnt.sistarcompany.com/02_dashboard`.

## Non-Negotiable Guardrails

### 1. Public Web vs. Confidential B2B Pricing Separation
- **Zero Public Price on Web:** Never write wholesale net prices (`Rp 109,450`, `Rp 949,300`, `Rp 6,050`), discount percentages (`45%`, `50%`), SRP figures, or confidential import permit numbers into public HTML, CSS, JS, or JSON files deployed to `sispet.sistarcompany.com/dazzle`.
- **B2B Proposal & Contract Scope Only:** Use Annex A DDP Jakarta Port prices, 50%/50% payment release rules (100% paid prior to warehouse release), `±2%` IDR/USD exchange-rate review terms, and the all-inclusive `≤5%` RPF promotional cap strictly when generating private B2B proposals, spreadsheets, Dify private knowledge entries, or contract drafts.

### 2. Corporate, Manufacturing & Contact Accuracy
- **Ecosystem & Entity Hierarchy:** Present **sisPet Inc., \*sc- sistar company** as the overarching pet healthcare ecosystem hub (`https://sispet.sistarcompany.com`) and **PT. SISTAR Indonesia** (`https://sistarcompany.com/pt-sistar-indonesia/`) as the official Principal, importer, and distributor in Indonesia.
- **Manufacturing Origin:** Credit **SAJO DONGAONE (Dangjin Plant, South Korea)** accurately alongside the 4 nutritional pillars: **100% Pork-Free** (lamb, chicken, salmon), **DAZZLE Palatability Premix** (99.15% animal oil; 2–4x intake benchmark), **3rd-Gen Synbiotics** (>85% digestibility), **Boswellia + MSM**, and **60% North American Yucca**.
- **Unified B2B Contact Desk:** Route B2B inquiries consistently to WhatsApp **`081 394 411 002`** and **`sispet@sistarcompany.com`** (eliminating unlabelled duplicate phone numbers, legacy `Dazzle Petfoods Korea` / `Flatsome Theme` footers, retail payment icons, and stray `Beauty` category tags).

### 3. Exact SKU & Packaging Discipline
Always keep product names, weights, and pallet metrics identical across EN/ID pages, inquiry builders, and B2B sheets:
- **Dry Core (3 Lines):** `DAZZLE CAT Chicken & Salmon` (FLUTD), `DAZZLE DOG Lamb & Rice, Small Breed` (5mm), `DAZZLE DOG Lamb & Rice` (All-Stage 7mm) — Commercial bags: **`1.50 Kg`** Zipper Bag (`10 EA/box`, `360/pallet`) and **`15.00 Kg`** No Air-Hole Air-Valve Bag (`60/pallet`); Trial Master Carton: **`70g x 150 pcs (10.50 Kg)`** (`5,400 pcs/pallet`); Shelf life: **18 months**.
- **2nd-Gen Soft Hand Cook (2 Lines):** `Tear Stains` and `Bronchi` — **`40g`** (`200 EA/box`, `7,200/pallet`) and **`800g`** (`200g x 4` individual inner packs, `12 EA/box`, `432/pallet`); Shelf life: **18 months**.
- **Container & RPF Benchmarks:** Full **20ft FCL = 10 Pallets** (`2,040` commercial bags + `5,400` pcs of `70g` trial samples; `68 bags/day` 30-day nationwide benchmark across `70%` Offline / `30%` Online channels); minimum **3-month lead time** under agreed Fresh-Batch **RPF**.

### 4. Frontend, Bilingual (`EN` / `ID`) & File Encoding Rules
- **B2B Institutional Craft:** Maintain clean visual hierarchy, strong contrast, responsive tables/cards across desktop and mobile, and fast static loading without generic retail-cart clutter.
- **EN / ID Parity:** Whenever an English section, SKU card, or inquiry option is updated in `C:\projects\sispet\dazzle`, update the corresponding Bahasa Indonesia route (`id__*.html` or translation dictionary) in the same operation so no broken links or untranslated placeholders remain.
- **Asset & Script Safety:** Preserve authentic product visuals under `storage/` and `storage/kr-detail/`, use relative or `/dazzle/`-safe paths, and write all files via PowerShell using **UTF-8 without BOM** (`[System.Text.UTF8Encoding]::new($false)`).

## Standard Execution Workflow (`@mgnt-project` Loop)

1. **Ingest & Audit:** Check `C:\projects\sispet\dazzle\prd.md`, Google Drive (`project_sispet_dazzle`), Gemini LM context, and active `Targets_KPI` rows (`T-DAZ-01` ~ `T-DAZ-05`).
2. **Execute & Automate:**
   - Output paste-safe **PowerShell scripts** (UTF-8 No BOM, zero inner triple-backtick breakage) for local HTML/CSS/JS/MD updates and GitHub commits (`denniiku/sispet` & `denniiku/mgnt`).
   - Output ready-to-run **GAS (`clasp`)** code for Smart Inquiry capture, RPF/20ft-FCL margin simulation, and `doGet()` JSON telemetry, alongside tailored prompts for **Dify**, **Muse AI**, **Aside AI**, **Google Flow**, and **Pomelli**.
3. **Sync Target Progress:** After completing each deliverable, output updated rows for the 4-tab Project Google Sheet (`Project_Meta`, `Targets_KPI`, `Action_Plan_30D`, `Daily_Logs`) and archive final deliverables to **Google Drive** first so **Gemini LM** and **Dify Knowledge** stay synchronized.