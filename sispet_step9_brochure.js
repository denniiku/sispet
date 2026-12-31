/* ==========================================================================
   sisPet Inc. — Step 9 Executive & Companion Animal Clinical/Nutritional
                 Compendium Digital Brochure (Print / PDF-Ready, EN & ID)
   - Integrates 10 dedicated sisPet-stamped visuals with zero overlay tags
   - Synchronized with 9 specialized brands, 9 healthcare pillars & Korean ODM
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "brochure") return;

  var IMG_BASE = "./storage/page_brochure/";
  var VER_TAG  = "?v=20261231_step9_brochure";
  var rendering = false;

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) { return getLang() === "id" ? (id || en) : en; }

  function renderCompendiumBrochure() {
    if (rendering) return;
    var app = document.getElementById("corp-app") || document.querySelector("main");
    if (!app) return;

    rendering = true;
    try {
      /* Chapter 01: 3 Life-Stage Nutritional Physiology Rows (Images 02 ~ 04) */
      var lifeStagesHtml = [
        {
          img: "brochure-02-kitten-puppy-growth.jpg",
          stepEn: "LIFE-STAGE PHYSIOLOGY 01 · KITTEN, PUPPY & MATERNAL GROWTH",
          stepId: "FISIOLOGI FASE USIA 01 · PERTUMBUHAN KITTEN, PUPPY & INDUK",
          titleEn: "Neuro-Retinal DHA, Somatic Protein Synthesis & Controlled Ca:P Mineralization",
          titleId: "DHA Neuro-Retina, Sintesis Protein Pertumbuhan & Rasio Mineral Ca:P Presisi",
          descEn: "Rapid post-weaning growth and late gestation/lactation demand high Metabolizable Energy density (typically ~3,780–3,920 kcal/kg ME) paired with highly cleavable chilled-meat amino acids. Excess or unbalanced calcium during skeletal ossification can disrupt endochondral bone remodeling, particularly in growing puppies.",
          descId: "Pertumbuhan pesat pasca-sapih serta masa menyusui membutuhkan kepadatan Energi Metabolis tinggi (umumnya ~3.780–3.920 kkal/kg ME) bersama asam amino daging segar mudah serap. Ketidakseimbangan kalsium selama pembentukan tulang dapat mengganggu perkembangan rangka anak anjing dan kucing.",
          specEn: "Compendium Target: Marine DHA/EPA for photoreceptor & cognitive maturation · Bovine colostrum & beta-glucan mucosal immunity · Calibrated Ca:P (~1.1:1 to 1.3:1) · 6.0mm–6.5mm micro-porous kibble for deciduous teeth.",
          specId: "Target Kompendium: DHA/EPA laut untuk pematangan saraf & retina · Imunitas kolostrum & beta-glukan · Rasio Ca:P terukur (~1.1:1 hingga 1.3:1) · Kibble mikro berpori 6.0mm–6.5mm untuk gigi susu."
        },
        {
          img: "brochure-03-adult-metabolic-urinary.jpg",
          stepEn: "LIFE-STAGE PHYSIOLOGY 02 · ADULT INDOOR & POST-NEUTER HOMEOSTASIS",
          stepId: "FISIOLOGI FASE USIA 02 · DEWASA INDOOR & KESEIMBANGAN PASCA-STERIL",
          titleEn: "L-Carnitine Lipid Oxidation, Hairball Transit & Feline Urinary pH (~6.2–6.5)",
          titleId: "Oksidasi Lemak L-Karnitin, Serat Hairball & Keseimbangan pH Urin (~6.2–6.5)",
          descEn: "Gonadectomy (spay/neuter) and indoor lifestyles lower resting energy expenditure while increasing voluntary appetite. Simultaneously, obligate-carnivore cats naturally exhibit a low thirst drive, making concentrated indoor urine sensitive to struvite crystal supersaturation.",
          descId: "Sterilisasi dan gaya hidup di dalam ruangan menurunkan kebutuhan energi istirahat sekaligus meningkatkan nafsu makan. Pada saat yang sama, kucing memiliki dorongan minum alami yang rendah sehingga kepekatan urin perlu dijaga dari risiko pembentukan kristal.",
          specEn: "Compendium Target: Trimmed caloric density (~3,120–3,580 kcal/kg ME) + L-carnitine mitochondrial fat transport · Dual insoluble cellulose & soluble psyllium/chicory fiber · Controlled Mg & cranberry PACs targeting urinary pH ~6.2–6.5.",
          specId: "Target Kompendium: Kalori terkontrol (~3.120–3.580 kkal/kg ME) + L-karnitin pembakar lemak · Serat ganda selulosa & psyllium pendorong hairball · Kontrol Magnesium & cranberry PACs untuk target pH kemih ~6.2–6.5."
        },
        {
          img: "brochure-04-senior-longevity-joint.jpg",
          stepEn: "LIFE-STAGE PHYSIOLOGY 03 · SENIOR 7+ RENAL, ARTICULAR & CELLULAR LONGEVITY",
          stepId: "FISIOLOGI FASE USIA 03 · SENIOR 7+ GINJAL, SENDI & UMUR PANJANG SELULER",
          titleEn: "Moderated Phosphorus (~0.65% Target), Korean Red Ginseng & Green-Lipped Mussel",
          titleId: "Kontrol Fosfor Rendah (~0.65%), Ginseng Merah Korea & Kerang Hijau Sendi",
          descEn: "Aging dogs and cats require bioavailable muscle protein to counter age-related sarcopenia without overburdening declining renal glomerular filtration with excess inorganic phosphorus or high ash from rendered bone-heavy meat meals.",
          descId: "Anjing dan kucing berusia 7+ tahun memerlukan protein mudah serap guna mencegah penyusutan massa otot (sarkopenia) tanpa membebani filtrasi ginjal dengan kelebihan fosfor atau kadar abu tinggi dari tepung tulang meat-meal.",
          specEn: "Compendium Target: Deboned FMIS fresh meats + moderated phosphorus (~0.65% on dedicated senior SKUs) · 6-Year Korean Red Ginseng saponins & CoQ10 antioxidant support · NZ Green-Lipped Mussel, glucosamine & chondroitin.",
          specId: "Target Kompendium: Daging segar tanpa tulang FMIS + fosfor terkendali (~0.65% pada SKU senior) · Saponin Ginseng Merah Korea 6 tahun & antioksidan CoQ10 · Kerang Hijau Selandia Baru, glukosamin & kondroitin."
        }
      ].map(function (st, idx) {
        return (
          '<article class="br9-stage-row">' +
            '<div class="br9-stage-photo">' +
              '<img src="' + IMG_BASE + st.img + VER_TAG + '" alt="' + st.titleEn + '" loading="' + (idx === 0 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="br9-stage-body">' +
              '<span class="br9-step">' + tx(st.stepEn, st.stepId) + '</span>' +
              '<h3>' + tx(st.titleEn, st.titleId) + '</h3>' +
              '<p>' + tx(st.descEn, st.descId) + '</p>' +
              '<div class="br9-spec-callout"><p>' + tx(st.specEn, st.specId) + '</p></div>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      /* Chapter 02: 3 Biochemical, Cleanroom & Epidermal Science Cards (Images 05 ~ 07) */
      var biochemTrioHtml = [
        {
          img: "brochure-05-amino-microbiome-lab.jpg",
          tagEn: "COMPENDIUM 01 · DIGESTIBILITY & SCFA AXIS",
          tagId: "KOMPENDIUM 01 · DAYA CERNA & SUMBU SCFA",
          titleEn: "Reactive Amino Bioavailability & Colonic Butyrate Fermentation",
          titleId: "Bioavailabilitas Asam Amino & Fermentasi Butirat Mikrobioma",
          descEn: "Single-pass FMIS fresh-meat extrusion limits thermal Maillard cross-linking so essential amino acids cleave cleanly in the small intestine. Downstream, 3rd-generation synbiotics (probiotics + chicory inulin, FOS, MOS) generate colonocyte-fueling butyrate (SCFA)—supporting mucosal tight junctions and Grade 2.0–2.5 low-odor stools.",
          descId: "Ekstrusi daging segar FMIS membatasi kerusakan panas reaksi Maillard agar asam amino mudah diserap di usus halus. Di usus besar, sinbiotik generasi ke-3 (probiotik + inulin chicory, FOS, MOS) menghasilkan butirat (SCFA) yang memperkuat dinding mukosa dan membentuk feses padat minim bau (Grade 2.0–2.5)."
        },
        {
          img: "brochure-06-extrusion-die-barrier.jpg",
          tagEn: "COMPENDIUM 02 · EXTRUSION & TROPICAL BARRIER",
          tagId: "KOMPENDIUM 02 · EKSTRUSI & KEMASAN TROPIS",
          titleEn: "Vacuum Core Lipid Infusion & Aw < 0.60 High-Barrier Laminates",
          titleId: "Infiltrasi Vakum Lipid Omega & Laminasi Kedap Aw < 0.60",
          descEn: "Heat-labile marine EPA/DHA oils and natural mixed tocopherols are drawn deep into porous kibble capillaries under post-drying vacuum differential. Every dry lot is dried below typical water activity (Aw < 0.60) and sealed inside NO AIR-HOLE aluminum/VMPET films for ~18-month tropical stability.",
          descId: "Minyak ikan EPA/DHA dan tokoferol Vitamin E alami diresapkan ke pori terdalam kibble melalui ruang vakum pasca-pengeringan. Setiap batch dikeringkan pada aktivitas air aman (umumnya Aw < 0.60) dalam film aluminium/VMPET tanpa lubang udara untuk stabilitas tropis ~18 bulan."
        },
        {
          img: "brochure-07-epidermal-ph-derma.jpg",
          tagEn: "COMPENDIUM 03 · EPIDERMAL pH 6.5–7.5 DERMA",
          tagId: "KOMPENDIUM 03 · FITODERMA pH KULIT 6.5–7.5",
          titleEn: "Inside-Out Stratum Corneum Care: Chelates + Phyto-Ayurvedic Spa",
          titleId: "Sinergi Kulit Luar-Dalam: Mineral Khelat + Terapi Botani",
          descEn: "Pairs internal amino-acid chelated Zinc, Copper, D-biotin, and Omega-3/6 lipids with external Botanical & Ayurvedic formulations buffered to companion epidermal pH (~6.5–7.5)—utilizing chamomile bisabolol, aloe polysaccharides, curcuminoids, and neem to soothe humid-climate skin.",
          descId: "Memadukan nutrisi internal zinc khelat organik, biotin, dan Omega-3/6 dengan perawatan luar Botanical & Ayurvedic berpenyangga pH kulit hewan (~6.5–7.5)—mengandalkan chamomile, aloe vera, kurkuminoid kunyit, dan neem untuk menenangkan kulit sensitif."
        }
      ].map(function (c) {
        return (
          '<article class="br9-trio-card">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="br9-trio-body">' +
              '<span class="br9-step">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      app.innerHTML =
        /* Cover / Hero Panorama (Image 01) */
        '<section class="br9-hero">' +
          '<div class="corp-container">' +
            '<div class="br9-hero-head">' +
              '<div>' +
                '<span class="br9-eyebrow">' + tx("EXECUTIVE & NUTRITIONAL COMPENDIUM · SISPET INC. & PT. SISTAR INDONESIA", "KOMPENDIUM EKSEKUTIF & SAINS NUTRISI · SISPET INC. & PT. SISTAR INDONESIA") + '</span>' +
                '<h1>' + tx("Companion Animal Clinical & Nutritional Compendium.", "Kompendium Klinis, Sains Nutrisi & Kemitraan B2B/ODM.") + '</h1>' +
                '<p>' +
                  tx(
                    "An executive monograph uniting twenty years of companion healthcare experience, South Korean HACCP & ISO 9001 fresh-meat formulation science, translational medical diagnostics, and margin-protected B2B / ODM execution across Korea and Indonesia.",
                    "Monograf eksekutif yang menyatukan dua dekade pengalaman kesehatan hewan, sains formulasi daging segar HACCP & ISO 9001 Korea Selatan, diagnostik medis translasional, serta eksekusi distribusi B2B dan Turnkey ODM lintas Korea–Indonesia."
                  ) +
                '</p>' +
              '</div>' +
              '<div class="br9-no-print">' +
                '<button type="button" class="br9-print-btn" id="br9-print-trigger">' + tx("Print / Save Compendium PDF", "Cetak / Simpan PDF Kompendium") + '</button>' +
              '</div>' +
            '</div>' +

            '<div class="br9-panorama">' +
              '<img src="' + IMG_BASE + 'brochure-01-compendium-cover.jpg' + VER_TAG + '" alt="sisPet Executive Companion Animal Nutritional Compendium Library and Showroom">' +
            '</div>' +

            '<div class="br9-meta-strip">' +
              '<div class="br9-meta-item"><small>' + tx("CORPORATE ENTITIES", "ENTITAS OPERASIONAL") + '</small><strong>sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia</strong></div>' +
              '<div class="br9-meta-item"><small>' + tx("BRAND & SOLUTION SCOPE", "CAKUPAN PORTOFOLIO") + '</small><strong>' + tx("9 Specialized Brands · 9 Clinical & AI Pillars", "9 Brand Spesialis · 9 Pilar Klinis & AI") + '</strong></div>' +
              '<div class="br9-meta-item"><small>' + tx("MANUFACTURING & QA", "MANUFAKTUR & QA") + '</small><strong>' + tx("Korean HACCP / ISO 9001 · FMIS & 24-Mo Archive", "HACCP / ISO 9001 Korea · FMIS & Arsip 24 Bulan") + '</strong></div>' +
              '<div class="br9-meta-item"><small>' + tx("OFFICIAL PARTNER DESK", "KONTAK RESMI MITRA") + '</small><strong>WA 081 394 411 002 · sispet@sistarcompany.com</strong></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* Chapter 01: Life-Stage Nutritional Physiology (Images 02 ~ 04) */
        '<section class="br9-lifestage-sec" id="compendium-lifestages">' +
          '<div class="corp-container">' +
            '<span class="br9-eyebrow">' + tx("CHAPTER 01 · LIFE-STAGE NUTRITIONAL PHYSIOLOGY", "BAB 01 · FISIOLOGI NUTRISI BERDASARKAN FASE KEHIDUPAN") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Calibrating Energy, Amino Acids & Minerals Across Companion Lifespans", "Kalibrasi Energi, Asam Amino & Mineral di Setiap Tahap Usia") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Guided by AAFCO, FEDIAF, and WSAVA nutritional evaluation frameworks, sisLab tailors caloric partitioning, kibble porosity, and organ-protective micronutrients to each physiological stage.",
                "Mengacu pada kerangka evaluasi nutrisi AAFCO, FEDIAF, dan WSAVA, sisLab menyesuaikan kepadatan kalori, ukuran pori kibble, serta mikronutrien pelindung organ untuk setiap tahapan fisiologis."
              ) +
            '</p>' +
            '<div class="br9-stage-stack">' + lifeStagesHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* Chapter 02: Digestive Biochemistry, Extrusion & Derma Science (Images 05 ~ 07) */
        '<section class="br9-biochem-sec" id="compendium-mechanisms">' +
          '<div class="corp-container">' +
            '<span class="br9-eyebrow">' + tx("CHAPTER 02 · BIOCHEMICAL, EXTRUSION & EPIDERMAL MECHANISMS", "BAB 02 · MEKANISME BIOKIMIA CERNA, EKSTRUSI & DERMATOLOGI") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Core Formulation & Cleanroom Engineering Principles", "Prinsip Rekayasa Formulasi & Ruang Bersih Korea") +
            '</h2>' +
            '<div class="br9-trio-grid">' + biochemTrioHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* Chapter 03: Veterinary Biologics, B2B/ODM Execution & AI Telemetry (Images 08 ~ 10) */
        '<section class="br9-ecosystem-sec" id="compendium-ecosystem">' +
          '<div class="corp-container">' +
            '<span class="br9-eyebrow">' + tx("CHAPTER 03 · CLINICAL BIOLOGICS, B2B SUPPLY & AI TELEMETRY", "BAB 03 · BIOLOGIS KLINIS, RANTAI PASOK B2B & TELEMETRI AI") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Integrated Veterinary Practice, Turnkey ODM & Smart Home Care", "Integrasi Praktik Veteriner, Turnkey ODM & Perawatan Pintar") +
            '</h2>' +

            '<div class="br9-eco-duo">' +
              '<article class="br9-eco-card">' +
                '<img src="' + IMG_BASE + 'brochure-08-clinical-biologics-poc.jpg' + VER_TAG + '" alt="Chilled Veterinary Vaccine Vials POC Diagnostic Cassettes and Stethoscope" loading="lazy">' +
                '<div class="br9-eco-body">' +
                  '<span class="br9-step">' + tx("VETERINARY IMMUNOLOGY & DIAGNOSTICS", "IMUNOLOGI & DIAGNOSTIK MEJA KLINIK") + '</span>' +
                  '<h3>' + tx("2°C–8°C Cold-Chain Biologics & Rapid Lateral-Flow Triage", "Vaksin Rantai Dingin 2°C–8°C & Kit Diagnostik Cepat POC") + '</h3>' +
                  '<p>' +
                    tx(
                      "Supported by translational medical standards across sistar-medix.sistarcompany.com, our clinical corridor maintains temperature-logged 2°C–8°C vaccine custody to protect antigen conformation alongside 10–15 minute monoclonal lateral-flow diagnostic kits and Clinical Edition nutraceuticals.",
                      "Didukung disiplin medis translasional sistar-medix.sistarcompany.com, jalur pasokan klinis kami menjaga rantai dingin vaksin 2°C–8°C demi melindungi potensi antigen berdampingan dengan kit diagnostik cepat 10–15 menit serta suplemen Clinical Edition."
                    ) +
                  '</p>' +
                '</div>' +
              '</article>' +

              '<article class="br9-eco-card">' +
                '<img src="' + IMG_BASE + 'brochure-09-b2b-odm-assortment.jpg' + VER_TAG + '" alt="B2B Showroom with Graduated Pouches 50g Foil Trial Sachets and Master Cartons" loading="lazy">' +
                '<div class="br9-eco-body">' +
                  '<span class="br9-step">' + tx("SISTAR FAIR B2B & TURNKEY KOREAN ODM", "KEMITRAAN B2B SISTAR FAIR & TURNKEY ODM KOREA") + '</span>' +
                  '<h3>' + tx("Margin-Protected Distribution, 50g Trials & Custom Private Label", "Proteksi Margin Grosir, Konversi Sampel 50g & Produksi ODM") + '</h3>' +
                  '<p>' +
                    tx(
                      "Combines Zero Public Price wholesale margin protection, 50g/70g foil trial conversion kits, 3–6 month RPF rebates (typically 5%–10%), and 6-month stock rotation with turnkey Korean cleanroom private-label ODM (50g to 8.5kg) backed by Test-and-Hold COAs and Team RA import licensing.",
                      "Memadukan disiplin Tanpa Harga Publik, konversi sachet sampel 50g/70g, rabat RPF 3–6 bulan (umumnya 5%–10%), dan rotasi stok 6 bulan bersama produksi merek sendiri (ODM) Korea ukuran 50g–8.5kg lengkap COA Test-and-Hold serta perizinan Team RA."
                    ) +
                  '</p>' +
                '</div>' +
              '</article>' +
            '</div>' +

            '<article class="br9-ai-feature">' +
              '<div class="br9-ai-photo">' +
                '<img src="' + IMG_BASE + 'brochure-10-ai-pettech-telemetry.jpg' + VER_TAG + '" alt="Minimalist White Smart Pet Feeder Circulating Ceramic Fountain and Biometric Collar" loading="lazy">' +
              '</div>' +
              '<div class="br9-ai-body">' +
                '<span class="br9-step">' + tx("AI PET-TECH & CONNECTED O2O CONTINUITY", "AI PET-TECH & KONTINUITAS EKOSISTEM DIGITAL O2O") + '</span>' +
                '<h3>' + tx("Bridging Home Portion/Hydration Telemetry with Regional Partner Supply", "Menghubungkan Telemetri Porsi/Hidrasi Rumah dengan Rantai Pasok Mitra") + '</h3>' +
                '<p>' +
                  tx(
                    "Gram-calibrated smart feeders, circulating UV/carbon water fountains, and biometric activity collars synchronize preventive daily care with AI nutrition guidance on sisPet.id and scheduled wholesale replenishment across sisMarket.id and sisCart.",
                    "Pemberi pakan pintar presisi gram, pancuran air sirkulasi berfilter, dan sensor aktivitas biometrik menyelaraskan perawatan preventif harian di rumah dengan panduan nutrisi AI di sisPet.id serta pemesanan stok mitra resmi di sisMarket.id dan sisCart."
                  ) +
                '</p>' +
                '<a class="br9-single-link br9-no-print" href="./contact.html">' + tx("Configure Your B2B or Korean ODM Partnership Brief →", "Susun Permintaan Kemitraan B2B atau ODM Korea Anda →") + '</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</section>' +

        /* Chapter 04: Two Executive & Scientific Reference Compendium Tables */
        '<section class="br9-tables-sec" id="compendium-tables">' +
          '<div class="corp-container">' +
            '<div class="br9-table-block">' +
              '<span class="br9-eyebrow">' + tx("CHAPTER 04-A · CLINICAL & NUTRITIONAL REFERENCE MATRIX", "BAB 04-A · MATRIKS REFERENSI NUTRISI & KLINIS") + '</span>' +
              '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
                tx("Companion Animal Nutritional & Quality Benchmarks", "Tolok Ukur Formulasi Nutrisi & Jaminan Mutu") +
              '</h2>' +
              '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
                tx(
                  "Representative formulation, physical, and quality-control ranges across our companion healthcare lines; registered guaranteed analysis and licensing tolerances adjust per individual SKU, life stage, and destination market regulations.",
                  "Rentang parameter formulasi, fisik, dan kontrol mutu representatif di lini kesehatan hewan kami; nilai analisis terjamin terdaftar menyesuaikan masing-masing SKU, fase usia, serta regulasi negara tujuan."
                ) +
              '</p>' +
              '<div class="br9-table-wrap">' +
                '<table class="br9-table">' +
                  '<thead><tr>' +
                    '<th>' + tx("Physiological Scope", "Fokus Fisiologis") + '</th>' +
                    '<th>' + tx("Energy & Macronutrient Strategy", "Strategi Kalori & Makronutrisi") + '</th>' +
                    '<th>' + tx("Key Bio-Actives & Minerals", "Bio-Aktif & Mineral Kunci") + '</th>' +
                    '<th>' + tx("Physical & Clinical Target", "Target Fisik & Klinis") + '</th>' +
                  '</tr></thead>' +
                  '<tbody>' +
                    '<tr>' +
                      '<td>' + tx("1. Kitten & Puppy Growth", "1. Pertumbuhan Kitten & Puppy") + '</td>' +
                      '<td>' + tx("High ME (~3,780–3,920 kcal/kg); FMIS fresh poultry & salmon amino density", "ME tinggi (~3.780–3.920 kkal/kg); kepadatan asam amino daging segar FMIS") + '</td>' +
                      '<td>' + tx("Marine DHA/EPA, bovine colostrum, taurine, Ca:P ~1.1–1.3:1", "DHA/EPA laut, kolostrum, taurin, rasio Ca:P ~1.1–1.3:1") + '</td>' +
                      '<td>' + tx("6.0–6.5mm micro-porous kibble; neuro-retinal & balanced skeletal growth", "Kibble mikro 6.0–6.5mm; pematangan saraf & tulang seimbang") + '</td>' +
                    '</tr>' +
                    '<tr>' +
                      '<td>' + tx("2. Adult Indoor & Sterilized", "2. Dewasa Indoor & Steril") + '</td>' +
                      '<td>' + tx("Trimmed fat (down to ~7%–12% on weight SKUs); ~3,120–3,580 kcal/kg ME", "Lemak terkontrol (~7%–12% pada SKU berat badan); ~3.120–3.580 kkal/kg ME") + '</td>' +
                      '<td>' + tx("L-carnitine, dual cellulose-psyllium fiber, cranberry PACs, controlled Mg", "L-karnitin, serat ganda selulosa-psyllium, cranberry PACs, kontrol Mg") + '</td>' +
                      '<td>' + tx("7.5–8.5mm kibble; lean body condition, hairball transit & urinary pH ~6.2–6.5", "Kibble 7.5–8.5mm; berat ideal, kelancaran hairball & pH urin ~6.2–6.5") + '</td>' +
                    '</tr>' +
                    '<tr>' +
                      '<td>' + tx("3. Senior 7+ & Articular", "3. Senior 7+ & Sendi") + '</td>' +
                      '<td>' + tx("Clean deboned duck/lamb/salmon peptides; low ash & moderated dietary load", "Peptida bebek/domba/salmon segar tanpa tulang; rendah kadar abu") + '</td>' +
                      '<td>' + tx("Moderated Phos (~0.65% target), 6-Yr Red Ginseng, CoQ10, NZ Mussel", "Fosfor rendah (~0.65%), Ginseng Merah 6 Thn, CoQ10, Kerang Hijau NZ") + '</td>' +
                      '<td>' + tx("7.5mm tender or 13.0mm Large Bite; renal comfort & joint mobility", "7.5mm lembut atau 13.0mm Large Bite; ramah ginjal & kelenturan sendi") + '</td>' +
                    '</tr>' +
                    '<tr>' +
                      '<td>' + tx("4. Gut Microbiome & Derma", "4. Mikrobioma Usus & Kulit") + '</td>' +
                      '<td>' + tx("Hydrolyzed low-molecular peptides & low-GI sweet potato / wholesome carbs", "Peptida terhidrolisis molekul rendah & karbohidrat low-GI ubi manis") + '</td>' +
                      '<td>' + tx("3rd-Gen Synbiotics (FOS/MOS/Inulin), chelated Zn/Cu/Mn/Se, D-biotin, lutein", "Sinbiotik Gen-3 (FOS/MOS/Inulin), mineral khelat organik, biotin, lutein") + '</td>' +
                      '<td>' + tx("Colonic butyrate SCFA, Grade 2.0–2.5 low-odor stools & glossy coat/clean eyes", "Produksi butirat SCFA, feses padat Grade 2.0–2.5 & kilau bulu/mata bersih") + '</td>' +
                    '</tr>' +
                    '<tr>' +
                      '<td>' + tx("5. Cleanroom & Cold-Chain QA", "5. Ruang Bersih & Rantai Dingin") + '</td>' +
                      '<td>' + tx("3-Zone positive-pressure HVAC, enclosed Chain-Vey & vacuum core infusion", "Ruang bersih HVAC 3-Zona, pipa tertutup Chain-Vey & vacuum coating") + '</td>' +
                      '<td>' + tx("Inbound NIR, 3-panel mycotoxin & AV/POV checks; mixed tocopherols (0% BHA)", "Uji NIR, 3-panel mikotoksin & AV/POV; tokoferol alami (0% BHA/BHT)") + '</td>' +
                      '<td>' + tx("Dry Aw < 0.60 (~18-mo barrier); Biologics 2°C–8°C; 24-mo lot archive & COA", "Kibble Aw < 0.60 (~18 bln); Vaksin 2°C–8°C; arsip 24 bulan & rilis COA") + '</td>' +
                    '</tr>' +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +

            '<div class="br9-table-block">' +
              '<span class="br9-eyebrow">' + tx("CHAPTER 04-B · 9-BRAND & ODM PORTFOLIO DIRECTORY", "BAB 04-B · DIREKTORI 9 BRAND & KAPABILITAS ODM") + '</span>' +
              '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
                tx("sisPet Portfolio & Turnkey Private-Label Architecture", "Arsitektur Portofolio sisPet & Produksi Merek Sendiri (ODM)") +
              '</h2>' +
              '<div class="br9-table-wrap">' +
                '<table class="br9-table">' +
                  '<thead><tr>' +
                    '<th>' + tx("Brand / Platform", "Brand / Platform") + '</th>' +
                    '<th>' + tx("Category Scope", "Cakupan Kategori") + '</th>' +
                    '<th>' + tx("Core Scientific & Formulation Focus", "Fokus Ilmiah & Formulasi") + '</th>' +
                    '<th>' + tx("Formats & B2B / ODM Mode", "Format & Mode Kemitraan") + '</th>' +
                  '</tr></thead>' +
                  '<tbody>' +
                    '<tr><td>1. Scarlett the Cat</td><td>' + tx("Feline Dry Nutrition (6 SKUs)", "Nutrisi Kering Kucing (6 SKU)") + '</td><td>' + tx("FMIS fresh poultry/salmon, taurine ≥0.24%, urinary pH ~6.2–6.5, dual hairball fiber", "Ayam/salmon segar FMIS, taurin ≥0.24%, pH urin ~6.2–6.5, serat ganda hairball") + '</td><td>50g · 1kg · 2kg · 3.4kg · 8.5kg (B2B &amp; ODM)</td></tr>' +
                    '<tr><td>2. Forever-Young Dog</td><td>' + tx("Canine Longevity Dry (12 SKUs)", "Nutrisi Umur Panjang Anjing (12 SKU)") + '</td><td>' + tx("Fresh duck/lamb/salmon, 6-Yr Red Ginseng, NZ Mussel, CoQ10, 6.5mm–13mm dies", "Bebek/domba/salmon segar, Ginseng Merah, Kerang Hijau, CoQ10, kibble 6.5–13mm") + '</td><td>50g · 1kg · 2kg · 3.4kg · 8.5kg (B2B &amp; ODM)</td></tr>' +
                    '<tr><td>3. N.B.S. System</td><td>' + tx("Core Formulation Architecture", "Sistem Formulasi Nutrisi Inti") + '</td><td>' + tx("ME calorie partitioning, Omega-6:3 balance, chelated minerals & vacuum infusion", "Partisi kalori ME, keseimbangan Omega-6:3, mineral khelat & vacuum coating") + '</td><td>' + tx("AAFCO / FEDIAF R&D Standard", "Standar R&D AAFCO / FEDIAF") + '</td></tr>' +
                    '<tr><td>4. Botanical Edition</td><td>' + tx("Phyto-Derma & Coat Care", "Perawatan Kulit & Bulu Fitoderma") + '</td><td>' + tx("Buffered to companion epidermal pH (~6.5–7.5) with bisabolol, rosemary & aloe", "Penyangga pH kulit hewan (~6.5–7.5) dengan chamomile, rosemary & lidah buaya") + '</td><td>' + tx("Retail & Professional Salon Supply", "Pasokan Ritel & Salon Profesional") + '</td></tr>' +
                    '<tr><td>5. Clinical Edition</td><td>' + tx("Veterinary Nutraceuticals", "Nutraseutikal Pendamping Klinis") + '</td><td>' + tx("Measured oral dosing across renal, hepatic, urinary & GI synbiotic recovery", "Dosis terukur pendukung fungsi ginjal, hati, saluran kemih & pemulihan usus") + '</td><td>' + tx("Vet Hospital & Vet Corner Exclusive", "Klinik Hewan & Vet Corner") + '</td></tr>' +
                    '<tr><td>6. Ayurvedic Therapy</td><td>' + tx("Holistic Herbal Spa Care", "Terapi Spa Herbal Holistik") + '</td><td>' + tx("Curcuminoids, neem limonoids & ashwagandha soothing humid-climate pruritus", "Kurkuminoid kunyit, neem & ashwagandha penenang kulit iklim tropis") + '</td><td>' + tx("Therapeutic Grooming & Spa Programs", "Program Spa & Grooming Terapeutik") + '</td></tr>' +
                    '<tr><td>7. IruKa is Back</td><td>' + tx("Clinic, Salon & EduSis Academy", "Klinik, Salon & Akademi EduSis") + '</td><td>' + tx("Certified derma-grooming training, low-stress handling & clinical nutrition retail", "Sertifikasi grooming dermatologis, penanganan minim stres & konseling nutrisi") + '</td><td>' + tx("Tri-Channel & Academy Collaboration", "Kolaborasi Tri-Channel & Akademi") + '</td></tr>' +
                    '<tr><td>8. DAZZLE</td><td>' + tx("Korean Dual-Texture Super-Premium", "Super-Premium Tekstur Ganda Korea") + '</td><td>' + tx("5mm micro dry & moist-tender soft kibble with lamb, Korean pear & synbiotics", "Kibble mikro 5mm & soft kibble lembut dengan domba, pir Korea & sinbiotik") + '</td><td>70g×150 · 1.2–1.5kg · 15kg (' + tx("B2B Wholesale", "Grosir B2B") + ')</td></tr>' +
                    '<tr><td>9. CA KOREA</td><td>' + tx("Multi-Format Korean Line (28 SKUs)", "Lini Multi-Format Korea (28 SKU)") + '</td><td>' + tx("Grain-free hydrolyzed kibble, oven-dried meat jerky treats & pro breeder formulas", "Kibble grain-free terhidrolisis, camilan jerky daging & formula breeder") + '</td><td>' + tx("Retail Zippers to 15–20kg Breeder & ODM", "Kemasan Ritel hingga Bulk Breeder & ODM") + '</td></tr>' +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      var printBtn = app.querySelector("#br9-print-trigger");
      if (printBtn) {
        printBtn.addEventListener("click", function () { window.print(); });
      }
    } finally {
      rendering = false;
    }
  }

  function initStep9Brochure() {
    setTimeout(renderCompendiumBrochure, 55);

    var app = document.getElementById("corp-app") || document.querySelector("main");
    if (app && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (!rendering && !app.querySelector("#compendium-lifestages")) {
          setTimeout(renderCompendiumBrochure, 35);
        }
      });
      obs.observe(app, { childList: true });
    }

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderCompendiumBrochure, 75);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep9Brochure);
  } else {
    initStep9Brochure();
  }
})();