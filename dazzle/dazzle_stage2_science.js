/* ==========================================================================
   DAZZLE Stage 2 — Clinical Nutritional Biochemistry & 5-Formula Master Spec Hub
   Target Pages: pet-food.html (EN) & id__pet-food.html (ID)
   - Injects 8 deep veterinary biochemistry modules + 10 sisPet-stamped visuals
   - Interactive 5-Formula As-Fed / Dry-Matter / Modified Atwater ME Matrix
   - Preserves 100% of existing <main> content untouched below an archive divider
   ========================================================================== */
(function () {
  "use strict";

  var pathName = (window.location.pathname.split("/").pop() || "pet-food.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }

  var FORMULAS = [
    {
      group: "dog-dry",
      nameEn: "DAZZLE Dog Small Breed — Lamb & Rice (5mm)",
      nameId: "DAZZLE Anjing Ras Kecil — Domba & Beras (5mm)",
      link: "product__dazzle-small-breed-dog-food.html",
      cp: "28.0% (31.1% DM)",
      fat: "15.0% (16.7% DM)",
      fiberAshMoist: "Fiber ≤4.0% • Ash ≤9.0% • Moist ≤10.0%",
      caP: "Ca ≥1.1% / P ≥0.9% (1.22:1)",
      me: "~3,445 kcal/kg",
      aafcoEn: "Exceeds AAFCO Dog All-Life-Stage CP min (22.5% DM) by +8.6%p",
      aafcoId: "Melampaui batas min CP semua usia AAFCO (22,5% DM) sebesar +8,6%p",
      activesEn: "5mm micro-kibble (+40% SA/V enzyme contact), Boswellia AKBA + MSM patella care, 3rd-gen synbiotics, 60% Yucca",
      activesId: "Kibble mikro 5mm (+40% kontak enzim), Boswellia AKBA + MSM sendi lutut, sinbiotik gen-3, Yucca 60%",
      skus: "1.50 Kg • 15.00 Kg • 70g × 150 Trial Carton"
    },
    {
      group: "dog-dry",
      nameEn: "DAZZLE Dog All-Stage — Lamb & Rice (7mm)",
      nameId: "DAZZLE Anjing Semua Usia — Domba & Beras (7mm)",
      link: "product__dazzle-lamb-rice-dog-food.html",
      cp: "28.0% (31.1% DM)",
      fat: "14.0% (15.6% DM)",
      fiberAshMoist: "Fiber ≤4.5% • Ash ≤9.5% • Moist ≤10.0%",
      caP: "Ca ≥1.1% / P ≥1.0% (1.10:1)",
      me: "~3,360 kcal/kg",
      aafcoEn: "Exceeds AAFCO Adult Maintenance CP min (18.0% DM) by +13.1%p",
      aafcoId: "Melampaui standar pemeliharaan dewasa AAFCO (18,0% DM) sebesar +13,1%p",
      activesEn: "7mm dental-shear porosity, L-Carnitine mitochondrial beta-oxidation, oral Propolis, Boswellia + MSM, 3rd-gen synbiotics",
      activesId: "Tekstur renyah 7mm pengikis plak, L-Karnitin metabolisme lemak, Propolis mulut, Boswellia + MSM, sinbiotik gen-3",
      skus: "1.50 Kg • 15.00 Kg • 70g × 150 Trial Carton"
    },
    {
      group: "cat-dry",
      nameEn: "DAZZLE Cat All-Stage — Chicken & Salmon (FLUTD)",
      nameId: "DAZZLE Kucing Semua Usia — Ayam & Salmon (FLUTD)",
      link: "product__dry-food-cat-dazzle-all-life-stages.html",
      cp: "32.0% (35.6% DM)",
      fat: "14.0% (15.6% DM)",
      fiberAshMoist: "Fiber ≤4.0% • Ash ≤9.5% • Moist ≤10.0%",
      caP: "Ca ≥1.1% / P ≥0.9% (1.22:1)",
      me: "~3,378 kcal/kg",
      aafcoEn: "Exceeds AAFCO Cat All-Life-Stage CP min (30.0% DM) + Taurine & low-Mg urinary design",
      aafcoId: "Melampaui standar kucing semua usia AAFCO (30,0% DM) + Taurin & kontrol Mg kemih",
      activesEn: "Target urinary pH 6.2–6.4, essential Taurine, Cranberry Type-A PACs, Salmon EPA/DHA, Blueberry/Beet Vitamins A–E, Hairball fiber",
      activesId: "Target pH urin 6,2–6,4, Taurin esensial, PAC Cranberry, EPA/DHA Salmon, Vitamin A–E alami, serat pengontrol hairball",
      skus: "1.50 Kg • 15.00 Kg • 70g × 150 Trial Carton"
    },
    {
      group: "dog-soft",
      nameEn: "DAZZLE 2nd-Gen Soft Hand Cook — Tear Stains",
      nameId: "DAZZLE Soft Hand Cook Gen-2 — Tear Stains (Noda Air Mata)",
      link: "product__soft-dog-food-dazzle-tear-stain.html",
      cp: "22.0% (26.8% DM)",
      fat: "10.0% (12.2% DM)",
      fiberAshMoist: "Fiber ≤4.0% • Ash ≤8.0% • Moist ≤18.0%",
      caP: "Ca ≥0.9% / P ≥0.7% (1.29:1)",
      me: "~2,950 kcal/kg",
      aafcoEn: "Exceeds AAFCO Canine Growth/Adult DM protein thresholds at 18% tender moisture",
      aafcoId: "Melampaui ambang protein bahan kering AAFCO pada kelembapan lembut 18%",
      activesEn: "Hydrolyzed low-kDa peptides, Dandelion taraxasterol (porphyrin tear oxidation care), Hyaluronic Acid, L-Lysine, Omega-3",
      activesId: "Peptida terhidrolisis molekul rendah, Taraxasterol Dandelion (reduksi oksidasi porfirin air mata), Asam Hialuronat, L-Lysine",
      skus: "40g Trial • 800g (200g × 4 Inner Packs)"
    },
    {
      group: "dog-soft",
      nameEn: "DAZZLE 2nd-Gen Soft Hand Cook — Bronchi",
      nameId: "DAZZLE Soft Hand Cook Gen-2 — Bronchi (Saluran Napas)",
      link: "product__soft-dog-food-lamb-rice-all-life-stages.html",
      cp: "22.0% (26.8% DM)",
      fat: "10.0% (12.2% DM)",
      fiberAshMoist: "Fiber ≤4.0% • Ash ≤8.0% • Moist ≤18.0%",
      caP: "Ca ≥0.9% / P ≥0.7% (1.29:1)",
      me: "~2,950 kcal/kg",
      aafcoEn: "Exceeds AAFCO Canine Growth/Adult DM protein thresholds at 18% tender moisture",
      aafcoId: "Melampaui ambang protein bahan kering AAFCO pada kelembapan lembut 18%",
      activesEn: "Hydrolyzed low-kDa peptides, Korean Pear flavonoid Luteolin (airway mucosal calm), Cabbage Vitamin U (S-methylmethionine)",
      activesId: "Peptida terhidrolisis molekul rendah, Flavonoid Luteolin Pir Korea (penenang mukosa napas), Vitamin U Kubis",
      skus: "40g Trial • 800g (200g × 4 Inner Packs)"
    }
  ];

  function buildRows(filterKey) {
    return FORMULAS.filter(function (f) {
      return filterKey === "all" || f.group === filterKey;
    }).map(function (f) {
      return (
        '<tr>' +
          '<td><strong>' + tx(f.nameEn, f.nameId) + '</strong><br><a class="dz-s2-pdp-link" href="' + route(f.link) + '">' + tx("Open Formula Dossier →", "Buka Detail Formula →") + '</a></td>' +
          '<td><span class="dz-s2-mono">' + f.cp + '</span><br><small style="color:var(--dz-muted);">Fat: ' + f.fat + '</small><br><small style="color:var(--dz-muted);">' + f.fiberAshMoist + '</small></td>' +
          '<td><span class="dz-s2-mono">' + f.caP + '</span><br><span class="dz-s2-mono" style="color:var(--dz-accent);">ME ' + f.me + '</span><br><small style="color:var(--dz-muted);">' + tx(f.aafcoEn, f.aafcoId) + '</small></td>' +
          '<td>' + tx(f.activesEn, f.activesId) + '</td>' +
          '<td><span class="dz-s2-mono" style="font-size:12px;">' + f.skus + '</span></td>' +
        '</tr>'
      );
    }).join("");
  }

  function renderStage2Science() {
    if (document.getElementById("dz-stage2-science")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage2-science";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK ANCHOR INDEX BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("BIOCHEMISTRY INDEX:", "INDEKS BIOKIMIA:") + '</span>' +
        '<a href="#s2-protein">' + tx("01. Pepsin &amp; PEPT1 Absorption", "01. Daya Cerna &amp; PEPT1") + '</a>' +
        '<a href="#s2-umami">' + tx("02. T1R1/T1R3 Umami Science", "02. Reseptor Umami T1R1/T1R3") + '</a>' +
        '<a href="#s2-microbiome">' + tx("03. Synbiotics &amp; SCFA Butyrate", "03. Sinbiotik &amp; Butirat") + '</a>' +
        '<a href="#s2-joint-flutd">' + tx("04–05. 5-LOX Joint &amp; FLUTD pH", "04–05. Sendi 5-LOX &amp; pH FLUTD") + '</a>' +
        '<a href="#s2-yucca-soft">' + tx("06–07. Yucca &amp; Low-kDa Soft", "06–07. Yucca &amp; Peptida Rendah") + '</a>' +
        '<a href="#s2-master-matrix">' + tx("08. 5-Formula DM &amp; ME Matrix", "08. Matriks Nutrisi 5 Formula") + '</a>' +
      '</div></div>' +

      /* HERO: VETERINARY NUTRITIONAL BIOCHEMISTRY COMPENDIUM (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("CLINICAL NUTRITIONAL COMPENDIUM • SAJO DONGAONE R&amp;D", "KOMPENDIUM BIOKIMIA NUTRISI • R&amp;D SAJO DONGAONE") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "Evidence-Based Cellular Nutrition &amp; Bioavailability Architecture",
                  "Arsitektur Nutrisi Seluler &amp; Bioavailabilitas Berbasis Sains Klinis"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Designed for veterinary clinicians, specialty pet retailers, and regional B2B distributors in Indonesia. Rather than relying on inflated crude-protein headlines or generic spray-on flavorings, DAZZLE engineers small-intestinal peptide transport, G-protein umami reception, colonic butyrate synthesis, leukotriene joint modulation, and feline struvite undersaturation.",
                  "Disusun bagi dokter hewan, pet shop spesialis, dan mitra distributor B2B di Indonesia. Alih-alih sekadar mengejar angka protein kasar di label atau perisa semprot generik, DAZZLE merekayasa penyerapan peptida usus halus, aktivasi reseptor umami, sintesis butirat kolon, modulasi enzim sendi, serta keseimbangan pH kemih kucing."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s2-master-matrix">' + tx("Compare 5-Formula Nutrient Matrix ↓", "Bandingkan Matriks 5 Formula ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Request COA &amp; B2B Offer Sheet →", "Minta Dokumen COA &amp; Penawaran B2B →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-01-veterinary-nutrition-lab-hero.jpg" alt="Veterinary Nutritional Biochemistry Laboratory">' +
              '<div class="dz-s1-caption">' +
                '<strong>KFIA ACCREDITED PROXIMATE &amp; BIO-ASSAY</strong>' +
                '<span>' + tx("AAFCO / FEDIAF Aligned Daily Functional Diets", "Nutrisi Harian Selaras Standar AAFCO / FEDIAF") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-kpi-grid">' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">&gt;85% Target</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Pepsin &amp; Enteric Digestibility", "Standar Daya Cerna Pepsin") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Low-ash Charmfre poultry meal, Australian lamb, and fermented free L-amino acids reduce hindgut residue.", "Tepung unggas murni rendah abu, daging domba Australia, dan L-asam amino fermentasi meminimalkan residu kolon.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">28.6% vs 71.4%</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Breaking Flavor Commoditization", "Mendobrak Perisa Generik Pasar") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("While 71.4% of surveyed peers share generic palatants, DAZZLE infuses 99.15% pure animal oil &amp; natural umami.", "Saat 71,4% merek memakai perisa komersial serupa, DAZZLE meresapkan 99,15% minyak hewani murni &amp; umami alami.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">pH 6.2 – 6.4</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Feline FLUTD Urinary Window", "Rentang pH Kemih Kucing Ideal") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Controlled Magnesium/Phosphorus plus Cranberry PACs and Taurine help discourage struvite crystallization.", "Kontrol Magnesium/Fosfor bersama PAC Cranberry dan Taurin menjaga saluran kemih kucing tetap bersih.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">2,950–3,445</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Modeled ME (kcal/kg)", "Estimasi Energi Metabolis") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Calibrated caloric density across dry extruded kibbles (10% moisture) and slow-baked soft cubes (18% moisture).", "Kepadatan kalori terukur pada lini kibble kering (kelembapan 10%) maupun kubus lembut (kelembapan 18%).") + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* MODULE 01 & 02: AMINO ACID PEPT1 TRANSPORT & UMAMI T1R1/T1R3 NEUROBIOLOGY (IMAGES 02 & 03) */
      '<section id="s2-protein" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-02-amino-acid-pept1-absorption.jpg" alt="Brush-Border Microvilli PEPT1 Amino Acid Transport" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>MODULE 01 • BRUSH-BORDER PEPT1 TRANSPORT</strong>' +
                '<span>' + tx("Charmfre Low-VBN Protein + Daesang PROTAM L-Amino Complex", "Protein Rendah VBN Charmfre + Asam Amino Fermentasi Daesang PROTAM") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("MODULE 01 • PROTEIN BIOAVAILABILITY &amp; ENTERIC KINETICS", "MODUL 01 • BIOAVAILABILITAS PROTEIN &amp; KINETIKA USUS HALUS") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Small-Intestinal Peptide Absorption vs. Colonic Protein Putrefaction",
                  "Penyerapan Peptida di Usus Halus vs. Pembusukan Residu Protein di Kolon"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "When pet food relies on heavily rendered high-ash carcass meals or heat-damaged proteins, unabsorbed nitrogen escapes the ileum into the colon—where proteolytic bacteria ferment it into foul-smelling ammonia, p-cresol, and indoles that loosen stool. DAZZLE pairs clean Pork-Free Australian lamb and Charmfre Korean poultry meal (managed for low Volatile Basic Nitrogen, <15% ash, and >85% pepsin digestibility standard) with Daesang PROTAM fermented amino acids (>70% CP, >12% free L-Lysine, >7% L-Glutamic Acid).",
                  "Bila pakan memakai tepung karkas berkadar abu tinggi atau protein yang rusak akibat panas berlebih, sisa nitrogen tak tercerna akan masuk ke usus besar dan difermentasi bakteri pembusuk menjadi amonia, indol, serta feses lembek. DAZZLE memadukan domba Australia Bebas Babi dan tepung unggas Charmfre Korea (kontrol ketat VBN rendah, abu <15%, standar daya cerna pepsin >85%) dengan kompleks asam amino fermentasi Daesang PROTAM (>70% CP, kaya L-Lysine &amp; L-Glutamic Acid bebas)."
                ) +
              '</p>' +
              '<div class="dz-s2-pathway-box">' +
                '<strong>BIOCHEMICAL PATHWAY • PEPT1 &amp; B0AT1 ENTEROCYTE UPTAKE</strong>' +
                '<p>' +
                  tx(
                    "Free L-amino acids and di-/tri-peptides cross apical enterocyte membranes rapidly via H+-coupled PEPT1 cotransporters, supporting lean muscle maintenance, hepatic albumin synthesis, and smaller, firmer stool volume.",
                    "L-asam amino bebas serta di-/tri-peptida melintasi membran vili usus halus secara cepat melalui transporter PEPT1, mendukung pembentukan otot ramping, sintesis albumin hati, dan volume feses yang lebih padat."
                  ) +
                '</p>' +
              '</div>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Charmfre CP &gt;63–67%</span>' +
                '<span class="dz-s2-chip">Ash &lt;15% Controlled</span>' +
                '<span class="dz-s2-chip">PROTAM Free L-Lysine &gt;12%</span>' +
                '<span class="dz-s2-chip">Pork-Free Clean Inputs</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div id="s2-umami" class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("MODULE 02 • SENSORY NEUROBIOLOGY &amp; HYDRATION PHYSIOLOGY", "MODUL 02 • NEUROBIOLOGI RESEPTOR RASA &amp; FISIOLOGI HIDRASI") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Overcoming the 71.4% Generic Palatant Bottleneck via T1R1/T1R3 Umami Signaling",
                  "Melampaui Kejenuhan 71,4% Perisa Generik melalui Aktivasi Reseptor Umami T1R1/T1R3"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Internal Korean feed-market benchmarking across 14 major pet-food manufacturers identified that 71.4% (10 of 14 companies) rely on the same commercial surface digest—explaining why picky indoor dogs and cats quickly lose interest across different brands. DAZZLE replaces generic surface sprays with post-drying vacuum infusion of 99.15% purified animal lipid and natural fermented L-glutamate.",
                  "Studi pasar internal terhadap 14 produsen pakan utama di Korea menunjukkan bahwa 71,4% (10 dari 14 perusahaan) memakai perisa komersial generik yang sama—itulah sebabnya anjing ras kecil dan kucing rumahan cepat bosan meski berganti merek. DAZZLE menggantinya dengan infusi vakum 99,15% minyak hewani murni serta L-glutamat hasil fermentasi alami hingga ke pori dalam kibble."
                ) +
              '</p>' +
              '<div class="dz-s2-pathway-box">' +
                '<strong>NEURO-SENSORY MECHANISM • LOW-SODIUM VOLUNTARY HYDRATION</strong>' +
                '<p>' +
                  tx(
                    "Natural L-glutamate and 5'-nucleotides bind allosterically to canine and feline T1R1/T1R3 taste receptors—supporting 2–4x voluntary intake benchmarks while encouraging natural post-meal water drinking without resorting to excessive sodium chloride.",
                    "L-glutamat alami berikatan secara sinergis pada reseptor rasa T1R1/T1R3 kucing dan anjing—mendorong tingkat konsumsi 2–4x lebih lahap sekaligus merangsang minum air secara alami tanpa penambahan garam natrium berlebih."
                  ) +
                '</p>' +
              '</div>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">99.15% Purified Animal Lipid</span>' +
                '<span class="dz-s2-chip">T1R1/T1R3 GPCR Umami</span>' +
                '<span class="dz-s2-chip">Post-Drying Vacuum Infusion</span>' +
                '<span class="dz-s2-chip">Renal-Friendly Sodium Discipline</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-03-umami-t1r1-t1r3-taste-receptor.jpg" alt="T1R1 T1R3 Umami Taste Receptor Activation" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>MODULE 02 • T1R1/T1R3 UMAMI RECEPTOR DOCKING</strong>' +
                '<span>' + tx("DAZZLE PREMIX • 2–4x Voluntary Intake Benchmark", "DAZZLE PREMIX • Tolok Ukur Nafsu Makan 2–4x") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* MODULE 03 & 04: TRIPLE SYNBIOTICS SCFA AXIS & AKBA 5-LOX + MSM CARTILAGE (IMAGES 04 & 05) */
      '<section id="s2-microbiome" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-pillar-grid">' +
            /* Module 03 Card */
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:5/4;"><img src="./storage/stage02/s2-04-scfa-butyrate-colonocyte-axis.jpg" alt="Bifidobacteria SCFA Butyrate and Epithelial Tight Junctions" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">MODULE 03 • DIET–MICROBIOTA–COLONOCYTE AXIS</span>' +
                  '<h3>' + tx("3rd-Gen Triple Synbiotics &amp; Short-Chain Fatty Acid (Butyrate) Barrier Care", "Sinbiotik Tiga Galur Generasi ke-3 &amp; Sintesis Butirat Pelindung Usus") + '</h3>' +
                  '<p>' +
                    tx(
                      "Pairs three acid- and bile-resilient probiotic strains (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum) with fermentable FOS/MOS oligosaccharides. This synbiotic pairing shifts colonic fermentation toward Short-Chain Fatty Acids (acetate, propionate, and butyrate)—supplying primary metabolic energy to colonocytes, tightening ZO-1/Occludin intercellular junctions, and supporting GALT immune balance.",
                      "Memadukan tiga galur probiotik tahan asam lambung dan garam empedu (L. paracasei, B. bifidum, B. longum) dengan prebiotik FOS/MOS. Sinergi ini mengarahkan fermentasi usus menghasilkan Asam Lemak Rantai Pendek (khususnya butirat) yang menjadi sumber energi utama sel mukosa kolon, merapatkan ikatan sel ZO-1/Occludin, dan menstabilkan imunitas usus GALT."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("3 Targeted Strains:", "3 Galur Spesifik:") + '</strong> <em>L. paracasei</em> + <em>B. bifidum</em> + <em>B. longum</em></li>' +
                  '<li><strong>' + tx("Stool Quality Target:", "Target Kualitas Feses:") + '</strong> ' + tx("Clinical Fecal Consistency Score Grade 2.0–2.5 during daily &amp; transition feeding", "Skor kepadatan feses ideal Grade 2,0–2,5 termasuk saat masa transisi pakan") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            /* Module 04 Card */
            '<article id="s2-joint-flutd" class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:5/4;"><img src="./storage/stage02/s2-05-akba-5lox-chondrocyte-shield.jpg" alt="Boswellia AKBA and MSM Sulfur Disulfide Collagen Matrix" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">MODULE 04 • SYNOVIAL 5-LOX &amp; GAG DISULFIDE MATRIX</span>' +
                  '<h3>' + tx("Boswellia Serrata (AKBA) + MSM Dual Articular Cartilage Biochemistry", "Biokimia Tulang Rawan Ganda Boswellia Serrata (AKBA) + Sulfur MSM") + '</h3>' +
                  '<p>' +
                    tx(
                      "Addresses both enzymatic cartilage breakdown and structural matrix renewal. Standardized Boswellia serrata extract delivers AKBA (3-O-acetyl-11-keto-beta-boswellic acid) to modulate 5-lipoxygenase (5-LOX) leukotriene synthesis, while Methylsulfonylmethane (MSM, ~34% elemental sulfur) supplies bio-available sulfur for disulfide cross-linking across chondroitin sulfate, glycosaminoglycans (GAGs), and Type II articular collagen.",
                      "Menangani perlindungan enzimatis sekaligus pembaruan struktur tulang rawan. Ekstrak Boswellia serrata menyuplai AKBA yang memodulasi jalur enzim peradangan 5-lipoxygenase (5-LOX), sementara MSM (~34% sulfur organik) menyumbangkan ikatan disulfida esensial bagi pembentukan glikosaminoglikan (GAG), kondroitin sulfat, dan jaringan kolagen Tipe II pada sendi lutut (patella) maupun pinggul."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Skeletal Mineral Ratio:", "Rasio Mineral Rangka:") + '</strong> ' + tx("Balanced Ca:P window (1.10:1 – 1.29:1) supporting bone density across life stages", "Rasio Kalsium:Fosfor seimbang (1,10:1 – 1,29:1) untuk kepadatan tulang semua usia") + '</li>' +
                  '<li><strong>' + tx("Target Companions:", "Target Utama:") + '</strong> ' + tx("Patella-sensitive toy breeds (Pomeranian, Maltese, Poodle, Chihuahua) &amp; active adults", "Anjing ras mungil rentan patella (Pomeranian, Maltese, Poodle) &amp; anjing aktif") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* MODULE 05 & 06: FELINE FLUTD URINARY CHEMISTRY & YUCCA UREASE INHIBITION (IMAGES 06 & 07) */
      '<section class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-06-feline-flutd-urinary-ph-cranberry.jpg" alt="Feline FLUTD Cranberry Blueberry Beet and Salmon Oil Science" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>MODULE 05 • FELINE FLUTD &amp; TAURINE PHYSIOLOGY</strong>' +
                '<span>' + tx("32% CP (35.6% DM) • Target Urinary pH 6.2–6.4 • Cranberry PACs", "32% CP (35,6% DM) • Target pH Urin 6,2–6,4 • PAC Cranberry") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("MODULE 05 • OBLIGATE CARNIVORE UROLOGY &amp; HAIRBALL TRANSIT", "MODUL 05 • UROLOGI KARNIVORA OBLIGAT &amp; KONTROL HAIRBALL") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Feline Lower Urinary Tract (FLUTD) pH Control, Struvite Undersaturation &amp; Taurine",
                  "Kontrol pH Saluran Kemih Kucing (FLUTD), Pencegahan Kristal Struvite &amp; Taurin"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Cats possess a naturally low thirst drive and concentrate urine efficiently—raising the risk of Feline Lower Urinary Tract Disease (FLUTD) when diets carry excess magnesium or alkaline ash. DAZZLE Cat Chicken &amp; Salmon delivers 32.0% As-Fed protein (35.6% Dry Matter) rich in sulfur amino acids and essential Taurine, regulating mineral balance to support a target slightly acidic urinary pH of 6.2–6.4 where struvite (MgNH4PO4·6H2O) crystals remain dissolved.",
                  "Kucing secara alami memiliki dorongan minum yang rendah sehingga urinnya pekat dan rentan memicu FLUTD bila pakan tinggi magnesium atau bersifat basa. DAZZLE Cat Chicken &amp; Salmon menghadirkan 32,0% protein (35,6% Bahan Kering) kaya asam amino sulfur dan Taurin esensial, menjaga keseimbangan mineral menuju target pH urin sedikit asam (6,2–6,4) agar kristal struvite tidak mudah mengendap."
                ) +
              '</p>' +
              '<div class="dz-s2-pathway-box">' +
                '<strong>PHYTO-UROLOGICAL &amp; ENTERIC FIBER SYNERGY</strong>' +
                '<p>' +
                  tx(
                    "Cranberry Type-A proanthocyanidins (PACs) support bladder urothelial defense alongside blueberry, tomato, and red-beet antioxidants (Vitamins A–E), salmon EPA/DHA coat lipids, and structured cellulose fibers that sweep ingested grooming hair gently through the GI tract.",
                    "Proantosianidin Tipe-A (PAC) dari cranberry melindungi dinding kandung kemih bersama antioksidan blueberry, tomat, dan bit merah (Vitamin A–E), minyak salmon EPA/DHA untuk kilau bulu, serta serat selulosa alami pendorong gumpalan bulu (hairball)."
                  ) +
                '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div id="s2-yucca-soft" class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("MODULE 06 • ENZYMATIC UREASE INHIBITION &amp; VOLATILE GAS BINDING", "MODUL 06 • INHIBISI ENZIM UREASE &amp; PENGIKATAN GAS AMONIA") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "60% North American Yucca Saponins: Blocking Ammonia (NH3) &amp; H2S at the Source",
                  "Saponin Yucca Amerika Utara 60%: Menghambat Amonia (NH3) &amp; H2S sejak dari Usus"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Fecal and litter-box malodor stems primarily from microbial urease splitting urea into volatile ammonia (NH3) alongside sulfur-reducing bacteria generating hydrogen sulfide (H2S). DAZZLE formulates 60%-grade North American Yucca schidigera supplying steroidal saponins (sarsasapogenin &amp; smilagenin) and stilbene polyphenols that inhibit hindgut urease activity and directly complex volatile nitrogenous compounds.",
                  "Bau menyengat pada kotak pasir dan kotoran hewan terutama dipicu oleh enzim urease bakteri yang memecah urea menjadi gas amonia (NH3) serta hidrogen sulfida (H2S). DAZZLE menggunakan ekstrak Yucca schidigera Amerika Utara berkonsentrasi 60% yang kaya saponin steroid dan polifenol untuk menekan aktivitas urease sekaligus mengikat senyawa gas berbau di saluran cerna."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">60% Yucca Schidigera Grade</span>' +
                '<span class="dz-s2-chip">Microbial Urease Inhibition</span>' +
                '<span class="dz-s2-chip">NH3 &amp; H2S Chelation</span>' +
                '<span class="dz-s2-chip">Indoor Apartment &amp; Cattery Ready</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-07-yucca-ammonia-chelation-science.jpg" alt="Botanical Saponin Ring Structures Capturing Ammonia Molecules" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>MODULE 06 • STEROIDAL SAPONIN GAS CHELATION</strong>' +
                '<span>' + tx("Indoor Air-Quality Engineering for Tropical Homes", "Rekayasa Kualitas Udara Ruang untuk Hunian Modern") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* MODULE 07: 2ND-GEN SOFT HYDROLYZED PEPTIDES & KOREAN PHYTOCHEMICALS (IMAGES 08 & 09) */
      '<section class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("MODULE 07 • 2ND-GEN SOFT FUNCTIONAL IMMUNOLOGY &amp; BOTANICALS", "MODUL 07 • IMUNOLOGI PEPTIDA TERHIDROLISIS &amp; FITOKIMIA KOREA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Low-Molecular Hydrolyzed Peptides, 18% Moisture Slow-Baking &amp; Targeted Herbal Actives",
              "Peptida Terhidrolisis Molekul Rendah, Pemanggangan Lembut 18% &amp; Herbal Fungsional Korea"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead" style="margin-bottom:44px;">' +
            tx(
              "Engineered for companions with food sensitivities, chronic epiphora (tear staining), airway irritation, or senior dental fragility—combining hypoallergenic peptide cleavage with traditional Korean botanical phytochemistry.",
              "Dirancang khusus bagi anjing dengan sensitivitas alergi pakan, noda air mata berlebih, iritasi saluran napas, atau gigi senior yang sensitif—memadukan pemecahan peptida hipoalergenik dengan fitokimia herbal Korea."
            ) +
          '</p>' +

          '<div class="dz-s1-split" style="margin-bottom:76px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" alt="Slow-Baked 18% Moist Soft Cubes and Hydrolyzed Peptide Powder" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>LOW-kDa PEPTIDE &amp; 18% MOISTURE LOCK</strong>' +
                '<span>' + tx("Zero Kibble Dust • Zero Added Sugar • 200g × 4 Inner Pouches", "Tanpa Debu Remah • Tanpa Gula Tambahan • Kemasan Dalam 200g × 4") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Mast-Cell IgE Evasion &amp; Glycerin Moisture-Lock Hand-Cut Baking", "Penghindaran Alergi IgE Sel Mast &amp; Pemanggangan Lambat 18% Kelembapan") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Intact dietary proteins (typically 10–70 kDa) can bridge two adjacent IgE antibodies on mucosal mast cells, triggering histamine release, pruritus, and periorbital tearing. Enzymatic hydrolysis cleaves protein chains into low-molecular-weight peptides designed to pass below the IgE cross-linking threshold. Slow oven baking with food-grade vegetable glycerin locks in 18% tender moisture without added sugars or crumbly dust.",
                  "Protein utuh berukuran besar dapat menjembatani dua antibodi IgE pada permukaan sel mast sehingga memicu pelepasan histamin, gatal kulit, dan produksi air mata berlebih. Proses hidrolisis enzimatik memecah rantai protein menjadi peptida berbobot molekul rendah agar tidak memicu reaksi silang IgE, lalu dipanggang perlahan dengan gliserin nabati pada kelembapan lembut 18% tanpa gula tambahan."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">IgE Cross-Link Evasion</span>' +
                '<span class="dz-s2-chip">18% Tender Moisture</span>' +
                '<span class="dz-s2-chip">40g Trial &amp; 800g (200g×4)</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Tear Stains (Taraxasterol &amp; Porphyrin Care) vs. Bronchi (Korean Pear Luteolin)", "Tear Stains (Taraxasterol &amp; Kontrol Porfirin) vs. Bronchi (Luteolin Pir Korea)") +
              '</h3>' +
              '<div class="dz-s2-pathway-box" style="margin-top:0;margin-bottom:18px;">' +
                '<strong>FORMULA A • SOFT TEAR STAINS (PORPHYRIN &amp; OCULAR HYDRATION)</strong>' +
                '<p>' +
                  tx(
                    "Reddish-brown tear stains stem from iron-bearing porphyrin pigments excreted in lacrimal fluid oxidizing under sunlight. Western Dandelion (Taraxacum) taraxasterol supports hepatic porphyrin clearance, paired with Hyaluronic Acid, L-Lysine, and Omega-3 fatty acids for ocular surface comfort.",
                    "Noda cokelat kemerahan di bawah mata berasal dari pigmen porfirin mengandung zat besi yang teroksidasi cahaya. Kandungan taraxasterol dari Dandelion mendukung metabolisme hati untuk mengurangi ekskresi porfirin, diperkuat Asam Hialuronat, L-Lysine, dan Omega-3."
                  ) +
                '</p>' +
              '</div>' +
              '<div class="dz-s2-pathway-box" style="margin-top:0;">' +
                '<strong>FORMULA B • SOFT BRONCHI (TRACHEAL LUTEOLIN &amp; VITAMIN U)</strong>' +
                '<p>' +
                  tx(
                    "Small breeds susceptible to tracheal irritation benefit from Korean Pear (Pyrus pyrifolia) extract standardized for the flavonoid Luteolin—calming respiratory mucosal sensitivity—combined with fresh Cabbage S-methylmethionine (Vitamin U) supporting delicate mucosal epithelium.",
                    "Ras kecil yang rentan sensitivitas trakea dan batuk ringan didukung oleh ekstrak Buah Pir Korea kaya flavonoid Luteolin yang menenangkan mukosa saluran napas, dipadukan dengan S-methylmethionine (Vitamin U) dari kubis segar untuk perlindungan selaput lendir."
                  ) +
                '</p>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage02/s2-09-korean-pear-dandelion-cabbage-actives.jpg" alt="Korean Pear Luteolin, Dandelion Taraxasterol and Cabbage Vitamin U" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>KOREAN PHYTOCHEMICAL APOTHECARY</strong>' +
                '<span>' + tx("Dandelion Taraxasterol • Korean Pear Luteolin • Cabbage Vitamin U", "Taraxasterol Dandelion • Luteolin Pir Korea • Vitamin U Kubis") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* MODULE 08: PANORAMIC 5-ZERO CLEAN LABEL & INTERACTIVE 5-FORMULA MASTER MATRIX (IMAGE 10) */
      '<section id="s2-master-matrix" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("MODULE 08 • CLEAN-LABEL EXCLUSION &amp; 5-FORMULA GUARANTEED ANALYSIS", "MODUL 08 • STANDAR CLEAN-LABEL &amp; MATRIKS ANALISIS 5 FORMULA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "5-Zero Clean Formulation Standard &amp; Interactive Master Nutrient Matrix",
              "Standar Formulasi Bersih 5-Zero &amp; Matriks Perbandingan Nutrisi 5 Formula"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Every DAZZLE recipe excludes porcine ingredients, antibiotics, synthetic growth hormones, artificial fillers, and added sugars. Filter the master specification table below across As-Fed values, Dry-Matter (DM) conversions, and Modified Atwater Metabolizable Energy (ME: 3.5 kcal/g protein, 8.5 kcal/g fat, 3.5 kcal/g NFE modeled basis).",
              "Setiap resep DAZZLE diformulasikan tanpa bahan turunan babi, antibiotik, hormon pertumbuhan, pengisi sintetis, maupun gula tambahan. Gunakan tombol filter di bawah untuk membandingkan kadar nutrisi As-Fed, konversi Bahan Kering (DM), serta estimasi Energi Metabolis (Modified Atwater: 3,5 kkal/g protein, 8,5 kkal/g lemak, 3,5 kkal/g karbohidrat NFE)."
            ) +
          '</p>' +

          '<div class="dz-s2-pano-card">' +
            '<img src="./storage/stage02/s2-10-five-zero-clean-label-matrix.jpg" alt="5-Zero Clean Label Whole Ingredients Apothecary Jars" loading="lazy">' +
            '<div class="dz-s2-zero-grid">' +
              '<div class="dz-s2-zero-item"><strong>01 • PORK-FREE</strong><span>' + tx("Clean lamb, poultry &amp; salmon proteins suited for Indonesia", "Protein domba, unggas &amp; salmon bersih ramah Indonesia") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>02 • NO ANTIBIOTICS</strong><span>' + tx("Screened clean raw inputs without antibiotic residues", "Bahan baku teruji tanpa residu antibiotik") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>03 • NO HORMONES</strong><span>' + tx("Free from exogenous synthetic growth hormones", "Bebas tambahan hormon pertumbuhan sintetis") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>04 • NO CHEAP FILLERS</strong><span>' + tx("Free from synthetic dyes &amp; low-digestibility fillers", "Tanpa pewarna buatan &amp; pengisi rendah cerna") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>05 • NO ADDED SUGAR</strong><span>' + tx("Glycemic &amp; dental care across dry and soft lines", "Menjaga kesehatan gigi &amp; gula darah") + '</span></div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s2-filter-bar" role="tablist">' +
            '<button type="button" class="dz-s2-filter-btn is-active" data-s2-filter="all">' + tx("All 5 Clinical Formulas", "Semua 5 Formula Klinis") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn" data-s2-filter="dog-dry">' + tx("Canine Dry (5mm &amp; 7mm)", "Kibble Kering Anjing (5mm &amp; 7mm)") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn" data-s2-filter="cat-dry">' + tx("Feline Dry (32% CP FLUTD)", "Kibble Kucing (32% CP FLUTD)") + '</button>' +
            '<button type="button" class="dz-s2-filter-btn" data-s2-filter="dog-soft">' + tx("2nd-Gen Functional Soft (18% Moist)", "Soft Fungsional Gen-2 (18% Lembap)") + '</button>' +
          '</div>' +

          '<div class="dz-s2-table-wrap">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th style="width:23%;">' + tx("Formula &amp; Dossier", "Formula &amp; Detail") + '</th>' +
                  '<th style="width:20%;">' + tx("Crude Protein / Fat (As-Fed &amp; DM)", "Protein / Lemak (As-Fed &amp; DM)") + '</th>' +
                  '<th style="width:21%;">' + tx("Ca:P Ratio • Modeled ME • AAFCO", "Rasio Ca:P • Estimasi ME • AAFCO") + '</th>' +
                  '<th style="width:23%;">' + tx("Targeted Biochemical Actives", "Mekanisme Biokimia Aktif") + '</th>' +
                  '<th style="width:13%;">' + tx("B2B Pack Formats", "Kemasan B2B") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody id="dz-s2-matrix-tbody">' + buildRows("all") + '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s1-btn-row" style="margin-top:34px;">' +
            '<a class="dz-s1-btn-primary" href="' + route("manufacturing-ingredients.html") + '">' + tx("Next: Inspect SAJO Dangjin Plant &amp; KFIA COA →", "Selanjutnya: Fasilitas SAJO Dangjin &amp; COA KFIA →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Open Smart B2B SKU Inquiry Desk →", "Buka Meja Permintaan SKU B2B →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE ARCHIVE DIVIDER FOR ORIGINAL <main> CONTENT */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL MASTER SPECIFICATION ARCHIVE (100% PRESERVED BELOW)", "ARSIP SPESIFIKASI ASLI (TETAP DIPERTAHANKAN SEPENUHNYA DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    wrap.querySelectorAll("[data-s2-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll("[data-s2-filter]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var tbody = document.getElementById("dz-s2-matrix-tbody");
        if (tbody) tbody.innerHTML = buildRows(btn.getAttribute("data-s2-filter"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage2Science);
  } else {
    renderStage2Science();
  }
})();