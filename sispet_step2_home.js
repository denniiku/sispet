/* ==========================================================================
   sisPet Inc. — Step 2 Home Page Nutrient & Veterinary Science Upgrade
   - Non-destructively mounts 10 unique sisPet-stamped visuals on index.html
   - Delivers deep nutritional biochemistry, extrusion thermodynamics, cold-chain
     immunology, chelated trace-mineral science & Tri-Channel telemetry (EN / ID)
   - Synchronizes automatically on EN <-> ID toggle without deleting original copy
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "home") !== "home") return;

  var mounting = false;
  var IMG_BASE = "./storage/page_home/";
  var VER_TAG  = "?v=20261231_step2_home";

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) {
    return getLang() === "id" ? (id || en) : en;
  }

  function buildScienceHubHtml() {
    return (
      '<div class="corp-container">' +
        /* Header with generous editorial breathing room */
        '<div style="max-width:820px;margin-bottom:40px;">' +
          '<span class="ed-sci-kicker">' + tx('NUTRIENT &amp; VETERINARY SCIENCE ARCHITECTURE · SISLAB R&amp;D', 'ARSITEKTUR SAINS NUTRISI &amp; VETERINER · SISLAB R&amp;D') + '</span>' +
          '<h2 class="corp-sec-title">' +
            tx(
              "Evidence-Guided Companion Animal Nutrition &amp; <em>Clinical Bio-Engineering</em>",
              "Sains Nutrisi Hewan Kesayangan Berbasis Bukti &amp; <em>Rekayasa Biokimia Klinis</em>"
            ) +
          '</h2>' +
          '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
            tx(
              "Beyond commercial distribution, sisPet Inc. anchors every diet, supplement, biologic, and topical formula in measurable physiological mechanisms—aligning nutrient bioavailability, gut microbiome fermentation, gentle thermal extrusion, and cold-chain integrity with WSAVA, AAFCO, and FEDIAF reference frameworks.",
              "Lebih dari sekadar distribusi komersial, sisPet Inc. mendasarkan setiap pakan, suplemen, vaksin, dan formula topikal pada mekanisme fisiologis terukur—menyelaraskan bioavailabilitas nutrisi, fermentasi mikrobioma usus, ekstrusi termal lembut, dan rantai dingin dengan kerangka acuan WSAVA, AAFCO, serta FEDIAF."
            ) +
          '</p>' +
        '</div>' +

        /* Image 01: 21:9 Ultra-Wide R&D Headquarters */
        '<div class="h2-ultra-banner">' +
          '<img src="' + IMG_BASE + 'home-01-r-and-d-hq.jpg' + VER_TAG + '" alt="sisLab Companion Animal Nutritional R&D Center" loading="lazy">' +
          '<div class="h2-ultra-caption">' +
            '<div><strong>01 • SISLAB FORMULATION GOVERNANCE</strong><br><span>' +
              tx(
                "Calibrating Metabolizable Energy (ME, kcal/kg), amino-acid ratios, and batch NIR spectroscopy across feline &amp; canine life stages.",
                "Kalibrasi Energi Metabolis (ME, kcal/kg), rasio asam amino esensial, dan spektroskopi NIR per batch untuk setiap fase usia anjing &amp; kucing."
              ) +
            '</span></div>' +
            '<a class="h2-calm-link" style="color:#38BDF8;" href="./solutions.html">' + tx("Explore 9 Clinical &amp; Product Pillars →", "Jelajahi 9 Pilar Produk &amp; Klinis →") + '</a>' +
          '</div>' +
        '</div>' +

        /* Image 02: Protein Bioavailability & Ileal Digestibility */
        '<div class="h2-sci-row">' +
          '<div class="h2-sci-copy">' +
            '<span class="ed-sci-meta-tag">' + tx("BIOCHEMISTRY 01 • AMINO-ACID BIOAVAILABILITY", "BIOKIMIA 01 • BIOAVAILABILITAS ASAM AMINO") + '</span>' +
            '<h3>' +
              tx(
                "Apparent Ileal Digestibility vs. Crude Protein — Minimizing Colonic Nitrogen Putrefaction",
                "Daya Cerna Ileum vs. Protein Kasar — Meminimalkan Pembusukan Nitrogen di Kolon"
              ) +
            '</h3>' +
            '<p>' +
              tx(
                "A high crude protein percentage on a label means little if severe rendering heat cross-links lysine and sulfur amino acids via advanced Maillard reactions. When poorly cleaved protein escapes small-intestinal enzymatic digestion, colonic proteolytic bacteria ferment the residue into ammonia, indoles, skatoles, and branched-chain volatile compounds that irritate gut mucosa and intensify fecal odor.",
                "Angka persentase protein kasar yang tinggi kurang bermakna apabila pemanasan berulang mengikat lisin dan asam amino sulfur melalui reaksi Maillard berlebih. Protein yang gagal dipecah enzim usus halus akan difermentasi bakteri pembusuk di usus besar menjadi amonia, indol, dan skatol yang mengiritasi mukosa serta memicu bau kotoran menyengat."
              ) +
            '</p>' +
            '<ul class="h2-mech-list">' +
              '<li><strong>' + tx("Chilled Muscle &amp; Low-Molecular Peptides:", "Daging Segar Dingin &amp; Peptida Molekul Rendah:") + '</strong> ' +
                tx(
                  "Direct chilled deboned poultry, raw Atlantic salmon, pasture lamb, and enzymatically hydrolyzed peptides typically support high apparent digestibility while moderating dietary ash and excess phosphorus workload on aging kidneys.",
                  "Injeksi daging unggas segar tanpa tulang, salmon Atlantik, daging domba, dan peptida terhidrolisis umumnya mendukung daya serap asam amino tinggi sekaligus menjaga kadar abu dan beban fosfor tetap ramah bagi ginjal."
                ) +
              '</li>' +
              '<li><strong>' + tx("Obligate Feline &amp; Athletic Canine Amino Profiles:", "Profil Asam Amino Esensial Kucing &amp; Anjing:") + '</strong> ' +
                tx(
                  "Targeted fortification of sulfonic taurine (myocardial &amp; retinal integrity), L-carnitine (mitochondrial fatty-acid beta-oxidation), and leucine-rich BCAAs (skeletal muscle maintenance).",
                  "Pengayaan terukur taurin (integritas otot jantung &amp; retina kucing), L-karnitin (beta-oksidasi asam lemak mitokondria), serta BCAA kaya leusin (pemeliharaan otot rangka)."
                ) +
              '</li>' +
            '</ul>' +
          '</div>' +
          '<div class="h2-sci-media">' +
            '<img src="' + IMG_BASE + 'home-02-protein-bioavailability.jpg' + VER_TAG + '" alt="Fresh Raw Salmon Chicken Lamb and Porous Kibble on Marble Lab Counter" loading="lazy">' +
            '<div class="h2-sci-media-bar"><span>' + tx("Food-Grade Fresh Animal Inputs &amp; Porous Kibble Matrix", "Bahan Protein Hewani Segar &amp; Matriks Kibble Berpori") + '</span><code>0% MEAT-MEAL</code></div>' +
          '</div>' +
        '</div>' +

        /* Image 03: Diet-Gut Microbiota-Host Axis & SCFA */
        '<div class="h2-sci-row is-reverse">' +
          '<div class="h2-sci-copy">' +
            '<span class="ed-sci-meta-tag">' + tx("MICROBIOME 02 • SACCHAROLYTIC SCFA SYNTHESIS", "MIKROBIOMA 02 • SINTESIS SCFA SAKAROLITIK") + '</span>' +
            '<h3>' +
              tx(
                "The Diet–Microbiota–Host Axis: Butyrate Fueling &amp; Epithelial Tight-Junction Integrity",
                "Sumbu Nutrisi–Mikrobioma–Imunitas: Produksi Butirat &amp; Ketahanan Dinding Usus"
              ) +
            '</h3>' +
            '<p>' +
              tx(
                "Roughly 70% of companion-animal immune cells reside within gut-associated lymphoid tissue (GALT). By pairing fermentable prebiotic fibers—chicory root inulin, fructooligosaccharides (FOS), and yeast mannan-oligosaccharides (MOS)—with viable probiotic strains, our 3rd-generation synbiotic matrix shifts hindgut ecology from proteolytic putrefaction toward clean saccharolytic fermentation.",
                "Sekitar 70% sel imun hewan kesayangan berpusat di jaringan limfoid saluran cerna (GALT). Melalui kombinasi serat prebiotik terfermentasi—inulin akar chicory, FOS, dan MOS dinding sel ragi—bersama probiotik aktif, matriks sinbiotik generasi ke-3 kami mengarahkan ekologi usus menuju fermentasi sakarolitik yang sehat."
              ) +
            '</p>' +
            '<ul class="h2-mech-list">' +
              '<li><strong>' + tx("Short-Chain Fatty Acids (Acetate, Propionate, Butyrate):", "Asam Lemak Rantai Pendek (Asetat, Propionat, Butirat):") + '</strong> ' +
                tx(
                  "Microbial butyrate serves as the primary oxidative energy substrate for colonocytes, lowering luminal pH to discourage opportunistic pathogens while supporting firm Grade 2.0–2.5 stool quality.",
                  "Butirat hasil fermentasi bakteri baik menjadi sumber energi utama sel epitel kolon, menjaga pH lumen tetap seimbang guna menghambat patogen sekaligus membentuk feses padat ideal (Grade 2.0–2.5)."
                ) +
              '</li>' +
              '<li><strong>' + tx("Tight-Junction Mucosal Barrier (ZO-1 &amp; Occludin):", "ikatan Ketat Epitel Mukosa (ZO-1 &amp; Okludin):") + '</strong> ' +
                tx(
                  "Strengthened intercellular junctions help limit paracellular endotoxin translocation, calming downstream systemic and dermal inflammatory cascades.",
                  "Memperkuat sambungan antar-sel epitel usus untuk membatasi masuknya endotoksin pemicu alergi sistemik maupun peradangan kulit."
                ) +
              '</li>' +
            '</ul>' +
          '</div>' +
          '<div class="h2-sci-media">' +
            '<img src="' + IMG_BASE + 'home-03-gut-microbiome-scfa.jpg' + VER_TAG + '" alt="3D Intestinal Villi Probiotic Rods and Short Chain Fatty Acids" loading="lazy">' +
            '<div class="h2-sci-media-bar"><span>' + tx("Intestinal Villi Tight Junctions, Probiotics &amp; SCFA Metabolites", "Vili Usus, Ikatan Epitel, Probiotik &amp; Metabolit SCFA") + '</span><code>3RD-GEN SYNBIOTICS</code></div>' +
          '</div>' +
        '</div>' +

        /* Image 04: FMIS Extrusion & Vacuum Lipid Coating */
        '<div class="h2-sci-row">' +
          '<div class="h2-sci-copy">' +
            '<span class="ed-sci-meta-tag">' + tx("FOOD ENGINEERING 03 • THERMAL &amp; VACUUM KINETICS", "REKAYASA PANGAN 03 • EKSTRUSI &amp; PELAPISAN VAKUM") + '</span>' +
            '<h3>' +
              tx(
                "FMIS Twin-Screw Starch Gelatinization &amp; Negative-Pressure Vacuum Lipid Infusion",
                "Gelatinisasi Pati Twin-Screw FMIS &amp; Infiltrasi Lipid Vakum Suhu Rendah"
              ) +
            '</h3>' +
            '<p>' +
              tx(
                "Cats and dogs lack abundant salivary alpha-amylase, meaning dietary carbohydrates require precise hydrothermal starch gelatinization during extrusion to prevent osmotic diarrhea. Conversely, delicate polyunsaturated Omega-3 fatty acids (EPA/DHA), B-vitamins, and probiotics degrade rapidly if exposed to barrel cooking temperatures.",
                "Kucing dan anjing memiliki enzim alfa-amilase air liur yang sangat terbatas, sehingga karbohidrat memerlukan tingkat kematangan gelatinisasi pati yang presisi agar tidak memicu diare osmotik. Sebaliknya, asam lemak Omega-3 (EPA/DHA), vitamin B, dan probiotik mudah rusak bila terpapar suhu panas ekstruder."
              ) +
            '</p>' +
            '<ul class="h2-mech-list">' +
              '<li><strong>' + tx("Controlled Specific Mechanical Energy (SME):", "Kontrol Energi Mekanis Spesifik (SME):") + '</strong> ' +
                tx(
                  "Potable-water steam conditioning and Fresh Meat Injection create uniform internal micro-porosity tailored to jaw geometry (6.0mm Micro Bite to 13.0mm Anti-Gulp Large Bite).",
                  "Pengondisian uap air layak minum dan injeksi daging segar membentuk pori internal kibble yang seragam dari ukuran 6.0mm Micro Bite hingga 13.0mm Large Bite."
                ) +
              '</li>' +
              '<li><strong>' + tx("Post-Drying Vacuum Core Infusion &amp; Aw < 0.60:", "Peresapan Inti Vakum Pasca-Pengeringan &amp; Aw < 0.60:") + '</strong> ' +
                tx(
                  "After drying below target water activity (typically Aw < 0.60), pressure release inside our vacuum coater draws marine omega oils and natural tocopherols deep inside kibble capillaries—preventing greasy surface rancidity across humid tropical transit.",
                  "Setelah dikeringkan hingga aktivitas air aman (umumnya Aw < 0.60), tekanan vakum menarik minyak omega laut dan tokoferol alami meresap ke inti pori kibble—mencegah ketengikan lemak di iklim tropis."
                ) +
              '</li>' +
            '</ul>' +
          '</div>' +
          '<div class="h2-sci-media">' +
            '<img src="' + IMG_BASE + 'home-04-fmis-vacuum-extrusion.jpg' + VER_TAG + '" alt="Stainless Twin Screw Extruder Die and Vacuum Omega Oil Mist Coater" loading="lazy">' +
            '<div class="h2-sci-media-bar"><span>' + tx("Twin-Screw Die Expansion &amp; Vacuum Omega Mist Chamber", "Ekspansi Cetakan Twin-Screw &amp; Ruang Vakum Kabut Omega") + '</span><code>VACUUM CORE INFUSION</code></div>' +
          '</div>' +
        '</div>' +

        /* Images 05 & 06: 4:3 Dual Clinical Cold-Chain + Phytochemical/Chelated Science */
        '<div class="h2-dual-43-grid">' +
          '<article class="h2-dual-card">' +
            '<img src="' + IMG_BASE + 'home-05-vaccine-coldchain-poc.jpg' + VER_TAG + '" alt="Chilled Veterinary Vaccine Vials and Point of Care Diagnostic Cassettes" loading="lazy">' +
            '<div class="h2-dual-body">' +
              '<span class="ed-sci-meta-tag">' + tx("CLINICAL 04 • IMMUNOLOGY &amp; POC DIAGNOSTICS", "KLINIS 04 • IMUNOLOGI &amp; DIAGNOSTIK POC") + '</span>' +
              '<h3>' + tx("2°C–8°C Vaccine Antigen Stability &amp; Lateral-Flow Biomarker Triage", "Stabilitas Antigen Vaksin 2°C–8°C &amp; Deteksi Biomarker Cepat") + '</h3>' +
              '<p>' +
                tx(
                  "Viral capsid proteins and vaccine adjuvants lose immunogenic potency if exposed to thermal excursions or freeze-thaw crystal shear. Our veterinary biologics corridor maintains monitored 2°C–8°C cold-chain custody alongside lateral-flow and immunoassay diagnostic kits engineered for rapid clinic-side pathogen and organ-function screening.",
                  "Protein antigen vaksin dapat kehilangan potensi imunogenik jika terpapar lonjakan suhu maupun pembekuan. Jalur distribusi biologis kami menjaga rantai dingin terpantau 2°C–8°C berdampingan dengan kit diagnostik imunokromatografi cepat untuk deteksi dini patogen dan fungsi organ di meja klinik."
                ) +
              '</p>' +
            '</div>' +
          '</article>' +

          '<article class="h2-dual-card">' +
            '<img src="' + IMG_BASE + 'home-06-phytochemical-chelated.jpg' + VER_TAG + '" alt="Botanical Extracts Turmeric Sea Buckthorn and Chelated Trace Minerals" loading="lazy">' +
            '<div class="h2-dual-body">' +
              '<span class="ed-sci-meta-tag">' + tx("MICRONUTRIENTS 05 • CHELATES &amp; DERMA PHYTO-SCIENCE", "MIKRONUTRIEN 05 • MINERAL KHELAT &amp; FITOKIMIA KULIT") + '</span>' +
              '<h3>' + tx("Organic Chelated Trace Minerals &amp; Species-pH Derma Phytochemicals", "Mineral Khelat Organik &amp; Fitokimia Pelindung Kulit Sesuai pH") + '</h3>' +
              '<p>' +
                tx(
                  "Inorganic mineral sulfates often compete for intestinal transporters and bind to dietary phytates. Amino-acid chelated Zinc, Copper, Manganese, and Selenium improve mucosal uptake for keratin synthesis and antioxidant metalloenzymes (SOD, GPx)—complemented externally by Botanical &amp; Ayurvedic grooming actives buffered to canine/feline epidermal pH (~6.5–7.5).",
                  "Mineral anorganik biasa sering terhambat oleh fitat di saluran cerna. Mineral khelat organik (Zn, Cu, Mn, Se) meningkatkan penyerapan mukosa untuk pembentukan keratin bulu dan enzim antioksidan—selaras dengan perawatan luar Botanical &amp; Ayurvedic yang disesuaikan dengan pH alami kulit hewan (~6.5–7.5)."
                ) +
              '</p>' +
            '</div>' +
          '</article>' +
        '</div>' +

        /* Quantitative Scientific Parameter Matrix */
        '<div class="h2-matrix-wrap">' +
          '<div class="h2-matrix-head">' +
            '<h3>' + tx("sisPet Nutritional Bio-Engineering &amp; Clinical Quality Reference Matrix", "Matriks Referensi Rekayasa Biokimia Nutrisi &amp; Standar Mutu Klinis sisPet") + '</h3>' +
            '<p>' + tx("Representative design parameters across our Korean cleanroom pet food, supplement, derma, and veterinary healthcare lines (specific registered values vary by SKU, species life stage, and destination market regulations).", "Parameter desain representatif lintas lini pakan ruang bersih Korea, suplemen, perawatan kulit, dan kesehatan veteriner kami (nilai registrasi spesifik menyesuaikan tiap SKU, fase usia, dan regulasi negara tujuan).") + '</p>' +
          '</div>' +
          '<div class="h2-table-scroll">' +
            '<table class="h2-sci-table">' +
              '<thead><tr>' +
                '<th>' + tx("Scientific Domain", "Domain Ilmiah") + '</th>' +
                '<th>' + tx("Target Physiological Parameter", "Parameter Fisiologis &amp; Teknis") + '</th>' +
                '<th>' + tx("sisPet Formulation / Process Standard", "Standar Formulasi &amp; Proses sisPet") + '</th>' +
                '<th>' + tx("Clinical &amp; Partner Outcome", "Manfaat Kesehatan &amp; Nilai Mitra") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr>' +
                  '<td>' + tx("1. Protein &amp; Amino Kinetics", "1. Kinetika Protein &amp; Asam Amino") + '</td>' +
                  '<td>' + tx("Small-intestinal peptide cleavage; Feline Taurine 0.24%–0.28% min", "Pemecahan peptida usus halus; Taurin Kucing min. 0.24%–0.28%") + '</td>' +
                  '<td>' + tx("FMIS chilled fresh muscle meat + enzymatically hydrolyzed peptides (0% rendered meat-meal)", "Injeksi daging segar dingin FMIS + peptida terhidrolisis enzimatis (0% meat-meal)") + '</td>' +
                  '<td>' + tx("Lean muscle maintenance, lower colonic ammonia &amp; compact low-odor indoor stools", "Menjaga massa otot padat, menekan amonia kolon &amp; kotoran minim bau") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td>' + tx("2. Lipid &amp; EPA/DHA Stability", "2. Stabilitas Lipid &amp; EPA/DHA") + '</td>' +
                  '<td>' + tx("Calibrated Omega-6 : Omega-3 (~3:1 to 5:1); inbound AV/POV screening", "Rasio Omega-6 : Omega-3 terukur (~3:1 hingga 5:1); uji kesegaran AV/POV") + '</td>' +
                  '<td>' + tx("Post-drying vacuum core infusion + natural mixed tocopherols &amp; rosemary (0% BHA/BHT/Ethoxyquin)", "Infiltrasi vakum pasca-pengeringan + tokoferol Vitamin E alami (0% BHA/BHT)") + '</td>' +
                  '<td>' + tx("Epidermal ceramide barrier support, visible coat gloss &amp; 18-mo tropical oxidation guard", " Memperkuat pelindung kulit, kilau bulu nyata &amp; stabilitas simpan tropis ~18 bulan") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td>' + tx("3. Renal &amp; Urinary Minerals", "3. Mineral Ginjal &amp; Saluran Kemih") + '</td>' +
                  '<td>' + tx("Feline urinary pH ~6.2–6.5; Senior Phosphorus ~0.65% target; Controlled Mg", "pH urin kucing ~6.2–6.5; Fosfor Senior ~0.65%; kontrol Magnesium") + '</td>' +
                  '<td>' + tx("Balanced Ca:P ratios (typically 1.1:1 to 1.3:1) + organic chelated Zn, Cu, Mn, Se", "Rasio Ca:P presisi (~1.1:1 hingga 1.3:1) + mineral khelat organik Zn, Cu, Mn, Se") + '</td>' +
                  '<td>' + tx("Daily lower-urinary comfort in indoor cats and moderated renal workload in 7+ seniors", "Kenyamanan saluran kemih harian kucing indoor &amp; meringankan beban ginjal senior 7+") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td>' + tx("4. Microbiome &amp; Stool Rubric", "4. Mikrobioma &amp; Skor Feses") + '</td>' +
                  '<td>' + tx("Colonic SCFA (butyrate) production; Clinical Fecal Score Grade 2.0–2.5", "Produksi SCFA (butirat) kolon; Skor Feses Klinis Grade 2.0–2.5") + '</td>' +
                  '<td>' + tx("3rd-Gen Synbiotics (Probiotics + FOS/MOS + Chicory Inulin) + Yucca &amp; dual cellulose/psyllium fibers", "Sinbiotik Gen-3 (Probiotik + FOS/MOS + Inulin Chicory) + serat ganda selulosa/psyllium") + '</td>' +
                  '<td>' + tx("Smooth 7-day diet transitions, natural hairball transit &amp; high pet-parent repeat loyalty", "Transisi pakan 7 hari yang mulus, kelancaran hairball &amp; tingkat repeat-order tinggi") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td>' + tx("5. Cleanroom &amp; Cold-Chain QA", "5. Ruang Bersih &amp; Rantai Dingin") + '</td>' +
                  '<td>' + tx("Dry kibble Aw < 0.60; Biologics 2°C–8°C; 3-Panel Mycotoxin &amp; Salmonella test", "Kibble kering Aw < 0.60; Vaksin 2°C–8°C; uji 3-Panel Mikotoksin &amp; Salmonella") + '</td>' +
                  '<td>' + tx("HACCP &amp; ISO 9001 3-Zone positive-pressure HVAC, enclosed Chain-Vey, Test-and-Hold COA release", "Ruang bersih HVAC 3-Zona HACCP &amp; ISO 9001, pipa Chain-Vey, rilis COA Test-and-Hold") + '</td>' +
                  '<td>' + tx("24-month lot retention traceability and MAFRA / Team RA export-import compliance", "Ketertelusuran arsip sampel 24 bulan serta kepatuhan dokumen MAFRA &amp; Team RA") + '</td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function buildChannelScienceHtml() {
    var cards = [
      {
        img: "home-07-vet-clinical-channel.jpg",
        tagEn: "07 • VETERINARY CLINICAL CHANNEL",
        tagId: "07 • KANAL KLINIS DOKTER HEWAN",
        titleEn: "Preventive Clinical Triage &amp; Prescription-Adjunct Nutrition",
        titleId: "Triase Klinis Preventif &amp; Nutrisi Pendamping Medis",
        descEn: "Equips veterinary hospitals and Vet Corners across Indonesia and ASEAN with cold-chain biologics, rapid POC diagnostics, Clinical Edition supplements, and condition-coded N.B.S. diets backed by VadeMecum counseling sheets.",
        descId: "Mendukung rumah sakit hewan dan Vet Corner dengan vaksin rantai dingin, diagnostik cepat POC, suplemen Clinical Edition, serta nutrisi fungsional N.B.S. lengkap lembar konseling VadeMecum.",
        href: "./solutions.html",
        linkEn: "Clinical &amp; Diagnostic Solutions →",
        linkId: "Solusi Klinis &amp; Diagnostik →"
      },
      {
        img: "home-08-derma-grooming-spa.jpg",
        tagEn: "08 • EPIDERMAL &amp; GROOMING SPA SCIENCE",
        tagId: "08 • SAINS DERMA &amp; SPA GROOMING",
        titleEn: "Inside-Out Skin Barrier Care: Omega Lipids + pH-Buffered Botanicals",
        titleId: "Perawatan Kulit Luar-Dalam: Lipid Omega + Botani Sesuai pH",
        descEn: "Pairs internal marine EPA/DHA, biotin, and chelated zinc diets with sulfate-gentle Botanical &amp; Ayurvedic spa therapies—protecting delicate stratum corneum lipids in professional grooming salons.",
        descId: "Memadukan nutrisi internal EPA/DHA laut, biotin, dan zinc khelat dengan terapi mandi Botanical &amp; Ayurvedic lembut untuk melindungi lapisan lipid kulit di salon grooming profesional.",
        href: "./brands.html",
        linkEn: "Explore 9 Brand Formulations →",
        linkId: "Lihat 9 Formulasi Brand →"
      },
      {
        img: "home-09-ai-pettech-telemetry.jpg",
        tagEn: "09 • AI TELEMETRY &amp; DEMAND INTELLIGENCE",
        tagId: "09 • TELEMETRI AI &amp; INTELIJEN PERMINTAAN",
        titleEn: "Precision Portion Telemetry &amp; Rolling Forecast (RPF) Analytics",
        titleId: "Telemetri Porsi Presisi &amp; Analitik Rantai Pasok (RPF)",
        descEn: "Connects smart biometric pet-care hardware and AI symptom/nutrition guidance with sisMarket.id &amp; sisCart B2B replenishment data—helping distributors balance shelf inventory and avoid costly stockouts.",
        descId: "Menghubungkan perangkat pintar pemantau kesehatan hewan dan panduan AI dengan data pemesanan B2B sisMarket.id &amp; sisCart guna mencegah kekosongan stok di rak mitra.",
        href: "./partnership.html",
        linkEn: "Tri-Channel &amp; RPF Architecture →",
        linkId: "Arsitektur Tri-Channel &amp; RPF →"
      },
      {
        img: "home-10-b2b-tri-channel-hub.jpg",
        tagEn: "10 • MARGIN-PROTECTED B2B &amp; TURNKEY ODM",
        tagId: "10 • GROSIR B2B TERPROTEKSI &amp; TURNKEY ODM",
        titleEn: "Zero Public Price Dumping, 50g Trial Funnels &amp; Korean Private Label",
        titleId: "Proteksi Margin Tanpa Perang Harga, Sampel 50g &amp; ODM Korea",
        descEn: "Combines disciplined wholesale pricing, 50g/70g palatability trial conversion kits, and 6-month slow-stock exchange support with turnkey Korean cleanroom ODM manufacturing under your own brand.",
        descId: "Menggabungkan disiplin harga grosir B2B, konversi sachet uji rasa 50g/70g, program tukar stok 6 bulan, serta manufaktur merek eksklusif (ODM) di pabrik ruang bersih Korea.",
        href: "./proposals.html",
        linkEn: "Review SISTAR Fair 3-Card Terms →",
        linkId: "Tinjau Program SISTAR Fair 3-Card →"
      }
    ];

    var gridHtml = cards.map(function (c) {
      return (
        '<article class="h2-ch-card">' +
          '<div class="h2-ch-img"><img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn.replace(/&amp;/g, "&") + '" loading="lazy"></div>' +
          '<div class="h2-ch-body">' +
            '<div>' +
              '<span class="ed-sci-meta-tag">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
            '<div><a class="h2-calm-link" href="' + c.href + '">' + tx(c.linkEn, c.linkId) + '</a></div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    return (
      '<div class="corp-container">' +
        '<div style="max-width:800px;">' +
          '<span class="ed-sci-kicker">' + tx('APPLIED HEALTHCARE ECOSYSTEM · FROM LAB BENCH TO PARTNER SHELF', 'EKOSISTEM KESEHATAN TERAPAN · DARI LABORATORIUM KE RAK MITRA') + '</span>' +
          '<h2 class="corp-sec-title">' +
            tx(
              "Where Nutritional Science Meets <em>Clinical Practice, Derma Care &amp; B2B Commerce</em>",
              "Titik Temu Sains Nutrisi dengan <em>Praktik Klinis, Spa Derma &amp; Niaga B2B</em>"
            ) +
          '</h2>' +
          '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
            tx(
              "Each scientific formulation pillar translates directly into repeatable clinical outcomes and protected commercial velocity across our four core partner environments.",
              "Setiap pilar formulasi ilmiah diterjemahkan langsung menjadi hasil kesehatan yang konsisten serta perputaran bisnis yang terlindungi di empat lingkungan utama mitra kami."
            ) +
          '</p>' +
        '</div>' +
        '<div class="h2-channel-grid">' + gridHtml + '</div>' +
      '</div>'
    );
  }

  function mountHomeScienceSections() {
    if (mounting) return;
    var app = document.getElementById("corp-app");
    if (!app || app.children.length === 0) return;

    mounting = true;
    try {
      /* Remove stale instances on language toggle re-render */
      var old1 = document.getElementById("ed-home-science-hub");
      var old2 = document.getElementById("ed-home-channel-science");
      if (old1) old1.remove();
      if (old2) old2.remove();

      var sec1 = document.createElement("section");
      sec1.id = "ed-home-science-hub";
      sec1.className = "ed-sci-section";
      sec1.innerHTML = buildScienceHubHtml();

      var sec2 = document.createElement("section");
      sec2.id = "ed-home-channel-science";
      sec2.className = "ed-sci-section is-mist";
      sec2.innerHTML = buildChannelScienceHtml();

      /* Place Science Hub cleanly right after the 18-SKU package showcase (or after 2nd section),
         and Channel Science right before the bottom CTA section */
      var pkgAnchor = document.getElementById("corp-18sku-showcase") || document.getElementById("live-korean-portals");
      if (pkgAnchor) {
        pkgAnchor.insertAdjacentElement("afterend", sec1);
      } else if (app.children.length >= 2) {
        app.children[1].insertAdjacentElement("afterend", sec1);
      } else {
        app.appendChild(sec1);
      }

      if (app.lastElementChild && app.lastElementChild !== sec1) {
        app.insertBefore(sec2, app.lastElementChild);
      } else {
        app.appendChild(sec2);
      }

      /* Add a quiet, single anchor jump button inside Hero button row if not already present */
      var hero = app.querySelector(".corp-hero");
      if (hero && !hero.querySelector("[data-h2-sci-jump]")) {
        var firstBtn = hero.querySelector("a.corp-btn");
        if (firstBtn && firstBtn.parentElement) {
          var jump = document.createElement("a");
          jump.setAttribute("href", "#ed-home-science-hub");
          jump.setAttribute("data-h2-sci-jump", "1");
          jump.className = "corp-btn corp-btn-outline";
          jump.style.cssText = "background:rgba(255,255,255,0.08);color:#F8FAFC;border-color:rgba(255,255,255,0.28);";
          jump.innerHTML = "🔬 " + tx("Nutrient Science ↓", "Sains Nutrisi ↓");
          firstBtn.parentElement.appendChild(jump);
        }
      }
    } finally {
      mounting = false;
    }
  }

  function initStep2() {
    setTimeout(mountHomeScienceSections, 55);

    var app = document.getElementById("corp-app");
    if (app && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (!mounting && !document.getElementById("ed-home-science-hub")) {
          setTimeout(mountHomeScienceSections, 45);
        }
      });
      obs.observe(app, { childList: true });
    }

    /* Listen for EN / ID clicks in header */
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) {
        setTimeout(mountHomeScienceSections, 75);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep2);
  } else {
    initStep2();
  }
})();