/* ==========================================================================
   sisPet Inc. — Step 4 Minimalist 9-Pillar Solutions & Nutrient/Clinical Science
   - Preserves original category descriptions from window.SISPET_CORP_DATA
   - Pairs 10 bright sky-blue & white sisPet-stamped visuals
   - Adds deep Immunological, Diagnostic, Nutritional, Enzymatic & Biometric
     scientific mechanisms + clean single-line RFQ selection (EN / ID)
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "solutions") return;

  var IMG_BASE = "./storage/page_solutions/";
  var VER_TAG  = "?v=20261231_step4_sky";
  var rendering = false;
  var selectedCats = ["Petfood", "Nutrients"];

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

  function pickText(val) {
    if (!val) return "";
    if (typeof val === "string") return val;
    var l = getLang();
    return val[l] || val.en || "";
  }

  var SOLUTIONS_9 = [
    {
      key: "Vaccines",
      match: "vaccin",
      img: "solutions-02-vaccines-coldchain.jpg",
      domEn: "01 · VETERINARY BIOLOGICS & IMMUNOLOGY",
      domId: "01 · BIOLOGIS VETERINER & IMUNOLOGI",
      titleEn: "Veterinary Vaccines",
      titleId: "Vaksin Veteriner",
      sciEn: "Maintains monitored 2°C–8°C cold-chain thermodynamics to protect viral capsid conformation and adjuvant suspension stability against thermal degradation or freeze-thaw ice-crystal shear—supporting reliable seroconversion across core feline and canine immunization schedules.",
      sciId: "Menjaga termodinamika rantai dingin terpantau 2°C–8°C untuk melindungi struktur protein antigen dan stabilitas adjuvan dari kerusakan suhu maupun kristal pembekuan—mendukung pembentukan antibodi optimal pada jadwal vaksinasi inti anjing dan kucing.",
      specEn: "2°C–8°C Monitored Custody · Antigen Titer Stability",
      specId: "Rantai Dingin 2°C–8°C · Stabilitas Titer Antigen",
      chanEn: "Licensed Vet Hospitals & Clinics",
      chanId: "Rumah Sakit & Klinik Hewan Resmi"
    },
    {
      key: "Diagnostics",
      match: "diagnos",
      img: "solutions-03-poc-diagnostics.jpg",
      domEn: "02 · POINT-OF-CARE IMMUNOASSAY & BIOMARKERS",
      domId: "02 · IMUNOASAI POINT-OF-CARE & BIOMARKER",
      titleEn: "Clinical Diagnostics",
      titleId: "Diagnostik Klinis Cepat",
      sciEn: "Utilizes monoclonal antibody lateral-flow immunochromatography and microfluidic sample separation for rapid 10–15 minute clinic-side detection of viral/parasitic antigens, inflammatory markers, and organ-function indicators using minimal whole-blood, serum, or swab volumes.",
      sciId: "Menggunakan imunokromatografi aliran lateral antibodi monoklonal dan pemisahan mikrofluida untuk deteksi cepat 10–15 menit di meja klinik terhadap antigen patogen maupun penanda fungsi organ dengan volume sampel minimal.",
      specEn: "Lateral-Flow & Microfluidic POC · 10–15 Min Triage",
      specId: "Imunokromatografi POC · Triase Cepat 10–15 Menit",
      chanEn: "Veterinary Clinics & Diagnostic Labs",
      chanId: "Klinik Dokter Hewan & Lab Diagnostik"
    },
    {
      key: "Petfood",
      match: "petfood",
      img: "solutions-04-petfood-kibble-science.jpg",
      domEn: "03 · PREVENTATIVE NUTRITIONAL BIO-ENGINEERING",
      domId: "03 · REKAYASA BIOKIMIA NUTRISI PREVENTIF",
      titleEn: "Functional Dry & Soft Petfood",
      titleId: "Pakan Fungsional Kering & Lembut",
      sciEn: "Combines chilled human-grade muscle meat extrusion (FMIS, 0% rendered meat-meal) with controlled starch gelatinization, jaw-calibrated porous kibble geometry (5mm–13mm), and post-drying vacuum omega lipid infusion below target water activity (typically Aw < 0.60) for high ileal amino-acid digestibility.",
      sciId: "Memadukan ekstrusi daging segar kualitas pangan (FMIS, 0% meat-meal) dengan gelatinisasi pati terkontrol, geometri kibble berpori sesuai rahang (5mm–13mm), serta infiltrasi vakum minyak omega (Aw < 0.60) untuk daya cerna asam amino yang tinggi.",
      specEn: "FMIS Fresh Meat · Aw < 0.60 · AAFCO / FEDIAF Profiles",
      specId: "Daging Segar FMIS · Aw < 0.60 · Standar AAFCO / FEDIAF",
      chanEn: "Pet Shops, Vet Corners, Salons & ODM",
      chanId: "Pet Shop, Vet Corner, Salon & Mitra ODM"
    },
    {
      key: "Nutrients",
      match: "nutrient",
      img: "solutions-05-nutrients-supplements.jpg",
      domEn: "04 · CLINICAL NUTRACEUTICALS & MICROBIOME",
      domId: "04 · NUTRASEUTIKAL KLINIS & MIKROBIOMA",
      titleEn: "Targeted Nutrients & Supplements",
      titleId: "Nutrisi Terarah & Suplemen Fungsional",
      sciEn: "Formulates bioavailable marine EPA/DHA softgels, organic amino-acid chelated trace minerals (Zn, Cu, Mn, Se) that bypass dietary phytate antagonism, glycosaminoglycan joint matrices, and 3rd-generation synbiotics driving colonic butyrate (SCFA) production and tight-junction mucosal resilience.",
      sciId: "Memformulasikan softgel EPA/DHA laut berdaya serap tinggi, mineral khelat organik (Zn, Cu, Mn, Se) bebas hambatan fitat, matriks pelindung tulang rawan sendi, serta sinbiotik generasi ke-3 pembentuk asam lemak butirat (SCFA) di usus.",
      specEn: "Chelated Minerals · EPA/DHA · 3rd-Gen Synbiotics",
      specId: "Mineral Khelat Organik · EPA/DHA · Sinbiotik Gen-3",
      chanEn: "Vet Pharmacies & Specialty Retail",
      chanId: "Apotek Veteriner & Ritel Spesialis"
    },
    {
      key: "Hygienic Items",
      match: "hygien",
      img: "solutions-06-hygienic-enzymatic.jpg",
      domEn: "05 · ENZYMATIC BIO-SANITATION & SAP ABSORPTION",
      domId: "05 · BIO-SANITASI ENZIMATIS & POLIMER PENYERAP",
      titleEn: "Veterinary & Home Hygienic Items",
      titleId: "Produk Higienitas Klinik & Rumah",
      sciEn: "Pairs non-corrosive, mucosal-safe bio-enzymatic cleansers that cleave insoluble uric-acid crystals and organic odor biofilms with multi-layer quilted Super-Absorbent Polymer (SAP) pads engineered for rapid capillary liquid lock and dry paw contact.",
      sciId: "Memadukan pembersih bio-enzimatis aman mukosa yang mengurai kristal asam urat penyebab bau bersama alas polimer penyerap super (SAP) berlapis untuk penguncian cairan instan dan permukaan tetap kering.",
      specEn: "Uric-Acid Enzymatic Cleavage · Multi-Layer SAP Core",
      specId: "Enzim Pengurai Asam Urat · Inti Polimer SAP Berlapis",
      chanEn: "Clinics, Grooming Salons & Retail Chains",
      chanId: "Klinik, Salon Grooming & Jaringan Ritel"
    },
    {
      key: "Litters",
      match: "litter",
      img: "solutions-07-litters-adsorption.jpg",
      domEn: "06 · MICROPOROUS AMMONIA ADSORPTION CHEMISTRY",
      domId: "06 · KIMIA ADSORPSI AMONIA MIKROPORI",
      titleEn: "Low-Dust Cat Litters",
      titleId: "Pasir Kucing Rendah Debu",
      sciEn: "Engineers dual substrate options—food-grade pea-fiber tofu pellets offering rapid aqueous clumping and flushable solubility, alongside multi-screened sodium bentonite granules utilizing high cation-exchange capacity to trap volatile ammonia (NH3) and mercaptans with minimal respiratory dust.",
      sciId: "Menyediakan dua teknologi substrat—pelet serat kacang polong (tofu) berdaya gumpal cepat dan mudah larut, serta butiran natrium bentonit tersaring ganda dengan pertukaran kation tinggi pengikat gas amonia (NH3) minim debu pernapasan.",
      specEn: "Pea-Fiber & Ion-Exchange Bentonite · Low-Dust Sieved",
      specId: "Serat Kacang Polong & Bentonit · Tersaring Minim Debu",
      chanEn: "Catteries, Pet Supermarkets & O2O",
      chanId: "Cattery, Supermarket Pet & Kanal O2O"
    },
    {
      key: "General & Derma Living",
      match: "general",
      img: "solutions-08-general-living-derma.jpg",
      domEn: "07 · EPIDERMAL pH BUFFERING & ERGONOMIC LIVING",
      domId: "07 · PENYANGGA pH EPIDERMIS & PERAWATAN HARIAN",
      titleEn: "Derma Grooming & Living Care",
      titleId: "Perawatan Grooming Derma & Kebutuhan Harian",
      sciEn: "Buffers topical botanical and herbal shampoos to companion-animal epidermal pH (~6.5–7.5) using mild glucoside surfactants, chamomile bisabolol, and curcuminoids to protect stratum corneum ceramides—complemented by non-porous glazed feeding ceramics that deter bacterial biofilm and feline chin folliculitis.",
      sciId: "Menyeimbangkan sampo botani pada pH epidermis hewan (~6.5–7.5) dengan surfaktan glukosida lembut dan bisabolol guna menjaga seramida kulit—dilengkapi wadah makan keramik non-pori pencegah biofilm bakteri penyebab jerawat dagu kucing.",
      specEn: "pH 6.5–7.5 Derma Buffer · Non-Porous Hygiene Ceramics",
      specId: "Penyangga pH Kulit 6.5–7.5 · Keramik Higienis Non-Pori",
      chanEn: "Grooming Salons & Lifestyle Boutiques",
      chanId: "Salon Grooming & Butik Gaya Hidup Hewan"
    },
    {
      key: "Pet-Tech",
      match: "tech",
      img: "solutions-09-pettech-biometrics.jpg",
      domEn: "08 · METABOLIC PORTIONING & HYDRATION TELEMETRY",
      domId: "08 · KONTROL PORSI METABOLIK & TELEMETRI HIDRASI",
      titleEn: "Smart Pet-Tech Hardware",
      titleId: "Perangkat Keras Pintar Pet-Tech",
      sciEn: "Supports home preventive medicine through gram-calibrated scheduled feeders that prevent post-neuter obesity, multi-stage carbon/UV circulating fountains that stimulate voluntary feline hydration (helping lower urinary mineral supersaturation), and lightweight activity sensors.",
      sciId: "Mendukung kesehatan preventif di rumah melalui pemberi pakan terjadwal presisi gram pencegah obesitas pasca-steril, pancuran air sirkulasi berfilter pendorong hidrasi saluran kemih kucing, serta sensor pemantau aktivitas harian.",
      specEn: "Gram-Accurate Dosing · Circulating Filtration · Activity Log",
      specId: "Takaran Presisi Gram · Filtrasi Sirkulasi · Sensor Aktivitas",
      chanEn: "Modern Pet Retail & E-Commerce Bundles",
      chanId: "Ritel Modern & Paket Bundling Digital"
    },
    {
      key: "AI & Smart Supply",
      match: "ai",
      img: "solutions-10-ai-commerce-forecast.jpg",
      domEn: "09 · AI TRIAGE & RPF SUPPLY-CHAIN INTELLIGENCE",
      domId: "09 · TRIASE AI & INTELIJEN RANTAI PASOK RPF",
      titleEn: "AI Healthcare & B2B Replenishment Intelligence",
      titleId: "Kecerdasan AI Kesehatan & Rantai Pasok B2B",
      sciEn: "Connects AI-assisted nutritional matching and early wellness pre-triage on sisPet.id with Rolling Purchasing Forecast (RPF) demand analytics across sisMarket.id and sisCart—synchronizing Korean manufacturing slots with regional distributor sell-out velocity so fresh batches arrive without stockouts.",
      sciId: "Menghubungkan rekomendasi nutrisi berbasis AI di sisPet.id dengan analitik permintaan Rolling Purchasing Forecast (RPF) pada sisMarket.id dan sisCart—menyelaraskan jadwal produksi pabrik Korea dengan kecepatan jual distributor agar stok selalu segar.",
      specEn: "AI Nutrition Matching · 3–6 Mo RPF Inventory Sync",
      specId: "Pencocokan Nutrisi AI · Sinkronisasi Stok RPF 3–6 Bulan",
      chanEn: "Regional Distributors & Tri-Channel Partners",
      chanId: "Distributor Wilayah & Mitra Tri-Channel"
    }
  ];

  function findOrigCategory(item) {
    var D = window.SISPET_CORP_DATA;
    if (!D) return null;
    var pools = [D.categories, D.solutions, D.productCategories, D.aiSolutions];
    for (var p = 0; p < pools.length; p++) {
      var arr = pools[p];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var c = arr[i];
        var hay = (pickText(c.name) + " " + pickText(c.title) + " " + (c.id || "") + " " + (c.key || "")).toLowerCase();
        if (hay.indexOf(item.match) !== -1) return c;
      }
    }
    return null;
  }

  function renderSolutionsPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app");
    if (!app) return;

    rendering = true;
    try {
      var cardsHtml = "";
      var matrixRows = "";

      for (var i = 0; i < SOLUTIONS_9.length; i++) {
        var s = SOLUTIONS_9[i];
        var orig = findOrigCategory(s);
        var title = (orig && (pickText(orig.name) || pickText(orig.title))) || tx(s.titleEn, s.titleId);
        var desc  = (orig && (pickText(orig.desc) || pickText(orig.summary) || pickText(orig.copy))) || "";
        if (!desc) desc = tx(s.sciEn, s.sciId);

        var picked = selectedCats.indexOf(s.key) !== -1;
        var singleHref = "./contact.html?cat=" + encodeURIComponent(s.key);

        cardsHtml +=
          '<article class="s4-pillar-row" id="sol-' + (i + 1) + '">' +
            '<div class="s4-pillar-photo">' +
              '<img src="' + IMG_BASE + s.img + VER_TAG + '" alt="' + title.replace(/"/g, "") + '" loading="' + (i < 2 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="s4-pillar-body">' +
              '<span class="s4-pillar-meta">' + tx(s.domEn, s.domId) + '</span>' +
              '<h2>' + title + '</h2>' +
              '<p class="s4-pillar-desc">' + desc + '</p>' +
              '<div class="s4-sci-panel">' +
                '<strong>' + tx("Scientific Mechanism & Quality Spec", "Mekanisme Ilmiah & Standar Mutu") + '</strong>' +
                '<p>' + tx(s.sciEn, s.sciId) + '</p>' +
              '</div>' +
              '<div class="s4-action-row">' +
                '<button type="button" class="s4-rfq-toggle' + (picked ? ' is-picked' : '') + '" data-s4-pick="' + s.key + '">' +
                  (picked ? '✓ ' + tx("Added to RFQ", "Dipilih untuk RFQ") : '+ ' + tx("Select Category", "Pilih Kategori")) +
                '</button>' +
                '<a class="s4-quiet-link" href="' + singleHref + '">' + tx("Direct Supply Inquiry →", "Konsultasi Pasokan →") + '</a>' +
              '</div>' +
            '</div>' +
          '</article>';

        matrixRows +=
          '<tr>' +
            '<td>' + title + '</td>' +
            '<td>' + tx(s.specEn, s.specId) + '</td>' +
            '<td>' + tx(s.chanEn, s.chanId) + '</td>' +
            '<td><a class="s4-quiet-link" style="font-size:12.5px;" href="' + singleHref + '">' + tx("Inquire →", "Kontak →") + '</a></td>' +
          '</tr>';
      }

      var rfqListStr = selectedCats.length ? selectedCats.join(", ") : tx("All 9 Healthcare Categories", "9 Kategori Lengkap");
      var rfqHref = "./contact.html?cat=" + encodeURIComponent(rfqListStr);

      app.innerHTML =
        /* 1. Bright Sky-Blue Hero + 21:9 R&D Panorama (Image 01) */
        '<section class="s4-hero">' +
          '<div class="corp-container">' +
            '<span class="s4-eyebrow">' + tx("9 CLINICAL, NUTRITIONAL & DIGITAL SOLUTIONS", "9 SOLUSI KLINIS, NUTRISI & TEKNOLOGI KESEHATAN HEWAN") + '</span>' +
            '<h1>' + tx("Complete Companion Animal Healthcare Grounded in Clinical Science.", "Ekosistem Kesehatan Hewan Lengkap Berbasis Sains Klinis & Nutrisi.") + '</h1>' +
            '<p>' +
              tx(
                "From temperature-controlled veterinary vaccines and rapid point-of-care diagnostics to FMIS fresh-meat nutrition, chelated supplements, enzymatic hygiene, and AI demand forecasting—each supply pillar is engineered for clinical efficacy and reliable B2B turnover.",
                "Mulai dari vaksin veteriner rantai dingin, diagnostik cepat meja klinik, nutrisi daging segar FMIS, suplemen khelat, higienitas enzimatis, hingga analitik rantai pasok AI—setiap kategori dirancang untuk efektivitas klinis dan perputaran mitra B2B."
              ) +
            '</p>' +
            '<div class="s4-panorama">' +
              '<img src="' + IMG_BASE + 'solutions-01-overview-hero.jpg' + VER_TAG + '" alt="sisPet 9-Pillar Veterinary Healthcare and Nutrition R&D Table">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. 9 Spacious Editorial Solution Dossiers (Images 02 ~ 10) */
        '<section class="s4-list-sec">' +
          '<div class="corp-container">' +
            '<div class="s4-pillar-list">' + cardsHtml + '</div>' +

            '<div class="s4-rfq-dock">' +
              '<div>' +
                '<strong>' + tx("Selected B2B / Procurement Scope: ", "Cakupan Pengadaan B2B Terpilih: ") + '</strong>' +
                '<span>' + rfqListStr + '</span>' +
              '</div>' +
              '<a class="corp-btn corp-btn-primary" href="' + rfqHref + '">' +
                tx("Proceed to Procurement Inquiry →", "Lanjutkan Permintaan Penawaran →") +
              '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 3. Clean 9-Category Scientific & Channel Reference Matrix */
        '<section class="s4-matrix-sec">' +
          '<div class="corp-container">' +
            '<span class="s4-eyebrow">' + tx("TECHNICAL & CHANNEL SPECIFICATION SUMMARY", "RINGKASAN SPESIFIKASI TEKNIS & KANAL DISTRIBUSI") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("9-Pillar Quality & Scientific Matrix", "Matriks Standar Mutu & Ilmiah 9 Kategori") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Representative technical benchmarks across our supply categories; specific storage, licensing, and formulation tolerances vary by registered product and destination jurisdiction.",
                "Parameter teknis representatif di seluruh kategori pasokan kami; ketentuan penyimpanan, perizinan, dan toleransi formulasi menyesuaikan masing-masing produk terdaftar serta regulasi negara tujuan."
              ) +
            '</p>' +
            '<div class="s4-table-wrap">' +
              '<table class="s4-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Solution Pillar", "Kategori Solusi") + '</th>' +
                  '<th>' + tx("Core Scientific & Quality Benchmark", "Standar Ilmiah & Mutu Utama") + '</th>' +
                  '<th>' + tx("Primary Partner Channels", "Kanal Mitra Utama") + '</th>' +
                  '<th>' + tx("Supply", "Pasokan") + '</th>' +
                '</tr></thead>' +
                '<tbody>' + matrixRows + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';

      /* Bind single clean RFQ selection toggles */
      app.querySelectorAll("[data-s4-pick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var k = btn.getAttribute("data-s4-pick");
          var idx = selectedCats.indexOf(k);
          if (idx === -1) selectedCats.push(k);
          else selectedCats.splice(idx, 1);
          renderSolutionsPage();
        });
      });
    } finally {
      rendering = false;
    }
  }

  function initStep4Solutions() {
    setTimeout(renderSolutionsPage, 45);
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderSolutionsPage, 65);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep4Solutions);
  } else {
    initStep4Solutions();
  }
})();