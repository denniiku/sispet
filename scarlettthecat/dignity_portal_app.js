/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — US & Korean Benchmark High-Density App
   Powers Overview, Formulas (Catalog + N.B.S.), Enriched PDPs & Korean ODM Whitepaper
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var isCat = (B.theme === "cat");
  var activeFilter = "all";
  var searchQuery  = "";
  var pickedSkus   = B.skus.slice(0, 3).map(function (s) { return s.code; });
  var quoteTrack   = "Custom Private-Label Korean ODM (sisPet Inc.)";
  var galIndex     = 0;
  var pdpTrack     = "b2b";
  var pdpPackIdx   = 2; /* 2.0 kg Standard Retail */
  var petWeight    = isCat ? 4 : 10;

  /* Rich Clinical, Functional & Extended Nutritional Metadata per SKU */
  function getEnrichedMeta(sku, idx) {
    var num = idx + 1;
    var pfx = isCat ? "stc-" : "fyd-";
    var pkg = sku.pkgImg || ("./storage/packages/" + pfx + (num < 10 ? "0" + num : num) + ".png");
    var isLarge = sku.slug.indexOf("large-bite") !== -1;
    var isMicro = (sku.slug.indexOf("kitten") !== -1 || sku.slug.indexOf("puppy") !== -1);
    var isSmall = sku.slug.indexOf("eye") !== -1;

    var kibble = isLarge ? "13.0 mm Large Bite" : (isMicro ? (isCat ? "6.0 mm Micro" : "6.5 mm Micro") : (isSmall ? "7.5 mm Small" : "8.0 mm Regular"));
    var kcal   = isCat
      ? (sku.focus === "weight" ? "3,420 kcal/kg" : (sku.focus === "growth" ? "3,920 kcal/kg" : "3,680 kcal/kg"))
      : (sku.focus === "weight" ? "3,120 kcal/kg" : (sku.focus === "growth" ? "3,780 kcal/kg" : "3,410 kcal/kg"));

    var extraActives = isCat
      ? "Taurine 0.22% min • Omega-6 2.6% min • Omega-3 0.65% min"
      : (sku.focus === "joint"
          ? "Glucosamine 900 mg/kg • Chondroitin 650 mg/kg • Omega-3 0.60%"
          : (sku.focus === "weight"
              ? "L-Carnitine 300 mg/kg • Omega-6 2.1% • Dietary Fiber Matrix"
              : "Omega-6 2.4% min • Omega-3 0.55% min • 3rd-Gen Synbiotics"));

    var rationaleEn = isCat
      ? "Obligate carnivores fed high-ash rendered meat-meals often experience lower urinary tract irritation, dry coat sebum, or hairball impaction. " + sku.nameEn + " replaces rendered meals with fresh chilled meat injected via Korean FMIS twin-screw extrusion, preserving amino-acid bioavailability and natural palatability while calibrating urinary pH minerals."
      : "Companion dogs require targeted preventative nutrition matched to both jaw mechanics and life-stage metabolism. " + sku.nameEn + " pairs fresh human-grade deboned meats (FMIS direct extrusion, zero rendered meat-meal) with standardized functional actives vacuum-coated post-drying to preserve heat-sensitive bio-activity.";

    var rationaleId = isCat
      ? "Kucing adalah karnivora sejati yang sensitif terhadap tepung meat-meal berabu tinggi. " + sku.nameId + " menggunakan injeksi daging segar dingin (FMIS Twin-Screw Extrusion) tanpa meat-meal untuk menjaga daya serap asam amino, kelezatan alami, serta keseimbangan mineral saluran kemih."
      : "Anjing membutuhkan nutrisi preventif yang selaras dengan ukuran rahang dan metabolisme usia. " + sku.nameId + " memadukan daging segar kualitas pangan (tanpa meat-meal) dengan bahan aktif fungsional yang dilapiskan secara vakum suhu rendah agar khasiat biologisnya terjaga.";

    return {
      pkg: pkg,
      kibble: kibble,
      kcal: kcal,
      moisture: "10.0% max",
      extraActives: extraActives,
      rationaleEn: rationaleEn,
      rationaleId: rationaleId
    };
  }

  function buildTopOdmBar(topic) {
    var tx = P.tx;
    var msg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we want to inquire about Custom Korean ODM / B2B distribution referencing " + B.brandName + " (" + topic + ").";
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ ' + B.brandName.toUpperCase() + ' • US-BENCHMARK PACKAGING &amp; KOREAN HUMAN-GRADE NUTRITION</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 KOREAN ODM</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Turnkey Private-Label ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Produce your own brand on this Korean FMIS fresh-meat line (50g–8.5kg).", "Produksi merek Anda di lini daging segar FMIS Korea ini (50g–8.5kg).") +
          '</div>' +
          '<a class="odm-btn" href="./manufacturing-facility.html#odm-turnkey">' + tx("ODM Specs →", "Spesifikasi ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSkuPackageCard(sku, idx, showCheckbox) {
    var tx = P.tx;
    var m  = getEnrichedMeta(sku, idx);
    var title = tx(sku.nameEn, sku.nameId);
    var pdpHref = "./product__" + sku.slug + ".html";
    var chkHtml = "";
    if (showCheckbox) {
      var isChk = pickedSkus.indexOf(sku.code) !== -1 ? " checked" : "";
      chkHtml = '<label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--ob-brand);cursor:pointer;"><input type="checkbox" class="dg-pick-cb" value="' + sku.code + '"' + isChk + '> ' + tx("Select for Quote", "Pilih SKU") + '</label>';
    }

    return (
      '<article class="pkg-sku-card">' +
        '<div>' +
          '<a href="' + pdpHref + '" class="pkg-studio-stage" style="text-decoration:none;">' +
            '<span class="pkg-top-code">' + sku.code + '</span>' +
            '<span class="pkg-top-kibble">' + m.kibble + '</span>' +
            '<img src="' + m.pkg + '" alt="' + title + ' Package" loading="lazy">' +
          '</a>' +
          '<div class="pkg-card-body">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
                '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-brand);">' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
                chkHtml +
              '</div>' +
              '<h3 style="margin:0 0 6px;font-size:18px;font-weight:800;"><a href="' + pdpHref + '" style="color:var(--ob-navy);text-decoration:none;">' + title + '</a></h3>' +
              '<div style="font-size:12px;font-weight:700;color:var(--ob-muted);margin-bottom:8px;">' + tx(sku.stageEn, sku.stageId) + ' &nbsp;•&nbsp; ' + m.kcal + '</div>' +
              '<p style="margin:0;font-size:13.2px;color:var(--ob-ink);line-height:1.58;">' + tx(sku.descEn, sku.descId) + '</p>' +
              '<div class="dg-ga-row">' +
                '<div class="dg-ga-box"><small>Protein</small><strong>' + sku.protein + '</strong></div>' +
                '<div class="dg-ga-box"><small>Fat</small><strong>' + sku.fat + '</strong></div>' +
                '<div class="dg-ga-box"><small>Ca : P</small><strong>' + sku.caP + '</strong></div>' +
              '</div>' +
              '<div style="font-size:11.8px;color:var(--ob-muted);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:8px;padding:7px 9px;margin-bottom:12px;">' +
                '<strong style="color:var(--ob-navy);">' + tx("Key Actives: ", "Bahan Utama: ") + '</strong>' + tx(sku.rawEn, sku.rawId) +
              '</div>' +
            '</div>' +
            '<div style="padding-top:11px;border-top:1px dashed var(--ob-border);display:flex;justify-content:space-between;align-items:center;font-size:12.8px;font-weight:800;">' +
              '<a href="' + pdpHref + '" style="color:var(--ob-brand);text-decoration:none;">' + tx("Full Technical Datasheet →", "Lembar Teknis Lengkap →") + '</a>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:#065F46;background:#ECFDF5;padding:3px 7px;border-radius:5px;">50g–8.5kg</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* ========================================================================
     VIEW 1: OVERVIEW (index.html) — US 4 Packaging Archetypes + Lineup
     ======================================================================== */
  function renderOverview(root) {
    var tx = P.tx;
    var heroBag1 = isCat ? "./storage/packages/stc-01.png" : "./storage/packages/fyd-06.png";
    var heroBag2 = isCat ? "./storage/packages/stc-02.png" : "./storage/packages/fyd-02.png";
    var heroLbl1 = isCat ? "STC-01 • Clinical White" : "FYD-06 • Architectural Spec Label";
    var heroLbl2 = isCat ? "STC-02 • Clean Human-Grade Stone" : "FYD-02 • Pro Specialist 13mm";

    var archetypes = [
      {
        tag: "ARCHETYPE A • CLINICAL PRECISION",
        bench: "US Benchmark: Hill's Science Diet / Vet Clinical",
        img: "./storage/packages/archetype-a-clinical.png",
        titleEn: "Veterinary Clinical White",
        titleId: "Putih Klinis Veteriner",
        descEn: "Matte alabaster-white barrier pouch with Swiss grid typography, composed pet portrait, raw kibble spoon, and functional color band—projecting clinical clarity for vet hospitals and pharmacies.",
        descId: "Kemasan putih matte bergaya klinis dengan tata letak grid presisi dan pita warna fungsional—memberikan kepercayaan tinggi di klinik dokter hewan."
      },
      {
        tag: "ARCHETYPE B • CLEAN HUMAN-GRADE",
        bench: "US Benchmark: Open Farm / Wellness CORE",
        img: "./storage/packages/archetype-b-cleanstone.png",
        titleEn: "Transparent Pantry Linen-Stone",
        titleId: "Linen-Stone Human-Grade Bersih",
        descEn: "Warm matte stone-linen texture highlighting whole culinary ingredients (fresh Atlantic salmon, blueberries, flaxseeds) and upfront '0% Meat-Meal' clean-label honesty.",
        descId: "Nuansa warna batu linen hangat yang menonjolkan bahan pangan segar asli (salmon segar & blueberry) serta transparansi '0% Meat-Meal'."
      },
      {
        tag: "ARCHETYPE C • ARCHITECTURAL HERITAGE",
        bench: "US Benchmark: ORIJEN / Farmina N&D",
        img: "./storage/packages/archetype-c-architectural.png",
        titleEn: "Matte Charcoal & White Spec Label",
        titleId: "Matte Gelap & Label Spesifikasi Putih",
        descEn: "Zero ornate flourishes—an authoritative crisp white apothecary specification label centered on a deep matte forest-charcoal pouch, letting protein ratios and bio-actives speak with dignity.",
        descId: "Tanpa ornamen berlebihan—label spesifikasi putih tegas di atas kemasan gelap matte yang memancarkan wibawa nutrisi kelas atas."
      },
      {
        tag: "ARCHETYPE D • PRO BREED SPECIALIST",
        bench: "US Benchmark: Purina Pro Plan Specialized",
        img: "./storage/packages/archetype-d-pronavy.png",
        titleEn: "Pro Slate-Navy & Jaw-Scale System",
        titleId: "Pro Navy Spesialis Ras & Ukuran Kibble",
        descEn: "Engineered for breeders, kennels, and specialty retail shelves—featuring brushed metallic rule lines, breed portraiture, and an actual-size 13mm Large Bite measurement callout.",
        descId: "Dirancang bagi breeder dan ritel spesialis dengan indikator ukuran butiran kibble nyata (13mm Large Bite) yang mudah dikenali di rak."
      }
    ].map(function (ar) {
      return (
        '<article class="dg-arch-card">' +
          '<div>' +
            '<div class="dg-arch-img"><span class="dg-arch-tag">' + ar.tag + '</span><img src="' + ar.img + '" alt="' + ar.titleEn + '" loading="lazy"></div>' +
            '<div class="dg-arch-body">' +
              '<div style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);font-weight:700;margin-bottom:4px;">' + ar.bench + '</div>' +
              '<h3 style="margin:0 0 6px;font-size:17.5px;font-weight:800;color:var(--ob-navy);">' + tx(ar.titleEn, ar.titleId) + '</h3>' +
              '<p style="margin:0;font-size:13px;color:var(--ob-muted);line-height:1.58;">' + tx(ar.descEn, ar.descId) + '</p>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var allCards = B.skus.map(function (s, idx) {
      return renderSkuPackageCard(s, idx, false);
    }).join("");

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildTopOdmBar("Overview") +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + B.brandName + ' — <em>' + tx(B.taglineEn, B.taglineId) + '</em></h1>' +
            '<p>' + tx("Benchmarked against leading US clinical and clean-label pet nutrition standards and manufactured in South Korea via FMIS fresh-meat twin-screw extrusion (0% rendered meat-meal, 0% synthetic preservatives). Available for B2B distribution or turnkey private-label ODM by sisPet Inc.", "Mengacu pada standar nutrisi klinis & clean-label terkemuka Amerika Serikat serta diproduksi di Korea Selatan melalui ekstrusi daging segar FMIS (0% meat-meal, 0% pengawet sintetis). Tersedia untuk distribusi B2B maupun produksi merek sendiri (ODM) oleh sisPet Inc.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#sku-packages">' + tx("Inspect All " + B.skus.length + " Packaged SKUs ↓", "Lihat " + B.skus.length + " Kemasan Produk ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#us-archetypes">' + tx("4 US Packaging Concepts ↓", "4 Konsep Kemasan AS ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./manufacturing-facility.html">🏭 ' + tx("Korean ODM &amp; Facility Specs →", "Pabrik &amp; Spesifikasi ODM →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dg-hero-pedestal">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ ACTUAL PACKAGE DESIGN SHOWCASE (DIGNITY &amp; TRUST)</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;color:#CBD5E1;">Flat-Bottom Zipper</span>' +
            '</div>' +
            '<div class="dg-hero-bags">' +
              '<div class="dg-hero-bag-box"><img src="' + heroBag1 + '" alt="Flagship Package 1"><small>' + heroLbl1 + '</small><strong>' + B.brandName + '</strong></div>' +
              '<div class="dg-hero-bag-box"><img src="' + heroBag2 + '" alt="Flagship Package 2"><small>' + heroLbl2 + '</small><strong>' + B.brandName + '</strong></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 4 US PACKAGING CONCEPT ARCHETYPES */
      '<section id="us-archetypes" class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:28px;">' +
          '<span class="dg-eyebrow">' + tx("US MAJOR PET FOOD PACKAGING BENCHMARKS • ZERO GAUDY ORNAMENTS", "REFERENSI DESAIN KEMASAN PET FOOD UTAMA AS • ELEGAN & TERPERCAYA") + '</span>' +
          '<h2 class="dg-title">' + tx("Four Dignified Packaging Architectures — <em>Ready for Retail &amp; Custom ODM</em>", "Empat Arsitektur Kemasan Berwibawa — <em>Siap untuk Ritel &amp; Kustomisasi ODM</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Great pet food packaging earns veterinarian and pet-parent trust through structured hierarchy, honest ingredient photography, and clear nutritional metrics—not flashy crowns. ODM partners can select any of these four proven US design architectures for their private-label brand.", "Kemasan pakan hewan kelas dunia membangun kepercayaan dokter hewan dan konsumen melalui hierarki informasi yang jernih serta transparansi nutrisi. Mitra ODM sisPet Inc. dapat memilih salah satu dari empat arsitektur desain ini untuk merek eksklusif Anda.") + '</p>' +
        '</div>' +
        '<div class="ob-grid-4">' + archetypes + '</div>' +
      '</div></section>' +

      /* ALL PACKAGED SKUS */
      '<section id="sku-packages" class="ob-section"><div class="ob-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:28px;">' +
          '<div>' +
            '<span class="dg-eyebrow">' + B.brandName.toUpperCase() + ' • ' + B.skus.length + ' FUNCTIONAL FORMULAS</span>' +
            '<h2 class="dg-title">' + tx("Complete Packaged Lineup — <em>Tailored by Health Condition &amp; Life Stage</em>", "Lini Kemasan Lengkap — <em>Disesuaikan Fokus Kesehatan &amp; Tahap Usia</em>") + '</h2>' +
          '</div>' +
          '<a class="ob-btn ob-btn-outline" href="./shop.html">' + tx("Open Filterable Matrix &amp; Multi-SKU Quote Builder →", "Buka Filter &amp; Matriks Perbandingan Lengkap →") + '</a>' +
        '</div>' +
        '<div class="ob-grid-3">' + allCards + '</div>' +
      '</div></section>';
  }

  /* ========================================================================
     VIEW 2: CONSOLIDATED FORMULAS & N.B.S. SCIENCE (shop.html & brand-story.html)
     ======================================================================== */
  function renderFormulasHub(root) {
    var tx = P.tx;
    var filterTabs = isCat
      ? [
          { id:"all", en:"All 6 Formulas", idTxt:"Semua 6 Formula" },
          { id:"hairball", en:"Hairball Care", idTxt:"Hairball" },
          { id:"coat", en:"Skin & Coat", idTxt:"Kulit & Bulu" },
          { id:"calming", en:"No-Stress & Urinary", idTxt:"Anti-Stres & Kemih" },
          { id:"weight", en:"Sterilized / Weight", idTxt:"Steril / Berat Ideal" },
          { id:"life", en:"Kitten & Senior 7+", idTxt:"Kitten & Senior 7+" }
        ]
      : [
          { id:"all", en:"All 12 Formulas", idTxt:"Semua 12 Formula" },
          { id:"joint", en:"Joint & Mobility (3)", idTxt:"Sendi & Mobilitas (3)" },
          { id:"coat-eye", en:"Skin, Coat & Eye (2)", idTxt:"Kulit, Bulu & Mata (2)" },
          { id:"gut-fit", en:"Gut & Weight Fit (2)", idTxt:"Usus & Berat Ideal (2)" },
          { id:"life", en:"Puppy & Senior 7+ (2)", idTxt:"Puppy & Senior 7+ (2)" },
          { id:"wellbeing", en:"Ginseng Immune & 6-in-1 (3)", idTxt:"Imun & 6-in-1 (3)" },
          { id:"large", en:"Large Bite 13mm (2)", idTxt:"Large Bite 13mm (2)" }
        ];

    var fBtns = filterTabs.map(function (f) {
      return '<button type="button" class="dg-fbtn' + (activeFilter === f.id ? ' is-active' : '') + '" data-dg-f="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var q = searchQuery.trim().toLowerCase();
    var shown = [];
    B.skus.forEach(function (s, idx) {
      var okF = true;
      if (activeFilter !== "all") {
        if (activeFilter === "life") okF = (s.focus === "growth" || s.focus === "senior");
        else if (activeFilter === "coat-eye") okF = (s.focus === "coat" || s.focus === "eye");
        else if (activeFilter === "gut-fit") okF = (s.focus === "gut" || s.focus === "weight");
        else if (activeFilter === "wellbeing") okF = (s.focus === "immune" || s.focus === "wellbeing");
        else if (activeFilter === "large") okF = (s.slug.indexOf("large-bite") !== -1);
        else okF = (s.focus === activeFilter);
      }
      var hay = (s.code + " " + s.nameEn + " " + s.nameId + " " + s.rawEn + " " + s.descEn).toLowerCase();
      if (okF && (!q || hay.indexOf(q) !== -1)) shown.push({ sku: s, idx: idx });
    });

    var gridHtml = shown.map(function (item) {
      return renderSkuPackageCard(item.sku, item.idx, true);
    }).join("");

    var matrixRows = B.skus.map(function (s, idx) {
      var m = getEnrichedMeta(s, idx);
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td><a href="./product__' + s.slug + '.html" style="font-weight:800;color:var(--ob-navy);text-decoration:underline;">' + tx(s.nameEn, s.nameId) + '</a></td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kibble + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kcal + '</td>' +
          '<td style="font-size:12.2px;color:var(--ob-muted);">' + m.extraActives + '</td>' +
        '</tr>'
      );
    }).join("");

    var quoteMsg =
      "[sisPet Inc. | PT. SISTAR Indonesia — " + B.brandName + " Formula Quote]\n" +
      "• Track: " + quoteTrack + "\n" +
      "• Selected SKUs (" + pickedSkus.length + "): " + (pickedSkus.length ? pickedSkus.join(", ") : "All " + B.skus.length + " SKUs") + "\n" +
      "• Pack Formats: 50g Trial / 1.0kg / 2.0kg / 3.4kg / 8.5kg Bulk";

    root.innerHTML =
      '<section class="ob-hero" style="padding:40px 0 44px;"><div class="ob-container">' +
        buildTopOdmBar("Formulas & N.B.S. Nutritional Science") +
        '<h1>' + B.brandName + ' — <em>' + tx("Complete " + B.skus.length + "-Formula Technical Catalog &amp; N.B.S. Science", "Katalog Teknis " + B.skus.length + " Formula &amp; Sains Nutrisi N.B.S.") + '</em></h1>' +
        '<p style="max-width:860px;margin:0;">' + tx("Every recipe is formulated with fresh food-grade meat (0% rendered meat-meal), calibrated calcium-to-phosphorus mineral ratios, and vacuum-coated bio-actives in compliance with AAFCO &amp; FEDIAF nutritional guidelines.", "Setiap resep diformulasikan dengan daging segar kualitas pangan (0% meat-meal), rasio mineral Ca:P terukur, dan pelapisan vakum bahan aktif sesuai pedoman nutrisi AAFCO &amp; FEDIAF.") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        /* MULTI-SKU B2B & ODM QUOTE BAR */
        '<div style="background:var(--ob-navy);color:#FFF;border-radius:18px;padding:20px 24px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-gold);font-weight:800;">✦ MULTI-SKU B2B &amp; ODM QUOTE TRAY</span>' +
            '<div style="font-size:16px;font-weight:800;margin-top:2px;">' + tx("Selected SKUs: ", "SKU Terpilih: ") + '<span style="color:var(--ob-gold);">' + (pickedSkus.length ? pickedSkus.join(", ") : "All") + '</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
            '<select id="dg-qtrack" style="height:42px;border-radius:9px;padding:0 12px;font-weight:700;border:none;">' +
              '<option value="Custom Private-Label Korean ODM (sisPet Inc.)"' + (quoteTrack.indexOf("Custom")===0?" selected":"") + '>' + tx("Track: Custom ODM Private-Label", "Jalur: Produksi Merek Sendiri (ODM)") + '</option>' +
              '<option value="B2B Wholesale Distribution"' + (quoteTrack.indexOf("B2B")===0?" selected":"") + '>' + tx("Track: B2B Wholesale Distribution", "Jalur: Distribusi Grosir B2B") + '</option>' +
            '</select>' +
            '<a class="ob-btn ob-btn-wa" href="' + P.waMain(quoteMsg) + '" target="_blank">💬 ' + tx("Send Quote via WhatsApp", "Kirim via WhatsApp") + '</a>' +
          '</div>' +
        '</div>' +

        /* SEARCH & FILTER */
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">' +
          '<input type="text" id="dg-search" value="' + searchQuery.replace(/"/g, "&quot;") + '" placeholder="' + tx("Search by SKU code, health benefit, salmon, lamb, glucosamine, ginseng...", "Cari kode SKU, manfaat kesehatan, bahan segar...") + '" style="flex:1;min-width:260px;height:44px;border-radius:10px;border:1.5px solid var(--ob-border-strong);padding:0 14px;font-size:14px;">' +
          '<span style="font-family:var(--ob-font-mono);font-size:12px;font-weight:800;color:var(--ob-navy);">' + shown.length + ' / ' + B.skus.length + ' Formulas</span>' +
        '</div>' +
        '<div class="dg-filter-bar">' + fBtns + '</div>' +
        '<div class="ob-grid-3">' + gridHtml + '</div>' +
      '</div></section>' +

      /* COMPLETE EXTENDED TECHNICAL MATRIX */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:20px;">' +
          '<span class="dg-eyebrow">N.B.S. NUTRI BALANCE SYSTEM • EXTENDED ANALYTICAL MATRIX</span>' +
          '<h2 class="dg-title">' + tx("Side-by-Side Nutritional, Kibble &amp; Bio-Active Specification", "Tabel Perbandingan Nutrisi, Ukuran Kibble &amp; Bahan Aktif") + '</h2>' +
          '<p class="dg-desc">' + tx("Analytical figures represent target baseline formulations at our partnered Korean facility; final registered guaranteed analyses adjust per destination regulatory filing or custom ODM specification.", "Angka analisis merupakan target formulasi dasar pabrik mitra Korea kami; nilai registrasi akhir menyesuaikan aturan negara tujuan atau spesifikasi kontrak ODM.") + '</p>' +
        '</div>' +
        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>Code</th><th>Formula</th><th>Kibble</th><th>Protein</th><th>Fat</th><th>Ca : P</th><th>ME (Est.)</th><th>Targeted Bio-Actives</th></tr></thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div></section>';

    var sIn = document.getElementById("dg-search");
    if (sIn) {
      sIn.addEventListener("input", function () {
        searchQuery = sIn.value;
        var p = sIn.selectionStart;
        renderFormulasHub(root);
        var el2 = document.getElementById("dg-search");
        if (el2) { el2.focus(); try { el2.setSelectionRange(p, p); } catch (e) {} }
      });
    }
    root.querySelectorAll("[data-dg-f]").forEach(function (b) {
      b.addEventListener("click", function () { activeFilter = b.getAttribute("data-dg-f"); renderFormulasHub(root); });
    });
    root.querySelectorAll(".dg-pick-cb").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var v = cb.value;
        if (cb.checked && pickedSkus.indexOf(v) === -1) pickedSkus.push(v);
        if (!cb.checked) pickedSkus = pickedSkus.filter(function (x) { return x !== v; });
        renderFormulasHub(root);
      });
    });
    var qt = document.getElementById("dg-qtrack");
    if (qt) qt.addEventListener("change", function () { quoteTrack = qt.value; renderFormulasHub(root); });
  }

  /* ========================================================================
     VIEW 3: DEEP CLINICAL & NUTRITIONAL PDP (product__*.html)
     ======================================================================== */
  function renderDeepPdp(root) {
    var tx = P.tx;
    var slug = document.body.getAttribute("data-sku-slug") || "";
    var idx = 0;
    B.skus.forEach(function (s, i) { if (s.slug === slug) idx = i; });
    var sku = B.skus[idx] || B.skus[0];
    var m   = getEnrichedMeta(sku, idx);
    var title = tx(sku.nameEn, sku.nameId);

    var slides = [
      { tag: sku.code + " • STUDIO PACKAGE DESIGN", src: m.pkg, cover: false },
      { tag: "US CLINICAL ARCHETYPE REFERENCE",     src: "./storage/packages/archetype-a-clinical.png", cover: false },
      { tag: "US ARCHITECTURAL LABEL REFERENCE",    src: "./storage/packages/archetype-c-architectural.png", cover: false },
      { tag: "COMPANION HEALTH & PALATABILITY",     src: sku.photo, cover: true }
    ];
    var curSlide = slides[galIndex] || slides[0];

    var thumbs = slides.map(function (sl, i) {
      return '<button type="button" class="dg-tbtn' + (i === galIndex ? ' is-active' : '') + '" data-gidx="' + i + '"><img src="' + sl.src + '" alt="View ' + (i+1) + '"></button>';
    }).join("");

    var packBtns = B.b2bPacks.map(function (pk, i) {
      var activeStyle = (i === pdpPackIdx) ? "background:var(--ob-navy);color:#FFF;border-color:var(--ob-navy);" : "background:#FFF;color:var(--ob-ink);";
      return '<button type="button" data-pidx="' + i + '" style="padding:9px 8px;border-radius:9px;border:1.5px solid var(--ob-border-strong);font-family:var(--ob-font-mono);font-size:12px;font-weight:800;cursor:pointer;' + activeStyle + '">' + pk.size + '</button>';
    }).join("");

    var chosenPack = B.b2bPacks[pdpPackIdx] || B.b2bPacks[2];
    var rawParts = (P.getLang() === "id" ? sku.rawId : sku.rawEn).split(",");
    var ingRows = [
      [tx("1. Primary Fresh Meat Core", "1. Inti Daging Segar Utama"), (rawParts[0] || "Fresh Deboned Meat").trim(), tx("FMIS direct chilled fresh meat slurry (0% rendered meat-meal) for high amino-acid digestibility & natural palatability.", "Injeksi daging segar dingin langsung (FMIS, 0% meat-meal) untuk daya cerna asam amino & kelezatan alami.")],
      [tx("2. Secondary Protein & Lipid", "2. Protein Pendamping & Lipid"), (rawParts[1] || "Marine Omega Oil").trim(), tx("Supplies essential fatty acids (EPA/DHA & Linoleic acid) vacuum-coated to nourish skin barrier and cellular membranes.", "Menyuplai asam lemak esensial Omega-3/6 melalui vacuum coating untuk kesehatan kulit & membran sel.")],
      [tx("3. Targeted Functional Complex", "3. Kompleks Fungsional Terarah"), rawParts.slice(2, 5).join(", ").trim() || m.extraActives, tx("Standardized preventative bio-actives calibrated for " + sku.badgeEn.toLowerCase() + ".", "Bahan aktif fungsional terukur khusus untuk dukungan " + sku.badgeId.toLowerCase() + ".")],
      [tx("4. Microbiome & Mineral Guard", "4. Sinbiotik & Keseimbangan Mineral"), (rawParts.slice(5).join(", ").trim() || "Prebiotic FOS, Chelated Minerals, Natural Tocopherols"), tx("Maintains firm low-odor stools, balanced Ca:P (" + sku.caP + "), and natural vitamin-E preservation.", "Menjaga kualitas feses padat minim bau, rasio Ca:P (" + sku.caP + ") seimbang, dan pengawet tokoferol alami.")]
    ].map(function (r) {
      return '<tr><td style="font-weight:800;color:var(--ob-brand);width:26%;">' + r[0] + '</td><td style="font-weight:700;color:var(--ob-navy);width:28%;">' + r[1] + '</td><td>' + r[2] + '</td></tr>';
    }).join("");

    var wList = isCat ? [2, 3, 4, 5, 6, 7] : [3, 5, 10, 15, 25, 35];
    if (wList.indexOf(petWeight) === -1) petWeight = wList[2];
    var wBtns = wList.map(function (w) {
      var st = (w === petWeight) ? "background:var(--ob-brand);color:#FFF;border-color:var(--ob-brand);" : "background:#F8FAFC;color:var(--ob-navy);";
      return '<button type="button" data-pw="' + w + '" style="padding:7px 13px;border-radius:8px;border:1.5px solid var(--ob-border-strong);font-family:var(--ob-font-mono);font-weight:800;cursor:pointer;' + st + '">' + w + ' kg</button>';
    }).join("");

    var grams = isCat ? Math.round(petWeight * 14.2) : Math.round(Math.pow(petWeight, 0.75) * 28.5);
    var gLow = Math.round(grams * 0.9);
    var gHigh = Math.round(grams * 1.1);

    var briefMsg =
      "[sisPet Inc. | " + B.brandName + " Technical Datasheet Inquiry]\n" +
      "• SKU: " + sku.code + " — " + sku.nameEn + " (" + m.kibble + ")\n" +
      "• Track: " + (pdpTrack === "odm" ? "Custom Private-Label Korean ODM" : "B2B Wholesale Offer Sheet") + "\n" +
      "• Pack Size: " + chosenPack.size + " (" + chosenPack.en + ")";

    var sevenFree = [
      ["0% MEAT-MEAL", tx("No Rendered By-Product Meal", "Tanpa Tepung Meat-Meal")],
      ["0% BHA / BHT", tx("No Synthetic Preservatives", "Tanpa Pengawet Sintetis")],
      ["0% ETHOXYQUIN", tx("Natural Tocopherol Guard", "Tokoferol Vitamin E Alami")],
      ["0% ARTIFICIAL DYE", tx("Natural Kibble Color", "Tanpa Pewarna Buatan")],
      ["0% SYNTHETIC MSG", tx("Natural Fresh-Meat Aroma", "Tanpa Perisa Sintetis")],
      ["NON-GMO FOCUS", tx("Screened Clean Inputs", "Bahan Baku Terskrining NIR")],
      ["MYCOTOXIN QC", tx("Inbound Aflatoxin Tested", "Lolos Uji Bebas Mikotoksin")]
    ].map(function (sf) {
      return '<div class="dg-free-pill"><span>' + sf[0] + '</span>' + sf[1] + '</div>';
    }).join("");

    var otherCards = B.skus.filter(function (s) { return s.slug !== sku.slug; }).slice(0, 3).map(function (s) {
      return renderSkuPackageCard(s, B.skus.indexOf(s), false);
    }).join("");

    root.innerHTML =
      '<section class="ob-hero" style="padding:32px 0 36px;"><div class="ob-container">' +
        buildTopOdmBar(sku.code + " " + sku.nameEn) +
        '<div style="font-size:13px;color:#CBD5E1;font-weight:700;">' +
          '<a href="./index.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Overview", "Ikhtisar") + '</a> &nbsp;/&nbsp; ' +
          '<a href="./shop.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Formulas (" + B.skus.length + ")", "Formula (" + B.skus.length + ")") + '</a> &nbsp;/&nbsp; ' +
          '<span>' + sku.code + ' — ' + title + '</span>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section" style="padding-top:38px;"><div class="ob-container">' +
        '<div class="dg-pdp-grid">' +
          /* LEFT PACKAGE STUDIO GALLERY */
          '<div class="dg-pdp-gal">' +
            '<div class="dg-pdp-stage">' +
              '<span class="dg-arch-tag">' + curSlide.tag + '</span>' +
              '<img class="' + (curSlide.cover ? 'is-photo-cover' : '') + '" src="' + curSlide.src + '" alt="' + title + '">' +
            '</div>' +
            '<div class="dg-pdp-thumbs">' + thumbs + '</div>' +
            '<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:#F8FAFC;border:1px solid var(--ob-border);font-size:12px;color:var(--ob-muted);">' +
              '<strong style="color:var(--ob-navy);">🏭 ' + tx("ODM Packaging Note:", "Catatan Kemasan ODM:") + '</strong> ' +
              tx("Flat-bottom 8-side seal zipper pouch shown; ODM clients can customize archetype (Clinical White / Clean Stone / Matte Dark / Pro Navy) and net weights (50g–8.5kg).", "Menampilkan kemasan Flat-Bottom Zipper; mitra ODM dapat menyesuaikan gaya desain serta ukuran berat bersih (50g–8.5kg).") +
            '</div>' +
          '</div>' +

          /* RIGHT TECHNICAL DATASHEET & CONFIGURATOR */
          '<div class="dg-pdp-spec">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
              '<span class="dg-eyebrow" style="margin:0;">' + sku.code + ' • ' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:#ECFDF5;color:#065F46;">✓ Zero Public SRP • Margin Protected</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:clamp(24px,2.6vw,32px);font-weight:800;color:var(--ob-navy);">' + title + '</h1>' +
            '<div style="font-family:var(--ob-font-mono);font-size:12.5px;color:var(--ob-brand);font-weight:700;margin-bottom:14px;">' +
              tx(sku.stageEn, sku.stageId) + ' &nbsp;|&nbsp; Kibble: ' + m.kibble + ' &nbsp;|&nbsp; ME: ' + m.kcal +
            '</div>' +

            '<div style="padding:14px 16px;border-radius:13px;background:var(--ob-brand-soft);border-left:4px solid var(--ob-brand);margin-bottom:18px;">' +
              '<strong style="display:block;font-size:12.5px;color:var(--ob-brand);margin-bottom:4px;">🔬 ' + tx("CLINICAL &amp; NUTRITIONAL RATIONALE", "DASAR FORMULASI KLINIS &amp; NUTRISI") + '</strong>' +
              '<p style="margin:0;font-size:13.6px;color:var(--ob-ink);line-height:1.62;">' + tx(m.rationaleEn, m.rationaleId) + '</p>' +
            '</div>' +

            /* EXTENDED GUARANTEED ANALYSIS MINI GRID */
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">' +
              '<div class="dg-ga-box"><small>Crude Protein</small><strong>' + sku.protein + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fat</small><strong>' + sku.fat + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fiber</small><strong>' + sku.fiber + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Ash</small><strong>' + sku.ash + '</strong></div>' +
              '<div class="dg-ga-box"><small>Calcium : Phos</small><strong>' + sku.caP + '</strong></div>' +
              '<div class="dg-ga-box"><small>Moisture</small><strong>' + m.moisture + '</strong></div>' +
            '</div>' +
            '<div style="font-family:var(--ob-font-mono);font-size:11.5px;color:var(--ob-navy);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:9px;padding:9px 12px;margin-bottom:18px;">' +
              '<strong>Bio-Actives:</strong> ' + m.extraActives + ' &nbsp;•&nbsp; <strong>Standard:</strong> AAFCO &amp; FEDIAF Aligned' +
            '</div>' +

            /* B2B vs ODM TRACK & PACK SELECTOR */
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">' +
              '<button type="button" data-ptrack="b2b" style="padding:11px;border-radius:10px;border:1.5px solid var(--ob-brand);font-weight:800;cursor:pointer;' + (pdpTrack==="b2b"?"background:var(--ob-brand);color:#FFF;":"background:#FFF;color:var(--ob-brand);") + '">' + tx("Track A: B2B Wholesale", "Jalur A: Grosir B2B") + '</button>' +
              '<button type="button" data-ptrack="odm" style="padding:11px;border-radius:10px;border:1.5px solid var(--ob-brand);font-weight:800;cursor:pointer;' + (pdpTrack==="odm"?"background:var(--ob-brand);color:#FFF;":"background:#FFF;color:var(--ob-brand);") + '">🏭 ' + tx("Track B: Custom Korean ODM", "Jalur B: Produksi ODM") + '</button>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:16px;">' + packBtns + '</div>' +

            '<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;">' +
              '<a class="ob-btn ob-btn-wa" href="' + P.waMain(briefMsg) + '" target="_blank">💬 ' + (pdpTrack==="odm" ? tx("Request ODM Quote (WA)", "Konsultasi ODM (WA)") : tx("Request B2B Offer Sheet", "Minta Offer Sheet B2B")) + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=' + pdpTrack + '&sku=' + sku.code + '">' + tx("Configure Full Brief →", "Susun Brief Lengkap →") + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* 7-FREE CLEAN LABEL BAR */
        '<div style="margin-top:34px;background:#FFF;border:1px solid var(--ob-border);border-radius:20px;padding:24px;">' +
          '<span class="dg-eyebrow">7-FREE KOREAN HUMAN-GRADE CLEAN LABEL PRINCIPLE</span>' +
          '<h3 style="margin:0;font-size:20px;color:var(--ob-navy);">' + tx("Strict Exclusion of 7 Low-Grade Feed Additives", "Bebas dari 7 Bahan Tambahan Pakan Kualitas Rendah") + '</h3>' +
          '<div class="dg-free-grid">' + sevenFree + '</div>' +
        '</div>' +

        /* 4-LAYER FUNCTIONAL INGREDIENT BREAKDOWN & FEEDING CALCULATOR */
        '<div class="ob-grid-2" style="margin-top:30px;align-items:start;">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("FUNCTIONAL INGREDIENT MATRIX", "MATRIKS FUNGSI BAHAN BAKU") + '</span>' +
            '<h3 style="margin:0 0 12px;font-size:22px;color:var(--ob-navy);">' + tx("Why Each Ingredient Is Included", "Peran Nutrisi Setiap Komponen Bahan") + '</h3>' +
            '<div class="dg-table-wrap"><table class="dg-table" style="min-width:100%;"><thead><tr><th>Functional Layer</th><th>Key Inputs</th><th>Physiological Role</th></tr></thead><tbody>' + ingRows + '</tbody></table></div>' +
          '</div>' +
          '<div style="background:#FFF;border:1px solid var(--ob-border);border-radius:20px;padding:24px;">' +
            '<span class="dg-eyebrow">' + tx("DAILY FEEDING &amp; TRANSITION GUIDE", "PANDUAN TAKARAN HARIAN &amp; TRANSISI") + '</span>' +
            '<h3 style="margin:0 0 8px;font-size:21px;color:var(--ob-navy);">' + tx("Estimated Daily Portion by Body Weight", "Estimasi Porsi Harian Berdasarkan Berat Badan") + '</h3>' +
            '<p style="margin:0 0 12px;font-size:13px;color:var(--ob-muted);">' + tx("Select companion body weight below (adjust portions by ~10–15% based on activity level and neuter status):", "Pilih berat badan hewan di bawah (sesuaikan porsi ~10–15% menurut tingkat aktivitas):") + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:16px;">' + wBtns + '</div>' +
            '<div style="background:var(--ob-brand-soft);border:1px solid rgba(15,23,42,0.12);border-radius:14px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;">' +
              '<div><small style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);font-weight:800;display:block;">RECOMMENDED DAILY INTAKE (' + petWeight + ' KG)</small><strong style="font-family:var(--ob-font-mono);font-size:26px;color:var(--ob-navy);">' + gLow + 'g – ' + gHigh + 'g / day</strong></div>' +
              '<div style="text-align:right;font-size:12px;color:var(--ob-muted);">2–3 Meals + Fresh Water<br><strong>7-Day Gradual Transition</strong></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* RELATED FORMULAS */
        '<div style="margin-top:46px;">' +
          '<h3 style="margin:0 0 18px;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Explore Other Packaged Formulas in This Line", "Jelajahi Formula Kemasan Lainnya") + '</h3>' +
          '<div class="ob-grid-3">' + otherCards + '</div>' +
        '</div>' +
      '</div></section>';

    root.querySelectorAll("[data-gidx]").forEach(function (b) {
      b.addEventListener("click", function () { galIndex = parseInt(b.getAttribute("data-gidx"), 10) || 0; renderDeepPdp(root); });
    });
    root.querySelectorAll("[data-ptrack]").forEach(function (b) {
      b.addEventListener("click", function () { pdpTrack = b.getAttribute("data-ptrack"); renderDeepPdp(root); });
    });
    root.querySelectorAll("[data-pidx]").forEach(function (b) {
      b.addEventListener("click", function () { pdpPackIdx = parseInt(b.getAttribute("data-pidx"), 10) || 0; renderDeepPdp(root); });
    });
    root.querySelectorAll("[data-pw]").forEach(function (b) {
      b.addEventListener("click", function () { petWeight = parseInt(b.getAttribute("data-pw"), 10) || 4; renderDeepPdp(root); });
    });
  }

  /* ========================================================================
     VIEW 4: KOREAN PET FOOD ODM ENGINEERING & FACILITY WHITEPAPER
     (manufacturing-facility.html & b2b-odm.html — Wooriwa/OSP/Daejoo/Harim Benchmark)
     ======================================================================== */
  function renderKoreanOdmWhitepaper(root) {
    var tx = P.tx;

    var coreSystems = [
      {
        code: "SYSTEM 01 • FMIS TWIN-SCREW EXTRUSION",
        img: "./storage/s6-cleanroom-line.jpg",
        en: "Fresh Meat Injection System (FMIS) & Potable-Water Thermal Control",
        id: "Sistem Injeksi Daging Segar (FMIS) & Ekstrusi Air Layak Minum",
        descEn: "Instead of relying on high-heat rendered meat-meal powders, chilled human-grade deboned meats are emulsified and injected directly into twin-screw extruders using potable-standard water—minimizing protein denaturation while achieving uniform porous kibble expansion.",
        descId: "Tanpa bergantung pada tepung meat-meal, daging segar dingin diinjeksi langsung ke ekstruder twin-screw menggunakan air standar layak minum untuk menjaga kualitas asam amino dan tekstur kibble berpori."
      },
      {
        code: "SYSTEM 02 • LOW-TEMP VACUUM COATING",
        img: "./storage/fac-05-vet-phd.jpg",
        en: "Post-Drying Vacuum Coater for Omega Oils & Live Synbiotics",
        id: "Pelapisan Vakum Suhu Rendah (Omega & Sinbiotik Aktif)",
        descEn: "Heat-sensitive nutrients—such as salmon EPA/DHA oils, natural palatability broths, enzymes, and 3rd-generation probiotics—are infused deep into the porous kibble core under controlled vacuum differential after thermal drying so bio-activity remains intact.",
        descId: "Nutrisi sensitif panas seperti minyak salmon EPA/DHA, kaldu alami, enzim, dan probiotik diresapkan hingga ke inti kibble menggunakan sistem vakum setelah pengeringan agar khasiatnya terjaga."
      },
      {
        code: "SYSTEM 03 • ENCLOSED CHAIN-VEY & X-RAY",
        img: "./storage/fac-02-chainvey.jpg",
        en: "Enclosed Tubular Chain-Vey Conveying & Dual Foreign-Body Shield",
        id: "Konveyor Pipa Tertutup Chain-Vey & Deteksi X-Ray/Logam",
        descEn: "Finished kibble travels through enclosed sanitary Chain-Vey pipelines shielded from external dust, humidity, and lipid oxidation—passing multi-stage magnetic traps, metal detectors, and X-ray inspection prior to weighing.",
        descId: "Kibble bergerak di dalam pipa tertutup higienis Chain-Vey guna mencegah oksidasi lemak dan kontaminasi debu, dilengkapi detektor logam serta pemindaian X-Ray sebelum dikemas."
      },
      {
        code: "SYSTEM 04 • 3-ZONE POSITIVE-PRESSURE HVAC",
        img: "./storage/fac-03-hvac-clean.jpg",
        en: "HACCP & ISO 9001 Cleanroom Airflow Partitioning",
        id: "Ruang Bersih HVAC 3-Zona Bersertifikat HACCP & ISO 9001",
        descEn: "The Korean plant separates Raw Intake (+ Pa), Thermal Extrusion (++ Pa), and Clean Packaging (+++ Pa) zones under a positive air-pressure gradient so air from raw-handling rooms cannot migrate into final packaging areas.",
        descId: "Pabrik memisahkan Zona Bahan Baku, Zona Termal, dan Zona Kemas Bersih dengan tekanan udara positif berjenjang sehingga udara area mentah tidak dapat masuk ke ruang pengemasan akhir."
      }
    ].map(function (sys) {
      return (
        '<article class="ob-card">' +
          '<div>' +
            '<div class="ob-card-thumb"><img src="' + sys.img + '" alt="' + sys.en + '" loading="lazy"><span class="ob-card-pill">' + sys.code + '</span></div>' +
            '<h3 style="margin:0 0 8px;font-size:18px;font-weight:800;color:var(--ob-navy);">' + tx(sys.en, sys.id) + '</h3>' +
            '<p style="margin:0;font-size:13.4px;color:var(--ob-muted);line-height:1.62;">' + tx(sys.descEn, sys.descId) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var qcGates = [
      ["GATE 01 • INBOUND RAW QC", "NIR Proximate + Mycotoxin + AV/POV", "Near-Infrared (NIR) nutrient scan, aflatoxin/ochratoxin rapid screening, and Acid Value (AV) / Peroxide Value (POV) lipid freshness checks before cold storage entry."],
      ["GATE 02 • R&D FORMULATION", "sisLab Vet & PhD Calibration", "Amino-acid, Ca:P mineral chelation, and urinary pH modeling aligned with AAFCO & FEDIAF standards using 18 proven base recipes or custom ODM targets."],
      ["GATE 03 • FEEDING VALIDATION", "Two-Bowl Palatability & Stool Test", "First-choice & intake-ratio Two-Bowl feeding trials paired with fecal score and digestibility verification prior to commercial scale-up."],
      ["GATE 04 • RELEASE & EXPORT", "Shelf-Life Stability & Accredited COA", "Water-activity (Aw) control, accelerated tropical barrier stability checks, batch COA issuance, and Korean MAFRA Export Health Certificate processing."]
    ].map(function (g) {
      return '<div class="dg-odm-step"><small>' + g[0] + '</small><h4>' + g[1] + '</h4><p>' + g[2] + '</p></div>';
    }).join("");

    var roadmapSteps = [
      ["STEP 01", "Target Margin & Concept Brief", "Align target retail channel, landed cost structure, and preferred US packaging archetype (Clinical / Clean Stone / Architectural / Pro Navy)."],
      ["STEP 02", "Base Formula or Custom R&D", "Select from our 18 proven human-grade bases (6 Cat / 12 Dog) for rapid launch, or fine-tune functional actives and kibble dies (6mm–13mm) with sisLab."],
      ["STEP 03", "Pilot Sample & Two-Bowl Trial", "Evaluate pilot extrusion samples for kibble density, aroma coating, Two-Bowl palatability response, and stool quality."],
      ["STEP 04", "Pouch Engineering & 12-Item Label QC", "Finalize high-barrier pouch structure (50g nitrogen sachet, 1–3.4kg Flat-Bottom 8-Side Seal Zipper, or 8.5kg Quad-Seal) and regulatory label compliance."],
      ["STEP 05", "Cleanroom Mass Production", "Execute batch production at our partnered Korean HACCP & ISO 9001 plant under FMIS, Vacuum Coater, and Chain-Vey quality gates."],
      ["STEP 06", "Export Quarantine & COA", "Issue batch Certificate of Analysis (COA), Korean MAFRA Veterinary Health Certificate, Certificate of Origin, and FCL/LCL shipping docs."],
      ["STEP 07", "Destination RA & O2O Launch", "PT. SISTAR Indonesia Team RA supports import registration alongside optional nationwide B2B & O2O distribution."]
    ].map(function (st) {
      return '<div class="dg-odm-step"><small>' + st[0] + '</small><h4>' + st[1] + '</h4><p>' + st[2] + '</p></div>';
    }).join("");

    root.innerHTML =
      '<section class="ob-hero" style="padding:42px 0 46px;"><div class="ob-container">' +
        buildTopOdmBar("Korean ODM Engineering & Facility QC") +
        '<h1>' + tx("Korean Pet Food ODM Engineering &amp; <em>HACCP / ISO 9001 Cleanroom Facility</em>", "Rekayasa Manufaktur ODM Pakan Hewan Korea &amp; <em>Fasilitas Ruang Bersih HACCP / ISO 9001</em>") + '</h1>' +
        '<p style="max-width:880px;margin:0 0 20px;">' + tx("Modeled on South Korea's premier pet food ODM manufacturing benchmarks, sisPet Inc. (*sc- sistar company) provides end-to-end private-label development—uniting FMIS fresh-meat extrusion, vacuum bio-active coating, Two-Bowl palatability validation, and Team RA export-import compliance.", "Mengacu pada standar manufaktur ODM pakan hewan terkemuka di Korea Selatan, sisPet Inc. (*sc- sistar company) menyediakan layanan pembuatan merek sendiri (private-label) menyeluruh—mulai dari ekstrusi daging segar FMIS, vacuum coating, uji palatabilitas Two-Bowl, hingga perizinan ekspor-impor Team RA.") + '</p>' +
        '<div class="ob-btn-row">' +
          '<a class="ob-btn ob-btn-gold" href="#odm-turnkey">🏭 ' + tx("7-Step Turnkey ODM Roadmap ↓", "7 Tahap Produksi ODM ↓") + '</a>' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">' + tx("Request Custom ODM Project Brief →", "Mulai Proyek ODM Anda →") + '</a>' +
        '</div>' +
      '</div></section>' +

      /* 4 CORE KOREAN MANUFACTURING ENGINEERING SYSTEMS */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:26px;">' +
          '<span class="dg-eyebrow">KOREAN CLEANROOM HARDWARE • 4 CORE ENGINEERING SYSTEMS</span>' +
          '<h2 class="dg-title">' + tx("Advanced Fresh-Meat Extrusion, Vacuum Coating &amp; <em>3-Zone Hygiene</em>", "Teknologi Ekstrusi Daging Segar, Vacuum Coating &amp; <em>Ruang Bersih 3-Zona</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-2">' + coreSystems + '</div>' +
      '</div></section>' +

      /* 4-GATE R&D & QUALITY ASSURANCE */
      '<section class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:22px;">' +
          '<span class="dg-eyebrow">DATA-DRIVEN R&amp;D &amp; LABORATORY VALIDATION</span>' +
          '<h2 class="dg-title">' + tx("From Inbound NIR &amp; AV/POV Lipid Scans to <em>Two-Bowl Feeding Trials</em>", "Dari Pemindaian NIR &amp; Kesegaran Lemak AV/POV hingga <em>Uji Makan Two-Bowl</em>") + '</h2>' +
        '</div>' +
        '<div class="dg-odm-step-grid">' + qcGates + '</div>' +
      '</div></section>' +

      /* 7-STEP TURNKEY ODM ROADMAP & POUCH / REGULATORY SPEC TABLE */
      '<section id="odm-turnkey" class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">🏭 TURNKEY PRIVATE-LABEL ODM BY SISPET INC.</span>' +
          '<h2 class="dg-title">' + tx("7-Step Commercial ODM Execution &amp; <em>Packaging / Regulatory Guide</em>", "7 Tahap Pelaksanaan ODM &amp; <em>Panduan Kemasan / Regulasi Label</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Production batch sizes, rotogravure/digital film MOQs, and registration lead times below reflect standard Korean ODM industry planning ranges and adjust per final contract scope.", "Skala batch produksi, MOQ film kemasan, dan estimasi waktu registrasi menyesuaikan spesifikasi akhir kontrak ODM.") + '</p>' +
        '</div>' +
        '<div class="dg-odm-step-grid" style="margin-bottom:30px;">' + roadmapSteps + '</div>' +

        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>ODM Specification Area</th><th>Available Industrial Options</th><th>sisPet Inc. &amp; Korean Regulatory Standard</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>1. Pouch Gusset Structures</strong></td><td>• <strong>50 g</strong> Nitrogen-Flushed 3-Side Trial Sachet<br>• <strong>1.0 kg / 2.0 kg / 3.4 kg</strong> Flat-Bottom 8-Side Seal Box Pouch (Pocket/Top Zipper)<br>• <strong>8.5 kg – 15 kg</strong> Heavy-Duty Quad-Seal Breeder/Cattery Sack</td><td>Multi-layer aluminum/VMPET high-barrier laminate engineered against tropical humidity &amp; lipid oxidation (NO AIR-HOLE integrity).</td></tr>' +
              '<tr><td><strong>2. Production &amp; Film Planning</strong></td><td>• Extrusion Run: Typically planned around standard dry-kibble batch tonnage per recipe<br>• Packaging Film: Digital print option for pilot launches or rotogravure cylinder runs for volume scale</td><td>Fast-track option available by adapting our 18 proven base formulas (STC-01~06 &amp; FYD-01~12) to shorten R&amp;D lead time.</td></tr>' +
              '<tr><td><strong>3. 12 Mandatory Label Compliance Items</strong></td><td>1) Product &amp; Feed Classification &nbsp;2) Net Weight &nbsp;3) Guaranteed Analysis (CP, Fat, Fiber, Ash, Ca, P, Moisture) &nbsp;4) Full Ingredient List in descending weight &nbsp;5) Target Species &amp; Life Stage &nbsp;6) Feeding &amp; Transition Table</td><td>7) Manufacturing Date &amp; Expiration/Lot Code &nbsp;8) Storage Precautions &nbsp;9) Manufacturer &amp; Brand Owner Registry &nbsp;10) AAFCO Adequacy Statement &nbsp;11) Barcode/Origin &nbsp;12) Destination Country Import Registration No. (Team RA).</td></tr>' +
              '<tr><td><strong>4. Export &amp; Destination Licensing</strong></td><td>FOB Korean Port / CIF Destination / Direct Indonesia Distribution</td><td>Batch COA, Korean MAFRA Veterinary Quarantine Health Certificate, Free Sale Certificate &amp; PT. SISTAR Indonesia Team RA registration support.</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '<div class="ob-btn-row" style="margin-top:24px;">' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">🏭 ' + tx("Open Custom ODM Brief Configurator →", "Buka Formulir Proyek ODM →") + '</a>' +
          '<a class="ob-btn ob-btn-wa" href="' + P.waMain("Hello sisPet Inc., we reviewed your Korean ODM Engineering Whitepaper and would like to discuss a private-label pet food project.") + '" target="_blank">💬 WhatsApp ODM Desk (081 394 411 002)</a>' +
        '</div>' +
      '</div></section>';
  }

  function bootDignityApp() {
    var ov = document.getElementById("dg-overview-app");
    var fm = document.getElementById("dg-formulas-app");
    var pd = document.getElementById("dg-pdp-app");
    var od = document.getElementById("dg-odm-app");
    if (ov) renderOverview(ov);
    if (fm) renderFormulasHub(fm);
    if (pd) renderDeepPdp(pd);
    if (od) renderKoreanOdmWhitepaper(od);
  }

  document.addEventListener("DOMContentLoaded", bootDignityApp);
  P.onLangChange(bootDignityApp);
})();