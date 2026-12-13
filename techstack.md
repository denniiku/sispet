# Tech Stack & Repository Architecture — sispet.sistarcompany.com

> **Technical Constitution:** Governs directory isolation, frontend architecture, bilingual `EN`/`ID` state management, `storage/` asset paths, and GitHub-to-Cloudflare deployment for `C:\projects\sispet`.

---

## 1. Core Engineering Stack

* **Markup & Styling:** Semantic HTML5, Modern CSS3 (Custom Properties, Bento Grid, Flexbox, fluid `clamp()` typography, WCAG AAA dark/light contrast tokens).
* **Client Runtime & Localization:** Zero-dependency Vanilla JavaScript (ES6+) featuring instant client-side `EN` (English) and `ID` (Bahasa Indonesia) switching with `localStorage` persistence and `?lang=id` URL parameter support.
* **Visual Assets (`storage/`):** Structured local SVG/PNG/JPG visual assets inside `C:\projects\sispet\storage\corp\` (keeping shared root `storage/` clean and organized).
* **CI/CD Pipeline:** Local Git repository (`C:\projects\sispet`) -> GitHub (`denniiku/sispet`) -> **Cloudflare Pages** automatic edge deployment (`sispet.sistarcompany.com`).

---

## 2. Sub-Portal Isolation Rule (Protecting `/dazzle/`)

The repository hosts BOTH the root corporate portal (`sispet.sistarcompany.com`) and the DAZZLE Super-Premium product portal (`[sispet.sistarcompany.com/dazzle/](https://sispet.sistarcompany.com/dazzle/)`).

* **Strict Namespace Separation:**
  - Root corporate portal uses `/sispet_corp.css`, `/sispet_corp_data.js`, and `/sispet_corp.js`.
  - Existing `/sispet_shell.css`, `/sispet_shell.js`, `/dazzle_petfood_data.js`, `/translations_id.js`, `/brochure.html`, and the `/dazzle/` directory MUST NEVER be deleted or broken.
  - Both portals cross-link seamlessly (Corporate `Dazzle` brand card -> `/dazzle/`, and `/dazzle/` header utility ribbon -> `sispet.sistarcompany.com`).

---

## 3. Target Repository Layout (`C:\projects\sispet`)

    C:\projects\sispet\
    +-- prd.md                     # [Stage 1] Corporate B2B Portal PRD Constitution
    +-- techstack.md               # [Stage 1] Technical & Isolation Architecture
    +-- skill.md                   # [Stage 1] Enterprise Design & Execution Skill Guide
    +-- sispet_corp.css            # [Stage 2] Enterprise B2B Design System Stylesheet
    +-- sispet_corp_data.js        # [Stage 2] Bilingual (EN/ID) Master Brand/Product/Milestone Data
    +-- sispet_corp.js             # [Stage 2] Unified Corporate Header, Footer, Lang Toggle & WA Concierge
    +-- index.html                 # [Stage 3] Main Corporate B2B & Development Flagship Hub
    +-- brands.html                # [Stage 4] 8 Core Brands Portfolio Showcase
    +-- solutions.html             # [Stage 5] 9 Product Categories, Pet-Tech & AI Trading Solutions
    +-- partnership.html           # [Stage 6] B2B Sales/Procurement, Distribution & ODM/Dev Programs
    +-- about.html                 # [Stage 6] 20-Year Heritage, Milestone Timeline & SISTAR Ecosystem
    +-- contact.html               # [Stage 7] Smart B2B & Development Partner Inquiry Desk
    +-- storage\
    |   \-- corp\                  # [Stage 7] Brand Emblems, Category Visuals & Corporate Graphics
    \-- dazzle\                    # [Preserved] DAZZLE Super-Premium Sub-Portal & Docs