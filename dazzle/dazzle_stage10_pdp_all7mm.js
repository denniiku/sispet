/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 10/20 — Technical Product Dossier #2: Dog All-Stage Lamb & Rice (7mm)
   Target Pages: product__dazzle-lamb-rice-dog-food.html & id__ counterpart
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-7 sisPet visuals (rebuilt_s07/s7-01..s7-10),
     preserved original product gallery photos, and Korean detail infographics
   ========================================================================== */
(function () {
  "use strict";

  var PDP2_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0100.png", "./storage/img_0101.jpg", "./storage/img_0102.jpg", "./storage/img_0103.jpg", "./storage/img_0077.jpg", "./storage/img_0108.jpg", "./storage/img_0109.jpg", "./storage/img_0110.jpg", "./storage/img_0111.jpg", "./storage/img_0112.jpg", "./storage/img_0113.jpg", "./storage/img_0114.jpg", "./storage/img_0115.jpg", "./storage/img_0116.jpg", "./storage/img_0117.png", "./storage/img_0118.png", "./storage/img_0119.jpg", "./storage/img_0120.png", "./storage/img_0121.png", "./storage/img_0122.jpg", "./storage/img_0123.png", "./storage/img_0124.png", "./storage/img_0017.png"];
  var PDP2_KR_INFOGRAPHICS = ["./storage/kr-detail/allstage-dog/kr_01.jpg", "./storage/kr-detail/allstage-dog/kr_02.jpg", "./storage/kr-detail/allstage-dog/kr_03.jpg", "./storage/kr-detail/allstage-dog/kr_04.jpg", "./storage/kr-detail/allstage-dog/kr_05.jpg", "./storage/kr-detail/allstage-dog/kr_06.jpg", "./storage/kr-detail/allstage-dog/kr_07.jpg", "./storage/kr-detail/allstage-dog/kr_08.jpg", "./storage/kr-detail/allstage-dog/kr_09.jpg", "./storage/kr-detail/allstage-dog/kr_10.jpg", "./storage/kr-detail/allstage-dog/kr_11.png", "./storage/kr-detail/allstage-dog/kr_12.jpg", "./storage/kr-detail/allstage-dog/kr_13.jpg", "./storage/kr-detail/allstage-dog/kr_14.jpg", "./storage/kr-detail/allstage-dog/kr_15.jpg", "./storage/kr-detail/allstage-dog/kr_16.jpg", "./storage/kr-detail/allstage-dog/kr_17.jpg", "./storage/kr-detail/allstage-dog/kr_18.jpg", "./storage/kr-detail/allstage-dog/kr_19.jpg", "./storage/kr-detail/allstage-dog/kr_20.jpg", "./storage/kr-detail/allstage-dog/kr_21.jpg", "./storage/kr-detail/allstage-dog/kr_22.jpg", "./storage/kr-detail/allstage-dog/kr_23.jpg", "./storage/kr-detail/allstage-dog/kr_24.jpg", "./storage/kr-detail/allstage-dog/kr_25.png", "./storage/kr-detail/allstage-dog/kr_26.png", "./storage/kr-detail/allstage-dog/kr_27.jpg", "./storage/kr-detail/allstage-dog/kr_28.png", "./storage/kr-detail/allstage-dog/kr_29.png", "./storage/kr-detail/allstage-dog/kr_30.jpg", "./storage/kr-detail/allstage-dog/kr_31.png", "./storage/kr-detail/allstage-dog/kr_32.png", "./storage/kr-detail/cat-allstage/kr_01.png", "./storage/kr-detail/cat-allstage/kr_02.jpg", "./storage/kr-detail/cat-allstage/kr_03.jpg", "./storage/kr-detail/cat-allstage/kr_04.jpg", "./storage/kr-detail/cat-allstage/kr_05.jpg", "./storage/kr-detail/cat-allstage/kr_06.jpg", "./storage/kr-detail/cat-allstage/kr_07.jpg", "./storage/kr-detail/cat-allstage/kr_08.jpg", "./storage/kr-detail/cat-allstage/kr_09.jpg", "./storage/kr-detail/cat-allstage/kr_10.jpg", "./storage/kr-detail/cat-allstage/kr_11.jpg", "./storage/kr-detail/cat-allstage/kr_12.jpg", "./storage/kr-detail/cat-allstage/kr_13.jpg", "./storage/kr-detail/cat-allstage/kr_14.jpg", "./storage/kr-detail/cat-allstage/kr_15.jpg", "./storage/kr-detail/cat-allstage/kr_16.jpg", "./storage/kr-detail/cat-allstage/kr_17.jpg", "./storage/kr-detail/cat-allstage/kr_18.jpg", "./storage/kr-detail/cat-allstage/kr_19.jpg", "./storage/kr-detail/cat-allstage/kr_20.jpg", "./storage/kr-detail/cat-allstage/kr_21.jpg", "./storage/kr-detail/cat-allstage/kr_22.jpg"];

  var ME_KCAL_KG   = 3360;
  var dogWeightKg  = 15.0;
  var stageMult    = 1.5;
  var dogCount     = 1;
  var selectedPack = "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch";

  function updateAllStageCalculator() {
    var out = document.getElementById("dzr-pdp2-calc-out");
    if (!out || !window.DZR) return;
    var tx  = DZR.tx;
    var res = DZR.calcRation(dogWeightKg, stageMult, ME_KCAL_KG, dogCount);

    out.innerHTML =
      '<div class="dzr-calc-stat"><small>' + tx("Estimasi Porsi / Ekor", "Est. Ration / Dog") + '</small><strong>~' + res.gramsPerPet + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Total Rumah (" + dogCount + " Anjing)", "Household Total (" + dogCount + ")") + '</small><strong>~' + res.gramsTotal + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi Pouch 1,50 Kg", "1.50 Kg Zipper Pouch") + '</small><strong>~' + res.days1500g + tx(" hari", " days") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi Sak 15,00 Kg", "15.00 Kg Air-Valve Sack") + '</small><strong>~' + res.days15kg + tx(" hari", " days") + '</strong></div>';
  }

  function syncPackSelection() {
    if (!window.DZR) return;
    var tx = DZR.tx;
    document.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-dzr-pack") === selectedPack);
    });
    var waConsumer = document.getElementById("dzr-pdp2-wa-buy");
    if (waConsumer) {
      waConsumer.setAttribute("href", DZR.waLink(tx(
        "Halo Layanan Konsumen DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan ketersediaan DAZZLE Dog All-Stage Lamb & Rice (7mm Dental & Propolis) — Kemasan Pilihan: " + selectedPack,
        "Hello DAZZLE Indonesia Consumer Care (PT. SISTAR Indonesia), I would like to inquire about DAZZLE Dog All-Stage Lamb & Rice (7mm Dental & Propolis) — Selected Pack: " + selectedPack
      )));
    }
  }

  function renderPdp2AllStage() {
    var root = document.getElementById("dzr-pdp2-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var origGalleryHtml = PDP2_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-pdp-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Dog All-Stage 7mm Original Product Photo ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var krStripHtml = PDP2_KR_INFOGRAPHICS.map(function (src, idx) {
      return '<img src="' + src + '" alt="DAZZLE Dog All-Stage Korean Official Detail Infographic ' + (idx + 1) + '" loading="lazy">';
    }).join("");

    root.innerHTML =
      /* QUICK TECHNICAL SECTION ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SPESIFIKASI FORMULA 02:", "FORMULA 02 SPECS:") + '</span>' +
        '<a href="#pdp2-dental-propolis">' + tx("01. Fisika Dental 7mm &amp; Propolis Lebah", "01. 7mm Dental Shear &amp; Bee Propolis") + '</a>' +
        '<a href="#pdp2-carnitine-bone">' + tx("02. L-Karnitin Otot &amp; Mineral Rangka Ca:P 1,10:1", "02. L-Carnitine &amp; 1.10:1 Ca:P Bone Balance") + '</a>' +
        '<a href="#pdp2-hip-multidog">' + tx("03. Sendi Panggul AKBA+MSM &amp; Rumah Multi-Anjing", "03. Hip/Stifle AKBA+MSM &amp; Multi-Dog Care") + '</a>' +
        '<a href="#pdp2-ingredients">' + tx("04. Anatomi 9 Bahan Fungsional", "04. 9-Ingredient Functional Anatomy") + '</a>' +
        '<a href="#pdp2-calc-valve">' + tx("05. Kalkulator Multi-Anjing &amp; Katup 15 Kg", "05. Multi-Dog Calculator &amp; 15 Kg Air-Valve") + '</a>' +
        '<a href="#pdp2-table-packs">' + tx("06. Tabel 3–40 Kg, Kemasan &amp; Galeri Asli", "06. 3–40 Kg Chart, Packs &amp; Original Gallery") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + ALL-STAGE 7MM TECHNICAL OVERVIEW (s7-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-pdp-switcher" aria-label="5 Formulas Switcher">' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed 5mm</a>' +
            '<a class="dzr-pdp-sw-link is-current" href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage 7mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat FLUTD 32% CP</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Tear Stains</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FORMULA KLINIS ANJING 02 • DENTAL 7,0 MM &amp; PROPOLIS • SEMUA USIA", "CANINE CLINICAL FORMULA 02 • 7.0 MM DENTAL &amp; PROPOLIS • ALL LIFE STAGES") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Dog All-Stage — Lamb &amp; Rice (Kibble Dental 7,0 mm, Propolis, L-Karnitin &amp; Ca:P 1,10:1)",
                  "DAZZLE Dog All-Stage — Lamb &amp; Rice (7.0 mm Dental Shear, Propolis, L-Carnitine &amp; 1.10:1 Ca:P)"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Dirancang di fasilitas ruang bersih HACCP Korea bagi anjing ras sedang hingga besar, anjing aktif, puppy masa pertumbuhan, dan rumah multi-anjing. Struktur berpori 7,0 mm menyapu plak lunak secara mekanis bersama flavonoid Propolis lebah, didukung L-Karnitin pengubah lemak menjadi energi otot, rasio mineral tulang presisi Ca:P 1,10:1, domba Australia Bebas Babi (28,0% CP / 31,1% DM), serta Boswellia AKBA + MSM.",
                  "Engineered in Korean closed-loop HACCP cleanrooms for medium-to-large breeds, active dogs, growing puppies, and multi-dog families. Pairs an aerated 7.0 mm dental-shear lattice and natural Bee Propolis flavonoids with L-Carnitine mitochondrial fat shuttle, orthopedic 1.10:1 Ca:P skeletal mineralization, Pork-Free Australian lamb (28.0% CP / 31.1% DM), and Boswellia AKBA + MSM hip/stifle care."
                ) +
              '</p>' +

              '<div class="dzr-breed-row">' +
                '<span class="dzr-breed-chip">Welsh Corgi &amp; Beagle</span>' +
                '<span class="dzr-breed-chip">Shiba Inu &amp; Jindo</span>' +
                '<span class="dzr-breed-chip">French Bulldog &amp; Cocker</span>' +
                '<span class="dzr-breed-chip">Border Collie &amp; Samoyed</span>' +
                '<span class="dzr-breed-chip">Golden &amp; Labrador Retriever</span>' +
                '<span class="dzr-breed-chip">' + tx("Rumah Multi-Anjing", "Multi-Dog Households") + '</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#pdp2-calc-valve">' + tx("Hitung Porsi Multi-Anjing &amp; Durasi 15 Kg ↓", "Calculate Multi-Dog Ration &amp; 15 Kg Duration ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#pdp2-table-packs">' + tx("Tabel Porsi 3–40 Kg &amp; Kemasan ↓", "3–40 Kg Feeding Table &amp; Packs ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s07/s7-01-allstage-7mm-hero-multidog.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-01-allstage-7mm-hero-multidog.jpg" alt="DAZZLE Dog All-Stage Lamb and Rice 7mm Dental Kibble for Multi-Dog Homes">' +
              '<div class="dzr-visual-caption">' +
                '<strong>7.0 MM AERATED DENTAL CRUNCH • PUPPY TO SENIOR</strong>' +
                '<span>' + tx("Sachet Uji 70g • Pouch Zipper 1,50 Kg • Sak Katup Satu Arah 15,00 Kg", "70g Trial Sachet • 1.50 Kg Top-Zipper • 15.00 Kg One-Way Air-Valve") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER RIBBON */
          '<div class="dzr-ga-ribbon">' +
            '<div class="dzr-ga-tile"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>≥ 28.0%</strong><span>31.1% Dry Matter</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>≥ 14.0%</strong><span>15.6% DM (+L-Carnitine)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Serat / Abu", "Fiber / Ash") + '</small><strong>≤ 4.5 / 9.5%</strong><span>5.0% DM Gut Transit</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Kalsium : Fosfor", "Calcium : Phos") + '</small><strong>1.10 : 1</strong><span>Ca ≥1.1% • P ≥1.0%</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Est. Energi (ME)", "Modeled ME") + '</small><strong>~3,360</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Geometri Dental", "Dental Geometry") + '</small><strong>7.0 mm</strong><span>38.5 mm² Bite Plane</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: 7.0 MM CARNASSIAL DENTAL SHEAR & BEE PROPOLIS ORAL HYGIENE (s7-02 & s7-03) */
      '<section id="pdp2-dental-propolis" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s07/s7-02-carnassial-7mm-dental-shear-model.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-02-carnassial-7mm-dental-shear-model.jpg" alt="Canine Carnassial Molar Shearing Through 7.0 mm Aerated Honeycomb Kibble" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>CARNASSIAL MOLAR SHEAR (38.5 MM² CROSS-SECTION)</strong>' +
                '<span>' + tx("Bidang Gigitan ~1,96× Lebih Lebar &amp; Volume ~2,75× dibanding Kibble 5 mm", "~1.96× Wider Bite Plane &amp; ~2.75× Volume Compared with 5 mm Kibble") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FISIKA MEKANIKA GIGI 01 • PENYAPUAN PLAK LUNAK HARIAN", "DENTAL SHEAR MECHANICS 01 • DAILY MECHANICAL PLAQUE WIPING") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengapa Matriks Berpori 7,0 mm Mendorong Gigitan Geraham Pemotong (Carnassial) sebelum Karang Gigi Mengeras",
                  "How the Aerated 7.0 mm Lattice Encourages Carnassial Molar Chewing Before Tartar Calcifies"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Bila anjing berukuran sedang atau besar diberi butiran terlalu kecil, mereka cenderung menelannya langsung tanpa mengaktifkan gigi geraham pemotong (PM4 atas dan M1 bawah)—membuat lapisan biofilm plak cepat mengeras bersama kalsium air liur menjadi karang gigi dalam 48–72 jam.",
                  "When medium and large dogs eat overly tiny pellets, they often swallow meals without engaging their carnassial shearing teeth (upper PM4 and lower M1)—allowing soft bacterial biofilm to mineralize with salivary calcium into stubborn tartar within 48–72 hours."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Kibble 7,0 mm DAZZLE menyediakan penampang gigitan ~38,5 mm² (~1,96× lebih lebar dari 5,0 mm) dengan struktur seluler berpori hasil ekstrusi twin-screw. Saat puncak gigi menembus dinding pori sebelum butiran pecah, terjadi gesekan lembut di sepanjang mahkota gigi hingga mendekati garis gusi.",
                  "DAZZLE's 7.0 mm kibble presents a ~38.5 mm² cross-sectional bite plane (~1.96× wider than 5.0 mm) with an aerated twin-screw cellular interior. Tooth cusps penetrate deeper into the porous matrix before fracture, creating gentle mechanical wiping across the enamel crown toward the gumline."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("BIOKIMIA RONGGA MULUT 02 • FLAVONOID PROPOLIS LEBAH", "ORAL PHYTO-BIOCHEMISTRY 02 • NATURAL BEE PROPOLIS FLAVONOIDS") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Perlindungan Ganda Mekanis + Biokimia: Ekstrak Propolis Alami untuk Kesehatan Gusi &amp; Napas Segar",
                  "Dual Mechanical + Biochemical Oral Care: Natural Bee Propolis for Gingival Comfort &amp; Breath"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Gesekan mekanis kibble diperkuat secara biokimia dengan penambahan ekstrak Propolis lebah alami yang kaya polifenol dan flavonoid (seperti pinocembrin, galangin, dan CAPE). Ketika dikunyah bersama air liur, senyawa aktif Propolis membantu merawat ketenangan jaringan gusi, menekan pertumbuhan bakteri anaerob penghasil bau mulut (volatile sulfur compounds), serta mendukung imunitas mukosa mulut.",
                  "Mechanical kibble crunch is paired biochemically with natural Bee Propolis extract rich in polyphenols and flavonoids (such as pinocembrin and galangin). Released during mastication, Propolis bioactives help soothe gingival tissue, temper odor-producing oral bacteria, and support mucosal defense."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s07/s7-03-propolis-flavonoid-gingival-shield.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-03-propolis-flavonoid-gingival-shield.jpg" alt="Natural Honeycomb Bee Propolis Flavonoid Oral and Gingival Care" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>NATURAL BEE PROPOLIS ORAL SHIELD</strong>' +
                '<span>' + tx("Sinergi Pengikisan Plak 7mm + Polifenol Gusi &amp; Kesegaran Napas", "7mm Mechanical Crunch + Polyphenol Gingival &amp; Fresh-Breath Support") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: L-CARNITINE MITOCHONDRIAL FAT SHUTTLE & 1.10:1 CA:P SKELETAL GROWTH (s7-04, s7-05, s7-06) */
      '<section id="pdp2-carnitine-bone" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("METABOLISME OTOT &amp; MINERALISASI RANGKA SEMUA USIA", "LEAN-MUSCLE METABOLISM &amp; ORTHOPEDIC SKELETAL MINERALIZATION") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Satu Formula Lengkap untuk Rumah Multi-Anjing: Dari Puppy Tumbuh hingga Anjing Dewasa Steril", "One Balanced Formula for Multi-Generation Homes: Growing Puppies to Neutered Adults") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:32px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s07/s7-04-lamb-rice-allstage-amino-pantry.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-04-lamb-rice-allstage-amino-pantry.jpg" alt="Australian Lamb Low-Ash Poultry PROTAM and White Rice Pantry" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">03 • 31.1% DM CLEAN PROTEIN</span>' +
                '<h3 class="dzr-h3">' + tx("Domba Australia Bebas Babi + Unggas Murni + PROTAM", "Pork-Free Australian Lamb + Clean Poultry + PROTAM") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Menyediakan 28,0% protein (31,1% DM — melampaui standar minimum AAFCO pertumbuhan puppy 22,5% DM maupun dewasa 18,0% DM) dengan target kesegaran 0% VBN dan asam amino bebas hasil fermentasi.",
                     "Delivers 28.0% protein (31.1% DM—comfortably above AAFCO minimums for both 22.5% DM puppy growth and 18.0% DM adult maintenance) backed by a 0% VBN freshness target and fermented free amino acids.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s07/s7-05-lcarnitine-mitochondria-beta-ox.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-05-lcarnitine-mitochondria-beta-ox.jpg" alt="L-Carnitine Mitochondrial Fatty-Acid Beta-Oxidation Shuttle" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">04 • L-CARNITINE FAT SHUTTLE</span>' +
                '<h3 class="dzr-h3">' + tx("Mengubah Lemak Menjadi Energi Otot &amp; Menjaga Berat Ideal", "Shuttle Long-Chain Fats Into Mitochondria for Lean Muscle") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Anjing rumahan atau yang sudah disteril rentan menimbun lemak yang membebani panggul dan jantung. L-Karnitin bekerja pada sistem enzim CPT-I mengangkut asam lemak masuk ke mitokondria sel otot untuk dibakar menjadi ATP (~3.360 kkal/kg).",
                     "Indoor and neutered dogs easily gain excess weight that strains hips and joints. L-Carnitine acts via the CPT-I shuttle to transport long-chain fatty acids into muscle mitochondria for clean ATP beta-oxidation (~3,360 kcal/kg).") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s07/s7-06-balanced-cap110-skeletal-growth.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-06-balanced-cap110-skeletal-growth.jpg" alt="Balanced 1.10 to 1 Calcium to Phosphorus Skeletal Growth Matrix" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">05 • PRECISION 1.10 : 1 Ca:P</span>' +
                '<h3 class="dzr-h3">' + tx("Rasio Kalsium:Fosfor Presisi 1,10:1 yang Ramah Lempeng Tumbuh Puppy", "Orthopedic 1.10 : 1 Calcium-to-Phosphorus Ratio Suited for Growing Puppies") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Kelebihan kalsium dari tepung tulang murah berisiko membebani lempeng tumbuh puppy ras besar (seperti Retriever/Collie). DAZZLE menjaga Ca ≥1,1% dan P ≥1,0% (rasio 1,10:1) tepat di koridor ortopedi ideal 1,1:1–1,4:1.",
                     "Excess bone-ash calcium can strain growth-plate development in medium and large-breed puppies. DAZZLE calibrates Ca ≥1.1% and P ≥1.0% (a balanced 1.10:1 ratio) squarely inside the ideal orthopedic growth corridor.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: HIP/STIFLE MOBILITY & MULTI-DOG YARD HYGIENE (s7-07 & s7-08) */
      '<section id="pdp2-hip-multidog" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<div class="dzr-grid-2">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s07/s7-07-hip-stifle-boswellia-msm-mobility.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-07-hip-stifle-boswellia-msm-mobility.jpg" alt="Hip and Stifle Joint Mobility Protected by Boswellia AKBA and MSM" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">06 • SENDI PANGGUL, SIKU &amp; LUTUT</span>' +
                '<h3 class="dzr-h3">' + tx("Boswellia Serrata (AKBA) + MSM untuk Beban Sendi Anjing Sedang &amp; Besar", "Boswellia AKBA + MSM Cushioning High-Load Hip, Elbow &amp; Stifle Joints") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Ras seperti Corgi (tulang punggung panjang), Golden/Labrador Retriever, dan Shiba Inu menerima beban mekanis tinggi pada sendi panggul dan lutut setiap kali berlari. Sinergi AKBA (modulasi 5-LOX) dan sulfur organik MSM merawat elastisitas tulang rawan harian.",
                     "Breeds such as Corgis, Retrievers, Collies, and Shibas place heavy mechanical torque on hips, elbows, and stifles during daily runs. Built-in Boswellia AKBA and MSM sulfur support resilient cartilage matrix turnover every day.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s07/s7-08-multidog-synbiotic-yucca-lawn.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-08-multidog-synbiotic-yucca-lawn.jpg" alt="Multi-Dog Home Yard Hygiene with Triple Synbiotics and 60% Yucca" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">07 • HIGIENITAS RUMAH MULTI-ANJING</span>' +
                '<h3 class="dzr-h3">' + tx("Volume Feses Lebih Ringkas &amp; Halaman Lebih Bersih dengan Sinbiotik + Yucca 60%", "Compact Scoopable Stools &amp; Fresher Yards via Triple Synbiotics + 60% Yucca") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Pada anjing 15–35 kg atau rumah dengan beberapa ekor anjing, pakan berdaya cerna rendah menghasilkan tumpukan feses besar dan bau menyengat. Kombinasi protein rendah abu, Sinbiotik 3 Galur penghasil butirat, dan Yucca 60% membantu menjaga feses padat rapi (Grade 2,0–2,5) serta minim bau amonia.",
                     "In 15–35 kg dogs or multi-dog homes, poorly digested filler diets create bulky, malodorous yard cleanup. High-digestibility proteins paired with 3-Strain Synbiotics and 60% Yucca saponins keep stools compact (Grade 2.0–2.5) with milder ammonia odor.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 9-INGREDIENT FUNCTIONAL ANATOMY BREAKDOWN */
      '<section id="pdp2-ingredients" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI KOMPOSISI • ANATOMI FUNGSIONAL 9 KOMPONEN", "INGREDIENT TRANSPARENCY • 9-COMPONENT FUNCTIONAL ANATOMY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peran Spesifik Setiap Bahan Aktif di Dalam DAZZLE Dog All-Stage 7mm", "Specific Nutritional Role of Each Core Component in DAZZLE All-Stage 7mm") +
          '</h2>' +

          '<div class="dzr-ing-grid" style="margin-top:28px;">' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">01 • CLEAN PROTEIN</span><h3>' + tx("Domba Australia &amp; Unggas Murni", "Australian Lamb &amp; Low-Ash Poultry") + '</h3><p>' + tx("Formulasi Bebas Babi dengan target kesegaran 0% VBN dan cerna pepsin >85% untuk otot kuat di semua tahap usia.", "Pork-Free formulation with a 0% VBN freshness standard and >85% pepsin digestibility benchmark across life stages.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">02 • ORAL &amp; GINGIVAL</span><h3>' + tx("Ekstrak Propolis Lebah Alami", "Natural Bee Propolis Extract") + '</h3><p>' + tx("Kaya bioflavonoid yang bekerja bersama struktur renyah 7,0 mm untuk merawat kebersihan gusi, gigi, dan kesegaran napas.", "Bioflavonoid-rich resin pairing with the 7.0 mm dental crunch to support gum health and fresher breath.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">03 • LEAN METABOLISM</span><h3>L-Carnitine</h3><p>' + tx("Kofaktor transpor asam lemak rantai panjang menuju mitokondria otot guna menjaga komposisi tubuh ramping dan stamina jantung.", "Essential cofactor shuttling fatty acids into muscle mitochondria to maintain lean body condition and cardiac vitality.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">04 • FERMENTED AMINO</span><h3>' + tx("Kompleks PROTAM (>70% CP)", "PROTAM Fermented Amino Complex") + '</h3><p>' + tx("Menyuplai >12% L-Lysine &amp; >7% Asam Glutamat bebas untuk penyerapan cepat di vili usus halus.", "Provides >12% free L-Lysine and >7% natural Glutamic Acid for rapid small-intestinal PEPT1 uptake.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">05 • DIGESTIBLE STARCH</span><h3>' + tx("Beras Putih Tergelatinisasi HTST", "HTST-Gelatinized White Rice") + '</h3><p>' + tx("Sumber glikogen energi berkelanjutan bebas gluten yang ramah bagi lambung puppy maupun anjing senior.", "Clean, gluten-free sustained energy cooked rapidly via twin-screw HTST extrusion for gentle digestion.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">06 • UMAMI &amp; COAT</span><h3>' + tx("99,15% Minyak Hewani &amp; Omega 3/6", "99.15% Animal Oil &amp; Marine Lipids") + '</h3><p>' + tx("Diinfus secara vakum bersama DAZZLE PREMIX untuk palatabilitas tinggi tanpa garam berlebih serta kilau bulu sehat.", "Rotary vacuum-infused into kibble pores for rich low-sodium palatability and healthy coat luster.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">07 • SKELETAL BALANCE</span><h3>' + tx("Mineral Rangka Ca:P 1,10 : 1", "Precision 1.10 : 1 Ca:P Minerals") + '</h3><p>' + tx("Kalsium ≥1,1% dan Fosfor ≥1,0% menjaga mineralisasi tulang lempeng tumbuh puppy ras sedang-besar secara seimbang.", "Calcium ≥1.1% and Phosphorus ≥1.0% support steady, balanced bone mineralization in growing puppies.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">08 • HIP &amp; STIFLE CARE</span><h3>Boswellia Serrata (AKBA) + MSM</h3><p>' + tx("Dukungan harian jaringan tulang rawan sendi panggul, siku, dan lutut anjing aktif dari usia muda hingga senior.", "Daily articular cartilage and connective-tissue support for high-load hips, elbows, and stifles.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">09 • GUT &amp; ODOR SHIELD</span><h3>' + tx("Sinbiotik 3 Galur + Yucca 60%", "3-Strain Synbiotics + 60% Yucca") + '</h3><p>' + tx("Probiotik pasca-pendinginan (L. paracasei, B. bifidum, B. longum) + saponin Yucca untuk feses padat &amp; reduksi amonia.", "Post-cooling probiotics plus 60% Yucca schidigera saponins for firm stools and reduced indoor/yard odor.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: INTERACTIVE MULTI-DOG CALCULATOR & 15.00 KG ONE-WAY AIR-VALVE SCIENCE (s7-09) */
      '<section id="pdp2-calc-valve" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR MULTI-ANJING &amp; SAK 15 KG (2 – 60 KG)", "ALL-STAGE &amp; MULTI-DOG PORTION CALCULATOR (2 – 60 KG)") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Gram Harian &amp; Durasi Pouch 1,50 Kg vs Sak 15,00 Kg", "Estimate Daily Grams &amp; 1.50 Kg vs. 15.00 Kg Sack Duration") + '</h3>' +
              '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 16px;">' +
                tx("Dimodelkan pada ~3.360 kkal/kg (3,36 kkal/g) menggunakan rumus NRC (70 × BB^0,75). Bagi porsi harian ke dalam 2 waktu makan.", "Modeled at ~3,360 kcal/kg (3.36 kcal/g) using NRC (70 × BW^0.75). Divide daily totals across 2 meals.") +
              '</p>' +

              '<div class="dzr-grid-3" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="pdp2-wt">' + tx("Berat Rata-Rata (Kg)", "Avg Dog Weight (Kg)") + '</label>' +
                  '<input type="number" id="pdp2-wt" min="1.5" max="65.0" step="0.5" value="15.0">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp2-cnt">' + tx("Jumlah Anjing", "Number of Dogs") + '</label>' +
                  '<input type="number" id="pdp2-cnt" min="1" max="30" step="1" value="1">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp2-st">' + tx("Tahap &amp; Aktivitas", "Stage &amp; Activity") + '</label>' +
                  '<select id="pdp2-st">' +
                    '<option value="2.2">' + tx("Puppy Pertumbuhan (2,2×)", "Growing Puppy (2.2×)") + '</option>' +
                    '<option value="1.5" selected>' + tx("Dewasa Rumahan / Steril (1,5×)", "Adult / Neutered (1.5×)") + '</option>' +
                    '<option value="1.8">' + tx("Dewasa Aktif / Olahraga (1,8×)", "Active / Working (1.8×)") + '</option>' +
                    '<option value="1.2">' + tx("Senior 7+ / Jaga Berat (1,2×)", "Senior / Weight-Fit (1.2×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-pdp2-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s07/s7-09-breeder-15kg-airvalve-fresh-scoop.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-09-breeder-15kg-airvalve-fresh-scoop.jpg" alt="15.00 Kg NO AIR-HOLE One-Way Degassing Valve Breeder Sack" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>15.00 KG ONE-WAY DEGASSING AIR-VALVE SACK</strong>' +
                '<span>' + tx("Tanpa Lubang Jarum • Menahan Lembap Tropis &amp; Semut hingga Scooping Terakhir", "No Pin-Holes • Guards Against Tropical Humidity &amp; Pests Down to the Final Scoop") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: 3.0–40.0 KG FEEDING MATRIX, 3-PACK SELECTOR & ORIGINAL ARCHIVE GALLERY (s7-10) */
      '<section id="pdp2-table-packs" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TABEL ACUAN TAKARAN HARIAN (3,0 – 40,0 KG) &amp; PILIHAN KEMASAN", "DAILY FEEDING MATRIX (3.0 – 40.0 KG) &amp; OFFICIAL PACK FORMATS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Panduan Porsi Harian Anjing Semua Usia &amp; Format Kemasan Resmi DAZZLE", "Modeled All-Stage Daily Feeding Guide &amp; Official Packaging Trio") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~3.360 kkal/kg; takaran aktual biasanya disesuaikan sekitar ±15% menurut tingkat aktivitas, iklim, dan kondisi tubuh individu.",
              "Portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,360 kcal/kg; typical portions vary by ±15% based on exercise level, climate, and individual Body Condition Score."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin:24px 0 48px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th>' +
                '<th>RER</th>' +
                '<th>' + tx("Puppy Tumbuh (2,2×)", "Growing Puppy (2.2×)") + '</th>' +
                '<th>' + tx("Dewasa Normal / Steril (1,5×)", "Adult / Neutered (1.5×)") + '</th>' +
                '<th>' + tx("Dewasa Aktif (1,8×)", "Active Adult (1.8×)") + '</th>' +
                '<th>' + tx("Senior / Jaga Berat (1,2×)", "Senior / Weight-Fit (1.2×)") + '</th>' +
                '<th>' + tx("Durasi Sak 15 Kg (1,5×)", "15 Kg Sack Duration (1.5×)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>3.0 Kg</strong> (Small Companion)</td><td>~160 kcal</td><td class="dzr-mono">~104 g/hr</td><td class="dzr-mono">~71 g/hr</td><td>~85 g/hr</td><td>~57 g/hr</td><td>~211.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>6.0 Kg</strong> (Mini Schnauzer / Jack Russell)</td><td>~268 kcal</td><td class="dzr-mono">~176 g/hr</td><td class="dzr-mono">~120 g/hr</td><td>~144 g/hr</td><td>~96 g/hr</td><td>~125.0 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>10.0 Kg</strong> (Shiba Inu / Beagle)</td><td>~394 kcal</td><td class="dzr-mono">~258 g/hr</td><td class="dzr-mono">~176 g/hr</td><td>~211 g/hr</td><td>~141 g/hr</td><td>~85.2 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>15.0 Kg</strong> (Welsh Corgi / Cocker)</td><td>~534 kcal</td><td class="dzr-mono">~349 g/hr</td><td class="dzr-mono">~238 g/hr</td><td>~286 g/hr</td><td>~191 g/hr</td><td>~63.0 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>22.0 Kg</strong> (Border Collie / Samoyed)</td><td>~711 kcal</td><td class="dzr-mono">~466 g/hr</td><td class="dzr-mono">~317 g/hr</td><td>~381 g/hr</td><td>~254 g/hr</td><td>~47.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>30.0 Kg</strong> (Golden / Labrador Retriever)</td><td>~897 kcal</td><td class="dzr-mono">~588 g/hr</td><td class="dzr-mono">~401 g/hr</td><td>~481 g/hr</td><td>~320 g/hr</td><td>~37.4 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>40.0 Kg</strong> (German Shepherd / Malamute)</td><td>~1,113 kcal</td><td class="dzr-mono">~729 g/hr</td><td class="dzr-mono">~497 g/hr</td><td>~596 g/hr</td><td>~398 g/hr</td><td>~30.2 ' + tx("hari", "days") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* PANORAMIC 3-TIER PACKAGING SHOWCASE (s7-10) */
          '<div class="dzr-visual-card" style="margin-bottom:28px;">' +
            '<img src="./storage/rebuilt_s07/s7-10-allstage-7mm-kennel-sku-trio-pano.jpg" data-dzr-zoom="./storage/rebuilt_s07/s7-10-allstage-7mm-kennel-sku-trio-pano.jpg" alt="DAZZLE Dog All-Stage 7mm Packaging Trio: 70g Trial Sachet, 1.50 Kg Zipper, 15.00 Kg Air-Valve" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>3 OFFICIAL NO AIR-HOLE FORMATS</strong>' +
              '<span>' + tx("Pilih ukuran kemasan untuk konsultasi pembelian pemilik hewan atau Partnership toko/kennel", "Select a format below for Pet-Parent purchase support or Store/Kennel Partnership inquiries") + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-pack-selector">' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="70g Single-Serve Trial Sachet (7mm Dental Crunch Test)">' +
              '<small>FORMAT 01 • UJI COBA PERTAMA</small>' +
              '<strong>70g Sachet Uji Coba</strong>' +
              '<span>' + tx("Uji kerenyahan kibble dental 7,0 mm &amp; kelezatan DAZZLE PREMIX pada anjing Anda sebelum membeli kemasan besar.", "Test 7.0 mm dental crunch &amp; DAZZLE PREMIX appetite response at home before opening a larger bag.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice is-selected" data-dzr-pack="1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch">' +
              '<small>FORMAT 02 • KEMASAN HARIAN</small>' +
              '<strong>1,50 Kg Top-Zipper Pouch</strong>' +
              '<span>' + tx("Kemasan ritsleting atas kedap NO AIR-HOLE yang praktis untuk anjing kecil-sedang atau persediaan 1–2 minggu.", "Convenient NO AIR-HOLE resealable top-zipper pouch keeping every scoop crisp in tropical weather.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="15.00 Kg Multi-Dog / Kennel One-Way Air-Valve Sack">' +
              '<small>FORMAT 03 • FAVORIT ANJING SEDANG-BESAR</small>' +
              '<strong>15,00 Kg Air-Valve Sack</strong>' +
              '<span>' + tx("Pilihan paling hemat untuk Retriever, Corgi, Shiba, rumah multi-anjing, sekolah pelatihan &amp; kennel profesional.", "Best-value format for Retrievers, Corgis, Shibas, multi-dog families, training schools &amp; kennels.") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-bottom:56px;">' +
            '<a class="dzr-btn dzr-btn-primary" id="dzr-pdp2-wa-buy" href="#" target="_blank" rel="noopener">💬 ' + tx("Tanya Pembelian / Kemasan Ini via WhatsApp →", "Inquire About This Pack via WhatsApp →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">🛒 ' + tx("Cek di Ekosistem sisPet.id ↗", "Check on sisPet.id ↗") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html?sku=DOG-ALL-7MM">🤝 ' + tx("Partnership Toko / Kennel", "Store / Kennel Partnership") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./product__dry-food-cat-dazzle-all-life-stages.html">' + tx("Produk Berikutnya: Cat FLUTD 32% CP →", "Next Formula: Cat FLUTD 32% CP →") + '</a>' +
          '</div>' +

          (PDP2_ORIGINAL_IMAGES.length > 0
            ? '<div style="border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP FOTO KEMASAN &amp; DETAIL ASLI PRODUK INI", "COMPLETE ORIGINAL PRODUCT PHOTO ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Dog All-Stage 7mm (Klik Gambar untuk Memperbesar)", "Preserved Original Photos for Dog All-Stage 7mm (Click to Zoom)") + '</h3>' +
                '<div class="dzr-pdp-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          (PDP2_KR_INFOGRAPHICS.length > 0
            ? '<div style="margin-top:44px;">' +
                '<span class="dzr-eyebrow is-orange">KOREAN OFFICIAL DETAIL INFOGRAPHICS</span>' +
                '<div class="dzr-kr-strip">' + krStripHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var wtIn  = document.getElementById("pdp2-wt");
    var cntIn = document.getElementById("pdp2-cnt");
    var stSel = document.getElementById("pdp2-st");

    if (wtIn) {
      wtIn.value = dogWeightKg;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.5) { dogWeightKg = v; updateAllStageCalculator(); }
      });
    }
    if (cntIn) {
      cntIn.value = dogCount;
      cntIn.addEventListener("input", function () {
        var c = parseInt(cntIn.value, 10);
        if (!isNaN(c) && c >= 1) { dogCount = c; updateAllStageCalculator(); }
      });
    }
    if (stSel) {
      stSel.value = String(stageMult);
      stSel.addEventListener("change", function () {
        stageMult = parseFloat(stSel.value) || 1.5;
        updateAllStageCalculator();
      });
    }

    root.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPack = btn.getAttribute("data-dzr-pack") || selectedPack;
        syncPackSelection();
      });
    });

    updateAllStageCalculator();
    syncPackSelection();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPdp2AllStage();
      if (window.DZR) DZR.onLangChange(renderPdp2AllStage);
    });
  } else {
    renderPdp2AllStage();
    if (window.DZR) DZR.onLangChange(renderPdp2AllStage);
  }
})();