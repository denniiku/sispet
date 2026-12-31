/* ==========================================================================
   DAZZLE Stage 5 — Interactive Clinical Catalog, Kibble Geometry Lab & Brochure
   Target Pages: shop.html, brochure.html, product-category__*.html (+ id__*)
   - Non-destructively prepends interactive 5-formula catalog, 4-kibble caliper
     biomechanics lab, WSAVA/NRC RER daily feeding calculator, 3-tier B2B pack
     architecture, 7-day transition protocol, and print-ready executive summary
   - Preserves 100% of existing <main> text and existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var pathName = (window.location.pathname.split("/").pop() || "shop.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  var baseFile = isId ? pathName.replace(/^id__/, "") : pathName;
  var isBrochure = (baseFile.indexOf("brochure") !== -1);

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waLink(msg) { return "https://wa.me/" + WA_MAIN_INTL + "?text=" + encodeURIComponent(msg); }

  var CATALOG_ITEMS = [
    {
      id: "dog-small-5mm",
      cat: "dog-dry",
      badgeEn: "CANINE DRY • TOY & SMALL BREED",
      badgeId: "KIBBLE ANJING • RAS MUNGIL & KECIL",
      kibble: "5mm Micro (+40% SA/V)",
      img: "./storage/stage05/s5-02-5mm-micro-kibble-caliper-macro.jpg",
      titleEn: "DAZZLE Dog Small Breed — Lamb & Rice (5mm)",
      titleId: "DAZZLE Anjing Ras Kecil — Domba & Beras (5mm)",
      descEn: "Pork-Free Australian lamb & Charmfre poultry meal engineered in a 5mm micro-kibble (+40% enzyme surface-to-volume vs. 7mm) with Boswellia AKBA + MSM patella support and 3rd-gen synbiotics.",
      descId: "Domba Australia Bebas Babi & unggas murni Korea dalam kibble mikro 5mm (+40% area kontak enzim dibanding 7mm) dengan proteksi sendi lutut Boswellia AKBA + MSM serta sinbiotik gen-3.",
      cp: "28.0% (31.1% DM)",
      fat: "15.0%",
      me: 3445,
      packSizeKg: 1.5,
      packs: "70g × 150 Trial • 1.50 Kg • 15.00 Kg",
      pdp: "product__dazzle-small-breed-dog-food.html"
    },
    {
      id: "dog-all-7mm",
      cat: "dog-dry",
      badgeEn: "CANINE DRY • ALL LIFE STAGES",
      badgeId: "KIBBLE ANJING • SEMUA USIA",
      kibble: "7mm Dental Shear",
      img: "./storage/stage05/s5-03-7mm-dental-shear-porosity-macro.jpg",
      titleEn: "DAZZLE Dog All-Stage — Lamb & Rice (7mm)",
      titleId: "DAZZLE Anjing Semua Usia — Domba & Beras (7mm)",
      descEn: "Honeycomb 7mm dental-crunch kibble offering mechanical plaque shear, 1.10:1 Ca:P skeletal balance, L-Carnitine mitochondrial lipid shuttle, oral Propolis, and 99.15% animal-oil vacuum infusion.",
      descId: "Kibble renyah berpori 7mm pengikis plak gigi dengan rasio Kalsium:Fosfor seimbang, L-Karnitin pembakar lemak, Propolis mulut, dan infusi vakum 99,15% minyak hewani murni.",
      cp: "28.0% (31.1% DM)",
      fat: "14.0%",
      me: 3360,
      packSizeKg: 1.5,
      packs: "70g × 150 Trial • 1.50 Kg • 15.00 Kg",
      pdp: "product__dazzle-lamb-rice-dog-food.html"
    },
    {
      id: "cat-flutd",
      cat: "cat-dry",
      badgeEn: "FELINE DRY • FLUTD URINARY CARE",
      badgeId: "KIBBLE KUCING • PROTEKSI KEMIH FLUTD",
      kibble: "3-Lobe Feline Triangle",
      img: "./storage/stage05/s5-04-feline-triangle-kibble-pickup.jpg",
      titleEn: "DAZZLE Cat All-Stage — Chicken & Salmon (32% CP)",
      titleId: "DAZZLE Kucing Semua Usia — Ayam & Salmon (32% CP)",
      descEn: "32.0% As-Fed (35.6% DM) obligate-carnivore protein with essential Taurine, controlled Magnesium for target urinary pH 6.2–6.4, Cranberry PACs, Salmon EPA/DHA, and gentle hairball cellulose.",
      descId: "Protein 32,0% (35,6% DM) kaya Taurin esensial, kontrol Magnesium menuju target pH urin sedikit asam 6,2–6,4 pencegah FLUTD, PAC Cranberry, EPA/DHA Salmon, dan serat hairball.",
      cp: "32.0% (35.6% DM)",
      fat: "14.0%",
      me: 3378,
      packSizeKg: 1.5,
      packs: "70g × 150 Trial • 1.50 Kg • 15.00 Kg",
      pdp: "product__dry-food-cat-dazzle-all-life-stages.html"
    },
    {
      id: "soft-tear",
      cat: "dog-soft",
      badgeEn: "2ND-GEN SOFT • OCULAR & EPIPHORA",
      badgeId: "SOFT GEN-2 • NODA AIR MATA",
      kibble: "18% Moist Soft Cube",
      img: "./storage/stage05/s5-05-soft-18pct-moisture-cube-macro.jpg",
      titleEn: "DAZZLE Soft Hand Cook — Tear Stains",
      titleId: "DAZZLE Soft Hand Cook — Tear Stains (Mata Bersih)",
      descEn: "Slow-baked 18%-moisture tender cubes formulated with low-kDa hydrolyzed peptides (mast-cell IgE evasion), Dandelion taraxasterol supporting porphyrin tear pigment care, Hyaluronic Acid, and L-Lysine.",
      descId: "Kubus lembut kelembapan 18% dari peptida terhidrolisis molekul rendah (minim risiko alergi IgE), ekstrak Dandelion perawat noda porfirin air mata, Asam Hialuronat, dan L-Lysine.",
      cp: "22.0% (26.8% DM)",
      fat: "10.0%",
      me: 2950,
      packSizeKg: 0.8,
      packs: "40g Trial • 800g (200g × 4 Inner Pouches)",
      pdp: "product__soft-dog-food-dazzle-tear-stain.html"
    },
    {
      id: "soft-bronchi",
      cat: "dog-soft",
      badgeEn: "2ND-GEN SOFT • AIRWAY & MUCOSA",
      badgeId: "SOFT GEN-2 • SALURAN NAPAS",
      kibble: "18% Moist Soft Cube",
      img: "./storage/stage05/s5-01-catalog-lineup-editorial-hero.jpg",
      titleEn: "DAZZLE Soft Hand Cook — Bronchi",
      titleId: "DAZZLE Soft Hand Cook — Bronchi (Pernapasan)",
      descEn: "Hypoallergenic hydrolyzed peptide soft diet enriched with Korean Pear (Pyrus pyrifolia) flavonoid Luteolin for tracheal mucosal calm plus fresh Cabbage Vitamin U (S-methylmethionine); zero dust or added sugar.",
      descId: "Diet lembut peptida terhidrolisis diperkaya flavonoid Luteolin Buah Pir Korea untuk menenangkan mukosa trakea/napas serta Vitamin U Kubis segar; tanpa debu remah & tanpa gula tambahan.",
      cp: "22.0% (26.8% DM)",
      fat: "10.0%",
      me: 2950,
      packSizeKg: 0.8,
      packs: "40g Trial • 800g (200g × 4 Inner Pouches)",
      pdp: "product__soft-dog-food-lamb-rice-all-life-stages.html"
    }
  ];

  function detectInitialFilter() {
    if (baseFile.indexOf("cat") !== -1) return "cat-dry";
    if (baseFile.indexOf("soft") !== -1) return "dog-soft";
    if (baseFile.indexOf("dog") !== -1) return "dog-dry";
    return "all";
  }

  function buildCatalogCards(filterKey) {
    return CATALOG_ITEMS.filter(function (item) {
      return filterKey === "all" || item.cat === filterKey;
    }).map(function (item) {
      var title = tx(item.titleEn, item.titleId);
      var msg = tx(
        "Hello PT. SISTAR Indonesia (sisPet B2B Desk), please share the B2B wholesale & trial carton offer for: " + item.titleEn,
        "Halo PT. SISTAR Indonesia (sisPet B2B Desk), mohon info kemitraan B2B & sampel untuk: " + item.titleId
      );
      return (
        '<article class="dz-s5-sku-card">' +
          '<div>' +
            '<div class="dz-s5-sku-top">' +
              '<img src="' + item.img + '" alt="' + title + '" loading="lazy">' +
              '<span class="dz-s5-sku-badge">' + tx(item.badgeEn, item.badgeId) + '</span>' +
              '<span class="dz-s5-sku-kibble">' + item.kibble + '</span>' +
            '</div>' +
            '<div class="dz-s5-sku-body">' +
              '<div>' +
                '<h3>' + title + '</h3>' +
                '<p style="font-size:14.2px;line-height:1.78;color:var(--dz-muted);margin:0;">' + tx(item.descEn, item.descId) + '</p>' +
                '<div class="dz-s5-ga-row">' +
                  '<div class="dz-s5-ga-pill"><small>' + tx("Protein", "Protein") + '</small><strong>' + item.cp + '</strong></div>' +
                  '<div class="dz-s5-ga-pill"><small>' + tx("Crude Fat", "Lemak") + '</small><strong>' + item.fat + '</strong></div>' +
                  '<div class="dz-s5-ga-pill"><small>Modeled ME</small><strong>~' + item.me + '</strong></div>' +
                '</div>' +
                '<div style="font-family:var(--dz-font-mono);font-size:11.5px;color:var(--dz-forest);background:var(--dz-bg-porcelain);padding:9px 12px;border-radius:10px;border:1px solid var(--dz-border);">' +
                  '<strong>SKUs:</strong> ' + item.packs +
                '</div>' +
              '</div>' +
              '<div class="dz-s5-sku-actions">' +
                '<a href="' + route(item.pdp) + '" style="color:var(--dz-forest);">' + tx("Clinical Dossier →", "Detail Klinis →") + '</a>' +
                '<a href="' + waLink(msg) + '" target="_blank" rel="noopener" style="color:var(--dz-accent);">💬 ' + tx("B2B Quote", "Penawaran B2B") + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderStage5Catalog() {
    if (document.getElementById("dz-stage5-catalog")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var initFilter = detectInitialFilter();
    var wrap = document.createElement("div");
    wrap.id = "dz-stage5-catalog";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK INDEX BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("CATALOG &amp; BROCHURE INDEX:", "INDEKS KATALOG &amp; BROSUR:") + '</span>' +
        '<a href="#s5-lineup-grid">' + tx("01. 5-Formula Filter Catalog", "01. Katalog Filter 5 Formula") + '</a>' +
        '<a href="#s5-kibble-caliper">' + tx("02. Kibble Caliper &amp; Shear Lab", "02. Lab Geometri Kibble") + '</a>' +
        '<a href="#s5-feeding-calc">' + tx("03. RER Daily Gram Calculator", "03. Kalkulator Porsi Harian RER") + '</a>' +
        '<a href="#s5-sku-transition">' + tx("04. 3-Tier SKUs &amp; 7-Day Switch", "04. Arsitektur SKU &amp; Transisi 7 Hari") + '</a>' +
        '<a href="#s5-brochure-planogram">' + tx("05. Print Brochure &amp; Planogram", "05. Brosur Cetak &amp; Planogram Toko") + '</a>' +
      '</div></div>' +

      /* HERO: CATALOG / TECHNICAL BROCHURE SWITCHER & LINEUP SHOWROOM (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s4-subnav" role="navigation" aria-label="Catalog and Brochure Switcher">' +
            '<a href="' + route("shop.html") + '"' + (!isBrochure ? ' class="is-current"' : '') + '>' + tx("Interactive B2B Product Catalog", "Katalog Produk Interaktif B2B") + '</a>' +
            '<a href="' + route("brochure.html") + '"' + (isBrochure ? ' class="is-current"' : '') + '>' + tx("Executive Digital &amp; Print Brochure", "Brosur Teknis Digital &amp; Cetak A4") + '</a>' +
          '</div>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' +
                (isBrochure
                  ? tx("EXECUTIVE TECHNICAL BROCHURE • A4 PRINT-READY DOSSIER", "BROSUR TEKNIS EKSEKUTIF • SIAP CETAK PDF / A4")
                  : tx("ZERO PUBLIC PRICE B2B CATALOG • 5 CLINICAL FORMULAS", "KATALOG B2B TANPA HARGA PUBLIK • 5 FORMULA KLINIS")) +
              '</span>' +
              '<h1 class="dz-s1-h1">' +
                (isBrochure
                  ? tx("DAZZLE Indonesia Clinical Specification &amp; B2B Merchandising Compendium", "Kompendium Spesifikasi Klinis &amp; Merchandising B2B DAZZLE Indonesia")
                  : tx("Five Pork-Free Korean Clinical Formulas — Engineered by Jaw Size, Species &amp; Organ Target", "Lima Formula Klinis Korea Bebas Babi — Dirancang Sesuai Ukuran Rahang, Spesies &amp; Target Organ")) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Explore SAJO DONGAONE's 3 active import-quota dry core lines (1.50 Kg retail zipper pouches, 15.00 Kg one-way air-valve breeder sacks, and 70g × 150 palatability trial cartons) alongside 2nd-generation 18%-moisture hydrolyzed soft functional diets. Public wholesale and retail price tags are withheld to protect authorized partner margins across Indonesia.",
                  "Jelajahi 3 lini utama kibble kering berkuota impor resmi (pouch zipper ritel 1,50 Kg, sak katup udara 15,00 Kg, serta karton sampel uji coba 70g × 150 pcs) bersama 2 diet lembut peptida terhidrolisis kelembapan 18%. Harga tidak ditampilkan untuk publik guna melindungi margin pet shop, klinik hewan, dan distributor resmi di Indonesia."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="' + route("contact-us.html") + '">' + tx("Build Multi-SKU B2B Inquiry →", "Susun Permintaan Multi-SKU B2B →") + '</a>' +
                '<button type="button" class="dz-s5-print-btn" id="dz-s5-print-trigger">🖨 ' + tx("Print / Save A4 PDF Brochure", "Cetak / Simpan PDF Brosur A4") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage05/s5-01-catalog-lineup-editorial-hero.jpg" alt="DAZZLE Complete 5-Formula B2B Packaging and Kibble Showroom">' +
              '<div class="dz-s1-caption">' +
                '<strong>5 FORMULAS • 3 B2B DRY TIERS + 2 SOFT TIERS</strong>' +
                '<span>' + tx("18-Month Tropical Barrier Shelf Life", "Umur Simpan Kemasan Kedap Tropis 18 Bulan") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: INTERACTIVE 5-FORMULA FILTERABLE CATALOG GRID */
      '<section id="s5-lineup-grid" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("SECTION 01 • INTERACTIVE FORMULA SELECTOR", "BAGIAN 01 • PEMILIH FORMULA INTERAKTIF") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx("Filter Formulas by Companion Species &amp; Clinical Modality", "Filter Lini Produk Berdasarkan Spesies &amp; Fungsi Klinis") +
          '</h2>' +
          '<div class="dz-s2-filter-bar" role="tablist">' +
            '<button type="button" class="dz-s2-filter-btn' + (initFilter==="all"?" is-active":"") + '" data-s5-filter="all">' + tx("All 5 Formulas", "Semua 5 Formula") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn' + (initFilter==="dog-dry"?" is-active":"") + '" data-s5-filter="dog-dry">' + tx("Canine Dry (5mm &amp; 7mm)", "Kibble Kering Anjing (5mm &amp; 7mm)") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn' + (initFilter==="cat-dry"?" is-active":"") + '" data-s5-filter="cat-dry">' + tx("Feline Dry (32% CP FLUTD)", "Kibble Kucing (32% CP FLUTD)") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn' + (initFilter==="dog-soft"?" is-active":"") + '" data-s5-filter="dog-soft">' + tx("2nd-Gen Functional Soft (18% Moist)", "Soft Fungsional Gen-2 (18% Lembap)") + '</button>' +
          '</div>' +
          '<div class="dz-s5-cat-grid" id="dz-s5-cards-mount">' + buildCatalogCards(initFilter) + '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: 4-ARCHITECTURE KIBBLE BIOMECHANICS & CALIPER LAB (IMAGES 02, 03, 04, 05) */
      '<section id="s5-kibble-caliper" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("SECTION 02 • KIBBLE BIOMECHANICS &amp; MASTICATION PHYSICS", "BAGIAN 02 • BIOMEKANIKA KIBBLE &amp; FISIKA PENGUNYAHAN") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("Four Calibrated Particle Geometries — Why Diameter, Porosity &amp; Moisture Govern Digestion", "Empat Geometri Partikel Terukur — Mengapa Diameter, Porositas &amp; Kelembapan Menentukan Pencernaan") +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Modeled spherical geometry shows that stepping down from a 7mm kibble (~179.6 mm³) to a 5mm micro-kibble (~65.4 mm³) lowers single-piece volume by 2.74× while raising surface-area-to-volume ratio by +40.0% (1.20 mm⁻¹ vs. 0.86 mm⁻¹), accelerating gastric enzyme penetration in toy dogs.",
              "Perhitungan geometri menunjukkan bahwa perubahan ukuran dari kibble 7mm (~179,6 mm³) ke mikro 5mm (~65,4 mm³) memperkecil volume per butir hingga 2,74× sekaligus meningkatkan rasio luas permukaan terhadap volume sebesar +40,0% (1,20 mm⁻¹ vs 0,86 mm⁻¹) sehingga enzim lambung bekerja lebih cepat pada anjing ras kecil."
            ) +
          '</p>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage05/s5-02-5mm-micro-kibble-caliper-macro.jpg" alt="5mm Micro-Kibble Caliper Measurement" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GEOMETRY 01 • 5.0 MM TOY-BREED MICRO-SPHERE</span>' +
                  '<h3>' + tx("5mm Micro-Kibble: +40.0% Enzyme Contact Surface Ratio", "Kibble Mikro 5mm: +40,0% Rasio Area Kontak Enzim") + '</h3>' +
                  '<p>' + tx("Designed for Pomeranian, Maltese, Toy Poodle, Yorkshire, and Chihuahua jaws (<5–7 kg). Reduces unchewed gulping regurgitation while allowing pepsin and pancreatic lipases rapid access to vacuum-infused core nutrients.", "Dirancang untuk rahang Pomeranian, Maltese, Toy Poodle, dan Chihuahua (<5–7 kg). Meminimalkan muntah akibat menelan utuh sekaligus mempercepat penetrasi enzim pepsin dan lipase.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage05/s5-03-7mm-dental-shear-porosity-macro.jpg" alt="7mm Dental Shear Honeycomb Cross-Section" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GEOMETRY 02 • 7.0 MM HONEYCOMB DENTAL CRUNCH</span>' +
                  '<h3>' + tx("7mm Cellular Porosity: Mechanical Plaque Shear + Propolis", "Porositas Seluler 7mm: Pengikisan Plak Mekanis + Propolis") + '</h3>' +
                  '<p>' + tx("At 2.74× the volume of a 5mm sphere, the aerated 7mm matrix encourages molar biting rather than instant shattering—creating gentle tooth-surface abrasion paired with oral Propolis and balanced 1.10:1 Ca:P mineral support.", "Dengan volume butir 2,74× lebih besar dari 5mm, matriks berpori 7mm mendorong gigitan geraham yang membantu mengikis plak lunak di permukaan gigi bersama Propolis mulut dan rasio Ca:P 1,10:1.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage05/s5-04-feline-triangle-kibble-pickup.jpg" alt="Feline 3-Lobe Triangular Kibble and Cranberries" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GEOMETRY 03 • FELINE SUBLINGUAL 3-LOBE TRIANGLE</span>' +
                  '<h3>' + tx("Feline Triangle: Easy Tongue Pickup &amp; FLUTD Hydration Pairing", "Segitiga 3-Sisi Kucing: Mudah Diangkat Lidah &amp; Rutinitas Kemih") + '</h3>' +
                  '<p>' + tx("Cats grasp dry food using the dorsal or sublingual surface of the tongue—including flat-faced Persian and Exotic Shorthair breeds. Three-lobed edges assist clean pickup while T1R1/T1R3 umami lipids encourage post-meal water intake.", "Kucing mengambil kibble menggunakan permukaan lidah—termasuk ras berwajah datar seperti Persia. Sudut tiga sisi memudahkan pengambilan pakan sementara lipid umami mendorong kucing minum air guna menjaga pH urin 6,2–6,4.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage05/s5-05-soft-18pct-moisture-cube-macro.jpg" alt="18% Moisture Hand-Cut Soft Cubes and 4 Inner Pouches" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GEOMETRY 04 • 18% MOISTURE SLOW-BAKED SOFT CUBE</span>' +
                  '<h3>' + tx("Tender Hydrolyzed Cube + 200g × 4 Hermetic Inner Packs", "Kubus Lembut 18% Kelembapan + 4 Kemasan Dalam 200g") + '</h3>' +
                  '<p>' + tx("Ideal for seniors with fragile teeth, picky toy dogs, or companions needing Tear Stains / Bronchi botanical care. Dividing each 800g box into four sealed 200g inner pouches prevents moisture loss and tropical mold exposure after opening.", "Ideal bagi anjing senior bergigi sensitif atau perawatan khusus noda mata &amp; napas. Pembagian kotak 800g menjadi 4 pouch dalam @200g menjaga kelembapan tetap segar di iklim tropis setelah dibuka.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: INTERACTIVE WSAVA/NRC METABOLIC DAILY FEEDING CALCULATOR & 3-TIER B2B SKUS (IMAGES 06 & 07) */
      '<section id="s5-feeding-calc" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s5-calc-panel">' +
              '<span class="dz-s1-eyebrow">' + tx("SECTION 03 • WSAVA / NRC METABOLIC FEEDING CALCULATOR", "BAGIAN 03 • KALKULATOR PORSI HARIAN METABOLIK (RER)") + '</span>' +
              '<h2 style="font-size:26px;font-weight:800;color:var(--dz-forest);margin:0 0 10px;">' +
                tx("Modeled Daily Gram &amp; Pack-Duration Estimator", "Estimator Gram Harian &amp; Durasi Habis Kemasan") +
              '</h2>' +
              '<p style="font-size:13.8px;color:var(--dz-muted);margin:0 0 20px;line-height:1.7;">' +
                tx("Uses clinical Resting Energy Requirement (RER = 70 × BW_kg^0.75) multiplied by life-stage factor and Modified Atwater calorie density. Adjust portions ±15% based on individual Body Condition Score (BCS 4–5/9).", "Menggunakan rumus klinis Resting Energy Requirement (RER = 70 × BB_kg^0,75) dikalikan faktor aktivitas dan kepadatan kalori Modified Atwater. Sesuaikan ±15% menurut kondisi tubuh hewan.") +
              '</p>' +

              '<div class="dz-s5-calc-field">' +
                '<label for="dz-calc-formula">' + tx("1. Select DAZZLE Clinical Formula", "1. Pilih Formula Klinis DAZZLE") + '</label>' +
                '<select id="dz-calc-formula">' +
                  '<option value="0">' + tx("Dog Small Breed — Lamb & Rice (5mm • ~3,445 kcal/kg)", "Anjing Ras Kecil — Domba & Beras (5mm • ~3.445 kkal/kg)") + '</option>' +
                  '<option value="1">' + tx("Dog All-Stage — Lamb & Rice (7mm • ~3,360 kcal/kg)", "Anjing Semua Usia — Domba & Beras (7mm • ~3.360 kkal/kg)") + '</option>' +
                  '<option value="2">' + tx("Cat All-Stage — Chicken & Salmon FLUTD (~3,378 kcal/kg)", "Kucing Semua Usia — Ayam & Salmon FLUTD (~3.378 kkal/kg)") + '</option>' +
                  '<option value="3">' + tx("2nd-Gen Soft — Tear Stains / Bronchi (~2,950 kcal/kg)", "Soft Fungsional Gen-2 — Tear Stains / Bronchi (~2.950 kkal/kg)") + '</option>' +
                '</select>' +
              '</div>' +

              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-calc-bw">' + tx("2. Body Weight (Kg)", "2. Berat Badan (Kg)") + '</label>' +
                  '<input type="number" id="dz-calc-bw" min="0.8" max="60" step="0.5" value="4.0">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-calc-mult">' + tx("3. Physiological Profile", "3. Profil Aktivitas / Usia") + '</label>' +
                  '<select id="dz-calc-mult">' +
                    '<option value="1.2">' + tx("Indoor Cat / Less Active Senior (1.2× RER)", "Kucing Indoor / Senior Santai (1,2× RER)") + '</option>' +
                    '<option value="1.5" selected>' + tx("Neutered Indoor Adult Dog (1.5× RER)", "Anjing Dewasa Steril / Rumahan (1,5× RER)") + '</option>' +
                    '<option value="1.7">' + tx("Active Intact Adult Dog / Cat (1.7× RER)", "Anjing / Kucing Dewasa Aktif (1,7× RER)") + '</option>' +
                    '<option value="2.2">' + tx("Growing Puppy / Kitten (2.2× RER)", "Anakan Pertumbuhan / Puppy & Kitten (2,2× RER)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Modeled Daily Ration", "Estimasi Porsi Harian") + '</small><strong id="dz-out-grams">~86 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Daily Energy (DER)", "Kebutuhan Kalori (DER)") + '</small><strong id="dz-out-kcal">~297 kcal</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Retail Bag Duration", "Estimasi Habis Kemasan Ritel") + '</small><strong id="dz-out-days">~17.4 days (1.50 Kg)</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("70g Trial Sachet Coverage", "Cakupan 1 Sachet Sampel 70g") + '</small><strong id="dz-out-trial">~1.6 meals (0.8 d)</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage05/s5-06-metabolic-rer-feeding-scale.jpg" alt="Precision Digital Gram Scale Weighing Pet Kibble" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>PRECISION GRAM FEEDING DISCIPLINE</strong>' +
                '<span>' + tx("Prevents Overfeeding Obesity &amp; Protects Joint / Urinary Health", "Mencegah Obesitas &amp; Menjaga Kesehatan Sendi / Saluran Kemih") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div id="s5-sku-transition" class="dz-s1-split is-reverse">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage05/s5-07-three-tier-sku-architecture.jpg" alt="3-Tier Packaging Architecture: 70g Sachet, 1.50 Kg Zipper, 15.00 Kg Air-Valve Sack" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>3-TIER DRY COMMERCIAL ARCHITECTURE</strong>' +
                '<span>70g × 150 Carton (10.50 Kg) • 1.50 Kg Zipper • 15.00 Kg Air-Valve</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("SECTION 04A • B2B SKU LADDER &amp; PALLET CONVERSION", "BAGIAN 04A • TANGGA KONVERSI KEMASAN B2B") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx("From 70g Countertop Proof to 1.50 Kg Household Repeat &amp; 15.00 Kg Breeder Loyalty", "Dari Uji Coba Sachet 70g menuju Pembelian Ulang 1,50 Kg &amp; Loyalitas Bulk 15,00 Kg") +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "A single 70g trial sachet supplies roughly one full day (two meals) for a 3 kg toy dog (~69 g/day) or a 4 kg indoor cat (~70 g/day)—allowing pet shops and clinics to prove palatability immediately before converting customers into high-margin 1.50 Kg resealable zipper bags (10 bags/box, 360/pallet) or 15.00 Kg one-way air-valve sacks (60/pallet).",
                  "Satu sachet sampel 70g mencukupi sekitar 1 hari penuh (2 kali makan) untuk anjing kecil 3 kg (~69 g/hari) atau kucing rumahan 4 kg (~70 g/hari)—memudahkan pet shop dan klinik membuktikan kelezatan pakan sebelum mengonversi pelanggan ke kemasan ritel 1,50 Kg (360 sak/palet) maupun sak breeder 15,00 Kg (60 sak/palet)."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4B: 7-DAY MICROBIOME ADAPTATION & EXECUTIVE PRINT BROCHURE DESK (IMAGES 08 & 09) */
      '<section class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-pillar-grid" style="margin-top:0;">' +
            '<article class="dz-s1-pillar-card" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.16);">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:1/1;"><img src="./storage/stage05/s5-08-7day-microbiome-transition-bowls.jpg" alt="7-Day Microbiome Diet Transition Bowls" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag" style="color:#F3DCAA;">SECTION 04B • ENTERIC ENZYME &amp; MICROBIOTA ADAPTATION</span>' +
                  '<h3 style="color:#FFFFFF;">' + tx("7-Day Gradual Bowl Transition Protocol", "Protokol Transisi Mangkuk Bertahap 7 Hari") + '</h3>' +
                  '<p style="color:#D4DFD9;">' + tx("Pancreatic protease/lipase secretion ratios and colonic Bifidobacterium populations adapt over 5–7 days when switching from grain-heavy or low-lipid kibble to DAZZLE's 99.15% animal-oil &amp; synbiotic matrix.", "Rasio sekresi enzim pankreas dan populasi bakteri baik kolon membutuhkan waktu adaptasi 5–7 hari saat berpindah dari pakan lama menuju matriks minyak hewani 99,15% &amp; sinbiotik DAZZLE.") + '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list" style="background:rgba(9,30,22,0.75);border-color:rgba(255,255,255,0.14);">' +
                  '<li style="color:#E8F0EC;"><strong style="color:#F3DCAA;">Days 1–2:</strong> 25% DAZZLE + 75% Previous Diet</li>' +
                  '<li style="color:#E8F0EC;"><strong style="color:#F3DCAA;">Days 3–4:</strong> 50% DAZZLE + 50% Previous Diet</li>' +
                  '<li style="color:#E8F0EC;"><strong style="color:#F3DCAA;">Days 5–6:</strong> 75% DAZZLE + 25% Previous Diet</li>' +
                  '<li style="color:#E8F0EC;"><strong style="color:#F3DCAA;">Day 7+:</strong> 100% DAZZLE Clinical Nutrition</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article id="s5-brochure-planogram" class="dz-s1-pillar-card" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.16);">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:1/1;"><img src="./storage/stage05/s5-09-executive-print-brochure-desk.jpg" alt="Executive Print Technical Brochure Lookbook" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag" style="color:#F3DCAA;">SECTION 05A • EXECUTIVE B2B SALES TOOLKIT</span>' +
                  '<h3 style="color:#FFFFFF;">' + tx("Buyer Meeting Digital &amp; Print Specification Lookbook", "Brosur Spesifikasi Digital &amp; Cetak untuk Presentasi Mitra") + '</h3>' +
                  '<p style="color:#D4DFD9;">' + tx("Formatted cleanly for distributor field teams, veterinary hospital directors, and multi-store pet retail buyers. Click Print / Save PDF to export an uncluttered A4 specification summary without navigation chrome.", "Diformulasikan rapi bagi tim lapangan distributor, direktur klinik hewan, dan buyer jaringan pet shop. Gunakan tombol Cetak PDF A4 untuk menyimpan ringkasan teknis bersih tanpa menu navigasi.") + '</p>' +
                '</div>' +
                '<div class="dz-s1-btn-row" style="margin-top:16px;">' +
                  '<a class="dz-s1-btn-primary" href="' + route("brochure.html") + '">' + tx("Open Full Brochure View →", "Buka Tampilan Brosur →") + '</a>' +
                  '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Request Confidential Price Sheet →", "Minta Daftar Harga Resmi B2B →") + '</a>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5B: 5-BAY RETAIL & VET CLINIC MERCHANDISING PLANOGRAM PANORAMA (IMAGE 10) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("SECTION 05B • IN-STORE &amp; CLINIC MERCHANDISING ARCHITECTURE", "BAGIAN 05B • ARSITEKTUR DISPLAY TOKO &amp; KLINIK HEWAN") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("Recommended 5-Zone Shelf Planogram &amp; Countertop 70g Trial Dispenser Flow", "Rekomendasi Planogram Rak 5-Zona &amp; Dispenser Sampel 70g di Meja Kasir") +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Organizing shelf bays by clinical problem—Toy-Breed 5mm Digestion/Patella, All-Stage 7mm Dental, Feline FLUTD Urinary, Functional 18%-Moist Soft, plus a checkout 70g Trial Bar—simplifies staff recommendations and accelerates repeat 30-day sell-out.",
              "Menata rak berdasarkan solusi klinis—Ras Kecil 5mm, Semua Usia 7mm Dental, Kucing FLUTD Kemih, Soft Fungsional 18% Kelembapan, serta Bar Sampel 70g di meja kasir—memudahkan edukasi staf toko dan mempercepat perputaran stok 30 hari."
            ) +
          '</p>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:32px;">' +
            '<img src="./storage/stage05/s5-10-b2b-shelf-planogram-panorama.jpg" alt="5-Bay Veterinary Dispensary and Premium Pet Shop Shelf Planogram" loading="lazy">' +
            '<div class="dz-s2-zero-grid">' +
              '<div class="dz-s2-zero-item"><strong>BAY 01 • TOY 5MM</strong><span>' + tx("Small-breed patella &amp; high-SA/V digestion", "Ras kecil: sendi patella &amp; cerna cepat") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>BAY 02 • DOG 7MM</strong><span>' + tx("All-stage dental crunch &amp; 15 Kg breeder base", "Semua usia: plak gigi &amp; sak 15 Kg") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>BAY 03 • CAT FLUTD</strong><span>' + tx("32% CP urinary pH 6.2–6.4 &amp; hairball care", "Kucing 32% CP: pH kemih &amp; hairball") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>BAY 04 • SOFT GEN-2</strong><span>' + tx("Tear Stains &amp; Bronchi 800g (200g×4)", "Perawatan mata &amp; napas 18% lembap") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>COUNTER • 70G BAR</strong><span>' + tx("70g × 150 trial box driving first-bag conversion", "Karton sampel 70g pendorong pembelian pertama") + '</span></div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" href="' + route("product__dazzle-small-breed-dog-food.html") + '">' + tx("Inspect Formula 01: Dog Small Breed 5mm →", "Lihat Formula 01: Anjing Ras Kecil 5mm →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">' + tx("Inspect Formula 03: Cat FLUTD 32% CP →", "Lihat Formula 03: Kucing FLUTD 32% CP →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE ARCHIVE DIVIDER FOR ORIGINAL <main> CONTENT & IMAGES */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL CATALOG &amp; BROCHURE ARCHIVE (ALL EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP ASLI KATALOG &amp; BROSUR (SELURUH TEKS &amp; GAMBAR ASLI TETAP UTUH DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Filter button bindings */
    wrap.querySelectorAll("[data-s5-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll("[data-s5-filter]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var mount = document.getElementById("dz-s5-cards-mount");
        if (mount) mount.innerHTML = buildCatalogCards(btn.getAttribute("data-s5-filter"));
      });
    });

    /* Print brochure trigger */
    var printBtn = document.getElementById("dz-s5-print-trigger");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }

    /* Interactive RER / DER Feeding Calculator bindings */
    var fSel = document.getElementById("dz-calc-formula");
    var bwIn = document.getElementById("dz-calc-bw");
    var mSel = document.getElementById("dz-calc-mult");

    function updateCalculator() {
      var idx = parseInt(fSel.value, 10) || 0;
      var item = CATALOG_ITEMS[idx] || CATALOG_ITEMS[0];
      var bw = parseFloat(bwIn.value);
      if (isNaN(bw) || bw < 0.5) bw = 0.5;
      if (bw > 80) bw = 80;
      var mult = parseFloat(mSel.value) || 1.5;

      var rer = 70.0 * Math.pow(bw, 0.75);
      var der = rer * mult;
      var kcalPerGram = item.me / 1000.0;
      var grams = Math.round(der / kcalPerGram);
      var packGrams = item.packSizeKg * 1000.0;
      var packDays = (packGrams / Math.max(1, grams)).toFixed(1);
      var packLabel = item.packSizeKg === 0.8 ? "800g" : "1.50 Kg";
      var trialDays = (70.0 / Math.max(1, grams)).toFixed(1);
      var trialMeals = Math.max(1, Math.round((70.0 / Math.max(1, grams)) * 2));

      document.getElementById("dz-out-grams").textContent = "~" + grams + (isId ? " g / hari" : " g / day");
      document.getElementById("dz-out-kcal").textContent  = "~" + Math.round(der) + " kcal";
      document.getElementById("dz-out-days").textContent  = "~" + packDays + (isId ? " hari (" : " days (") + packLabel + ")";
      document.getElementById("dz-out-trial").textContent = "~" + trialMeals + (isId ? "x makan (" : " meals (") + trialDays + " d)";
    }

    if (fSel && bwIn && mSel) {
      fSel.addEventListener("change", function () {
        if (fSel.value === "2") mSel.value = "1.2";
        updateCalculator();
      });
      bwIn.addEventListener("input", updateCalculator);
      mSel.addEventListener("change", updateCalculator);
      updateCalculator();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage5Catalog);
  } else {
    renderStage5Catalog();
  }
})();