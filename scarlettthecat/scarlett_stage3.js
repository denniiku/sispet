/* ==========================================================================
   Scarlett the Cat (/scarlettthecat/) — Stage 3 Catalog & 6-SKU PDP Engine
   - Renders shop.html (Search, Health Filter, Multi-SKU B2B/ODM Inquiry Tray)
   - Renders all 6 product__<slug>.html pages (Concept Switcher, Feeding Calc,
     B2B/ODM Pack Configurator, Nutritional Bars, VadeMecum Counseling & ODM QC)
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  /* Supplemental Technical & Clinical Details per SKU */
  var SKU_DETAILS = {
    "hairball-care": {
      kcal: "3,620 kcal/kg",
      kibbleMm: "~8.5 mm Thin Disc",
      pdpPhoto: "./storage/pdp-cat-01.jpg",
      packSvg: "./storage/sku-pack-stc-01.svg",
      baseGramsPerKg: 14.5,
      benefitsEn: [
        ["INSOLUBLE & SOLUBLE FIBER", "Natural Hairball Transit", "Cellulose, beet pulp, and psyllium husk gently bind swallowed coat hair to support natural passage via stool."],
        ["PREBIOTIC MICROBIOME", "Low Indoor Stool Odor", "Fructooligosaccharides (FOS) nourish beneficial gut flora and improve litter-box stool firmness."],
        ["FRESH POULTRY & SALMON", "33% Human-Grade Protein", "Deboned chicken and raw salmon supply essential Taurine without rendered meat-meal by-products."],
        ["COUNSELING POINT", "Ideal For Grooming-Heavy Cats", "Recommended for long-haired breeds (Persian, Maine Coon, Ragdoll) and indoor cats during shedding seasons."]
      ],
      benefitsId: [
        ["SERAT GANDA ALAMI", "Kelancaran Kontrol Hairball", "Selulosa alami, serat bit, dan psyllium membantu mendorong bulu yang tertelan keluar secara lembut melalui feses."],
        ["MIKROBIOMA PREBIOTIK", "Minim Bau Kotak Pasir", "Prebiotik FOS menutrisi bakteri baik usus untuk menjaga feses tetap padat dan mengurangi bau kotoran di dalam ruangan."],
        ["AYAM & SALMON SEGAR", "33% Protein Human-Grade", "Daging ayam segar tanpa tulang dan salmon murni menyuplai Taurin esensial tanpa tepung hasil sampingan."],
        ["POIN KONSELING TOKO", "Rekomendasi Bulu Lebat", "Sangat cocok bagi kucing berbulu panjang (Persia, Maine Coon, Ragdoll) maupun kucing indoor saat musim rontok."]
      ]
    },
    "radiant-skin-coat": {
      kcal: "3,740 kcal/kg",
      kibbleMm: "~8.0 mm Crisp Disc",
      pdpPhoto: "./storage/pdp-cat-02.jpg",
      packSvg: "./storage/sku-pack-stc-02.svg",
      baseGramsPerKg: 14.0,
      benefitsEn: [
        ["FRESH SALMON & OMEGA-3/6", "Lustrous Coat & Barrier Care", "High marine EPA/DHA levels nourish dry skin barriers, calm dandruff flaking, and elevate natural coat shine."],
        ["WHOLE BLUEBERRIES", "Cellular Antioxidant Complex", "Polyphenol-rich whole blueberries, rosemary, and natural tocopherols protect skin cells from oxidative stress."],
        ["BIOTIN & CHELATED ZINC", "Keratin Follicle Support", "Bioavailable chelated zinc and B-vitamin biotin reinforce hair-shaft strength from root to tip."],
        ["FLAGSHIP CONCEPT RECIPE", "High Palatability Appeal", "Matches our signature Salmon & Blueberry concept design—delivering standout aroma for picky feline palates."]
      ],
      benefitsId: [
        ["SALMON SEGAR & OMEGA-3/6", "Kilau Bulu & Lapisan Kulit", "Kandungan EPA/DHA laut yang tinggi menutrisi kulit kering, mengurangi ketombe, dan meningkatkan kilau alami bulu."],
        ["BLUEBERRY UTUH", "Antioksidan Seluler Alami", "Kaya polifenol dari blueberry utuh, rosemary, dan tokoferol alami untuk melindungi sel kulit dari stres oksidatif."],
        ["BIOTIN & ZINC KHELAT", "Penguat Akar Bulu", "Mineral zinc khelat berdaya serap tinggi bersama biotin memperkuat struktur keratin bulu agar tidak mudah rontok."],
        ["RESEP UNGGULAN UTAMA", "Aroma & Kelezatan Tinggi", "Sesuai dengan desain konsep unggulan Salmon & Blueberry—memberikan daya tarik rasa tinggi bagi kucing pemilih."]
      ]
    },
    "no-stress-calming": {
      kcal: "3,650 kcal/kg",
      kibbleMm: "~8.0 mm Aromatic Disc",
      pdpPhoto: "./storage/pdp-cat-03.jpg",
      packSvg: "./storage/sku-pack-stc-03.svg",
      baseGramsPerKg: 14.2,
      benefitsEn: [
        ["L-THEANINE & TRYPTOPHAN", "Environmental Calm Support", "Green-tea L-Theanine, L-Tryptophan, and chamomile help soothe indoor tension in multi-cat or urban homes."],
        ["CRANBERRY & MINERAL BALANCE", "Urinary Tract pH Care", "Proanthocyanidin cranberries and controlled magnesium/Ca:P ratios support healthy feline lower urinary function."],
        ["HYDROLYZED SALMON", "Gentle on Sensitive Stomachs", "Finely hydrolyzed marine peptides reduce digestive stress during boarding, moving, or household changes."],
        ["COUNSELING POINT", "Vet & Multi-Cat Favorite", "High-value counseling SKU for veterinary clinics and multi-cat owners managing territorial or litter-box stress."]
      ],
      benefitsId: [
        ["L-THEANINE & TRYPTOPHAN", "Dukungan Ketenangan Indoor", "L-Theanine teh hijau, L-Tryptophan, dan chamomile membantu menenangkan ketegangan pada rumah multi-kucing."],
        ["CRANBERRY & KONTROL MINERAL", "Keseimbangan pH Saluran Kemih", "Ekstrak cranberry dan rasio mineral terukur mendukung kesehatan saluran kemih bagian bawah kucing."],
        ["SALMON TERHIDROLISIS", "Nyaman bagi Pencernaan Sensitif", "Peptida protein terhidrolisis meringankan kerja pencernaan saat kucing mengalami perubahan lingkungan."],
        ["POIN KONSELING KLINIK", "Solusi Rumah Multi-Kucing", "SKU bernilai tambah tinggi untuk Vet Corner klinik hewan dan pemilik banyak kucing di apartemen/perkotaan."]
      ]
    },
    "indoor-healthy-weight": {
      kcal: "3,420 kcal/kg",
      kibbleMm: "~8.5 mm Light-Crisp Disc",
      pdpPhoto: "./storage/pdp-cat-04.jpg",
      packSvg: "./storage/sku-pack-stc-04.svg",
      baseGramsPerKg: 13.0,
      benefitsEn: [
        ["TRIMMED 10% FAT & 34% CP", "Post-Sterilization Body Fit", "Maintains lean muscle mass with 34% protein while trimming fat to 10% for neutered indoor calorie budgets."],
        ["L-CARNITINE METABOLISM", "Healthy Fat Utilization", " supplemented L-Carnitine assists cellular fatty-acid transport to support healthy body-condition scores."],
        ["LOW-GI & INULIN SATIETY", "Steady Fullness Between Meals", "Sweet potato, lentils, and chicory root inulin provide slow-release energy so cats feel satisfied longer."],
        ["URINARY DILUTION AWARE", "Balanced Ash & Minerals", "Calibrated mineral levels tailored for less-active indoor neutered cats."]
      ],
      benefitsId: [
        ["LEMAK TERKONTROL 10%", "Ideal untuk Kucing Steril", "Menjaga massa otot tetap padat dengan 34% protein sekaligus memangkas lemak ke 10% sesuai kebutuhan kalori indoor."],
        ["METABOLISME L-KARNITIN", "Pembakaran Lemak Sehat", "Diperkaya L-Karnitin untuk membantu metabolisme lemak menjadi energi aktif sehari-hari."],
        ["KARBOHIDRAT LOW-GI", "Rasa Kenyang Lebih Lama", "Ubi manis, lentil, dan serat inulin chicory memberikan pelepasan energi bertahap agar kucing tidak mudah lapar."],
        [" MINERAL TERKALIBRASI", "Aman untuk Pemeliharaan Rutin", "Kadar abu dan mineral seimbang khusus kucing rumahan dengan aktivitas fisik rendah."]
      ]
    },
    "kitten-solid-growth": {
      kcal: "3,920 kcal/kg",
      kibbleMm: "~6.0 mm Micro Bite",
      pdpPhoto: "./storage/pdp-cat-05.jpg",
      packSvg: "./storage/sku-pack-stc-05.svg",
      baseGramsPerKg: 19.5,
      benefitsEn: [
        ["36% PROTEIN & 18% FAT", "Concentrated Growth Fuel", "Nutrient-dense fresh chicken and raw salmon support rapid tissue growth in kittens and milk production in queens."],
        ["MARINE DHA & TAURINE", "Brain & Retinal Development", "Essential omega-3 DHA/EPA and abundant Taurine nourish cognitive learning and sharp feline eyesight."],
        ["COLOSTRUM & L-LYSINE", "Early Immune Shield", "Bovine colostrum, yeast beta-glucans, and L-Lysine fortify developing respiratory and immune defenses."],
        ["~6.0MM MICRO KIBBLE", "Weaning-Friendly Texture", "Tiny kibble size softens easily with warm water or milk replacer during early weaning transitions."]
      ],
      benefitsId: [
        ["36% PROTEIN & 18% LEMAK", "Energi Pertumbuhan Padat", "Kepadatan gizi tinggi dari ayam segar & salmon mendukung tumbuh kembang pesat kitten serta induk menyusui."],
        ["DHA LAUT & TAURIN", "Perkembangan Otak & Mata", "Asam lemak DHA/EPA dan Taurin esensial menutrisi fungsi saraf kognitif serta ketajaman penglihatan anak kucing."],
        ["KOLOSTRUM & L-LISIN", "Perisai Imunitas Awal", "Kolostrum, beta-glukan ragi, dan L-Lisin memperkuat daya tahan tubuh dan pernapasan di masa transisi imun."],
        ["KIBBLE MIKRO ~6.0MM", "Mudah Dikunyah saat Sapih", "Ukuran butiran mungil yang nyaman bagi rahang anak kucing dan mudah dilunakkan dengan air hangat."]
      ]
    },
    "active-senior-longevity": {
      kcal: "3,610 kcal/kg",
      kibbleMm: "~7.5 mm Porous Crisp",
      pdpPhoto: "./storage/pdp-cat-06.jpg",
      packSvg: "./storage/sku-pack-stc-06.svg",
      baseGramsPerKg: 13.5,
      benefitsEn: [
        ["CONTROLLED PHOSPHORUS (0.65%)", "Kidney-Conscious Mineral Design", "Moderated phosphorus and ash levels help reduce daily metabolic workload on aging feline kidneys."],
        ["HYDROLYZED DIGESTIBILITY", "High Absorption for 7+ Cats", "Hydrolyzed poultry peptides and fresh salmon ensure senior cats absorb amino acids efficiently."],
        ["GLUCOSAMINE & CHONDROITIN", "Jumping & Joint Comfort", "Supports supple hip, knee, and spine mobility so mature cats continue climbing comfortably."],
        ["COQ10 & MARIGOLD LUTEIN", "Heart, Vision & Cellular Care", "Antioxidant Coenzyme Q10, lutein, and berries defend aging eyes, cardiac vitality, and immune tone."]
      ],
      benefitsId: [
        ["FOSFOR TERKONTROL (0.65%)", "Ramah Fungsi Ginjal Senior", "Kadar fosfor dan mineral yang dikendalikan secara presisi untuk meringankan beban metabolisme ginjal kucing usia 7+."],
        ["PROTEIN TERHIDROLISIS", "Daya Serap Nutrisi Tinggi", "Peptida ayam terhidrolisis dan salmon segar memastikan penyerapan asam amino optimal pada pencernaan senior."],
        ["GLUKOSAMIN & KONDROITIN", "Kenyamanan Sendi & Lompatan", "Menjaga kelenturan sendi pinggul dan lutut agar kucing dewasa matang tetap nyaman bergerak aktif."],
        ["COQ10 & LUTEIN MARIGOLD", "Vitalitas Jantung & Mata", "Koenzim Q10, lutein, dan antioksidan buah beri merawat kesehatan jantung, kejernihan mata, serta vitalitas sel."]
      ]
    }
  };

  /* Catalog State */
  var catFocus   = "all";
  var searchQ    = "";
  var pickedCodes = ["STC-01", "STC-02"];
  var trayMode   = "B2B Wholesale Distribution";
  var trayPack   = "All Pack Tiers (50g / 1kg / 2kg / 3.4kg / 8.5kg)";

  /* PDP State */
  var galIdx     = 0;
  var pdpMode    = "b2b";
  var pdpPackIdx = 1; /* Default: 1.0 kg Concept Pouch */
  var catWeight  = 4; /* Default: 4 kg adult cat */

  function isRealDualPhotoB() {
    return (B.conceptB || "").indexOf("concept_pouch_b.jpg") !== -1;
  }

  function buildOdmTopBanner(skuLabel) {
    var tx = P.tx;
    var ref = skuLabel || "Scarlett the Cat (6-SKU Korean Human-Grade Line)";
    var odmMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we want to inquire about Custom ODM / Private-Label production referencing: " + ref;
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ SCARLETT THE CAT • KOREAN HUMAN-GRADE FELINE NUTRITION</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 ODM AVAILABLE</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Custom Private-Label / ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Want your own brand manufactured on this Korean human-grade formula? sisPet Inc. delivers turnkey ODM.", "Ingin merek Anda sendiri diproduksi dengan formula human-grade Korea ini? sisPet Inc. siap memproduksi penuh.") +
          '</div>' +
          '<a class="odm-btn" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">' + tx("Inquire ODM →", "Konsultasi ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     1. MASTER B2B & ODM CATALOG RENDERER (shop.html)
     ======================================================================== */
  function renderCatalogPage(root) {
    var tx = P.tx;

    var filters = [
      { id: "all",      en: "All 6 SKUs",            idTxt: "Semua 6 SKU" },
      { id: "hairball", en: "Hairball Care",         idTxt: "Kontrol Hairball" },
      { id: "coat",     en: "Skin & Coat (Salmon)",  idTxt: "Kulit & Bulu (Salmon)" },
      { id: "calming",  en: "No-Stress & Urinary",   idTxt: "Anti-Stres & Kemih" },
      { id: "weight",   en: "Sterilized / Weight",   idTxt: "Steril / Berat Ideal" },
      { id: "growth",   en: "Kitten & Queen",        idTxt: "Kitten & Induk" },
      { id: "senior",   en: "Senior 7+ Care",        idTxt: "Senior 7+" }
    ];

    var filterHtml = filters.map(function (f) {
      return '<button type="button" class="sc-fbtn' + (catFocus === f.id ? ' is-active' : '') + '" data-cat-f="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var qLower = searchQ.trim().toLowerCase();
    var visibleSkus = B.skus.filter(function (s) {
      var matchF = (catFocus === "all") || (s.focus === catFocus);
      var hay = (s.code + " " + s.nameEn + " " + s.nameId + " " + s.rawEn + " " + s.rawId + " " + s.descEn + " " + s.descId).toLowerCase();
      var matchQ = !qLower || hay.indexOf(qLower) !== -1;
      return matchF && matchQ;
    });

    var cardsHtml = visibleSkus.map(function (s) {
      var det = SKU_DETAILS[s.slug] || {};
      var title = tx(s.nameEn, s.nameId);
      var checked = pickedCodes.indexOf(s.code) !== -1 ? " checked" : "";
      var pdpUrl = "./product__" + s.slug + ".html";

      return (
        '<article class="sc-sku-card">' +
          '<div>' +
            '<a href="' + pdpUrl + '" class="sc-sku-visual" style="display:block;text-decoration:none;">' +
              '<img class="bg-cat" src="' + s.photo + '" alt="' + title + '" loading="lazy">' +
              '<span class="sc-sku-code-pill">' + s.code + ' • ' + tx(s.badgeEn, s.badgeId) + '</span>' +
              '<span class="sc-sku-stage-lbl">' + tx(s.stageEn, s.stageId) + ' • ' + (det.kibbleMm || "~8mm") + '</span>' +
              '<img class="sc-sku-pouch-float" src="' + (det.packSvg || "./storage/sku-pack-stc-01.svg") + '" alt="' + s.code + ' Pouch" loading="lazy">' +
            '</a>' +
            '<div class="sc-sku-body">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
                  '<label class="sc3-sku-check-lbl"><input type="checkbox" class="sc3-pick-cb" value="' + s.code + '"' + checked + '><span>' + tx("Add to Quote", "Pilih SKU") + '</span></label>' +
                  '<span style="font-family:var(--ob-font-mono);font-size:11px;color:var(--ob-muted);font-weight:700;">' + (det.kcal || "3,650 kcal/kg") + '</span>' +
                '</div>' +
                '<h3 style="margin:0 0 6px;font-size:18.5px;font-weight:800;"><a href="' + pdpUrl + '" style="color:var(--ob-navy);text-decoration:none;">' + title + '</a></h3>' +
                '<p style="margin:0;font-size:13.3px;color:var(--ob-muted);line-height:1.58;">' + tx(s.descEn, s.descId) + '</p>' +
                '<div class="sc-ga-strip">' +
                  '<div class="sc-ga-cell"><small>' + tx("Protein", "Protein") + '</small><strong>' + s.protein + '</strong></div>' +
                  '<div class="sc-ga-cell"><small>' + tx("Fat", "Lemak") + '</small><strong>' + s.fat + '</strong></div>' +
                  '<div class="sc-ga-cell"><small>Ca : P</small><strong>' + s.caP + '</strong></div>' +
                '</div>' +
                '<div class="sc-pack-chips">' +
                  '<span class="sc-pack-chip">50g Trial</span>' +
                  '<span class="sc-pack-chip is-concept">1.0kg Concept</span>' +
                  '<span class="sc-pack-chip">2.0kg</span>' +
                  '<span class="sc-pack-chip">3.4kg</span>' +
                  '<span class="sc-pack-chip">8.5kg Bulk</span>' +
                '</div>' +
              '</div>' +
              '<div style="padding-top:11px;border-top:1px dashed var(--ob-border);display:flex;justify-content:space-between;align-items:center;font-size:12.8px;font-weight:800;">' +
                '<a href="' + pdpUrl + '" style="color:var(--ob-brand);text-decoration:none;">' + tx("View Full Spec Sheet →", "Lihat Spesifikasi Lengkap →") + '</a>' +
                '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:#065F46;background:#ECFDF5;padding:3px 7px;border-radius:5px;">B2B / ODM</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    if (!cardsHtml) {
      cardsHtml = '<div class="ob-card" style="grid-column:1/-1;text-align:center;padding:36px;"><strong>' + tx("No matching feline formula found. Try clearing your search filter.", "Formula tidak ditemukan. Silakan reset kata kunci pencarian.") + '</strong></div>';
    }

    var selectedNames = B.skus.filter(function (s) { return pickedCodes.indexOf(s.code) !== -1; }).map(function (s) { return s.code + " " + s.nameEn; });
    var trayBrief =
      "[sisPet Inc. | PT. SISTAR Indonesia — Scarlett the Cat Catalog Inquiry]\n" +
      "• Inquiry Mode: " + trayMode + "\n" +
      "• Selected SKUs (" + selectedNames.length + "): " + (selectedNames.length ? selectedNames.join(", ") : "All 6 Scarlett Feline SKUs") + "\n" +
      "• Preferred Pack Format: " + trayPack;

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopBanner("Scarlett the Cat 6-SKU Master Catalog") +
        '<div class="pdp-breadcrumb"><a href="./index.html">' + tx("Home", "Beranda") + '</a><span>/</span><span>' + tx("Master Product Catalog (6 Functional Feline SKUs)", "Katalog Produk Lengkap (6 SKU Kucing)") + '</span></div>' +
        '<h1 style="max-width:880px;">' + tx("Scarlett the Cat — <em>Complete 6-SKU B2B &amp; Custom ODM Catalog</em>", "Scarlett the Cat — <em>Katalog Lengkap 6 SKU B2B &amp; Produksi ODM</em>") + '</h1>' +
        '<p style="max-width:820px;margin-bottom:0;">' + tx("Inspect each Korean human-grade dry feline recipe below. Select multiple SKUs in the quote tray to request wholesale distribution terms or commission your own private-label ODM brand via sisPet Inc.", "Tinjau keenam resep kering kucing human-grade Korea di bawah ini. Centang beberapa SKU sekaligus untuk meminta Offer Sheet distribusi B2B atau konsultasi produksi merek sendiri (ODM) bersama sisPet Inc.") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        /* MULTI-SKU B2B & ODM QUOTE BUILDER TRAY */
        '<div class="sc3-quote-tray">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
            '<div>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ MULTI-SKU B2B &amp; ODM OFFER SHEET CONFIGURATOR</span>' +
              '<h3 style="margin:3px 0 0;font-size:19px;color:#FFFFFF;">' + tx("Selected Formulas: ", "SKU Terpilih: ") + '<span style="color:var(--ob-gold);">' + (selectedNames.length ? pickedCodes.join(", ") : tx("All 6 SKUs", "Semua 6 SKU")) + '</span></h3>' +
            '</div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:11px;color:#86EFAC;">✓ ' + tx("Protected B2B Margin (No Public SRP)", "Proteksi Margin B2B (Tanpa Harga Publik)") + '</span>' +
          '</div>' +
          '<div class="sc3-tray-grid">' +
            '<div>' +
              '<label style="display:block;font-size:11.5px;color:#CBD5E1;margin-bottom:5px;font-weight:700;">' + tx("1. Partnership / Production Mode", "1. Mode Kemitraan / Produksi") + '</label>' +
              '<select id="sc3-tray-mode" class="sc3-tray-select">' +
                '<option value="B2B Wholesale Distribution"' + (trayMode.indexOf("B2B")===0?" selected":"") + '>' + tx("B2B Wholesale Distribution (Scarlett Brand)", "Distribusi Grosir B2B (Brand Scarlett)") + '</option>' +
                '<option value="Custom Private-Label ODM by sisPet Inc."' + (trayMode.indexOf("Custom")===0?" selected":"") + '>' + tx("Custom Private-Label / ODM Production by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</option>' +
                '<option value="Both B2B Supply + Custom ODM Consultation"' + (trayMode.indexOf("Both")===0?" selected":"") + '>' + tx("Both B2B Distribution &amp; Custom ODM Review", "Kombinasi Distribusi B2B &amp; Konsultasi ODM") + '</option>' +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:11.5px;color:#CBD5E1;margin-bottom:5px;font-weight:700;">' + tx("2. Target Packaging Format", "2. Pilihan Format Kemasan") + '</label>' +
              '<select id="sc3-tray-pack" class="sc3-tray-select">' +
                '<option value="All Pack Tiers (50g / 1kg / 2kg / 3.4kg / 8.5kg)">' + tx("Full Range (50g Trial to 8.5kg Bulk)", "Semua Ukuran (Sampel 50g – Bulk 8.5kg)") + '</option>' +
                '<option value="1.0 kg Concept & 2.0 kg Retail Pouches">1.0 kg Concept &amp; 2.0 kg Retail Pouches</option>' +
                '<option value="3.4 kg Multi-Cat & 8.5 kg Cattery Bulk">3.4 kg Multi-Cat &amp; 8.5 kg Cattery Bulk</option>' +
                '<option value="50 g Trial Sachets + Retail Launch Kit">50 g Trial Sachets + Retail Starter Kit</option>' +
              '</select>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a class="ob-btn ob-btn-wa" style="flex:1;" href="' + P.waMain(trayBrief) + '" target="_blank" rel="noopener">💬 ' + tx("WhatsApp Offer Desk", "Kirim ke WA Utama") + '</a>' +
              '<a class="ob-btn ob-btn-gold" href="mailto:' + P.email + '?subject=' + encodeURIComponent("[Scarlett the Cat — Multi-SKU B2B/ODM Request]") + '&body=' + encodeURIComponent(trayBrief) + '">✉ Email</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* SEARCH & HEALTH FILTER TOOLBAR */
        '<div class="sc3-toolbar">' +
          '<div class="sc3-search-row">' +
            '<input type="text" id="sc3-search" class="sc3-search-input" value="' + searchQ.replace(/"/g, "&quot;") + '" placeholder="' + tx("Search by formula name, code (STC-01~06), salmon, hairball, L-theanine, senior...", "Cari nama formula, kode (STC-01~06), salmon, hairball, kitten, senior...") + '">' +
            '<span style="font-family:var(--ob-font-mono);font-size:12px;font-weight:800;color:var(--ob-navy);">' + tx("Showing ", "Menampilkan ") + visibleSkus.length + ' / ' + B.skus.length + ' SKUs</span>' +
          '</div>' +
          '<div class="sc-filter-bar" style="margin-bottom:0;">' + filterHtml + '</div>' +
        '</div>' +

        /* 6-SKU PRODUCT GRID */
        '<div class="ob-grid-3">' + cardsHtml + '</div>' +

        /* KIBBLE GEOMETRY & ODM SCOPE VISUALS */
        '<div class="sc-split-2" style="margin-top:46px;">' +
          '<div><img src="./storage/kibble-feline-geometry.svg" alt="Feline Kibble Geometry" style="width:100%;height:auto;border-radius:18px;box-shadow:0 12px 28px -10px rgba(11,31,58,0.1);"></div>' +
          '<div><img src="./storage/odm-pouch-customization.svg" alt="Turnkey ODM Customization" style="width:100%;height:auto;border-radius:18px;box-shadow:0 12px 28px -10px rgba(11,31,58,0.16);"></div>' +
        '</div>' +
      '</div></section>';

    var sInput = document.getElementById("sc3-search");
    if (sInput) {
      sInput.addEventListener("input", function () {
        searchQ = sInput.value;
        var pos = sInput.selectionStart;
        renderCatalogPage(root);
        var again = document.getElementById("sc3-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    root.querySelectorAll("[data-cat-f]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        catFocus = btn.getAttribute("data-cat-f");
        renderCatalogPage(root);
      });
    });
    root.querySelectorAll(".sc3-pick-cb").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var val = cb.value;
        if (cb.checked && pickedCodes.indexOf(val) === -1) pickedCodes.push(val);
        if (!cb.checked) pickedCodes = pickedCodes.filter(function (x) { return x !== val; });
        renderCatalogPage(root);
      });
    });
    var mSel = document.getElementById("sc3-tray-mode");
    if (mSel) mSel.addEventListener("change", function () { trayMode = mSel.value; renderCatalogPage(root); });
    var pSel = document.getElementById("sc3-tray-pack");
    if (pSel) pSel.addEventListener("change", function () { trayPack = pSel.value; renderCatalogPage(root); });
  }

  /* ========================================================================
     2. INDIVIDUAL PRODUCT DETAIL PAGE RENDERER (product__<slug>.html)
     ======================================================================== */
  function renderPdpPage(root) {
    var tx = P.tx;
    var slug = document.body.getAttribute("data-sku-slug") || "";
    var sku = B.skus.filter(function (s) { return s.slug === slug; })[0] || B.skus[0];
    var det = SKU_DETAILS[sku.slug] || SKU_DETAILS["hairball-care"];
    var title = tx(sku.nameEn, sku.nameId);

    var gallerySlides = [
      { tag: sku.code + " • COLOR-CODED CONCEPT POUCH", src: det.packSvg, cls: "" },
      { tag: "CONCEPT DESIGN A • ROYAL SCARLET POUCH",  src: B.conceptA,  cls: "is-cover-photo" },
      { tag: "CONCEPT DESIGN B • IVORY N.B.S. EDITION", src: B.conceptB,  cls: isRealDualPhotoB() ? "is-front-crop" : "is-cover-photo" },
      { tag: "FELINE CARE & PALATABILITY PROFILE",      src: sku.photo,   cls: "is-cover-photo" },
      { tag: "COMPANION LIFESTYLE & CLINICAL FOCUS",    src: det.pdpPhoto,cls: "is-cover-photo" }
    ];
    var activeSlide = gallerySlides[galIdx] || gallerySlides[0];

    var thumbsHtml = gallerySlides.map(function (gl, idx) {
      return (
        '<button type="button" class="pdp-thumb-btn' + (idx === galIdx ? ' is-active' : '') + '" data-gal-idx="' + idx + '" title="' + gl.tag + '">' +
          '<img src="' + gl.src + '" alt="Thumb ' + (idx + 1) + '">' +
        '</button>'
      );
    }).join("");

    var packBtnsHtml = B.b2bPacks.map(function (pk, idx) {
      var shortTag = idx === 0 ? "Trial" : (idx === 1 ? "Concept" : (idx === 4 ? "Cattery" : "Retail"));
      return (
        '<button type="button" class="pdp-pack-btn' + (idx === pdpPackIdx ? ' is-active' : '') + '" data-pack-idx="' + idx + '">' +
          '<strong>' + pk.size + '</strong>' +
          '<span>' + shortTag + '</span>' +
        '</button>'
      );
    }).join("");

    var chosenPack = B.b2bPacks[pdpPackIdx] || B.b2bPacks[1];
    var modeText = pdpMode === "odm"
      ? "Custom Private-Label / ODM Production by sisPet Inc."
      : "B2B Wholesale Distribution (Scarlett the Cat)";

    var inquiryMsg =
      "[sisPet Inc. | PT. SISTAR Indonesia — Scarlett SKU Inquiry]\n" +
      "• Formula: " + sku.code + " — " + sku.nameEn + "\n" +
      "• Mode: " + modeText + "\n" +
      "• Target Pack Size: " + chosenPack.size + " (" + chosenPack.en + ")\n" +
      "• Baseline Spec: CP " + sku.protein + " / Fat " + sku.fat + " / Ca:P " + sku.caP;

    var benefitsData = (P.getLang() === "id") ? det.benefitsId : det.benefitsEn;
    var benefitCards = benefitsData.map(function (bf) {
      return (
        '<div class="ob-card" style="border-top:3.5px solid var(--ob-brand);">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">' + bf[0] + '</span>' +
            '<h4 style="margin:5px 0 7px;font-size:16.5px;color:var(--ob-navy);">' + bf[1] + '</h4>' +
            '<p style="margin:0;font-size:13.2px;color:var(--ob-muted);line-height:1.58;">' + bf[2] + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    /* Parse numbers for visual nutrient bars */
    var cpNum  = parseFloat(sku.protein) || 33;
    var fatNum = parseFloat(sku.fat) || 14;
    var fibNum = parseFloat(sku.fiber) || 4.5;
    var ashNum = parseFloat(sku.ash) || 8.0;

    /* Daily Feeding Calculator */
    var weights = [2, 3, 4, 5, 6, 7];
    var wBtns = weights.map(function (w) {
      return '<button type="button" class="pdp-wbtn' + (catWeight === w ? ' is-active' : '') + '" data-cat-w="' + w + '">' + w + (w === 7 ? "+ kg" : " kg") + '</button>';
    }).join("");
    var estLow  = Math.round(catWeight * det.baseGramsPerKg * 0.88);
    var estHigh = Math.round(catWeight * det.baseGramsPerKg * 1.12);

    var otherSkus = B.skus.filter(function (s) { return s.slug !== sku.slug; }).map(function (s) {
      var d2 = SKU_DETAILS[s.slug] || {};
      return (
        '<a href="./product__' + s.slug + '.html" class="ob-card" style="text-decoration:none;transition:transform 0.18s ease;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<img src="' + (d2.packSvg || "./storage/sku-pack-stc-01.svg") + '" alt="' + s.code + '" style="width:58px;height:auto;flex-shrink:0;">' +
            '<div>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">' + s.code + ' • CP ' + s.protein + '</span>' +
              '<strong style="display:block;font-size:14.5px;color:var(--ob-navy);margin:2px 0;">' + tx(s.nameEn, s.nameId) + '</strong>' +
              '<span style="font-size:12px;color:var(--ob-muted);">' + tx(s.stageEn, s.stageId) + ' →</span>' +
            '</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    root.innerHTML =
      /* TOP HERO BAR WITH ODM CALLOUT & BREADCRUMB */
      '<section class="ob-hero" style="padding:36px 0 40px;"><div class="ob-container">' +
        buildOdmTopBanner(sku.code + " " + sku.nameEn) +
        '<div class="pdp-breadcrumb">' +
          '<a href="./index.html">' + tx("Home", "Beranda") + '</a><span>/</span>' +
          '<a href="./shop.html">' + tx("Products (6)", "Produk (6)") + '</a><span>/</span>' +
          '<span>' + sku.code + ' — ' + title + '</span>' +
        '</div>' +
      '</div></section>' +

      /* MAIN PDP 2-COLUMN STAGE */
      '<section class="ob-section" style="padding-top:40px;"><div class="ob-container">' +
        '<div class="pdp-main-grid">' +

          /* LEFT: INTERACTIVE 5-VIEW GALLERY */
          '<div class="pdp-gallery-card">' +
            '<div class="pdp-stage-box">' +
              '<span class="pdp-stage-tag">' + activeSlide.tag + '</span>' +
              '<img class="' + activeSlide.cls + '" src="' + activeSlide.src + '" alt="' + title + '">' +
            '</div>' +
            '<div class="pdp-thumbs-row">' + thumbsHtml + '</div>' +
            '<p style="margin:12px 0 0;font-size:11.8px;color:var(--ob-muted);text-align:center;">' +
              tx("* Package visuals shown are Concept Designs currently under refinement; customizable for sisPet Inc. ODM partners.", "* Visual kemasan di atas merupakan Desain Konsep yang dapat dikustomisasi penuh bagi mitra ODM sisPet Inc.") +
            '</p>' +
          '</div>' +

          /* RIGHT: B2B & ODM CONFIGURATOR */
          '<div class="pdp-info-card">' +
            '<div class="pdp-code-row">' +
              '<span class="sc-eyebrow" style="margin-bottom:0;">' + sku.code + ' • ' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
              '<span class="pdp-zero-srp">✓ ' + tx("B2B Margin Protected • Zero Public SRP", "Proteksi Margin B2B • Tanpa Harga Publik") + '</span>' +
            '</div>' +
            '<h1 class="pdp-title">' + title + '</h1>' +
            '<div class="pdp-stage-sub">' + tx("Target Stage: ", "Target Usia: ") + tx(sku.stageEn, sku.stageId) + ' &nbsp;•&nbsp; ' + det.kibbleMm + ' &nbsp;•&nbsp; ' + det.kcal + '</div>' +
            '<p style="font-size:14.5px;color:var(--ob-ink);line-height:1.68;margin:0 0 14px;">' + tx(sku.descEn, sku.descId) + '</p>' +

            '<div style="padding:12px 14px;border-radius:12px;background:#F8FAFC;border:1px solid var(--ob-border);font-size:13px;line-height:1.6;">' +
              '<strong style="color:var(--ob-brand);display:block;margin-bottom:3px;">🥩 ' + tx("Human-Grade Raw &amp; Functional Inputs:", "Komposisi Bahan Segar Human-Grade &amp; Aktif:") + '</strong>' +
              tx(sku.rawEn, sku.rawId) +
            '</div>' +

            /* 1. ENGAGEMENT MODE SWITCH (B2B vs ODM) */
            '<div class="pdp-mode-switch">' +
              '<button type="button" class="pdp-mode-btn' + (pdpMode==="b2b"?" is-active":"") + '" data-pdp-mode="b2b">' +
                '<small>TRACK A • WHOLESALE</small>' +
                '<strong>' + tx("B2B Distribution Supply", "Distribusi Grosir B2B") + '</strong>' +
              '</button>' +
              '<button type="button" class="pdp-mode-btn' + (pdpMode==="odm"?" is-active":"") + '" data-pdp-mode="odm">' +
                '<small>TRACK B • PRIVATE LABEL</small>' +
                '<strong>🏭 ' + tx("Custom ODM by sisPet Inc.", "Produksi ODM sisPet Inc.") + '</strong>' +
              '</button>' +
            '</div>' +

            /* 2. B2B & ODM PACK FORMAT SELECTOR */
            '<label style="display:block;font-size:12px;font-weight:800;color:var(--ob-navy);margin-bottom:7px;">' +
              tx("Select Target Pack Format (B2B &amp; ODM Available Options):", "Pilih Format Ukuran Kemasan (Opsi Tersedia B2B &amp; ODM):") +
            '</label>' +
            '<div class="pdp-pack-selector">' + packBtnsHtml + '</div>' +

            '<div style="padding:11px 14px;border-radius:10px;background:var(--ob-brand-soft);border:1px solid rgba(122,22,34,0.2);font-size:12.5px;color:var(--ob-navy);margin-bottom:18px;">' +
              '<strong>' + chosenPack.size + ' — ' + tx(chosenPack.en, chosenPack.id) + ':</strong> ' +
              (pdpMode === "odm"
                ? tx("sisPet Inc. produces this formula under your own brand artwork, pouch film, and local regulatory registration.", "sisPet Inc. memproduksi formula ini menggunakan desain merek Anda sendiri lengkap dengan dokumen ekspor & registrasi.")
                : tx("Available for regional distributors, pet shops, vet clinics, and catteries under SISTAR Fair Win-Win B2B terms.", "Tersedia untuk distributor wilayah, pet shop, klinik hewan, dan cattery dengan program margin SISTAR Fair.")) +
            '</div>' +

            /* 3. INSTANT DISPATCH CTA BUTTONS */
            '<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;margin-bottom:10px;">' +
              '<a class="ob-btn ob-btn-wa" href="' + P.waMain(inquiryMsg) + '" target="_blank" rel="noopener">💬 ' +
                (pdpMode === "odm" ? tx("Request ODM Quote (WA Main)", "Konsultasi ODM (WA Utama)") : tx("Request B2B Offer Sheet (WA)", "Minta Offer Sheet B2B (WA)")) +
              '</a>' +
              '<a class="ob-btn ob-btn-orange" href="mailto:' + P.email + '?subject=' + encodeURIComponent("[" + sku.code + " " + modeText + "]") + '&body=' + encodeURIComponent(inquiryMsg) + '">✉ ' + tx("Email Inquiry", "Kirim Email") + '</a>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--ob-muted);padding-top:6px;">' +
              '<span>Main WA: <strong>081 394 411 002</strong></span>' +
              '<a href="' + P.waSub(inquiryMsg) + '" target="_blank" rel="noopener" style="color:var(--ob-wa);font-weight:700;text-decoration:none;">💬 Line 2: 0857-2218-1825 →</a>' +
            '</div>' +
          '</div>' +

        '</div>' +
      '</section>' +

      /* 4 FUNCTIONAL CLINICAL & COUNSELING HIGHLIGHTS */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="sc-sec-head">' +
          '<span class="sc-eyebrow">' + tx("CLINICAL & RETAIL COUNSELING HIGHLIGHTS", "KEUNGGULAN KLINIS & POIN KONSELING RITEL") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Four Targeted Mechanisms Inside <em>" + sku.nameEn + "</em>", "Empat Mekanisme Nutrisi Utama dalam <em>" + sku.nameId + "</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-4">' + benefitCards + '</div>' +
      '</div></section>' +

      /* NUTRITIONAL ANALYSIS BARS + INTERACTIVE DAILY FEEDING CALCULATOR */
      '<section class="ob-section"><div class="ob-container"><div class="sc-split-2">' +
        '<div>' +
          '<span class="sc-eyebrow">' + tx("BASELINE NUTRITIONAL SPECIFICATION", "SPESIFIKASI ANALISIS NUTRISI DASAR") + '</span>' +
          '<h2 class="sc-sec-title">' + tx("Calibrated Under <em>SISTAR N.B.S.</em> Standards", "Terkalibrasi Berdasarkan Standar <em>SISTAR N.B.S.</em>") + '</h2>' +
          '<p style="font-size:13.6px;color:var(--ob-muted);margin:0 0 18px;">' +
            tx("Target analytical values below represent baseline Korean human-grade production specs formulated to align with AAFCO/FEDIAF feline profiles (final registered tolerances may vary slightly by market or ODM specification).", "Target analisis di bawah merupakan spesifikasi dasar produksi human-grade Korea yang mengacu pada pedoman AAFCO/FEDIAF (toleransi registrasi akhir dapat menyesuaikan pasar tujuan atau kontrak ODM).") +
          '</p>' +
          '<div class="pdp-ga-bars">' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Protein (Fresh Meat &amp; Fish Core)", "Protein Kasar (Basis Daging &amp; Ikan Segar)") + '</span><span>' + sku.protein + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(cpNum * 2.3, 96) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Fat (Omega-3 &amp; 6 Energy)", "Lemak Kasar (Omega-3 &amp; 6)") + '</span><span>' + sku.fat + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(fatNum * 4.2, 92) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Fiber (Hairball &amp; Prebiotic Flow)", "Serat Kasar (Kontrol Hairball &amp; Usus)") + '</span><span>' + sku.fiber + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(fibNum * 11, 85) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Ash &amp; Calcium : Phosphorus Ratio", "Kadar Abu &amp; Rasio Kalsium : Fosfor") + '</span><span>Ash ' + sku.ash + ' &nbsp;|&nbsp; Ca:P ' + sku.caP + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(ashNum * 8, 78) + '%;"></div></div></div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="pdp-feed-calc">' +
            '<span class="sc-eyebrow">' + tx("DAILY FEEDING ESTIMATOR", "KALKULATOR TAKARAN HARIAN") + '</span>' +
            '<h3 style="margin:4px 0 6px;font-size:21px;color:var(--ob-navy);">' + tx("Recommended Daily Portion by Cat Weight", "Estimasi Porsi Harian Berdasarkan Berat Kucing") + '</h3>' +
            '<p style="margin:0;font-size:13px;color:var(--ob-muted);">' + tx("Select cat body weight below (adjust portions slightly according to age, neuter status, and indoor activity):", "Pilih berat badan kucing di bawah (sesuaikan porsi dengan tingkat aktivitas, usia, dan kondisi tubuh):") + '</p>' +
            '<div class="pdp-weight-btns">' + wBtns + '</div>' +
            '<div class="pdp-feed-result">' +
              '<div><small style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);font-weight:800;display:block;">' + tx("ESTIMATED DAILY AMOUNT", "ESTIMASI PORSI PER HARI") + '</small>' +
              '<strong style="font-size:26px;font-family:var(--ob-font-mono);color:var(--ob-navy);">' + estLow + 'g – ' + estHigh + 'g / ' + tx("day", "hari") + '</strong></div>' +
              '<div style="font-size:12.5px;color:var(--ob-muted);text-align:right;">' + tx("Divide into 2–3 fresh meals", "Bagi menjadi 2–3 waktu makan") + '<br><strong>' + det.kcal + '</strong></div>' +
            '</div>' +
            '<img src="./storage/feline-feeding-guide.svg" alt="7-Day Transition Protocol" style="width:100%;height:auto;display:block;border-radius:12px;margin-top:16px;">' +
          '</div>' +
        '</div>' +
      '</div></div></section>' +

      /* TURNKEY ODM & KOREAN FACILITY ASSURANCE */
      '<section class="ob-section is-white"><div class="ob-container"><div class="sc-split-2">' +
        '<div><img src="./storage/odm-pouch-customization.svg" alt="sisPet Inc. Turnkey ODM" style="width:100%;height:auto;border-radius:16px;display:block;margin-bottom:14px;"><img src="./storage/kibble-feline-geometry.svg" alt="Kibble Geometry" style="width:100%;height:auto;border-radius:16px;display:block;"></div>' +
        '<div>' +
          '<span class="sc-eyebrow">🏭 SISPET INC. TURNKEY ODM &amp; KOREAN FACILITY QC</span>' +
          '<h2 class="sc-sec-title">' + tx("Produce <em>Your Own Private-Label Brand</em> Using This Exact Formula", "Produksi <em>Merek Eksklusif Anda Sendiri</em> Menggunakan Formula Ini") + '</h2>' +
          '<p class="sc-sec-desc" style="margin-bottom:14px;">' + tx("Want to launch a signature feline product matching " + sku.code + " (" + sku.nameEn + ")? sisPet Inc. (*sc- sistar company) provides end-to-end Korean ODM manufacturing at our partnered HACCP &amp; ISO 9001 facility—equipped with NIR &amp; mycotoxin inbound screening, enclosed Chain-Vey conveying, and 3-Zone positive-pressure cleanroom HVAC.", "Ingin meluncurkan merek pakan kucing eksklusif dengan spesifikasi setara " + sku.code + " (" + sku.nameId + ")? sisPet Inc. menyediakan layanan manufaktur ODM menyeluruh di fasilitas mitra Korea bersertifikat HACCP &amp; ISO 9001 dengan uji bahan baku NIR/mikotoksin, konveyor tertutup Chain-Vey, dan ruang bersih HVAC 3-Zona.") + '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-orange" href="' + P.waMain("Hello sisPet Inc., we want to launch a Custom ODM cat food brand based on " + sku.code + " " + sku.nameEn + ".") + '" target="_blank">🏭 ' + tx("Consult sisPet Inc. ODM Team", "Konsultasi Tim ODM sisPet Inc.") + '</a>' +
            '<a class="ob-btn ob-btn-outline" href="./shop.html">← ' + tx("Back to All 6 SKUs", "Kembali ke Katalog 6 SKU") + '</a>' +
          '</div>' +
        '</div>' +
      '</div></div></section>' +

      /* OTHER 5 FELINE FORMULAS */
      '<section class="ob-section"><div class="ob-container">' +
        '<h3 style="margin:0 0 16px;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Explore the Other 5 Scarlett Feline Prescriptions", "Jelajahi 5 Formula Fungsional Scarlett Lainnya") + '</h3>' +
        '<div class="ob-grid-3">' + otherSkus + '</div>' +
      '</div></section>';

    root.querySelectorAll("[data-gal-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        galIdx = parseInt(b.getAttribute("data-gal-idx"), 10) || 0;
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-pdp-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        pdpMode = b.getAttribute("data-pdp-mode");
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-pack-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        pdpPackIdx = parseInt(b.getAttribute("data-pack-idx"), 10) || 0;
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-cat-w]").forEach(function (b) {
      b.addEventListener("click", function () {
        catWeight = parseInt(b.getAttribute("data-cat-w"), 10) || 4;
        renderPdpPage(root);
      });
    });
  }

  function bootStage3() {
    var catEl = document.getElementById("sc-catalog-app");
    var pdpEl = document.getElementById("sc-pdp-app");
    if (catEl) renderCatalogPage(catEl);
    if (pdpEl) renderPdpPage(pdpEl);
  }

  document.addEventListener("DOMContentLoaded", bootStage3);
  P.onLangChange(bootStage3);
})();