/* ==========================================================================
   Forever-Young Dog (/foreveryoungdog/) — Step 3 Enriched 12-SKU Package App
   - Displays US-Benchmark Studio Packages with Click-to-Zoom Lightbox
   - 8mm Regular <-> 13mm Large Bite Instant Sibling Switcher
   - SKU-Specific Clinical Rationale, 4-Layer Ingredient Matrix, 10-Metric GA,
     Multi-Weight Feeding Table & VadeMecum Counseling Guide (EN / ID)
   ========================================================================== */
(function () {
  "use strict";
  var B  = window.ODM_BRAND_DATA;
  var P  = window.ODM_PORTAL;
  var DS = window.FOREVERYOUNG_DEEP_SPECS || {};
  if (!B || !P) return;

  var activeFilter = "all";
  var searchQuery  = "";
  var pickedSkus   = ["FYD-01", "FYD-02", "FYD-06", "FYD-08"];
  var quoteTrack   = "Custom Private-Label Korean ODM (sisPet Inc.)";
  var galIndex     = 0;
  var pdpTrack     = "b2b";
  var pdpPackIdx   = 2; /* 2.0 kg Standard Retail */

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
    var pkg = sku.pkgImg || ("./storage/packages/fyd-" + (num < 10 ? "0" + num : num) + ".png");
    var d   = DS[sku.slug] || {};
    return {
      pkg: pkg,
      archetypeEn: d.archetypeEn || "US Clinical & Clean-Label Architecture",
      archetypeId: d.archetypeId || "Arsitektur Klinis & Clean-Label AS",
      kibble: d.kibble || "8.0 mm Regular Disc",
      kcal: d.kcal || "3,380 kcal/kg (ME)",
      omegaRatio: d.omegaRatio || "Omega-6 2.5% : Omega-3 0.65%",
      keyActiveMetric: d.keyActiveMetric || "3rd-Gen Synbiotics & Chelated Minerals",
      siblingSlug: d.siblingSlug || "",
      siblingTextEn: d.siblingTextEn || "",
      siblingTextId: d.siblingTextId || "",
      rationaleEn: d.rationaleEn || sku.descEn,
      rationaleId: d.rationaleId || sku.descId,
      layersEn: d.layersEn || [],
      layersId: d.layersId || [],
      counselingEn: d.counselingEn || [],
      counselingId: d.counselingId || [],
      feedingRows: d.feedingRows || [["5.0 – 10.0 kg Dog", "95 – 160 g/day", "84 – 140 g/day"]]
    };
  }

  function buildTopOdmBar(topic) {
    var tx = P.tx;
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ FOREVER-YOUNG DOG • 12 US-BENCHMARK PACKAGES &amp; KOREAN HUMAN-GRADE NUTRITION</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 KOREAN ODM</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Turnkey Private-Label ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Produce your own dog food brand on this 12-SKU Korean FMIS fresh-meat line (6.5mm–13mm, 50g–8.5kg).", "Produksi merek pakan anjing Anda di lini daging segar FMIS Korea ini (6.5mm–13mm, 50g–8.5kg).") +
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
    var isLarge = sku.slug.indexOf("large-bite") !== -1;
    var kibbleShort = isLarge ? "13mm LARGE BITE" : m.kibble.split(" ").slice(0,2).join(" ");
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
            '<span class="pkg-top-kibble" style="' + (isLarge ? 'background:#FEF3C7;color:#92400E;border-color:#F59E0B;' : '') + '">' + kibbleShort + '</span>' +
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
                '<div class="dg-ga-box"><small>Ca : P</small><strong>' + sku.caP + '</strong></div>' +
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
     1. OVERVIEW (index.html) — 12 Canine Packages + 4 Pure Forever-Young US Archetypes
     ======================================================================== */
  function renderOverview(root) {
    var tx = P.tx;

    var archetypes = [
      {
        tag: "ARCHETYPE A • CLINICAL WHITE",
        bench: "Applied to FYD-01 Joint 8mm & FYD-04 Healthy Gut",
        img: "./storage/packages/fyd-01.png",
        titleEn: "Veterinary Clinical Grid",
        titleId: "Grid Klinis Veteriner",
        descEn: "Matte clinical white flat-bottom zipper bag with composed breed portraiture, raw duck/mussel/chicory spoon, and condition-coded deep teal or olive band.",
        descId: "Kemasan putih matte bergaya klinis dengan potret ras anjing, bahan segar asli, dan pita warna fungsional untuk klinik & pet shop."
      },
      {
        tag: "ARCHETYPE B • CLEAN LINEN-STONE",
        bench: "Applied to FYD-03 Skin/Coat & FYD-05 Weight (7% Fat)",
        img: "./storage/packages/fyd-03.png",
        titleEn: "Human-Grade Pantry Stone",
        titleId: "Linen-Stone Human-Grade",
        descEn: "Warm matte oatmeal-linen & kraft textures highlighting whole raw salmon, sea buckthorn berries, lean chicken breast, chickpeas, and '0% Meat-Meal' clarity.",
        descId: "Nuansa warna linen-stone hangat yang menonjolkan bahan pangan segar (salmon, sea buckthorn, dada ayam, kacang arab) tanpa meat-meal."
      },
      {
        tag: "ARCHETYPE C • ARCHITECTURAL LABEL",
        bench: "Applied to FYD-06 Senior 7+ & FYD-07 Red Ginseng Immune",
        img: "./storage/packages/fyd-07.png",
        titleEn: "Matte Charcoal & White Spec Label",
        titleId: "Matte Gelap & Label Spesifikasi Putih",
        descEn: "Authoritative crisp white apothecary specification label centered on a deep matte charcoal pouch—showcasing Korean Red Ginseng saponins, CoQ10, and longevity actives.",
        descId: "Label spesifikasi putih tegas di atas kemasan gelap matte yang memancarkan wibawa formula umur panjang & ginseng merah Korea."
      },
      {
        tag: "ARCHETYPE D • PRO BREED & JAW SCALE",
        bench: "Applied to FYD-02 Joint 13mm & FYD-08 Puppy 6.5mm",
        img: "./storage/packages/fyd-08.png",
        titleEn: "Pro Slate-Navy & Kibble Gauge",
        titleId: "Pro Navy & Indikator Ukuran Kibble",
        descEn: "Deep matte slate-navy specialist bag with brushed silver rule lines and explicit actual-size kibble badges ('MICRO BITE 6.5mm' to 'LARGE BITE 13mm').",
        descId: "Kemasan slate-navy profesional dengan indikator ukuran butiran nyata ('MICRO BITE 6.5mm' hingga 'LARGE BITE 13mm') untuk breeder & ritel."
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
            '<p>' + tx("Twelve targeted canine longevity recipes presented in dignified US-benchmarked commercial packaging and manufactured in South Korea via FMIS fresh-meat extrusion (0% rendered meat-meal, 0% synthetic preservatives) across 6.5mm Puppy, 7.5mm Small, 8.0mm Regular, and 13.0mm Large Bite geometries. Ready for B2B distribution or turnkey ODM by sisPet Inc.", "Dua belas resep fungsional umur panjang anjing dalam kemasan komersial berwibawa berstandar Amerika Serikat—diproduksi di Korea Selatan melalui ekstrusi daging segar FMIS (0% meat-meal) dengan ukuran kibble 6.5mm Puppy hingga 13.0mm Large Bite. Siap untuk distribusi B2B maupun produksi merek sendiri (ODM) bersama sisPet Inc.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#sku-packages">' + tx("Inspect All 12 Packaged SKUs ↓", "Lihat 12 Kemasan Produk ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#us-archetypes">' + tx("4 US Packaging Architectures ↓", "4 Arsitektur Kemasan AS ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./manufacturing-facility.html">🏭 ' + tx("Korean ODM &amp; Facility Whitepaper →", "Panduan ODM &amp; Pabrik Korea →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dg-hero-pedestal">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ CLICK ANY POUCH TO INSPECT PRINT DETAILS</span>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;color:#CBD5E1;">6.5mm to 13mm Kibble</span>' +
            '</div>' +
            '<div class="dg-hero-bags">' +
              '<div class="dg-hero-bag-box" style="cursor:zoom-in;" data-pkg-zoom="./storage/packages/fyd-01.png" data-pkg-cap="FYD-01 Strong Joint & Patella Care (Clinical White)"><img src="./storage/packages/fyd-01.png" alt="FYD-01 Package"><small>FYD-01 • JOINT 8MM</small><strong>Duck &amp; Green Mussel</strong></div>' +
              '<div class="dg-hero-bag-box" style="cursor:zoom-in;" data-pkg-zoom="./storage/packages/fyd-07.png" data-pkg-cap="FYD-07 Robust Immune Defense (Korean Red Ginseng)"><img src="./storage/packages/fyd-07.png" alt="FYD-07 Package"><small>FYD-07 • K-IMMUNE</small><strong>Korean Red Ginseng</strong></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section id="sku-packages" class="ob-section"><div class="ob-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:28px;">' +
          '<div>' +
            '<span class="dg-eyebrow">COMPLETE 12-SKU CANINE LINEUP • CLICK ANY PACKAGE TO ZOOM</span>' +
            '<h2 class="dg-title">' + tx("Twelve Canine Prescriptions — <em>Matched by Health Condition &amp; Jaw Size</em>", "Dua Belas Resep Fungsional Anjing — <em>Sesuai Fokus Kesehatan &amp; Ukuran Rahang</em>") + '</h2>' +
          '</div>' +
          '<a class="ob-btn ob-btn-outline" href="./shop.html">' + tx("Open Filterable Matrix &amp; Multi-SKU Quote Tray →", "Buka Filter &amp; Tabel Perbandingan 12 SKU →") + '</a>' +
        '</div>' +
        '<div class="ob-grid-3">' + allCards + '</div>' +
      '</div></section>' +

      '<section id="us-archetypes" class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:28px;">' +
          '<span class="dg-eyebrow">' + tx("4 US PACKAGING DESIGN SYSTEMS • AVAILABLE FOR CUSTOM ODM", "4 SISTEM DESAIN KEMASAN AS • TERSEDIA UNTUK KUSTOMISASI ODM") + '</span>' +
          '<h2 class="dg-title">' + tx("Four Dignified Design Languages Across <em>Forever-Young Dog</em>", "Empat Gaya Desain Kemasan Berwibawa pada <em>Forever-Young Dog</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Private-label ODM clients partnering with sisPet Inc. can standardize their entire dog line under one signature US archetype or segment clinical, holistic, and large-breed pro lines.", "Mitra ODM sisPet Inc. dapat menyeragamkan seluruh SKU merek mereka dalam satu gaya kemasan pilihan atau membedakannya berdasarkan segmen klinis, holistik, dan breeder profesional.") + '</p>' +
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
      { id:"all", en:"All 12 Formulas", idTxt:"Semua 12 Formula" },
      { id:"joint", en:"Joint & Mobility (3)", idTxt:"Sendi & Mobilitas (3)" },
      { id:"coat-eye", en:"Skin/Coat & Eye (2)", idTxt:"Kulit/Bulu & Mata (2)" },
      { id:"gut-fit", en:"Gut & 7% Low-Fat Weight (2)", idTxt:"Usus & Berat Ideal (2)" },
      { id:"life", en:"Puppy 6.5mm & Senior 7+ (2)", idTxt:"Puppy & Senior 7+ (2)" },
      { id:"wellbeing", en:"Red Ginseng & 6-in-1 (3)", idTxt:"Ginseng Imun & 6-in-1 (3)" },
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
      var m = getSkuSpec(s, idx);
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td><a href="./product__' + s.slug + '.html" style="font-weight:800;color:var(--ob-navy);text-decoration:underline;">' + tx(s.nameEn, s.nameId) + '</a></td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kibble + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.omegaRatio.split("(")[0].trim() + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-size:12px;">' + m.kcal + '</td>' +
          '<td style="font-size:12px;color:var(--ob-muted);">' + m.keyActiveMetric + '</td>' +
        '</tr>'
      );
    }).join("");

    var quoteMsg =
      "[sisPet Inc. | PT. SISTAR Indonesia — Forever-Young Dog 12-SKU Quote]\n" +
      "• Track: " + quoteTrack + "\n" +
      "• Selected SKUs (" + pickedSkus.length + "): " + (pickedSkus.length ? pickedSkus.join(", ") : "All 12 SKUs") + "\n" +
      "• Pack Formats: 50g Trial / 1.0kg / 2.0kg / 3.4kg / 8.5kg Kennel Bulk";

    root.innerHTML =
      '<section class="ob-hero" style="padding:40px 0 44px;"><div class="ob-container">' +
        buildTopOdmBar("12 Canine Formulas & N.B.S. Matrix") +
        '<h1>' + B.brandName + ' — <em>' + tx("Complete 12-Formula Technical Catalog &amp; Canine Longevity Matrix", "Katalog Teknis 12 Formula &amp; Matriks Nutrisi Umur Panjang Anjing") + '</em></h1>' +
        '<p style="max-width:860px;margin:0;">' + tx("Baseline analytical targets below reflect our partnered Korean FMIS cleanroom formulations aligned with AAFCO &amp; FEDIAF canine profiles (final registered tolerances adjust per destination market or custom ODM contract).", "Target analisis di bawah mengacu pada formulasi dasar pabrik ruang bersih FMIS Korea sesuai profil AAFCO &amp; FEDIAF (toleransi registrasi akhir menyesuaikan aturan negara tujuan atau kontrak ODM).") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        '<div style="background:var(--ob-navy);color:#FFF;border-radius:18px;padding:20px 24px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-gold);font-weight:800;">✦ MULTI-SKU B2B &amp; ODM QUOTE TRAY</span>' +
            '<div style="font-size:16px;font-weight:800;margin-top:2px;">' + tx("Selected SKUs (" + pickedSkus.length + "): ", "SKU Terpilih (" + pickedSkus.length + "): ") + '<span style="color:var(--ob-gold);">' + (pickedSkus.length ? pickedSkus.join(", ") : "All 12 SKUs") + '</span></div>' +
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
          '<input type="text" id="dg-search" value="' + searchQuery.replace(/"/g, "&quot;") + '" placeholder="' + tx("Search by SKU code (FYD-01~12), joint, 13mm large bite, red ginseng, lutein, low fat, puppy, senior...", "Cari kode SKU, sendi, 13mm large bite, ginseng merah, lutein, rendah lemak, puppy, senior...") + '" style="flex:1;min-width:260px;height:44px;border-radius:10px;border:1.5px solid var(--ob-border-strong);padding:0 14px;font-size:14px;">' +
          '<span style="font-family:var(--ob-font-mono);font-size:12px;font-weight:800;color:var(--ob-navy);">' + shown.length + ' / 12 Formulas</span>' +
        '</div>' +
        '<div class="dg-filter-bar">' + fBtns + '</div>' +
        '<div class="ob-grid-3">' + gridHtml + '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:20px;">' +
          '<span class="dg-eyebrow">N.B.S. CANINE LONGEVITY • COMPLETE 12-SKU SPECIFICATION MATRIX</span>' +
          '<h2 class="dg-title">' + tx("Proximate, Kibble Scale, Omega Ratio &amp; Bio-Active Comparison", "Tabel Perbandingan Proksimat, Ukuran Kibble, Rasio Omega &amp; Bahan Aktif") + '</h2>' +
        '</div>' +
        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>Code</th><th>Formula</th><th>Kibble Geometry</th><th>Protein</th><th>Fat</th><th>Ca : P</th><th>Omega 6 : 3</th><th>ME</th><th>' + tx("Signature Actives", "Bahan Aktif Utama") + '</th></tr></thead>' +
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

    var altStone = (sku.code === "FYD-10") ? "./storage/packages/fyd-03.png" : "./storage/packages/fyd-10.png";
    var altArch  = (sku.code === "FYD-12") ? "./storage/packages/fyd-07.png" : "./storage/packages/fyd-12.png";
    var slides = [
      { tag: sku.code + " • OFFICIAL STUDIO PACKAGE",       src: m.pkg, cover: false },
      { tag: "COMPANION CANINE & BREED PROFILE",            src: sku.photo, cover: true },
      { tag: "ODM ARCHETYPE: CLEAN LINEN-STONE",            src: altStone, cover: false },
      { tag: "ODM ARCHETYPE: ARCHITECTURAL WHITE LABEL",    src: altArch, cover: false }
    ];
    if (sku.slug.indexOf("large-bite") === -1) {
      slides[3] = { tag: "ODM ARCHETYPE: PRO 13MM LARGE BITE (FYD-11)", src: "./storage/packages/fyd-11.png", cover: false };
    }

    var curSlide = slides[galIndex] || slides[0];
    var thumbs = slides.map(function (sl, i) {
      return '<button type="button" class="dg-tbtn' + (i === galIndex ? ' is-active' : '') + '" data-gidx="' + i + '"><img src="' + sl.src + '" alt="View ' + (i+1) + '"></button>';
    }).join("");

    var siblingBarHtml = "";
    if (m.siblingSlug) {
      var sib = B.skus.filter(function (x) { return x.slug === m.siblingSlug; })[0];
      if (sib) {
        siblingBarHtml =
          '<div class="dg-sibling-bar">' +
            '<span>🦷 ' + tx(m.siblingTextEn, m.siblingTextId) + '</span>' +
            '<a href="./product__' + sib.slug + '.html">' + sib.code + ' — ' + tx(sib.nameEn, sib.nameId) + ' →</a>' +
          '</div>';
      }
    }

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
      "[sisPet Inc. | Forever-Young Dog Technical Datasheet Inquiry]\n" +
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
      ["CHELATED Ca:P", tx("High-Absorption Minerals", "Mineral Khelat Presisi")],
      ["MYCOTOXIN QC", tx("Inbound NIR & Aflatoxin QC", "Lolos Uji NIR & Mikotoksin")]
    ].map(function (sf) {
      return '<div class="dg-free-pill"><span>' + sf[0] + '</span>' + sf[1] + '</div>';
    }).join("");

    var relatedPool = B.skus.filter(function (s) { return s.slug !== sku.slug; });
    relatedPool.sort(function (a, b) { return (a.focus === sku.focus ? 0 : 1) - (b.focus === sku.focus ? 0 : 1); });
    var otherCards = relatedPool.slice(0, 3).map(function (s) {
      return renderSkuPackageCard(s, B.skus.indexOf(s), false);
    }).join("");

    var colHdr2 = (sku.focus === "growth") ? tx("Growing Puppy Daily", "Porsi Harian Puppy") : tx("Active / Normal Adult", "Anjing Aktif / Normal");
    var colHdr3 = (sku.focus === "growth") ? tx("Growth Phase Note", "Catatan Fase Tumbuh") : (sku.focus === "weight" ? tx("Weight-Loss Target", "Target Penurunan Bobot") : tx("Indoor Calm / Guidance", "Anjing Indoor / Panduan"));

    root.innerHTML =
      '<section class="ob-hero" style="padding:32px 0 36px;"><div class="ob-container">' +
        buildTopOdmBar(sku.code + " " + sku.nameEn) +
        '<div style="font-size:13px;color:#CBD5E1;font-weight:700;">' +
          '<a href="./index.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Overview", "Ikhtisar") + '</a> &nbsp;/&nbsp; ' +
          '<a href="./shop.html" style="color:var(--ob-gold);text-decoration:none;">' + tx("Formulas (12)", "Formula (12)") + '</a> &nbsp;/&nbsp; ' +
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
              tx("Flat-bottom 8-side seal high-barrier zipper pouch (or Quad-Seal for 8.5kg kennel bags). Customizable across all 4 US design systems for sisPet Inc. ODM partners.", "Kemasan Flat-Bottom Zipper kedap udara (atau Quad-Seal untuk 8.5kg bulk). Dapat dikustomisasi dengan 4 sistem desain AS bagi mitra ODM sisPet Inc.") +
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

            siblingBarHtml +

            '<div style="padding:14px 16px;border-radius:13px;background:var(--ob-brand-soft);border-left:4px solid var(--ob-brand);margin-bottom:18px;">' +
              '<strong style="display:block;font-size:12.2px;color:var(--ob-brand);margin-bottom:4px;">🔬 ' + tx("VETERINARY &amp; NUTRITIONAL RATIONALE", "DASAR FORMULASI KLINIS &amp; NUTRISI") + '</strong>' +
              '<p style="margin:0;font-size:13.5px;color:var(--ob-ink);line-height:1.64;">' + tx(m.rationaleEn, m.rationaleId) + '</p>' +
            '</div>' +

            /* 9-CELL EXTENDED GUARANTEED ANALYSIS & BIO-ACTIVE PANEL */
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px;">' +
              '<div class="dg-ga-box"><small>Crude Protein</small><strong>' + sku.protein + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fat</small><strong>' + sku.fat + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Fiber</small><strong>' + sku.fiber + '</strong></div>' +
              '<div class="dg-ga-box"><small>Crude Ash</small><strong>' + sku.ash + '</strong></div>' +
              '<div class="dg-ga-box"><small>Calcium : Phos</small><strong>' + sku.caP + '</strong></div>' +
              '<div class="dg-ga-box"><small>Moisture</small><strong>10.0% max</strong></div>' +
              '<div class="dg-ga-box"><small>Kibble Die</small><strong>' + m.kibble.split(" ").slice(0,2).join(" ") + '</strong></div>' +
              '<div class="dg-ga-box"><small>Energy (ME)</small><strong>' + m.kcal.split(" ")[0] + ' kcal</strong></div>' +
              '<div class="dg-ga-box"><small>Profile</small><strong>AAFCO / FEDIAF</strong></div>' +
            '</div>' +
            '<div style="font-family:var(--ob-font-mono);font-size:11.3px;color:var(--ob-navy);background:#F8FAFC;border:1px solid var(--ob-border);border-radius:9px;padding:9px 12px;margin-bottom:16px;line-height:1.55;">' +
              '<strong>Signature Actives:</strong> ' + m.keyActiveMetric + '<br>' +
              '<strong>Lipid Ratio:</strong> ' + m.omegaRatio + ' &nbsp;•&nbsp; <strong>Process:</strong> FMIS Fresh Meat + Vacuum Coated' +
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
          '<h3 style="margin:0 0 14px;font-size:21px;font-weight:800;color:var(--ob-navy);">' + tx("How to Position <em>" + sku.nameEn + "</em> to Dog Parents", "Poin Rekomendasi Utama <em>" + sku.nameId + "</em>") + '</h3>' +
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
            '<div class="dg-table-wrap"><table class="dg-table" style="min-width:100%;"><thead><tr><th>' + tx("Dog Weight", "Berat Anjing") + '</th><th>' + colHdr2 + '</th><th>' + colHdr3 + '</th></tr></thead><tbody>' + feedRowsHtml + '</tbody></table></div>' +
            '<p style="margin:10px 0 0;font-size:12.2px;color:var(--ob-muted);">' +
              tx("* Typical baseline metabolic feeding estimates; adjust portions according to breed activity and transition gradually over 7 days.", "* Estimasi takaran metabolik dasar; sesuaikan menurut aktivitas harian anjing dan lakukan transisi bertahap selama 7 hari.") +
            '</p>' +
          '</div>' +
        '</div>' +

        /* 7-FREE CLEAN LABEL BAR */
        '<div style="margin-top:32px;background:#FFF;border:1px solid var(--ob-border);border-radius:20px;padding:24px;">' +
          '<span class="dg-eyebrow">7-FREE KOREAN HUMAN-GRADE CLEAN LABEL PRINCIPLE</span>' +
          '<h3 style="margin:0;font-size:20px;color:var(--ob-navy);">' + tx("Formulated Without Low-Grade Feed By-Products or Synthetic Preservatives", "Diformulasikan Tanpa Hasil Sampingan Pakan Rendah &amp; Pengawet Sintetis") + '</h3>' +
          '<div class="dg-free-grid">' + sevenFree + '</div>' +
        '</div>' +

        /* RELATED PACKAGED FORMULAS */
        '<div style="margin-top:46px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:18px;">' +
            '<h3 style="margin:0;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Explore Related Packaged Canine Prescriptions", "Jelajahi Kemasan Resep Fungsional Forever-Young Lainnya") + '</h3>' +
            '<a href="./shop.html" style="color:var(--ob-brand);font-weight:800;text-decoration:none;">' + tx("View All 12 Formulas →", "Lihat Semua 12 Formula →") + '</a>' +
          '</div>' +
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
     4. KOREAN CANINE PET FOOD ODM WHITEPAPER & FACILITY
     ======================================================================== */
  function renderKoreanOdmWhitepaper(root) {
    var tx = P.tx;
    var coreSystems = [
      {
        code: "SYSTEM 01 • FMIS TWIN-SCREW EXTRUSION", img: "./storage/s6-cleanroom-line.jpg",
        en: "Fresh Meat Injection System (FMIS) & Multi-Die Kibble Precision (6.5mm–13mm)",
        id: "Sistem Injeksi Daging Segar (FMIS) & Presisi Ukuran Kibble (6.5mm–13mm)",
        descEn: "Chilled human-grade deboned duck, chicken, lamb, and raw salmon are injected directly into twin-screw extruders with potable-standard water—producing porous 6.5mm Puppy, 7.5mm Toy, 8.0mm Regular, and 13.0mm Large Bite geometries.",
        descId: "Daging bebek, ayam, domba, dan salmon segar dingin diinjeksi langsung ke ekstruder twin-screw menggunakan air layak minum dalam cetakan kibble 6.5mm Puppy hingga 13.0mm Large Bite."
      },
      {
        code: "SYSTEM 02 • LOW-TEMP VACUUM COATING", img: "./storage/fac-05-vet-phd.jpg",
        en: "Post-Drying Vacuum Coater for Synbiotics, Red Ginseng & Green Mussel Lipids",
        id: "Pelapisan Vakum Suhu Rendah (Sinbiotik, Ginseng Merah & Omega)",
        descEn: "Heat-sensitive bio-actives—3rd-gen probiotics, marine EPA/DHA oils, glucosamine/mussel lipids, and botanical extracts—are vacuum-infused into the kibble core after drying.",
        descId: "Bahan aktif sensitif panas seperti probiotik, minyak ikan EPA/DHA, ekstrak kerang hijau, dan ginseng diresapkan secara vakum pasca-pengeringan."
      },
      {
        code: "SYSTEM 03 • ENCLOSED CHAIN-VEY & X-RAY", img: "./storage/fac-02-chainvey.jpg",
        en: "Enclosed Tubular Chain-Vey Conveying & Dual Foreign-Body Shield",
        id: "Konveyor Pipa Tertutup Chain-Vey & Deteksi X-Ray/Logam",
        descEn: "Finished kibble moves through enclosed sanitary Chain-Vey pipelines shielded from external dust, humidity, and lipid oxidation—passing magnetic traps, metal detectors, and X-ray inspection.",
        descId: "Kibble bergerak di dalam pipa tertutup higienis Chain-Vey guna mencegah oksidasi lemak dan kontaminasi debu, dilengkapi detektor logam serta X-Ray."
      },
      {
        code: "SYSTEM 04 • 3-ZONE POSITIVE-PRESSURE HVAC", img: "./storage/fac-03-hvac-clean.jpg",
        en: "HACCP & ISO 9001 Cleanroom Airflow Partitioning",
        id: "Ruang Bersih HVAC 3-Zona Bersertifikat HACCP & ISO 9001",
        descEn: "Separates Raw Intake (+ Pa), Thermal Extrusion (++ Pa), and Clean Packaging (+++ Pa) zones under positive air-pressure gradients so raw-zone air cannot migrate into final packaging areas.",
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
      ["STEP 01", "Target Margin & Archetype", "Align retail/clinic positioning and select your US packaging architecture (Clinical White / Clean Stone / Architectural Dark / Pro Navy)."],
      ["STEP 02", "12 Canine Bases or Custom R&D", "Fast-track using proven FYD-01~12 bases (Joint, Gut, Coat, 7% Low Fat, Senior 7+, Red Ginseng, Puppy, Eye, 6-in-1) or custom tune via sisLab."],
      ["STEP 03", "Kibble Die & Two-Bowl Trial", "Select kibble die (6.5mm / 7.5mm / 8.0mm / 13.0mm Large Bite) and validate Two-Bowl canine palatability & stool score."],
      ["STEP 04", "Pouch & 12-Item Label QC", "Engineer Flat-Bottom 8-Side Seal Zipper pouches (1–3.4kg), 50g nitrogen trial sachets, or 8.5kg Quad-Seal kennel sacks + regulatory audit."],
      ["STEP 05", "Cleanroom Mass Production", "Execute batch runs at our partnered Korean HACCP & ISO 9001 plant under NIR, AV/POV lipid freshness, and Chain-Vey QC."],
      ["STEP 06", "COA & MAFRA Health Cert", "Issue accredited batch COA, Korean MAFRA Veterinary Export Health Certificate, and FCL/LCL shipping documentation."],
      ["STEP 07", "Team RA Import & Launch", "PT. SISTAR Indonesia Team RA supports destination registration and optional O2O launch across Indonesia."]
    ].map(function (st) {
      return '<div class="dg-odm-step"><small>' + st[0] + '</small><h4>' + st[1] + '</h4><p>' + st[2] + '</p></div>';
    }).join("");

    var miniLineup = B.skus.map(function (s, i) {
      var n = i + 1;
      var pkg = s.pkgImg || ("./storage/packages/fyd-" + (n < 10 ? "0" + n : n) + ".png");
      return (
        '<div style="background:#FFF;border:1px solid var(--ob-border);border-radius:14px;padding:10px;text-align:center;cursor:zoom-in;" data-pkg-zoom="' + pkg + '" data-pkg-cap="' + s.code + ' — ' + s.nameEn + ' (ODM Ready Base)">' +
          '<img src="' + pkg + '" alt="' + s.code + '" style="width:100%;height:145px;object-fit:contain;display:block;margin:0 auto 6px;">' +
          '<strong style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);display:block;">' + s.code + '</strong>' +
          '<span style="font-size:11.5px;font-weight:700;color:var(--ob-navy);">' + tx(s.badgeEn, s.badgeId) + '</span>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<section class="ob-hero" style="padding:42px 0 46px;"><div class="ob-container">' +
        buildTopOdmBar("Korean Canine ODM Engineering & Facility") +
        '<h1>' + tx("Korean Canine Pet Food ODM Engineering &amp; <em>HACCP / ISO 9001 Cleanroom Facility</em>", "Rekayasa Manufaktur ODM Pakan Anjing Korea &amp; <em>Fasilitas Ruang Bersih HACCP / ISO 9001</em>") + '</h1>' +
        '<p style="max-width:880px;margin:0 0 20px;">' + tx("sisPet Inc. (*sc- sistar company) provides turnkey Korean private-label dog food manufacturing across 12 proven functional bases and 4 breed-matched kibble sizes—uniting FMIS fresh-meat extrusion, vacuum bio-active coating, Two-Bowl palatability validation, and Team RA compliance.", "sisPet Inc. (*sc- sistar company) menyediakan manufaktur ODM pakan anjing Korea secara turnkey dengan 12 basis formula teruji dan 4 ukuran kibble—memadukan ekstrusi daging segar FMIS, vacuum coating, uji makan Two-Bowl, serta kepatuhan Team RA.") + '</p>' +
        '<div class="ob-btn-row">' +
          '<a class="ob-btn ob-btn-gold" href="#odm-turnkey">🏭 ' + tx("7-Step Turnkey ODM Roadmap ↓", "7 Tahap Produksi ODM ↓") + '</a>' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">' + tx("Start Custom Canine ODM Brief →", "Mulai Proyek ODM Anjing →") + '</a>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">12 PROVEN CANINE ODM BASE FORMULAS • CLICK TO INSPECT</span>' +
          '<h2 class="dg-title">' + tx("Fast-Track Your Brand Using Our <em>12 Ready-to-Customize Canine Bases</em>", "Percepat Peluncuran Merek Anda dengan <em>12 Basis Formula Anjing Teruji</em>") + '</h2>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:36px;">' + miniLineup + '</div>' +
        '<div class="ob-grid-2">' + coreSystems + '</div>' +
      '</div></section>' +

      '<section id="odm-turnkey" class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">🏭 7-STEP COMMERCIAL ODM EXECUTION</span>' +
          '<h2 class="dg-title">' + tx("End-to-End Korean ODM Workflow &amp; <em>12-Item Regulatory Packaging QC</em>", "Alur Kerja Turnkey ODM Korea &amp; <em>Standar Kemasan / Regulasi 12 Poin</em>") + '</h2>' +
        '</div>' +
        '<div class="dg-odm-step-grid" style="margin-bottom:28px;">' + roadmapSteps + '</div>' +
        '<div class="ob-btn-row">' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">🏭 ' + tx("Configure Custom Canine ODM Project →", "Susun Proyek ODM Anjing →") + '</a>' +
          '<a class="ob-btn ob-btn-wa" href="' + P.waMain("Hello sisPet Inc., we want to discuss a Custom Private-Label Dog Food ODM project referencing Forever-Young Dog (FYD-01~12).") + '" target="_blank">💬 WhatsApp ODM Desk (081 394 411 002)</a>' +
        '</div>' +
      '</div></section>';

    bindZoomTriggers(root);
  }

  function bootStep3() {
    var ov = document.getElementById("dg-overview-app");
    var fm = document.getElementById("dg-formulas-app");
    var pd = document.getElementById("dg-pdp-app");
    var od = document.getElementById("dg-odm-app");
    if (ov) renderOverview(ov);
    if (fm) renderFormulasHub(fm);
    if (pd) renderDeepPdp(pd);
    if (od) renderKoreanOdmWhitepaper(od);
  }

  document.addEventListener("DOMContentLoaded", bootStep3);
  P.onLangChange(bootStep3);
})();