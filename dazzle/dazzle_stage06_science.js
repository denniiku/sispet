/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 6/20 — Nutritional Biochemistry & Functional Mechanism Hub
   Target Pages: pet-food.html & id__pet-food.html
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-2 sisPet visuals (rebuilt_s02/s2-01..s2-10) +
     preserved original pet-food.html visual assets
   ========================================================================== */
(function () {
  "use strict";

  var SCIENCE_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0042.jpg", "./storage/img_0043.jpg", "./storage/img_0045.png", "./storage/img_0046.png", "./storage/img_0047.png", "./storage/img_0048.png", "./storage/img_0049.png", "./storage/img_0017.png"];

  var FECAL_GRADES = {
    g1: {
      badgeId: "SKOR FESES 1.0 • TERLALU KERAS & KERING",
      badgeEn: "FECAL GRADE 1.0 • OVERLY HARD & DRY PELLETS",
      statusId: "Perlu Tambahan Hidrasi Air Minum",
      statusEn: "Typically Linked to Low Water Intake or Excess Bone Ash",
      descId: "Butiran kecil keras dan rapuh seperti kerikil, umumnya terjadi bila pakan mengandung kadar abu tulang terlalu tinggi atau hewan kurang minum. Pastikan air bersih selalu tersedia; infusi 99,15% DAZZLE PREMIX membantu mendorong keinginan minum secara alami tanpa garam berlebih.",
      descEn: "Hard, dry pellets commonly associated with high bone-ash meals or insufficient water intake. Keep fresh water accessible; DAZZLE's low-sodium 99.15% animal-oil PREMIX helps encourage voluntary drinking."
    },
    g2: {
      badgeId: "SKOR FESES 2.0 – 2.5 • ZONA TARGET IDEAL DAZZLE ★",
      badgeEn: "FECAL GRADE 2.0 – 2.5 • DAZZLE OPTIMAL TARGET ZONE ★",
      statusId: "Penyerapan Usus Halus & Fermentasi Butirat Optimal",
      statusEn: "Balanced Small-Intestinal Uptake & Colonic Butyrate Fermentation",
      descId: "Berbentuk silinder padat namun lentur, bersegmen rapi, mudah diangkat dari lantai atau pasir kucing tanpa meninggalkan bekas lengket, dan minim bau amonia tajam. Mencerminkan daya cerna protein tinggi (>85% target pepsin), fermentasi Sinbiotik 3 Galur menjadi butirat, serta pengikatan amonia oleh saponin Yucca 60%.",
      descEn: "Firm, segmented logs that pick up cleanly from pads or cat litter with minimal sticky residue or sharp ammonia odor. Reflects high protein digestibility (>85% pepsin benchmark), 3-Strain Synbiotic butyrate fermentation, and 60% Yucca ammonia binding."
    },
    g3: {
      badgeId: "SKOR FESES 3.0 – 3.5 • AGAK LEMBEK (MASA TRANSISI)",
      badgeEn: "FECAL GRADE 3.0 – 3.5 • MOIST LOGS (TRANSITION PHASE)",
      statusId: "Umum pada Hari ke-1 s/d ke-4 Pergantian Pakan",
      statusEn: "Common During Days 1–4 of Diet Transition",
      descId: "Masih berbentuk tetapi permukaan lembap dan meninggalkan sedikit jejak saat diangkat. Biasanya muncul bila pergantian dari merek lama dilakukan terlalu cepat tanpa adaptasi mikrobioma 7 hari, atau takaran makan sedikit melebihi kebutuhan kalori harian.",
      descEn: "Retains log shape with a moist sheen that leaves slight residue. Usually appears when switching brands too quickly without a gradual 7-day microbiome transition or feeding slightly above daily DER."
    },
    g4: {
      badgeId: "SKOR FESES 4.0 – 5.0 • TIDAK BERBENTUK / ENCER",
      badgeEn: "FECAL GRADE 4.0 – 5.0 • UNFORMED OR WATERY STOOL",
      statusId: "Perlambat Rasio Transisi / Konsultasi Dokter Hewan",
      statusEn: "Slow Transition Ratio or Consult Your Veterinarian",
      descId: "Tekstur seperti bubur atau cair menandakan transit usus terlalu cepat, sensitivitas alergen pada pakan sebelumnya, atau gangguan pencernaan. Gunakan protokol transisi bertahap 7–10 hari (mulai 25% DAZZLE); bila berlangsung lebih dari 48 jam disertai lesu, konsultasikan ke dokter hewan.",
      descEn: "Pudding-like or watery consistency suggests rapid osmotic transit, dietary sensitivity, or GI upset. Step back to a gentle 25% DAZZLE 7-to-10-day transition, and consult a veterinarian if loose stools persist past 48 hours."
    }
  };

  var activeFecalKey = "g2";
  var calcSpecies    = "cat";
  var calcWeight     = 4.2;
  var calcFactor     = 1.2;

  function renderFecalRubric() {
    var box = document.getElementById("dzr-fecal-detail");
    if (!box || !window.DZR) return;
    var tx = DZR.tx;
    var g  = FECAL_GRADES[activeFecalKey] || FECAL_GRADES.g2;

    box.innerHTML =
      '<span class="dzr-eyebrow' + (activeFecalKey === "g2" ? "" : " is-orange") + '" style="margin-bottom:8px;">' + tx(g.badgeId, g.badgeEn) + '</span>' +
      '<h4 style="margin:0 0 8px;font-size:18px;font-weight:800;color:var(--dzr-ink);">' + tx(g.statusId, g.statusEn) + '</h4>' +
      '<p style="margin:0;font-size:14.2px;line-height:1.74;color:var(--dzr-ink-body);">' + tx(g.descId, g.descEn) + '</p>';

    document.querySelectorAll("[data-dzr-fecal]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-dzr-fecal") === activeFecalKey);
    });
  }

  function renderBioCalc() {
    var out = document.getElementById("dzr-sci-calc-out");
    if (!out || !window.DZR) return;
    var tx = DZR.tx;

    var meVal = (calcSpecies === "cat") ? 3378 : ((calcSpecies === "soft") ? 2950 : ((calcWeight <= 8.0) ? 3445 : 3360));
    var recName = (calcSpecies === "cat")
      ? "Cat Chicken & Salmon (32% CP • ~3,378 kcal/kg)"
      : ((calcSpecies === "soft")
          ? "2nd-Gen Soft Tear Stains / Bronchi (~2,950 kcal/kg)"
          : ((calcWeight <= 8.0) ? "Dog Small Breed 5mm (~3,445 kcal/kg)" : "Dog All-Stage 7mm (~3,360 kcal/kg)"));

    var res = DZR.calcRation(calcWeight, calcFactor, meVal, 1);

    out.innerHTML =
      '<div class="dzr-calc-stat"><small>' + tx("RER Istirahat (70×BB^0,75)", "Resting RER (70×BW^0.75)") + '</small><strong>~' + res.rerKcal + ' kcal</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("DER Harian Terkalibrasi", "Modeled Daily DER") + '</small><strong>~' + res.derKcal + ' kcal</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Estimasi Porsi / Hari", "Est. Daily Ration") + '</small><strong>~' + res.gramsPerPet + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Acuan Formula", "Reference Formula") + '</small><strong style="font-size:13px;line-height:1.35;display:block;margin-top:2px;">' + recName + '</strong></div>';
  }

  function renderScienceHub() {
    var root = document.getElementById("dzr-science-mount");
    if (!root || !window.DZR) return;
    var tx = DZR.tx;

    var origGalleryHtml = SCIENCE_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-sci-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Nutrition Science Original Diagram ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK JUMP ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("INDEKS BIOKIMIA:", "BIO-SCIENCE INDEX:") + '</span>' +
        '<a href="#sci-pept1-umami">' + tx("01. Serapan PEPT1 &amp; Umami 99,15%", "01. PEPT1 Uptake &amp; 99.15% Umami") + '</a>' +
        '<a href="#sci-gut-joint">' + tx("02. Poros SCFA Usus &amp; Sendi AKBA+MSM", "02. SCFA Gut Axis &amp; AKBA+MSM Joints") + '</a>' +
        '<a href="#sci-flutd-yucca">' + tx("03. Kemih Kucing FLUTD &amp; Yucca 60%", "03. Feline FLUTD pH &amp; 60% Yucca") + '</a>' +
        '<a href="#sci-soft-phyto">' + tx("04. Peptida IgE, Pir Korea &amp; Dandelion", "04. IgE Peptides, Korean Pear &amp; Dandelion") + '</a>' +
        '<a href="#sci-matrix-calc">' + tx("05. Matriks DM/ME &amp; Panduan Skor Feses", "05. DM/ME Matrix &amp; Fecal Score Guide") + '</a>' +
        '<a href="#sci-archive">' + tx("06. Galeri Infografis Asli", "06. Original Infographic Archive") + '</a>' +
      '</div></div>' +

      /* HERO: CLINICAL NUTRITION & BIOAVAILABILITY OVERVIEW (s2-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("SAINS NUTRISI &amp; BIOAVAILABILITAS SELULER • DAZZLE × SISPET", "CELLULAR BIOAVAILABILITY &amp; NUTRITIONAL BIOCHEMISTRY • DAZZLE × SISPET") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Bukan Sekadar Angka Protein di Label — Melainkan Seberapa Banyak yang Benar-Benar Diserap Tubuh Hewan Anda",
                  "Beyond Crude Label Percentages — Engineering What Your Dog or Cat Absorbs at the Cellular Level"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Anjing dan kucing memiliki saluran pencernaan yang jauh lebih pendek dibanding manusia. Protein kasar tinggi dari tepung tulang murah yang sulit dicerna cenderung membusuk di usus besar menjadi gas amonia dan feses lembek. Di halaman ini, kami menguraikan seluruh mekanisme biokimia DAZZLE—mulai dari transporter peptida usus halus hingga keseimbangan mineral kemih dan fitonutrien herbal Korea.",
                  "Dogs and cats possess a significantly shorter gastrointestinal tract than humans. High crude-protein numbers derived from poorly digestible bone-heavy meals often pass unabsorbed into the colon, fueling ammonia odor and loose stools. Explore the biochemical architecture behind DAZZLE—from brush-border peptide transport to feline urinary pH balance and Korean phyto-actives."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#sci-pept1-umami">' + tx("Pelajari 8 Mekanisme Biokimia ↓", "Explore 8 Biochemical Mechanisms ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#sci-matrix-calc">' + tx("Cek Tabel Bahan Kering (DM) &amp; Skor Feses ↓", "Check Dry-Matter Matrix &amp; Fecal Guide ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-01-veterinary-nutrition-lab-hero.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-01-veterinary-nutrition-lab-hero.jpg" alt="Korean Veterinary Nutrition &amp; Digestibility Formulation Laboratory">' +
              '<div class="dzr-visual-caption">' +
                '<strong>NUTRITIONAL BIOCHEMISTRY &amp; DIGESTIBILITY LAB</strong>' +
                '<span>' + tx("Fokus pada Ketersediaan Hayati (Bioavailability) &amp; Kesehatan Organ", "Focused on Cellular Bioavailability &amp; Target-Organ Longevity") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: PEPT1 BRUSH-BORDER ABSORPTION & 99.15% DAZZLE PREMIX VS 71.4% GENERIC ENHANCERS (s2-02 & s2-03) */
      '<section id="sci-pept1-umami" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:92px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-02-amino-acid-pept1-absorption.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-02-amino-acid-pept1-absorption.jpg" alt="Small-Intestinal Villus PEPT1 Di- and Tri-Peptide Absorption" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>BRUSH-BORDER PEPT1 TRANSPORTER &amp; PROTAM</strong>' +
                '<span>' + tx("Target Cerna Pepsin &gt;85% • L-Lysine &gt;12% • Glutamic Acid &gt;7%", "Pepsin Digestibility Target &gt;85% • L-Lysine &gt;12% • Glutamate &gt;7%") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("MEKANISME 01 • FISIOLOGI VILI USUS HALUS (PEPT1)", "MECHANISM 01 • ENTEROCYTE PEPT1 PEPTIDE TRANSPORT") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengapa Asam Amino Fermentasi PROTAM &amp; Protein Rendah Abu Diserap Lebih Efisien sebelum Mencapai Kolon",
                  "Why Fermented PROTAM Amino Acids &amp; Low-Ash Proteins Absorb Efficiently Before Reaching the Colon"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Waktu transit makanan di usus halus anjing dan kucing berlangsung singkat. Ketika protein hewani teroksidasi (tinggi VBN) atau bercampur abu tulang berlebih, enzim pepsin lambung dan tripsin pankreas menyisakan residu nitrogen tak tercerna yang memicu gas berbau di kolon.",
                  "Digesta transit through the canine and feline small intestine is brief. When dietary proteins are heat-damaged, elevated in putrefactive nitrogen (VBN), or diluted with heavy bone ash, gastric pepsin and pancreatic trypsin leave unabsorbed nitrogenous residue in the colon."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "DAZZLE memadukan bahan unggas murni Korea (target daya cerna pepsin >85% dan standar kesegaran 0% VBN), domba Australia, serta salmon Atlantik dengan kompleks asam amino fermentasi PROTAM (>70% CP). Di- dan tri-peptida pendek beserta L-Lysine bebas melintasi membran vili enterosit melalui transporter proton-peptida PEPT1 untuk menopang otot, antibodi imun, dan kolagen kulit.",
                  "DAZZLE pairs clean Korean low-ash poultry (>85% pepsin digestibility target and 0% VBN freshness standard), Australian lamb, and Atlantic salmon with fermented PROTAM (>70% CP). Short di- and tri-peptides plus free L-Lysine cross the brush-border membrane via H+-coupled PEPT1 transporters to support lean muscle, immune antibodies, and dermal collagen."
                ) +
              '</p>' +
              '<div class="dzr-mech-chips">' +
                '<span class="dzr-mech-chip">PEPT1 Enterocyte Uptake</span>' +
                '<span class="dzr-mech-chip">&gt;85% Pepsin Benchmark</span>' +
                '<span class="dzr-mech-chip">PROTAM L-Lysine &amp; L-Glutamate</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("MEKANISME 02 • NEUROBIOLOGI RESEPTOR RASA T1R1 / T1R3", "MECHANISM 02 • T1R1 / T1R3 UMAMI RECEPTOR NEUROBIOLOGY") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mematahkan Monotoni Rasa Pasaran: Infusi 99,15% Minyak Hewani DAZZLE PREMIX vs. Penyedap Generik",
                  "Breaking Market Flavor Monotony: 99.15% Animal-Oil DAZZLE PREMIX vs. Generic Surface Enhancers"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Berdasarkan analisis pasar produsen di Korea terhadap 14 perusahaan pakan, sekitar 71,4% menggunakan bahan peningkat rasa komersial generik yang serupa—itulah sebabnya banyak anjing dan kucing pemilih cepat bosan setelah beberapa hari meskipun berganti merek kemasan.",
                  "According to Korean manufacturer market analysis across 14 feed companies, 71.4% rely on the same off-the-shelf commercial palatability enhancer—explaining why picky dogs and cats often lose interest after a few days even when owners switch brands."
                ) +
              '</p>' +

              '<div class="dzr-sci-compare">' +
                '<div class="dzr-sci-vs-card">' +
                  '<small>' + tx("UMUM DI PASARAN (71,4% SAMPEL)", "CONVENTIONAL MARKET (71.4% SURVEYED)") + '</small>' +
                  '<strong>' + tx("Semprotan Permukaan Generik &amp; Garam", "Generic Surface Digest &amp; Sodium") + '</strong>' +
                  '<p>' + tx("Aroma permukaan cepat menguap setelah kantong dibuka; sebagian resep ekonomis mengandalkan natrium tambahan untuk memancing makan.", "Surface aroma fades quickly once opened; budget recipes frequently rely on added sodium to stimulate short-term appetite.") + '</p>' +
                '</div>' +
                '<div class="dzr-sci-vs-card is-dazzle">' +
                  '<small>DAZZLE PREMIX + 99.15% ANIMAL LIPID</small>' +
                  '<strong>' + tx("3–4× Umami Asam Glutamat Rendah Garam", "3–4× Natural Glutamic Umami (Low-Sodium)") + '</strong>' +
                  '<p>' + tx("Asam L-glutamat bebas &amp; nukleotida alami berikatan pada reseptor umami T1R1/T1R3 di lidah karnivora, sekaligus mendorong minum air secara alami.", "Free L-glutamic acid and savory nucleotides engage carnivore T1R1/T1R3 umami taste receptors while encouraging healthy water drinking without high salt.") + '</p>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-03-umami-t1r1-t1r3-taste-receptor.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-03-umami-t1r1-t1r3-taste-receptor.jpg" alt="Carnivore T1R1 T1R3 Umami Taste Receptor Activation by Natural Glutamic Acid" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>T1R1 / T1R3 UMAMI TASTE RECEPTOR BINDING</strong>' +
                '<span>' + tx("Kelezatan Alami &amp; Hidrasi Sukarela Tanpa Beban Natrium Tinggi", "High Carnivore Palatability &amp; Voluntary Hydration Without Excess Salt") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: DIET-GUT MICROBIOME SCFA BUTYRATE AXIS & BOSWELLIA AKBA + MSM JOINT MATRIX (s2-04 & s2-05) */
      '<section id="sci-gut-joint" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-04-scfa-butyrate-colonocyte-axis.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-04-scfa-butyrate-colonocyte-axis.jpg" alt="3rd-Generation Triple Synbiotics Producing Short-Chain Fatty Acid Butyrate" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>SACCHAROLYTIC FERMENTATION • SCFA BUTYRATE</strong>' +
                '<span>' + tx("L. paracasei • B. bifidum • B. longum + Serat Prebiotik", "L. paracasei • B. bifidum • B. longum + Prebiotic Substrates") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("MEKANISME 03 • POROS MIKROBIOMA USUS &amp; IMUNITAS MUKOSA", "MECHANISM 03 • GUT MICROBIOME &amp; COLONOCYTE BUTYRATE AXIS") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Menggeser Pembusukan Protein Menjadi Fermentasi Asam Lemak Rantai Pendek (Butirat) Pelindung Dinding Usus",
                  "Shifting Colonic Metabolism from Putrefaction to Gut-Supporting Butyrate (SCFA) Fermentation"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Sebagian besar sel imun hewan peliharaan berpusat di jaringan limfoid terkait usus (GALT). Sinbiotik Generasi ke-3 DAZZLE memadukan tiga galur bakteri asam laktat &amp; bifidobakteri tahan asam lambung (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum) bersama serat prebiotik terukur.",
                  "A major share of a companion animal's immune cells resides in gut-associated lymphoid tissue (GALT). DAZZLE's 3rd-Generation Synbiotic matrix combines three acid-tolerant strains (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum) with prebiotic oligosaccharides."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Di dalam kolon, kultur ini memfermentasi prebiotik menjadi Short-Chain Fatty Acids (SCFA)—khususnya asam butirat, sumber energi utama bagi sel epitel kolon (kolonosit) yang mendukung protein sambungan ketat (tight-junctions) dan kualitas feses padat bernilai Grade 2,0–2,5.",
                  "In the hindgut, these strains ferment prebiotic fibers into Short-Chain Fatty Acids (SCFAs)—chiefly butyrate, the primary metabolic fuel for colonocytes—supporting mucosal tight-junctions and consistent Grade 2.0–2.5 stool quality."
                ) +
              '</p>' +
              '<div class="dzr-mech-chips">' +
                '<span class="dzr-mech-chip">Colonocyte Fuel (Butyrate)</span>' +
                '<span class="dzr-mech-chip">GALT Mucosal Immunity</span>' +
                '<span class="dzr-mech-chip">Tight-Junction Support</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("MEKANISME 04 • BIOKIMIA TULANG RAWAN &amp; SENDI LUTUT", "MECHANISM 04 • ARTICULAR CARTILAGE &amp; 5-LOX MODULATION") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Sinergi Ganda Boswellia Serrata (AKBA) &amp; MSM untuk Menjaga Kelenturan Sendi Sejak Usia Muda",
                  "Dual Chondro-Care: Boswellia Serrata AKBA (5-LOX Modulation) + Organic Sulfur MSM"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Baik anjing ras toy yang sering melompat dari sofa (rentan beban patella lutut), anjing besar yang aktif berlari, maupun kucing rumahan yang melompat dari ketinggian memerlukan nutrisi sendi harian secara berkelanjutan.",
                  "Whether a toy breed jumping off living-room furniture, an active medium-to-large dog, or an indoor cat leaping from high perches, daily joint nutrition helps maintain articular comfort over time."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ekstrak getah Boswellia serrata menyuplai asam 3-O-acetyl-11-keto-beta-boswellic (AKBA) yang membantu meredam jalur enzim 5-lipoxygenase (5-LOX) terkait kekakuan sendi. Bersamaan itu, Methylsulfonylmethane (MSM) menyumbangkan ikatan sulfur organik yang diperlukan kondrosit untuk membentuk kolagen tipe-II dan proteoglikan tulang rawan.",
                  "Boswellia serrata resin extract supplies 3-O-acetyl-11-keto-beta-boswellic acid (AKBA), studied for modulating the 5-lipoxygenase (5-LOX) leukotriene pathway linked to joint stiffness. Concurrently, Methylsulfonylmethane (MSM) donates bio-available sulfur for type-II collagen and shock-absorbing glycosaminoglycan (GAG) cross-links."
                ) +
              '</p>' +
              '<div class="dzr-mech-chips">' +
                '<span class="dzr-mech-chip">Boswellia AKBA (5-LOX Pathway)</span>' +
                '<span class="dzr-mech-chip">MSM Disulfide GAG Matrix</span>' +
                '<span class="dzr-mech-chip">Patella &amp; Hip Mobility</span>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-05-akba-5lox-chondrocyte-shield.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-05-akba-5lox-chondrocyte-shield.jpg" alt="Boswellia AKBA and MSM Chondrocyte Articular Cartilage Shield" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>BOSWELLIA AKBA + MSM CHONDRO-MATRIX</strong>' +
                '<span>' + tx("Terintegrasi Harian di Seluruh Formula Anjing &amp; Kucing DAZZLE", "Integrated Daily Across DAZZLE Canine &amp; Feline Formulas") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: FELINE FLUTD URINARY CHEMISTRY & YUCCA 60% AMMONIA BINDING (s2-06 & s2-07) */
      '<section id="sci-flutd-yucca" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-06-feline-flutd-urinary-ph-cranberry.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-06-feline-flutd-urinary-ph-cranberry.jpg" alt="Feline FLUTD Urinary pH 6.2 to 6.4 Balance and Cranberry Proanthocyanidins" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>FELINE UROLOGY • TARGET pH 6.2–6.4 + CRANBERRY PACs</strong>' +
                '<span>' + tx("Kontrol Mineral Struvite • Taurin Esensial • Selulosa Hairball", "Struvite Mineral Control • Essential Taurine • Hairball Cellulose") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("MEKANISME 05 • KIMIA FISIKA SALURAN KEMIH KUCING (FLUTD)", "MECHANISM 05 • FELINE FLUTD URINARY pH &amp; TAURINE BIOCHEMISTRY") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mendukung Mineral Kemih Tetap Terlarut pada Target pH 6,2–6,4 + Proantosianidin Cranberry &amp; Taurin",
                  "Supporting Dissolved Urinary Minerals in a Target pH 6.2–6.4 Window + Cranberry PACs &amp; Taurine"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Kucing mewarisi fisiologi gurun dengan refleks haus rendah dan urin pekat. Ketika pakan tinggi magnesium atau abu nabati membuat urin bersifat basa (pH > 6,8), ion magnesium, amonium, dan fosfat lebih mudah mengendap menjadi kristal struvite pemicu gangguan saluran kemih bawah (FLUTD).",
                  "Domestic cats inherit desert water-conservation physiology, producing concentrated urine with a low thirst drive. When excess magnesium or plant-alkalinizing ash shifts urine above pH 6.8, magnesium-ammonium-phosphate ions more readily crystallize into struvite stones (FLUTD)."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Formula kucing DAZZLE mengandalkan asam amino sulfur dari 32% protein hewani (35,6% DM) serta pengendalian magnesium &amp; fosfor untuk mendukung rentang target pH urin sedikit asam (6,2–6,4), dilengkapi proantosianidin Tipe-A (PAC) dari Cranberry bagi kesehatan mukosa kandung kemih, Taurin esensial untuk retina &amp; otot jantung, serta serat selulosa pendorong bulu hairball.",
                  "DAZZLE Cat All-Stage combines natural sulfur-amino acids from 32% animal-rich protein (35.6% DM) with controlled magnesium and phosphorus to support a target slightly acidic urinary pH range (6.2–6.4), paired with Cranberry Type-A PACs for bladder mucosal hygiene, essential Taurine for retinal and cardiac health, and insoluble hairball cellulose."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("MEKANISME 06 • FITOKIMIA SAPONIN &amp; INHIBISI UREASE", "MECHANISM 06 • STEROIDAL SAPONIN &amp; UREASE INHIBITION") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Sains di Balik Berkurangnya Bau Feses &amp; Kotak Pasir: Ekstrak Yucca Schidigera Amerika Utara 60%",
                  "The Chemistry of Fresher Indoor Living: 60% North American Yucca Schidigera Ammonia Binding"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Bau tajam dari kotak pasir kucing maupun pee-pad anjing di dalam rumah terutama berasal dari pemecahan urea dan sisa nitrogen oleh enzim urease mikroba menjadi gas amonia bebas (NH3) serta senyawa sulfur.",
                  "Sharp odors around indoor litter boxes and apartment potty pads arise mainly from microbial urease cleaving residual urea and nitrogen into volatile ammonia gas (NH3) and sulfur compounds."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "DAZZLE menggunakan ekstrak Yucca schidigera Amerika Utara dengan kadar saponin aktif 60% dan polifenol yuccaols yang bekerja ganda: membantu menekan aktivitas enzim urease berlebih di usus bagian bawah sekaligus mengikat molekul amonia volatil.",
                  "DAZZLE incorporates North American Yucca schidigera extract standardized to 60% steroidal saponins and yuccaols—helping temper excessive hindgut urease activity while binding volatile ammonia molecules."
                ) +
              '</p>' +
              '<div class="dzr-mech-chips">' +
                '<span class="dzr-mech-chip">60% Steroidal Saponins</span>' +
                '<span class="dzr-mech-chip">Hindgut Urease Modulation</span>' +
                '<span class="dzr-mech-chip">Indoor NH3 Odor Control</span>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-07-yucca-ammonia-chelation-science.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-07-yucca-ammonia-chelation-science.jpg" alt="Yucca Schidigera Saponin Ammonia Binding Chemistry" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>NORTH AMERICAN YUCCA (60% SAPONINS)</strong>' +
                '<span>' + tx("Kenyamanan Udara Ruangan Ber-AC &amp; Apartemen Perkotaan", "Cleaner Indoor Air for Air-Conditioned Homes &amp; Apartments") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 2ND-GEN SOFT IMMUNOLOGY & KOREAN BOTANICAL ACTIVES (s2-08, s2-09 & s2-10) */
      '<section id="sci-soft-phyto" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("MEKANISME 07–08 • IMUNOLOGI ALERGI &amp; FITOTERAPI KOREA (SOFT GEN-2)", "MECHANISMS 07–08 • ALLERGY IMMUNOLOGY &amp; KOREAN PHYTO-ACTIVES (2ND-GEN SOFT)") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peptida Terhidrolisis Rendah IgE, Luteolin Buah Pir Korea &amp; Taraxasterol Dandelion", "Low-Molecular Hydrolyzed Peptide IgE Evasion, Korean Pear Luteolin &amp; Dandelion Taraxasterol") +
          '</h2>' +

          '<div class="dzr-grid-2" style="margin-top:32px;margin-bottom:40px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" alt="Low-kDa Hydrolyzed Peptides and Slow-Baked 18% Moisture Cubes" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">07 • LOW-kDA HYDROLYZED PEPTIDES</span>' +
                '<h3 class="dzr-h3">' + tx("Meminimalkan Reaksi Silang Antibodi IgE Sel Mast + Tekstur Empuk ≤18% Tanpa Gula", "Lowering Mast-Cell IgE Cross-Linking + Zero-Sugar ≤18% Tender Baking") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Reaksi hipersensitivitas pakan tipe-I terjadi saat molekul protein utuh berukuran besar menjembatani dua reseptor IgE pada sel mast mukosa, memicu pelepasan histamin penyebab gatal wajah, telinga merah, dan mata berair. Melalui hidrolisis enzimatik menjadi peptida berberat molekul rendah yang dipanggang perlahan (kelembapan ≤18% dengan gliserin nabati, tanpa gula tambahan), lini Soft Gen-2 membantu menekan reaktivitas alergi sekaligus nyaman dikunyah anjing senior.",
                     "Type-I dietary hypersensitivity occurs when large intact protein allergens bridge two adjacent IgE receptors on mucosal mast cells, releasing histamine linked to facial itching and reflex tearing. Enzymatic cleavage into low-molecular-weight peptides—slow-baked with vegetable glycerin to a tender ≤18% moisture bite without added sugar—helps reduce IgE cross-linking while easing mastication for senior and toy dogs.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s02/s2-09-korean-pear-dandelion-cabbage-actives.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-09-korean-pear-dandelion-cabbage-actives.jpg" alt="Korean Pear Luteolin Western Dandelion and Fresh Cabbage Botanicals" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">08 • TARGETED KOREAN PHYTO-NUTRIENTS</span>' +
                '<h3 class="dzr-h3">' + tx("Noda Air Mata Porfirin (Dandelion + HA) &amp; Kenyamanan Trakea (Luteolin Pir Korea + Vit-U)", "Porphyrin Tear Care (Dandelion + HA) &amp; Tracheal Airway Calm (Korean Pear Luteolin + Vit-U)") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("• Varian Tear Stains: Ekstrak Dandelion Barat (taraxasterol) mendukung ekskresi metabolit besi-porfirin melalui hati agar tidak berlebih keluar lewat air mata dan mewarnai bulu putih, didukung Asam Hialuronat &amp; L-Lysine pelembap permukaan mata.<br>• Varian Bronchi: Sari Buah Pir Korea (kaya flavon Luteolin) dan Kubis segar (S-methylmethionine / Vitamin U) merawat ketenangan epitel selaput lendir trakea &amp; bronkus dalam bentuk kubus lembut minim debu.",
                     "• Tear Stains Formula: Western Dandelion (taraxasterol) supports normal hepatic clearance of iron-porphyrin metabolites while Hyaluronic Acid, L-Lysine, and Omega-3 nourish ocular tear-film comfort on white-coated breeds.<br>• Bronchi Formula: Korean Pear extract (rich in the flavone Luteolin) and fresh Cabbage (Vitamin U / S-methylmethionine) soothe delicate tracheal and bronchial mucosal lining inside low-dust tender cubes.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +

          '<div class="dzr-visual-card">' +
            '<img src="./storage/rebuilt_s02/s2-10-five-zero-clean-label-matrix.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-10-five-zero-clean-label-matrix.jpg" alt="DAZZLE Clean-Label Botanical Purity Panorama" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>CLEAN-LABEL FORMULATION CHARTER</strong>' +
              '<span>' + tx("Formulasi Bebas Babi • Tanpa BHA/BHT Sintetis • Tanpa Antibiotik Tambahan • Tanpa Gula &amp; Pewarna Buatan", "Pork-Free Formulation • No Synthetic BHA/BHT • No Added Antibiotics • No Added Sugar or Artificial Dyes") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: DRY-MATTER / CALORIC SHARE MATRIX + INTERACTIVE BIO-CALCULATOR & FECAL RUBRIC */
      '<section id="sci-matrix-calc" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI DATA NUTRISI • BAHAN KERING (DM) &amp; DISTRIBUSI KALORI", "NUTRITIONAL TRANSPARENCY • DRY-MATTER (DM) &amp; CALORIC ARCHITECTURE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Matriks Perbandingan Bahan Kering (Dry Matter) &amp; Proporsi Sumber Energi 5 Formula", "Dry-Matter Nutrient Basis &amp; Macronutrient Energy Distribution Across All 5 Formulas") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Ahli gizi veteriner membandingkan pakan pada basis Bahan Kering (Dry Matter / DM — setelah kadar air dikeluarkan) agar setara antara kibble kering (air ≤10%) dan pakan lembut (air ≤18%). Estimasi Metabolizable Energy (ME) dan persentase kalori di bawah dimodelkan melalui koefisien standar Modified Atwater (3,5 kkal/g protein &amp; NFE; 8,5 kkal/g lemak) dari target analisis terjamin.",
              "Veterinary nutritionists compare diets on a Dry-Matter (DM) basis—removing moisture so dry kibbles (≤10% water) and tender soft diets (≤18% water) can be evaluated fairly alongside AAFCO minimums. Metabolizable Energy (ME) and caloric shares below are modeled using Modified Atwater factors (3.5 kcal/g protein &amp; NFE; 8.5 kcal/g fat) from target guaranteed-analysis specifications."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin-bottom:52px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Formula DAZZLE", "DAZZLE Formula") + '</th>' +
                '<th>' + tx("Protein DM (vs AAFCO)", "Protein DM (vs AAFCO)") + '</th>' +
                '<th>' + tx("Lemak DM", "Fat DM") + '</th>' +
                '<th>' + tx("Serat / Abu DM", "Fiber / Ash DM") + '</th>' +
                '<th>Ca : P</th>' +
                '<th>' + tx("Est. Energi (ME)", "Modeled ME") + '</th>' +
                '<th>' + tx("Proporsi Kalori (Prot / Lemak / Karb)", "Calorie Share (Prot / Fat / Carb)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr>' +
                  '<td><strong>01. Dog Small Breed 5mm</strong></td>' +
                  '<td class="dzr-mono">31.1% DM <small style="color:#15803D;">(+13.1%p vs 18%)</small></td>' +
                  '<td class="dzr-mono">16.7% DM</td>' +
                  '<td>4.4% / 10.6%</td>' +
                  '<td class="dzr-mono">1.25 : 1</td>' +
                  '<td class="dzr-mono">~3,445 kcal/kg</td>' +
                  '<td><span style="font-size:12px;font-family:var(--dzr-font-mono);">28.4% P • 37.0% F • 34.5% C</span><div class="dzr-cal-bar"><span class="dzr-cal-p" style="width:28.4%"></span><span class="dzr-cal-f" style="width:37.0%"></span><span class="dzr-cal-c" style="width:34.6%"></span></div></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>02. Dog All-Stage 7mm</strong></td>' +
                  '<td class="dzr-mono">31.1% DM <small style="color:#15803D;">(+8.6%p vs Puppy)</small></td>' +
                  '<td class="dzr-mono">15.6% DM</td>' +
                  '<td>5.0% / 10.6%</td>' +
                  '<td class="dzr-mono">1.10 : 1</td>' +
                  '<td class="dzr-mono">~3,360 kcal/kg</td>' +
                  '<td><span style="font-size:12px;font-family:var(--dzr-font-mono);">29.2% P • 35.4% F • 35.4% C</span><div class="dzr-cal-bar"><span class="dzr-cal-p" style="width:29.2%"></span><span class="dzr-cal-f" style="width:35.4%"></span><span class="dzr-cal-c" style="width:35.4%"></span></div></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>03. Cat Chicken &amp; Salmon</strong></td>' +
                  '<td class="dzr-mono">35.6% DM <small style="color:#15803D;">(+9.6%p vs 26%)</small></td>' +
                  '<td class="dzr-mono">15.6% DM</td>' +
                  '<td>4.4% / 10.6%</td>' +
                  '<td class="dzr-mono">1.22 : 1</td>' +
                  '<td class="dzr-mono">~3,378 kcal/kg</td>' +
                  '<td><span style="font-size:12px;font-family:var(--dzr-font-mono);">33.2% P • 35.2% F • 31.6% C</span><div class="dzr-cal-bar"><span class="dzr-cal-p" style="width:33.2%"></span><span class="dzr-cal-f" style="width:35.2%"></span><span class="dzr-cal-c" style="width:31.6%"></span></div></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>04. Soft Gen-2 Tear Stains</strong></td>' +
                  '<td class="dzr-mono">26.8% DM <small style="color:#15803D;">(+8.8%p vs 18%)</small></td>' +
                  '<td class="dzr-mono">12.2% DM</td>' +
                  '<td>4.9% / 9.8%</td>' +
                  '<td class="dzr-mono">1.29 : 1</td>' +
                  '<td class="dzr-mono">~2,950 kcal/kg</td>' +
                  '<td><span style="font-size:12px;font-family:var(--dzr-font-mono);">26.1% P • 28.8% F • 45.1% C</span><div class="dzr-cal-bar"><span class="dzr-cal-p" style="width:26.1%"></span><span class="dzr-cal-f" style="width:28.8%"></span><span class="dzr-cal-c" style="width:45.1%"></span></div></td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>05. Soft Gen-2 Bronchi</strong></td>' +
                  '<td class="dzr-mono">26.8% DM <small style="color:#15803D;">(+8.8%p vs 18%)</small></td>' +
                  '<td class="dzr-mono">12.2% DM</td>' +
                  '<td>4.9% / 9.8%</td>' +
                  '<td class="dzr-mono">1.29 : 1</td>' +
                  '<td class="dzr-mono">~2,950 kcal/kg</td>' +
                  '<td><span style="font-size:12px;font-family:var(--dzr-font-mono);">26.1% P • 28.8% F • 45.1% C</span><div class="dzr-cal-bar"><span class="dzr-cal-p" style="width:26.1%"></span><span class="dzr-cal-f" style="width:28.8%"></span><span class="dzr-cal-c" style="width:45.1%"></span></div></td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* DUAL INTERACTIVE TOOLS: METABOLIC RER/DER CALCULATOR + HOME 5-GRADE FECAL EVALUATOR */
          '<div class="dzr-grid-2">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow">' + tx("ALAT INTERAKTIF 01 • KALKULATOR ENERGI METABOLIK", "INTERACTIVE TOOL 01 • METABOLIC RER / DER CALCULATOR") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Kebutuhan Kalori (RER/DER) &amp; Gram Harian", "Modeled Resting RER, Daily DER &amp; Gram Portion") + '</h3>' +
              '<div class="dzr-grid-2" style="gap:12px;margin-top:14px;">' +
                '<div class="dzr-field">' +
                  '<label for="sci-sp">' + tx("Kategori Pakan", "Diet Category") + '</label>' +
                  '<select id="sci-sp">' +
                    '<option value="cat">' + tx("Kucing (Cat FLUTD 32% CP)", "Cat (FLUTD 32% CP)") + '</option>' +
                    '<option value="dog">' + tx("Anjing Kibble Kering (5mm / 7mm)", "Dog Dry Kibble (5mm / 7mm)") + '</option>' +
                    '<option value="soft">' + tx("Anjing Soft Hand-Cook 18%", "Dog Soft Hand-Cook 18%") + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="sci-wt">' + tx("Berat Badan (Kg)", "Body Weight (Kg)") + '</label>' +
                  '<input type="number" id="sci-wt" min="0.5" max="65" step="0.2" value="4.2">' +
                '</div>' +
              '</div>' +
              '<div class="dzr-field" style="margin-top:12px;">' +
                '<label for="sci-fac">' + tx("Tahap Usia &amp; Aktivitas", "Life Stage &amp; Activity Multiplier") + '</label>' +
                '<select id="sci-fac">' +
                  '<option value="1.2" selected>' + tx("1,2× • Kucing Indoor Steril / Anjing Senior Santai", "1.2× • Indoor Sterilized Cat / Calm Senior") + '</option>' +
                  '<option value="1.5">' + tx("1,5× • Anjing Dewasa Rumahan / Steril", "1.5× • Indoor Neutered Adult Dog") + '</option>' +
                  '<option value="1.7">' + tx("1,7× • Anjing Ras Toy Aktif / Metabolisme Cepat", "1.7× • Active Toy Breed / High Metabolism") + '</option>' +
                  '<option value="2.2">' + tx("2,2× • Masa Pertumbuhan Puppy / Kitten", "2.2× • Growing Puppy / Kitten") + '</option>' +
                '</select>' +
              '</div>' +
              '<div class="dzr-calc-results" id="dzr-sci-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-card">' +
              '<div>' +
                '<span class="dzr-eyebrow is-orange">' + tx("ALAT INTERAKTIF 02 • EVALUASI KUALITAS FESES DI RUMAH", "INTERACTIVE TOOL 02 • HOME 5-GRADE STOOL EVALUATOR") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Cara Membaca Kualitas Penyerapan Pakan dalam 48–72 Jam", "How to Read Your Pet's Digestibility Response Within 48–72 Hours") + '</h3>' +
                '<p style="font-size:14px;color:var(--dzr-ink-muted);margin:0;">' +
                  tx("Klik skor feses di bawah untuk melihat interpretasi klinis saat menguji sachet 70g / 40g DAZZLE di rumah:", "Select a stool grade below to interpret digestive response when testing DAZZLE 70g / 40g packs at home:") +
                '</p>' +
                '<div class="dzr-fecal-tabs">' +
                  '<button type="button" class="dzr-fecal-btn" data-dzr-fecal="g1">Grade 1.0</button>' +
                  '<button type="button" class="dzr-fecal-btn is-target is-active" data-dzr-fecal="g2">★ Grade 2.0–2.5 (Ideal)</button>' +
                  '<button type="button" class="dzr-fecal-btn" data-dzr-fecal="g3">Grade 3.0–3.5</button>' +
                  '<button type="button" class="dzr-fecal-btn" data-dzr-fecal="g4">Grade 4.0–5.0</button>' +
                '</div>' +
                '<div class="dzr-fecal-panel" id="dzr-fecal-detail"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: COMPLETE PRESERVED ORIGINAL PET-FOOD.HTML INFOGRAPHIC GALLERY */
      '<section id="sci-archive" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ARSIP VISUAL &amp; INFOGRAFIS NUTRISI ASLI DAZZLE", "COMPLETE ORIGINAL DAZZLE NUTRITION INFOGRAPHIC ARCHIVE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Galeri Lengkap Visual Nutrisi Asli DAZZLE (Klik Gambar untuk Memperbesar)", "Complete Original Nutrition Visuals Preserved Intact (Click Any Image to Zoom)") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Seluruh diagram dan gambar asli dari halaman Pet Food DAZZLE ditampilkan secara lengkap di bawah ini agar tidak ada satu pun informasi visual yang terlewatkan.",
              "Every original diagram and product illustration from DAZZLE's legacy Pet Food page is preserved below with click-to-zoom inspection."
            ) +
          '</p>' +

          (SCIENCE_ORIGINAL_IMAGES.length > 0
            ? '<div class="dzr-sci-gallery" style="margin-bottom:44px;">' + origGalleryHtml + '</div>'
            : '') +

          '<div class="dzr-actions">' +
            '<a class="dzr-btn dzr-btn-primary" href="./reviews-community.html">' + tx("Selanjutnya: Baca Ulasan Korea, Vietnam &amp; Malaysia →", "Next: Read Reviews from Korea, Vietnam &amp; Malaysia →") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./shop.html">' + tx("Pilih dari 5 Formula DAZZLE →", "Choose from 5 DAZZLE Formulas →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    var spEl  = document.getElementById("sci-sp");
    var wtEl  = document.getElementById("sci-wt");
    var facEl = document.getElementById("sci-fac");

    if (spEl) {
      spEl.value = calcSpecies;
      spEl.addEventListener("change", function () {
        calcSpecies = spEl.value;
        if (calcSpecies === "cat") calcFactor = 1.2;
        else calcFactor = 1.5;
        if (facEl) facEl.value = String(calcFactor);
        renderBioCalc();
      });
    }
    if (wtEl) {
      wtEl.value = calcWeight;
      wtEl.addEventListener("input", function () {
        var v = parseFloat(wtEl.value);
        if (!isNaN(v) && v >= 0.4) {
          calcWeight = v;
          renderBioCalc();
        }
      });
    }
    if (facEl) {
      facEl.value = String(calcFactor);
      facEl.addEventListener("change", function () {
        calcFactor = parseFloat(facEl.value) || 1.2;
        renderBioCalc();
      });
    }

    root.querySelectorAll("[data-dzr-fecal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFecalKey = btn.getAttribute("data-dzr-fecal") || "g2";
        renderFecalRubric();
      });
    });

    renderBioCalc();
    renderFecalRubric();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderScienceHub();
      if (window.DZR) DZR.onLangChange(renderScienceHub);
    });
  } else {
    renderScienceHub();
    if (window.DZR) DZR.onLangChange(renderScienceHub);
  }
})();