/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 14/20 — SISTAR Multi-Brand Portfolio Hub (sistar-brands.html & id__)
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases all 8 signature brands + CA KOREA (9 total) under sisPet Inc.
     and PT. SISTAR Indonesia, reinforcing consumer & partner confidence.
   ========================================================================== */
(function () {
  "use strict";

  var SIBLING_STUDIO_PACKAGES = [
    { brand: "scarlett", label: "stc-01", src: "../scarlettthecat/storage/packages/stc-01.png" },
    { brand: "scarlett", label: "stc-02", src: "../scarlettthecat/storage/packages/stc-02.png" },
    { brand: "scarlett", label: "stc-03", src: "../scarlettthecat/storage/packages/stc-03.png" },
    { brand: "scarlett", label: "stc-04", src: "../scarlettthecat/storage/packages/stc-04.png" },
    { brand: "scarlett", label: "stc-05", src: "../scarlettthecat/storage/packages/stc-05.png" },
    { brand: "scarlett", label: "stc-06", src: "../scarlettthecat/storage/packages/stc-06.png" },
    { brand: "foreveryoung", label: "fyd-01", src: "../foreveryoungdog/storage/packages/fyd-01.png" },
    { brand: "foreveryoung", label: "fyd-02", src: "../foreveryoungdog/storage/packages/fyd-02.png" },
    { brand: "foreveryoung", label: "fyd-03", src: "../foreveryoungdog/storage/packages/fyd-03.png" },
    { brand: "foreveryoung", label: "fyd-04", src: "../foreveryoungdog/storage/packages/fyd-04.png" },
    { brand: "foreveryoung", label: "fyd-05", src: "../foreveryoungdog/storage/packages/fyd-05.png" },
    { brand: "foreveryoung", label: "fyd-06", src: "../foreveryoungdog/storage/packages/fyd-06.png" },
    { brand: "foreveryoung", label: "fyd-07", src: "../foreveryoungdog/storage/packages/fyd-07.png" },
    { brand: "foreveryoung", label: "fyd-08", src: "../foreveryoungdog/storage/packages/fyd-08.png" },
    { brand: "foreveryoung", label: "fyd-09", src: "../foreveryoungdog/storage/packages/fyd-09.png" },
    { brand: "foreveryoung", label: "fyd-10", src: "../foreveryoungdog/storage/packages/fyd-10.png" },
    { brand: "foreveryoung", label: "fyd-11", src: "../foreveryoungdog/storage/packages/fyd-11.png" },
    { brand: "foreveryoung", label: "fyd-12", src: "../foreveryoungdog/storage/packages/fyd-12.png" },
    { brand: "cakorea", label: "img_0010", src: "../ca-korea/storage/img_0010.jpg" },
    { brand: "cakorea", label: "img_0050", src: "../ca-korea/storage/img_0050.jpg" }
  ];

  var BRANDS_PORTFOLIO = [
    {
      key: "dazzle",
      group: "nutrition",
      flagship: true,
      tier: "01 • KOREAN FUNCTIONAL FLAGSHIP",
      name: "DAZZLE Pet Food",
      sloganId: "\"Nutrisi Ruang Bersih HACCP Korea — Disukai Anjing & Kucing Pemilih\"",
      sloganEn: "\"Korean Cleanroom Functional Nutrition Trusted by Picky Pets\"",
      img: "./storage/rebuilt_s01/s1-01-hero-clinical-duo.jpg",
      descId: "Lini utama yang sedang Anda jelajahi di portal ini: 3 kibble ekstrusi presisi (Small Breed 5mm, All-Stage 7mm, Cat FLUTD 32% CP) dan 2 kubus lembut Soft Hand-Cook Generasi ke-2 (Tear Stains & Bronchi). Menggabungkan formulasi Bebas Babi, infusi vakum 99,15% minyak hewani DAZZLE PREMIX, Sinbiotik 3 Galur, Boswellia + MSM, serta kemasan tropis NO AIR-HOLE.",
      descEn: "The flagship line featured on this portal: 3 precision-extruded kibbles (Small Breed 5mm, All-Stage 7mm, Cat FLUTD 32% CP) and 2 slow-baked 2nd-Generation Soft Hand-Cook formulas (Tear Stains & Bronchi). Combines Pork-Free formulation, 99.15% animal-oil DAZZLE PREMIX, 3-Strain Synbiotics, Boswellia + MSM, and NO AIR-HOLE barrier pouches.",
      chips: ["5 Core Formulas", "Pork-Free", "99.15% PREMIX", "NO AIR-HOLE"],
      ctaId: "Jelajahi 5 Produk DAZZLE →",
      ctaEn: "Browse 5 DAZZLE Formulas →",
      href: "./shop.html",
      external: false
    },
    {
      key: "scarlett",
      group: "nutrition",
      flagship: false,
      tier: "02 • FELINE HUMAN-GRADE STYLE",
      name: "Scarlett the Cat",
      sloganId: "\"A Noble Choice, A Touch of Magic — Persembahan bagi Keanggunan Kucing\"",
      sloganEn: "\"A Noble Choice, A Touch of Magic — An Offering Worthy of Their Grace\"",
      img: "./storage/rebuilt_s08/s8-01-cat-chicken-salmon-hero-duo.jpg",
      descId: "Brand kuliner fungsional khusus kucing dari sisPet Inc. yang terinspirasi filosofi keanggunan bangsawan dan sistem N.B.S. Menghadirkan 6 resep kering terfokus berbasis bahan segar kualitas pangan: Hairball Control, Skin & Coat (Salmon & Blueberry), No-Stress & Urinary Care, Weight & Sterilized Fit, Kitten Growth, serta Senior 7+ Longevity.",
      descEn: "sisPet Inc.'s dedicated feline culinary wellness brand inspired by sovereign grace and powered by N.B.S. Encompasses 6 targeted Korean dry recipes crafted around clean meats and antioxidant superfruits: Hairball, Skin & Coat (Salmon & Blueberry), No-Stress & Urinary, Weight Fit, Kitten Growth, and Senior 7+.",
      chips: ["6 Feline SKUs", "Salmon & Blueberry", "N.B.S. Powered", "Private-Label ODM Ready"],
      ctaId: "Buka Portal Scarlett the Cat ↗",
      ctaEn: "Open Scarlett the Cat Portal ↗",
      href: "../scarlettthecat/index.html",
      external: false
    },
    {
      key: "foreveryoung",
      group: "nutrition",
      flagship: false,
      tier: "03 • CANINE LONGEVITY FAMILY",
      name: "Forever-Young Dog",
      sloganId: "\"Honoring a Lifetime of Loyalty — Vitalitas & Umur Panjang Anjing\"",
      sloganEn: "\"Honoring a Lifetime of Loyalty — Daily Canine Longevity & Mobility\"",
      img: "./storage/rebuilt_s04/s4-03-cellular-oxidative-longevity.jpg",
      descId: "Brand saudara (family-look) dari Scarlett the Cat yang didedikasikan untuk menjaga masa aktif anjing kesayangan. Mencakup 12 SKU fungsional presisi: Sparkling Eye & Tear Care (7,5mm), Total Wellbeing 6-in-1 (8mm & Large Bite 13mm), Active Mobility & Muscle Plus (BCAA & Curcumin), Green-Lipped Mussel Joint, hingga Korean Red Ginseng Immunity.",
      descEn: "Sister canine longevity line to Scarlett the Cat engineered to sustain lifelong vitality across 12 targeted SKUs: Sparkling Eye & Tear Care (7.5mm), Total Wellbeing 6-in-1 (8mm & 13mm Large Bite), Active Mobility & Muscle Plus (BCAA & Curcumin), Green-Lipped Mussel Joint Care, and Korean Red Ginseng Immunity.",
      chips: ["12 Canine SKUs", "6mm • 8mm • 13mm Bites", "Red Ginseng & Mussel", "BCAA Mobility"],
      ctaId: "Buka Portal Forever-Young Dog ↗",
      ctaEn: "Open Forever-Young Dog Portal ↗",
      href: "../foreveryoungdog/index.html",
      external: false
    },
    {
      key: "nbs",
      group: "nutrition",
      flagship: false,
      tier: "04 • FORMULATION & SMART VALUE",
      name: "N.B.S. (Nutri Balance System)",
      sloganId: "\"The Science Behind Their Vibrant Life — Keseimbangan Alam & Sains\"",
      sloganEn: "\"The Science Behind Their Vibrant Life — Smart Balanced Nutrition\"",
      img: "./storage/rebuilt_s04/s4-02-korean-clinical-rd-heritage.jpg",
      descId: "Mesin perumusan nutrisi inti sisPet Inc. yang menyeimbangkan rasio asam amino esensial, asam lemak Omega-3/6, mineral kelat, dan kepadatan energi metabolik—sekaligus menggerakkan inisiatif 'Smart Buying & Zero-Wastage Movement' agar nutrisi berkualitas dapat dijangkau lebih luas oleh keluarga pemilik hewan di Indonesia.",
      descEn: "sisPet Inc.'s core formulation architecture harmonizing essential amino profiles, Omega-3/6 lipids, and metabolic density—while also powering accessible Smart-Buying & Zero-Wastage nutrition initiatives for Indonesian pet households and multi-pet rescuers.",
      chips: ["Formulation Engine", "Cat 30–32% & Dog 28% Lines", "Smart Value Access", "Zero-Wastage Initiative"],
      ctaId: "Pelajari Sains Nutrisi sisPet →",
      ctaEn: "Explore sisPet Nutrition Science →",
      href: "./pet-food.html",
      external: false
    },
    {
      key: "botanical",
      group: "clinical",
      flagship: false,
      tier: "05 • PHYTO-NUTRITION & GENTLE CARE",
      name: "Botanical Edition",
      sloganId: "\"Kemurnian Ekstrak Tumbuhan untuk Perawatan Harian yang Lembut\"",
      sloganEn: "\"Standardized Plant Phyto-Actives for Gentle Everyday Pet Wellness\"",
      img: "./storage/rebuilt_s02/s2-09-korean-pear-dandelion-cabbage-actives.jpg",
      descId: "Lini perawatan dan suplemen berbasis fitonutrien tumbuhan terstandar—memanfaatkan lutein marigold, ekstrak dandelion, luteolin buah pir, rosemary, dan herbal penenang kulit untuk pemilik hewan yang mengutamakan pendekatan bersih dan lembut bagi penggunaan jangka panjang.",
      descEn: "Clean botanical wellness and gentle daily-care line harnessing standardized plant extracts—marigold lutein, dandelion taraxasterol, pear luteolin, rosemary, and soothing coat botanicals—crafted for pet parents prioritizing mild, nature-aligned daily upkeep.",
      chips: ["Phyto-Extracts", "Clean Botanical Care", "Gentle Skin & Coat", "Daily Wellness"],
      ctaId: "Lihat Solusi Kategori sisPet →",
      ctaEn: "View sisPet Category Solutions →",
      href: "./pettech-solutions.html",
      external: false
    },
    {
      key: "clinical",
      group: "clinical",
      flagship: false,
      tier: "06 • VETERINARY & TARGETED PROTOCOL",
      name: "Clinical Edition",
      sloganId: "\"Dukungan Nutrisi & Diagnostik Terfokus untuk Kanal Klinik Hewan\"",
      sloganEn: "\"Targeted Organ Support & Clinical Protocols for Veterinary Channels\"",
      img: "./storage/rebuilt_s04/s4-04-korea-vet-clinic-counseling.jpg",
      descId: "Dikembangkan bersama jaringan dokter hewan dan kapabilitas medik sistar-medix untuk mendukung pemulihan klinis, sensitivitas pencernaan-kulit tingkat lanjut, kesehatan ginjal-kemih, serta integrasi suplemen fungsional dan perangkat diagnostik di klinik hewan mitra.",
      descEn: "Developed in alignment with veterinary practitioners and sistar-medix medical capabilities to support targeted clinical recovery, advanced dermatological-GI sensitivities, renal-urinary care, and clinic-dispensed functional nutraceuticals.",
      chips: ["Vet-Channel Focused", "Targeted Recovery", "sistar-medix Synergy", "Clinical Supplements"],
      ctaId: "Jelajahi Solusi Veteriner & Medix →",
      ctaEn: "Explore Veterinary & Medix Synergy →",
      href: "./pettech-solutions.html",
      external: false
    },
    {
      key: "ayurvedic",
      group: "lifestyle",
      flagship: false,
      tier: "07 • HOLISTIC HERBAL & SPA THERAPY",
      name: "Ayurvedic Therapy",
      sloganId: "\"Harmoni Herbal Holistik untuk Terapi Kulit, Spa & Relaksasi Hewan\"",
      sloganEn: "\"Holistic Herbal Balance for Dermal Coat Spa & Calming Pet Therapy\"",
      img: "./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg",
      descId: "Menghubungkan tradisi terapi herbal Asia dengan estetika pet spa modern: rangkaian med-shampoo kustom, perawatan herbal penenang kulit tropis, dan protokol pijat relaksasi yang digunakan di salon grooming profesional untuk merawat kenyamanan kulit hewan.",
      descEn: "Bridging holistic Asian herbal traditions with modern pet aesthetic spas: customized botanical med-shampoos, soothing tropical coat packs, and calming salon rituals designed for professional grooming studios and discerning pet parents.",
      chips: ["Herbal Med-Shampoo", "Pet Aesthetic Spa", "Tropical Skin Calm", "Salon Protocol"],
      ctaId: "Tanya Program Salon & Spa →",
      ctaEn: "Inquire Salon & Spa Program →",
      href: "./b2b-partnership.html",
      external: false
    },
    {
      key: "iruka",
      group: "lifestyle",
      flagship: false,
      tier: "08 • O2O RETAIL, SALON, ACADEMY & TRAVEL",
      name: "IruKa is Back (Iruka PetCare)",
      sloganId: "\"Kembalinya Ikon Layanan Terpadu: Pet Shop, Salon, Vet Corner, Akademi & Pet Travel\"",
      sloganEn: "\"Signature O2O Pet Lifestyle Ecosystem: Shop, Salon, Vet, Academy & Pet Travel\"",
      img: "./storage/rebuilt_s04/s4-05-neuro-gut-vitality-axis.jpg",
      descId: "Transformasi baru dari warisan Iruka PetCare Group (iloveiruka.com & P.I.K. Product of Iruka Korea)—menyatukan butik Pet Shop, Salon Grooming & Pet Aesthetic, IRUKA Vet Corner, Sekolah Sertifikasi Groomer (e-Learning & Kurikulum Lisensi), Pet Hotel, hingga layanan relokasi Pet Travel Indonesia.",
      descEn: "The revitalized flagship service & lifestyle pillar of Iruka PetCare Group (iloveiruka.com & P.I.K.)—uniting boutique Pet Shops, Aesthetic Grooming Salons, IRUKA Vet Corners, Groomer Certification Schools & e-Learning, Pet Hotels, and Pet Travel Indonesia.",
      chips: ["Shop • Salon • Vet • Hotel", "Grooming Academy", "Pet Travel Indonesia", "P.I.K. Korea Heritage"],
      ctaId: "Lihat Sejarah 20 Tahun & Ekosistem →",
      ctaEn: "View 20-Year Heritage & Ecosystem →",
      href: "./vision-mission.html",
      external: false
    },
    {
      key: "cakorea",
      group: "nutrition",
      flagship: false,
      tier: "09 • 28-SKU KOREAN NUTRITION & TREATS",
      name: "CA KOREA Portfolio",
      sloganId: "\"28 Lini Pakan & Camilan Korea — Newell Grain-Free hingga New Blue Cat\"",
      sloganEn: "\"28 Korean Dry & Snack SKUs — Newell Grain-Free to New Blue Cat & Pro Kennel\"",
      img: "./storage/rebuilt_s10/s10-06-salon-breeder-15kg-bulk-station.jpg",
      descId: "Portofolio saudari resmi di bawah sispet.sistarcompany.com/ca-korea yang menghadirkan 28 produk buatan Korea: Newell Grain-Free Super-Premium (Anjing & Kucing), New Blue Cat (7kg/15kg/20kg), Friend, Tom Dog/Cat, Pro Kennel, serta 10 varian camilan fungsional Newell Pet Snack.",
      descEn: "Sister Korean import portfolio hosted at sispet.sistarcompany.com/ca-korea encompassing 28 SKUs: Newell Grain-Free Super-Premium Dog & Cat diets, New Blue Cat (7kg/15kg/20kg), Friend, Tom, Pro Kennel bulk packs, and 10 Newell Pet Snack varieties.",
      chips: ["28 Korean SKUs", "Newell Grain-Free", "New Blue Cat 7–20Kg", "10 Newell Pet Snacks"],
      ctaId: "Buka Portal CA KOREA (28 SKU) ↗",
      ctaEn: "Open CA KOREA Portal (28 SKUs) ↗",
      href: "../ca-korea/index.html",
      external: false
    }
  ];

  var activeGroup = "all";

  function renderBrandCards() {
    var grid = document.getElementById("dzr-brands-grid-mount");
    if (!grid || !window.DZR) return;
    var tx = DZR.tx;

    var filtered = BRANDS_PORTFOLIO.filter(function (b) {
      return (activeGroup === "all") || (b.group === activeGroup);
    });

    grid.innerHTML = filtered.map(function (b) {
      var chipsHtml = b.chips.map(function (c) { return '<span class="dzr-brand-chip">' + c + '</span>'; }).join("");
      var btnClass  = b.flagship ? "dzr-btn dzr-btn-primary" : "dzr-btn dzr-btn-outline";
      var targetAtt = b.external ? ' target="_blank" rel="noopener"' : '';
      return (
        '<article class="dzr-brand-card' + (b.flagship ? " is-flagship" : "") + '">' +
          '<div>' +
            '<div class="dzr-brand-banner">' +
              '<span class="dzr-brand-tier">' + b.tier + '</span>' +
              '<img src="' + b.img + '" data-dzr-zoom="' + b.img + '" alt="' + b.name + '" loading="lazy">' +
            '</div>' +
            '<div class="dzr-brand-body">' +
              '<div>' +
                '<h3 class="dzr-h3" style="font-size:21px;margin-bottom:2px;">' + b.name + '</h3>' +
                '<div class="dzr-brand-slogan">' + tx(b.sloganId, b.sloganEn) + '</div>' +
                '<p style="font-size:14px;line-height:1.74;color:var(--dzr-ink-body);margin:0;">' + tx(b.descId, b.descEn) + '</p>' +
                '<div class="dzr-brand-chips">' + chipsHtml + '</div>' +
              '</div>' +
              '<a class="' + btnClass + '" style="width:100%;" href="' + b.href + '"' + targetAtt + '>' + tx(b.ctaId, b.ctaEn) + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    document.querySelectorAll("[data-dzr-bgrp]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-bgrp") === activeGroup);
    });
    DZR.bindZoom(grid);
  }

  function renderBrandsPage() {
    var root = document.getElementById("dzr-brands-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var sibGalleryHtml = SIBLING_STUDIO_PACKAGES.map(function (p) {
      return (
        '<div class="dzr-sib-card">' +
          '<img src="' + p.src + '" data-dzr-zoom="' + p.src + '" alt="' + p.brand.toUpperCase() + ' — ' + p.label + '" loading="lazy">' +
          '<small>' + p.brand.toUpperCase() + ' • ' + p.label.toUpperCase() + '</small>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK ANCHOR JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("PORTOFOLIO SISPET:", "SISPET PORTFOLIO:") + '</span>' +
        '<a href="#br-portfolio">' + tx("01. 9 Brand Keluarga sisPet &amp; PT. SISTAR", "01. 9 sisPet &amp; PT. SISTAR Family Brands") + '</a>' +
        '<a href="#br-why-trust">' + tx("02. Mengapa Ekosistem Multi-Brand Melindungi Konsumen", "02. Why a Multi-Brand House Protects Pet Parents") + '</a>' +
        (SIBLING_STUDIO_PACKAGES.length > 0 ? '<a href="#br-studio-packs">' + tx("03. Galeri Kemasan Studio Scarlett • Forever-Young • CA KOREA", "03. Sister-Brand Studio Package Showcase") + '</a>' : '') +
        '<a href="#br-odm-bridge">' + tx("04. Kapabilitas R&amp;D, ODM &amp; Jaringan Resmi", "04. R&amp;D, Private-Label ODM &amp; Official Network") + '</a>' +
      '</div></div>' +

      /* HERO: ECOSYSTEM SUB-NAV + MULTI-BRAND ARCHITECTURE OVERVIEW (s4-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-eco-suite-nav" aria-label="sisPet Ecosystem Pages">' +
            '<a class="is-current" href="./sistar-brands.html">' + tx("1. Portofolio 9 Brand sisPet", "1. 9-Brand Portfolio") + '</a>' +
            '<a href="./pettech-solutions.html">' + tx("2. Kategori Veteriner, AI &amp; Pet-Tech", "2. Vet, AI &amp; Pet-Tech Solutions") + '</a>' +
            '<a href="./vision-mission.html">' + tx("3. 20 Thn Milestone &amp; Platform O2O", "3. 20-Yr Milestones &amp; O2O Platforms") + '</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("ARSITEKTUR MULTI-BRAND • SISPET INC. (*SC) &amp; PT. SISTAR INDONESIA", "MULTI-BRAND HOUSE ARCHITECTURE • SISPET INC. (*SC) &amp; PT. SISTAR INDONESIA") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Didukung oleh Rumah Kesehatan Hewan Multi-Brand Berpengalaman 20+ Tahun",
                  "DAZZLE Is Backed by a 20+ Year Multi-Brand Pet Healthcare &amp; Nutrition House"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Saat memilih makanan harian untuk anjing atau kucing, pemilik hewan bijak bertanya: 'Siapa institusi di balik merek ini?' Di Indonesia, DAZZLE dikelola secara resmi oleh PT. SISTAR Indonesia dan sisPet Inc. (*sc- sistar company)—rumah ekosistem yang menaungi 9 lini brand nutrisi, perawatan klinis, terapi herbal spa, hingga akademi grooming dan layanan perjalanan hewan.",
                  "When choosing a daily diet for a beloved dog or cat, thoughtful pet parents ask: 'Who stands behind this bag?' In Indonesia, DAZZLE is stewarded by PT. SISTAR Indonesia and sisPet Inc. (*sc- sistar company)—an established pet-healthcare house uniting 9 specialized nutrition, clinical, botanical spa, and O2O service brands."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#br-portfolio">' + tx("Jelajahi Ke-9 Brand Keluarga sisPet ↓", "Explore All 9 sisPet Family Brands ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="' + cfg.domains.sispet + '" target="_blank" rel="noopener">' + tx("Buka Portal Korporat sispet.sistarcompany.com ↗", "Visit Corporate Hub sispet.sistarcompany.com ↗") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s04/s4-01-vision-editorial-hero.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-01-vision-editorial-hero.jpg" alt="sisPet Inc. and PT. SISTAR Indonesia Multi-Brand Pet Healthcare Portfolio">' +
              '<div class="dzr-visual-caption">' +
                '<strong>SISPET INC., *SC- SISTAR COMPANY</strong>' +
                '<span>' + tx("Model Rumah Brand Terpadu (Nutrisi • Klinis • Gaya Hidup)", "Integrated Brand-House &amp; Distribution Stewardship Across Indonesia &amp; Korea") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 4 PORTFOLIO AUTHORITY METRICS */
          '<div class="dzr-grid-4" style="margin-top:52px;">' +
            '<div class="dzr-kpi-box"><small>' + tx("PORTOFOLIO KELUARGA", "BRAND PORTFOLIO") + '</small><strong>9 Brand</strong><span>DAZZLE • Scarlett • Forever-Young • NBS • IruKa • CA</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("SKU NUTRISI KOREA", "KOREAN NUTRITION SKUS") + '</small><strong>50+ SKU</strong><span>' + tx("5 DAZZLE + 6 Scarlett + 12 Forever-Young + 28 CA Korea", "5 DAZZLE + 6 Scarlett + 12 Forever-Young + 28 CA Korea") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("DEDIKASI INDUSTRI", "HEALTHCARE HERITAGE") + '</small><strong>20+ Tahun</strong><span>' + tx("Distribusi nasional, klinik, salon, ODM &amp; AI Pet-Tech", "National distribution, clinics, salons, ODM &amp; AI Pet-Tech") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("PRINSIPAL INDONESIA", "INDONESIA PRINCIPAL") + '</small><strong>PT. SISTAR</strong><span><a href="' + cfg.domains.ptSistar + '" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;text-decoration:none;">Bandung Official HQ ↗</a></span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: INTERACTIVE 9-BRAND PORTFOLIO GRID */
      '<section id="br-portfolio" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ARSITEKTUR 9 BRAND SISPET INC. &amp; PT. SISTAR INDONESIA", "COMPLETE 9-BRAND PORTFOLIO MATRIX") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Dari Nutrisi Fungsional Harian hingga Terapi Spa Herbal &amp; Ekosistem Layanan IruKa", "Spanning Daily Functional Nutrition, Clinical Protocols, Herbal Spa Therapy &amp; IruKa Services") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Mengacu pada arsitektur perusahaan multi-brand global di Amerika Serikat (seperti Central Garden &amp; Pet dan Compana Pet Brands) yang memadukan portofolio merek spesialis dengan jaringan pasokan langsung, sisPet menghadirkan lini terfokus untuk berbagai tahap kebutuhan hewan kesayangan Anda.",
              "Modeled after established multi-brand pet-care houses (such as Central Garden &amp; Pet and Compana Pet Brands) that combine specialized own-brand innovation with direct national supply stewardship, sisPet curates dedicated brands for companion-animal wellbeing."
            ) +
          '</p>' +

          '<div class="dzr-br-filters" role="tablist">' +
            '<button type="button" class="dzr-br-fbtn is-active" data-dzr-bgrp="all">' + tx("Semua Brand (9)", "All Family Brands (9)") + '</button>' +
            '<button type="button" class="dzr-br-fbtn" data-dzr-bgrp="nutrition">🥣 ' + tx("Nutrisi &amp; Pakan Korea (5)", "Korean Pet Nutrition (5)") + '</button>' +
            '<button type="button" class="dzr-br-fbtn" data-dzr-bgrp="clinical">🩺 ' + tx("Klinis &amp; Fitoterapi (2)", "Clinical &amp; Botanical (2)") + '</button>' +
            '<button type="button" class="dzr-br-fbtn" data-dzr-bgrp="lifestyle">✨ ' + tx("Spa Herbal &amp; Layanan O2O IruKa (2)", "Herbal Spa &amp; IruKa O2O Services (2)") + '</button>' +
          '</div>' +

          '<div class="dzr-brand-grid" id="dzr-brands-grid-mount"></div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: WHY A MULTI-BRAND HOUSE PROTECTS EVERY DAZZLE PET PARENT (s4-07 & s4-09) */
      '<section id="br-why-trust" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("MANFAAT NYATA BAGI PEMILIK HEWAN", "WHY THIS MATTERS FOR YOUR DOG OR CAT") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "3 Perlindungan Praktis bagi Pemilik Hewan Saat Memilih Produk dari Ekosistem PT. SISTAR Indonesia",
                  "3 Everyday Advantages Pet Parents Gain When Feeding a PT. SISTAR Indonesia Brand"
                ) +
              '</h2>' +
              '<ul class="dzr-spec-list">' +
                '<li><strong>1. ' + tx("Pasokan Lebih Konsisten:", "Reliable Continuity of Supply:") + '</strong> ' + tx("Hewan dengan pencernaan sensitif mudah terganggu bila merek pakannya mendadak hilang dari pasar. Jadwal kontainer multi-brand PT. SISTAR Indonesia mendukung ketersediaan stok yang berkelanjutan.", "Sensitive pets struggle when single-item parallel imports suddenly disappear. PT. SISTAR Indonesia's multi-brand container cadence supports steady availability.") + '</li>' +
                '<li><strong>2. ' + tx("Kontrol Penyimpanan &amp; Keaslian Kanal Resmi:", "Storage Governance &amp; Channel Authenticity:") + '</strong> ' + tx("Tata kelola saluran distribusi membantu menghindari stok paralel dari gudang panas yang dapat menurunkan kualitas Omega-3 dan probiotik.", "Structured channel stewardship helps avoid poorly stored parallel goods that can degrade delicate Omega-3 oils and probiotics.") + '</li>' +
                '<li><strong>3. ' + tx("Evaluasi Lapangan dari Klinik, Salon &amp; Groomer:", "Field Feedback from Clinics, Salons &amp; Groomers:") + '</strong> ' + tx("Karena ekosistem kami berinteraksi rutin dengan dokter hewan, groomer IruKa, dan pemilik hewan, setiap formula dievaluasi berdasarkan respons nyata pada bulu, kulit, dan pencernaan.", "Because our ecosystem works closely with veterinarians, IruKa groomers, and pet parents, formulas are vetted for observable coat, skin, and digestive outcomes.") + '</li>' +
              '</ul>' +
            '</div>' +

            '<div class="dzr-grid-2" style="gap:16px;">' +
              '<div class="dzr-visual-card"><img src="./storage/rebuilt_s04/s4-07-zero-public-price-b2b-shield.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-07-zero-public-price-b2b-shield.jpg" alt="Authorized Channel Stewardship and Authenticity Protection" loading="lazy"><div class="dzr-visual-caption"><strong>CHANNEL INTEGRITY</strong><span>' + tx("Keaslian &amp; Kesegaran Terjaga", "Protected Batch Freshness") + '</span></div></div>' +
              '<div class="dzr-visual-card"><img src="./storage/rebuilt_s04/s4-09-ceo-executive-stewardship.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-09-ceo-executive-stewardship.jpg" alt="20-Year Executive Pet Healthcare Stewardship" loading="lazy"><div class="dzr-visual-caption"><strong>20-YR STEWARDSHIP</strong><span>' + tx("Komitmen Jangka Panjang", "Long-Term Accountability") + '</span></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: SIBLING STUDIO PACKAGE GALLERY (AUTO-RENDERED WHEN PRESENT ON DISK) */
      (SIBLING_STUDIO_PACKAGES.length > 0
        ? '<section id="br-studio-packs" class="dzr-section is-sky">' +
            '<div class="dzr-container">' +
              '<span class="dzr-eyebrow is-orange">' + tx("GALERI KEMASAN STUDIO LINTAS BRAND SISPET", "CROSS-PORTFOLIO STUDIO PACKAGE GALLERY") + '</span>' +
              '<h2 class="dzr-h2">' + tx("Pratinjau Desain Kemasan Scarlett the Cat, Forever-Young Dog &amp; CA KOREA (Klik untuk Memperbesar)", "Inspect Sister-Brand Studio Packages Across Scarlett, Forever-Young &amp; CA KOREA") + '</h2>' +
              '<p class="dzr-lead">' +
                tx("Aset visual kemasan dari repositori sisPet ditampilkan secara terintegrasi agar konsumen maupun mitra dapat melihat standar desain dan spesifikasi lini keluarga kami.", "Studio packaging visuals from our sibling sisPet repositories are showcased below with click-to-zoom clarity.") +
              '</p>' +
              '<div class="dzr-sib-gallery">' + sibGalleryHtml + '</div>' +
            '</div>' +
          '</section>'
        : '') +

      /* SECTION 04: R&D / PRIVATE-LABEL ODM BRIDGE & NEXT ECOSYSTEM STEP */
      '<section id="br-odm-bridge" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-card" style="background:linear-gradient(135deg,#F0F7FF 0%,#FFFFFF 100%);border:1.5px solid var(--dzr-border-sky);">' +
            '<div class="dzr-split" style="gap:34px;">' +
              '<div>' +
                '<span class="dzr-eyebrow">' + tx("KOLABORASI PENGEMBANGAN BRAND &amp; ODM KOREA", "CO-BRANDING &amp; KOREAN ODM CAPABILITY") + '</span>' +
                '<h3 class="dzr-h3" style="font-size:24px;">' +
                  tx("Ingin Menjelajahi Lini Vaksin, Diagnostik, AI Pet-Tech, atau Kolaborasi ODM Kami?", "Explore Our Veterinary Diagnostics &amp; AI Pet-Tech Lines — or Discuss ODM Co-Development") +
                '</h3>' +
                '<p class="dzr-prose" style="margin-bottom:0;">' +
                  tx("Selain menyediakan produk siap beli bagi pemilik hewan, sisPet Inc. (*sc- sistar company) juga mendukung kolaborasi distribusi dan pembuatan produk ODM berstandar Korea bagi jaringan ritel, rumah sakit hewan, serta komunitas.", "Alongside serving pet parents directly, sisPet Inc. (*sc- sistar company) supports retail chains and veterinary groups with Korean ODM formulation and multi-category distribution.") +
                '</p>' +
              </div>' +
              '<div class="dzr-actions" style="margin-top:0;">' +
                '<a class="dzr-btn dzr-btn-primary" href="./pettech-solutions.html">' + tx("Lanjut ke Kategori Veteriner, AI &amp; Pet-Tech →", "Next: Vet, Diagnostics &amp; AI Pet-Tech →") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html">🤝 Partnership &amp; ODM</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-bgrp]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGroup = btn.getAttribute("data-dzr-bgrp") || "all";
        renderBrandCards();
      });
    });

    renderBrandCards();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderBrandsPage();
      if (window.DZR) DZR.onLangChange(renderBrandsPage);
    });
  } else {
    renderBrandsPage();
    if (window.DZR) DZR.onLangChange(renderBrandsPage);
  }
})();