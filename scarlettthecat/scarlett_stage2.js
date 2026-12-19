/* ==========================================================================
   Scarlett the Cat (/scarlettthecat/) — Stage 2 Flagship Home & Brand Story
   - Bilingual EN / ID Instant Rendering synced with ODM_PORTAL
   - Top-Right sisPet Inc. Custom ODM Callout + Concept Design A/B Switcher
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
    var num = idx + 1;
    return "./storage/sku-pack-stc-0" + num + ".svg";
  }

  function isRealDualPhotoB() {
    return (B.conceptB || "").indexOf("concept_pouch_b.jpg") !== -1;
  }

  function buildOdmTopCallout() {
    var tx = P.tx;
    var odmMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we want to inquire about Custom ODM / Private-Label production using the Scarlett the Cat Korean human-grade feline formula line.";
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ SCARLETT THE CAT • KOREAN HUMAN-GRADE FUNCTIONAL FELINE CUISINE</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 ODM AVAILABLE</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Custom Private-Label / ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Want your own brand on this exact 6-SKU Korean feline formula line? sisPet Inc. manufactures it turnkey.", "Ingin merek Anda sendiri diproduksi dengan lini 6 formula kucing Korea ini? sisPet Inc. siap memproduksi penuh.") +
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
        '<div class="sc-concept-img-box">' +
          '<span class="sc-concept-badge-float">CONCEPT DESIGN A • GOURMET STAND-UP POUCH</span>' +
          '<img src="' + B.conceptA + '" alt="Scarlett the Cat Concept Design A">' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
          '<span><strong>Concept A:</strong> ' + tx("Deep Scarlet Matte Zipper Pouch (1kg Reference)", "Pouch Zipper Merah Scarlet Mewah (Referensi 1kg)") + '</span>' +
          '<a href="./brand-story.html#concept-lab" style="color:var(--ob-gold);font-weight:700;text-decoration:none;white-space:nowrap;">' + tx("Inspect Lab →", "Detail Konsep →") + '</a>' +
        '</div>'
      );
    }
    if (heroConceptTab === "b") {
      var cropCls = (isRealDualPhotoB() && !showFullSheetB) ? " is-front-crop" : "";
      return (
        '<div class="sc-concept-img-box">' +
          '<span class="sc-concept-badge-float">CONCEPT DESIGN B • N.B.S. HERITAGE EDITION</span>' +
          '<img class="' + cropCls + '" src="' + B.conceptB + '" alt="Scarlett the Cat Concept Design B">' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
          '<span><strong>Concept B:</strong> ' + tx("Warm Ivory &amp; Burgundy N.B.S. Clinical Aesthetic", "Desain Klasik Ivory &amp; Burgundy N.B.S.") + '</span>' +
          '<a href="./brand-story.html#concept-lab" style="color:var(--ob-gold);font-weight:700;text-decoration:none;white-space:nowrap;">' + tx("Compare A vs B →", "Bandingkan A & B →") + '</a>' +
        '</div>'
      );
    }
    var miniImgs = B.skus.map(function (s, idx) {
      return '<img src="' + skuPackSvg(idx) + '" alt="' + s.code + ' Concept">';
    }).join("");
    return (
      '<div class="sc-mini-6grid">' + miniImgs + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:#E2E8F0;">' +
        '<span>' + tx("6 Functional Color-Coded Concept Pouches (Customizable for ODM)", "6 Warna Konsep Kemasan Fungsional (Dapat Dikustomisasi ODM)") + '</span>' +
        '<a href="#lineup-showcase" style="color:var(--ob-gold);font-weight:700;text-decoration:none;">' + tx("See All 6 ↓", "Lihat 6 SKU ↓") + '</a>' +
      '</div>'
    );
  }

  /* ========================================================================
     PAGE 1: SCARLETT THE CAT FLAGSHIP HOME (index.html)
     ======================================================================== */
  function renderHomePage(root) {
    var tx = P.tx;
    var b2bMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), please share the B2B Distribution & Pre-Launch Offer Sheet for Scarlett the Cat (6 Functional Dry SKUs).";
    var odmMsg = "Hello sisPet Inc., we are interested in commissioning Custom ODM Private-Label cat food on the Scarlett the Cat Korean human-grade formula line.";

    var filters = [
      { id: "all",      en: "All 6 Feline Recipes",   idTxt: "Semua 6 Resep Kucing" },
      { id: "hairball", en: "Hairball & Digestion",   idTxt: "Hairball & Pencernaan" },
      { id: "coat",     en: "Skin & Coat (Salmon)",   idTxt: "Kulit & Bulu (Salmon)" },
      { id: "calming",  en: "No-Stress & Urinary",    idTxt: "Anti-Stres & Kemih" },
      { id: "weight",   en: "Sterilized & Weight",    idTxt: "Steril & Berat Ideal" },
      { id: "life",     en: "Kitten & Senior 7+",     idTxt: "Kitten & Senior 7+" }
    ];

    var filterBtns = filters.map(function (f) {
      return '<button type="button" class="sc-fbtn' + (activeFocus === f.id ? ' is-active' : '') + '" data-sc-focus="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var filteredSkus = B.skus.filter(function (s) {
      if (activeFocus === "all") return true;
      if (activeFocus === "life") return (s.focus === "growth" || s.focus === "senior");
      return s.focus === activeFocus;
    });

    var skuCards = filteredSkus.map(function (s) {
      var origIdx = B.skus.indexOf(s);
      var title = tx(s.nameEn, s.nameId);
      var skuHref = (window.__SC_BUILT_FILES && window.__SC_BUILT_FILES.indexOf("product__" + s.slug + ".html") !== -1)
        ? ("./product__" + s.slug + ".html")
        : "./brand-story.html#spec-matrix";
      var skuWa = P.waMain("Hello sisPet Inc., I would like B2B / ODM specifications for " + s.code + " " + s.nameEn + ".");

      return (
        '<article class="sc-sku-card">' +
          '<div>' +
            '<div class="sc-sku-visual">' +
              '<img class="bg-cat" src="' + s.photo + '" alt="' + title + '" loading="lazy">' +
              '<span class="sc-sku-code-pill">' + s.code + ' • ' + tx(s.badgeEn, s.badgeId) + '</span>' +
              '<span class="sc-sku-stage-lbl">' + tx(s.stageEn, s.stageId) + '</span>' +
              '<img class="sc-sku-pouch-float" src="' + skuPackSvg(origIdx) + '" alt="' + s.code + ' Concept Pouch" loading="lazy">' +
            '</div>' +
            '<div class="sc-sku-body">' +
              '<div>' +
                '<h3 style="margin:0 0 6px;font-size:18.5px;font-weight:800;color:var(--ob-navy);">' + title + '</h3>' +
                '<p style="margin:0;font-size:13.4px;color:var(--ob-muted);line-height:1.6;">' + tx(s.descEn, s.descId) + '</p>' +
                '<div class="sc-ga-strip">' +
                  '<div class="sc-ga-cell"><small>' + tx("Crude Protein", "Protein") + '</small><strong>' + s.protein + '</strong></div>' +
                  '<div class="sc-ga-cell"><small>' + tx("Crude Fat", "Lemak") + '</small><strong>' + s.fat + '</strong></div>' +
                  '<div class="sc-ga-cell"><small>Ca : P</small><strong>' + s.caP + '</strong></div>' +
                '</div>' +
                '<div style="font-size:12.2px;color:var(--ob-ink);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:9px;padding:8px 10px;">' +
                  '<strong style="color:var(--ob-brand);">' + tx("Key Inputs: ", "Bahan Utama: ") + '</strong>' + tx(s.rawEn, s.rawId) +
                '</div>' +
                '<div class="sc-pack-chips">' +
                  '<span class="sc-pack-chip">50g Trial</span>' +
                  '<span class="sc-pack-chip is-concept">1.0kg Concept</span>' +
                  '<span class="sc-pack-chip">2.0kg</span>' +
                  '<span class="sc-pack-chip">3.4kg</span>' +
                  '<span class="sc-pack-chip">8.5kg Cattery</span>' +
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
      return '<div class="sc-pack-tier-box"><strong>' + pk.size + '</strong><span>' + tx(pk.en, pk.id) + '</span></div>';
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
      /* 1. HERO WITH TOP-RIGHT ODM BANNER & INTERACTIVE CONCEPT DESIGN SWITCHER */
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopCallout() +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Scarlett the Cat — <em>Human-Grade Functional Feline Cuisine</em>", "Scarlett the Cat — <em>Kuliner Fungsional Kucing Human-Grade</em>") + '</h1>' +
            '<p>' + tx("Inspired by Korean restorative food science ('Every Daily Bowl as Preventative Care') and engineered under SISTAR's N.B.S. (Nutri Balance System). Formulated in Korea with fresh deboned chicken, raw salmon, and targeted botanicals—with zero meat-meal by-products or synthetic preservatives.", "Terinspirasi sains nutrisi restoratif Korea ('Setiap Sajian Harian sebagai Perawatan Preventif') dan dirancang melalui N.B.S. (Nutri Balance System). Menggunakan ayam segar tanpa tulang &amp; salmon murni di fasilitas pangan Korea—tanpa meat-meal maupun pengawet sintetis.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#lineup-showcase">' + tx("Explore 6 Feline SKUs ↓", "Jelajahi 6 SKU Kucing ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="./brand-story.html">' + tx("Concept Design &amp; N.B.S. Story →", "Desain Konsep &amp; Kisah N.B.S. →") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">🏭 ' + tx("Commission Custom ODM", "Pesan Produksi ODM") + '</a>' +
            '</div>' +
          '</div>' +

          '<div class="sc-hero-showcase">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ PACKAGE LINEUP PREVIEW (CONCEPT DESIGN)</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;color:#CBD5E1;">B2B &amp; ODM Ready</span>' +
            '</div>' +
            '<div class="sc-concept-tabs">' +
              '<button type="button" class="sc-ctab' + (heroConceptTab==="a"?" is-active":"") + '" data-ctab="a">Concept A (Crimson)</button>' +
              '<button type="button" class="sc-ctab' + (heroConceptTab==="b"?" is-active":"") + '" data-ctab="b">Concept B (Ivory N.B.S.)</button>' +
              '<button type="button" class="sc-ctab' + (heroConceptTab==="all"?" is-active":"") + '" data-ctab="all">6-SKU Colorways</button>' +
            '</div>' +
            '<div class="sc-concept-viewport" id="sc-hero-vp">' + renderHeroConceptViewport() + '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 2. KPI BAR */
      '<section class="sc-kpi-bar"><div class="ob-container"><div class="sc-kpi-grid">' +
        '<div class="sc-kpi-item"><div class="sc-kpi-num">6 FELINE SKUs</div><div class="sc-kpi-lbl">' + tx("Targeted Preventative Care", "6 Fokus Kesehatan Kucing") + '</div><div class="sc-kpi-sub">Hairball • Coat • Calm • Fit • Kitten • 7+</div></div>' +
        '<div class="sc-kpi-item"><div class="sc-kpi-num">32% – 36% CP</div><div class="sc-kpi-lbl">' + tx("Fresh Raw Meat Core", "Basis Daging Segar Murni") + '</div><div class="sc-kpi-sub">' + tx("Deboned Chicken &amp; Raw Salmon", "Ayam Tanpa Tulang &amp; Salmon Segar") + '</div></div>' +
        '<div class="sc-kpi-item"><div class="sc-kpi-num">0% MEAT-MEAL</div><div class="sc-kpi-lbl">' + tx("Human-Grade Food Facility", "Fasilitas Standar Pangan Korea") + '</div><div class="sc-kpi-sub">' + tx("Zero Synthetic Preservatives", "Tanpa Pengawet Sintetis") + '</div></div>' +
        '<div class="sc-kpi-item"><div class="sc-kpi-num">50g – 8.5kg</div><div class="sc-kpi-lbl">' + tx("B2B &amp; Custom ODM Formats", "Opsi Kemasan B2B &amp; ODM") + '</div><div class="sc-kpi-sub">' + tx("Trial • Retail • Cattery • Private Label", "Sampel • Ritel • Cattery • Merek Sendiri") + '</div></div>' +
      '</div></div></section>' +

      /* 3. HUMAN-GRADE PHILOSOPHY SPLIT */
      '<section class="ob-section is-white"><div class="ob-container"><div class="sc-split-2">' +
        '<div>' +
          '<span class="sc-eyebrow">' + tx("PREVENTATIVE FELINE GASTRONOMY • N.B.S.", "GASTRONOMI PREVENTIF KUCING • N.B.S.") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Why Leading Pet Retailers &amp; ODM Founders Choose <em>Human-Grade Fresh Meat</em>", "Mengapa Ritel Modern &amp; Mitra ODM Memilih <em>Daging Segar Human-Grade</em>") + '</h2>' +
          '<p class="sc-sec-desc" style="margin-bottom:18px;">' + tx("Cats are obligate carnivores sensitive to oxidized fats and rendered by-product meals. Scarlett the Cat utilizes fresh food-grade poultry and raw salmon processed with potable-standard water and enclosed Chain-Vey hygiene—delivering unmistakable palatability and clean urinary/digestive outcomes.", "Kucing adalah karnivora sejati yang sensitif terhadap tepung hasil sampingan. Scarlett the Cat menggunakan ayam segar tanpa tulang dan salmon murni dengan proses higienis tertutup Chain-Vey—menghasilkan kelezatan alami serta kesehatan saluran kemih dan pencernaan.") + '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-outline" href="./brand-story.html">' + tx("Explore Full N.B.S. Science &amp; Concept Lab →", "Pelajari Sains N.B.S. &amp; Desain Konsep →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div><img src="./storage/human-grade-comparison.svg" alt="Human-Grade vs Conventional Comparison" style="width:100%;height:auto;display:block;border-radius:16px;box-shadow:0 14px 34px -12px rgba(11,31,58,0.12);"></div>' +
      '</div></div></section>' +

      /* 4. INTERACTIVE 6-SKU FUNCTIONAL LINEUP */
      '<section id="lineup-showcase" class="ob-section"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">' + tx("6 FUNCTIONAL DRY FORMULAS • B2B & ODM LINEUP", "6 FORMULA KERING FUNGSIONAL • LINI B2B & ODM") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Tailored Daily Prescriptions for <em>Six Feline Life &amp; Health Needs</em>", "Nutrisi Harian Terukur untuk <em>Enam Kebutuhan Kesehatan Kucing</em>") + '</h2>' +
          '<p class="sc-sec-desc">' + tx("Target analytical values below reflect our baseline Korean human-grade recipes. All 6 formulas are available for B2B wholesale pre-booking or custom private-label ODM via sisPet Inc.", "Nilai analisis di bawah mengacu pada standar formulasi pabrik Korea kami. Seluruh 6 formula tersedia untuk distribusi B2B maupun produksi ODM merek sendiri melalui sisPet Inc.") + '</p>' +
        '</div>' +
        '<div class="sc-filter-bar">' + filterBtns + '</div>' +
        '<div class="ob-grid-3">' + skuCards + '</div>' +
      '</div></section>' +

      /* 5. B2B PACK OPTIONS & TURNKEY SISPET INC. ODM CUSTOMIZER */
      '<section id="odm-customizer" class="ob-section is-white"><div class="ob-container">' +
        '<div class="sc-odm-banner">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:18px;">' +
            '<div style="max-width:760px;">' +
              '<span class="ob-kicker" style="margin-bottom:10px;">🏭 TURNKEY KOREAN ODM &amp; B2B PACKAGING OPTIONS</span>' +
              '<h2 style="margin:0 0 10px;font-size:clamp(23px,2.7vw,34px);font-weight:800;color:#FFFFFF;">' +
                tx("Distribute <em>Scarlett the Cat</em> — Or Launch <em>Your Own Brand</em> on This Exact Formula Line", "Distribusikan <em>Scarlett the Cat</em> — Atau Luncurkan <em>Merek Eksklusif Anda</em> di Lini Formula Ini") +
              '</h2>' +
              '<p style="margin:0;color:#E2E8F0;font-size:14.5px;line-height:1.68;">' +
                tx("Whether you are a regional distributor/cattery ordering Scarlett B2B packs, or a retail chain/brand owner seeking Korean human-grade ODM manufacturing, sisPet Inc. (*sc- sistar company) handles R&D customization, pouch design, HACCP/ISO 9001 production, and export/Team RA licensing.", "Baik Anda distributor/cattery yang memesan lini B2B Scarlett, maupun pemilik jaringan toko/brand yang ingin memproduksi merek sendiri (ODM) berstandar human-grade Korea, sisPet Inc. menangani desain kemasan, produksi HACCP/ISO 9001, hingga izin ekspor-impor.") +
              '</p>' +
            '</div>' +
            '<a class="ob-btn ob-btn-gold" href="../proposals.html">🔥 ' + tx("View SISTAR Fair B2B Perks ↗", "Lihat Promo SISTAR Fair ↗") + '</a>' +
          '</div>' +
          '<div class="sc-pack-tier-grid">' + packBoxes + '</div>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">🏭 ' + tx("Request Custom ODM Proposal (WhatsApp)", "Minta Proposal Produksi ODM (WA)") + '</a>' +
            '<a class="ob-btn ob-btn-wa" href="' + P.waMain(b2bMsg) + '" target="_blank" rel="noopener">💬 ' + tx("Request Scarlett B2B Offer Sheet", "Minta Offer Sheet B2B Scarlett") + '</a>' +
            '<a class="ob-btn ob-btn-glass" href="mailto:' + P.email + '?subject=' + encodeURIComponent("[Scarlett the Cat — B2B / Custom ODM Inquiry]") + '">✉ ' + P.email + '</a>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 6. PARTNERED KOREAN MANUFACTURING FACILITY 6 PILLARS */
      '<section id="facility-snapshot" class="ob-section"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">' + tx("PARTNERED KOREAN MANUFACTURING FACILITY • HACCP & ISO 9001", "FASILITAS MANUFAKTUR KOREA • HACCP & ISO 9001") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Produced Under <em>Strict 6-Pillar Cleanroom &amp; QC Engineering</em>", "Diproduksi dengan <em>6 Pilar Rekayasa Ruang Bersih &amp; Kontrol Kualitas</em>") + '</h2>' +
          '<p class="sc-sec-desc">' + tx("From mycotoxin and NIR nutrient screening at raw-material intake to enclosed Chain-Vey conveying and 3-zone positive-pressure HVAC separation.", "Mulai dari uji mikotoksin dan analisis nutrisi NIR saat bahan baku tiba hingga konveyor tertutup Chain-Vey serta pemisahan tata udara HVAC 3-zona.") + '</p>' +
        '</div>' +
        '<div class="ob-grid-3">' + facCards + '</div>' +
      '</div></section>';

    root.querySelectorAll("[data-ctab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        heroConceptTab = btn.getAttribute("data-ctab");
        renderHomePage(root);
      });
    });
    root.querySelectorAll("[data-sc-focus]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFocus = btn.getAttribute("data-sc-focus");
        renderHomePage(root);
      });
    });
  }

  /* ========================================================================
     PAGE 2: CONCEPT DESIGN LAB & N.B.S. BRAND STORY (brand-story.html)
     ======================================================================== */
  function renderStoryPage(root) {
    var tx = P.tx;
    var odmMsg = "Hello sisPet Inc., after reviewing the Scarlett the Cat Concept Design Lab & N.B.S. specs, we would like to discuss B2B / Custom ODM collaboration.";

    var cropClsB = (isRealDualPhotoB() && !showFullSheetB) ? "is-front-crop" : (isRealDualPhotoB() ? "is-full-sheet" : "");
    var toggleSheetBtn = isRealDualPhotoB()
      ? '<button type="button" id="sc-toggle-sheetb" class="ob-btn ob-btn-outline" style="min-height:36px;padding:6px 12px;font-size:12px;">' +
          (showFullSheetB ? tx("Focus Front Pouch", "Fokus Tampilan Depan") : tx("View Full Front/Back Sheet", "Lihat Lembar Depan & Belakang")) +
        '</button>'
      : '';

    var sixColorPacks = B.skus.map(function (s, idx) {
      return (
        '<div class="ob-card" style="text-align:center;padding:18px;">' +
          '<img src="' + skuPackSvg(idx) + '" alt="' + s.code + '" style="width:100%;max-width:170px;height:auto;margin:0 auto 10px;display:block;">' +
          '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-brand);">' + s.code + '</span>' +
          '<strong style="display:block;font-size:14.5px;color:var(--ob-navy);margin:4px 0;">' + tx(s.nameEn, s.nameId) + '</strong>' +
          '<span style="font-size:12px;color:var(--ob-muted);">' + tx(s.badgeEn, s.badgeId) + '</span>' +
        '</div>'
      );
    }).join("");

    var pantryItems = [
      { img: "./storage/ing-salmon.jpg",          tag: "FRESH MARINE PROTEIN",  en: "Raw Food-Grade Salmon",           id: "Salmon Segar Standar Pangan",    descEn: "Rich in EPA/DHA Omega-3 fatty acids and highly digestible amino acids for feline skin barrier & coat luster.", descId: "Kaya asam lemak Omega-3 EPA/DHA serta asam amino berdaya cerna tinggi untuk kesehatan kulit & kilau bulu." },
      { img: "./storage/ing-fresh-poultry.jpg",   tag: "OBLIGATE CARNIVORE CORE",en: "Fresh Deboned Chicken",          id: "Daging Ayam Segar Tanpa Tulang", descEn: "Clean human-grade lean poultry muscle providing essential Taurine and high palatability without rendered meat-meal.", descId: "Daging ayam segar tanpa tepung hasil sampingan yang menyuplai Taurin esensial dan kelezatan alami." },
      { img: "./storage/ing-berries-herbs.jpg",   tag: "URINARY & ANTIOXIDANT", en: "Whole Blueberries & Cranberries", id: "Blueberry & Cranberry Utuh",     descEn: "Polyphenols and proanthocyanidins supporting feline urinary tract health and cellular antioxidant protection.", descId: "Polifenol dan antioksidan alami yang mendukung kesehatan saluran kemih serta daya tahan seluler kucing." },
      { img: "./storage/story-herbs-botanical.jpg",tag:"FUNCTIONAL PHYTO-CARE", en: "L-Theanine, Psyllium & Prebiotics",id: "L-Theanine, Psyllium & Prebiotik",descEn: "Targeted botanical fibers for gentle hairball transit alongside green-tea L-Theanine & chamomile for indoor calm.", descId: "Serat alami pendorong hairball serta L-Theanine teh hijau & chamomile untuk ketenangan kucing indoor." }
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
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td style="font-weight:800;"><a href="./product__' + s.slug + '.html" style="color:var(--ob-brand);text-decoration:underline;">' + tx(s.nameEn, s.nameId) + ' →</a></td>' +
          '<td>' + tx(s.stageEn, s.stageId) + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fiber + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-size:12.3px;color:var(--ob-muted);">' + tx(s.rawEn, s.rawId) + '</td>' +
        '</tr>'
      );
    }).join("");

    root.innerHTML =
      /* HERO */
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopCallout() +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Concept Design Lab &amp; <em>N.B.S. Feline Nutrition Science</em>", "Laboratorium Desain Konsep &amp; <em>Sains Nutrisi Kucing N.B.S.</em>") + '</h1>' +
            '<p>' + tx("Discover how sisPet Inc. (*sc- sistar company) combines Korea's human-grade restorative pet food engineering with luxury packaging concepts—ready for regional B2B distribution or custom private-label ODM.", "Pelajari bagaimana sisPet Inc. (*sc- sistar company) memadukan rekayasa pakan human-grade Korea dengan konsep kemasan mewah—siap untuk distribusi B2B maupun kustomisasi merek sendiri (ODM).") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#concept-lab">' + tx("Package Concept Preview ↓", "Pratinjau Konsep Kemasan ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#spec-matrix">' + tx("6-SKU Nutritional Matrix ↓", "Tabel Perbandingan 6 SKU ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank">🏭 ' + tx("Customize for Your Brand", "Kustomisasi Merek ODM") + '</a>' +
            '</div>' +
          '</div>' +
          '<div style="border-radius:20px;overflow:hidden;border:1.5px solid rgba(253,230,138,0.4);box-shadow:0 20px 44px rgba(0,0,0,0.3);">' +
            '<img src="./storage/story-cat-dining.jpg" alt="Scarlett Feline Gastronomy" style="width:100%;height:285px;object-fit:cover;display:block;">' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 1. N.B.S. ARCHITECTURE */
      '<section class="ob-section is-white"><div class="ob-container"><div class="sc-split-2">' +
        '<div>' +
          '<span class="sc-eyebrow">' + tx("SISTAR NUTRI BALANCE SYSTEM (N.B.S.)", "SISTEM KESEIMBANGAN NUTRISI SISTAR (N.B.S.)") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Restorative Feline Care — <em>Daily Food as Preventative Medicine</em>", "Perawatan Restoratif Kucing — <em>Pakan Harian sebagai Nutrisi Preventif</em>") + '</h2>' +
          '<p class="sc-sec-desc" style="margin-bottom:14px;">' + tx("Developed by sisPet Inc. and sisLab in partnership with Korean veterinarians and PhD nutritionists, every Scarlett recipe replaces cheap rendered meat-meals with fresh deboned chicken and raw salmon.", "Dikembangkan oleh sisPet Inc. dan sisLab bersama dokter hewan serta pakar nutrisi Korea, setiap resep Scarlett menggantikan tepung meat-meal dengan daging ayam segar dan salmon murni.") + '</p>' +
          '<p class="sc-sec-desc">' + tx("Potable-grade water processing, controlled urinary magnesium/calcium-phosphorus ratios, and targeted superfoods help address indoor cats' most frequent clinical concerns—hairballs, urinary stress, coat dullness, and post-sterilization weight gain.", "Penggunaan air standar layak minum, kontrol rasio mineral saluran kemih, serta superfood terarah membantu menjawab masalah utama kucing indoor: hairball, stres kemih, bulu kusam, hingga berat badan pasca-steril.") + '</p>' +
        '</div>' +
        '<div><img src="./storage/nbs-feline-diagram.svg" alt="N.B.S. Feline Architecture" style="width:100%;height:auto;display:block;border-radius:18px;box-shadow:0 16px 38px -12px rgba(11,31,58,0.18);"></div>' +
      '</div></div></section>' +

      /* 2. CONCEPT PACKAGE DESIGN LAB (CONCEPT A vs CONCEPT B + 6 COLORWAYS) */
      '<section id="concept-lab" class="ob-section"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">✦ PACKAGE LINEUP PREVIEW • CONCEPT DESIGN A &amp; B</span>' +
          '<h2 class="sc-sec-title">' + tx("Packaging Concept Preview — <em>Built for Shelf Authority &amp; ODM Flexibility</em>", "Pratinjau Desain Konsep Kemasan — <em>Mewah di Rak &amp; Fleksibel untuk ODM</em>") + '</h2>' +
          '<p class="sc-sec-desc">' + tx("Below are our active packaging concept directions currently under refinement for Scarlett the Cat. B2B partners may pre-book Scarlett retail/bulk formats, while ODM partners can adapt pouch finishes, barrier structures, and net weights (50g to 8.5kg) under their own brand identity.", "Di bawah ini adalah dua arah desain konsep kemasan Scarlett the Cat yang sedang dikembangkan. Mitra B2B dapat memesan lini Scarlett, sementara mitra ODM dapat menyesuaikan desain kemasan, material kedap udara, dan ukuran (50g–8.5kg) dengan merek sendiri.") + '</p>' +
        '</div>' +

        '<div class="sc-concept-lab-grid" style="margin-bottom:32px;">' +
          '<div class="sc-lab-card">' +
            '<div class="sc-lab-img-wrap"><span class="sc-concept-badge-float">CONCEPT DESIGN A • ROYAL SCARLET</span><img src="' + B.conceptA + '" alt="Concept Design A"></div>' +
            '<h3 style="margin:0 0 6px;font-size:20px;color:var(--ob-navy);">' + tx("Concept A — Deep Scarlet Gourmet Stand-Up Zipper Pouch", "Konsep A — Pouch Berdiri Zipper Merah Scarlet Gourmet") + '</h3>' +
            '<p style="margin:0;font-size:13.6px;color:var(--ob-muted);">' + tx("Matte burgundy-crimson barrier film with gold foil typography, fresh salmon &amp; blueberry culinary photography, and resealable top-zipper freshness lock.", "Material kedap udara merah burgundy matte dengan aksen emas, visual kuliner salmon segar &amp; blueberry, serta kunci zipper penjaga kesegaran.") + '</p>' +
          '</div>' +
          '<div class="sc-lab-card">' +
            '<div class="sc-lab-img-wrap"><span class="sc-concept-badge-float">CONCEPT DESIGN B • IVORY N.B.S. EDITION</span><img class="' + cropClsB + '" src="' + B.conceptB + '" alt="Concept Design B"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;">' +
              '<h3 style="margin:0;font-size:20px;color:var(--ob-navy);">' + tx("Concept B — Warm Ivory &amp; Burgundy N.B.S. Apothecary Pouch", "Konsep B — Pouch Klasik Ivory &amp; Burgundy N.B.S.") + '</h3>' +
              toggleSheetBtn +
            '</div>' +
            '<p style="margin:0;font-size:13.6px;color:var(--ob-muted);">' + tx("Clean clinical-botanical cream front layout emphasizing functional seals (High Protein, Grain-Free, Hairball, Urinary, Skin &amp; Coat) and guaranteed macro badges.", "Tata letak krem bersih bergaya klinis-botani yang menonjolkan ikon fungsi kesehatan (Hairball, Kemih, Kulit &amp; Bulu) untuk kepercayaan klinik dan pet shop.") + '</p>' +
          '</div>' +
        '</div>' +

        '<h3 style="font-size:20px;font-weight:800;color:var(--ob-navy);margin:0 0 14px;">' + tx("6-SKU Functional Color-Coding Concept System", "Sistem Konsep 6 Warna Kemasan Berdasarkan Fungsi Kesehatan") + '</h3>' +
        '<div class="ob-grid-3" style="grid-template-columns:repeat(auto-fit,minmax(185px,1fr));">' + sixColorPacks + '</div>' +
      '</div></section>' +

      /* 3. HUMAN-GRADE RAW INGREDIENT PANTRY */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">' + tx("HUMAN-GRADE RAW INGREDIENT PANTRY", "BAHAN BAKU SEGAR KUALITAS PANGAN") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Clean Food-Grade Inputs — <em>Screened by NIR &amp; Mycotoxin QC</em>", "Bahan Segar Terpilih — <em>Lolos Uji NIR &amp; Skrining Mikotoksin</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-4">' + pantryItems + '</div>' +
      '</div></section>' +

      /* 4. 6-SKU FULL COMPARISON MATRIX TABLE */
      '<section id="spec-matrix" class="ob-section"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">' + tx("TECHNICAL SPECIFICATION MATRIX", "MATRIKS SPESIFIKASI TEKNIS 6 SKU") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Complete 6-SKU Nutritional &amp; Functional Architecture", "Perbandingan Nutrisi &amp; Bahan Aktif 6 Formula Scarlett") + '</h2>' +
          '<p class="sc-sec-desc">' + tx("Note: Analytical targets below represent baseline Korean manufacturing specifications; final registered values and pack weights (50g / 1kg / 2kg / 3.4kg / 8.5kg) can be tailored per destination market or sisPet Inc. ODM contract.", "Catatan: Target analisis di bawah merupakan spesifikasi dasar lini pabrik Korea kami; nilai registrasi akhir dan ukuran kemasan (50g–8.5kg) dapat disesuaikan menurut regulasi pasar atau kontrak ODM sisPet Inc.") + '</p>' +
        '</div>' +
        '<div class="sc-table-wrap">' +
          '<table class="sc-spec-table">' +
            '<thead><tr>' +
              '<th>Code</th>' +
              '<th>' + tx("Formula Name", "Nama Formula") + '</th>' +
              '<th>' + tx("Target Cat Stage", "Tahap Usia Kucing") + '</th>' +
              '<th>Protein</th><th>Fat</th><th>Fiber</th><th>Ca : P</th>' +
              '<th>' + tx("Key Fresh &amp; Functional Ingredients", "Bahan Segar &amp; Aktif Utama") + '</th>' +
            '</tr></thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="ob-btn-row" style="margin-top:24px;">' +
          '<a class="ob-btn ob-btn-orange" href="' + P.waMain(odmMsg) + '" target="_blank">🏭 ' + tx("Discuss Custom ODM / B2B Supply via WhatsApp", "Konsultasi Produksi ODM / Suplai B2B via WA") + '</a>' +
          '<a class="ob-btn ob-btn-outline" href="./index.html">← ' + tx("Back to Scarlett Flagship Home", "Kembali ke Beranda Scarlett") + '</a>' +
        '</div>' +
      '</div></section>';

    var tBtn = document.getElementById("sc-toggle-sheetb");
    if (tBtn) {
      tBtn.addEventListener("click", function () {
        showFullSheetB = !showFullSheetB;
        renderStoryPage(root);
      });
    }
  }

  function bootStage2() {
    var homeEl  = document.getElementById("sc-home-app");
    var storyEl = document.getElementById("sc-story-app");
    if (homeEl)  renderHomePage(homeEl);
    if (storyEl) renderStoryPage(storyEl);
  }

  document.addEventListener("DOMContentLoaded", bootStage2);
  P.onLangChange(bootStage2);
})();