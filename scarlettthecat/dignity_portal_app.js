/* ==========================================================================
   Scarlett the Cat (/scarlettthecat/) — Step 2 Enriched 6-SKU Real Package App
   - Displays all 6 Real US-Benchmark Studio Packages (STC-01 ~ STC-06)
   - Click-to-Zoom High-Resolution Package Lightbox
   - SKU-Specific Clinical Rationale, 4-Layer Ingredient Matrix, 10-Metric GA,
     Condition-Matched Feeding Table & VadeMecum Counseling Guide (EN / ID)
   ========================================================================== */
(function () {
  "use strict";
  var B  = window.ODM_BRAND_DATA;
  var P  = window.ODM_PORTAL;
  var DS = window.SCARLETT_DEEP_SPECS || {};
  if (!B || !P) return;

  var activeFilter = "all";
  var searchQuery  = "";
  var pickedSkus   = ["STC-01", "STC-02", "STC-03"];
  var quoteTrack   = "Custom Private-Label Korean ODM (sisPet Inc.)";
  var galIndex     = 0;
  var pdpTrack     = "b2b";
  var pdpPackIdx   = 2; /* 2.0 kg Standard Retail */
  var petWeight    = 4;

  function ensureLightbox() {
    var lb = document.getElementById("dg-pkg-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dg-pkg-lightbox";
      lb.innerHTML = '<img id="dg-lb-img" src="" alt="Package High-Res Zoom"><div class="lb-cap" id="dg-lb-cap"></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    return lb;
  }

  function bindZoomTriggers(container) {
    var lb = ensureLightbox();
    container.querySelectorAll("[data-pkg-zoom]").forEach(function (el) {
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        document.getElementById("dg-lb-img").src = el.getAttribute("data-pkg-zoom");
        document.getElementById("dg-lb-cap").textContent = (el.getAttribute("data-pkg-cap") || "") + "  (Click anywhere to close)";
        lb.classList.add("is-open");
      });
    });
  }

  function getSkuSpec(sku, idx) {
    var num = idx + 1;
    var pkg = sku.pkgImg || ("./storage/packages/stc-0" + num + ".png");
    var d   = DS[sku.slug] || {};
    return {
      pkg: pkg,
      archetypeEn: d.archetypeEn || "US Clinical & Clean-Label Architecture",
      archetypeId: d.archetypeId || "Arsitektur Klinis & Clean-Label AS",
      kibble: d.kibble || "8.0 mm Disc",
      kcal: d.kcal || "3,650 kcal/kg (ME)",
      urinaryPh: d.urinaryPh || "6.2 – 6.5 Target",
      magnesium: d.magnesium || "0.08% target",
      taurine: d.taurine || "0.24% min",
      omegaRatio: d.omegaRatio || "Omega-6 2.6% : Omega-3 0.65%",
      keyActiveMetric: d.keyActiveMetric || "3rd-Gen Prebiotics & Taurine",
      rationaleEn: d.rationaleEn || sku.descEn,
      rationaleId: d.rationaleId || sku.descId,
      layersEn: d.layersEn || [],
      layersId: d.layersId || [],
      counselingEn: d.counselingEn || [],
      counselingId: d.counselingId || [],
      feedingRows: d.feedingRows || [["3.0 – 4.5 kg", "42 – 58 g/day", "36 – 50 g/day"]]
    };
  }

  function buildTopOdmBar(topic) {
    var tx = P.tx;
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ SCARLETT THE CAT • 6 US-BENCHMARK PACKAGES &amp; KOREAN HUMAN-GRADE NUTRITION</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 KOREAN ODM</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Turnkey Private-Label ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Produce your own cat food brand on this 6-SKU Korean FMIS fresh-meat line (50g–8.5kg).", "Produksi merek pakan kucing Anda sendiri di lini daging segar FMIS Korea ini (50g–8.5kg).") +
          '</div>' +
          '<a class="odm-btn" href="./b2b-odm.html">' + tx("ODM Specs →", "Spesifikasi ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSkuPackageCard(sku, idx, showCheckbox) {
    var tx = P.tx;
    var m  = getSkuSpec(sku, idx);
    var title = tx(sku.nameEn, sku.nameId);
    var pdpHref = "./product__" + sku.slug + ".html";
    var chkHtml = "";
    if (showCheckbox) {
      var isChk = pickedSkus.indexOf(sku.code) !== -1 ? " checked" : "";
      chkHtml = '<label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--ob-brand);cursor:pointer;"><input type="checkbox" class="dg-pick-cb" value="' + sku.code + '"' + isChk + '> ' + tx("Select", "Pilih") + '</label>';
    }

    return (
      '<article class="pkg-sku-card">' +
        '<div>' +
          '<div class="pkg-studio-stage" style="cursor:zoom-in;" data-pkg-zoom="' + m.pkg + '" data-pkg-cap="' + sku.code + ' — ' + title + ' (' + tx(m.archetypeEn, m.archetypeId) + ')">' +
            '<span class="pkg-top-code">' + sku.code + '</span>' +
            '<span class="pkg-top-kibble">' + m.kibble.split(" ").slice(0,2).join(" ") + '</span>' +
            '<img src="' + m.pkg + '" alt="' + title + ' Package" loading="lazy">' +
            '<span class="pkg-zoom-hint">🔍 ' + tx("Click to Zoom", "Perbesar") + '</span>' +
          '</div>' +
          '<div class="pkg-card-body">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
                '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-brand);">' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
                chkHtml +
              '</div>' +
              '<h3 style="margin:0 0 5px;font-size:18px;font-weight:800;"><a href="' + pdpHref + '" style="color:var(--ob-navy);text-decoration:none;">' + title + '</a></h3>' +
              '<div style="font-size:11.8px;font-weight:700;color:var(--ob-muted);margin-bottom:8px;">' + tx(sku.stageEn, sku.stageId) + ' &nbsp;•&nbsp; ' + m.kcal + '</div>' +
              '<p style="margin:0;font-size:13.2px;color:var(--ob-ink);line-height:1.58;">' + tx(sku.descEn, sku.descId) + '</p>' +
              '<div class="dg-ga-row">' +
                '<div class="dg-ga-box"><small>Protein</small><strong>' + sku.protein + '</strong></div>' +
                '<div class="dg-ga-box"><small>Fat</small><strong>' + sku.fat + '</strong></div>' +
                '<div class="dg-ga-box"><small>Urinary pH</small><strong>' + m.urinaryPh.split(" ")[0] + '</strong></div>' +
              '</div>' +
              '<div style="font-size:11.8px;color:var(--ob-muted);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:8px;padding:7px 9px;margin-bottom:12px;">' +
                '<strong style="color:var(--ob-navy);">' + tx("Active Focus: ", "Fokus Aktif: ") + '</strong>' + m.keyActiveMetric +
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
     1. OVERVIEW (index.html) — All 6 Real Scarlett Studio Packages + 4 US Archetypes
     ======================================================================== */
  function renderOverview(root) {
    var tx = P.tx;

    var archetypes = [
      {
        tag: "ARCHETYPE A • CLINICAL WHITE",
        bench: "Applied to STC-01 Hairball & STC-03 No-Stress",
        img: "./storage/packages/stc-03.png",
        titleEn: "Veterinary Clinical Grid",
        titleId: "Grid Klinis Veteriner",
        descEn: "Matte white flat-bottom zipper pouch with Swiss clinical hierarchy, serene feline portraiture, raw ingredient spoon, and condition-coded plum or terracotta band.",
        descId: "Pouch putih matte bergaya klinis dengan tata letak presisi dan pita warna fungsional untuk kepercayaan klinik dokter hewan."
      },
      {
        tag: "ARCHETYPE B • CLEAN LINEN-STONE",
        bench: "Applied to STC-02 Skin/Coat & STC-04 Sterilized",
        img: "./storage/packages/stc-02.png",
        titleEn: "Human-Grade Pantry Stone",
        titleId: "Linen-Stone Human-Grade",
        descEn: "Warm matte stone-linen texture showcasing whole fresh Atlantic salmon, lean chicken tenders, blueberries, and '0% Meat-Meal' transparency.",
        descId: "Tekstur warna batu linen hangat yang menonjolkan kesegaran bahan pangan asli (salmon segar, dada ayam, blueberry) tanpa meat-meal."
      },
      {
        tag: "ARCHETYPE C • ARCHITECTURAL LABEL",
        bench: "Applied to STC-06 Active Senior 7+ Vitality",
        img: "./storage/packages/stc-06.png",
        titleEn: "Matte Bordeaux & White Spec Label",
        titleId: "Matte Gelap & Label Spesifikasi Putih",
        descEn: "Authoritative crisp white apothecary specification label centered on a deep matte bordeaux-charcoal pouch—highlighting 0.65% low phosphorus and CoQ10.",
        descId: "Label spesifikasi putih tegas di atas pouch gelap matte yang memancarkan wibawa formula senior ramah ginjal."
      },
      {
        tag: "ARCHETYPE D • PRO SPECIALIST NAVY",
        bench: "Applied to STC-05 Solid Growth Kitten (6mm)",
        img: "./storage/packages/stc-05.png",
        titleEn: "Pro Slate-Navy & Micro-Bite Scale",
        titleId: "Pro Navy & Indikator Micro-Bite 6mm",
        descEn: "Deep matte slate-navy specialist pouch with silver technical rule lines, kitten portraiture, and an explicit 'MICRO BITE 6mm' weaning kibble gauge.",
        descId: "Kemasan slate-navy profesional dengan garis metalik dan indikator ukuran kibble nyata 'MICRO BITE 6mm' untuk cattery & pet shop."
      }
    ].map(function (ar) {
      return (
        '<article class="dg-arch-card">' +
          '<div>' +
            '<div class="dg-arch-img" style="cursor:zoom-in;" data-pkg-zoom="' + ar.img + '" data-pkg-cap="' + ar.tag + ' — ' + ar.bench + '">' +
              '<span class="dg-arch-tag">' + ar.tag + '</span>' +
              '<img src="' + ar.img + '" alt="' + ar.titleEn + '" loading="lazy">' +
              '<span class="pkg-zoom-hint">🔍 Zoom</span>' +
            '</div>' +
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
            '<p>' + tx("All 6 functional feline formulas are presented in dignified, US-benchmarked commercial packaging architectures and manufactured in South Korea via FMIS fresh-meat twin-screw extrusion (0% rendered meat-meal, 0% synthetic preservatives). Ready for regional B2B distribution or turnkey private-label ODM by sisPet Inc.", "Seluruh 6 formula fungsional kucing hadir dalam desain kemasan komersial berwibawa berstandar Amerika Serikat serta diproduksi di Korea Selatan melalui ekstrusi daging segar FMIS (0% meat-meal, 0% pengawet sintetis). Siap untuk distribusi B2B maupun produksi merek sendiri (ODM) bersama sisPet Inc.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#sku-packages">' + tx("Inspect All 6 Packaged SKUs ↓", "Lihat 6 Kemasan Produk ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#us-archetypes">' + tx("4 US Packaging Architectures ↓", "4 Arsitektur Kemasan AS ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./manufacturing-facility.html">🏭 ' + tx("Korean ODM &amp; Facility Whitepaper →", "Panduan ODM &amp; Pabrik Korea →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dg-hero-pedestal">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ CLICK ANY POUCH TO INSPECT PRINT DETAILS</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;color:#CBD5E1;">6 Real Studio Pouches</span>' +
            '</div>' +
            '<div class="dg-hero-bags">' +
              '<div class="dg-hero-bag-box" style="cursor:zoom-in;" data-pkg-zoom="./storage/packages/stc-02.png" data-pkg-cap="STC-02 Radiant Skin & Coat (Clean Stone)"><img src="./storage/packages/stc-02.png" alt="STC-02 Package"><small>STC-02 • SKIN &amp; COAT</small><strong>Fresh Salmon &amp; Blueberry</strong></div>' +
              '<div class="dg-hero-bag-box" style="cursor:zoom-in;" data-pkg-zoom="./storage/packages/stc-06.png" data-pkg-cap="STC-06 Active Senior 7+ Vitality (Architectural Label)"><img src="./storage/packages/stc-06.png" alt="STC-06 Package"><small>STC-06 • SENIOR 7+</small><strong>0.65% Low Phos &amp; CoQ10</strong></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section id="sku-packages" class="ob-section"><div class="ob-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:28px;">' +
          '<div>' +
            '<span class="dg-eyebrow">COMPLETE 6-SKU FELINE LINEUP • CLICK ANY PACKAGE TO ZOOM</span>' +
            '<h2 class="dg-title">' + tx("Six Distinct Feline Prescriptions — <em>Individual Packaging &amp; Clinical Specs</em>", "Enam Resep Fungsional Kucing — <em>Kemasan Individual &amp; Spesifikasi Klinis</em>") + '</h2>' +
            '<p class="dg-desc">' + tx("Each pouch visually communicates its exact physiological role, primary fresh meat, kibble geometry (6.0mm to 8.5mm), and macro targets.", "Setiap kemasan menampilkan fungsi kesehatan spesifik, bahan daging segar utama, ukuran kibble (6.0mm–8.5mm), serta target makronutrisi secara jelas.") + '</p>' +
          '</div>' +
          '<a class="ob-btn ob-btn-outline" href="./shop.html">' + tx("Open 10-Metric Analytical Matrix &amp; Quote Tray →", "Buka Tabel Analisis 10-Metrik &amp; Penawaran →") + '</a>' +
        '</div>' +
        '<div class="ob-grid-3">' + allCards + '</div>' +
      '</div></section>' +

      '<section id="us-archetypes" class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:28px;">' +
          '<span class="dg-eyebrow">' + tx("4 US PACKAGING DESIGN SYSTEMS • AVAILABLE FOR CUSTOM ODM", "4 SISTEM DESAIN KEMASAN AS • TERSEDIA UNTUK KUSTOMISASI ODM") + '</span>' +
          '<h2 class="dg-title">' + tx("Four Dignified Design Languages Across <em>Scarlett the Cat</em>", "Empat Gaya Desain Kemasan Berwibawa pada <em>Scarlett the Cat</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Private-label ODM partners working with sisPet Inc. can unify their entire brand under one signature archetype (e.g., all Clinical White or all Architectural Dark) or differentiate tiers across life stages.", "Mitra ODM sisPet Inc. dapat menyeragamkan seluruh SKU merek mereka dalam satu gaya desain pilihan (misalnya seluruhnya Putih Klinis atau seluruhnya Matte Gelap) maupun membedakannya per segmen.") + '</p>' +
        '</div>' +
        '<div class="ob-grid-4">' + archetypes + '</div>' +
      '</div></section>';

    bindZoomTriggers(root);
  }

  /* ========================================================================
     2. FORMULAS & N.B.S. MATRIX (shop.html & brand-story.html)
     ======================================================================== */
  function renderFormulasHub(root) {
    var tx = P.tx;
    var filterTabs = [
      { id:"all", en:"All 6 Formulas", idTxt:"Semua 6 Formula" },
      { id:"hairball", en:"STC-01 Hairball", idTxt:"STC-01 Hairball" },
      { id:"coat", en:"STC-02 Skin & Coat", idTxt:"STC-02 Kulit & Bulu" },
      { id:"calming", en:"STC-03 No-Stress & Urinary", idTxt:"STC-03 Anti-Stres & Kemih" },
      { id:"weight", en:"STC-04 Sterilized / Weight", idTxt:"STC-04 Steril / Berat Ideal" },
      { id:"life", en:"STC-05 Kitten & STC-06 Senior 7+", idTxt:"STC-05 Kitten & STC-06 Senior" }
    ];

    var fBtns = filterTabs.map(function (f) {
      return '<button type="button" class="dg-fbtn' + (activeFilter === f.id ? ' is-active' : '') + '" data-dg-f="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var q = searchQuery.trim().toLowerCase();
    var shown = [];
    B.skus.forEach(function (s, idx) {
      var okF = (activeFilter === "all") || (activeFilter === "life" ? (s.focus === "growth" || s.focus === "senior") : (s.focus === activeFilter));
      var hay = (s.code + " " + s.nameEn + " " + s.nameId + " " + s.rawEn + " " + s.descEn).toLowerCase();
      if (okF && (!q || hay.indexOf(q) !== -1)) shown.push({ sku: s, idx: idx });
    });

    var gridHtml = shown.map(function (item) {
      return renderSkuPackageCard(item.sku, item.idx, true);
    }).join("");

    var matrixRows = B.skus.map(function (s, idx) {
      var m = getSkuSpec(s, idx);
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td><a href="./product__' + s.slug + '.html" style="font-weight:800;color:var(--ob-navy);text-decoration:underline;">' + tx(s.nameEn, s.nameId) + '</a></td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kibble + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + m.magnesium + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + m.urinaryPh + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kcal + '</td>' +
          '<td style="font-size:12px;color:var(--ob-muted);">' + m.keyActiveMetric + '</td>' +
        '</tr>'
      );
    }).join("");

    var quoteMsg =
      "[sisPet Inc. | PT. SISTAR Indonesia — Scarlett the Cat 6-SKU Quote]\n" +
      "• Track: " + quoteTrack + "\n" +
      "• Selected SKUs (" + pickedSkus.length + "): " + (pickedSkus.length ? pickedSkus.join(", ") : "All 6 SKUs") + "\n" +
      "• Pack Formats: 50g Trial / 1.0kg / 2.0kg / 3.4kg / 8.5kg Cattery Bulk";

    root.innerHTML =
      '<section class="ob-hero" style="padding:40px 0 44px;"><div class="ob-container">' +
        buildTopOdmBar("6 Feline Formulas & N.B.S. Matrix") +
        '<h1>' + B.brandName + ' — <em>' + tx("Complete 6-Formula Technical Catalog &amp; Feline Urinary/N.B.S. Matrix", "Katalog Teknis 6 Formula &amp; Matriks Kemih / N.B.S. Kucing") + '</em></h1>' +
        '<p style="max-width:860px;margin:0;">' + tx("Inspect all 6 packaged formulas below. Baseline analytical targets reflect our partnered Korean FMIS cleanroom recipes aligned with AAFCO &amp; FEDIAF feline profiles (final registered tolerances adjust per destination market or custom ODM contract).", "Tinjau keenam kemasan produk di bawah ini. Target analisis mengacu pada standar formulasi pabrik ruang bersih FMIS Korea sesuai profil AAFCO &amp; FEDIAF (toleransi registrasi akhir menyesuaikan pasar tujuan atau kontrak ODM).") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        '<div style="background:var(--ob-navy);color:#FFF;border-radius:18px;padding:20px 24px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-gold);font-weight:800;">✦ MULTI-SKU B2B &amp; ODM QUOTE TRAY</span>' +
            '<div style="font-size:16px;font-weight:800;margin-top:2px;">' + tx("Selected SKUs: ", "SKU Terpilih: ") + '<span style="color:var(--ob-gold);">' + (pickedSkus.length ? pickedSkus.join(", ") : "All 6 SKUs") + '</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
            '<select id="dg-qtrack" style="height:42px;border-radius:9px;padding:0 12px;font-weight:700;border:none;">' +
              '<option value="Custom Private-Label Korean ODM (sisPet Inc.)"' + (quoteTrack.indexOf("Custom")===0?" selected":"") + '>' + tx("Track: Custom ODM Private-Label", "Jalur: Produksi Merek Sendiri (ODM)") + '</option>' +
              '<option value="B2B Wholesale Distribution"' + (quoteTrack.indexOf("B2B")===0?" selected":"") + '>' + tx("Track: B2B Wholesale Distribution", "Jalur: Distribusi Grosir B2B") + '</option>' +
            '</select>' +
            '<a class="ob-btn ob-btn-wa" href="' + P.waMain(quoteMsg) + '" target="_blank">💬 ' + tx("Send Quote via WhatsApp", "Kirim via WhatsApp") + '</a>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">' +
          '<input type="text" id="dg-search" value="' + searchQuery.replace(/"/g, "&quot;") + '" placeholder="' + tx("Search by SKU code (STC-01~06), hairball, salmon, L-theanine, sterilized, kitten, senior...", "Cari kode SKU, manfaat kesehatan, salmon, L-theanine, steril, kitten, senior...") + '" style="flex:1;min-width:260px;height:44px;border-radius:10px;border:1.5px solid var(--ob-border-strong);padding:0 14px;font-size:14px;">' +
          '<span style="font-family:var(--ob-font-mono);font-size:12px;font-weight:800;color:var(--ob-navy);">' + shown.length + ' / 6 Formulas</span>' +
        '</div>' +
        '<div class="dg-filter-bar">' + fBtns + '</div>' +
        '<div class="ob-grid-3">' + gridHtml + '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:20px;">' +
          '<span class="dg-eyebrow">10-METRIC FELINE CLINICAL &amp; NUTRITIONAL COMPARISON MATRIX</span>' +
          '<h2 class="dg-title">' + tx("Complete 6-SKU Proximate, Mineral, Urinary pH &amp; Bio-Active Table", "Tabel Perbandingan Proksimat, Mineral, pH Kemih &amp; Bahan Aktif 6 SKU") + '</h2>' +
        '</div>' +
        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>Code</th><th>Formula</th><th>Kibble</th><th>Protein</th><th>Fat</th><th>Ca : P</th><th>Mg</th><th>Urinary pH</th><th>ME</th><th>' + tx("Signature Actives", "Bahan Aktif Utama") + '</th></tr></thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div></section>';

    bindZoomTriggers(root);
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
     3. SKU-SPECIFIC DEEP VETERINARY DATASHEET PDP (product__*.html)
     ======================================================================== */
  function renderDeepPdp(root) {
    var tx = P.tx;
    var slug = document.body.getAttribute("data-sku-slug") || "";
    var idx = 0;
    B.skus.forEach(function (s, i) { if (s.slug === slug) idx = i; });
    var sku = B.skus[idx] || B.skus[0];
    var m   = getSkuSpec(sku, idx);
    var title = tx(sku.nameEn, sku.nameId);

    /* Compare this SKU's primary real bag with the other 3 US design archetypes */
    var slides = [
      { tag: sku.code + " • OFFICIAL STUDIO PACKAGE",      src: m.pkg, cover: false },
      { tag: "COMPANION FELINE & CLINICAL PROFILE",        src: sku.photo, cover: true },
      { tag: "ODM OPTION: CLEAN STONE ARCHETYPE (STC-02)", src: "./storage/packages/stc-02.png", cover: false },
      { tag: "ODM OPTION: ARCHITECTURAL DARK (STC-06)",    src: "./storage/packages/stc-06.png", cover: false }
    ];
    if (sku.code === "STC-02") slides[2] = { tag: "ODM OPTION: CLINICAL WHITE (STC-01)", src: "./storage/packages/stc-01.png", cover: false };
    if (sku.code === "STC-06") slides[3] = { tag: "ODM OPTION: PRO SLATE-NAVY (STC-05)", src: "./storage/packages/stc-05.png", cover: false };

    var curSlide = slides[galIndex] || slides[0];
    var thumbs = slides.map(function (sl, i) {
      return '<button type="button" class="dg-tbtn' + (i === galIndex ? ' is-active' : '') + '" data-gidx="' + i + '"><img src="' + sl.src + '" alt="View ' + (i+1) + '"></button>';
    }).join("");

    var packBtns = B.b2bPacks.map(function (pk, i) {
      var activeStyle = (i === pdpPackIdx) ? "background:var(--ob-navy);color:#FFF;border-color:var(--ob-navy);" : "background:#FFF;color:var(--ob-ink);";
      return '<button type="button" data-pidx="' + i + '" style="padding:9px 8px;border-radius:9px;border:1.5px solid var(--ob-border-strong);font-family:var(--ob-font-mono);font-size:12px;font-weight:800;cursor:pointer;' + activeStyle + '">' + pk.size + '</button>';
    }).join("");

    var chosenPack = B.b2bPacks[pdpPackIdx] || B.b2bPacks[2];
    var layersData = (P.getLang() === "id" ? m.layersId : m.layersEn);
    var ingRows = layersData.map(function (r) {
      return '<tr><td style="font-weight:800;color:var(--ob-brand);width:26%;">' + r[0] + '</td><td style="font-weight:700;color:var(--ob-navy);width:28%;">' + r[1] + '</td><td>' + r[2] + '</td></tr>';
    }).join("");

    var feedRowsHtml = m.feedingRows.map(function (fr) {
      return '<tr><td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-navy);">' + fr[0] + '</td><td style="font-family:var(--ob-font-mono);font-weight:700;color:var(--ob-brand);">' + fr[1] + '</td><td style="font-family:var(--ob-font-mono);">' + fr[2] + '</td></tr>';
    }).join("");

    var counselData = (P.getLang() === "id" ? m.counselingId : m.counselingEn);
    var counselCards = counselData.map(function (c, ci) {
      return (
        '<div class="ob-card" style="border-top:3.5px solid var(--ob-brand);">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">VADEMECUM 0' + (ci + 1) + '</span>' +
            '<h4 style="margin:5px 0 7px;font-size:16.5px;color:var(--ob-navy);">' + c[0] + '</h4>' +
            '<p style="margin:0;font-size:13.4px;color:var(--ob-muted);line-height:1.6;">' + c[1] + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var briefMsg =
      "[sisPet Inc. | Scarlett the Cat Technical Datasheet Inquiry]\n" +
      "• SKU: " + sku.code + " — " + sku.nameEn + " (" + m.kibble + ")\n" +
      "• Packaging Style: " + m.archetypeEn + "\n" +
      "• Track: " + (pdpTrack === "odm" ? "Custom Private-Label Korean ODM" : "B2B Wholesale Offer Sheet") + "\n" +
      "• Pack Size: " + chosenPack.size + " (" + chosenPack.en + ")";

    var sevenFree = [
      ["0% MEAT-MEAL", tx("No Rendered By-Product Meal", "Tanpa Tepung Meat-Meal")],
      ["0% BHA / BHT", tx("No Synthetic Preservatives", "Tanpa Pengawet Sintetis")],
      ["0% ETHOXYQUIN", tx("Natural Tocopherol Guard", "Tokoferol Vitamin E Alami")],
      ["0% ARTIFICIAL DYE", tx("Natural Kibble Color", "Tanpa Pewarna Buatan")],
      ["0% SYNTHETIC MSG", tx("Natural Fresh-Meat Aroma", "Tanpa Perisa Sintetis")],
      ["LOW MAGNESIUM", tx("Calibrated Urinary pH Care", "Mineral Kemih Terkalibrasi")],
      ["MYCOTOXIN QC", tx("Inbound NIR & Aflatoxin QC", "Lolos Uji NIR & Mikotoksin")]
    ].map(function (sf) {
      return '<div class="dg-free-pill"><span>' + sf[0] + '</span>' + sf[1] + '</div>';
    }).join("");

    var otherCards = B.skus.filter(function (s) { return s.slug !== sku.slug; }).map(function (s) {
      return renderSkuPackageCard(s, B.skus.indexOf(s), false);
    }).join("");

    var colHdr2 = (sku.focus === "growth") ? tx("Growing Kitten Daily", "Porsi Harian Kitten") : tx("Active / Standard Adult", "Kucing Aktif / Normal");
    var colHdr3 = (sku.focus === "growth") ? tx("Life-Stage Feeding Note", "Catatan Fase Tumbuh") : (sku.focus === "weight" ? tx("Weight-Trim Target", "Target Penurunan Bobot") : tx("Neutered / Indoor Calm", "Kucing Steril / Indoor"));

    root.innerHTML =
      '<section class="ob-hero" style="padding:32px 0 36px;"><div class="ob-container">' +
        buildTopOdmBar(sku.code + " " + sku.nameEn) +
        '<div style="font-size:13px;color:#CBD5E1;font-weight:700;">' +
          '<a href="./index.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Overview", "Ikhtisar") + '</a> &nbsp;/&nbsp; ' +
          '<a href="./shop.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Formulas (6)", "Formula (6)") + '</a> &nbsp;/&nbsp; ' +
          '<span>' + sku.code + ' — ' + title + '</span>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section" style="padding-top:38px;"><div class="ob-container">' +
        '<div class="dg-pdp-grid">' +
          /* LEFT HIGH-RES PACKAGE STUDIO GALLERY */
          '<div class="dg-pdp-gal">' +
            '<div class="dg-pdp-stage" style="cursor:zoom-in;" data-pkg-zoom="' + curSlide.src + '" data-pkg-cap="' + curSlide.tag + ' — ' + title + '">' +
              '<span class="dg-arch-tag">' + curSlide.tag + '</span>' +
              '<img class="' + (curSlide.cover ? 'is-photo-cover' : '') + '" src="' + curSlide.src + '" alt="' + title + '">' +
              '<span class="pkg-zoom-hint">🔍 ' + tx("Click to Zoom Full Package", "Klik untuk Perbesar") + '</span>' +
            '</div>' +
            '<div class="dg-pdp-thumbs">' + thumbs + '</div>' +
            '<div style="margin-top:12px;padding:11px 13px;border-radius:10px;background:#F8FAFC;border:1px solid var(--ob-border);font-size:12px;color:var(--ob-muted);">' +
              '<strong style="color:var(--ob-navy);">📦 ' + tx(m.archetypeEn, m.archetypeId) + ':</strong> ' +
              tx("Flat-bottom 8-side seal high-barrier zipper bag. ODM clients can keep this exact design language or adapt any of our 4 US packaging archetypes across 50g to 8.5kg formats.", "Kemasan Flat-Bottom 8-sisi kedap udara. Mitra ODM dapat mengadopsi gaya kemasan ini maupun memilih dari 4 sistem desain AS kami untuk ukuran 50g–8.5kg.") +
            '</div>' +
          '</div>' +

          /* RIGHT VETERINARY TECHNICAL DATASHEET */
          '<div class="dg-pdp-spec">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
              '<span class="dg-eyebrow" style="margin:0;">' + sku.code + ' • ' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:#ECFDF5;color:#065F46;">✓ Zero Public SRP • Margin Protected</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:clamp(24px,2.6vw,32px);font-weight:800;color:var(--ob-navy);">' + title + '</h1>' +
            '<div style="font-family:var(--ob-font-mono);font-size:12.3px;color:var(--ob-brand);font-weight:700;margin-bottom:14px;">' +
              tx(sku.stageEn, sku.stageId) + ' &nbsp;|&nbsp; ' + m.kibble + ' &nbsp;|&nbsp; ' + m.kcal +
            '</div>' +

            '<div style="padding:14px 16px;border-radius:13px;background:var(--ob-brand-soft);border-left:4px solid var(--ob-brand);margin-bottom:18px;">' +
              '<strong style="display:block;font-size:12.2px;color:var(--ob-brand);margin-bottom:4px;">🔬 ' + tx("VETERINARY &amp; NUTRITIONAL RATIONALE", "DASAR FORMULASI KLINIS &amp; NUTRISI") + '</strong>' +
              '<p style="margin:0;font-size:13.5px;color:var(--ob-ink);line-height:1.64;">' + tx(m.rationaleEn, m.rationaleId) + '</p>' +
            '</div>' +

            /* 9-CELL EXTENDED GUARANTEED ANALYSIS & URINARY PANEL */
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px;">' +
              '<div class="dg-ga-box"><small>Crude Protein</small><strong>' + sku.protein + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fat</small><strong>' + sku.fat + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fiber</small><strong>' + sku.fiber + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Ash</small><strong>' + sku.ash + '</strong></div>' +
              '<div class="dg-ga-box"><small>Calcium : Phos</small><strong>' + sku.caP + '</strong></div>' +
              '<div class="dg-ga-box"><small>Magnesium (Mg)</small><strong>' + m.magnesium + '</strong></div>' +
              '<div class="dg-ga-box"><small>Feline Taurine</small><strong>' + m.taurine + '</strong></div>' +
              '<div class="dg-ga-box"><small>Urinary pH</small><strong>' + m.urinaryPh.split(" ").slice(0,3).join(" ") + '</strong></div>' +
              '<div class="dg-ga-box"><small>Moisture</small><strong>10.0% max</strong></div>' +
            '</div>' +
            '<div style="font-family:var(--ob-font-mono);font-size:11.3px;color:var(--ob-navy);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:9px;padding:9px 12px;margin-bottom:16px;line-height:1.55;">' +
              '<strong>Signature Actives:</strong> ' + m.keyActiveMetric + '<br>' +
              '<strong>Lipid Profile:</strong> ' + m.omegaRatio + ' &nbsp;•&nbsp; <strong>Standard:</strong> AAFCO &amp; FEDIAF Aligned' +
            '</div>' +

            /* B2B vs ODM TRACK & PACK SELECTOR */
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">' +
              '<button type="button" data-ptrack="b2b" style="padding:11px;border-radius:10px;border:1.5px solid var(--ob-brand);font-weight:800;cursor:pointer;' + (pdpTrack==="b2b"?"background:var(--ob-brand);color:#FFF;":"background:#FFF;color:var(--ob-brand);") + '">' + tx("Track A: B2B Wholesale", "Jalur A: Grosir B2B") + '</button>' +
              '<button type="button" data-ptrack="odm" style="padding:11px;border-radius:10px;border:1.5px solid var(--ob-brand);font-weight:800;cursor:pointer;' + (pdpTrack==="odm"?"background:var(--ob-brand);color:#FFF;":"background:#FFF;color:var(--ob-brand);") + '">🏭 ' + tx("Track B: Custom Korean ODM", "Jalur B: Produksi ODM") + '</button>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:14px;">' + packBtns + '</div>' +

            '<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;">' +
              '<a class="ob-btn ob-btn-wa" href="' + P.waMain(briefMsg) + '" target="_blank">💬 ' + (pdpTrack==="odm" ? tx("Request ODM Quote (WA)", "Konsultasi ODM (WA)") : tx("Request B2B Offer Sheet", "Minta Offer Sheet B2B")) + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=' + pdpTrack + '&sku=' + sku.code + '">' + tx("Configure Full Brief →", "Susun Brief Lengkap →") + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* VADEMECUM B2B / CLINIC / SALON COUNSELING CARDS */
        '<div style="margin-top:34px;">' +
          '<span class="dg-eyebrow">' + tx("VADEMECUM PARTNER COUNSELING GUIDE", "PANDUAN KONSELING TOKO, KLINIK &amp; BREEDER") + '</span>' +
          '<h3 style="margin:0 0 14px;font-size:21px;font-weight:800;color:var(--ob-navy);">' + tx("How to Position <em>" + sku.nameEn + "</em> to Pet Parents", "Poin Rekomendasi Utama <em>" + sku.nameId + "</em>") + '</h3>' +
          '<div class="ob-grid-3">' + counselCards + '</div>' +
        '</div>' +

        /* 4-LAYER FUNCTIONAL INGREDIENT MATRIX + CONDITION-MATCHED FEEDING TABLE */
        '<div class="ob-grid-2" style="margin-top:32px;align-items:start;">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("4-LAYER FUNCTIONAL INGREDIENT ARCHITECTURE", "4 LAPISAN KOMPOSISI FUNGSIONAL") + '</span>' +
            '<h3 style="margin:0 0 12px;font-size:21px;color:var(--ob-navy);">' + tx("Ingredient Transparency &amp; Physiological Role", "Transparansi Bahan Segar &amp; Peran Fisiologis") + '</h3>' +
            '<div class="dg-table-wrap"><table class="dg-table" style="min-width:100%;"><thead><tr><th>' + tx("Functional Layer", "Lapisan Fungsional") + '</th><th>' + tx("Key Inputs", "Bahan Utama") + '</th><th>' + tx("Clinical / Nutritional Mechanism", "Mekanisme Klinis &amp; Nutrisi") + '</th></tr></thead><tbody>' + ingRows + '</tbody></table></div>' +
          '</div>' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("PRECISION DAILY FEEDING SCHEDULE", "TABEL TAKARAN PEMBERIAN HARIAN") + '</span>' +
            '<h3 style="margin:0 0 12px;font-size:21px;color:var(--ob-navy);">' + tx("Recommended Grams per Day (" + m.kcal + ")", "Estimasi Gram per Hari (" + m.kcal + ")") + '</h3>' +
            '<div class="dg-table-wrap"><table class="dg-table" style="min-width:100%;"><thead><tr><th>' + tx("Body Weight", "Berat Kucing") + '</th><th>' + colHdr2 + '</th><th>' + colHdr3 + '</th></tr></thead><tbody>' + feedRowsHtml + '</tbody></table></div>' +
            '<p style="margin:10px 0 0;font-size:12.2px;color:var(--ob-muted);">' +
              tx("* Typical baseline feeding ranges; adjust portions according to individual body-condition score and transition gradually over 7 days.", "* Panduan takaran dasar; sesuaikan menurut kondisi tubuh masing-masing kucing dan lakukan transisi bertahap selama 7 hari.") +
            '</p>' +
          '</div>' +
        '</div>' +

        /* 7-FREE CLEAN LABEL BAR */
        '<div style="margin-top:32px;background:#FFF;border:1px solid var(--ob-border);border-radius:20px;padding:24px;">' +
          '<span class="dg-eyebrow">7-FREE KOREAN HUMAN-GRADE CLEAN LABEL PRINCIPLE</span>' +
          '<h3 style="margin:0;font-size:20px;color:var(--ob-navy);">' + tx("Formulated Without Low-Grade Feed By-Products or Synthetic Preservatives", "Diformulasikan Tanpa Hasil Sampingan Pakan Rendah &amp; Pengawet Sintetis") + '</h3>' +
          '<div class="dg-free-grid">' + sevenFree + '</div>' +
        '</div>' +

        /* OTHER 5 PACKAGED FORMULAS */
        '<div style="margin-top:46px;">' +
          '<h3 style="margin:0 0 18px;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Explore the Other 5 Packaged Scarlett Feline Prescriptions", "Jelajahi 5 Kemasan Resep Fungsional Scarlett Lainnya") + '</h3>' +
          '<div class="ob-grid-3">' + otherCards + '</div>' +
        '</div>' +
      '</div></section>';

    bindZoomTriggers(root);
    root.querySelectorAll("[data-gidx]").forEach(function (b) {
      b.addEventListener("click", function () { galIndex = parseInt(b.getAttribute("data-gidx"), 10) || 0; renderDeepPdp(root); });
    });
    root.querySelectorAll("[data-ptrack]").forEach(function (b) {
      b.addEventListener("click", function () { pdpTrack = b.getAttribute("data-ptrack"); renderDeepPdp(root); });
    });
    root.querySelectorAll("[data-pidx]").forEach(function (b) {
      b.addEventListener("click", function () { pdpPackIdx = parseInt(b.getAttribute("data-pidx"), 10) || 0; renderDeepPdp(root); });
    });
  }

  /* ========================================================================
     4. KOREAN PET FOOD ODM ENGINEERING & FACILITY WHITEPAPER
     ======================================================================== */
  function renderKoreanOdmWhitepaper(root) {
    var tx = P.tx;
    var coreSystems = [
      {
        code: "SYSTEM 01 • FMIS TWIN-SCREW EXTRUSION", img: "./storage/s6-cleanroom-line.jpg",
        en: "Fresh Meat Injection System (FMIS) & Potable-Water Thermal Control",
        id: "Sistem Injeksi Daging Segar (FMIS) & Ekstrusi Air Layak Minum",
        descEn: "Chilled human-grade deboned chicken and raw salmon are emulsified and injected directly into twin-screw extruders using potable-standard water—minimizing protein denaturation while achieving uniform porous kibble expansion.",
        descId: "Daging ayam segar tanpa tulang dan salmon murni diinjeksi langsung ke ekstruder twin-screw menggunakan air standar layak minum untuk menjaga kualitas asam amino dan tekstur berpori."
      },
      {
        code: "SYSTEM 02 • LOW-TEMP VACUUM COATING", img: "./storage/fac-05-vet-phd.jpg",
        en: "Post-Drying Vacuum Coater for Marine Omega Oils & Bio-Actives",
        id: "Pelapisan Vakum Suhu Rendah (Omega Laut & Bahan Aktif)",
        descEn: "Heat-sensitive nutrients—such as salmon EPA/DHA oils, natural feline palatability broths, L-Theanine, and pre/probiotics—are infused deep into the porous kibble core under vacuum differential after drying.",
        descId: "Nutrisi sensitif panas seperti minyak salmon EPA/DHA, kaldu alami, L-Theanine, dan sinbiotik diresapkan ke inti kibble secara vakum pasca-pengeringan."
      },
      {
        code: "SYSTEM 03 • ENCLOSED CHAIN-VEY & X-RAY", img: "./storage/fac-02-chainvey.jpg",
        en: "Enclosed Tubular Chain-Vey Conveying & Dual Foreign-Body Shield",
        id: "Konveyor Pipa Tertutup Chain-Vey & Deteksi X-Ray/Logam",
        descEn: "Finished kibble travels through enclosed sanitary Chain-Vey pipelines shielded from external dust, humidity, and lipid oxidation—passing magnetic traps, metal detectors, and X-ray inspection.",
        descId: "Kibble bergerak di dalam pipa tertutup higienis Chain-Vey guna mencegah oksidasi lemak dan kontaminasi debu, dilengkapi detektor logam serta X-Ray."
      },
      {
        code: "SYSTEM 04 • 3-ZONE POSITIVE-PRESSURE HVAC", img: "./storage/fac-03-hvac-clean.jpg",
        en: "HACCP & ISO 9001 Cleanroom Airflow Partitioning",
        id: "Ruang Bersih HVAC 3-Zona Bersertifikat HACCP & ISO 9001",
        descEn: "Separates Raw Intake (+ Pa), Thermal Extrusion (++ Pa), and Clean Packaging (+++ Pa) zones under a positive air-pressure gradient so raw-zone air cannot migrate into final packaging areas.",
        descId: "Memisahkan Zona Bahan Baku, Termal, dan Ruang Kemas Bersih dengan tekanan udara positif berjenjang demi mencegah kontaminasi silang."
      }
    ].map(function (sys) {
      return (
        '<article class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + sys.img + '" alt="' + sys.en + '" loading="lazy"><span class="ob-card-pill">' + sys.code + '</span></div>' +
          '<h3 style="margin:0 0 8px;font-size:18px;font-weight:800;color:var(--ob-navy);">' + tx(sys.en, sys.id) + '</h3>' +
          '<p style="margin:0;font-size:13.4px;color:var(--ob-muted);line-height:1.62;">' + tx(sys.descEn, sys.descId) + '</p>' +
        '</div></article>'
      );
    }).join("");

    var roadmapSteps = [
      ["STEP 01", "Target Margin & Archetype", "Select your target retail positioning and preferred US packaging architecture (Clinical White / Clean Stone / Architectural Dark / Pro Navy)."],
      ["STEP 02", "6 Feline Bases or Custom R&D", "Fast-track using proven STC-01~06 bases (Hairball, Salmon Coat, Calming, Sterilized, Kitten 6mm, Senior 7+) or custom tune via sisLab."],
      ["STEP 03", "Pilot Sample & Two-Bowl Test", "Validate kibble porosity, urinary mineral calculation, feline Two-Bowl intake ratio, and litter-box stool firmness."],
      ["STEP 04", "Pouch & 12-Item Label QC", "Engineer Flat-Bottom 8-Side Seal Zipper pouches (1–3.4kg), 50g nitrogen trial sachets, or 8.5kg cattery bags + regulatory label audit."],
      ["STEP 05", "Cleanroom Mass Production", "Execute batch runs at our partnered Korean HACCP & ISO 9001 plant under NIR, AV/POV lipid freshness, and Chain-Vey QC."],
      ["STEP 06", "COA & MAFRA Health Cert", "Issue accredited batch COA, Korean MAFRA Veterinary Export Health Certificate, and FCL/LCL export documentation."],
      ["STEP 07", "Team RA Import & Launch", "PT. SISTAR Indonesia Team RA supports destination registration and optional O2O launch across Indonesia."]
    ].map(function (st) {
      return '<div class="dg-odm-step"><small>' + st[0] + '</small><h4>' + st[1] + '</h4><p>' + st[2] + '</p></div>';
    }).join("");

    var miniLineup = B.skus.map(function (s, i) {
      var pkg = s.pkgImg || ("./storage/packages/stc-0" + (i+1) + ".png");
      return (
        '<div style="background:#FFF;border:1px solid var(--ob-border);border-radius:14px;padding:12px;text-align:center;cursor:zoom-in;" data-pkg-zoom="' + pkg + '" data-pkg-cap="' + s.code + ' — ' + s.nameEn + ' (ODM Ready Base)">' +
          '<img src="' + pkg + '" alt="' + s.code + '" style="width:100%;height:165px;object-fit:contain;display:block;margin:0 auto 8px;">' +
          '<strong style="font-family:var(--ob-font-mono);font-size:11px;color:var(--ob-brand);display:block;">' + s.code + ' BASE</strong>' +
          '<span style="font-size:12px;font-weight:700;color:var(--ob-navy);">' + tx(s.badgeEn, s.badgeId) + '</span>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<section class="ob-hero" style="padding:42px 0 46px;"><div class="ob-container">' +
        buildTopOdmBar("Korean Feline ODM Engineering & Facility") +
        '<h1>' + tx("Korean Feline Pet Food ODM Engineering &amp; <em>HACCP / ISO 9001 Cleanroom Facility</em>", "Rekayasa Manufaktur ODM Pakan Kucing Korea &amp; <em>Fasilitas Ruang Bersih HACCP / ISO 9001</em>") + '</h1>' +
        '<p style="max-width:880px;margin:0 0 20px;">' + tx("sisPet Inc. (*sc- sistar company) provides turnkey Korean private-label cat food manufacturing—combining FMIS fresh-meat extrusion, vacuum omega/bio-active coating, Two-Bowl feline palatability testing, and US-benchmarked packaging execution.", "sisPet Inc. (*sc- sistar company) menyediakan manufaktur ODM pakan kucing Korea secara turnkey—memadukan ekstrusi daging segar FMIS, vacuum coating, uji palatabilitas Two-Bowl, serta eksekusi kemasan berstandar AS.") + '</p>' +
        '<div class="ob-btn-row">' +
          '<a class="ob-btn ob-btn-gold" href="#odm-turnkey">🏭 ' + tx("7-Step Turnkey ODM Roadmap ↓", "7 Tahap Produksi ODM ↓") + '</a>' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">' + tx("Start Custom Feline ODM Brief →", "Mulai Proyek ODM Kucing →") + '</a>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">6 PROVEN FELINE ODM BASE FORMULAS • CLICK TO INSPECT</span>' +
          '<h2 class="dg-title">' + tx("Fast-Track Your Brand Using Our <em>6 Ready-to-Customize Feline Bases</em>", "Percepat Peluncuran Merek Anda dengan <em>6 Basis Formula Kucing Teruji</em>") + '</h2>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:14px;margin-bottom:36px;">' + miniLineup + '</div>' +
        '<div class="ob-grid-2">' + coreSystems + '</div>' +
      '</div></section>' +

      '<section id="odm-turnkey" class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">🏭 7-STEP COMMERCIAL ODM EXECUTION</span>' +
          '<h2 class="dg-title">' + tx("End-to-End Korean ODM Workflow &amp; <em>12-Item Regulatory Packaging QC</em>", "Alur Kerja Turnkey ODM Korea &amp; <em>Standar Kemasan / Regulasi 12 Poin</em>") + '</h2>' +
        '</div>' +
        '<div class="dg-odm-step-grid" style="margin-bottom:28px;">' + roadmapSteps + '</div>' +
        '<div class="ob-btn-row">' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">🏭 ' + tx("Configure Custom Feline ODM Project →", "Susun Proyek ODM Kucing →") + '</a>' +
          '<a class="ob-btn ob-btn-wa" href="' + P.waMain("Hello sisPet Inc., we want to discuss a Custom Private-Label Cat Food ODM project referencing Scarlett the Cat (STC-01~06).") + '" target="_blank">💬 WhatsApp ODM Desk (081 394 411 002)</a>' +
        '</div>' +
      '</div></section>';

    bindZoomTriggers(root);
  }

  function bootStep2() {
    var ov = document.getElementById("dg-overview-app");
    var fm = document.getElementById("dg-formulas-app");
    var pd = document.getElementById("dg-pdp-app");
    var od = document.getElementById("dg-odm-app");
    if (ov) renderOverview(ov);
    if (fm) renderFormulasHub(fm);
    if (pd) renderDeepPdp(pd);
    if (od) renderKoreanOdmWhitepaper(od);
  }

  document.addEventListener("DOMContentLoaded", bootStep2);
  P.onLangChange(bootStep2);
})();