/* ==========================================================================
   sisPet Inc. — Step 7 Minimalist About, 20-Yr Milestone & sisLab Governance
   - Preserves original milestone copy from window.SISPET_CORP_DATA where present
   - Pure unobstructed images (10 dedicated sisPet-stamped visuals, zero overlays)
   - Adds WSAVA-aligned sisLab Nutritional Governance, NIR/Mycotoxin/AV-POV QA,
     24-Month Retention Traceability & sistar-medix One-Health Translational
     Synergy in English (EN) & Bahasa Indonesia (ID)
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "about") return;

  var IMG_BASE = "./storage/page_about/";
  var VER_TAG  = "?v=20261231_step7_about";
  var rendering = false;

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) { return getLang() === "id" ? (id || en) : en; }

  function pickText(val) {
    if (!val) return "";
    if (typeof val === "string") return val;
    var l = getLang();
    return val[l] || val.en || "";
  }

  function getOriginalMilestones() {
    var D = window.SISPET_CORP_DATA;
    if (!D) return [];
    var pools = [D.milestones, D.history, D.timeline];
    for (var i = 0; i < pools.length; i++) {
      if (Array.isArray(pools[i]) && pools[i].length >= 2) return pools[i];
    }
    if (D.about && Array.isArray(D.about.milestones)) return D.about.milestones;
    return [];
  }

  var MILESTONES_3 = [
    {
      stepEn: "ERA 01 · 20+ YEARS IN COMPANION ANIMAL HEALTHCARE",
      stepId: "ERA 01 · 20+ TAHUN DEDIKASI KESEHATAN HEWAN KESAYANGAN",
      fallbackTitleEn: "Two Decades of Veterinary Distribution, ODM Manufacturing & Channel Trust",
      fallbackTitleId: "Dua Dekade Distribusi Veteriner, Manufaktur ODM & Kepercayaan Kanal",
      fallbackDescEn: "Over twenty years dedicated to companion animal healthcare—building nationwide veterinary clinic, pet shop, and grooming salon distribution networks alongside Korean ODM manufacturing and online commerce capabilities.",
      fallbackDescId: "Lebih dari dua dekade berdedikasi pada kesehatan hewan kesayangan—membangun jaringan distribusi klinik dokter hewan, pet shop, dan salon grooming berskala luas bersama kapabilitas manufaktur ODM Korea serta niaga daring.",
      img: "about-02-milestone-20yr.jpg",
      sciEn: "Longitudinal field feedback across thousands of clinical, salon, and household feeding cases shaped our practical formulation priorities: small-intestinal digestibility, indoor stool odor control, humid-climate skin barrier resilience, and urinary mineral balance.",
      sciId: "Pengalaman lapangan jangka panjang di ribuan kasus klinik, salon, dan rumah tangga membentuk prioritas formulasi kami: daya cerna usus halus, pengendalian bau feses indoor, ketahanan kulit di iklim lembap, serta keseimbangan mineral kemih."
    },
    {
      stepEn: "ERA 02 · 3 YEARS AGO — DEDICATED IT ENGINEERING ENTITY",
      stepId: "ERA 02 · 3 TAHUN LALU — ENTITAS REKAYASA IT & PLATFORM DIGITAL",
      fallbackTitleEn: "Dedicated Software & Data Infrastructure for B2B Supply and O2O Care",
      fallbackTitleId: "Infrastruktur Perangkat Lunak Khusus untuk Rantai Pasok B2B & Ekosistem O2O",
      fallbackDescEn: "Established dedicated IT company capabilities three years ago to engineer structured B2B trading, Rolling Purchasing Forecast (RPF) replenishment workflows, and connected O2O pet-care platforms across sisMarket.id, sisCart, and sisPet.id.",
      fallbackDescId: "Mendirikan entitas teknologi informasi khusus tiga tahun lalu untuk membangun perdagangan B2B terstruktur, alur pemesanan Rolling Purchasing Forecast (RPF), serta ekosistem O2O terpadu lintas sisMarket.id, sisCart, dan sisPet.id.",
      img: "about-03-milestone-3yr-it.jpg",
      sciEn: "Replacing ad-hoc wholesale ordering with demand-forecasting software aligns Korean extrusion batch schedules directly with regional consumption rates—helping partners deliver fresher lipid and synbiotic lots with minimal warehouse aging.",
      sciId: "Menggantikan pemesanan konvensional dengan perangkat lunak peramalan permintaan menyelaraskan jadwal ekstrusi pabrik Korea langsung dengan laju konsumsi wilayah—membantu mitra menyediakan stok segar dengan waktu simpan gudang yang ringkas."
    },
    {
      stepEn: "ERA 03 · 2 YEARS AGO — AI PET-TECH, MANUFACTURING & SISLAB R&D CENTER",
      stepId: "ERA 03 · 2 TAHUN LALU — PUSAT R&D SISLAB, MANUFAKTUR & AI PET-TECH",
      fallbackTitleEn: "Full-Scale Nutritional Bio-Engineering, AI Pet-Tech & PT. SISTAR Indonesia Expansion",
      fallbackTitleId: "Ekspansi Penuh Rekayasa Nutrisi sisLab, AI Pet-Tech & PT. SISTAR Indonesia",
      fallbackDescEn: "Launched full-scale AI Pet-Tech hardware/software engineering, Korean cleanroom formulation manufacturing, and R&D Center operations two years ago—anchored regionally by PT. SISTAR Indonesia and medical synergy across sistar-medix.sistarcompany.com.",
      fallbackDescId: "Meluncurkan operasional penuh rekayasa AI Pet-Tech, manufaktur formulasi ruang bersih Korea, dan Pusat R&D sisLab dua tahun lalu—diperkuat oleh ekspansi PT. SISTAR Indonesia serta sinergi medis bersama sistar-medix.sistarcompany.com.",
      img: "about-04-milestone-2yr-rnd.jpg",
      sciEn: "Unites veterinarian and PhD animal-nutritionist formulation governance (AAFCO & FEDIAF aligned) with benchtop NIR spectroscopy, gram-accurate smart feeding telemetry, and cross-border Team RA regulatory compliance.",
      sciId: "Menyatukan tata kelola formulasi dokter hewan dan doktor nutrisi hewan (selaras AAFCO & FEDIAF) dengan spektroskopi NIR, telemetri porsi pintar presisi gram, serta kepatuhan regulasi lintas negara Team RA."
    }
  ];

  function renderCleanAboutPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app");
    if (!app) return;

    rendering = true;
    try {
      var origMs = getOriginalMilestones();
      var eraHtml = "";

      for (var i = 0; i < MILESTONES_3.length; i++) {
        var m = MILESTONES_3[i];
        var orig = origMs[i] || null;
        var title = (orig && (pickText(orig.title) || pickText(orig.name) || pickText(orig.period))) || tx(m.fallbackTitleEn, m.fallbackTitleId);
        var desc  = (orig && (pickText(orig.desc) || pickText(orig.summary) || pickText(orig.copy))) || tx(m.fallbackDescEn, m.fallbackDescId);

        eraHtml +=
          '<article class="ab7-era-row" id="milestone-' + (i + 1) + '">' +
            '<div class="ab7-era-photo">' +
              '<img src="' + IMG_BASE + m.img + VER_TAG + '" alt="' + title.replace(/"/g, "") + '" loading="' + (i === 0 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="ab7-era-body">' +
              '<span class="ab7-era-step">' + tx(m.stepEn, m.stepId) + '</span>' +
              '<h2>' + title + '</h2>' +
              '<p class="ab7-era-desc">' + desc + '</p>' +
              '<div class="ab7-sci-note"><p>' + tx(m.sciEn, m.sciId) + '</p></div>' +
            '</div>' +
          '</article>';
      }

      var labCards = [
        {
          img: "about-05-sislab-mycotoxin-nir.jpg",
          tagEn: "GOVERNANCE 01 · SPECTROSCOPY & TOXIN GATE",
          tagId: "TATA KELOLA 01 · SPEKTROSKOPI & SKRINING TOKSIN",
          titleEn: "Inbound NIR Nutrient Calibration & 3-Panel Mycotoxin Screening",
          titleId: "Kalibrasi Nutrisi NIR & Skrining 3-Panel Mikotoksin",
          descEn: "Following WSAVA-aligned supplier qualification principles, raw ingredients are evaluated beyond paper certificates. Each inbound grain, legume, and fresh-meat lot undergoes Near-Infrared (NIR) proximate scanning alongside rapid screening for aflatoxins, ochratoxin A, and fusarium trichothecenes prior to storage release.",
          descId: "Mengikuti prinsip kualifikasi bahan baku selaras WSAVA, setiap lot bahan dievaluasi melampaui dokumen semata—melewati pemindaian nutrisi Near-Infrared (NIR) serta skrining cepat aflatoksin, okratoksin A, dan mikotoksin fusarium sebelum diterima."
        },
        {
          img: "about-06-sislab-amino-lipid.jpg",
          tagEn: "GOVERNANCE 02 · BIOAVAILABILITY & LIPID KINETICS",
          tagId: "TATA KELOLA 02 · BIOAVAILABILITAS & OKSIDASI LIPID",
          titleEn: "Digestible Amino-Acid Modeling & AV / POV Lipid Freshness Control",
          titleId: "Pemodelan Asam Amino Tercerna & Kontrol Kesegaran Lemak AV / POV",
          descEn: "sisLab formulates around bioavailable essential amino acids (feline taurine, reactive lysine, methionine, L-carnitine) and Metabolizable Energy (ME) density rather than crude protein minimums alone—while monitoring Acid Value (AV) and Peroxide Value (POV) on marine EPA/DHA oils stabilized with natural mixed tocopherols.",
          descId: "sisLab memformulasikan pakan berdasarkan ketersediaan hayati asam amino esensial (taurin, lisin reaktif, metionin, L-karnitin) dan kepadatan Energi Metabolis (ME)—sembari memantau Nilai Asam (AV) serta Nilai Peroksida (POV) pada minyak EPA/DHA laut."
        },
        {
          img: "about-07-sislab-24mo-retention.jpg",
          tagEn: "GOVERNANCE 03 · 24-MONTH LOT TRACEABILITY",
          tagId: "TATA KELOLA 03 · KETERTELUSURAN ARSIP 24 BULAN",
          titleEn: "Climate-Controlled 24-Month Retention Library & Positive Release",
          titleId: "Perpustakaan Arsip Sampel 24 Bulan & Pelepasan Batch COA",
          descEn: "Finished batches remain under Test-and-Hold warehouse status until water activity (typically Aw < 0.60), pathogen absence, and X-ray logs pass QA sign-off. Sealed reference pouches from every production lot are archived for 24 months under monitored temperature and humidity for full backward-and-forward traceability.",
          descId: "Produk jadi tetap berada dalam karantina Test-and-Hold hingga aktivitas air (umumnya Aw < 0.60), uji mikrobiologi, dan X-ray disetujui QA. Sampel referensi tiap lot disimpan selama 24 bulan di ruang berpendingin terpantau demi ketertelusuran penuh."
        }
      ].map(function (c) {
        return (
          '<article class="ab7-lab-card">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="ab7-lab-body">' +
              '<span class="ab7-era-step">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      app.innerHTML =
        /* 1. Bright Sky-Blue Hero + Pure Unobstructed 21:9 R&D Atrium Panorama (Image 01) */
        '<section class="ab7-hero">' +
          '<div class="corp-container">' +
            '<div class="ab7-hero-head">' +
              '<div>' +
                '<span class="ab7-eyebrow">' + tx("ABOUT SISPET INC. · *SC- SISTAR COMPANY & PT. SISTAR INDONESIA", "TENTANG SISPET INC. · *SC- SISTAR COMPANY & PT. SISTAR INDONESIA") + '</span>' +
                '<h1>' + tx("Twenty Years of Companion Healthcare, Evolved into Nutritional & AI Science.", "Dua Dekade Kesehatan Hewan, Berevolusi Menjadi Sains Nutrisi & AI.") + '</h1>' +
                '<p>' +
                  tx(
                    "Built on two decades of pet healthcare distribution and Korean ODM manufacturing, sisPet Inc. unites veterinary formulation governance (sisLab), translational medical discipline (sistar-medix), and cross-border execution via PT. SISTAR Indonesia.",
                    "Dibangun di atas dua dekade distribusi kesehatan hewan dan manufaktur ODM Korea, sisPet Inc. menyatukan tata kelola formulasi veteriner (sisLab), disiplin medis translasional (sistar-medix), serta eksekusi lintas negara melalui PT. SISTAR Indonesia."
                  ) +
                '</p>' +
              '</div>' +
              '<div>' +
                '<a class="corp-btn corp-btn-primary" href="./contact.html">' + tx("Connect with Corporate Desk →", "Hubungi Meja Korporat →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="ab7-panorama">' +
              '<img src="' + IMG_BASE + 'about-01-campus-hero.jpg' + VER_TAG + '" alt="sisPet Veterinary Nutrition R&D and Corporate Headquarters Atrium">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. Three Milestone Eras: 20+ Yrs -> 3 Yrs Ago IT -> 2 Yrs Ago AI & R&D (Pure Photos 02 ~ 04) */
        '<section class="ab7-milestone-sec" id="milestones">' +
          '<div class="corp-container">' +
            '<span class="ab7-eyebrow">' + tx("20-YEAR GROWTH TRAJECTORY", "JEJAK PERTUMBUHAN 20 TAHUN") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("From Distribution Foundation to Integrated R&D and AI Pet-Tech", "Dari Fondasi Distribusi Menuju Pusat R&D Terpadu dan AI Pet-Tech") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Each milestone expanded our ability to control formulation quality upstream while simplifying commercial supply downstream for B2B partners.",
                "Setiap tonggak sejarah memperluas kendali mutu formulasi kami di hulu sekaligus menyederhanakan kepastian rantai pasok B2B di hilir bagi para mitra."
              ) +
            '</p>' +
            '<div class="ab7-era-stack">' + eraHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 3. sisLab Veterinary Nutritional Governance & Analytical QA (Pure Photos 05 ~ 07) */
        '<section class="ab7-lab-sec" id="sislab-governance">' +
          '<div class="corp-container">' +
            '<span class="ab7-eyebrow">' + tx("SISLAB NUTRITIONAL & QUALITY GOVERNANCE", "TATA KELOLA NUTRISI & MUTU LABORATORIUM SISLAB") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Science-Led Formulation & Analytical Verification Standards", "Standar Formulasi Berbasis Sains & Verifikasi Analitik") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Guided by veterinarian and PhD animal-nutritionist oversight, sisLab evaluates raw-material purity, amino-acid bioavailability, and shelf-life stability across every production run.",
                "Dipandu oleh kolaborasi dokter hewan dan doktor nutrisi hewan, sisLab mengevaluasi kemurnian bahan baku, bioavailabilitas asam amino, serta stabilitas masa simpan di setiap siklus produksi."
              ) +
            '</p>' +
            '<div class="ab7-lab-grid">' + labCards + '</div>' +
          '</div>' +
        '</section>' +

        /* 4. Translational Medical Synergy & Cross-Border Ecosystem (Pure Photos 08 ~ 10) */
        '<section class="ab7-eco-sec" id="corporate-ecosystem">' +
          '<div class="corp-container">' +
            '<span class="ab7-eyebrow">' + tx("ONE-HEALTH TRANSLATIONAL & CORPORATE ECOSYSTEM", "EKOSISTEM KORPORAT & SINERGI MEDIS ONE-HEALTH") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Medical-Grade Discipline Connected Across Korea and Indonesia", "Disiplin Berstandar Medis yang Terhubung Lintas Korea dan Indonesia") +
            '</h2>' +
            '<div class="ab7-eco-duo">' +
              '<article class="ab7-eco-card">' +
                '<div class="ab7-eco-photo">' +
                  '<img src="' + IMG_BASE + 'about-08-sistar-medix-synergy.jpg' + VER_TAG + '" alt="sistar-medix Translational Medical and Diagnostic Research Lab" loading="lazy">' +
                '</div>' +
                '<div class="ab7-eco-body">' +
                  '<div>' +
                    '<span class="ab7-era-step">' + tx("TRANSLATIONAL MEDICAL SYNERGY", "SINERGI MEDIS TRANSLASIONAL") + '</span>' +
                    '<h3>sistar-medix.sistarcompany.com</h3>' +
                    '<p>' +
                      tx(
                        "Transfers human medical and diagnostic quality frameworks into companion-animal healthcare—informing monoclonal lateral-flow POC diagnostic sensitivity, monitored 2°C–8°C vaccine cold-chain custody, measured clinical nutraceutical dosing, and pH-buffered epidermal barrier care.",
                        "Mentransfer kerangka mutu diagnostik dan kesehatan medis ke dalam layanan hewan kesayangan—mendukung akurasi kit diagnostik cepat POC, disiplin rantai dingin vaksin 2°C–8°C, takaran terukur suplemen klinis, serta perawatan pelindung epidermis sesuai pH."
                      ) +
                    '</p>' +
                  '</div>' +
                  '<a class="ab7-single-link" href="https://sistar-medix.sistarcompany.com" target="_blank" rel="noopener">' + tx("Visit sistar-medix Portal ↗", "Kunjungi Portal sistar-medix ↗") + '</a>' +
                '</div>' +
              '</article>' +

              '<article class="ab7-eco-card">' +
                '<div class="ab7-eco-photo">' +
                  '<img src="' + IMG_BASE + 'about-09-korea-indonesia-hub.jpg' + VER_TAG + '" alt="PT. SISTAR Indonesia and Corporate Cross-Border Hub" loading="lazy">' +
                '</div>' +
                '<div class="ab7-eco-body">' +
                  '<div>' +
                    '<span class="ab7-era-step">' + tx("KOREA–INDONESIA OPERATING CORRIDOR", "KORIDOR OPERASIONAL KOREA–INDONESIA") + '</span>' +
                    '<h3>sistarcompany.com &amp; PT. SISTAR Indonesia</h3>' +
                    '<p>' +
                      tx(
                        "Connects South Korean HACCP & ISO 9001 cleanroom manufacturing and MAFRA veterinary export quarantine directly with PT. SISTAR Indonesia—providing Team RA import licensing, Rolling Purchasing Forecast (RPF) buffer logistics, and Tri-Channel partner support.",
                        "Menghubungkan manufaktur ruang bersih HACCP & ISO 9001 Korea Selatan serta karantina ekspor MAFRA langsung dengan PT. SISTAR Indonesia—menyediakan perizinan impor Team RA, logistik terjadwal RPF, dan dukungan mitra Tri-Channel."
                      ) +
                    '</p>' +
                  '</div>' +
                  '<a class="ab7-single-link" href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener">' + tx("Visit PT. SISTAR Indonesia Corporate Hub ↗", "Kunjungi Hub Korporat PT. SISTAR Indonesia ↗") + '</a>' +
                '</div>' +
              '</article>' +
            '</div>' +

            /* One-Health Preventive Longevity Card (Image 10) */
            '<article class="ab7-onehealth-card">' +
              '<div class="ab7-onehealth-photo">' +
                '<img src="' + IMG_BASE + 'about-10-onehealth-longevity.jpg' + VER_TAG + '" alt="Healthy Companion Dog and Cat Preventive Longevity Portrait" loading="lazy">' +
              '</div>' +
              '<div class="ab7-onehealth-body">' +
                '<span class="ab7-era-step">' + tx("ONE-HEALTH PREVENTIVE LONGEVITY", "FILOSOFI UMUR PANJANG PREVENTIF ONE-HEALTH") + '</span>' +
                '<h3>' + tx("Extending Healthy Companion Lifespan Through Daily Bioavailable Nutrition", "Memperpanjang Masa Hidup Sehat Melalui Nutrisi Harian Berdaya Serap Tinggi") + '</h3>' +
                '<p>' +
                  tx(
                    "Across *sc- sistar company (sistarcompany.com), our core mission remains simple: shifting companion care from reactive treatment toward daily preventive longevity—combining clean fresh-meat amino nutrition, colonic microbiome balance, early diagnostic screening, and AI-guided portion/hydration habits.",
                    "Di seluruh jaringan *sc- sistar company (sistarcompany.com), misi inti kami tetap sederhana: menggeser perawatan hewan dari penanganan reaktif menuju pencegahan harian—memadukan nutrisi daging segar mudah serap, keseimbangan mikrobioma usus, skrining diagnostik dini, dan kebiasaan porsi/hidrasi terukur."
                  ) +
                '</p>' +
                '<a class="ab7-single-link" href="https://sistarcompany.com" target="_blank" rel="noopener">' + tx("Explore *sc- sistar company Group ↗", "Jelajahi Grup *sc- sistar company ↗") + '</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</section>' +

        /* 5. Clean Corporate & Scientific Governance Reference Table */
        '<section class="ab7-matrix-sec">' +
          '<div class="corp-container">' +
            '<span class="ab7-eyebrow">' + tx("GOVERNANCE & ECOSYSTEM SUMMARY", "RINGKASAN TATA KELOLA ILMIAH & KORPORAT") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Corporate Entities, R&D Oversight & Quality Standards", "Entitas Korporat, Pengawasan R&D & Standar Jaminan Mutu") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Representative governance responsibilities and analytical benchmarks across our Korea–Indonesia pet healthcare ecosystem; specific regulatory filings and assay scopes adjust by product class and market jurisdiction.",
                "Tanggung jawab tata kelola dan tolok ukur analitik representatif di ekosistem kesehatan hewan Korea–Indonesia kami; cakupan pengujian serta dokumen registrasi spesifik menyesuaikan kelas produk dan yurisdiksi pasar."
              ) +
            '</p>' +
            '<div class="ab7-table-wrap">' +
              '<table class="ab7-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Ecosystem Pillar", "Pilar Ekosistem") + '</th>' +
                  '<th>' + tx("Primary Entity / Division", "Entitas / Divisi Utama") + '</th>' +
                  '<th>' + tx("Scientific & Operational Mandate", "Mandat Ilmiah & Operasional") + '</th>' +
                  '<th>' + tx("Partner Assurance", "Jaminan bagi Mitra") + '</th>' +
                '</tr></thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td>' + tx("1. Nutritional Formulation", "1. Formulasi Nutrisi") + '</td>' +
                    '<td>sisPet Inc. &amp; sisLab R&amp;D</td>' +
                    '<td>' + tx("Vet & PhD nutritionist formulation aligned with AAFCO, FEDIAF & WSAVA evaluation principles", "Formulasi dokter hewan & PhD nutrisi selaras prinsip evaluasi AAFCO, FEDIAF & WSAVA") + '</td>' +
                    '<td>' + tx("Species-calibrated ME density, amino ratios, Ca:P balance & Two-Bowl validation", "Kepadatan kalori ME presisi, rasio asam amino, Ca:P & uji makan Two-Bowl") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("2. Cleanroom & Release QA", "2. Ruang Bersih & Rilis QA") + '</td>' +
                    '<td>' + tx("Korean HACCP / ISO 9001 Plant", "Pabrik HACCP / ISO 9001 Korea") + '</td>' +
                    '<td>' + tx("FMIS fresh-meat extrusion, vacuum core coating, NIR/mycotoxin/AV-POV tests & Aw < 0.60 target", "Ekstrusi daging segar FMIS, vacuum coating, uji NIR/mikotoksin/AV-POV & target Aw < 0.60") + '</td>' +
                    '<td>' + tx("Test-and-Hold COA clearance, 24-month retained lot archive & MAFRA health certs", "Pelepasan COA Test-and-Hold, arsip sampel 24 bulan & sertifikat karantina MAFRA") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("3. Translational Medical", "3. Sinergi Medis") + '</td>' +
                    '<td>sistar-medix.sistarcompany.com</td>' +
                    '<td>' + tx("Human-to-veterinary diagnostic biomarker standards, 2°C–8°C biologics custody & clinical dosing", "Standar biomarker diagnostik medis, rantai dingin vaksin 2°C–8°C & dosis suplemen klinis") + '</td>' +
                    '<td>' + tx("Reliable clinic-side triage tools and veterinary-grade adjunct protocols", "Akurasi triase meja klinik dan protokol nutrisi pendamping berstandar medis") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("4. Digital & AI Pet-Tech", "4. Digital & AI Pet-Tech") + '</td>' +
                    '<td>' + tx("Dedicated IT & AI R&D Center", "Entitas IT & Pusat R&D AI") + '</td>' +
                    '<td>' + tx("Biometric feeding/hydration telemetry, AI nutrition matching & B2B RPF demand analytics", "Telemetri porsi/hidrasi pintar, pencocokan nutrisi AI & analitik permintaan B2B RPF") + '</td>' +
                    '<td>' + tx("Synchronizes manufacturing runs with regional sell-out across sisMarket.id & sisCart", "Menyelaraskan jadwal produksi dengan penjualan nyata di sisMarket.id & sisCart") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("5. Regional Execution", "5. Eksekusi Regional") + '</td>' +
                    '<td>PT. SISTAR Indonesia (Team RA)</td>' +
                    '<td>' + tx("Destination import licensing, 12-item regulatory label audits, RPF buffer & Tri-Channel support", "Perizinan impor negara tujuan, audit label 12 poin, buffer RPF & dukungan Tri-Channel") + '</td>' +
                    '<td>' + tx("Protected wholesale margins, compliant customs clearance & localized partner care", "Proteksi margin grosir, kelancaran kepabeanan resmi & pendampingan mitra lokal") + '</td>' +
                  '</tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';
    } finally {
      rendering = false;
    }
  }

  function initStep7About() {
    setTimeout(renderCleanAboutPage, 45);
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderCleanAboutPage, 65);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep7About);
  } else {
    initStep7About();
  }
})();