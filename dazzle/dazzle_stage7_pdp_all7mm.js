/* ==========================================================================
   DAZZLE Stage 7 — Clinical Product Dossier #2: Dog All-Stage Lamb & Rice (7mm)
   Target Pages: product__dazzle-lamb-rice-dog-food.html (EN) &
                 id__product__dazzle-lamb-rice-dog-food.html (ID)
   - Non-destructively prepends 6 clinical sections + 10 sisPet-stamped visuals
   - Interactive Multi-Dog / Kennel 1.50 Kg & 15.00 Kg Consumption Calculator
   - Official PT. SISTAR Indonesia Importer Clarification Banner above archive
   - Preserves all existing <main> content & existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var pathName = (window.location.pathname.split("/").pop() || "product__dazzle-lamb-rice-dog-food.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waLink(msg) { return "https://wa.me/" + WA_MAIN_INTL + "?text=" + encodeURIComponent(msg); }

  var ME_KCAL_KG = 3360.0;
  var selectedSkuTier = "15.00 Kg Breeder & Multi-Dog One-Way Air-Valve Sack (60 sacks/pallet)";

  function renderStage7AllStage7mm() {
    if (document.getElementById("dz-stage7-pdp-all7mm")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage7-pdp-all7mm";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK SCIENTIFIC SECTION ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("FORMULA 02 DOSSIER:", "DOSSIER FORMULA 02:") + '</span>' +
        '<a href="#s7-dental-propolis">' + tx("01. 7mm Dental Shear &amp; Oral Propolis", "01. Kibble 7mm &amp; Propolis Mulut") + '</a>' +
        '<a href="#s7-lamb-carnitine">' + tx("02. Lamb Protein &amp; L-Carnitine Shuttle", "02. Domba Murni &amp; L-Karnitin") + '</a>' +
        '<a href="#s7-cap-mobility">' + tx("03. 1.10:1 Ca:P Bone &amp; Hip AKBA+MSM", "03. Tulang Ca:P 1,10:1 &amp; Sendi") + '</a>' +
        '<a href="#s7-kennel-calc">' + tx("04. Multi-Dog &amp; 15 Kg Valve Calculator", "04. Kalkulator Multi-Anjing &amp; 15 Kg") + '</a>' +
        '<a href="#s7-b2b-skus">' + tx("05. 5–40 Kg Chart &amp; B2B Pallet SKUs", "05. Tabel Porsi 5–40 Kg &amp; SKU B2B") + '</a>' +
      '</div></div>' +

      /* HERO: FORMULA SWITCHER + ALL-STAGE 7MM CLINICAL OVERVIEW (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<nav class="dz-pdp-switcher" aria-label="5 Clinical Formulas Switcher">' +
            '<a href="' + route("product__dazzle-small-breed-dog-food.html") + '">01 • Dog Small Breed 5mm</a>' +
            '<a href="' + route("product__dazzle-lamb-rice-dog-food.html") + '" class="is-current">02 • Dog All-Stage 7mm</a>' +
            '<a href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">03 • Cat FLUTD 32% CP</a>' +
            '<a href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">04 • Soft Tear Stains</a>' +
            '<a href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("CANINE CLINICAL FORMULA 02 • 7.0 MM DENTAL CRUNCH • ALL LIFE STAGES", "FORMULA KLINIS ANJING 02 • KIBBLE DENTAL 7,0 MM • SEMUA USIA") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "DAZZLE Dog All-Stage — Lamb &amp; Rice (7mm Dental Shear, L-Carnitine &amp; 1.10:1 Ca:P)",
                  "DAZZLE Anjing Semua Usia — Domba &amp; Beras (Dental 7mm, L-Karnitin &amp; Ca:P 1,10:1)"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead" style="margin-bottom:14px;">' +
                tx(
                  "Formulated at SAJO DONGAONE's Dangjin HACCP plant for medium-to-large breeds, active companions, growing puppies, and multi-dog households. Combines a 7.0mm aerated dental-shear kibble and oral Bee Propolis with Pork-Free Australian lamb (28.0% CP), lean 14.0% lipid density (~3,360 kcal/kg modeled ME) paired with L-Carnitine mitochondrial beta-oxidation, balanced 1.10:1 Calcium-to-Phosphorus skeletal mineralization, and Boswellia AKBA + MSM hip/stifle joint care.",
                  "Diformulasikan di pabrik HACCP SAJO DONGAONE Dangjin untuk anjing ras sedang hingga besar, anjing aktif, masa pertumbuhan, dan rumah multi-anjing. Memadukan kibble berpori 7,0mm pengikis plak gigi serta Propolis lebah dengan domba Australia Bebas Babi (28,0% CP), kadar lemak terukur 14,0% (~3.360 kkal/kg estimasi ME) bersama L-Karnitin pembakar lemak, rasio Kalsium:Fosfor 1,10:1 penopang tulang, serta proteksi sendi panggul/lutut Boswellia AKBA + MSM."
                ) +
              '</p>' +

              '<div class="dz-pdp-breed-chips">' +
                '<span class="dz-pdp-breed-chip">Welsh Corgi &amp; Beagle</span>' +
                '<span class="dz-pdp-breed-chip">Shiba Inu &amp; Spitz</span>' +
                '<span class="dz-pdp-breed-chip">Border Collie</span>' +
                '<span class="dz-pdp-breed-chip">Golden &amp; Labrador Retriever</span>' +
                '<span class="dz-pdp-breed-chip">German Shepherd &amp; Husky</span>' +
                '<span class="dz-pdp-breed-chip">Multi-Dog &amp; Kennel Homes</span>' +
              '</div>' +

              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s7-b2b-skus">' + tx("Configure 1.50 Kg / 15.00 Kg B2B Inquiry ↓", "Susun Permintaan B2B 1,50 Kg / 15,00 Kg ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="#s7-kennel-calc">' + tx("Multi-Dog &amp; Kennel Sack Calculator ↓", "Kalkulator Multi-Anjing &amp; Sak 15 Kg ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-01-allstage-7mm-hero-multidog.jpg" alt="DAZZLE All-Stage 7mm Golden Retriever Welsh Corgi and Border Collie">' +
              '<div class="dz-s1-caption">' +
                '<strong>7.0 MM DENTAL CRUNCH • ANNEX A ACTIVE QUOTA</strong>' +
                '<span>' + tx("70g × 150 Trial • 1.50 Kg Zipper • 15.00 Kg Air-Valve", "Sampel 70g × 150 • Zipper 1,50 Kg • Katup Udara 15,00 Kg") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER STRIP */
          '<div class="dz-pdp-ga-strip">' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Protein", "Protein Kasar") + '</small><strong>≥ 28.0%</strong><span>31.1% Dry Matter</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Fat", "Lemak Kasar") + '</small><strong>≥ 14.0%</strong><span>15.6% DM + L-Carnitine</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Fiber / Ash", "Serat / Abu") + '</small><strong>≤ 4.5 / 9.5%</strong><span>Firm Stool Transit</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Calcium : Phos", "Kalsium : Fosfor") + '</small><strong>1.10 : 1</strong><span>Ca ≥1.1% • P ≥1.0%</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Modeled ME", "Estimasi Energi") + '</small><strong>~3,360</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Oral &amp; Kibble", "Gigi &amp; Kibble") + '</small><strong>7.0 mm</strong><span>Honeycomb + Propolis</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: 7.0MM CARNASSIAL DENTAL SHEAR & ORAL BEE PROPOLIS BIOFILM CARE (IMAGES 02 & 03) */
      '<section id="s7-dental-propolis" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-02-carnassial-7mm-dental-shear-model.jpg" alt="Canine Carnassial Molar Model and 7mm Dental Crunch Kibbles" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CARNASSIAL TOOTH PENETRATION (~179.6 MM³)</strong>' +
                '<span>' + tx("2.74× Volume &amp; 1.96× Cross-Section Plane vs. 5mm Micro-Kibble", "Volume 2,74× &amp; Bidang Kontak Gigi 1,96× dibanding Kibble 5mm") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("ORAL BIOMECHANICS 01 • SUPRAGINGIVAL PLAQUE SHEAR", "BIOMEKANIKA MULUT 01 • PENGIKISAN PLAK MEKANIS") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "7.0mm Honeycomb Cellular Porosity — Mechanical Plaque Wiping Before Tartar Mineralizes",
                  "Porositas Seluler 7,0mm — Mengikis Lapisan Plak Lunak Sebelum Mengeras Menjadi Karang Gigi"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Soft dental plaque biofilm begins mineralizing with salivary calcium-phosphate salts into hard calculus within 48–72 hours if left undisturbed on canine carnassial teeth (upper fourth premolar P4 and lower first molar M1). At ~179.6 mm³ spherical volume (2.74× larger than a 5mm micro-kibble, with 1.96× wider cross-sectional bite plane), DAZZLE's twin-screw aerated 7.0mm matrix encourages deliberate molar biting so tooth cusps penetrate the crisp starch-protein lattice—creating gentle mechanical shear along the crown surface.",
                  "Lapisan biofilm plak lunak pada gigi geraham pemotong anjing (premolar P4 atas dan molar M1 bawah) mulai mengeras menjadi karang gigi akibat endapan mineral air liur dalam 48–72 jam bila tidak tersentuh. Dengan volume butir ~179,6 mm³ (2,74× lebih besar dan bidang kontak gigitan 1,96× lebih lebar dibanding kibble 5mm), struktur berpori 7,0mm DAZZLE mendorong gigitan geraham aktif sehingga puncak gigi menembus matriks renyah dan membantu menyapu plak lunak secara mekanis."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("ORAL PHYTO-CHEMISTRY 02 • PROPOLIS FLAVONOID SHIELD", "FITOKIMIA MULUT 02 • PERLINDUNGAN FLAVONOID PROPOLIS") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Natural Bee Propolis Polyphenols Supporting Gingival Comfort &amp; Cleaner Canine Breath",
                  "Polifenol Propolis Lebah Alami untuk Kenyamanan Gusi &amp; Napas Anjing Lebih Segar"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Mechanical crunching is paired with biochemical oral care. Natural Bee Propolis supplies flavonoids and phenolic esters (including pinocembrin, galangin, and caffeic acid phenethyl ester) recognized in veterinary oral research for helping calm gingival mucosal irritation and discouraging odor-forming anaerobic oral bacteria that release volatile sulfur compounds.",
                  "Tekstur pengikis plak dipadukan dengan perlindungan biokimia rongga mulut. Ekstrak Propolis lebah alami menyuplai flavonoid dan ester fenolik (seperti pinocembrin, galangin, dan CAPE) yang dikenal mendukung ketenangan jaringan gusi serta membantu menekan bakteri anaerob pemicu senyawa sulfur penyebab bau mulut (halitosis)."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">7.0mm Honeycomb Crunch</span>' +
                '<span class="dz-s2-chip">Propolis Flavonoids (CAPE)</span>' +
                '<span class="dz-s2-chip">Gingival &amp; Breath Hygiene</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-03-propolis-flavonoid-gingival-shield.jpg" alt="Raw Bee Propolis Resin Extract Droplet and Honeycomb" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>DUAL MECHANICAL + BIOCHEMICAL ORAL CARE</strong>' +
                '<span>' + tx("7mm Shear Matrix + Natural Bee Propolis Extract", "Sinergi Tekstur Renyah 7mm + Ekstrak Propolis Alami") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: ALL-STAGE LAMB & FERMENTED AMINO ACIDS + L-CARNITINE BETA-OXIDATION (IMAGES 04 & 05) */
      '<section id="s7-lamb-carnitine" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("METABOLIC CONDITIONING • LEAN MUSCLE &amp; MITOCHONDRIAL FAT SHUTTLE", "METABOLISME OTOT &amp; PEMBAKARAN LEMAK MITOKONDRIA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Sustaining Lean Muscle Mass Without Post-Sterilization Weight Creep",
              "Menjaga Massa Otot Padat Tanpa Risiko Kegemukan Pasca-Steril atau Kurang Gerak"
            ) +
          '</h2>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage07/s7-04-lamb-rice-allstage-amino-pantry.jpg" alt="Pork-Free Lamb Rib Chops Steamed White Rice and Fermented Amino Acids" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">PROTEIN &amp; STARCH • PORK-FREE ALL-STAGE DIGESTIBILITY</span>' +
                  '<h3>' + tx("28.0% Clean Lamb &amp; Low-VBN Poultry + Fermented Free L-Amino Acids", "28,0% Domba Bersih &amp; Unggas Rendah VBN + L-Asam Amino Fermentasi") + '</h3>' +
                  '<p>' +
                    tx(
                      "Delivers 28.0% As-Fed Crude Protein (31.1% Dry Matter — exceeding AAFCO adult maintenance minimum of 18.0% DM and puppy growth minimum of 22.5% DM) sourced from Pork-Free Australian lamb, Charmfre Korean poultry meal, and Daesang PROTAM fermented L-Lysine/L-Glutamate paired with HTST-gelatinized white rice.",
                      "Menghadirkan 28,0% Protein Kasar (31,1% Bahan Kering — melampaui batas minimum dewasa AAFCO 18,0% DM maupun pertumbuhan puppy 22,5% DM) dari domba Australia Bebas Babi, tepung unggas murni Charmfre Korea, serta asam amino fermentasi Daesang PROTAM bersama beras putih matang berdaya cerna tinggi."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Caloric Balance:", "Proporsi Kalori:") + '</strong> ' + tx("29.2% Protein ME • 35.4% Lipid ME • 35.4% Digestible Carbohydrate ME", "29,2% Kalori Protein • 35,4% Kalori Lemak • 35,4% Karbohidrat Tercerna") + '</li>' +
                  '<li><strong>' + tx("99.15% Premix:", "Premiks 99,15%:") + '</strong> ' + tx("Rotary vacuum animal-oil infusion keeps big-bag meals palatable without excess salt", "Infusi minyak hewani vakum menjaga kelezatan hingga dasar sak tanpa garam berlebih") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage07/s7-05-lcarnitine-mitochondria-beta-ox.jpg" alt="L-Carnitine Mitochondrial Membrane Fatty Acid Beta-Oxidation" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">LIPID METABOLISM • CPT-I MITOCHONDRIAL SHUTTLE</span>' +
                  '<h3>' + tx("Calibrated 14.0% Fat + L-Carnitine Fatty-Acid Beta-Oxidation", "Lemak Terukur 14,0% + L-Karnitin Pengubah Lemak Menjadi Energi ATP") + '</h3>' +
                  '<p>' +
                    tx(
                      "Medium and large breeds living indoors—such as Corgis, Beagles, Labradors, and neutered family dogs—gain excess adipose weight easily, overloading hip and knee joints. DAZZLE moderates Crude Fat to 14.0% (~3,360 kcal/kg modeled ME) and fortifies L-Carnitine, the essential cofactor for carnitine palmitoyltransferase-I (CPT-I) that shuttles long-chain fatty acids into skeletal-muscle and cardiac mitochondria for clean ATP beta-oxidation.",
                      "Ras sedang dan besar yang tinggal di rumah—seperti Corgi, Beagle, Labrador, maupun anjing pasca-steril—mudah mengalami kenaikan lemak tubuh yang membebani sendi. DAZZLE mengkalibrasi lemak pada 14,0% (~3.360 kkal/kg estimasi ME) dan memperkaya L-Karnitin, kofaktor enzim CPT-I yang mengangkut asam lemak rantai panjang menembus membran mitokondria otot dan jantung untuk dibakar menjadi energi bersih."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Body Condition Target:", "Target Kondisi Tubuh:") + '</strong> ' + tx("Supports ideal BCS 4–5/9 waist tuck while preserving lean muscle tone", "Mendukung berat badan ideal (BCS 4–5/9) sekaligus menjaga kepadatan otot") + '</li>' +
                  '<li><strong>' + tx("Cardiac &amp; Stamina Aid:", "Stamina &amp; Jantung:") + '</strong> ' + tx("Assists myocardial fatty-acid utilization in active &amp; aging medium/large dogs", "Mendukung efisiensi energi otot jantung pada anjing aktif maupun senior") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: 1.10:1 CALCIUM:PHOSPHORUS OSTEOLOGY & HIGH-LOAD HIP/STIFLE MOBILITY (IMAGES 06 & 07) */
      '<section id="s7-cap-mobility" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-06-balanced-cap110-skeletal-growth.jpg" alt="Calcium and Phosphorus Mineral Dishes Beside Canine Forelimb Bone Model" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>PRECISION 1.10 : 1 CALCIUM-TO-PHOSPHORUS RATIO</strong>' +
                '<span>' + tx("Calcium ≥ 1.1% • Phosphorus ≥ 1.0% • Safe for Growing &amp; Adult Skeletons", "Kalsium ≥ 1,1% • Fosfor ≥ 1,0% • Aman bagi Pertumbuhan &amp; Dewasa") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("OSTEOLOGY &amp; GROWTH SAFETY • 1.10 : 1 MINERAL HOMEOSTASIS", "KESEIMBANGAN MINERAL RANGKA • RASIO Ca:P 1,10 : 1") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Near-1:1 Calcium-to-Phosphorus Engineering Across Puppy Growth, Prime Adulthood &amp; Senior Years",
                  "Rekayasa Kalsium:Fosfor Mendekati 1:1 untuk Keamanan Pertumbuhan Puppy hingga Usia Senior"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Unlike adult dogs, growing medium and large-breed puppies absorb dietary calcium passively in proportion to intake; excessive calcium or skewed Ca:P ratios (>2:1) from cheap bone-heavy meals can disturb endochondral ossification in developing growth plates. By controlling ash (≤9.5%) and calibrating Calcium (≥1.1%) to Phosphorus (≥1.0%) at a tight 1.10:1 ratio, DAZZLE supports steady hydroxyapatite bone mineralization safely across multi-age households.",
                  "Berbeda dari anjing dewasa, anakan (puppy) ras sedang-besar menyerap kalsium secara pasif; kelebihan kalsium atau rasio Ca:P timpang (>2:1) akibat tepung tulang murah dapat mengganggu pematangan lempeng pertumbuhan tulang. Dengan membatasi kadar abu (≤9,5%) dan menjaga Kalsium (≥1,1%) terhadap Fosfor (≥1,0%) pada rasio ketat 1,10:1, DAZZLE menopang kepadatan mineral tulang secara aman untuk rumah dengan anjing lintas usia."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("HIGH-LOAD ORTHOPEDICS • HIP &amp; STIFLE CARTILAGE DEFENSE", "ORTOPEDI BEBAN TINGGI • PROTEKSI SENDI PANGGUL &amp; LUTUT") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Cushioning Hip &amp; Stifle Joints Under Running Impact with Boswellia AKBA + MSM",
                  "Melindungi Bantalan Sendi Panggul &amp; Lutut Anjing Aktif melalui Boswellia AKBA + MSM"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Medium and large breeds (Retrievers, Shepherds, Corgis, Collies) subject coxofemoral (hip) and cranial-cruciate stifle joints to multiples of body weight during running and stair climbing. Daily Boswellia serrata AKBA helps modulate 5-lipoxygenase (5-LOX) leukotriene cartilage stress, while bio-available MSM donates organic sulfur cross-links for shock-absorbing proteoglycans and synovial comfort.",
                  "Anjing ras sedang hingga besar (Retriever, Shepherd, Corgi, Collie) menumpukan beban berlipat ganda pada sendi panggul (hip) dan lutut setiap kali berlari atau menaiki tangga. Kandungan harian AKBA dari Boswellia serrata membantu meredam jalur enzim radang 5-LOX pada kapsul sendi, sementara MSM menyuplai ikatan sulfur organik bagi kelenturan tulang rawan penahan benturan."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Ca:P = 1.10 : 1 Precision</span>' +
                '<span class="dz-s2-chip">Boswellia AKBA (5-LOX Care)</span>' +
                '<span class="dz-s2-chip">MSM Articular Sulfur</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-07-hip-stifle-boswellia-msm-mobility.jpg" alt="Canine Hip Ball-and-Socket Joint Protected by Boswellia and MSM" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>COXOFEMORAL &amp; STIFLE MOBILITY MATRIX</strong>' +
                '<span>' + tx("Daily Preventive Joint Nutrition Without Separate Pill Hassle", "Nutrisi Sendi Harian Praktis Langsung di Dalam Mangkuk Pakan") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: MULTI-DOG YARD/HOME HYGIENE & 15.00 KG BREEDER AIR-VALVE CALCULATOR (IMAGES 08 & 09) */
      '<section id="s7-kennel-calc" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-08-multidog-synbiotic-yucca-lawn.jpg" alt="Beagle and Shiba Inu on Clean Sunlit Patio Beside Yucca Plant" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>MULTI-DOG &amp; KENNEL STOOL HYGIENE</strong>' +
                '<span>' + tx("Triple Synbiotics + ≤4.5% Balanced Fiber + 60% Yucca Saponins", "Sinbiotik 3 Galur + Serat Seimbang ≤4,5% + Saponin Yucca 60%") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("KENNEL &amp; MULTI-DOG DIGESTION • SCFA &amp; UREASE CONTROL", "HIGIENITAS MULTI-ANJING &amp; KENNEL • KONTROL FESES &amp; AMONIA") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "High-Volume Stool Consistency &amp; Kennel Air Freshness via Triple Synbiotics + 60% Yucca",
                  "Kepadatan Feses Terjaga &amp; Area Pemeliharaan Lebih Segar dengan Sinbiotik + Yucca 60%"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "For multi-dog homes, boarding hotels, training schools, and breeders, stool cleanup speed and kennel odor control directly impact daily operations. Calibrated dietary fiber (≤4.5%) works with three probiotic strains (L. paracasei, B. bifidum, B. longum) to produce colonic butyrate for firm, low-residue stools, while 60% North American Yucca schidigera saponins inhibit fecal urease to curb ammonia buildup.",
                  "Bagi rumah multi-anjing, hotel hewan, sekolah pelatihan, dan breeder, kepadatan feses serta pengendalian bau kandang sangat menentukan kenyamanan harian. Serat terukur (≤4,5%) bekerja bersama tiga galur probiotik (L. paracasei, B. bifidum, B. longum) membentuk feses padat minim residu, sedangkan saponin Yucca 60% menekan pembentukan gas amonia."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div class="dz-s5-calc-panel">' +
              '<span class="dz-s1-eyebrow">' + tx("MULTI-DOG &amp; BREEDER CONSUMPTION CALCULATOR (4 – 60 KG)", "KALKULATOR PORSI &amp; DURASI SAK MULTI-ANJING (4 – 60 KG)") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
                tx("Modeled Daily Gram, 1.50 Kg Pouch &amp; 15.00 Kg Air-Valve Sack Estimator", "Estimator Gram Harian &amp; Durasi Habis Kemasan 1,50 Kg / 15,00 Kg") +
              '</h3>' +
              '<p style="font-size:13.6px;color:var(--dz-muted);margin:0 0 18px;line-height:1.68;">' +
                tx("Modeled at ~3,360 kcal/kg (3.360 kcal/g). Set dog count (1 to 20 dogs) to estimate total daily kennel consumption and exact 15.00 Kg air-valve sack turnover.", "Dihitung pada ~3.360 kkal/kg (3,360 kkal/g). Masukkan jumlah anjing (1–20 ekor) untuk menghitung kebutuhan harian rumah atau kennel terhadap sak 15,00 Kg.") +
              '</p>' +

              '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s7-bw">' + tx("Avg Weight (Kg)", "Berat / Ekor (Kg)") + '</label>' +
                  '<input type="number" id="dz-s7-bw" min="3.0" max="65.0" step="1.0" value="15.0">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s7-cnt">' + tx("Number of Dogs", "Jumlah Anjing") + '</label>' +
                  '<input type="number" id="dz-s7-cnt" min="1" max="30" step="1" value="1">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s7-stage">' + tx("Activity Profile", "Profil Aktivitas") + '</label>' +
                  '<select id="dz-s7-stage">' +
                    '<option value="1.5" selected>' + tx("Indoor / Neutered (1.5×)", "Dewasa Steril (1,5×)") + '</option>' +
                    '<option value="1.8">' + tx("Active / Working (1.8×)", "Aktif / Kerja (1,8×)") + '</option>' +
                    '<option value="2.0">' + tx("Growing Puppy (2.0×)", "Puppy Tumbuh (2,0×)") + '</option>' +
                    '<option value="1.3">' + tx("Senior / Weight-Fit (1.3×)", "Senior / Fit (1,3×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Per Dog Daily Ration", "Porsi per Ekor / Hari") + '</small><strong id="dz-s7-perdog">~238 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Total Kennel / Home / Day", "Total Konsumsi / Hari") + '</small><strong id="dz-s7-totalg">~238 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("1.50 Kg Zipper Duration", "Durasi Pouch 1,50 Kg") + '</small><strong id="dz-s7-d15">~6.3 days</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("15.00 Kg Air-Valve Sack", "Durasi Sak 15,00 Kg") + '</small><strong id="dz-s7-d150">~63.0 days</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage07/s7-09-breeder-15kg-airvalve-fresh-scoop.jpg" alt="15.00 Kg NO AIR-HOLE One-Way Degassing Valve Breeder Sack and Scoop" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>15.00 KG ONE-WAY AIR-VALVE BREEDER SACK</strong>' +
                '<span>' + tx("Zero Pin-Holes • Blocks Tropical 75–90% Humidity, Mold &amp; Mites", "Tanpa Lubang Jarum • Menangkal Lembap Tropis, Jamur &amp; Kutu") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5: 5–40 KG FEEDING MATRIX & B2B 3-TIER SKU QUOTE CONFIGURATOR (IMAGE 10) */
      '<section id="s7-b2b-skus" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("ALL-STAGE FEEDING CHART (5–40 KG) &amp; B2B PALLET ORDERING", "TABEL PORSI SEMUA USIA (5–40 KG) &amp; PEMESANAN PALET B2B") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Modeled Medium-to-Large Breed Feeding Matrix &amp; Authorized B2B Packaging Trio",
              "Panduan Porsi Harian Ras Sedang-Besar &amp; Trio Kemasan Resmi Mitra B2B"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,360 kcal/kg; adjust ±15% according to climate, exercise load, and Body Condition Score.",
              "Acuan porsi di bawah dihitung dari rumus NRC (70 × BB^0,75) pada ~3.360 kkal/kg; sesuaikan ±15% menurut aktivitas harian dan skor kondisi tubuh anjing."
            ) +
          '</p>' +

          '<div class="dz-s2-table-wrap" style="margin-bottom:48px;">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + tx("Body Weight", "Berat Badan") + '</th>' +
                  '<th>' + tx("Resting RER", "RER Dasar") + '</th>' +
                  '<th>' + tx("Growing Puppy (2.0×)", "Puppy Tumbuh (2,0×)") + '</th>' +
                  '<th>' + tx("Neutered / Indoor Adult (1.5×)", "Dewasa Steril / Indoor (1,5×)") + '</th>' +
                  '<th>' + tx("Active / Working (1.8×)", "Aktif / Kerja (1,8×)") + '</th>' +
                  '<th>' + tx("Senior / Weight-Fit (1.3×)", "Senior / Fit (1,3×)") + '</th>' +
                  '<th>' + tx("15.00 Kg Sack (at 1.5×)", "Durasi Sak 15 Kg (1,5×)") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td><strong>5.0 Kg</strong> (Jack Russell / Pug)</td><td>~234 kcal</td><td class="dz-s2-mono">~139 g/day</td><td class="dz-s2-mono">~104 g/day</td><td>~125 g/day</td><td>~91 g/day</td><td>~144.2 days (1.5Kg: 14.4d)</td></tr>' +
                '<tr><td><strong>10.0 Kg</strong> (Shiba Inu / Beagle)</td><td>~394 kcal</td><td class="dz-s2-mono">~234 g/day</td><td class="dz-s2-mono">~176 g/day</td><td>~211 g/day</td><td>~152 g/day</td><td>~85.2 days (1.5Kg: 8.5d)</td></tr>' +
                '<tr><td><strong>15.0 Kg</strong> (Welsh Corgi / Cocker)</td><td>~534 kcal</td><td class="dz-s2-mono">~318 g/day</td><td class="dz-s2-mono">~238 g/day</td><td>~286 g/day</td><td>~206 g/day</td><td>~63.0 days (1.5Kg: 6.3d)</td></tr>' +
                '<tr><td><strong>20.0 Kg</strong> (Border Collie / Husky)</td><td>~662 kcal</td><td class="dz-s2-mono">~394 g/day</td><td class="dz-s2-mono">~296 g/day</td><td>~355 g/day</td><td>~256 g/day</td><td>~50.7 days (1.5Kg: 5.1d)</td></tr>' +
                '<tr><td><strong>30.0 Kg</strong> (Golden / Labrador)</td><td>~897 kcal</td><td class="dz-s2-mono">~534 g/day</td><td class="dz-s2-mono">~401 g/day</td><td>~481 g/day</td><td>~347 g/day</td><td>~37.4 days</td></tr>' +
                '<tr><td><strong>40.0 Kg</strong> (German Shepherd / Giant)</td><td>~1,113 kcal</td><td class="dz-s2-mono">~663 g/day</td><td class="dz-s2-mono">~497 g/day</td><td>~596 g/day</td><td>~431 g/day</td><td>~30.2 days</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:28px;">' +
            '<img src="./storage/stage07/s7-10-allstage-7mm-kennel-sku-trio-pano.jpg" alt="All-Stage 7mm B2B Packaging Trio: 70g Trial Box, 1.50 Kg Zipper, 15.00 Kg Breeder Sacks" loading="lazy">' +
          '</div>' +

          '<h3 style="font-size:22px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
            tx("Select Target B2B Format to Request Confidential Partner Terms", "Pilih Format Kemasan B2B untuk Meminta Penawaran Resmi Mitra") +
          '</h3>' +
          '<p style="font-size:14px;color:var(--dz-muted);margin:0;">' +
            tx("Zero Public Price policy enforced by PT. SISTAR Indonesia. High-turnover 15.00 Kg sacks drive repeat volume across breeders, kennels, dog hotels, and multi-dog families.", "Kebijakan Tanpa Harga Publik oleh PT. SISTAR Indonesia. Kemasan 15,00 Kg memiliki perputaran tinggi untuk segmen breeder, kennel, hotel anjing, dan keluarga multi-anjing.") +
          '</p>' +

          '<div class="dz-pdp-sku-selector" id="dz-s7-sku-cards">' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="70g × 150 Pcs Trial Master Carton (10.50 Kg/box • 5,400 pcs/pallet)">' +
              '<small>TIER 01 • COUNTERTOP PALATABILITY PROOF</small>' +
              '<strong>70g × 150 Trial Carton</strong>' +
              '<span>' + tx("10.50 Kg master carton • 36 boxes (5,400 sachets) per full pallet • Instant dental-crunch &amp; aroma sampling", "Karton induk 10,50 Kg • 36 boks (5.400 pcs) per palet • Uji kerenyahan 7mm &amp; kelezatan langsung di toko") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="1.50 Kg Retail Zipper Pouch (10 bags/box • 360 bags/pallet)">' +
              '<small>TIER 02 • HOUSEHOLD RETAIL CORE</small>' +
              '<strong>1.50 Kg Resealable Zipper</strong>' +
              '<span>' + tx("10 bags/box (15.0 Kg) • 36 boxes (360 bags = 540 Kg) per pallet • 4-layer NO AIR-HOLE top-zipper barrier", "10 sak/boks (15,0 Kg) • 36 boks (360 sak = 540 Kg) per palet • Laminasi kedap 4-lapis NO AIR-HOLE") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt is-selected" data-sku-label="15.00 Kg Breeder & Multi-Dog One-Way Air-Valve Sack (60 sacks/pallet)">' +
              '<small>TIER 03 • BREEDER, KENNEL &amp; MULTI-DOG HERO</small>' +
              '<strong>15.00 Kg One-Way Air-Valve</strong>' +
              '<span>' + tx("60 heavy-duty sacks (900 Kg) per pallet • ~30–50 day supply for 20–40 kg dogs • Zero pin-hole humidity block", "60 sak besar (900 Kg) per palet • Pasokan ~30–50 hari anjing 20–40 kg • Katup udara anti-lembap tropis") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" id="dz-s7-wa-cta" href="#" target="_blank" rel="noopener">💬 ' + tx("Request All-Stage 7mm B2B Offer via WhatsApp →", "Minta Penawaran B2B All-Stage 7mm via WhatsApp →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '?sku=DOG-ALL-7MM">' + tx("Add to Multi-SKU Smart Inquiry Form →", "Masukkan ke Formulir Multi-SKU →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">' + tx("Next Formula: Cat FLUTD 32% CP →", "Formula Berikutnya: Kucing FLUTD 32% CP →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* OFFICIAL INDONESIA PRINCIPAL CLARIFICATION BANNER + NON-DESTRUCTIVE ARCHIVE DIVIDER */
      '<div style="padding:0 24px;">' +
        '<div class="dz-reg-clarify-box">' +
          '<strong>' + tx("Official Indonesia Import &amp; B2B Distribution Notice:", "Pemberitahuan Resmi Impor &amp; Distribusi B2B Indonesia:") + '</strong> ' +
          tx(
            "Within the Republic of Indonesia, DAZZLE® (manufactured by SAJO DONGAONE, Dangjin Plant, South Korea) is officially imported and distributed exclusively through PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company, Bandung). Any historical export reference notes preserved in the original manufacturer archive below do not apply to Indonesian B2B trade terms.",
            "Di wilayah Republik Indonesia, produk DAZZLE® (diproduksi oleh SAJO DONGAONE, Pabrik Dangjin, Korea Selatan) diimpor dan didistribusikan secara resmi melalui PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company, Bandung). Catatan referensi ekspor historis pada arsip asli di bawah tidak berlaku untuk ketentuan niaga B2B di Indonesia."
          ) +
        '</div>' +
      '</div>' +

      '<div class="dz-s1-heritage-divider" style="margin-top:24px;">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL PRODUCT SPECIFICATION ARCHIVE (EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP SPESIFIKASI PRODUK ASLI (TEKS &amp; GAMBAR ASLI TETAP DIPERTAHANKAN DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Bind Multi-Dog & Kennel Sack Calculator */
    var bwInput  = document.getElementById("dz-s7-bw");
    var cntInput = document.getElementById("dz-s7-cnt");
    var stSelect = document.getElementById("dz-s7-stage");

    function updateKennelCalc() {
      var bw = parseFloat(bwInput.value);
      if (isNaN(bw) || bw < 1.0) bw = 1.0;
      if (bw > 80.0) bw = 80.0;
      var cnt = parseInt(cntInput.value, 10);
      if (isNaN(cnt) || cnt < 1) cnt = 1;
      if (cnt > 50) cnt = 50;
      var mult = parseFloat(stSelect.value) || 1.5;

      var rer = 70.0 * Math.pow(bw, 0.75);
      var der = rer * mult;
      var perDogG = Math.max(30, Math.round(der / (ME_KCAL_KG / 1000.0)));
      var totalG  = perDogG * cnt;
      var d15     = (1500.0 / totalG).toFixed(1);
      var d150    = (15000.0 / totalG).toFixed(1);

      document.getElementById("dz-s7-perdog").textContent = "~" + perDogG + (isId ? " g / hari" : " g / day");
      document.getElementById("dz-s7-totalg").textContent = totalG >= 1000
        ? ("~" + (totalG / 1000.0).toFixed(2) + (isId ? " kg / hari" : " kg / day"))
        : ("~" + totalG + (isId ? " g / hari" : " g / day"));
      document.getElementById("dz-s7-d15").textContent  = "~" + d15 + (isId ? " hari" : " days");
      document.getElementById("dz-s7-d150").textContent = "~" + d150 + (isId ? " hari" : " days");
    }
    if (bwInput && cntInput && stSelect) {
      bwInput.addEventListener("input", updateKennelCalc);
      cntInput.addEventListener("input", updateKennelCalc);
      stSelect.addEventListener("change", updateKennelCalc);
      updateKennelCalc();
    }

    /* Bind 3-Tier B2B SKU Selector & WhatsApp CTA */
    var waBtn = document.getElementById("dz-s7-wa-cta");
    function syncWaHref() {
      if (!waBtn) return;
      var msg = tx(
        "Hello PT. SISTAR Indonesia (sisPet B2B Desk), please share confidential B2B wholesale / RPF terms for DAZZLE Dog All-Stage Lamb & Rice (7mm Dental) — Preferred Format: " + selectedSkuTier,
        "Halo PT. SISTAR Indonesia (sisPet B2B Desk), mohon informasi harga mitra B2B / RPF untuk DAZZLE Dog All-Stage Lamb & Rice (7mm Dental) — Format Pilihan: " + selectedSkuTier
      );
      waBtn.setAttribute("href", waLink(msg));
    }
    wrap.querySelectorAll(".dz-pdp-sku-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll(".dz-pdp-sku-opt").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        selectedSkuTier = btn.getAttribute("data-sku-label") || selectedSkuTier;
        syncWaHref();
      });
    });
    syncWaHref();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage7AllStage7mm);
  } else {
    renderStage7AllStage7mm();
  }
})();