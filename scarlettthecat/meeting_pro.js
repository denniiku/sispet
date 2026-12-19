/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — Spacious Executive Split Engine
   - Displays Initial Partner-Shared Concept Photos LARGE & UNCROPPED on the
     RIGHT side of the top opening explanation on EVERY page (zero click needed!)
   - Keeps PDP Clinical Rationale box 100% clean full-width text (no small thumb)
   - Aligns all body editorial blocks to Left Copy / Right Large Uncropped Visual
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var isCat = (B.theme === "cat");
  var busy  = false;

  function buildLargeHeroVisualHtml(imgSrc, tagText, titleText) {
    return (
      '<div class="mp-hero-visual-stage">' +
        '<div class="mp-hero-visual-frame">' +
          '<img src="' + imgSrc + '" alt="' + B.brandName + ' Initial Concept Visual">' +
        '</div>' +
        '<div class="mp-hero-visual-caption">' +
          '<strong>✦ ' + tagText + '</strong>' +
          '<span>' + titleText + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     1. TOP HERO SPACIOUS LEFT-COPY / RIGHT-LARGE-IMAGE UPGRADE (ALL PAGES)
     ------------------------------------------------------------------------ */
  function upgradeTopHeroToSpaciousSplit() {
    var tx = P.tx;
    var skuSlug  = document.body.getAttribute("data-sku-slug") || "";
    var pageType = document.body.getAttribute("data-ob-page") || "home";
    var hero     = document.querySelector(".ob-hero");
    if (!hero || hero.getAttribute("data-mp-wide-ready") === "1") return;

    var mainConceptImg = "./storage/orig_concept_a.jpg";
    var capTag   = tx("INITIAL PARTNER PRESENTATION VISUAL", "VISUAL KONSEP AWAL PRESENTASI MITRA");
    var capTitle = isCat
      ? tx("Scarlett the Cat — Signature Gourmet Stand-Up Pouch", "Scarlett the Cat — Konsep Gourmet Stand-Up Pouch")
      : tx("Forever-Young Dog — Signature Gourmet Stand-Up Pouch", "Forever-Young Dog — Konsep Gourmet Stand-Up Pouch");

    /* CASE A: Overview Page (index.html) — Replace small 2-bag pedestal on the right with HUGE uncropped orig_concept_a.jpg */
    if (document.getElementById("dg-overview-app")) {
      var heroGrid = hero.querySelector(".ob-hero-grid");
      var pedestal = hero.querySelector(".dg-hero-pedestal");
      if (heroGrid && pedestal) {
        var holder = document.createElement("div");
        holder.innerHTML = buildLargeHeroVisualHtml(mainConceptImg, capTag, capTitle);
        pedestal.replaceWith(holder.firstChild);
        hero.setAttribute("data-mp-wide-ready", "1");
      }
      return;
    }

    /* CASE B: All 18 Individual Product Detail Pages (product__*.html) */
    if (skuSlug && document.getElementById("dg-pdp-app")) {
      var container = hero.querySelector(".ob-container");
      var topRow    = hero.querySelector(".ob-hero-top-row");
      if (!container || !topRow) return;

      var skuObj = B.skus.filter(function (s) { return s.slug === skuSlug; })[0] || B.skus[0];
      var breadcrumbEl = topRow.nextElementSibling;
      var bcHtml = breadcrumbEl ? breadcrumbEl.outerHTML : "";
      if (breadcrumbEl) breadcrumbEl.remove();

      var splitDiv = document.createElement("div");
      splitDiv.className = "mp-hero-wide-split";
      splitDiv.innerHTML =
        '<div class="mp-hero-copy">' +
          '<div style="margin-bottom:12px;">' + bcHtml + '</div>' +
          '<span class="ob-kicker" style="margin-bottom:10px;">' + skuObj.code + ' • ' + tx(skuObj.badgeEn, skuObj.badgeId) + '</span>' +
          '<h1>' + tx(skuObj.nameEn, skuObj.nameId) + '</h1>' +
          '<p>' + tx(skuObj.descEn, skuObj.descId) + ' ' +
            tx("Developed on our Korean FMIS fresh-meat human-grade platform—available in both our partner-presented heritage pouch concept and our US clinical/clean-label studio packaging below (50g to 8.5kg B2B &amp; turnkey ODM).", "Dikembangkan di lini human-grade daging segar FMIS Korea—tersedia dalam konsep kemasan awal maupun kemasan studio berstandar AS di bawah ini (50g hingga 8.5kg untuk B2B &amp; ODM).") +
          '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-gold" href="./contact-us.html?mode=both&sku=' + skuObj.code + '">' + tx("Request B2B / Custom ODM Offer →", "Minta Penawaran B2B / ODM →") + '</a>' +
            '<a class="ob-btn ob-btn-glass" href="./shop.html">' + tx("View All " + B.skus.length + " Formulas", "Lihat Semua " + B.skus.length + " Formula") + '</a>' +
          '</div>' +
        '</div>' +
        buildLargeHeroVisualHtml(mainConceptImg, capTag, capTitle);

      container.appendChild(splitDiv);
      hero.setAttribute("data-mp-wide-ready", "1");
      return;
    }

    /* CASE C: Formulas (shop.html), Korean ODM & Facility (manufacturing-facility.html), and Inquiry (contact-us.html) */
    var cBox = hero.querySelector(".ob-container");
    if (!cBox) return;
    var h1El = cBox.querySelector("h1");
    if (!h1El) return;

    /* Formulas page uses Concept B (or Concept A if preferred); keeping Concept A on ODM/Contact and Concept A on Formulas ensures the exact main photo sent to the buyer is front-and-center everywhere */
    var chosenHeroImg = mainConceptImg;
    if (pageType === "shop" || pageType === "story") {
      chosenHeroImg = mainConceptImg;
    }

    var splitWrap = document.createElement("div");
    splitWrap.className = "mp-hero-wide-split";
    var leftCol = document.createElement("div");
    leftCol.className = "mp-hero-copy";

    h1El.parentNode.insertBefore(splitWrap, h1El);
    while (splitWrap.nextSibling) {
      leftCol.appendChild(splitWrap.nextSibling);
    }
    /* Remove narrow max-width inline styles so left column aligns cleanly */
    leftCol.querySelectorAll("h1, p").forEach(function (n) {
      n.style.maxWidth = "none";
    });

    var rightHolder = document.createElement("div");
    rightHolder.innerHTML = buildLargeHeroVisualHtml(chosenHeroImg, capTag, capTitle);

    splitWrap.appendChild(leftCol);
    splitWrap.appendChild(rightHolder.firstChild);
    hero.setAttribute("data-mp-wide-ready", "1");
  }

  /* ------------------------------------------------------------------------
     2. OVERVIEW SECOND OPENING SPLIT — SECOND INITIAL CONCEPT (orig_concept_b.jpg)
     ------------------------------------------------------------------------ */
  function injectSecondInitialConceptSplit(ovRoot) {
    if (!ovRoot || document.getElementById("mp-second-concept-split")) return;
    var tx = P.tx;
    var heroSec = ovRoot.querySelector(".ob-hero");
    if (!heroSec) return;

    var sec = document.createElement("section");
    sec.id = "mp-second-concept-split";
    sec.className = "ob-section is-white";
    sec.style.padding = "52px 0";
    sec.innerHTML =
      '<div class="ob-container"><div class="mp-ed-split">' +
        '<div>' +
          '<span class="dg-eyebrow">' + tx("HERITAGE CONCEPT &amp; COMMERCIAL LINEUP FLEXIBILITY", "KONSEP AWAL N.B.S. &amp; FLEKSIBILITAS DESAIN KEMASAN") + '</span>' +
          '<h2 class="dg-title">' + tx("From Initial Partner-Shared Concepts to <em>" + B.skus.length + " Commercial &amp; Custom ODM SKUs</em>", "Dari Konsep Awal Presentasi Mitra hingga <em>" + B.skus.length + " SKU Komersial &amp; Turnkey ODM</em>") + '</h2>' +
          '<p class="dg-desc" style="margin-bottom:16px;">' +
            tx("Alongside the initial Gourmet Stand-Up Pouch (shown above) and our Warm Ivory N.B.S. Heritage Edition (shown at right) shared in early partner discussions, sisPet Inc. has completed individual SKU-by-SKU studio packaging across all " + B.skus.length + " functional prescriptions.", "Selain konsep Gourmet Stand-Up Pouch (di atas) dan edisi klasik Warm Ivory N.B.S. (di sebelah kanan) yang telah diperkenalkan kepada mitra, sisPet Inc. telah menyiapkan desain kemasan lengkap untuk seluruh " + B.skus.length + " resep fungsional.") +
          '</p>' +
          '<p class="dg-desc" style="margin-bottom:22px;">' +
            tx("Both B2B distribution buyers and private-label ODM clients can select their preferred visual direction—whether retaining the warm heritage aesthetic or adopting our 4 US clinical and clean-label packaging architectures—across 50g trial sachets, 1.0kg, 2.0kg, 3.4kg, and 8.5kg formats.", "Mitra distribusi B2B maupun klien merek sendiri (ODM) bebas memilih arah visual yang paling sesuai dengan pasar sasaran—mulai dari sachet sampel 50g, kemasan ritel 1.0kg / 2.0kg / 3.4kg, hingga bulk 8.5kg.") +
          '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-outline" href="#sku-packages">' + tx("Browse All " + B.skus.length + " SKU Packages ↓", "Lihat " + B.skus.length + " Kemasan SKU ↓") + '</a>' +
            '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=both">' + tx("Discuss Brand + ODM Deal →", "Diskusikan Kontrak B2B + ODM →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="mp-ed-photo-large">' +
          '<img src="./storage/orig_concept_b.jpg" alt="' + B.brandName + ' Initial N.B.S. Ivory Concept">' +
          '<div class="mp-ed-photo-bar">' +
            '<span>✦ INITIAL CONCEPT EDITION B</span>' +
            '<div>' + B.brandName + ' — ' + tx("N.B.S. Warm Ivory Heritage Layout", "Tata Letak Klasik Warm Ivory N.B.S.") + '</div>' +
          '</div>' +
        '</div>' +
      '</div></div>';

    heroSec.insertAdjacentElement("afterend", sec);
  }

  /* ------------------------------------------------------------------------
     3. OVERVIEW DEEP US-BENCHMARK SECTIONS (ALL LEFT-COPY / RIGHT-LARGE-IMAGE)
     ------------------------------------------------------------------------ */
  function buildFaqHtml() {
    var tx = P.tx;
    var faqs = [
      [
        tx("1. Can we purchase your brand AND develop our own Private-Label ODM together?", "1. Bisakah kami membeli brand ini sekaligus memproduksi merek ODM sendiri?"),
        tx("Yes. Key partners frequently choose our Hybrid Brand + ODM Model: stocking Scarlett the Cat & Forever-Young Dog immediately for fast market entry while co-developing exclusive private-label SKUs with sisPet Inc. on the same Korean cleanroom line.", "Ya. Mitra utama sering memilih Model Hibrida: memasarkan Scarlett & Forever-Young secara langsung untuk omzet cepat sembari memproduksi merek eksklusif (ODM) bersama sisPet Inc. di lini pabrik Korea yang sama.")
      ],
      [
        tx("2. How does Korean FMIS fresh-meat extrusion improve digestibility over meat-meal?", "2. Apa keunggulan ekstrusi daging segar FMIS dibanding tepung meat-meal?"),
        tx("Rather than relying on high-heat rendered by-product powders, our partnered Korean facility injects chilled food-grade deboned meats directly into twin-screw extruders with potable water—supporting clean amino-acid assimilation, natural aroma, and firmer low-odor stools.", "Tanpa bergantung pada tepung meat-meal pemanasan berulang, pabrik mitra Korea kami menginjeksi daging segar dingin langsung ke ekstruder twin-screw sehingga daya serap asam amino dan kelezatan alaminya terjaga.")
      ],
      [
        tx("3. How are tropical humidity, fat oxidation, and shelf life protected?", "3. Bagaimana ketahanan kemasan terhadap kelembapan tropis dan masa simpan?"),
        tx("Formulas are preserved naturally with mixed tocopherols (Vitamin E), water activity (Aw) is strictly controlled, and bags utilize multi-layer aluminum/VMPET high-barrier films (NO AIR-HOLE design) supporting a typical 18-month sealed shelf life.", "Formula diawetkan secara alami dengan tokoferol (Vitamin E), kontrol aktivitas air (Aw), serta kemasan berlapis aluminium/VMPET kedap udara tanpa lubang (NO AIR-HOLE) untuk masa simpan standar sekitar 18 bulan.")
      ],
      [
        tx("4. Which bag sizes and kibble dies are available for B2B & ODM orders?", "4. Ukuran kemasan dan cetakan kibble apa saja yang tersedia?"),
        tx("Available in 50g nitrogen-flushed trial sachets, 1.0kg / 2.0kg / 3.4kg Flat-Bottom 8-Side Seal zipper pouches, and 8.5kg Quad-Seal breeder/cattery sacks—across 6.0mm Kitten, 6.5mm Puppy, 7.5mm Small, 8.0–8.5mm Regular, and 13.0mm Large Bite geometries.", "Tersedia sachet sampel 50g, pouch zipper Flat-Bottom 1.0kg / 2.0kg / 3.4kg, hingga karung Quad-Seal 8.5kg—dengan ukuran kibble 6.0mm hingga 13.0mm Large Bite.")
      ],
      [
        tx("5. How do you protect wholesale buyer margins against online price erosion?", "5. Bagaimana proteksi margin mitra B2B terhadap perang harga online?"),
        tx("sisPet Inc. and PT. SISTAR Indonesia maintain a Zero Public Price policy on B2B portals, structured channel pricing, regional territory options, and SISTAR Fair 6-month slow-stock exchange support.", "sisPet Inc. dan PT. SISTAR Indonesia menerapkan disiplin Tanpa Harga Publik di portal B2B, opsi eksklusivitas wilayah, serta dukungan tukar stok 6 bulan terstruktur.")
      ],
      [
        tx("6. Which export & destination import documents are handled by Team RA?", "6. Dokumen ekspor dan izin edar impor apa saja yang disiapkan Team RA?"),
        tx("Shipments are backed by batch Certificates of Analysis (COA), HACCP & ISO 9001 credentials, Korean MAFRA Veterinary Quarantine Health Certificates, Certificates of Origin, and destination import registration support.", "Setiap pengapalan dilengkapi COA per batch, sertifikat HACCP & ISO 9001, Sertifikat Kesehatan Karantina Pemerintah Korea (MAFRA), SKA, serta pendampingan registrasi impor.")
      ],
      [
        tx("7. Can our buying team test samples for palatability before contract signing?", "7. Bisakah tim kami menguji sampel produk sebelum penandatanganan kontrak?"),
        tx("Yes. Qualified commercial buyers and ODM partners may request evaluation kits (including 50g trial sachets and target kibble sizes) along with Two-Bowl intake test benchmarks.", "Ya. Calon mitra B2B dan ODM terverifikasi dapat meminta paket sampel uji untuk evaluasi penerimaan rasa dan kualitas feses.")
      ],
      [
        tx("8. How fast can a private-label ODM brand move from brief to shipment?", "8. Berapa lama waktu pengembangan merek ODM hingga pengapalan?"),
        tx("Starting from our 18 pre-validated Korean human-grade base recipes shortens R&D lead time substantially; overall delivery schedule adjusts according to packaging film printing and destination country import registration.", "Menggunakan basis dari 18 formula human-grade teruji kami memangkas waktu R&D secara signifikan; jadwal total menyesuaikan pencetakan film kemasan dan proses izin edar negara tujuan.")
      ]
    ];

    return faqs.map(function (fq, idx) {
      return '<details class="mp-faq-item"' + (idx < 2 ? ' open' : '') + '><summary>' + fq[0] + '</summary><p>' + fq[1] + '</p></details>';
    }).join("");
  }

  function injectOverviewExpansions(ovRoot) {
    if (!ovRoot || document.getElementById("mp-overview-deep")) return;
    var tx = P.tx;

    var ingTitleEn = isCat
      ? "Human-Grade Culinary Transparency — <em>Why Obligate Carnivores Thrive on Fresh Meat</em>"
      : "Human-Grade Longevity Pantry — <em>Fresh Duck, Lamb, Red Ginseng &amp; Green Mussel</em>";
    var ingTitleId = isCat
      ? "Transparansi Bahan Human-Grade — <em>Mengapa Kucing Membutuhkan Daging Segar Asli</em>"
      : "Bahan Segar Umur Panjang — <em>Bebek, Domba, Ginseng Merah Korea &amp; Kerang Hijau</em>";

    var edSec = document.createElement("div");
    edSec.id = "mp-overview-deep";
    edSec.innerHTML =
      /* A. LEFT EXPLANATION / RIGHT LARGE RAW INGREDIENTS PHOTO */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="mp-ed-split">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("US CLEAN-LABEL BENCHMARK • INGREDIENT TRACEABILITY &amp; DIGESTIBILITY", "STANDAR CLEAN-LABEL AS • TRANSPARANSI BAHAN &amp; DAYA CERNA") + '</span>' +
            '<h2 class="dg-title">' + tx(ingTitleEn, ingTitleId) + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:14px;">' +
              tx("By injecting chilled human-grade meats directly via Korean FMIS twin-screw extrusion (0% rendered meat-meal) and vacuum-infusing delicate omega lipids post-drying, our recipes preserve amino-acid bioavailability and natural bowl appeal.", "Dengan menginjeksi daging segar kualitas pangan melalui ekstrusi FMIS Korea (0% meat-meal) serta peresapan vakum minyak omega pasca-pengeringan, formula kami menjaga daya serap asam amino dan kelezatan alami.") +
            '</p>' +
            '<div class="mp-metric-pillars">' +
              '<div class="mp-mpillar"><strong>' + tx("Clean Amino-Acid Assimilation", "Daya Serap Nutrisi Bersih") + '</strong><p>' + tx("Fresh muscle meat &amp; hydrolyzed peptides minimize undigested residue—supporting compact, firmer, lower-odor indoor stools.", "Daging segar &amp; peptida terhidrolisis menghasilkan kualitas feses lebih padat dan minim bau di dalam rumah.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("Vacuum-Infused Bio-Actives", "Bahan Aktif Vacuum-Coated") + '</strong><p>' + tx("Marine EPA/DHA oils, 3rd-gen synbiotics, and functional extracts are infused after thermal drying to protect potency.", "Minyak ikan EPA/DHA, sinbiotik Gen-3, dan ekstrak fungsional diresapkan setelah pengeringan agar tetap aktif.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("Low-GI &amp; Chelated Minerals", "Low-GI &amp; Mineral Khelat") + '</strong><p>' + tx("Sweet potato, wholesome grains/legumes, and calibrated Ca:P ratios support steady energy and organ comfort.", "Ubi manis dan rasio mineral Ca:P terukur menjaga kestabilan energi harian serta kesehatan organ.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("NIR &amp; Mycotoxin Screened", "Terskrining NIR &amp; Mikotoksin") + '</strong><p>' + tx("Every inbound raw batch undergoes NIR nutrient scanning, aflatoxin checks, and AV/POV lipid freshness testing.", "Setiap bahan baku melewati uji nutrisi NIR, bebas mikotoksin, dan uji kesegaran lemak AV/POV.") + '</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="mp-ed-photo-large">' +
            '<img src="./storage/editorial/editorial-ingredients.png" alt="Fresh Human-Grade Raw Ingredients" loading="lazy">' +
            '<div class="mp-ed-photo-bar"><span>✦ FRESH RAW PANTRY</span><div>' + tx("100% Food-Grade Meats, Functional Botanicals &amp; Precision Kibble", "Daging Segar Kualitas Pangan, Superfood &amp; Kibble Presisi") + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* B. 14 / 30 / 90-DAY WELLNESS TIMELINE */
      '<section class="ob-section"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("CLINICAL COUNSELING TIMELINE • REPEAT-PURCHASE DRIVER", "TIMELINE PERUBAHAN NUTRISI • PENDORONG PEMBELIAN ULANG") + '</span>' +
        '<h2 class="dg-title">' + tx("Progressive Daily Wellness Milestones — <em>Day 14 → Day 30 → Day 90</em>", "Tahapan Manfaat Kesehatan Harian — <em>Hari ke-14 → Hari ke-30 → Hari ke-90</em>") + '</h2>' +
        '<div class="mp-timeline-3">' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 01 • DAY 7 – 14</span><h4>' + tx("Palatability &amp; Stool Quality", "Nafsu Makan &amp; Kualitas Feses") + '</h4><p>' + tx("Strong bowl acceptance from natural fresh-meat aroma, smooth 7-day digestive transition, firmer stool consistency, and reduced indoor odor.", "Penerimaan rasa yang lahap dari daging segar asli, transisi cerna mulus, feses padat teratur, dan bau kotoran berkurang.") + '</p></div>' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 02 • DAY 30</span><h4>' + tx(isCat ? "Coat Gloss, Hairball &amp; Urinary Calm" : "Skin Barrier, Coat Sheen &amp; Clean Eyes", isCat ? "Kilau Bulu, Hairball &amp; Kenyamanan Kemih" : "Kelembapan Kulit, Kilau Bulu &amp; Area Mata") + '</h4><p>' + tx(isCat ? "Visible coat softness from marine Omega-3/6 &amp; biotin, smoother hairball transit via stool, and balanced indoor urinary comfort." : "Calmer skin barrier, glossy coat texture, and cleaner periorbital facial fur supported by Omega-3/6, biotin, and hypoallergenic peptides.", isCat ? "Tekstur bulu lebih halus berkilau, kelancaran pengeluaran hairball, dan kebiasaan kemih yang sehat." : "Kulit lembap bebas kusam, bulu berkilau, serta area bulu sekitar mata tampak lebih bersih.") + '</p></div>' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 03 • DAY 60 – 90+</span><h4>' + tx("Muscle Tone, Mobility &amp; Longevity", "Otot Padat, Kelenturan Sendi &amp; Vitalitas") + '</h4><p>' + tx("Ideal body-condition maintenance, supple joint/patella mobility, and resilient immunity—turning first-time triers into loyal repeat customers.", "Pemeliharaan berat ideal, kelenturan gerak sendi, dan imunitas kuat yang mendorong loyalitas pembelian jangka panjang.") + '</p></div>' +
        '</div>' +
      '</div></section>' +

      /* C. LEFT SELL-OUT COPY / RIGHT LARGE VET & BOUTIQUE SHELF PHOTO + 3 CONTRACT MODELS */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="mp-ed-split" style="margin-bottom:48px;">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("RETAIL &amp; CLINIC SELL-OUT ARCHITECTURE • MARGIN INTEGRITY", "STRATEGI PENJUALAN RITEL &amp; KLINIK • PROTEKSI MARGIN B2B") + '</span>' +
            '<h2 class="dg-title">' + tx("Built for Fast Shelf Velocity — <em>50g Trial Conversion &amp; Zero Price Dumping</em>", "Dirancang Cepat Terjual di Rak — <em>Konversi Sampel 50g &amp; Proteksi Harga</em>") + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:14px;">' +
              tx("Notice on the retail &amp; clinic shelving at right how both our heritage pouches and clean clinical editions command immediate shelf authority alongside 50g counter trial dispensers.", "Lihat pada simulasi rak klinik &amp; butik di sebelah kanan bagaimana jajaran kemasan kami tampil menonjol bersama kotak dispenser sampel 50g.") +
            '</p>' +
            '<div class="mp-metric-pillars">' +
              '<div class="mp-mpillar"><strong>1. 50g Trial → 2kg Repeat Funnel</strong><p>' + tx("Countertop 50g nitrogen-flushed sachets remove buyer hesitation and convert trialists into recurring 1kg–3.4kg bag customers.", "Sachet sampel 50g mempermudah konsumen mencoba dan beralih ke pembelian rutin kemasan 1kg–3.4kg.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>2. Zero Public Price Policy</strong><p>' + tx("Protected B2B wholesale pricing without public online discounting—preserving healthy margins for physical stores &amp; clinics.", "Tanpa perang diskon harga publik di portal B2B demi menjaga margin sehat toko fisik, klinik, dan distributor.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>3. VadeMecum Staff Guides</strong><p>' + tx("Condition-coded front panels let vet nurses, groomers, and shop staff recommend the exact SKU in seconds.", "Panel fungsi kesehatan yang jelas memudahkan staf klinik dan toko merekomendasikan SKU yang tepat.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>4. 6-Mo Stock Exchange Shield</strong><p>' + tx("Supported by SISTAR Fair volume rebates, scheduled RPF delivery, and structured 6-month slow-SKU exchange terms.", "Didukung rabat volume SISTAR Fair, pengiriman terjadwal RPF, dan program tukar stok 6 bulan.") + '</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="mp-ed-photo-large">' +
            '<img src="./storage/editorial/editorial-vet-shelf.png" alt="Veterinary Clinic and Pet Boutique Retail Shelf" loading="lazy">' +
            '<div class="mp-ed-photo-bar"><span>✦ RETAIL &amp; VET CORNER</span><div>' + tx("Clinic &amp; Specialty Boutique Planogram with 50g Trial Dispensers", "Tata Rak Klinik Hewan &amp; Pet Boutique dengan Boks Sampel 50g") + '</div></div>' +
          '</div>' +
        '</div>' +

        '<span class="dg-eyebrow">💼 EXECUTIVE PARTNERSHIP &amp; ODM CONTRACT MODELS</span>' +
        '<h2 class="dg-title">' + tx("Three Ways to Partner — <em>Buy Our Brand, Commission ODM, or Combine Both</em>", "Tiga Jalur Kontrak — <em>Distribusi Brand, Produksi ODM, atau Kombinasi Hibrida</em>") + '</h2>' +
        '<div class="mp-deal-models">' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 01 • IMMEDIATE REVENUE</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Authorized Brand Distribution", "Distribusi Resmi Brand Kami") + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Purchase Scarlett the Cat (6 SKUs) &amp; Forever-Young Dog (12 SKUs) with regional territory options, 50g trial kits, and SISTAR Fair margin tiers.", "Pasarkan lini Scarlett (6 SKU) &amp; Forever-Young (12 SKU) segera dengan dukungan sampel 50g, opsi wilayah eksklusif, dan margin SISTAR Fair.") + '</p></div><a class="ob-btn ob-btn-outline" style="margin-top:16px;" href="./contact-us.html?mode=b2b">' + tx("Request B2B Wholesale Terms →", "Minta Offer Sheet Grosir B2B →") + '</a></div>' +
          '<div class="mp-model-card is-hybrid-featured"><div><span class="ob-kicker" style="margin-bottom:8px;">★ MODEL 02 • RECOMMENDED FOR KEY PARTNERS</span><h3 style="margin:4px 0 8px;font-size:21px;">' + tx("Hybrid Deal: Brand Supply + Exclusive Private-Label ODM", "Kontrak Hibrida: Distribusi Brand + Merek Eksklusif ODM") + '</h3><p style="font-size:13.6px;opacity:0.94;">' + tx("Start immediate sales and validate local flavor velocity with our ready brands today, while sisPet Inc. simultaneously manufactures your own exclusive private-label brand on our top-performing Korean formulas.", "Mulai omzet langsung hari ini dengan distribusi brand kami sembari sisPet Inc. memproduksi merek eksklusif (Private-Label ODM) milik perusahaan Anda di lini pabrik Korea yang sama.") + '</p></div><a class="ob-btn ob-btn-gold" style="margin-top:16px;" href="./contact-us.html?mode=both">' + tx("Propose Hybrid Brand + ODM Deal →", "Ajukan Kontrak Hibrida B2B + ODM →") + '</a></div>' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 03 • DEDICATED PRIVATE LABEL</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Turnkey Korean Private-Label ODM", "Manufaktur Penuh Merek Sendiri (ODM)") + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Select from 18 proven human-grade bases or custom-formulate with sisLab. Choose kibble dies (6mm–13mm), pouch architecture (50g–8.5kg), and Team RA export/import licensing.", "Pilih dari 18 basis formula teruji atau kustomisasi bersama sisLab—lengkap pilihan kibble (6mm–13mm), kemasan (50g–8.5kg), dan izin ekspor-impor Team RA.") + '</p></div><a class="ob-btn ob-btn-orange" style="margin-top:16px;" href="./manufacturing-facility.html#odm-turnkey">' + tx("Inspect ODM Engineering Specs →", "Lihat Spesifikasi Pabrik ODM →") + '</a></div>' +
        '</div>' +
      '</div></section>' +

      /* D. 8-ITEM BUYER & ODM FAQ */
      '<section class="ob-section"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("EXECUTIVE DUE DILIGENCE • BUYER &amp; ODM FAQ", "TANYA JAWAB EKSEKUTIF • PERTANYAAN MITRA B2B &amp; ODM") + '</span>' +
        '<h2 class="dg-title">' + tx("Key Answers for <em>Commercial Buyers, Vet Directors &amp; ODM Partners</em>", "Jawaban Lengkap bagi <em>Importir, Jaringan Ritel, Klinik &amp; Mitra ODM</em>") + '</h2>' +
        '<div class="mp-faq-list">' + buildFaqHtml() + '</div>' +
      '</div></section>';

    ovRoot.appendChild(edSec);
  }

  /* ------------------------------------------------------------------------
     4. FORMULAS HUB & KOREAN ODM PAGE — LEFT COPY / RIGHT LARGE PHOTO SPLITS
     ------------------------------------------------------------------------ */
  function injectFormulasLabSplit(fmRoot) {
    if (!fmRoot || document.getElementById("mp-formulas-lab")) return;
    var tx = P.tx;
    var firstSec = fmRoot.querySelector("section.ob-section");
    if (!firstSec) return;

    var labSec = document.createElement("section");
    labSec.id = "mp-formulas-lab";
    labSec.className = "ob-section is-white";
    labSec.style.padding = "48px 0";
    labSec.innerHTML =
      '<div class="ob-container"><div class="mp-ed-split">' +
        '<div>' +
          '<span class="dg-eyebrow">N.B.S. NUTRITIONAL BIO-ENGINEERING • AAFCO &amp; FEDIAF ALIGNED</span>' +
          '<h2 class="dg-title">' + tx("NIR Spectrometer Verification &amp; <em>Micro-Porous Kibble Digestibility</em>", "Verifikasi Spektrometer NIR &amp; <em>Kepadatan Kibble Berpori Mudah Cerna</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Every production lot undergoes Near-Infrared (NIR) proximate nutrient scanning, moisture/water-activity (Aw) analysis, and digital cross-section microscopy—verifying uniform internal micro-porosity so digestive enzymes penetrate rapidly and vacuum-coated omega oils infuse cleanly to the core.", "Setiap batch produksi melewati pemindaian nutrisi NIR, analisis aktivitas air (Aw), serta mikroskopi penampang kibble—memastikan pori-pori internal merata agar mudah dicerna dan minyak omega meresap sempurna hingga ke inti butiran.") + '</p>' +
        '</div>' +
        '<div class="mp-ed-photo-large">' +
          '<img src="./storage/editorial/editorial-nbs-lab.png" alt="NIR Nutritional Quality Lab" loading="lazy">' +
          '<div class="mp-ed-photo-bar"><span>✦ SISLAB &amp; QA LAB</span><div>' + tx("Benchtop NIR Proximate Scan &amp; Kibble Cross-Section Microscopy", "Pemindaian Nutrisi NIR &amp; Mikroskopi Struktur Pori Kibble") + '</div></div>' +
        '</div>' +
      '</div></div>';

    firstSec.parentNode.insertBefore(labSec, firstSec);
  }

  function injectOdmSpaciousSplits(odRoot) {
    if (!odRoot || document.getElementById("mp-odm-spacious-splits")) return;
    var tx = P.tx;
    var heroSec = odRoot.querySelector(".ob-hero");
    if (!heroSec) return;

    var odmSec = document.createElement("section");
    odmSec.id = "mp-odm-spacious-splits";
    odmSec.className = "ob-section";
    odmSec.innerHTML =
      '<div class="ob-container">' +
        '<div class="mp-ed-split" style="margin-bottom:46px;">' +
          '<div>' +
            '<span class="dg-eyebrow">KOREAN HACCP &amp; ISO 9001 CLEANROOM • FMIS &amp; CHAIN-VEY</span>' +
            '<h2 class="dg-title">' + tx("Direct Chilled Fresh-Meat Extrusion &amp; <em>Enclosed Sanitary Conveying</em>", "Ekstrusi Daging Segar Langsung &amp; <em>Konveyor Pipa Tertutup Higienis</em>") + '</h2>' +
            '<p class="dg-desc">' + tx("Our partnered South Korean manufacturing plant operates stainless-steel FMIS twin-screw extruders fed with potable-standard water, linked directly to overhead enclosed tubular Chain-Vey pipelines and 3-Zone positive-pressure cleanroom packaging suites.", "Fasilitas manufaktur mitra kami di Korea Selatan mengoperasikan ekstruder twin-screw daging segar FMIS dengan air standar layak minum, terhubung langsung ke pipa tertutup Chain-Vey dan ruang kemas bertekanan udara positif 3-Zona.") + '</p>' +
          '</div>' +
          '<div class="mp-ed-photo-large">' +
            '<img src="./storage/editorial/editorial-cleanroom.png" alt="Korean HACCP Cleanroom Extruder and Chain-Vey" loading="lazy">' +
            '<div class="mp-ed-photo-bar"><span>✦ KOREAN CLEANROOM PLANT</span><div>' + tx("FMIS Twin-Screw Extruder &amp; Overhead Enclosed Chain-Vey Pipelines", "Ekstruder Twin-Screw FMIS &amp; Jaringan Pipa Higienis Chain-Vey") + '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="mp-ed-split">' +
          '<div>' +
            '<span class="dg-eyebrow">CUSTOM PRIVATE-LABEL PACKAGING &amp; KIBBLE DIE TOOLING</span>' +
            '<h2 class="dg-title">' + tx("Five High-Barrier Pouch Formats (50g–8.5kg) &amp; <em>Precision 6mm–13mm Dies</em>", "Lima Format Kemasan Kedap (50g–8.5kg) &amp; <em>Cetakan Kibble Presisi 6mm–13mm</em>") + '</h2>' +
            '<p class="dg-desc">' + tx("Whether launching 50g trial sachets, 1.0kg / 2.0kg / 3.4kg Flat-Bottom 8-Side Seal retail zipper bags, or 8.5kg Quad-Seal breeder sacks, sisPet Inc. engineers custom barrier films alongside calibrated kibble dies matched to your target breed and life stage.", "Mulai dari sachet sampel 50g, pouch ritel Flat-Bottom 1.0kg / 2.0kg / 3.4kg, hingga karung 8.5kg Quad-Seal, sisPet Inc. menyiapkan struktur film pelindung kelembapan tropis beserta ukuran kibble presisi bagi merek ODM Anda.") + '</p>' +
          '</div>' +
          '<div class="mp-ed-photo-large">' +
            '<img src="./storage/editorial/editorial-odm-kit.png" alt="5 ODM Barrier Pouch Sizes and Kibble Caliper" loading="lazy">' +
            '<div class="mp-ed-photo-bar"><span>✦ TURNKEY ODM TOOLKIT</span><div>' + tx("50g Trial Sachet to 8.5kg Quad-Seal + 6.0mm–13.0mm Kibble Calibration", "Sachet 50g hingga Bulk 8.5kg + Kalibrasi Cetakan Kibble 6.0mm–13.0mm") + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    heroSec.insertAdjacentElement("afterend", odmSec);

    var faqAppend = document.createElement("section");
    faqAppend.className = "ob-section is-white";
    faqAppend.innerHTML =
      '<div class="ob-container">' +
        '<span class="dg-eyebrow">🏭 CONTRACT MANUFACTURING DUE DILIGENCE • ODM FAQ</span>' +
        '<h2 class="dg-title">' + tx("Technical &amp; Commercial Questions for <em>Private-Label ODM Clients</em>", "Tanya Jawab Teknis &amp; Komersial <em>Kontrak Produksi ODM</em>") + '</h2>' +
        '<div class="mp-faq-list">' + buildFaqHtml() + '</div>' +
      '</div>';
    odRoot.appendChild(faqAppend);
  }

  function runSpaciousLayout() {
    if (busy) return;
    busy = true;
    try {
      upgradeTopHeroToSpaciousSplit();
      var ov = document.getElementById("dg-overview-app");
      if (ov) {
        injectSecondInitialConceptSplit(ov);
        injectOverviewExpansions(ov);
      }
      injectFormulasLabSplit(document.getElementById("dg-formulas-app"));
      injectOdmSpaciousSplits(document.getElementById("dg-odm-app"));
    } finally {
      busy = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(runSpaciousLayout, 30);
    ["dg-overview-app", "dg-formulas-app", "dg-pdp-app", "dg-odm-app", "ob-contact-app"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && window.MutationObserver) {
        var obs = new MutationObserver(function () {
          if (!busy) setTimeout(runSpaciousLayout, 20);
        });
        obs.observe(el, { childList: true });
      }
    });
  });

  P.onLangChange(function () {
    setTimeout(runSpaciousLayout, 40);
  });
})();