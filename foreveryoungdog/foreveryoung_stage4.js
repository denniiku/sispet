/* ==========================================================================
   Forever-Young Dog (/foreveryoungdog/) — Stage 4 Flagship Home & Brand Story
   - Bilingual EN / ID Instant Rendering synced with ODM_PORTAL
   - Top-Right sisPet Inc. Custom ODM Callout + Concept Design A/B/12 Switcher
   - 12 Functional Canine SKUs (Including ~8mm Regular & ~13mm Large Bite)
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var heroConceptTab = "a";
  var activeFocus    = "all";
  var showFullSheetB = false;

  function skuPackSvg(idx) {
    var n = idx + 1;
    return "./storage/sku-pack-fyd-" + (n < 10 ? "0" + n : "" + n) + ".svg";
  }

  function getKibbleTag(sku) {
    if (sku.slug.indexOf("large-bite") !== -1) return { label: "LARGE BITE ~13mm", isLarge: true };
    if (sku.slug.indexOf("puppy") !== -1)      return { label: "PUPPY ~6.5mm", isLarge: false };
    if (sku.slug.indexOf("eye") !== -1)        return { label: "SMALL ~7.5mm", isLarge: false };
    if (sku.slug.indexOf("mobility") !== -1)   return { label: "ACTIVE ~8.5mm", isLarge: false };
    return { label: "REGULAR ~8mm", isLarge: false };
  }

  function isRealDualPhotoB() {
    return (B.conceptB || "").indexOf("concept_pouch_b.jpg") !== -1;
  }

  function buildOdmTopCallout() {
    var tx = P.tx;
    var odmMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we want to inquire about Custom ODM / Private-Label production using the Forever-Young Dog 12-SKU Korean human-grade canine formula line.";
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ FOREVER-YOUNG DOG • 12 KOREAN HUMAN-GRADE FUNCTIONAL CANINE RECIPES</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 ODM AVAILABLE</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Custom Private-Label / ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Want your own brand on this 12-SKU Korean human-grade canine formula line? sisPet Inc. manufactures it turnkey.", "Ingin merek Anda sendiri diproduksi dengan lini 12 formula anjing Korea ini? sisPet Inc. memproduksinya secara turnkey.") +
          '</div>' +
          '<a class="odm-btn" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">' + tx("ODM Desk →", "Meja ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderHeroConceptViewport() {
    var tx = P.tx;
    if (heroConceptTab === "a") {
      return (
        '<div class="fy-concept-img-box">' +
          '<span class="fy-concept-badge-float">CONCEPT DESIGN A • FOREST EMERALD POUCH</span>' +
          '<img src="' + B.conceptA + '" alt="Forever-Young Dog Concept Design A">' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
          '<span><strong>Concept A:</strong> ' + tx("Deep Forest Emerald Matte Zipper Pouch (1kg Reference)", "Pouch Zipper Hijau Emerald Matte (Referensi 1kg)") + '</span>' +
          '<a href="./brand-story.html#concept-lab" style="color:var(--ob-gold);font-weight:700;text-decoration:none;white-space:nowrap;">' + tx("Inspect Lab →", "Detail Konsep →") + '</a>' +
        '</div>'
      );
    }
    if (heroConceptTab === "b") {
      var cropCls = (isRealDualPhotoB() && !showFullSheetB) ? " is-front-crop" : "";
      return (
        '<div class="fy-concept-img-box">' +
          '<span class="fy-concept-badge-float">CONCEPT DESIGN B • N.B.S. ACTIVE AGING EDITION</span>' +
          '<img class="' + cropCls + '" src="' + B.conceptB + '" alt="Forever-Young Dog Concept Design B">' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
          '<span><strong>Concept B:</strong> ' + tx("Warm Ivory &amp; Botanical Green N.B.S. Clinical Pouch", "Desain Klasik Ivory &amp; Hijau Botani N.B.S.") + '</span>' +
          '<a href="./brand-story.html#concept-lab" style="color:var(--ob-gold);font-weight:700;text-decoration:none;white-space:nowrap;">' + tx("Compare A vs B →", "Bandingkan A & B →") + '</a>' +
        '</div>'
      );
    }
    var miniImgs = B.skus.map(function (s, idx) {
      return '<img src="' + skuPackSvg(idx) + '" alt="' + s.code + ' Concept" title="' + s.code + ' ' + s.nameEn + '">';
    }).join("");
    return (
      '<div class="fy-mini-12grid">' + miniImgs + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
        '<span>' + tx("12 Functional Color-Coded Concept Pouches (Customizable for ODM)", "12 Warna Konsep Kemasan Fungsional (Dapat Dikustomisasi ODM)") + '</span>' +
        '<a href="#lineup-showcase" style="color:var(--ob-gold);font-weight:700;text-decoration:none;">' + tx("See All 12 ↓", "Lihat 12 SKU ↓") + '</a>' +
      '</div>'
    );
  }

  /* ========================================================================
     PAGE 1: FOREVER-YOUNG DOG FLAGSHIP HOME (index.html)
     ======================================================================== */
  function renderHomePage(root) {
    var tx = P.tx;
    var b2bMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), please share the B2B Distribution & Pre-Launch Offer Sheet for Forever-Young Dog (12 Functional Canine SKUs).";
    var odmMsg = "Hello sisPet Inc., we are interested in commissioning Custom ODM Private-Label dog food on the Forever-Young Dog 12-SKU Korean human-grade formula line.";

    var filters = [
      { id: "all",       en: "All 12 Canine Recipes",        idTxt: "Semua 12 Resep Anjing" },
      { id: "joint",     en: "Joint & Mobility (3)",         idTxt: "Sendi & Mobilitas (3)" },
      { id: "coat-eye",  en: "Skin, Coat & Bright Eye (2)",  idTxt: "Kulit, Bulu & Mata (2)" },
      { id: "gut-fit",   en: "Healthy Gut & Weight Fit (2)", idTxt: "Usus & Berat Ideal (2)" },
      { id: "life",      en: "Puppy & Senior 7+ (2)",        idTxt: "Puppy & Senior 7+ (2)" },
      { id: "wellbeing", en: "Immune & 6-in-1 Wellbeing (3)",idTxt: "Imun & Total Wellbeing (3)" },
      { id: "large",     en: "Large Bite ~13mm (2)",         idTxt: "Large Bite ~13mm (2)" }
    ];

    var filterBtns = filters.map(function (f) {
      return '<button type="button" class="fy-fbtn' + (activeFocus === f.id ? ' is-active' : '') + '" data-fy-focus="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var filteredSkus = B.skus.filter(function (s) {
      if (activeFocus === "all")       return true;
      if (activeFocus === "joint")     return s.focus === "joint";
      if (activeFocus === "coat-eye")  return (s.focus === "coat" || s.focus === "eye");
      if (activeFocus === "gut-fit")   return (s.focus === "gut" || s.focus === "weight");
      if (activeFocus === "life")      return (s.focus === "growth" || s.focus === "senior");
      if (activeFocus === "wellbeing") return (s.focus === "immune" || s.focus === "wellbeing");
      if (activeFocus === "large")     return s.slug.indexOf("large-bite") !== -1;
      return true;
    });

    var skuCards = filteredSkus.map(function (s) {
      var origIdx = B.skus.indexOf(s);
      var title   = tx(s.nameEn, s.nameId);
      var kb      = getKibbleTag(s);
      var skuHref = (window.__FY_BUILT_FILES && window.__FY_BUILT_FILES.indexOf("product__" + s.slug + ".html") !== -1)
        ? ("./product__" + s.slug + ".html")
        : "./brand-story.html#spec-matrix";
      var skuWa = P.waMain("Hello sisPet Inc., I would like B2B / ODM specifications for " + s.code + " " + s.nameEn + ".");

      return (
        '<article class="fy-sku-card">' +
          '<div>' +
            '<div class="fy-sku-visual">' +
              '<img class="bg-dog" src="' + s.photo + '" alt="' + title + '" loading="lazy">' +
              '<span class="fy-sku-code-pill">' + s.code + ' • ' + tx(s.badgeEn, s.badgeId) + '</span>' +
              '<span class="fy-bite-tag' + (kb.isLarge ? ' is-large' : '') + '">' + kb.label + '</span>' +
              '<span class="fy-sku-stage-lbl">' + tx(s.stageEn, s.stageId) + '</span>' +
              '<img class="fy-sku-pouch-float" src="' + skuPackSvg(origIdx) + '" alt="' + s.code + ' Concept Pouch" loading="lazy">' +
            '</div>' +
            '<div class="fy-sku-body">' +
              '<div>' +
                '<h3 style="margin:0 0 6px;font-size:18px;font-weight:800;color:var(--ob-navy);">' + title + '</h3>' +
                '<p style="margin:0;font-size:13.3px;color:var(--ob-muted);line-height:1.58;">' + tx(s.descEn, s.descId) + '</p>' +
                '<div class="fy-ga-strip">' +
                  '<div class="fy-ga-cell"><small>' + tx("Crude Protein", "Protein") + '</small><strong>' + s.protein + '</strong></div>' +
                  '<div class="fy-ga-cell"><small>' + tx("Crude Fat", "Lemak") + '</small><strong>' + s.fat + '</strong></div>' +
                  '<div class="fy-ga-cell"><small>Ca : P</small><strong>' + s.caP + '</strong></div>' +
                '</div>' +
                '<div style="font-size:12.1px;color:var(--ob-ink);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:9px;padding:8px 10px;">' +
                  '<strong style="color:var(--ob-brand);">' + tx("Key Inputs: ", "Bahan Utama: ") + '</strong>' + tx(s.rawEn, s.rawId) +
                '</div>' +
                '<div class="fy-pack-chips">' +
                  '<span class="fy-pack-chip">50g Trial</span>' +
                  '<span class="fy-pack-chip is-concept">1.0kg Concept</span>' +
                  '<span class="fy-pack-chip">2.0kg</span>' +
                  '<span class="fy-pack-chip">3.4kg</span>' +
                  '<span class="fy-pack-chip">8.5kg Kennel</span>' +
                '</div>' +
              '</div>' +
              '<div style="padding-top:11px;border-top:1px dashed var(--ob-border);display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:800;">' +
                '<a href="' + skuHref + '" style="color:var(--ob-brand);text-decoration:none;">' + tx("Nutritional Matrix →", "Matriks Nutrisi →") + '</a>' +
                '<a href="' + skuWa + '" target="_blank" rel="noopener" style="color:var(--ob-wa);text-decoration:none;">💬 ' + tx("B2B / ODM Quote", "Penawaran B2B/ODM") + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var packBoxes = B.b2bPacks.map(function (pk) {
      return '<div class="fy-pack-tier-box"><strong>' + pk.size + '</strong><span>' + tx(pk.en, pk.id) + '</span></div>';
    }).join("");

    var facCards = B.facilityPillars.map(function (f) {
      return (
        '<div class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + f.photo + '" alt="' + f.en + '" loading="lazy"><span class="ob-card-pill">' + f.code + '</span></div>' +
          '<h3 style="margin:0 0 6px;font-size:17px;color:var(--ob-navy);">' + tx(f.en, f.id) + '</h3>' +
          '<p style="font-size:13.2px;color:var(--ob-muted);margin:0;">' + tx(f.descEn, f.descId) + '</p>' +
        '</div></div>'
      );
    }).join("");

    root.innerHTML =
      /* 1. HERO WITH TOP-RIGHT ODM BANNER & INTERACTIVE CONCEPT SWITCHER */
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopCallout() +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Forever-Young Dog — <em>The Art of Eternal Canine Vitality</em>", "Forever-Young Dog — <em>Seni Vitalitas &amp; Umur Panjang Anjing</em>") + '</h1>' +
            '<p>' + tx("Rooted in Korean restorative pet nutrition ('Daily Food as Preventative Care') and calibrated under SISTAR's N.B.S. (Nutri Balance System). Crafted with fresh human-grade deboned duck, chicken, lamb, and raw salmon—with no meat-meal by-products or synthetic preservatives—across 12 functional formulas and dual kibble sizes (~8mm &amp; ~13mm Large Bite).", "Berakar pada sains nutrisi restoratif Korea dan terkalibrasi melalui N.B.S. (Nutri Balance System). Dibuat dengan daging bebek, ayam, domba, dan salmon segar berstandar pangan—tanpa meat-meal maupun pengawet sintetis—dalam 12 formula fungsional termasuk pilihan ~8mm &amp; ~13mm Large Bite.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#lineup-showcase">' + tx("Explore 12 Canine SKUs ↓", "Jelajahi 12 SKU Anjing ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="./brand-story.html">' + tx("Concept Design &amp; N.B.S. Story →", "Desain Konsep &amp; Kisah N.B.S. →") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">🏭 ' + tx("Commission Custom ODM", "Pesan Produksi ODM") + '</a>' +
            '</div>' +
          '</div>' +

          '<div class="fy-hero-showcase">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ PACKAGE LINEUP PREVIEW (CONCEPT DESIGN)</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;color:#CBD5E1;">B2B &amp; ODM Ready</span>' +
            '</div>' +
            '<div class="fy-concept-tabs">' +
              '<button type="button" class="fy-ctab' + (heroConceptTab==="a"?" is-active":"") + '" data-ctab="a">Concept A (Emerald)</button>' +
              '<button type="button" class="fy-ctab' + (heroConceptTab==="b"?" is-active":"") + '" data-ctab="b">Concept B (Ivory N.B.S.)</button>' +
              '<button type="button" class="fy-ctab' + (heroConceptTab==="all"?" is-active":"") + '" data-ctab="all">12-SKU Colorways</button>' +
            '</div>' +
            '<div class="fy-concept-viewport">' + renderHeroConceptViewport() + '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 2. KPI BAR */
      '<section class="fy-kpi-bar"><div class="ob-container"><div class="fy-kpi-grid">' +
        '<div class="fy-kpi-item"><div class="fy-kpi-num">12 CANINE SKUs</div><div class="fy-kpi-lbl">' + tx("Full Preventative Spectrum", "12 Fokus Kesehatan Anjing") + '</div><div class="fy-kpi-sub">Joint • Gut • Coat • Eye • Immune • 7+</div></div>' +
        '<div class="fy-kpi-item"><div class="fy-kpi-num">8mm &amp; 13mm</div><div class="fy-kpi-lbl">' + tx("Breed-Matched Kibble", "Ukuran Kibble Sesuai Ras") + '</div><div class="fy-kpi-sub">' + tx("6.5mm Puppy • 8mm Regular • 13mm Large", "6.5mm Puppy • 8mm Reguler • 13mm Besar") + '</div></div>' +
        '<div class="fy-kpi-item"><div class="fy-kpi-num">0% MEAT-MEAL</div><div class="fy-kpi-lbl">' + tx("Fresh Duck, Lamb &amp; Poultry", "Bebek, Domba &amp; Ayam Segar") + '</div><div class="fy-kpi-sub">' + tx("Korean Food-Grade Cleanroom", "Fasilitas Standar Pangan Korea") + '</div></div>' +
        '<div class="fy-kpi-item"><div class="fy-kpi-num">50g – 8.5kg</div><div class="fy-kpi-lbl">' + tx("B2B &amp; Custom ODM Formats", "Opsi Kemasan B2B &amp; ODM") + '</div><div class="fy-kpi-sub">' + tx("Trial • Retail • Kennel • Private Label", "Sampel • Ritel • Kennel • Merek Sendiri") + '</div></div>' +
      '</div></div></section>' +

      /* 3. HUMAN-GRADE & LIFETIMECARE PHILOSOPHY SPLIT */
      '<section class="ob-section is-white"><div class="ob-container"><div class="fy-split-2">' +
        '<div>' +
          '<span class="fy-eyebrow">' + tx("CANINE LONGEVITY NUTRITION • LIFETIMECARE", "NUTRISI UMUR PANJANG ANJING • LIFETIMECARE") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Replacing Rendered Meat-Meals with <em>Fresh Meat &amp; Oriental Superfoods</em>", "Menggantikan Tepung Hasil Sampingan dengan <em>Daging Segar &amp; Superfood</em>") + '</h2>' +
          '<p class="fy-sec-desc" style="margin-bottom:18px;">' + tx("From fragile toy-breed patellas and tear stains to large-breed hip load and senior 7+ cognitive vitality, Forever-Young Dog pairs fresh food-grade meats with New Zealand green-lipped mussel, Korean red ginseng, marigold lutein, and 3rd-gen synbiotics.", "Mulai dari perlindungan sendi lutut (patella) dan noda air mata anjing ras kecil hingga penopang pinggul anjing ras besar dan vitalitas senior 7+, Forever-Young Dog memadukan daging segar dengan kerang hijau, ginseng merah Korea, lutein, serta sinbiotik.") + '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-outline" href="./brand-story.html">' + tx("Explore N.B.S. Longevity Lab &amp; Concept Pouches →", "Pelajari Sains N.B.S. &amp; Desain Konsep →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div><img src="./storage/canine-humangrade-comparison.svg" alt="Human-Grade Canine Comparison" style="width:100%;height:auto;display:block;border-radius:16px;box-shadow:0 14px 34px -12px rgba(11,31,58,0.12);"></div>' +
      '</div></div></section>' +

      /* 4. INTERACTIVE 12-SKU FUNCTIONAL LINEUP */
      '<section id="lineup-showcase" class="ob-section"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">' + tx("12 FUNCTIONAL DRY FORMULAS • B2B & ODM LINEUP", "12 FORMULA KERING FUNGSIONAL • LINI B2B & ODM") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Twelve Targeted Prescriptions Across <em>Life Stage, Health Focus &amp; Jaw Size</em>", "Dua Belas Resep Terarah Sesuai <em>Usia, Fokus Kesehatan &amp; Ukuran Rahang</em>") + '</h2>' +
          '<p class="fy-sec-desc">' + tx("Target analytical figures below indicate baseline Korean production designs (final registered tolerances may vary by destination market or ODM specification). Filter by health focus or Large Bite (~13mm) below.", "Angka analisis di bawah menunjukkan desain produksi dasar pabrik Korea kami (toleransi akhir dapat menyesuaikan registrasi pasar atau kontrak ODM). Gunakan tombol filter di bawah sesuai fokus kesehatan atau Large Bite (~13mm).") + '</p>' +
        '</div>' +
        '<div class="fy-filter-bar">' + filterBtns + '</div>' +
        '<div class="ob-grid-3">' + skuCards + '</div>' +
      '</div></section>' +

      /* 5. B2B PACK OPTIONS & TURNKEY SISPET INC. ODM CUSTOMIZER */
      '<section id="odm-customizer" class="ob-section is-white"><div class="ob-container">' +
        '<div class="fy-odm-banner">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:18px;">' +
            '<div style="max-width:760px;">' +
              '<span class="ob-kicker" style="margin-bottom:10px;">🏭 TURNKEY KOREAN ODM &amp; B2B PACKAGING OPTIONS</span>' +
              '<h2 style="margin:0 0 10px;font-size:clamp(23px,2.7vw,34px);font-weight:800;color:#FFFFFF;">' +
                tx("Distribute <em>Forever-Young Dog</em> — Or Commission <em>Your Own Brand</em> on This 12-SKU Line", "Distribusikan <em>Forever-Young Dog</em> — Atau Produksi <em>Merek Sendiri (ODM)</em> di Lini 12 SKU Ini") +
              '</h2>' +
              '<p style="margin:0;color:#E2E8F0;font-size:14.5px;line-height:1.68;">' +
                tx("Partner with PT. SISTAR Indonesia for wholesale B2B distribution (50g VadeMecum trial sachets up to 8.5kg kennel bags), or work directly with sisPet Inc. (*sc- sistar company) to produce your own private-label dog food brand at our partnered Korean HACCP &amp; ISO 9001 facility.", "Bermitra dengan PT. SISTAR Indonesia untuk distribusi grosir B2B (sachet sampel 50g hingga bulk kennel 8.5kg), atau kembangkan merek pakan anjing eksklusif Anda sendiri bersama sisPet Inc. di fasilitas mitra Korea bersertifikat HACCP &amp; ISO 9001.") +
              '</p>' +
            '</div>' +
            '<a class="ob-btn ob-btn-gold" href="../proposals.html">🔥 ' + tx("View SISTAR Fair B2B Perks ↗", "Lihat Promo SISTAR Fair ↗") + '</a>' +
          '</div>' +
          '<div class="fy-pack-tier-grid">' + packBoxes + '</div>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">🏭 ' + tx("Request Custom ODM Proposal (WhatsApp)", "Minta Proposal Produksi ODM (WA)") + '</a>' +
            '<a class="ob-btn ob-btn-wa" href="' + P.waMain(b2bMsg) + '" target="_blank" rel="noopener">💬 ' + tx("Request Forever-Young B2B Offer Sheet", "Minta Offer Sheet B2B Forever-Young") + '</a>' +
            '<a class="ob-btn ob-btn-glass" href="../scarlettthecat/index.html">🐾 ' + tx("Sister Brand: Scarlett the Cat ↗", "Brand Saudara: Scarlett the Cat ↗") + '</a>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 6. PARTNERED KOREAN MANUFACTURING FACILITY 6 PILLARS */
      '<section id="facility-snapshot" class="ob-section"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">' + tx("PARTNERED KOREAN MANUFACTURING FACILITY • HACCP & ISO 9001", "FASILITAS MANUFAKTUR KOREA • HACCP & ISO 9001") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Engineered Under <em>6-Pillar Cleanroom, Chain-Vey &amp; NIR Quality Control</em>", "Diproduksi dengan <em>6 Pilar Ruang Bersih, Chain-Vey &amp; Kontrol Kualitas NIR</em>") + '</h2>' +
          '<p class="fy-sec-desc">' + tx("Strict raw-material mycotoxin &amp; NIR nutrient screening, enclosed tubular Chain-Vey conveying, and 3-Zone positive-pressure HVAC separation protect every batch.", "Uji mikotoksin dan analisis nutrisi NIR saat bahan baku masuk, konveyor tertutup Chain-Vey, serta pemisahan tata udara HVAC 3-Zona menjaga kemurnian setiap batch produksi.") + '</p>' +
        '</div>' +
        '<div class="ob-grid-3">' + facCards + '</div>' +
      '</div></section>';

    root.querySelectorAll("[data-ctab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        heroConceptTab = btn.getAttribute("data-ctab");
        renderHomePage(root);
      });
    });
    root.querySelectorAll("[data-fy-focus]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFocus = btn.getAttribute("data-fy-focus");
        renderHomePage(root);
      });
    });
  }

  /* ========================================================================
     PAGE 2: CONCEPT DESIGN LAB & N.B.S. CANINE LONGEVITY STORY (brand-story.html)
     ======================================================================== */
  function renderStoryPage(root) {
    var tx = P.tx;
    var odmMsg = "Hello sisPet Inc., after reviewing the Forever-Young Dog Concept Design Lab & 12-SKU N.B.S. specs, we would like to discuss B2B / Custom ODM collaboration.";

    var cropClsB = (isRealDualPhotoB() && !showFullSheetB) ? "is-front-crop" : (isRealDualPhotoB() ? "is-full-sheet" : "");
    var toggleSheetBtn = isRealDualPhotoB()
      ? '<button type="button" id="fy-toggle-sheetb" class="ob-btn ob-btn-outline" style="min-height:36px;padding:6px 12px;font-size:12px;">' +
          (showFullSheetB ? tx("Focus Front Pouch", "Fokus Tampilan Depan") : tx("View Full Front/Back Sheet", "Lihat Lembar Depan & Belakang")) +
        '</button>'
      : '';

    var twelveColorPacks = B.skus.map(function (s, idx) {
      var kb = getKibbleTag(s);
      return (
        '<div class="ob-card" style="text-align:center;padding:16px;">' +
          '<img src="' + skuPackSvg(idx) + '" alt="' + s.code + '" style="width:100%;max-width:155px;height:auto;margin:0 auto 8px;display:block;">' +
          '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">' + s.code + ' • ' + kb.label + '</span>' +
          '<strong style="display:block;font-size:13.8px;color:var(--ob-navy);margin:4px 0;">' + tx(s.nameEn, s.nameId) + '</strong>' +
          '<span style="font-size:11.5px;color:var(--ob-muted);">CP ' + s.protein + ' / Fat ' + s.fat + '</span>' +
        '</div>'
      );
    }).join("");

    var pantryItems = [
      { img: "./storage/story-lamb-duck.jpg",      tag: "FRESH MEAT PROTEINS",    en: "Fresh Duck, Lamb & Deboned Chicken", id: "Bebek, Domba & Ayam Segar Murni",   descEn: "Food-grade fresh meats delivering high amino-acid bioavailability and natural savory aroma without rendered by-product meals.", descId: "Daging segar standar pangan dengan daya serap asam amino tinggi dan kelezatan alami tanpa tepung hasil sampingan." },
      { img: "./storage/story-ginseng-mussel.jpg", tag: "JOINT & IMMUNE ACTIVES", en: "Green-Lipped Mussel & Red Ginseng",   id: "Kerang Hijau & Ginseng Merah Korea", descEn: "New Zealand green-lipped mussel, glucosamine & chondroitin protect patella/hip cartilage while Korean red ginseng supports immunity.", descId: "Kerang hijau Selandia Baru, glukosamin & kondroitin merawat tulang rawan sendi sementara ginseng merah Korea menjaga imunitas." },
      { img: "./storage/ing-berries-herbs.jpg",    tag: "VISION & CELLULAR CARE", en: "Marigold Lutein, CoQ10 & Berries",   id: "Lutein Marigold, CoQ10 & Buah Beri", descEn: "Bilberry anthocyanins and marigold lutein nourish eye clarity & tear-stain care alongside CoQ10 for senior 7+ cardiac vitality.", descId: "Antosianin bilberry dan lutein menjaga kejernihan mata & kontrol noda air mata bersama CoQ10 untuk jantung anjing senior 7+." },
      { img: "./storage/ing-sweetpotato-veg.jpg",  tag: "LOW-GI & SYNBIOTICS",    en: "Sweet Potato & 3rd-Gen Synbiotics",  id: "Ubi Manis & Sinbiotik Generasi ke-3",descEn: "Digestible low-glycemic carbohydrates paired with multi-strain probiotics and chicory inulin for steady energy and firm stools.", descId: "Karbohidrat indeks glikemik rendah dipadukan probiotik & prebiotik inulin untuk energi stabil serta feses padat minim bau." }
    ].map(function (p) {
      return (
        '<div class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + p.img + '" alt="' + p.en + '" loading="lazy"><span class="ob-card-pill">' + p.tag + '</span></div>' +
          '<h3 style="margin:0 0 6px;font-size:17px;color:var(--ob-navy);">' + tx(p.en, p.id) + '</h3>' +
          '<p style="margin:0;font-size:13.2px;color:var(--ob-muted);">' + tx(p.descEn, p.descId) + '</p>' +
        '</div></div>'
      );
    }).join("");

    var matrixRows = B.skus.map(function (s) {
      var kb = getKibbleTag(s);
      var nameCell = (window.__FY_BUILT_FILES && window.__FY_BUILT_FILES.indexOf("product__" + s.slug + ".html") !== -1)
        ? '<a href="./product__' + s.slug + '.html" style="color:var(--ob-brand);text-decoration:underline;">' + tx(s.nameEn, s.nameId) + ' →</a>'
        : tx(s.nameEn, s.nameId);
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td style="font-weight:800;color:var(--ob-navy);">' + nameCell + '</td>' +
          '<td><span style="font-family:var(--ob-font-mono);font-size:11px;padding:2px 7px;border-radius:5px;background:' + (kb.isLarge ? '#FEF3C7;color:#92400E;' : 'var(--ob-brand-soft);color:var(--ob-brand);') + 'font-weight:700;">' + kb.label + '</span></td>' +
          '<td>' + tx(s.stageEn, s.stageId) + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-size:12.2px;color:var(--ob-muted);">' + tx(s.rawEn, s.rawId) + '</td>' +
        '</tr>'
      );
    }).join("");

    root.innerHTML =
      /* HERO */
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopCallout() +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Concept Design Lab &amp; <em>N.B.S. Canine Longevity Science</em>", "Laboratorium Desain Konsep &amp; <em>Sains Vitalitas Anjing N.B.S.</em>") + '</h1>' +
            '<p>' + tx("Explore how sisPet Inc. (*sc- sistar company) unites Korea's human-grade restorative canine nutrition with refined packaging concepts and breed-tailored kibble sizes—available for B2B distribution and turnkey private-label ODM.", "Pelajari bagaimana sisPet Inc. (*sc- sistar company) menyatukan nutrisi anjing human-grade Korea dengan konsep kemasan elegan serta ukuran kibble sesuai ras—siap untuk distribusi B2B maupun produksi merek sendiri (ODM).") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#concept-lab">' + tx("Package Concept Preview ↓", "Pratinjau Konsep Kemasan ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#spec-matrix">' + tx("12-SKU Nutritional Matrix ↓", "Tabel Perbandingan 12 SKU ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank">🏭 ' + tx("Customize for Your Brand", "Kustomisasi Merek ODM") + '</a>' +
            '</div>' +
          '</div>' +
          '<div style="border-radius:20px;overflow:hidden;border:1.5px solid rgba(253,230,138,0.4);box-shadow:0 20px 44px rgba(0,0,0,0.3);">' +
            '<img src="./storage/story-active-senior-dog.jpg" alt="Forever-Young Canine Vitality" style="width:100%;height:285px;object-fit:cover;display:block;">' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 1. N.B.S. CANINE LONGEVITY ARCHITECTURE */
      '<section class="ob-section is-white"><div class="ob-container"><div class="fy-split-2">' +
        '<div>' +
          '<span class="fy-eyebrow">' + tx("SISTAR NUTRI BALANCE SYSTEM (N.B.S.) • CANINE", "SISTEM KESEIMBANGAN NUTRISI SISTAR (N.B.S.) • ANJING") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Preventative Canine Longevity — <em>Tailored by Health Focus &amp; Jaw Geometry</em>", "Nutrisi Preventif Umur Panjang — <em>Disesuaikan Fokus Kesehatan &amp; Ukuran Rahang</em>") + '</h2>' +
          '<p class="fy-sec-desc" style="margin-bottom:14px;">' + tx("Developed by sisPet Inc. and sisLab alongside Korean veterinary nutritionists, Forever-Young Dog translates restorative Eastern &amp; Western food science into 12 precise daily diets—eliminating rendered meat-meals and synthetic preservatives.", "Dikembangkan oleh sisPet Inc. dan sisLab bersama pakar nutrisi veteriner Korea, Forever-Young Dog menerjemahkan sains pangan restoratif ke dalam 12 diet harian presisi tanpa meat-meal maupun pengawet sintetis.") + '</p>' +
          '<p class="fy-sec-desc">' + tx("Because chewing mechanics directly affect digestion and dental satisfaction, key adult formulas (Strong Joint and Total Wellbeing) are engineered in both Regular (~8mm) and Large Bite (~13mm) geometries alongside ~6.5mm Puppy and ~7.5mm Small-Breed Eye formulas.", "Karena mekanika mengunyah memengaruhi pencernaan, formula utama tersedia dalam ukuran Reguler (~8mm) maupun Large Bite (~13mm) untuk anjing ras sedang-besar, di samping kibble ~6.5mm Puppy dan ~7.5mm ras kecil.") + '</p>' +
        '</div>' +
        '<div><img src="./storage/nbs-canine-diagram.svg" alt="N.B.S. Canine Architecture" style="width:100%;height:auto;display:block;border-radius:18px;box-shadow:0 16px 38px -12px rgba(11,31,58,0.18);"></div>' +
      '</div></div></section>' +

      /* 2. CONCEPT PACKAGE DESIGN LAB (CONCEPT A vs CONCEPT B + 12 COLORWAYS) */
      '<section id="concept-lab" class="ob-section"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">✦ PACKAGE LINEUP PREVIEW • CONCEPT DESIGN A &amp; B</span>' +
          '<h2 class="fy-sec-title">' + tx("Packaging Concept Preview — <em>Heritage Authority &amp; Turnkey ODM Adaptability</em>", "Pratinjau Desain Konsep Kemasan — <em>Wibawa Ritel &amp; Fleksibilitas ODM</em>") + '</h2>' +
          '<p class="fy-sec-desc">' + tx("Review our two active packaging concept directions for Forever-Young Dog. B2B partners can pre-order retail and breeder/kennel formats, while ODM clients can customize bag dimensions (50g to 8.5kg), barrier finishes, and localized artwork via sisPet Inc.", "Tinjau dua arah desain konsep kemasan Forever-Young Dog yang sedang disempurnakan. Mitra B2B dapat memesan format ritel hingga kennel, sementara klien ODM dapat mengkustomisasi ukuran (50g–8.5kg) dan desain merek sendiri bersama sisPet Inc.") + '</p>' +
        '</div>' +

        '<div class="fy-concept-lab-grid" style="margin-bottom:32px;">' +
          '<div class="fy-lab-card">' +
            '<div class="fy-lab-img-wrap"><span class="fy-concept-badge-float">CONCEPT DESIGN A • FOREST EMERALD</span><img src="' + B.conceptA + '" alt="Concept Design A"></div>' +
            '<h3 style="margin:0 0 6px;font-size:20px;color:var(--ob-navy);">' + tx("Concept A — Deep Forest Emerald Gourmet Zipper Pouch", "Konsep A — Pouch Berdiri Zipper Hijau Forest Emerald") + '</h3>' +
            '<p style="margin:0;font-size:13.6px;color:var(--ob-muted);">' + tx("Rich matte forest-emerald barrier film accented with antique gold serif typography, prime lamb/sweet-potato/blueberry culinary imagery, and top-zipper freshness seal.", "Film pelindung hijau zamrud matte dengan tipografi emas klasik, visual bahan segar daging domba/ubi manis/blueberry, dan segel zipper kedap udara.") + '</p>' +
          '</div>' +
          '<div class="fy-lab-card">' +
            '<div class="fy-lab-img-wrap"><span class="fy-concept-badge-float">CONCEPT DESIGN B • IVORY N.B.S. EDITION</span><img class="' + cropClsB + '" src="' + B.conceptB + '" alt="Concept Design B"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;">' +
              '<h3 style="margin:0;font-size:20px;color:var(--ob-navy);">' + tx("Concept B — Warm Ivory &amp; Botanical Green N.B.S. Crest Pouch", "Konsep B — Pouch Klasik Ivory &amp; Hijau Botani N.B.S.") + '</h3>' +
              toggleSheetBtn +
            '</div>' +
            '<p style="margin:0;font-size:13.6px;color:var(--ob-muted);">' + tx("Apothecary-inspired warm ivory front panel highlighting the N.B.S. top ribbon, 5 functional health seals (Protein, Digestion, Immune, Joint, Active Complex), and vet-clinic shelf clarity.", "Tampilan krem klasik dengan pita segel N.B.S. di bagian atas serta 5 medali fungsi klinis (Protein, Pencernaan, Imun, Sendi, Kompleks Aktif) untuk pet shop &amp; klinik.") + '</p>' +
          '</div>' +
        '</div>' +

        '<h3 style="font-size:20px;font-weight:800;color:var(--ob-navy);margin:0 0 14px;">' + tx("12-SKU Functional &amp; Bite-Size Color-Coding System", "Sistem Konsep 12 Warna Kemasan Berdasarkan Fungsi &amp; Ukuran Kibble") + '</h3>' +
        '<div class="ob-grid-4">' + twelveColorPacks + '</div>' +
      '</div></section>' +

      /* 3. HUMAN-GRADE RAW INGREDIENT PANTRY */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">' + tx("HUMAN-GRADE RAW INGREDIENT PANTRY", "BAHAN BAKU SEGAR KUALITAS PANGAN") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Fresh Meats &amp; Restorative Superfoods — <em>Verified by NIR &amp; Mycotoxin QC</em>", "Daging Segar &amp; Superfood Restoratif — <em>Terverifikasi Uji NIR &amp; Mikotoksin</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-4">' + pantryItems + '</div>' +
      '</div></section>' +

      /* 4. 12-SKU FULL COMPARISON MATRIX TABLE */
      '<section id="spec-matrix" class="ob-section"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">' + tx("TECHNICAL SPECIFICATION MATRIX • 12 SKUS", "MATRIKS SPESIFIKASI TEKNIS 12 SKU") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Complete 12-SKU Canine Nutritional &amp; Kibble Architecture", "Perbandingan Nutrisi, Ukuran Kibble &amp; Bahan Aktif 12 Formula") + '</h2>' +
          '<p class="fy-sec-desc">' + tx("Note: Analytical targets below represent baseline Korean manufacturing designs; final registered values and pack weights (50g / 1kg / 2kg / 3.4kg / 8.5kg) can be tailored per destination market or sisPet Inc. ODM contract.", "Catatan: Target analisis di bawah merupakan spesifikasi dasar lini pabrik Korea kami; nilai registrasi akhir dan ukuran kemasan (50g–8.5kg) dapat disesuaikan menurut regulasi pasar atau kontrak ODM sisPet Inc.") + '</p>' +
        '</div>' +
        '<div class="fy-table-wrap">' +
          '<table class="fy-spec-table">' +
            '<thead><tr>' +
              '<th>Code</th>' +
              '<th>' + tx("Formula Name", "Nama Formula") + '</th>' +
              '<th>' + tx("Kibble Size", "Ukuran Kibble") + '</th>' +
              '<th>' + tx("Target Dog Stage", "Target Anjing") + '</th>' +
              '<th>Protein</th><th>Fat</th><th>Ca : P</th>' +
              '<th>' + tx("Key Fresh &amp; Functional Ingredients", "Bahan Segar &amp; Aktif Utama") + '</th>' +
            '</tr></thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="ob-btn-row" style="margin-top:24px;">' +
          '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank">🏭 ' + tx("Discuss Custom ODM / B2B Supply via WhatsApp", "Konsultasi Produksi ODM / Suplai B2B via WA") + '</a>' +
          '<a class="ob-btn ob-btn-outline" href="./index.html">← ' + tx("Back to Forever-Young Flagship Home", "Kembali ke Beranda Forever-Young") + '</a>' +
        '</div>' +
      '</div></section>';

    var tBtn = document.getElementById("fy-toggle-sheetb");
    if (tBtn) {
      tBtn.addEventListener("click", function () {
        showFullSheetB = !showFullSheetB;
        renderStoryPage(root);
      });
    }
  }

  function bootStage4() {
    var homeEl  = document.getElementById("fy-home-app");
    var storyEl = document.getElementById("fy-story-app");
    if (homeEl)  renderHomePage(homeEl);
    if (storyEl) renderStoryPage(storyEl);
  }

  document.addEventListener("DOMContentLoaded", bootStage4);
  P.onLangChange(bootStage4);
})();