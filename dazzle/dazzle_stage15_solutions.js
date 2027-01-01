/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 15/20 — 9-Category Healthcare, Diagnostics, AI & Pet-Tech Hub
   Target Pages: pettech-solutions.html & id__pettech-solutions.html
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   ========================================================================== */
(function () {
  "use strict";

  var ROOT_SOLUTION_VISUALS = ["../storage/page_solutions/solutions-01-overview-hero.jpg", "../storage/page_solutions/solutions-02-vaccines-coldchain.jpg", "../storage/page_solutions/solutions-03-poc-diagnostics.jpg", "../storage/page_solutions/solutions-04-petfood-kibble-science.jpg", "../storage/page_solutions/solutions-05-nutrients-supplements.jpg", "../storage/page_solutions/solutions-06-hygienic-enzymatic.jpg", "../storage/page_solutions/solutions-07-litters-adsorption.jpg", "../storage/page_solutions/solutions-08-general-living-derma.jpg", "../storage/page_solutions/solutions-09-pettech-biometrics.jpg", "../storage/page_solutions/solutions-10-ai-commerce-forecast.jpg", "../storage/photos/brand-ayurvedic-photo.jpg", "../storage/photos/brand-botanical-photo.jpg", "../storage/photos/brand-cakorea-photo.jpg", "../storage/photos/brand-clinical-photo.jpg", "../storage/photos/brand-dazzle-photo.jpg", "../storage/photos/brand-foreveryoung-concept.jpg", "../storage/photos/brand-foreveryoung-photo.jpg", "../storage/photos/brand-iruka-photo.jpg", "../storage/photos/brand-nbs-photo.jpg", "../storage/photos/brand-scarlett-concept.jpg", "../storage/photos/brand-scarlett-photo.jpg", "../storage/photos/cat-01-vaccines.jpg", "../storage/photos/cat-02-diagnostics.jpg", "../storage/photos/cat-03-petfood.jpg"];

  var CATEGORIES_9 = [
    {
      code: "CAT 01 • PREVENTIVE IMMUNOLOGY",
      group: "medical",
      titleId: "Vaccines (Vaksin & Rantai Dingin Veteriner)",
      titleEn: "Vaccines (Preventive Immunology & Cold-Chain)",
      img: "./storage/rebuilt_s10/s10-04-vet-clinic-clinical-nutrition-shelf.jpg",
      descId: "Dukungan pasokan imunologi preventif dan manajemen distribusi klinik hewan guna melindungi anjing & kucing dari penyakit menular utama di wilayah tropis.",
      descEn: "Preventive veterinary biologicals and clinic supply stewardship supporting companion-animal protection against core infectious diseases.",
      mechTitleId: "SAINS RANTAI DINGIN (2°C – 8°C)",
      mechTitleEn: "COLD-CHAIN THERMODYNAMICS (2°C – 8°C)",
      mechId: "Menjaga stabilitas konformasi protein antigen dan potensi titer melalui disiplin pemantauan suhu rantai dingin berkelanjutan dari fasilitas penyimpanan hingga klinik hewan.",
      mechEn: "Preserves antigen conformation and immunogenic titer stability through continuous 2°C–8°C cold-chain governance from storage hub to veterinary clinic."
    },
    {
      code: "CAT 02 • POINT-OF-CARE BIOMARKERS",
      group: "medical",
      titleId: "Diagnostics (Perangkat Uji Cepat & Biomarker Klinik)",
      titleEn: "Diagnostics (Point-of-Care Vet Immunoassays)",
      img: "./storage/rebuilt_s03/s3-02-nir-spectrometer-raw-intake.jpg",
      descId: "Sinergi bersama sistar-medix untuk perangkat diagnostik cepat di tempat (Point-of-Care / POC) bagi deteksi dini infeksi, fungsi organ, dan pemantauan kesehatan hewan senior.",
      descEn: "Developed in synergy with sistar-medix to equip veterinary clinics with rapid Point-of-Care (POC) diagnostic kits and clinical screening tools.",
      mechTitleId: "IMUNOKROMATOGRAFI & BIOMARKER",
      mechTitleEn: "LATERAL-FLOW & BIOMARKER ASSAYS",
      mechId: "Pengikatan antibodi monoklonal spesifik pada kaset uji cepat membantu dokter hewan mengambil keputusan perawatan dan diet pemulihan secara tepat waktu.",
      mechEn: "High-specificity antigen-antibody capture enables rapid in-clinic screening so veterinarians can pair clinical treatment with targeted nutritional care."
    },
    {
      code: "CAT 03 • KOREAN CLEANROOM NUTRITION",
      group: "nutrition",
      titleId: "Petfood (Kibble Fungsional, Soft Gen-2 & Grain-Free)",
      titleEn: "Petfood (Cleanroom Dry, 2nd-Gen Soft & Grain-Free)",
      img: "./storage/rebuilt_s05/s5-01-catalog-lineup-editorial-hero.jpg",
      descId: "Inti kekuatan nutrisi harian kami—mencakup 5 formula DAZZLE, 6 SKU Scarlett the Cat, 12 SKU Forever-Young Dog, N.B.S., serta 28 SKU CA KOREA.",
      descEn: "Our foundational daily-nutrition pillar—spanning 5 DAZZLE formulas, 6 Scarlett the Cat SKUs, 12 Forever-Young Dog SKUs, N.B.S., and 28 CA KOREA recipes.",
      mechTitleId: "BIOAVAILABILITAS PEPT1 & NO AIR-HOLE",
      mechTitleEn: "PEPT1 BIOAVAILABILITY & BARRIER LOCK",
      mechId: "Standar bahan rendah abu (target 0% VBN), infusi vakum 99,15% lipid hewani, pemanggangan lambat ≤18% tanpa gula, serta kemasan kedap kelembapan tropis.",
      mechEn: "Low-ash protein standards (0% VBN target), 99.15% rotary vacuum lipid infusion, zero-sugar ≤18% slow baking, and tropical NO AIR-HOLE barrier pouches."
    },
    {
      code: "CAT 04 • TARGETED NUTRACEUTICALS",
      group: "nutrition",
      titleId: "Nutrients (Suplemen Sendi, Mata, Usus & Imunitas)",
      titleEn: "Nutrients (Functional Supplements & Bio-Additives)",
      img: "./storage/rebuilt_s02/s2-04-scfa-butyrate-colonocyte-axis.jpg",
      descId: "Suplemen terfokus dan aditif nutrisi fungsional di bawah lini Clinical & Botanical Edition untuk pendampingan sendi, mikrobioma usus, bulu, dan pemulihan.",
      descEn: "Targeted nutraceuticals and functional boosters across Clinical and Botanical Editions supporting joints, gut microbiome, coat barrier, and recovery.",
      mechTitleId: "MINERAL KELAT & SINBIOTIK SCFA",
      mechTitleEn: "CHELATED MINERALS & SCFA SYNBIOTICS",
      mechId: "Pengikatan mineral organik (zinc, selenium, tembaga) bersama probiotik tahan asam serta fitonutrien terstandar (AKBA, Luteolin, Lutein, Ginsenosides).",
      mechEn: "Amino-chelated trace minerals paired with acid-tolerant probiotics and standardized phyto-actives (Boswellia AKBA, Luteolin, Marigold Lutein)."
    },
    {
      code: "CAT 05 • DERMAL & HOME SANITATION",
      group: "living",
      titleId: "Hygienic Items (Sanitasi, Pee-Pad & Kontrol Bau)",
      titleEn: "Hygienic Items (Sanitation, Pads & Odor Control)",
      img: "./storage/rebuilt_s06/s6-08-indoor-pad-synbiotic-yucca-hygiene.jpg",
      descId: "Produk kebersihan harian bagi keluarga hewan indoor—mulai dari pee-pad berdaya serap cepat, pembersih enzimatik aman jilat, hingga tisu perawatan area mata & telinga.",
      descEn: "Everyday sanitation essentials for indoor pet families—fast-locking absorbent pads, pet-safe enzymatic cleaners, and gentle periocular/ear wipes.",
      mechTitleId: "POLIMER SAP & NETRALISASI ENZIMATIK",
      mechTitleEn: "SAP CORE LOCK & ENZYMATIC DEODORIZING",
      mechId: "Inti polimer super-absorben mengunci cairan dengan cepat agar telapak kaki tetap kering, didukung pemecahan molekul organik penyebab bau.",
      mechEn: "Super-absorbent polymer cores lock moisture rapidly to keep paws dry while non-irritating enzymatic formulas break down organic odor compounds."
    },
    {
      code: "CAT 06 • CLEAN FELINE HABITAT",
      group: "living",
      titleId: "Litters (Pasir Kucing Tofu & Bentonite Pengikat Amonia)",
      titleEn: "Litters (Porous Bentonite & Plant-Tofu Cat Litters)",
      img: "./storage/rebuilt_s08/s8-08-indoor-litterbox-yucca-synbiotic.jpg",
      descId: "Solusi pasir kucing rendah debu untuk rumah dan apartemen ber-AC di Indonesia—bekerja sinergis dengan nutrisi Yucca 60% pada DAZZLE Cat FLUTD.",
      descEn: "Low-dust clumping cat litter solutions engineered for air-conditioned Indonesian homes—working hand-in-hand with DAZZLE Cat's 60% Yucca nutrition.",
      mechTitleId: "ADSORPSI MIKROPORI & PENGUNCIAN NH3",
      mechTitleEn: "MICROPOROUS CLUMPING & NH3 ADSORPTION",
      mechId: "Struktur mikropori mineral/serat kacang polong membentuk gumpalan padat tanpa debu silika berlebih yang berisiko mengiritasi saluran napas kucing.",
      mechEn: "Microporous mineral and pea-fiber matrices form tight clumps while minimizing airborne dust around sensitive feline airways."
    },
    {
      code: "CAT 07 • SPA GROOMING & LIFESTYLE",
      group: "living",
      titleId: "General Pet Care & Grooming (Ayurvedic Spa & Aksesoris)",
      titleEn: "Grooming, Med-Shampoo & General Pet Living",
      img: "./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg",
      descId: "Rangkaian med-shampoo terapi kulit, kondisioner bulu, perlengkapan salon profesional IruKa, camilan sehat, serta kebutuhan gaya hidup hewan peliharaan.",
      descEn: "Botanical med-shampoos, coat conditioners, professional IruKa salon supplies, functional treats, and curated daily living accessories.",
      mechTitleId: "KESEIMBANGAN pH KULIT HEWAN (pH 6,5–7,5)",
      mechTitleEn: "SPECIES-CALIBRATED DERMAL pH (6.5–7.5)",
      mechId: "Berbeda dari sampo manusia yang asam (pH ~5,5), formula perawatan kulit kami disesuaikan dengan pH epidermis anjing & kucing yang lebih netral agar lapisan seramida terjaga.",
      mechEn: "Unlike acidic human shampoos (pH ~5.5), pet dermal formulas are buffered toward neutral canine/feline epidermal pH (6.5–7.5) to protect ceramide barriers."
    },
    {
      code: "CAT 08 • CONNECTED SMART CARE",
      group: "tech",
      titleId: "Pet-Tech (Perangkat Cerdas & Platform Kesehatan Digital)",
      titleEn: "Pet-Tech (Connected Care Devices & Digital Wellness)",
      img: "./storage/rebuilt_s05/s5-06-metabolic-rer-feeding-scale.jpg",
      descId: "Integrasi perangkat perawatan pintar (smart feeder terukur, air mancur filtrasi hidrasi FLUTD, pemantauan berat/aktivitas) dengan layanan O2O klinik & salon.",
      descEn: "Smart connected care hardware (precision gram feeders, filtered hydration fountains for FLUTD cats, wellness tracking) linked with O2O clinic and salon care.",
      mechTitleId: "HIDRASI SIRKULASI & PRESISI GRAM",
      mechTitleEn: "CIRCULATING HYDRATION & PORTION TELEMETRY",
      mechId: "Air mengalir berfilter karbon aktif membantu meningkatkan minat minum kucing indoor, sedangkan penjadwalan porsi presisi menjaga skor kondisi tubuh (BCS).",
      mechEn: "Carbon-filtered flowing water encourages feline drinking instincts, while automated gram portioning supports healthy Body Condition Scores."
    },
    {
      code: "CAT 09 • INTELLIGENT O2O & COMMERCE",
      group: "tech",
      titleId: "AI Solutions (Rekomendasi Nutrisi AI, sisCart & AI Trading)",
      titleEn: "AI Solutions (AI Nutrition Matching, sisCart & AI Trading)",
      img: "./storage/rebuilt_s10/s10-09-sistar-fair-ai-o2o-commerce-dark.jpg",
      descId: "Dikembangkan oleh divisi IT & AI PetTech internal *SC: pencocokan nutrisi berbasis profil hewan, sisCart O2O untuk pet shop lokal, kolaborasi kreator mall.sisTV.id, serta Volume-Wise AI Trading.",
      descEn: "Built by *SC's dedicated IT & AI PetTech division: profile-driven nutrition matching, sisCart O2O shop enablement, mall.sisTV.id creator commerce, and Volume-Wise AI B2B Trading.",
      mechTitleId: "MESIN O2O SISCART & AI VOLUME DEAL",
      mechTitleEn: "SISCART O2O ROUTING & AI ASSORTMENT",
      mechId: "Menghubungkan permintaan pemilik hewan secara online ke stok toko/klinik mitra terdekat melalui notifikasi WhatsApp terstruktur dengan menjaga disiplin SRP.",
      mechEn: "Connects pet-parent digital discovery with nearby authorized shops and clinics via structured WhatsApp order routing while upholding SRP discipline."
    }
  ];

  var ROLE_GUIDES = {
    parent: {
      badgeId: "PANDUAN UNTUK PEMILIK ANJING & KUCING",
      badgeEn: "FOR DOG & CAT PARENTS",
      titleId: "Ekosistem Lengkap dari Mangkuk Makan Harian hingga Klinik, Salon & Pengiriman Cepat sisPet.id",
      titleEn: "One Trusted Standard Across Your Pet's Bowl, Litter Box, Grooming Spa & Veterinary Care",
      bodyId: "Sebagai pemilik hewan, Anda memperoleh kesinambungan kualitas di setiap titik perawatan: nutrisi harian DAZZLE selaras dengan pasir kucing rendah debu, suplemen Clinical/Botanical, perawatan kulit pH netral di salon IruKa, hingga pemesanan resmi melalui sisPet.id dan mall.sisTV.id.",
      bodyEn: "As a pet parent, every touchpoint works together seamlessly: DAZZLE's cleanroom daily diets pair naturally with low-dust cat litters, Clinical/Botanical supplements, dermal-safe IruKa salon spas, and convenient home delivery via sisPet.id and mall.sisTV.id.",
      ctaId: "Pilih Formula DAZZLE untuk Hewan Saya →",
      ctaEn: "Choose My Pet's DAZZLE Formula →",
      href: "./shop.html"
    },
    clinic: {
      badgeId: "PANDUAN UNTUK KLINIK HEWAN & PRAKTISI VETERINER",
      badgeEn: "FOR VETERINARY CLINICS & HOSPITALS",
      titleId: "Sinergi Nutrisi Fungsional DAZZLE + Vaksin, Diagnostik POC & Dukungan Medis sistar-medix",
      titleEn: "Integrating DAZZLE Functional Nutrition with POC Diagnostics, Vaccines & sistar-medix Synergy",
      bodyId: "Klinik dokter hewan dapat menggabungkan sudut nutrisi fungsional (DAZZLE FLUTD pH 6,2–6,4, Soft Tear Stains rendah IgE, Soft Bronchi Luteolin, dan Clinical Edition) bersama pengadaan perangkat diagnostik cepat dan solusi medis dari sistar-medix dalam satu kemitraan.",
      bodyEn: "Veterinary clinics can combine condition-targeted nutrition (DAZZLE FLUTD pH 6.2–6.4, low-kDa Soft Tear Stains, Soft Bronchi Luteolin, and Clinical Edition) with rapid POC diagnostics and medical supply coordination via sistar-medix.",
      ctaId: "Pelajari Kemitraan Klinik & Vet Corner →",
      ctaEn: "Explore Veterinary Clinic Partnership →",
      href: "./b2b-partnership.html"
    },
    retail: {
      badgeId: "PANDUAN UNTUK PET SHOP, SALON GROOMING & DISTRIBUTOR",
      badgeEn: "FOR PET SHOPS, GROOMING SALONS & DISTRIBUTORS",
      titleId: "Pengadaan Multi-Kategori Satu Pintu + Dukungan Penjualan O2O sisCart & Volume-Wise AI Deal",
      titleEn: "One-Stop Multi-Category Assortment + sisCart O2O Traffic & Volume-Wise AI Commercial Deals",
      bodyId: "Tingkatkan nilai belanja pelanggan toko & salon Anda dengan memadukan pakan Korea bermargin sehat (DAZZLE, Scarlett, Forever-Young, CA KOREA), pasir kucing, med-shampoo Ayurvedic, serta halaman toko digital sisCart yang meneruskan pesanan konsumen sekitar ke WhatsApp toko Anda.",
      bodyEn: "Grow store and salon basket size by combining margin-protected Korean nutrition (DAZZLE, Scarlett, Forever-Young, CA KOREA), litters, Ayurvedic med-shampoos, and a sisCart O2O shop page that routes nearby pet-parent orders to your WhatsApp.",
      ctaId: "Buka Program Partnership & Volume Deal →",
      ctaEn: "Open Partnership & Volume Deal Desk →",
      href: "./b2b-partnership.html"
    },
    dev: {
      badgeId: "PANDUAN UNTUK MITRA PENGEMBANGAN AI, PET-TECH & ODM",
      badgeEn: "FOR AI, PET-TECH, CREATOR & ODM CO-DEVELOPERS",
      titleId: "Kolaborasi Pembuatan Brand Sendiri (ODM Korea), Edisi Selebritas mall.sisTV.id & Teknologi AI",
      titleEn: "Turnkey Korean ODM Manufacturing, Celebrity/Creator Editions (mall.sisTV.id) & AI Co-Development",
      bodyId: "Didukung R&D Center, kapabilitas IT internal, dan pabrik mitra HACCP Korea, sisPet Inc. memfasilitasi pembuatan produk Private-Label ODM bagi jaringan ritel, komunitas, maupun kolaborasi selebritas/influencer (model bagi hasil terintegrasi di sisPet.id & mall.sisTV.id).",
      bodyEn: "Backed by our R&D Center, in-house IT engineering, and Korean HACCP manufacturing lines, sisPet Inc. co-develops turnkey Private-Label ODM lines for retail groups, communities, and celebrity/influencer storefronts on sisPet.id & mall.sisTV.id.",
      ctaId: "Diskusikan Proyek ODM / AI Bersama Kami →",
      ctaEn: "Discuss ODM / AI Co-Development →",
      href: "./contact-us.html"
    }
  };

  var activeCatGroup = "all";
  var activeRoleKey  = "parent";

  function renderCategoryGrid() {
    var grid = document.getElementById("dzr-sol-grid-mount");
    if (!grid || !window.DZR) return;
    var tx = DZR.tx;

    var items = CATEGORIES_9.filter(function (c) {
      return (activeCatGroup === "all") || (c.group === activeCatGroup);
    });

    grid.innerHTML = items.map(function (c) {
      return (
        '<article class="dzr-sol-card">' +
          '<div>' +
            '<div class="dzr-sol-thumb">' +
              '<span class="dzr-sol-code">' + c.code + '</span>' +
              '<img src="' + c.img + '" data-dzr-zoom="' + c.img + '" alt="' + tx(c.titleId, c.titleEn) + '" loading="lazy">' +
            '</div>' +
            '<div class="dzr-sol-body">' +
              '<div>' +
                '<h3 class="dzr-h3" style="font-size:19px;">' + tx(c.titleId, c.titleEn) + '</h3>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0;">' + tx(c.descId, c.descEn) + '</p>' +
              '</div>' +
              '<div class="dzr-sol-mech">' +
                '<strong>🔬 ' + tx(c.mechTitleId, c.mechTitleEn) + '</strong>' +
                '<span>' + tx(c.mechId, c.mechEn) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    document.querySelectorAll("[data-dzr-sgrp]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-sgrp") === activeCatGroup);
    });
    DZR.bindZoom(grid);
  }

  function renderRoleAdvisor() {
    var box = document.getElementById("dzr-role-output");
    if (!box || !window.DZR) return;
    var tx = DZR.tx;
    var r  = ROLE_GUIDES[activeRoleKey] || ROLE_GUIDES.parent;

    box.innerHTML =
      '<span class="dzr-eyebrow is-orange" style="margin-bottom:10px;">' + tx(r.badgeId, r.badgeEn) + '</span>' +
      '<h3 class="dzr-h3" style="font-size:22px;">' + tx(r.titleId, r.titleEn) + '</h3>' +
      '<p class="dzr-prose" style="margin-bottom:20px;">' + tx(r.bodyId, r.bodyEn) + '</p>' +
      '<a class="dzr-btn dzr-btn-primary" href="' + r.href + '">' + tx(r.ctaId, r.ctaEn) + '</a>';

    document.querySelectorAll("[data-dzr-role]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-role") === activeRoleKey);
    });
  }

  function renderSolutionsPage() {
    var root = document.getElementById("dzr-solutions-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var rootGalleryHtml = ROOT_SOLUTION_VISUALS.map(function (src, idx) {
      return (
        '<div class="dzr-root-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="sisPet Corporate Healthcare Visual ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK ANCHOR JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SOLUSI &amp; PET-TECH:", "SOLUTIONS &amp; AI:") + '</span>' +
        '<a href="#sol-9cats">' + tx("01. 9 Kategori Kesehatan Hewan &amp; Sains", "01. 9 Pet Healthcare Categories &amp; Science") + '</a>' +
        '<a href="#sol-6features">' + tx("02. 6 Kapabilitas Inti (AI • Pet-Tech • ODM)", "02. 6 Core Pillars (AI • Pet-Tech • ODM)") + '</a>' +
        '<a href="#sol-medix">' + tx("03. Sinergi Medis sistar-medix &amp; R&amp;D", "03. sistar-medix Medical &amp; R&amp;D Synergy") + '</a>' +
        '<a href="#sol-advisor">' + tx("04. Panduan Solusi sesuai Peran Anda", "04. Tailored Guide by Your Role") + '</a>' +
      '</div></div>' +

      /* HERO: 3-TAB ECOSYSTEM NAV + HEALTHCARE & PET-TECH OVERVIEW (s10-09) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-eco-suite-nav" aria-label="sisPet Ecosystem Pages">' +
            '<a href="./sistar-brands.html">' + tx("1. Portofolio 9 Brand sisPet", "1. 9-Brand Portfolio") + '</a>' +
            '<a class="is-current" href="./pettech-solutions.html">' + tx("2. Kategori Veteriner, AI &amp; Pet-Tech", "2. Vet, AI &amp; Pet-Tech Solutions") + '</a>' +
            '<a href="./vision-mission.html">' + tx("3. 20 Thn Milestone &amp; Platform O2O", "3. 20-Yr Milestones &amp; O2O Platforms") + '</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("CAKUPAN EKOSISTEM KESEHATAN HEWAN • NUTRISI • DIAGNOSTIK • AI PET-TECH", "FULL-SPECTRUM PET HEALTHCARE • NUTRITION • DIAGNOSTICS • AI PET-TECH") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Melampaui Sekadar Pakan: 9 Kategori Kesehatan Hewan, Sinergi Medis sistar-medix &amp; Inovasi AI Pet-Tech",
                  "Beyond the Food Bowl: 9 Pet Healthcare Categories, sistar-medix Clinical Synergy &amp; AI Pet-Tech"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Mengacu pada model ekosistem kesehatan hewan terintegrasi global (seperti Mars Petcare yang memadukan nutrisi dengan diagnostik veteriner &amp; teknologi data), sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menghubungkan pakan ruang bersih Korea dengan vaksin, perangkat diagnostik klinik, sanitasi rumah, serta platform AI O2O.",
                  "Benchmarked against integrated global animal-health models (such as Mars Petcare's union of daily nutrition, veterinary diagnostics, and connected data), sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia bridge cleanroom Korean pet food with vaccines, point-of-care diagnostics, indoor hygiene, and AI-enabled O2O platforms."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#sol-9cats">' + tx("Jelajahi 9 Kategori &amp; Mekanisme Ilmiah ↓", "Explore 9 Categories &amp; Scientific Specs ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="' + cfg.domains.medix + '" target="_blank" rel="noopener">' + tx("Lihat Divisi Medis sistar-medix ↗", "Visit sistar-medix Healthcare Hub ↗") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s10/s10-09-sistar-fair-ai-o2o-commerce-dark.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-09-sistar-fair-ai-o2o-commerce-dark.jpg" alt="sisPet AI Pet-Tech Diagnostics and Multi-Category Healthcare Architecture">' +
              '<div class="dzr-visual-caption">' +
                '<strong>9 HEALTHCARE CATEGORIES × AI PET-TECH</strong>' +
                '<span>' + tx("Vaccines • Diagnostics • Petfood • Nutrients • Hygiene • Litters • Pet-Tech • AI", "Vaccines • Diagnostics • Petfood • Nutrients • Hygiene • Litters • Pet-Tech • AI") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: FILTERABLE 9-CATEGORY HEALTHCARE & SCIENTIFIC MECHANISM MATRIX */
      '<section id="sol-9cats" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("MATRIKS 9 KATEGORI PRODUK &amp; MEKANISME ILMIAH", "9-CATEGORY PRODUCT &amp; SCIENTIFIC MECHANISM MATRIX") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Standar Sains di Setiap Lini: Dari Rantai Dingin Vaksin &amp; Biomarker hingga Nutrisi &amp; AI", "Scientific Rigor Across Every Category: From Cold-Chain Biologics to Cleanroom Diets &amp; AI") +
          '</h2>' +

          '<div class="dzr-sol-filters" role="tablist">' +
            '<button type="button" class="dzr-sol-fbtn is-active" data-dzr-sgrp="all">' + tx("Semua Kategori (9)", "All Categories (9)") + '</button>' +
            '<button type="button" class="dzr-sol-fbtn" data-dzr-sgrp="medical">🩺 ' + tx("Vaksin &amp; Diagnostik Klinik (2)", "Vaccines &amp; Diagnostics (2)") + '</button>' +
            '<button type="button" class="dzr-sol-fbtn" data-dzr-sgrp="nutrition">🥣 ' + tx("Petfood &amp; Suplemen Nutrisi (2)", "Petfood &amp; Nutrients (2)") + '</button>' +
            '<button type="button" class="dzr-sol-fbtn" data-dzr-sgrp="living">🏠 ' + tx("Higienitas, Pasir &amp; Spa Grooming (3)", "Hygiene, Litters &amp; Grooming (3)") + '</button>' +
            '<button type="button" class="dzr-sol-fbtn" data-dzr-sgrp="tech">🤖 ' + tx("Pet-Tech &amp; Solusi AI (2)", "Pet-Tech &amp; AI Solutions (2)") + '</button>' +
          '</div>' +

          '<div class="dzr-sol-grid" id="dzr-sol-grid-mount"></div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: 6 CORE COMPETENCIES OF SISPET INC. (*SC) & PT. SISTAR INDONESIA */
      '<section id="sol-6features" class="dzr-section is-deep">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("6 PILAR KOMPETENSI INTI SISPET INC. (*SC)", "6 CORE COMPETENCY PILLARS OF SISPET INC. (*SC)") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Menggabungkan Kecerdasan Buatan (AI), Rekayasa Manufaktur ODM Korea &amp; Jaringan Tri-Channel Nasional", "Uniting Artificial Intelligence, Turnkey Korean ODM Engineering &amp; Tri-Channel Field Execution") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:32px;">' +
            '<div class="dzr-cap-card"><small>FEATURE 01 • ARTIFICIAL INTELLIGENCE</small><h3>AI Precision Matching</h3><p>' + tx("Pencocokan nutrisi berbasis usia, ras, berat metabolik, dan sensitivitas organ bagi pemilik hewan serta perencanaan stok cerdas berbasis data untuk toko mitra.", "Profile-based nutritional matching for pet parents paired with intelligent assortment and demand forecasting for retail and clinic partners.") + '</p></div>' +
            '<div class="dzr-cap-card"><small>FEATURE 02 • CONNECTED HARDWARE &amp; APP</small><h3>Pet-Tech Integration</h3><p>' + tx("Menghubungkan perangkat pemberian pakan/hidrasi terukur, platform e-learning sertifikasi groomer IruKa, dan aplikasi layanan kesehatan hewan.", "Connecting precision feeding and hydration hardware, digital groomer certification e-learning, and O2O veterinary/salon booking workflows.") + '</p></div>' +
            '<div class="dzr-cap-card"><small>FEATURE 03 • AI COMMERCE &amp; TRADING</small><h3>Volume-Wise Deal on AI Commerce</h3><p>' + tx("Sistem perdagangan B2B berbasis volume (sisMarket.id) &amp; sisCart O2O yang memberi nilai rabat berjenjang transparan sambil melindungi harga eceran (SRP).", "Tiered volume-based B2B trading via sisMarket.id and sisCart O2O shop pages—unlocking transparent volume value while safeguarding retail SRP.") + '</p></div>' +
            '<div class="dzr-cap-card"><small>FEATURE 04 • CROSS-BORDER CORRIDOR</small><h3>Global Presence (KR • ID • ASEAN)</h3><p>' + tx("Jembatan langsung antara fasilitas manufaktur &amp; R&amp;D Korea Selatan dengan distribusi multi-kota di Indonesia serta jaringan mitra Asia Tenggara.", "Direct operational bridge linking South Korean cleanroom plants and R&amp;D labs with nationwide Indonesian distribution and regional ASEAN hubs.") + '</p></div>' +
            '<div class="dzr-cap-card"><small>FEATURE 05 • TURNKEY FORMULATION</small><h3>Korean ODM Manufacturing</h3><p>' + tx("Pengembangan produk merek sendiri (Private-Label ODM) dari pemilihan resep, cetakan kibble 5mm–13mm, desain kemasan NO AIR-HOLE, hingga registrasi impor.", "End-to-end Private-Label ODM development—from custom formulation and 5mm–13mm kibble tooling to high-barrier packaging and import licensing.") + '</p></div>' +
            '<div class="dzr-cap-card"><small>FEATURE 06 • TRI-CHANNEL EXECUTION</small><h3>Pet Shop • Pet Clinic • Pet Salon</h3><p>' + tx("Program khusus untuk ketiga kanal fisik utama: paket sampel 70g/50g untuk pet shop, protokol klinis untuk dokter hewan, dan paket spa/bulk untuk salon grooming.", "Dedicated field programs tailored to specialty pet boutiques, veterinary hospitals/Vet Corners, and professional grooming salons.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: SISTAR-MEDIX MEDICAL SYNERGY & SISLAB GOVERNANCE (s2-01) */
      '<section id="sol-medix" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-01-veterinary-nutrition-lab-hero.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-01-veterinary-nutrition-lab-hero.jpg" alt="sistar-medix and sisLab Clinical Healthcare Synergy" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>SISTAR-MEDIX × SISLAB R&amp;D GOVERNANCE</strong>' +
                '<span>' + tx("Standar Tata Kelola Medis yang Diterapkan pada Kesehatan Hewan Kesayangan", "Medical-Grade Governance Applied to Companion-Animal Healthcare") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("SINERGI KORPORAT • SISTAR-MEDIX.SISTARCOMPANY.COM", "CORPORATE HEALTHCARE SYNERGY • SISTAR-MEDIX.SISTARCOMPANY.COM") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Diperkuat oleh Disiplin Medis sistar-medix: Tata Kelola Kesehatan yang Lebih Ketat bagi Hewan Anda",
                  "Reinforced by sistar-medix Medical Discipline: Bringing Healthcare Governance to Everyday Pet Care"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Di dalam grup *SC (sistarcompany.com), sisPet bekerja berdampingan dengan sistar-medix—divisi solusi medis &amp; diagnostik kesehatan grup. Kedekatan dengan dunia diagnostik klinis, rantai dingin biologis, dan kepatuhan regulasi kesehatan membentuk budaya kualitas kami saat mengaudit setiap batch, COA, dan klaim nutrisi DAZZLE.",
                  "Within *SC (sistarcompany.com), sisPet operates alongside sistar-medix—the group's medical and diagnostic healthcare pillar. That daily proximity to clinical diagnostics, cold-chain quality control, and regulatory compliance shapes how we audit batch COAs and nutritional standards across DAZZLE."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="' + cfg.domains.medix + '" target="_blank" rel="noopener">' + tx("Kunjungi sistar-medix.sistarcompany.com ↗", "Explore sistar-medix.sistarcompany.com ↗") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="' + cfg.domains.sistar + '" target="_blank" rel="noopener">' + tx("Profil Grup sistarcompany.com ↗", "Group Hub sistarcompany.com ↗") + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: INTERACTIVE ROLE-BASED SOLUTION ADVISOR + ROOT CORPORATE VISUAL GALLERY */
      '<section id="sol-advisor" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-sol-advisor" style="margin-bottom:52px;">' +
            '<span class="dzr-eyebrow">' + tx("NAVIGATOR SOLUSI INTERAKTIF", "INTERACTIVE ECOSYSTEM NAVIGATOR") + '</span>' +
            '<h2 class="dzr-h2" style="font-size:clamp(24px,2.6vw,32px);">' +
              tx("Pilih Peran Anda untuk Melihat Cara Memanfaatkan Ekosistem sisPet &amp; DAZZLE", "Select Your Role to See How the sisPet &amp; DAZZLE Ecosystem Serves You") +
            '</h2>' +

            '<div class="dzr-role-tabs" role="tablist">' +
              '<button type="button" class="dzr-role-btn is-active" data-dzr-role="parent">🐾 ' + tx("Pemilik Anjing &amp; Kucing", "Dog &amp; Cat Parent") + '</button>' +
              '<button type="button" class="dzr-role-btn" data-dzr-role="clinic">🩺 ' + tx("Klinik &amp; Dokter Hewan", "Vet Clinic / Hospital") + '</button>' +
              '<button type="button" class="dzr-role-btn" data-dzr-role="retail">🏪 ' + tx("Pet Shop, Salon &amp; Distributor", "Pet Shop, Salon &amp; Distributor") + '</button>' +
              '<button type="button" class="dzr-role-btn" data-dzr-role="dev">🤖 ' + tx("Mitra ODM, Influencer &amp; AI", "ODM, Creator &amp; AI Partner") + '</button>' +
            '</div>' +

            '<div id="dzr-role-output" style="background:var(--dzr-bg-porcelain);border:1px solid var(--dzr-border);border-radius:18px;padding:26px 28px;"></div>' +
          '</div>' +

          (ROOT_SOLUTION_VISUALS.length > 0
            ? '<div style="margin-bottom:44px;">' +
                '<span class="dzr-eyebrow">' + tx("GALERI VISUAL SOLUSI &amp; LABORATORIUM SISPET", "SISPET CORPORATE &amp; HEALTHCARE VISUAL ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Dokumentasi Visual Ekosistem sisPet (Klik Gambar untuk Memperbesar)", "sisPet Multi-Category Healthcare Visuals (Click Any Image to Zoom)") + '</h3>' +
                '<div class="dzr-root-gallery" style="margin-top:18px;">' + rootGalleryHtml + '</div>' +
              '</div>'
            : '') +

          '<div class="dzr-actions">' +
            '<a class="dzr-btn dzr-btn-primary" href="./vision-mission.html">' + tx("Lanjut ke Tahap 3: 20 Tahun Milestone &amp; Ekosistem O2O →", "Next: 20-Year Milestones &amp; O2O Platforms →") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./shop.html">' + tx("Kembali ke 5 Produk DAZZLE →", "Browse 5 DAZZLE Products →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-sgrp]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCatGroup = btn.getAttribute("data-dzr-sgrp") || "all";
        renderCategoryGrid();
      });
    });

    root.querySelectorAll("[data-dzr-role]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeRoleKey = btn.getAttribute("data-dzr-role") || "parent";
        renderRoleAdvisor();
      });
    });

    renderCategoryGrid();
    renderRoleAdvisor();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderSolutionsPage();
      if (window.DZR) DZR.onLangChange(renderSolutionsPage);
    });
  } else {
    renderSolutionsPage();
    if (window.DZR) DZR.onLangChange(renderSolutionsPage);
  }
})();