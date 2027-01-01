/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 5/20 — Facility Capabilities, Raw-Ingredient Purity & Quality Verification
   Target Pages: manufacturing-ingredients.html, introduction.html (& id__ routes)
   ========================================================================== */
(function () {
  "use strict";

  var FACILITY_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0050.jpg", "./storage/img_0051.png", "./storage/img_0052.jpg", "./storage/img_0053.png", "./storage/img_0054.png", "./storage/img_0055.png", "./storage/img_0056.png", "./storage/img_0058.png", "./storage/img_0017.png", "./storage/img_0025.jpg", "./storage/img_0026.jpg", "./storage/img_0027.jpg", "./storage/img_0028.jpg", "./storage/img_0029.jpg", "./storage/img_0030.jpg", "./storage/img_0031.jpg", "./storage/img_0032.jpg"];

  var PACK_MODES = {
    trial: {
      badgeId: "FORMAT 01 • SACHET UJI COBA SATU PORSI (70G DRY / 40G SOFT)",
      badgeEn: "FORMAT 01 • SINGLE-SERVE TRIAL SACHET (70G DRY / 40G SOFT)",
      titleId: "Segel Aluminium Kedap untuk Uji Palatabilitas Pertama di Rumah",
      titleEn: "High-Barrier Foil Sachets for First-Meal Palatability Testing at Home",
      descId: "Setiap sachet 70g (sekitar porsi 1 hari penuh kucing dewasa 4 kg atau 2 kali makan anjing toy) dan 40g (Soft Hand-Cook) dikemas rapat menggunakan film penghalang oksigen & uap air tanpa lubang udara. Pemilik hewan dapat membuktikan langsung respons nafsu makan terhadap DAZZLE PREMIX 99,15% dan kepadatan feses dalam 48 jam sebelum membeli kemasan besar.",
      descEn: "Each 70g dry sachet (roughly a full day's meals for a 4 kg indoor cat or two toy-dog meals) and 40g soft pack is heat-sealed in oxygen- and moisture-barrier foil. Pet parents can verify 99.15% DAZZLE PREMIX appetite response and 48-hour stool firmness at home before opening a larger bag.",
      specsId: [
        "Lapisan Pelindung: Film multi-lapis PET / Aluminium Foil / Food-Grade PE tanpa lubang jarum.",
        "Target Aktivitas Air (Aw): Kibble kering dijaga pada Aw rendah (< 0,60) guna menghambat pertumbuhan jamur di iklim tropis.",
        "Manfaat Pemilik Hewan: Praktis dibawa bepergian dan membantu mengurangi risiko pakan terbuang bagi hewan pemilih."
      ],
      specsEn: [
        "Barrier Structure: Multi-layer PET / Aluminum Foil / Food-Grade PE built without pin-holes.",
        "Water-Activity Target (Aw): Dry kibble maintained at low Aw (< 0.60) to discourage tropical mold growth.",
        "Pet-Parent Benefit: Travel-friendly portioning and low-risk taste testing for picky pets."
      ]
    },
    retail: {
      badgeId: "FORMAT 02 • KEMASAN RUMAH TANGGA (1,50 KG ZIPPER & 800G [200G×4] SOFT)",
      badgeEn: "FORMAT 02 • HOUSEHOLD RETAIL (1.50 KG TOP-ZIPPER & 800G [200G×4] SOFT)",
      titleId: "Teknologi NO AIR-HOLE Top-Zipper & 4 Pouch Dalam @200g untuk Iklim Tropis Indonesia",
      titleEn: "NO AIR-HOLE Resealable Zipper & 4×200g Inner Pouches Built for Tropical Homes",
      descId: "Di Indonesia dengan kelembapan relatif 75–90%, kantong pakan biasa yang diberi lubang jarum mikro mudah kemasukan udara lembap, semut, dan kutu—mempercepat ketengikan minyak kibble. Kemasan 1,50 Kg DAZZLE memakai konstruksi NO AIR-HOLE dengan ritsleting kedap berulang, sedangkan varian Soft 800g dibagi menjadi 4 pouch kedap @200g agar pouch yang belum dibuka tetap segar dari pabrik.",
      descEn: "In Indonesia's 75–90% relative humidity, conventional bags punctured with micro air-holes readily draw in damp air, ants, and storage mites—accelerating lipid rancidity. DAZZLE's 1.50 Kg pouch uses a NO AIR-HOLE barrier with a resealable top zipper, while the 800g Soft box divides into four sealed 200g inner pouches so unopened portions stay fresh.",
      specsId: [
        "4-Lapis Laminasi: Matte OPP + Aluminium/Metallized Barrier + Nylon tahan tusuk + LLDPE food-grade.",
        "Antioksidan Alami: Dilindungi tokoferol campuran (Vitamin E alami) & ekstrak rosemary—tanpa BHA/BHT.",
        "Target Masa Simpan: 18 bulan dalam kondisi tersegel sejak tanggal produksi di Korea."
      ],
      specsEn: [
        "4-Layer Laminate: Matte OPP + Aluminum/Metallized Barrier + Puncture-resistant Nylon + Food-grade LLDPE.",
        "Natural Stabilization: Preserved with mixed tocopherols (Vitamin E) & rosemary extract—free from BHA/BHT.",
        "Sealed Shelf-Life Target: 18 months from the Korean production date under cool, dry storage."
      ]
    },
    bulk: {
      badgeId: "FORMAT 03 • SAK MULTI-HEWAN & BREEDER (15,00 KG KATUP UDARA SATU ARAH)",
      badgeEn: "FORMAT 03 • MULTI-PET & BREEDER SACK (15.00 KG ONE-WAY DEGASSING VALVE)",
      titleId: "Katup Satu Arah Presisi (One-Way Degassing Valve) Tanpa Lubang Jarum",
      titleEn: "Precision One-Way Degassing Valve Limiting Back-Flow of Humid Tropical Air",
      descId: "Karung besar 15–20 kg merek konvensional umumnya dilubangi jarum agar dapat ditumpuk rata di palet—sehingga bagian bawah karung kerap menjadi lembap di minggu ke-3. Sak 15,00 Kg DAZZLE menerapkan katup satu arah seperti kemasan biji kopi spesialti: udara internal berlebih dapat keluar saat penumpukan, sementara uap air tropis, oksigen luar, dan serangga tertahan di luar.",
      descEn: "Conventional 15–20 kg bulk sacks are commonly pin-perforated so pallets stack flat—allowing humid air to reach the lower third of the bag over several weeks. DAZZLE's 15.00 Kg sack integrates a coffee-grade one-way degassing valve: excess internal air vents during stacking while external humidity, oxygen, and insects are kept out.",
      specsId: [
        "Kapasitas Ideal: Rumah multi-kucing (3–6 ekor), anjing sedang-besar (15–40 kg), cattery, & hotel hewan.",
        "Stabilitas Aroma: Membantu menjaga lapisan minyak hewani 99,15% DAZZLE PREMIX tetap harum hingga dasar sak.",
        "Pengapalan Segar: Dikirim melalui jadwal produksi terencana (Fresh-Batch) dari Korea."
      ],
      specsEn: [
        "Ideal Households: Multi-cat homes (3–6 cats), medium-large dogs (15–40 kg), catteries, & boarding hotels.",
        "Aroma Retention: Helps preserve the 99.15% animal-oil DAZZLE PREMIX coating down to the bottom scoops.",
        "Fresh-Batch Logistics: Shipped on a planned fresh-production schedule from South Korea."
      ]
    }
  };

  var activePackKey = "retail";

  function detectSubView() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "").toLowerCase();
    return (seg.indexOf("introduction") !== -1) ? "intro" : "facility";
  }

  function renderPackDetail() {
    var el = document.getElementById("dzr-pack-detail-box");
    if (!el || !window.DZR) return;
    var tx   = DZR.tx;
    var item = PACK_MODES[activePackKey] || PACK_MODES.retail;
    var list = (DZR.getLang() === "en") ? item.specsEn : item.specsId;

    var liHtml = list.map(function (s) {
      return '<li>✓ ' + s + '</li>';
    }).join("");

    el.innerHTML =
      '<span class="dzr-eyebrow is-orange" style="margin-bottom:10px;">' + tx(item.badgeId, item.badgeEn) + '</span>' +
      '<h3 class="dzr-h3">' + tx(item.titleId, item.titleEn) + '</h3>' +
      '<p class="dzr-prose" style="margin-bottom:10px;">' + tx(item.descId, item.descEn) + '</p>' +
      '<ul class="dzr-spec-list">' + liHtml + '</ul>';

    document.querySelectorAll("[data-dzr-pack-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-pack-tab") === activePackKey);
    });
  }

  function renderFacilityPage() {
    var root = document.getElementById("dzr-facility-mount");
    if (!root || !window.DZR) return;
    var tx      = DZR.tx;
    var subView = detectSubView();

    var origGalleryHtml = FACILITY_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-fac-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Facility, Ingredient &amp; Certificate Archive ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK SECTION JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("FASILITAS &amp; KUALITAS:", "FACILITY &amp; QUALITY:") + '</span>' +
        '<a href="#fac-cleanroom">' + tx("01. Infrastruktur Ruang Bersih 70+ Thn", "01. 70+ Yr Cleanroom Infrastructure") + '</a>' +
        '<a href="#fac-raw-purity">' + tx("02. Kemurnian Bahan Baku (0% VBN &amp; PROTAM)", "02. Raw Purity (0% VBN &amp; PROTAM)") + '</a>' +
        '<a href="#fac-6step">' + tx("03. 6 Tahap Rekayasa Termal &amp; Vakum", "03. 6-Stage Thermal &amp; Vacuum Process") + '</a>' +
        '<a href="#fac-packaging">' + tx("04. Kemasan Tropis NO AIR-HOLE", "04. NO AIR-HOLE Tropical Barrier") + '</a>' +
        '<a href="#fac-coa-hold">' + tx("05. Test-and-Hold, COA Bulanan &amp; Karantina", "05. Test-and-Hold, Monthly COA &amp; Quarantine") + '</a>' +
        '<a href="#fac-archive">' + tx("06. Arsip Sertifikat &amp; Visual Asli", "06. Original Visual &amp; Certificate Archive") + '</a>' +
      '</div></div>' +

      /* SECTION 01: CLEANROOM FACILITY AUTHORITY HERO (s3-01) */
      '<section id="fac-cleanroom" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-fac-subnav" role="navigation">' +
            '<a href="./manufacturing-ingredients.html"' + (subView === "facility" ? ' class="is-current"' : '') + '>' + tx("Fasilitas Ruang Bersih, Bahan Baku &amp; QC", "Cleanroom Facility, Raw Purity &amp; QC") + '</a>' +
            '<a href="./introduction.html"' + (subView === "intro" ? ' class="is-current"' : '') + '>' + tx("Filosofi Pembuatan &amp; Standar Keamanan", "Craftsmanship Story &amp; Safety Charter") + '</a>' +
          '</div>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("INFRASTRUKTUR REKAYASA PANGAN KOREA • STANDAR HACCP TERTUTUP", "KOREAN FOOD-ENGINEERING INFRASTRUCTURE • CLOSED-LOOP HACCP") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Kepercayaan Dimulai dari Disiplin Ruang Bersih, Kemurnian Bahan Mentah &amp; Bukti Laboratorium",
                  "Trust Built on Cleanroom Discipline, Raw-Ingredient Purity &amp; Monthly Laboratory Proof"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Bagi pemilik anjing dan kucing, kualitas pakan ditentukan oleh kendali higienitas nyata di jalur produksi dan kemurnian bahan mentah. DAZZLE dibuat di kompleks manufaktur nutrisi modern di Korea Selatan yang didukung lebih dari tujuh dekade pengalaman penggilingan presisi dan rekayasa pangan—mengoperasikan sistem perpipaan tertutup (closed-loop HACCP), pemisahan zona tekanan udara positif, serta pengujian berkala di laboratorium terakreditasi pemerintah Korea.",
                  "For dog and cat parents, true nutritional safety is defined by cleanroom discipline inside the plant and raw-material purity. DAZZLE is produced in a modern South Korean nutritional manufacturing complex backed by more than seven decades of precision milling and food-engineering heritage—operating closed-loop HACCP pneumatic lines, positive-pressure clean zones, and regular verification through Korean government-accredited laboratories."
                ) +
              '</p>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#fac-6step">' + tx("Telusuri 6 Tahap Proses Produksi ↓", "Inspect 6-Stage Cleanroom Process ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#fac-coa-hold">' + tx("Lihat Protokol COA &amp; Karantina ↓", "View COA &amp; Quarantine Protocol ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s03/s3-01-sajo-dangjin-haccp-cleanroom.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-01-sajo-dangjin-haccp-cleanroom.jpg" alt="Korean Closed-Loop HACCP Cleanroom Pet Nutrition Facility">' +
              '<div class="dzr-visual-caption">' +
                '<strong>CLOSED-LOOP HACCP CLEANROOM INFRASTRUCTURE</strong>' +
                '<span>' + tx("70+ Tahun Warisan Rekayasa Pangan • Zona Higienis Terisolasi", "70+ Years Korean Milling &amp; Food Engineering • Isolated Clean Zones") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 4 FACILITY COMPETENCE METRIC BOXES */
          '<div class="dzr-grid-4" style="margin-top:52px;">' +
            '<div class="dzr-kpi-box"><small>' + tx("WARISAN REKAYASA PANGAN", "ENGINEERING HERITAGE") + '</small><strong>70+ Tahun</strong><span>' + tx("Infrastruktur penggilingan &amp; formulasi presisi Korea", "Korean precision milling &amp; feed formulation mastery") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("KESEGARAN BAHAN PROTEIN", "PROTEIN FRESHNESS GATE") + '</small><strong>0% VBN</strong><span>' + tx("Target kesegaran nitrogen &amp; cerna pepsin &gt;85%", "Freshness target &amp; &gt;85% pepsin digestibility benchmark") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("VERIFIKASI LABORATORIUM", "ACCREDITED LAB AUDIT") + '</small><strong>COA Bulanan</strong><span>' + tx("Uji rutin lembaga terakreditasi pemerintah Korea", "Monthly Korean government-accredited COA testing") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("ARSIP SAMPEL RETENSI", "LOT RETENTION VAULT") + '</small><strong>24 Bulan</strong><span>' + tx("Ketertelusuran kode lot &amp; penyimpanan sampel batch", "Batch-code traceability &amp; retained lot reference samples") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: RAW-INGREDIENT ANALYTICAL SPECIFICATIONS & 5-ZERO CLEAN LABEL (s3-02) */
      '<section id="fac-raw-purity" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:56px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s03/s3-02-nir-spectrometer-raw-intake.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-02-nir-spectrometer-raw-intake.jpg" alt="NIR Near-Infrared Spectrometer &amp; Mycotoxin Raw-Material Intake Screening" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>GERBANG SELEKSI BAHAN BAKU • SPEKTROMETRI NIR</strong>' +
                '<span>' + tx("Skrining Mikotoksin • Bilangan Peroksida (POV) • Kadar Abu &amp; VBN", "Mycotoxin Screening • Peroxide Value (POV) • Ash &amp; VBN Assay") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("STANDAR ANALITIK BAHAN BAKU KOREA", "RAW-INGREDIENT ANALYTICAL GATES") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Setiap Lot Bahan Baku Diuji Spektrometri NIR, Mikotoksin &amp; Kesegaran Lemak Sebelum Masuk Silo",
                  "Incoming Ingredient Lots Screened via NIR Spectroscopy, Mycotoxin &amp; Lipid Oxidation Gates"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Kualitas pakan bergantung langsung pada kemurnian bahan mentahnya. Sebelum masuk ke jalur pencampuran, bahan hewani dan biji-bijian dipindai menggunakan Near-Infrared (NIR) Spectrometer untuk memeriksa profil protein, kelembapan, dan kadar abu mineral terhadap batas spesifikasi penerimaan.",
                  "Finished pet nutrition reflects the purity of its raw inputs. Prior to batching, incoming animal proteins and grains are scanned via Near-Infrared (NIR) Spectroscopy to check crude protein, moisture, and mineral ash profiles against intake specifications."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Secara bersamaan, laboratorium kualitas melakukan skrining racun jamur (mikotoksin seperti aflatoksin &amp; okratoksin), bilangan asam &amp; peroksida (AV/POV) untuk menjaga kesegaran minyak, serta Volatile Basic Nitrogen (VBN) untuk memastikan bahan protein hewani tidak mengalami pembusukan. Nilai pada tabel berikut mencerminkan target spesifikasi analitik bahan baku standar produksi.",
                  "In parallel, quality laboratories screen for major mycotoxin classes (such as aflatoxins and ochratoxins), Acid Value and Peroxide Value (AV/POV) to guard lipid freshness, and Volatile Basic Nitrogen (VBN) to verify animal-protein integrity. Figures in the table below represent standard raw-material analytical targets."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          /* RAW MATERIAL SPECIFICATION BENCHMARK TABLE */
          '<div class="dzr-table-wrap">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Kelompok Bahan Baku Inti", "Core Raw-Material Stream") + '</th>' +
                '<th>' + tx("Parameter Kemurnian &amp; Target Analitik", "Purity Benchmark &amp; Analytical Target") + '</th>' +
                '<th>' + tx("Manfaat Fisiologis bagi Anjing &amp; Kucing Anda", "Physiological Benefit for Your Dog or Cat") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr>' +
                  '<td><strong>' + tx("Tepung Unggas Murni Korea (Low-Ash Poultry)", "High-Purity Korean Low-Ash Poultry Meal") + '</strong></td>' +
                  '<td class="dzr-mono">CP &gt; 63–67% • Ash &lt; 15%<br>Target 0% VBN • Pepsin &gt; 85%</td>' +
                  '<td>' + tx("Kadar abu tulang yang rendah mendukung keseimbangan Kalsium:Fosfor ginjal &amp; saluran kemih, sedangkan daya cerna pepsin tinggi mengurangi sisa protein tak tercerna.", "Controlled bone-ash supports renal and urinary mineral balance, while high pepsin digestibility leaves less undigested residue in the hindgut.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Kompleks Asam Amino Fermentasi (PROTAM)", "Fermented Amino-Acid Complex (PROTAM)") + '</strong></td>' +
                  '<td class="dzr-mono">CP &gt; 70% • L-Lysine &gt; 12%<br>Glutamic Acid &gt; 7%</td>' +
                  '<td>' + tx("Menyediakan asam amino bebas hasil fermentasi bersih yang mudah diserap usus halus sekaligus memberi rasa gurih umami alami tanpa garam berlebih.", "Provides fermentation-derived free L-amino acids for efficient small-intestinal uptake and natural savory umami taste without excessive salt.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Domba Australia &amp; Salmon Atlantik", "Australian Lamb &amp; Atlantic Salmon") + '</strong></td>' +
                  '<td class="dzr-mono">Pork-Free Formulation<br>Rich in EPA / DHA &amp; Heme-Fe</td>' +
                  '<td>' + tx("Sumber protein yang ramah bagi pencernaan sensitif serta kaya asam lemak Omega-3 laut untuk merawat lapisan pelindung kulit dan kilau bulu.", "Gentle protein pairing rich in marine EPA/DHA fatty acids to nourish epidermal lipid barriers and coat gloss.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Beras Putih Matang &amp; Peptida Terhidrolisis", "Gelatinized White Rice &amp; Hydrolyzed Peptides") + '</strong></td>' +
                  '<td class="dzr-mono">HTST Starch Gelatinization<br>Low-kDa Peptide Cleavage</td>' +
                  '<td>' + tx("Pati beras yang tergelatinisasi matang mendukung feses padat, sementara pemecahan peptida pada lini Soft Gen-2 membantu meminimalkan reaktivitas alergi IgE.", "Thoroughly gelatinized rice starch supports firm stool quality, while low-molecular peptide cleavage in 2nd-Gen Soft lines helps lower IgE allergy reactivity.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Fitonutrien &amp; Aktif Fungsional Terukur", "Targeted Botanical &amp; Functional Actives") + '</strong></td>' +
                  '<td class="dzr-mono">Boswellia AKBA • MSM • Taurine<br>Yucca 60% • Propolis • Pear/Dandelion</td>' +
                  '<td>' + tx("Dukungan nutrisi harian untuk sendi, jantung-retina kucing, kebersihan gusi, reduksi bau amonia feses, noda air mata, dan kenyamanan saluran napas.", "Daily nutritional care across joints, feline heart/retina, gingival hygiene, indoor ammonia odor, tear staining, and delicate airways.") + '</td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* 5-ZERO CLEAN LABEL DECLARATION */
          '<div class="dzr-zero-strip">' +
            '<div class="dzr-zero-box"><span class="dzr-zero-num">CLEAN 01</span><strong>' + tx("Formulasi Bebas Babi", "Pork-Free Formulation") + '</strong><span>' + tx("Dirancang tanpa daging, lemak, maupun turunan babi.", "Formulated without pork meal, lard, or porcine digest.") + '</span></div>' +
            '<div class="dzr-zero-box"><span class="dzr-zero-num">CLEAN 02</span><strong>' + tx("Tanpa BHA / BHT Sintetis", "No Synthetic BHA / BHT") + '</strong><span>' + tx("Distabilkan dengan tokoferol alami (Vit-E) &amp; rosemary.", "Stabilized with natural mixed tocopherols &amp; rosemary extract.") + '</span></div>' +
            '<div class="dzr-zero-box"><span class="dzr-zero-num">CLEAN 03</span><strong>' + tx("Tanpa Antibiotik Tambahan", "No Added Antibiotics") + '</strong><span>' + tx("Bebas penambahan antibiotik pemacu tumbuh maupun hormon.", "Formulated without growth-promoting antibiotics or hormones.") + '</span></div>' +
            '<div class="dzr-zero-box"><span class="dzr-zero-num">CLEAN 04</span><strong>' + tx("Tanpa Gula &amp; Pewarna Buatan", "No Added Sugar or Dyes") + '</strong><span>' + tx("Kubus lembut 18% dipanggang tanpa tambahan sirup gula.", "18%-moisture soft cubes are slow-baked without added sucrose.") + '</span></div>' +
            '<div class="dzr-zero-box"><span class="dzr-zero-num">CLEAN 05</span><strong>' + tx("Kemasan NO AIR-HOLE", "NO AIR-HOLE Packaging") + '</strong><span>' + tx("Tanpa lubang jarum mikro untuk menahan lembap tropis.", "Built without bag pin-holes to guard against tropical humidity.") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: 6-STAGE CLOSED-LOOP THERMAL, VACUUM & POST-COOLING ENGINEERING (s3-03, s3-04, s3-05, s3-06, s3-08) */
      '<section id="fac-6step" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("REKAYASA PROSES 6 TAHAP DI RUANG BERSIH", "6-STAGE CLOSED-LOOP MANUFACTURING ENGINEERING") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Bagaimana Nutrisi Sensitif Panas &amp; Probiotik Tetap Terlindungi di Setiap Butir Kibble", "How Heat-Sensitive Nutrients &amp; Synbiotics Are Protected Inside Every Kibble") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Pemanasan berlebih dapat merusak asam amino, sedangkan pematangan kurang menurunkan daya cerna pati. Jalur produksi Korea kami memisahkan tahap pematangan pati dari tahap infusi minyak vakum dan pelapisan probiotik pasca-pendinginan.",
              "Excessive thermal stress degrades delicate amino acids, while under-cooking leaves starches hard to digest. Our Korean cleanroom line separates rapid starch cooking from post-cooling vacuum oil infusion and synbiotic micro-coating."
            ) +
          '</p>' +

          '<div class="dzr-grid-2" style="margin-bottom:32px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s03/s3-03-twin-screw-extrusion-gelatinization.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-03-twin-screw-extrusion-gelatinization.jpg" alt="Twin-Screw HTST Extrusion and Dual Thermal Pathway" loading="lazy"></div>' +
                '<span class="dzr-step-badge">PROCESS 01–02 • DUAL THERMAL PATHWAY</span>' +
                '<h3 class="dzr-h3">' + tx("Ekstrusi Twin-Screw HTST (Dry) &amp; Pemanggangan Lambat Suhu Rendah (Soft 18%)", "Twin-Screw HTST Extrusion (Dry) &amp; Low-Temp Hand-Cut Baking (Soft 18%)") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Untuk kibble kering (5mm, 7mm, Segitiga Kucing), ekstruder ulir ganda High-Temperature Short-Time (HTST) mematangkan pati beras secara cepat agar mudah diurai enzim amilase sekaligus menjaga ketersediaan hayati L-Lysine. Untuk lini Soft Gen-2 (Tear Stains &amp; Bronchi), adonan peptida dipanggang perlahan pada suhu rendah dan dipotong rapi (hand-cut style) bersama gliserin nabati pangan untuk mengunci tekstur empuk ≤18% tanpa gula tambahan.",
                     "For dry formulas (5mm, 7mm, Feline Triangle), twin-screw High-Temperature Short-Time (HTST) extrusion gelatinizes rice starch rapidly for smooth amylase digestion while limiting Maillard lysine loss. For 2nd-Gen Soft lines (Tear Stains &amp; Bronchi), hydrolyzed peptide dough is slow-baked at gentle temperatures with food-grade vegetable glycerin—maintaining tender ≤18% moisture without added sugar.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s03/s3-04-rotary-vacuum-lipid-coater.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-04-rotary-vacuum-lipid-coater.jpg" alt="Rotary Vacuum Lipid Coater Infusing 99.15% Animal Oil" loading="lazy"></div>' +
                '<span class="dzr-step-badge">PROCESS 03 • ROTARY VACUUM INFUSION</span>' +
                '<h3 class="dzr-h3">' + tx("Infusi Vakum 99,15% Minyak Hewani ke Inti Pori Kibble", "Rotary Vacuum Chamber Infusing 99.15% Animal Oil Deep Into Kibble Pores") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Semprotan minyak permukaan biasa membuat dinding kantong berminyak dan lebih cepat teroksidasi. Di dalam ruang vakum berputar (Rotary Vacuum Coater), perbedaan tekanan menarik 99,15% minyak hewani murni, minyak salmon EPA/DHA, dan DAZZLE PREMIX meresap ke dalam pori-pori mikro kibble—menghasilkan rasa merata hingga ke bagian dalam butiran.",
                     "Ordinary surface fat spraying leaves oily residue on bag walls that oxidizes faster. Inside a Rotary Vacuum Coater, controlled pressure differentials draw 99.15% animal lipids, marine EPA/DHA oils, and savory DAZZLE PREMIX deep into the kibble's porous core—delivering consistent palatability throughout every bite.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s03/s3-05-post-cooling-synbiotic-microcapsule.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-05-post-cooling-synbiotic-microcapsule.jpg" alt="Post-Cooling Triple Synbiotic Micro-Coating" loading="lazy"></div>' +
                '<span class="dzr-step-badge">PROCESS 04 • POST-COOLING BIO-COATING</span>' +
                '<h3 class="dzr-h3">' + tx("Pelapisan Pasca-Pendinginan untuk Menjaga Viabilitas 3 Galur Probiotik", "Post-Cooling Application Protecting 3-Strain Synbiotic Viability") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Kultur probiotik sensitif terhadap panas ekstruder. Oleh karena itu, setelah kibble didinginkan ke suhu ruang yang terkontrol, barulah Sinbiotik Generasi ke-3 (L. paracasei, B. bifidum, B. longum), vitamin sensitif panas, dan ekstrak fitonutrien diaplikasikan secara merata.",
                     "Probiotic cultures are sensitive to extruder barrel heat. Only after kibbles cool to controlled ambient temperatures are 3rd-Generation Triple Synbiotics (L. paracasei, B. bifidum, B. longum) and heat-sensitive micronutrients evenly applied.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-grid-2" style="gap:12px;margin-bottom:20px;">' +
                  '<div class="dzr-visual-card"><img src="./storage/rebuilt_s03/s3-06-tocopherol-rosemary-lipid-shield.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-06-tocopherol-rosemary-lipid-shield.jpg" alt="Natural Tocopherol and Rosemary Antioxidant Shield" loading="lazy"></div>' +
                  '<div class="dzr-visual-card"><img src="./storage/rebuilt_s03/s3-08-xray-metal-seal-inspection.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-08-xray-metal-seal-inspection.jpg" alt="Dual X-Ray Foreign-Body Scanner and Seal Integrity Inspection" loading="lazy"></div>' +
                '</div>' +
                '<span class="dzr-step-badge">PROCESS 05–06 • ANTIOXIDANT &amp; X-RAY GATE</span>' +
                '<h3 class="dzr-h3">' + tx("Perisai Antioksidan Tokoferol Alami + Pemindaian X-Ray &amp; Integritas Segel", "Natural Tocopherol Lipid Shield + Automated X-Ray &amp; Seal Inspection") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Minyak esensial dilindungi tokoferol campuran alami &amp; rosemary terhadap oksidasi, kemudian kemasan jadi melewati detektor logam multi-frekuensi, pemindai X-Ray benda asing, serta pemeriksaan kerapatan segel sebelum dikemas ke dalam karton.",
                     "Essential lipids are protected against oxidation with natural mixed tocopherols and rosemary extract, after which finished pouches pass through metal detection, X-Ray foreign-body scanning, and seal-integrity checks.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: TROPICAL NO AIR-HOLE PACKAGING ARCHITECTURE INTERACTIVE INSPECTOR (s3-07) */
      '<section id="fac-packaging" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FISIKA PENGEMASAN IKLIM TROPIS • NO AIR-HOLE", "TROPICAL BARRIER PACKAGING PHYSICS • NO AIR-HOLE") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Dirancang Menghadapi Kelembapan 75–90% di Rumah Tangga Indonesia",
                  "Engineered for Indonesia's 75–90% Tropical Ambient Humidity"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Nutrisi berkualitas tinggi dapat menurun kesegarannya bila kemasan membiarkan uap air masuk. Klik ketiga format kemasan DAZZLE di bawah ini untuk melihat bagaimana masing-masing ukuran membantu menjaga aroma dan menahan kelembapan maupun serangga di rumah Anda.",
                  "High-purity nutrition loses freshness quickly if humid air enters the bag. Click through DAZZLE's three barrier formats below to see how each pack architecture helps lock in aroma and guard against moisture, ants, and lipid oxidation."
                ) +
              '</p>' +

              '<div class="dzr-pack-tabs" role="tablist">' +
                '<button type="button" class="dzr-pack-tab" data-dzr-pack-tab="trial">' + tx("Sachet Trial 70g / 40g", "70g / 40g Trial Sachet") + '</button>' +
                '<button type="button" class="dzr-pack-tab is-active" data-dzr-pack-tab="retail">' + tx("1,50 Kg Zipper &amp; 800g (200g×4)", "1.50 Kg Zipper &amp; 800g (200g×4)") + '</button>' +
                '<button type="button" class="dzr-pack-tab" data-dzr-pack-tab="bulk">' + tx("Sak 15,00 Kg Katup Satu Arah", "15.00 Kg One-Way Air-Valve") + '</button>' +
              '</div>' +

              '<div class="dzr-card" id="dzr-pack-detail-box"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s03/s3-07-four-layer-no-airhole-laminate.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-07-four-layer-no-airhole-laminate.jpg" alt="4-Layer Aluminum NO AIR-HOLE Tropical Barrier Cross-Section" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>4-LAYER HERMETIC BARRIER • NO PIN-HOLES</strong>' +
                '<span>' + tx("Menahan Transmisi Oksigen (OTR) &amp; Uap Air Tropis (WVTR)", "Limits Oxygen Transmission (OTR) &amp; Tropical Moisture (WVTR)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: TEST-AND-HOLD COA RELEASE, 24-MONTH RETENTION & FRESH-BATCH IMPORT (s3-09 & s3-10) */
      '<section id="fac-coa-hold" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:56px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s03/s3-09-kfia-coa-mafra-lot-archive.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-09-kfia-coa-mafra-lot-archive.jpg" alt="Accredited Monthly Lab COA Dossier, MAFRA Quarantine &amp; 24-Month Retained Lot Vault" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>POSITIVE RELEASE (TEST-AND-HOLD) &amp; 24-MO LOT ARCHIVE</strong>' +
                '<span>' + tx("COA Lembaga Terakreditasi Korea • Karantina MAFRA • CFS &amp; RCEP", "Korean Accredited Lab COA • MAFRA Health Cert • CFS &amp; RCEP") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("VERIFIKASI DOKUMEN RESMI &amp; KETERTELUSURAN BATCH", "ACCREDITED COA RELEASE &amp; EXPORT TRACEABILITY") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Prinsip Test-and-Hold, Uji COA Bulanan &amp; Kelengkapan Dokumen Karantina Resmi ke Indonesia",
                  "Test-and-Hold Release Discipline, Monthly Accredited Lab COAs &amp; Official Indonesian Import Compliance"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Mengikuti disiplin keamanan pangan modern, batch produksi ditahan hingga pemeriksaan kelembapan, parameter nutrisi utama, dan keamanan mikrobiologi memenuhi kriteria pelepasan (Positive Release). Sampel referensi dari setiap nomor lot disimpan di ruang arsip terkontrol selama 24 bulan untuk ketertelusuran kualitas.",
                  "Following modern Test-and-Hold quality governance, finished production lots are held until moisture, key guaranteed-analysis parameters, and microbiological checks pass release criteria. Reference samples from each lot code are archived for 24 months under controlled storage for full traceability."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Selain pengawasan harian di fasilitas, laporan Certificate of Analysis (COA) diperbarui secara rutin setiap bulan melalui laboratorium inspeksi pakan yang diakreditasi pemerintah Korea, dilengkapi dokumen karantina ekspor-impor resmi yang dikelola oleh PT. SISTAR Indonesia.",
                  "Alongside daily in-plant monitoring, independent Certificate of Analysis (COA) reports are updated monthly through Korean government-accredited feed inspection laboratories, paired with official export quarantine and Indonesian import permits managed by PT. SISTAR Indonesia."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          /* 4 OFFICIAL COMPLIANCE & EXPORT CREDENTIAL CARDS */
          '<div class="dzr-grid-4" style="margin-bottom:52px;">' +
            '<div class="dzr-cert-card"><small>CREDENTIAL 01 • LAB COA</small><strong>' + tx("COA Laboratorium Terakreditasi Korea", "Korean Accredited Lab COA") + '</strong><p>' + tx("Verifikasi laboratorium independen atas kadar protein kasar, lemak, serat, abu, kalsium, fosfor, kelembapan, serta parameter keamanan.", "Independent accredited lab verification of crude protein, fat, fiber, ash, calcium, phosphorus, moisture, and safety metrics.") + '</p></div>' +
            '<div class="dzr-cert-card"><small>CREDENTIAL 02 • MAFRA</small><strong>' + tx("Sertifikat Kesehatan Ekspor (Health Cert)", "MAFRA Veterinary Health Certificate") + '</strong><p>' + tx("Sertifikasi karantina veteriner pemerintah Korea Selatan untuk pengapalan resmi produk nutrisi hewan ke Republik Indonesia.", "Official veterinary export quarantine certification issued by South Korean agricultural authorities for shipment to Indonesia.") + '</p></div>' +
            '<div class="dzr-cert-card"><small>CREDENTIAL 03 • CFS &amp; RCEP</small><strong>' + tx("Certificate of Free Sale &amp; Eksportir RCEP", "Certificate of Free Sale &amp; RCEP Origin") + '</strong><p>' + tx("Menegaskan bahwa DAZZLE adalah produk kualitas pasar domestik Korea Selatan yang dijual resmi, didukung sertifikasi asal RCEP.", "Confirms DAZZLE meets domestic South Korean free-sale standards and carries RCEP Certified Exporter origin traceability.") + '</p></div>' +
            '<div class="dzr-cert-card"><small>CREDENTIAL 04 • PT. SISTAR</small><strong>' + tx("Importir Resmi &amp; Pengiriman Batch Segar", "Authorized Importer &amp; Fresh-Batch Supply") + '</strong><p>' + tx("Diimpor resmi oleh PT. SISTAR Indonesia (Bandung) dengan penjadwalan batch produksi segar dari Korea untuk menjaga sisa masa simpan.", "Officially imported by PT. SISTAR Indonesia (Bandung) on a fresh-batch schedule from South Korea to maximize remaining shelf life.") + '</p></div>' +
          '</div>' +

          /* PANORAMIC FRESH-BATCH CONTAINER DISPATCH BANNER (s3-10) */
          '<div class="dzr-visual-card">' +
            '<img src="./storage/rebuilt_s03/s3-10-fresh-batch-20ft-fcl-loading.jpg" data-dzr-zoom="./storage/rebuilt_s03/s3-10-fresh-batch-20ft-fcl-loading.jpg" alt="Fresh-Batch Korean Clean Container Loading for Direct Shipment to Jakarta Port" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>FRESH-BATCH KOREA-TO-INDONESIA CORRIDOR</strong>' +
              '<span>' + tx("Diproduksi Segar Sesuai Jadwal Tanpa Penumpukan Stok Lama — Pengiriman Langsung ke Pelabuhan Jakarta", "Produced Fresh to Schedule Without Aged Warehouse Stockpiles — Direct Corridor to Jakarta Port") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: COMPLETE PRESERVED ORIGINAL ARCHIVE GALLERY + NEXT NAVIGATION */
      '<section id="fac-archive" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ARSIP LENGKAP SERTIFIKAT, BAHAN BAKU &amp; VISUAL ASLI", "COMPLETE ORIGINAL FACILITY, INGREDIENT &amp; CERTIFICATE VISUAL ARCHIVE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Periksa Seluruh Dokumen &amp; Visual Asli Repositori DAZZLE (Klik Gambar untuk Memperbesar)", "Inspect Every Preserved Original Document &amp; Ingredient Visual (Click Any Image to Zoom)") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Seluruh gambar bahan baku, diagram proses, dan sertifikasi dari halaman asli DAZZLE ditampilkan lengkap di bawah ini agar pemilik hewan peliharaan dapat memeriksa setiap detail dengan leluasa.",
              "Every original ingredient visual, manufacturing diagram, and certification image from the DAZZLE repository is preserved below with click-to-zoom inspection."
            ) +
          '</p>' +

          (FACILITY_ORIGINAL_IMAGES.length > 0
            ? '<div class="dzr-fac-gallery" style="margin-bottom:44px;">' + origGalleryHtml + '</div>'
            : '') +

          '<div class="dzr-card" style="background:linear-gradient(135deg,#0F1E2E 0%,#10281F 100%);color:#FFFFFF;border:none;">' +
            '<div class="dzr-split" style="gap:32px;">' +
              '<div>' +
                '<span class="dzr-eyebrow" style="background:rgba(255,255,255,0.12);color:#7DD3FC;border-color:rgba(255,255,255,0.22);">' +
                  tx("LANGKAH EKSPLORASI BERIKUTNYA", "CONTINUE YOUR EXPLORATION") +
                '</span>' +
                '<h3 class="dzr-h3" style="color:#FFFFFF;font-size:24px;">' +
                  tx("Ingin Melihat Cara Kerja Biokimia Nutrisi DAZZLE di Dalam Tubuh Anjing &amp; Kucing Anda?", "Ready to Explore How DAZZLE's Nutritional Biochemistry Works Inside Your Pet?") +
                '</h3>' +
                '<p style="color:#CBD5E1;font-size:14.8px;line-height:1.76;margin:0;">' +
                  tx("Lanjutkan ke Pusat Sains &amp; Nutrisi untuk mempelajari mekanisme penyerapan peptida PEPT1, reseptor umami T1R1/T1R3, kontrol target pH urin FLUTD kucing, serta kalkulator porsi harian—atau hubungi tim nutrisi &amp; Partnership kami.", "Continue to our Nutrition Science Hub to explore PEPT1 peptide transport, T1R1/T1R3 umami taste receptors, feline FLUTD target urinary pH balance, and interactive feeding calculators—or reach our Nutrition &amp; Partnership desk.") +
                '</p>' +
              '</div>' +
              '<div class="dzr-actions" style="margin-top:0;justify-content:flex-end;">' +
                '<a class="dzr-btn dzr-btn-orange" href="./pet-food.html">' + tx("Pelajari Sains &amp; Nutrisi →", "Explore Nutrition Science →") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" style="border-color:rgba(255,255,255,0.35);color:#FFFFFF;" href="./shop.html">' + tx("Lihat 5 Produk DAZZLE →", "Browse 5 Formulas →") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" style="border-color:#7DD3FC;color:#7DD3FC;" href="./b2b-partnership.html">🤝 Partnership</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-pack-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePackKey = btn.getAttribute("data-dzr-pack-tab") || "retail";
        renderPackDetail();
      });
    });

    renderPackDetail();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderFacilityPage();
      if (window.DZR) DZR.onLangChange(renderFacilityPage);
    });
  } else {
    renderFacilityPage();
    if (window.DZR) DZR.onLangChange(renderFacilityPage);
  }
})();