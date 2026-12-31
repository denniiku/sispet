/* ==========================================================================
   DAZZLE Stage 3 — SAJO DONGAONE HACCP Facility, Feed Engineering & COA Hub
   Target Pages: manufacturing-ingredients.html (EN) & id__manufacturing-ingredients.html (ID)
   - Non-destructively prepends 6 deep Feed-Process & Analytical-QC modules
     with 10 sisPet-stamped visuals in storage/stage03/
   - Preserves 100% of existing <main> text and existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var pathName = (window.location.pathname.split("/").pop() || "manufacturing-ingredients.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }

  function renderStage3Facility() {
    if (document.getElementById("dz-stage3-facility")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage3-facility";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK ENGINEERING ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("PROCESS &amp; QC INDEX:", "INDEKS PROSES &amp; QC:") + '</span>' +
        '<a href="#s3-raw-qc">' + tx("01. NIR &amp; Raw-Material QC", "01. Uji NIR &amp; Bahan Baku") + '</a>' +
        '<a href="#s3-extrusion">' + tx("02. Twin-Screw HTST Extrusion", "02. Ekstrusi HTST Presisi") + '</a>' +
        '<a href="#s3-vacuum-coat">' + tx("03. Vacuum Oil &amp; Synbiotic Coat", "03. Pelapisan Vakum &amp; Sinbiotik") + '</a>' +
        '<a href="#s3-barrier-sci">' + tx("04. Oxidation &amp; NO AIR-HOLE", "04. Anti-Oksidasi &amp; NO AIR-HOLE") + '</a>' +
        '<a href="#s3-coa-quarantine">' + tx("05. X-Ray, KFIA COA &amp; MAFRA", "05. X-Ray, COA KFIA &amp; MAFRA") + '</a>' +
        '<a href="#s3-pallet-rpf">' + tx("06. Fresh-Batch RPF &amp; Pallets", "06. Logistik RPF &amp; Palet 20ft") + '</a>' +
      '</div></div>' +

      /* HERO: SAJO DONGAONE DANGJIN HACCP CLEANROOM & 4-STEP CLOSED-LOOP QC (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("SAJO DONGAONE DANGJIN PLANT • KOREAN HACCP ENGINEERING", "PABRIK SAJO DONGAONE DANGJIN • REKAYASA HACCP KOREA") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "Inside SAJO DONGAONE's Closed-Loop Feed Engineering &amp; Raw-Material Governance",
                  "Di Balik Rekayasa Manufaktur Tertutup SAJO DONGAONE &amp; Transparansi Bahan Baku"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Backed by over two decades of specialized Korean companion-animal manufacturing heritage within SAJO DONGAONE's 70-year milling and feed group, every DAZZLE shipment is produced on dedicated HACCP lines in Dangjin, South Korea—combining optical NIR raw-material screening, twin-screw starch gelatinization, post-drying vacuum lipid infusion, and KFIA-verified export certification.",
                  "Didukung pengalaman lebih dari 20 tahun manufaktur nutrisi hewan kesayangan di bawah grup industri pangan &amp; pakan SAJO DONGAONE Korea, setiap batch DAZZLE diproduksi di fasilitas HACCP Dangjin—memadukan skrining bahan baku NIR optik, ekstrusi twin-screw terukur, infusi lipid vakum pasca-pengeringan, serta sertifikasi laboratorium resmi KFIA."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s3-coa-quarantine">' + tx("Inspect KFIA COA &amp; Quarantine Protocol ↓", "Lihat Protokol COA KFIA &amp; Karantina ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Request Batch Specs &amp; B2B Terms →", "Minta Spesifikasi Batch &amp; B2B →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage03/s3-01-sajo-dangjin-haccp-cleanroom.png" alt="SAJO DONGAONE Dangjin HACCP Pet Nutrition Cleanroom">' +
              '<div class="dz-s1-caption">' +
                '<strong>DANGJIN HACCP EXTRUSION &amp; DRYING HALL</strong>' +
                '<span>' + tx("100% Pork-Free Ingredient Segregation • Order-Based Fresh Batches", "Pemisahan Bahan 100% Bebas Babi • Produksi Segar Berbasis Pesanan") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 4-STEP CLOSED-LOOP QC SUMMARY STRIP */
          '<div class="dz-s3-step-grid">' +
            '<div class="dz-s3-step-card">' +
              '<span class="dz-s3-step-num">GATE 01 • RAW INTAKE</span>' +
              '<h3>' + tx("NIR, VBN &amp; Mycotoxin Gate", "Skrining NIR, VBN &amp; Mikotoksin") + '</h3>' +
              '<p>' + tx("Incoming lamb, poultry meal, salmon, and grains undergo proximate NIR scans, VBN protein freshness checks, and mycotoxin screening before silo entry.", "Setiap bahan domba, unggas, salmon, dan biji-bijian melewati pemindaian nutrisi NIR, uji kesegaran VBN, serta bebas mikotoksin sebelum masuk lini produksi.") + '</p>' +
            '</div>' +
            '<div class="dz-s3-step-card">' +
              '<span class="dz-s3-step-num">GATE 02 • THERMAL PROFILE</span>' +
              '<h3>' + tx("HTST Twin-Screw &amp; Slow Bake", "Ekstrusi HTST &amp; Panggang Lambat") + '</h3>' +
              '<p>' + tx("Controlled shear gelatinizes starches for rapid digestion while preventing excessive Maillard amino-acid damage across 5mm, 7mm, triangle, and soft cubes.", "Panas dan tekanan terukur mematangkan pati agar mudah dicerna tanpa merusak asam amino esensial pada kibble 5mm, 7mm, segitiga kucing, dan kubus lembut.") + '</p>' +
            '</div>' +
            '<div class="dz-s3-step-card">' +
              '<span class="dz-s3-step-num">GATE 03 • POST-DRY INFUSION</span>' +
              '<h3>' + tx("Vacuum Oil &amp; Cold Bio-Coating", "Infusi Vakum &amp; Lapisan Dingin") + '</h3>' +
              '<p>' + tx("99.15% pure animal oil penetrates micro-pores under vacuum, followed by post-cooling application of 3rd-gen synbiotics and heat-sensitive botanicals.", "99,15% minyak hewani murni meresap ke pori dalam di ruang vakum, diikuti pelapisan dingin sinbiotik 3 galur serta ekstrak herbal peka panas.") + '</p>' +
            '</div>' +
            '<div class="dz-s3-step-card">' +
              '<span class="dz-s3-step-num">GATE 04 • EXPORT RELEASE</span>' +
              '<h3>' + tx("X-Ray, KFIA COA &amp; 24-Mo Archive", "X-Ray, COA KFIA &amp; Arsip 24 Bulan") + '</h3>' +
              '<p>' + tx("Inline X-ray/metal inspection, NO AIR-HOLE barrier sealing, independent KFIA analytical verification, MAFRA quarantine, and 24-month lot sample retention.", "Pemindaian X-ray/logam, penyegelan kedap NO AIR-HOLE, uji lab independen KFIA, sertifikat ekspor MAFRA, dan penyimpanan sampel arsip 24 bulan.") + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* STEP 01 & STEP 02: RAW-MATERIAL ANALYTICAL CHEMISTRY & TWIN-SCREW EXTRUSION (IMAGES 02 & 03) */
      '<section id="s3-raw-qc" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage03/s3-02-nir-spectrometer-raw-intake.png" alt="Near-Infrared NIR Spectrometer Raw Feed Ingredient Screening" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>GATE 01 • OPTICAL NIR &amp; BIOCHEMICAL INTAKE</strong>' +
                '<span>' + tx("Moisture • Crude Protein • Ash • VBN • Aflatoxin Control", "Kadar Air • Protein Kasar • Abu • VBN • Kontrol Aflatoksin") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("STEP 01 • ANALYTICAL RAW-MATERIAL CHEMISTRY", "TAHAP 01 • KIMIA ANALITIK BAHAN BAKU") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Pre-Silo NIR Spectroscopy, Low-VBN Protein Freshness &amp; Mycotoxin Exclusion",
                  "Spektroskopi NIR Pra-Produksi, Uji Kesegaran Protein VBN &amp; Bebas Mikotoksin"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Consistent clinical nutrition starts before milling. Every incoming lot of Pork-Free Australian lamb meal, Charmfre Korean poultry meal, marine salmon oil, Daesang PROTAM fermented amino acids, and whole rice is evaluated via Near-Infrared (NIR) reflectance for real-time moisture, protein, lipid, and ash conformity—rejecting high-ash bone dilutions before unloading.",
                  "Kualitas pakan klinis ditentukan sebelum penggilingan dimulai. Setiap pengiriman tepung domba Australia Bebas Babi, tepung unggas Charmfre Korea, minyak salmon, asam amino fermentasi Daesang PROTAM, dan beras dipindai dengan spektrometer Near-Infrared (NIR) untuk memverifikasi kesesuaian kadar air, protein, lemak, serta menolak bahan berkadar abu tinggi."
                ) +
              '</p>' +
              '<div class="dz-s2-pathway-box">' +
                '<strong>CHEMICAL FRESHNESS &amp; TOXIN GATEKEEPING</strong>' +
                '<p>' +
                  tx(
                    "Animal meals and lipids are screened for Volatile Basic Nitrogen (VBN, tracking pre-processing protein degradation), Acid Value (AV), and Peroxide Value (POV), while grains undergo strict screening against Aflatoxin B1, Ochratoxin A, Deoxynivalenol (DON), heavy metals (Pb, Cd, As, Hg), and Salmonella.",
                    "Bahan hewani dan minyak diuji kadar Volatile Basic Nitrogen (VBN penanda kesegaran protein), Bilangan Asam (AV), dan Bilangan Peroksida (POV), sementara biji-bijian disaring ketat terhadap Aflatoksin B1, Okratoksin, logam berat, serta bakteri patogen Salmonella."
                  ) +
                '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div id="s3-extrusion" class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("STEP 02 • THERMO-MECHANICAL EXTRUSION SCIENCE", "TAHAP 02 • SAINS EKSTRUSI TERMO-MEKANIS") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Twin-Screw HTST Starch Gelatinization Without Maillard Lysine Degradation",
                  "Gelatinisasi Pati Twin-Screw HTST Tanpa Merusak Bioavailabilitas L-Lysine"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Dogs and especially obligate-carnivore cats produce limited pancreatic alpha-amylase compared with omnivores, meaning poorly cooked starches cause osmotic diarrhea. SAJO DONGAONE's twin-screw preconditioner and extruder apply calibrated High-Temperature Short-Time (HTST) steam and mechanical shear to thoroughly gelatinize rice starches while keeping residence times short enough to avoid destructive Maillard browning between reducing sugars and epsilon-amino groups of L-Lysine.",
                  "Anjing ras kecil dan khususnya kucing memiliki kapasitas enzim amilase pankreas yang terbatas sehingga pati mentah mudah memicu diare osmotik. Ekstruder twin-screw SAJO DONGAONE menerapkan uap High-Temperature Short-Time (HTST) terkalibrasi untuk mematangkan pati beras secara optimal, namun menjaga waktu tinggal tetap singkat guna mencegah reaksi Maillard berlebih yang dapat mengunci penyerapan asam amino esensial L-Lysine."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">High Starch Gelatinization</span>' +
                '<span class="dz-s2-chip">L-Lysine Bioavailability Guard</span>' +
                '<span class="dz-s2-chip">Precision 5mm / 7mm / Triangle Dies</span>' +
                '<span class="dz-s2-chip">≤10.0% Dry Moisture Target</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage03/s3-03-twin-screw-extrusion-gelatinization.png" alt="Stainless Steel Twin-Screw Extruder Thermal Gelatinization" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>GATE 02 • INTERLOCKING TWIN-SCREW SHEAR</strong>' +
                '<span>' + tx("Uniform Micro-Porous Matrix Ready for Vacuum Infusion", "Struktur Pori Mikro Seragam Siap untuk Infusi Vakum") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* STEP 03: POST-DRYING VACUUM LIPID INFUSION & COLD SYNBIOTIC MICRO-COATING (IMAGES 04 & 05) */
      '<section id="s3-vacuum-coat" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("STEP 03 • DUAL-STAGE POST-EXTRUSION BIO-COATING", "TAHAP 03 • PELAPISAN GANDA PASCA-EKSTRUSI") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Why DAZZLE Separates High-Heat Cooking from Vacuum Lipid &amp; Live Synbiotic Infusion",
              "Mengapa DAZZLE Memisahkan Pemasakan Panas dari Infusi Minyak Vakum &amp; Sinbiotik Aktif"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Adding delicate probiotics, omega lipids, or herbal actives before extruder cooking destroys biological potency. DAZZLE applies a two-step post-drying chamber protocol.",
              "Mencampur probiotik hidup, minyak omega, atau ekstrak herbal sebelum pemasakan ekstruder akan merusak potensi biologisnya. DAZZLE menerapkan protokol dua tahap setelah pengeringan."
            ) +
          '</p>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage03/s3-04-rotary-vacuum-lipid-coater.png" alt="Stainless Steel Rotary Vacuum Lipid Coater Drum" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">STAGE 03A • NEGATIVE-PRESSURE CORE INFUSION</span>' +
                  '<h3>' + tx("Rotary Vacuum Infusion of 99.15% Pure Animal Lipid", "Infusi Drum Vakum 99,15% Minyak Hewani Murni") + '</h3>' +
                  '<p>' +
                    tx(
                      "Inside an enclosed stainless-steel rotary vacuum coater, ambient air is evacuated from the dried kibble's internal micro-pores before atomizing DAZZLE Premix (99.15% purified animal oil + natural fermented umami amino acids). Upon controlled pressure release, capillary pressure draws lipids deep into the core—preventing greasy bag residue and slowing surface air oxidation.",
                      "Di dalam drum pelapis vakum baja nirkarat tertutup, udara dikeluarkan dari pori mikro kibble kering sebelum menyemprotkan DAZZLE Premix (99,15% minyak hewani murni + asam amino umami fermentasi). Saat tekanan dikembalikan perlahan, gaya kapiler menarik nutrisi jauh ke inti kibble—mencegah permukaan berminyak yang mudah teroksidasi udara."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Core Penetration:", "Penetrasi Inti:") + '</strong> ' + tx("Uniform palatability from first bite to center crunch without surface oil pooling", "Kelezatan merata hingga ke bagian dalam kibble tanpa genangan minyak di kantong") + '</li>' +
                  '<li><strong>' + tx("Lipid Purity:", "Kemurnian Lipid:") + '</strong> ' + tx("99.15% purified animal oil + 0.85% natural antioxidant carrier", "99,15% minyak hewani murni + 0,85% pembawa antioksidan alami") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage03/s3-05-post-cooling-synbiotic-microcapsule.png" alt="Protective Microcapsules Housing Triple Probiotic Strains" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">STAGE 03B • POST-COOLING THERMAL PROTECTION</span>' +
                  '<h3>' + tx("Ambient Micro-Encapsulated Triple Synbiotics &amp; Botanicals", "Mikro-Enkapsulasi Dingin Tiga Galur Sinbiotik &amp; Fitokimia") + '</h3>' +
                  '<p>' +
                    tx(
                      "Only after kibbles cool to safe ambient temperatures are 3rd-generation synbiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum + FOS/MOS), heat-sensitive vitamins, Boswellia AKBA + MSM, and 60% Yucca saponins applied in a protective lipid-polysaccharide matrix—shielding potency until intestinal release.",
                      "Hanya setelah suhu kibble turun ke tingkat ruang yang aman, sinbiotik generasi ke-3 (L. paracasei, B. bifidum, B. longum + prebiotik), vitamin peka panas, Boswellia AKBA + MSM, serta saponin Yucca 60% diaplikasikan dalam matriks pelindung mikro—menjaga aktivitas biologisnya hingga mencapai saluran cerna."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Thermal Bypass:", "Perlindungan Termal:") + '</strong> ' + tx("Avoids >110°C extruder barrel heat shock on probiotics and vitamins", "Menghindari kerusakan panas ekstruder >110°C pada bakteri baik &amp; vitamin") + '</li>' +
                  '<li><strong>' + tx("Gastric Transit:", "Ketahanan Lambung:") + '</strong> ' + tx("Lipid-matrix coating buffers low gastric pH en route to the ileum &amp; colon", "Matriks pelindung membantu ketahanan melewati asam lambung menuju usus") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* STEP 04: TROPICAL LIPID ANTIOXIDATION & 4-LAYER NO AIR-HOLE LAMINATE (IMAGES 06 & 07) */
      '<section id="s3-barrier-sci" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("STEP 04 • TROPICAL SHELF-LIFE &amp; PACKAGING MATERIALS SCIENCE", "TAHAP 04 • SAINS KETAHANAN SIMPAN &amp; MATERIAL KEMASAN TROPIS") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Dual Defense Against Indonesian Heat &amp; 75–90% Humidity: Natural Tocopherols + 4-Layer NO AIR-HOLE Film",
              "Pertahanan Ganda di Iklim Tropis Indonesia (75–90% RH): Tokoferol Alami + Laminasi 4-Lapis NO AIR-HOLE"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead" style="margin-bottom:44px;">' +
            tx(
              "In Southeast Asia's warm maritime warehouses, unsaturated fatty acids oxidize rapidly if exposed to humid air—generating rancid aldehydes and ketones that cause food refusal and loose stools.",
              "Di gudang beriklim panas dan lembap Asia Tenggara, asam lemak tak jenuh cepat tengik bila terpapar udara lembap—memicu penolakan makan serta gangguan pencernaan."
            ) +
          '</p>' +

          '<div class="dz-s1-split" style="margin-bottom:76px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage03/s3-06-tocopherol-rosemary-lipid-shield.png" alt="Natural Mixed Tocopherols Vitamin E and Rosemary Extract" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>INTERNAL LIPID RADICAL QUENCHING</strong>' +
                '<span>' + tx("Mixed Tocopherols (Vitamin E) + Rosemary Extract • 0% BHA / BHT / Ethoxyquin", "Tokoferol Campuran (Vit E) + Ekstrak Rosemary • 0% BHA / BHT / Ethoxyquin") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Natural Free-Radical Chain Termination (AV &amp; POV Stability)", "Pemutusan Rantai Radikal Bebas Alami (Stabilitas Bilangan Asam &amp; Peroksida)") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Instead of synthetic chemical preservatives (BHA, BHT, or Ethoxyquin), DAZZLE stabilizes animal and marine omega oils with natural mixed tocopherols (Vitamin E isomers) and rosemary diterpenes (carnosic acid &amp; carnosol) that donate hydrogen atoms to neutralize lipid peroxyl radicals—maintaining clean Acid Value (AV) and Peroxide Value (POV) profiles across an 18-month shelf life.",
                  "Tanpa pengawet kimia sintetis (BHA, BHT, atau Ethoxyquin), DAZZLE menstabilkan minyak hewani dan omega salmon menggunakan tokoferol alami (isomer Vitamin E) serta diterpen rosemary (asam karnosat) yang menetralkan radikal peroksil lemak—menjaga stabilitas Bilangan Asam (AV) dan Peroksida (POV) sepanjang umur simpan 18 bulan."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("4-Layer Metallic Barrier Laminate &amp; Zero Pin-Hole Engineering", "Laminasi Pelindung Logam 4-Lapis &amp; Rekayasa Tanpa Lubang Jarum (NO AIR-HOLE)") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Conventional bulk sacks perforate tiny pin-holes so trapped air escapes during pallet stacking—inadvertently inviting moisture vapor, oxygen, Aspergillus mold spores, and tropical storage mites inside. DAZZLE uses an unperforated multi-layer aluminum-polymer barrier (minimizing OTR &amp; WVTR) equipped with heavy-duty resealable zippers on 1.50 Kg bags and precision one-way degassing valves on 15.00 Kg breeder sacks.",
                  "Karung pakan konvensional sering diberi lubang jarum mikro agar mudah ditumpuk di palet—namun celah ini mengundang uap air tropis, oksigen, spora jamur Aspergillus, dan kutu gudang masuk ke dalam pakan. DAZZLE menggunakan laminasi aluminium-polimer 4-lapis tanpa lubang udara (NO AIR-HOLE) dengan zipper kedap pada kemasan 1,50 Kg serta katup buang satu arah (one-way air valve) pada sak 15,00 Kg."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Low OTR &amp; WVTR Barrier</span>' +
                '<span class="dz-s2-chip">0 Pin-Holes (Pest &amp; Mold Block)</span>' +
                '<span class="dz-s2-chip">1.50 Kg Resealable Zipper</span>' +
                '<span class="dz-s2-chip">15.00 Kg One-Way Air Valve</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage03/s3-07-four-layer-no-airhole-laminate.png" alt="4-Layer Metallic Barrier Packaging Deflecting Water Vapor and Oxygen" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>4-LAYER OTR / WVTR TROPICAL SHIELD</strong>' +
                '<span>' + tx("Blocks Ambient Humidity, Oxygen &amp; Warehouse Pests", "Menangkal Uap Lembap, Oksigen &amp; Serangga Gudang") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* STEP 05: X-RAY INSPECTION, KFIA ACCREDITED COA & MAFRA EXPORT QUARANTINE (IMAGES 08 & 09) */
      '<section id="s3-coa-quarantine" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("STEP 05 • VERIFIABLE THIRD-PARTY ASSURANCE &amp; TRACEABILITY", "TAHAP 05 • VERIFIKASI LABORATORIUM INDEPENDEN &amp; KETERTELUSURAN") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Zero Falsified Numbers: Inline X-Ray Scanning, Independent KFIA COA &amp; 24-Month Lot Archive",
              "Transparansi Data Teruji: Pemindaian X-Ray, Sertifikat Resmi KFIA &amp; Arsip Sampel 24 Bulan"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Every export batch dispatched to PT. SISTAR Indonesia carries verifiable physical safety logs and Korean government-recognized analytical documentation.",
              "Setiap batch ekspor yang dikirimkan kepada PT. SISTAR Indonesia dilengkapi catatan keamanan fisik otomatis serta dokumen analisis laboratorium resmi Korea."
            ) +
          '</p>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:1/1;"><img src="./storage/stage03/s3-08-xray-metal-seal-inspection.png" alt="Inline X-Ray and Metal Foreign Body Pouch Inspection" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GATE 04A • AUTOMATED PHYSICAL SAFETY</span>' +
                  '<h3>' + tx("100% Inline X-Ray Density, Metal Detection &amp; Hermetic Seal Check", "Inspeksi X-Ray Otomatis, Deteksi Logam &amp; Uji Kerapatan Segel") + '</h3>' +
                  '<p>' +
                    tx(
                      "Every sealed 70g, 1.50 Kg, 15.00 Kg, and soft functional pack travels through dual-energy X-ray density scanners, ferrous/non-ferrous/stainless-steel metal detectors, check-weighers, and pressure seal-integrity stations—automatically rejecting any irregular pouch prior to master-carton boxing.",
                      "Setiap kemasan 70g, 1,50 Kg, 15,00 Kg, maupun lini soft melewati pemindai densitas X-ray, detektor logam besi/non-besi/baja nirkarat, timbangan presisi otomatis, serta uji kekuatan segel kedap udara sebelum dikemas ke dalam karton induk."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Foreign-Body Defense:", "Deteksi Benda Asing:") + '</strong> ' + tx("Screens high-density mineral, calcified bone, glass, and metallic fragments", "Menyaring fragmen logam, tulang keras berlebih, maupun benda asing padat") + '</li>' +
                  '<li><strong>' + tx("Weight &amp; Seal Precision:", "Presisi Berat &amp; Segel:") + '</strong> ' + tx("Automated load-cell checkweighing + thermal seam verification", "Penimbangan otomatis setiap unit + verifikasi kerapatan kelim panas") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:1/1;"><img src="./storage/stage03/s3-09-kfia-coa-mafra-lot-archive.png" alt="KFIA Certificate of Analysis Dossier and 24-Month Retained Lot Vials" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">GATE 04B • REGULATORY &amp; COA GOVERNANCE</span>' +
                  '<h3>' + tx("KFIA Accredited COA, MAFRA Veterinary Quarantine &amp; 24-Month Lot Retention", "Sertifikat Analisis KFIA, Karantina Ekspor MAFRA &amp; Arsip Lot 24 Bulan") + '</h3>' +
                  '<p>' +
                    tx(
                      "Finished batches are independently assayed by the Korea Feed Ingredients Association (KFIA — Korean government-designated feed testing institute) to verify Crude Protein, Fat, Fiber, Ash, Calcium, Phosphorus, and Moisture against guaranteed specifications, accompanied by MAFRA export veterinary health certificates and 24-month retained factory reference vials.",
                      "Produk jadi diuji secara independen oleh Korea Feed Ingredients Association (KFIA — lembaga pengujian pakan resmi yang ditunjuk pemerintah Korea) guna memvalidasi kadar Protein, Lemak, Serat, Abu, Kalsium, Fosfor, dan Kelembapan dalam Certificate of Analysis (COA), disertai sertifikat kesehatan ekspor MAFRA dan penyimpanan sampel referensi pabrik selama 24 bulan."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Official Export Chain:", "Rantai Resmi Ekspor:") + '</strong> ' + tx("SAJO DONGAONE Korea -> MAFRA Quarantine -> PT. SISTAR Indonesia Official Import", "SAJO DONGAONE Korea -> Karantina MAFRA -> Impor Resmi PT. SISTAR Indonesia") + '</li>' +
                  '<li><strong>' + tx("Full Lot Traceability:", "Ketertelusuran Penuh:") + '</strong> ' + tx("Production timestamp &amp; batch code linked from raw silo to Indonesian warehouse", "Kode lot produksi terhubung penuh dari silo bahan baku hingga gudang Indonesia") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* STEP 06: FRESH-BATCH RPF & STANDARDIZED PALLET / 20FT FCL MATRIX (IMAGE 10) */
      '<section id="s3-pallet-rpf" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("STEP 06 • MADE-TO-ORDER FRESH-BATCH RPF &amp; EXPORT LOGISTICS", "TAHAP 06 • PRODUKSI SEGAR BERBASIS RPF &amp; LOGISTIK PALET EKSPOR") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Zero Aged Warehouse Stock: 3-Month Fresh-Batch RPF &amp; 10-Pallet (20ft FCL) Loading Architecture",
              "Tanpa Stok Lama di Gudang Pabrik: Model Fresh-Batch RPF &amp; Standar Muatan 10 Palet (Kontainer 20 Kaki)"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "SAJO DONGAONE holds zero stale finished inventory—every export container is freshly extruded to order. Through Rolling Purchase Forecast (RPF) alignment (minimum 3-month production &amp; shipping lead time), PT. SISTAR Indonesia delivers maximum remaining shelf life and palletized container efficiency.",
              "SAJO DONGAONE tidak menimbun stok lama—setiap kontainer ekspor diproduksi segar sesuai pesanan (made-to-order). Melalui penyelarasan Rolling Purchase Forecast (RPF) dengan waktu tunggu minimal 3 bulan, PT. SISTAR Indonesia menghadirkan umur simpan maksimal serta efisiensi muatan kontainer penuh 10 palet."
            ) +
          '</p>' +

          '<div class="dz-s2-pano-card">' +
            '<img src="./storage/stage03/s3-10-fresh-batch-20ft-fcl-loading.png" alt="10 Export Pallets Ready for 20ft FCL Container Loading" loading="lazy">' +
            '<div class="dz-s2-zero-grid">' +
              '<div class="dz-s2-zero-item"><strong>MADE-TO-ORDER</strong><span>' + tx("Fresh Korean extrusion per confirmed export batch", "Produksi segar pabrik Korea sesuai pesanan") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>3-MO RPF LEAD</strong><span>' + tx("Scheduled raw-material &amp; line slot optimization", "Penjadwalan bahan segar &amp; efisiensi lini pabrik") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>18-MO SHELF LIFE</strong><span>' + tx("Maximized remaining retail &amp; clinic sell-out window", "Sisa umur simpan maksimal saat tiba di Indonesia") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>10 PALLETS / 20FT</strong><span>' + tx("2,040 commercial bags + 5,400 pcs 70g trial benchmark", "2.040 sak komersial + 5.400 pcs sampel 70g (1 palet)") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>ZERO PUBLIC PRICE</strong><span>' + tx("Confidential B2B quotations via PT. SISTAR Indonesia", "Penawaran harga khusus mitra resmi B2B") + '</span></div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s2-table-wrap">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th style="width:24%;">' + tx("Product Tier &amp; Format", "Kategori &amp; Ukuran Kemasan") + '</th>' +
                  '<th style="width:18%;">' + tx("Carton Packing", "Isi per Karton") + '</th>' +
                  '<th style="width:22%;">' + tx("1 Full Pallet Capacity", "Kapasitas per 1 Palet") + '</th>' +
                  '<th style="width:22%;">' + tx("Barrier Packaging Type", "Teknologi Kemasan Kedap") + '</th>' +
                  '<th style="width:14%;">' + tx("Shelf Life", "Umur Simpan") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr>' +
                  '<td><strong>' + tx("Dry Core Retail Pouch — 1.50 Kg", "Kemasan Ritel Kibble Kering — 1,50 Kg") + '</strong><br><small style="color:var(--dz-muted);">Cat FLUTD • Dog Small 5mm • Dog All-Stage 7mm</small></td>' +
                  '<td><span class="dz-s2-mono">10 Bags / Box</span><br><small style="color:var(--dz-muted);">15.00 Kg net / box</small></td>' +
                  '<td><span class="dz-s2-mono">36 Boxes = 360 Bags</span><br><small style="color:var(--dz-muted);">540.0 Kg net / pallet</small></td>' +
                  '<td>' + tx("4-Layer NO AIR-HOLE Barrier + Resealable Top Zipper", "Laminasi 4-Lapis NO AIR-HOLE + Kunci Zipper Kedap") + '</td>' +
                  '<td><span class="dz-s2-mono">18 Months</span></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Dry Core Breeder / Bulk Sack — 15.00 Kg", "Kemasan Bulk Breeder / Klinik — 15,00 Kg") + '</strong><br><small style="color:var(--dz-muted);">Cat FLUTD • Dog Small 5mm • Dog All-Stage 7mm</small></td>' +
                  '<td><span class="dz-s2-mono">Individual Heavy Sack</span><br><small style="color:var(--dz-muted);">15.00 Kg net / sack</small></td>' +
                  '<td><span class="dz-s2-mono">60 Sacks / Pallet</span><br><small style="color:var(--dz-muted);">900.0 Kg net / pallet</small></td>' +
                  '<td>' + tx("Heavy Multi-Layer NO AIR-HOLE + One-Way Degassing Air Valve", "Sak Multi-Lapis NO AIR-HOLE + Katup Udara Satu Arah") + '</td>' +
                  '<td><span class="dz-s2-mono">18 Months</span></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("B2B Palatability Trial Sachet — 70g", "Kemasan Sampel Uji Palatabilitas B2B — 70g") + '</strong><br><small style="color:var(--dz-muted);">Countertop conversion engine for pet shops &amp; clinics</small></td>' +
                  '<td><span class="dz-s2-mono">150 Sachets / Box</span><br><small style="color:var(--dz-muted);">10.50 Kg net / master carton</small></td>' +
                  '<td><span class="dz-s2-mono">36 Boxes = 5,400 Pcs</span><br><small style="color:var(--dz-muted);">378.0 Kg net / full trial pallet</small></td>' +
                  '<td>' + tx("Hermetic Nitrogen/Barrier Foil Trial Sachet", "Sachet Foil Kedap Udara Sekali Saji") + '</td>' +
                  '<td><span class="dz-s2-mono">18 Months</span></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("2nd-Gen Functional Soft Trial — 40g", "Sampel Fungsional Soft Hand Cook — 40g") + '</strong><br><small style="color:var(--dz-muted);">Tear Stains • Bronchi (18% tender moisture)</small></td>' +
                  '<td><span class="dz-s2-mono">200 Packs / Box</span><br><small style="color:var(--dz-muted);">8.00 Kg net / box</small></td>' +
                  '<td><span class="dz-s2-mono">36 Boxes = 7,200 Pcs</span><br><small style="color:var(--dz-muted);">288.0 Kg net / pallet</small></td>' +
                  '<td>' + tx("High-Moisture Barrier Pouch (Zero Sugar / Zero Dust)", "Pouch Kedap Kelembapan 18% (Tanpa Gula/Debu)") + '</td>' +
                  '<td><span class="dz-s2-mono">18 Months</span></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("2nd-Gen Functional Soft Retail — 800g", "Kemasan Ritel Soft Hand Cook — 800g") + '</strong><br><small style="color:var(--dz-muted);">Tear Stains • Bronchi (200g × 4 inner packs)</small></td>' +
                  '<td><span class="dz-s2-mono">12 Packs / Box</span><br><small style="color:var(--dz-muted);">9.60 Kg net / box</small></td>' +
                  '<td><span class="dz-s2-mono">36 Boxes = 432 Packs</span><br><small style="color:var(--dz-muted);">345.6 Kg net / pallet</small></td>' +
                  '<td>' + tx("4 × 200g Individually Sealed Freshness Pouches Inside", "4 × 200g Kemasan Dalam Terpisah Penjaga Kelembapan") + '</td>' +
                  '<td><span class="dz-s2-mono">18 Months</span></td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s1-btn-row" style="margin-top:34px;">' +
            '<a class="dz-s1-btn-primary" href="' + route("b2b-partnership.html") + '">' + tx("Explore 20ft FCL &amp; RPF Partner Benefits →", "Pelajari Keunggulan Kontainer 20 Kaki &amp; RPF →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Configure SKU &amp; Pallet Inquiry →", "Susun Permintaan SKU &amp; Palet B2B →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE ARCHIVE DIVIDER FOR ORIGINAL <main> CONTENT & IMAGES */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL FACILITY &amp; INGREDIENT ARCHIVE (ALL EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP ASLI FASILITAS &amp; BAHAN BAKU (SELURUH TEKS &amp; GAMBAR ASLI TETAP UTUH DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage3Facility);
  } else {
    renderStage3Facility();
  }
})();