/* ==========================================================================
   sisPet Inc. — Step 6 Minimalist Partnership & Korean ODM Food-Engineering
   - Preserves core partnership track descriptions from window.SISPET_CORP_DATA
   - Zero tags/text/gradients on images; 1 clean ?track= link per card
   - Adds Korean Cleanroom ODM Extrusion, Vacuum-Coating & Water-Activity
     Food-Engineering Whitepaper in English (EN) & Bahasa Indonesia (ID)
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "partnership") return;

  var IMG_BASE = "./storage/page_partnership/";
  var VER_TAG  = "?v=20261231_step6_pureimg";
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

  var TRACKS_6 = [
    {
      track: "distribution",
      match: "distribut",
      img: "part-02-distribution-fcl.jpg",
      titleEn: "Regional & Nationwide B2B Wholesale Distribution",
      titleId: "Distribusi Grosir B2B Regional & Nasional",
      descEn: "Structured FCL container, LCL pallet, and provincial sub-distributor supply programs across our Korean pet nutrition, clinical supplement, vaccine, diagnostic, litter, and hygiene lines—protected by disciplined wholesale margin policies.",
      descId: "Program pasokan kontainer FCL, palet LCL, dan sub-distributor provinsi untuk rangkaian pakan Korea, suplemen klinis, vaksin, diagnostik, pasir kucing, dan produk higienitas—dilindungi kebijakan margin grosir yang disiplin.",
      sciEn: "Synchronized with 3–6 month Rolling Purchasing Forecasts (RPF) and multi-layer NO AIR-HOLE barrier packaging so freshly extruded batches maintain crisp lipid and vitamin stability through tropical ocean and inland transit.",
      sciId: "Diselaraskan dengan Rolling Purchasing Forecast (RPF) 3–6 bulan dan kemasan berlapis kedap udara (NO AIR-HOLE) agar batch segar tetap menjaga stabilitas lipid serta vitamin selama pengiriman laut dan darat beriklim tropis.",
      linkEn: "Inquire for Wholesale Distribution →",
      linkId: "Konsultasi Distribusi Grosir →"
    },
    {
      track: "trichannel",
      match: "channel",
      img: "part-03-trichannel-spaces.jpg",
      titleEn: "Tri-Channel Program: Vet Clinics, Specialty Shops & Grooming Salons",
      titleId: "Program Tri-Channel: Klinik Hewan, Pet Shop & Salon Grooming",
      descEn: "Dedicated starter assortments, VadeMecum clinical counseling guides, and 50g/70g trial conversion sachets tailored to the daily workflow of veterinary clinics, specialty pet boutiques, and professional grooming spas.",
      descId: "Kurasi produk awal, panduan konseling klinis VadeMecum, dan sachet uji rasa 50g/70g yang dirancang khusus mengikuti alur kerja harian klinik dokter hewan, pet shop modern, serta salon grooming profesional.",
      sciEn: "Condition-specific formulas—spanning urinary pH (~6.2–6.5), hydrolyzed GI peptides, 7% low-fat metabolic control, tear-stain lutein, and pH-buffered derma care—turn clinical and grooming consultations into recurring monthly nutrition visits.",
      sciId: "Formula terarah sesuai kondisi—mulai kontrol pH kemih (~6.2–6.5), peptida cerna terhidrolisis, rendah lemak 7%, lutein mata, hingga perawatan kulit sesuai pH—mengubah layanan klinik dan salon menjadi pembelian nutrisi rutin.",
      linkEn: "Apply for Clinic / Store / Salon Program →",
      linkId: "Daftar Program Klinik / Toko / Salon →"
    },
    {
      track: "odm",
      match: "odm",
      img: "part-04-korean-odm-tooling.jpg",
      titleEn: "Turnkey Korean Cleanroom Private-Label ODM Manufacturing",
      titleId: "Manufaktur Merek Eksklusif (Turnkey ODM) Ruang Bersih Korea",
      descEn: "Launch your own exclusive pet food brand with sisPet Inc. (*sc- sistar company) on our partnered South Korean HACCP & ISO 9001 human-grade production line—choosing from 18 pre-validated feline/canine bases or custom sisLab formulations across 50g to 8.5kg formats.",
      descId: "Luncurkan merek pakan hewan eksklusif Anda bersama sisPet Inc. di lini produksi human-grade Korea Selatan bersertifikat HACCP & ISO 9001—memilih dari 18 basis formula teruji atau formulasi khusus sisLab dalam ukuran 50g hingga 8.5kg.",
      sciEn: "Covers breed-matched extruder die calibration (5.0mm–13.0mm), Two-Bowl palatability validation, multi-layer aluminum/VMPET barrier pouch engineering, batch NIR/COA testing, Korean MAFRA quarantine certificates, and Team RA import registration.",
      sciId: "Mencakup kalibrasi cetakan kibble (5.0mm–13.0mm), uji makan Two-Bowl, rekayasa kemasan kedap aluminium/VMPET, pengujian COA/NIR per batch, sertifikat karantina MAFRA Korea, hingga registrasi impor Team RA.",
      linkEn: "Start Private-Label ODM Brief →",
      linkId: "Mulai Proyek Merek Sendiri (ODM) →"
    },
    {
      track: "o2o",
      match: "o2o",
      img: "part-05-o2o-fulfillment.jpg",
      titleEn: "O2O Commerce, Group-Buy & Digital Reseller Ecosystem",
      titleId: "Ekosistem Niaga O2O, Group-Buy & Reseller Digital",
      descEn: "Connect regional inventory and specialty communities through sisMarket.id B2B group-buying, sisPet.id pet-parent education, sisCart local store reservation, and mall.sisTV.id live creator commerce without destructive price dumping.",
      descId: "Hubungkan jaringan stok wilayah dan komunitas pencinta hewan melalui grosir sisMarket.id, edukasi nutrisi sisPet.id, reservasi toko lokal sisCart, serta live commerce mall.sisTV.id tanpa merusak harga pasar.",
      sciEn: "Data-guided 50g sample fulfillment and life-stage nutrition matching help online pet parents transition safely over a 7-day digestive schedule while routing repeat bag orders to authorized partner hubs.",
      sciId: "Distribusi sampel 50g terukur dan pencocokan nutrisi sesuai usia membantu pemilik hewan melakukan transisi pakan 7 hari dengan nyaman sekaligus mengarahkan pembelian ulang ke mitra resmi.",
      linkEn: "Inquire for O2O & Platform Commerce →",
      linkId: "Konsultasi Kemitraan O2O & Digital →"
    },
    {
      track: "franchise",
      match: "iruka",
      img: "part-06-iruka-academy.jpg",
      titleEn: "IruKa Derma-Grooming Academy & Integrated Care Franchise",
      titleId: "Akademi Grooming Derma IruKa & Kemitraan Layanan Terpadu",
      descEn: "Combines certified therapeutic grooming education (EduSis), low-stress companion handling protocols, Vet Corner preventive wellness counseling, and curated Korean nutrition/derma retail within a unified service model.",
      descId: "Memadukan kurikulum akademi grooming terapeutik tersertifikasi (EduSis), standar penanganan hewan minim stres, konseling kesehatan Vet Corner, dan ritel nutrisi/derma Korea dalam satu model layanan terpadu.",
      sciEn: "Trains practitioners in canine/feline epidermal barrier physiology (pH ~6.5–7.5), coat-cycle nutrition (EPA/DHA, biotin, chelated zinc), and hygienic salon sanitation.",
      sciId: "Melatih praktisi memahami fisiologi pelindung epidermis hewan (pH ~6.5–7.5), keterkaitan nutrisi siklus bulu (EPA/DHA, biotin, zinc khelat), serta sanitasi enzimatis ruang perawatan.",
      linkEn: "Explore Academy & Franchise Collaboration →",
      linkId: "Pelajari Kolaborasi Akademi & Waralaba →"
    },
    {
      track: "techdev",
      match: "tech",
      img: "part-07-ai-pettech-codev.jpg",
      titleEn: "AI Pet-Tech, Biometric Hardware & Veterinary R&D Co-Development",
      titleId: "Kolaborasi Pengembangan AI Pet-Tech, Perangkat Pintar & R&D",
      descEn: "Co-develop smart feeding/hydration IoT devices, wearable activity sensors, AI preventive wellness triage tools, and clinical nutrition software with our dedicated IT engineering entity and AI Pet-Tech R&D Center.",
      descId: "Kembangkan bersama perangkat pintar IoT pemberi pakan/minum, sensor biometrik, asisten triase kesehatan AI, dan perangkat lunak nutrisi klinis bersama entitas IT serta Pusat R&D AI Pet-Tech kami.",
      sciEn: "Links gram-accurate daily caloric intake logs, voluntary hydration frequency, and stool/coat wellness tracking directly to evidence-guided nutritional adjustments.",
      sciId: "Menghubungkan pencatatan asupan kalori presisi gram, frekuensi hidrasi harian, dan pemantauan kondisi feses/bulu secara langsung dengan penyesuaian porsi nutrisi berbasis bukti.",
      linkEn: "Propose Tech & R&D Co-Development →",
      linkId: "Ajukan Kolaborasi Teknologi & R&D →"
    }
  ];

  function findOriginalTrack(spec) {
    var D = window.SISPET_CORP_DATA;
    if (!D) return null;
    var pools = [D.partnershipTracks, D.partnerships, D.tracks, D.keyFeatures];
    for (var p = 0; p < pools.length; p++) {
      var arr = pools[p];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        var hay = (pickText(it.title) + " " + pickText(it.name) + " " + (it.track || "") + " " + (it.id || "")).toLowerCase();
        if (hay.indexOf(spec.match) !== -1) return it;
      }
    }
    return null;
  }

  function renderCleanPartnershipPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app");
    if (!app) return;

    rendering = true;
    try {
      var tracksHtml = "";
      for (var i = 0; i < TRACKS_6.length; i++) {
        var t = TRACKS_6[i];
        var orig = findOriginalTrack(t);
        var title = (orig && (pickText(orig.title) || pickText(orig.name))) || tx(t.titleEn, t.titleId);
        var desc  = (orig && (pickText(orig.desc) || pickText(orig.summary) || pickText(orig.copy))) || tx(t.descEn, t.descId);

        tracksHtml +=
          '<article class="pt6-track-row" id="track-' + t.track + '">' +
            '<div class="pt6-track-photo">' +
              '<img src="' + IMG_BASE + t.img + VER_TAG + '" alt="' + title.replace(/"/g, "") + '" loading="' + (i < 2 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="pt6-track-body">' +
              '<h2>' + title + '</h2>' +
              '<p class="pt6-track-desc">' + desc + '</p>' +
              '<div class="pt6-sci-note"><p>' + tx(t.sciEn, t.sciId) + '</p></div>' +
              '<a class="pt6-single-link" href="./contact.html?track=' + t.track + '">' + tx(t.linkEn, t.linkId) + '</a>' +
            '</div>' +
          '</article>';
      }

      var odmSciCards = [
        {
          img: "part-08-fmis-fresh-emulsion.jpg",
          titleEn: "FMIS Chilled Meat Rheology & Reactive Lysine Preservation",
          titleId: "Reologi Daging Segar FMIS & Pelestarian Lisin Reaktif",
          descEn: "Conventional meat-meal powders undergo repeated high-temperature rendering before extrusion, driving advanced Maillard reactions that bind the epsilon-amino group of lysine into indigestible complexes. Direct Fresh Meat Injection (FMIS) emulsifies chilled human-grade meats in a single controlled hydrothermal pass—supporting higher small-intestinal amino-acid bioavailability and cleaner hindgut fermentation.",
          descId: "Tepung meat-meal konvensional melewati pemanasan berulang sebelum ekstrusi sehingga memicu reaksi Maillard berlebih yang mengikat asam amino lisin menjadi sulit dicerna. Injeksi Daging Segar (FMIS) mengemulsi daging dingin kualitas pangan dalam satu siklus termal terkontrol guna menjaga daya serap asam amino di usus halus."
        },
        {
          img: "part-09-vacuum-core-coater.jpg",
          titleEn: "Negative-Pressure Vacuum Core Lipid & Synbiotic Infusion",
          titleId: "Infiltrasi Inti Vakum Tekanan Negatif untuk Omega & Sinbiotik",
          descEn: "Polyunsaturated marine EPA/DHA oils, natural palatability broths, and 3rd-generation probiotics lose activity if cooked inside the extruder barrel, yet simple surface spraying leaves greasy, oxidation-prone bags. Inside our post-drying vacuum chamber, controlled pressure release draws lipids and bio-actives deep into internal kibble capillaries.",
          descId: "Minyak ikan EPA/DHA dan probiotik mudah rusak bila ikut dimasak di dalam barel ekstruder, sedangkan penyemprotan permukaan biasa membuat kibble berminyak dan cepat tengik. Di ruang pelapisan vakum pasca-pengeringan, pelepasan tekanan menarik lipid meresap bersih hingga ke pori terdalam kibble."
        },
        {
          img: "part-10-aw-tocopherol-guard.jpg",
          titleEn: "Water Activity (Aw < 0.60) & Mixed-Tocopherol Radical Scavenging",
          titleId: "Kontrol Aktivitas Air (Aw < 0.60) & Antioksidan Tokoferol Alami",
          descEn: "Microbial growth and lipid peroxidation accelerate sharply in warm, humid climates. Every dry batch is dried below target water activity (typically Aw < 0.60, well beneath fungal thresholds), stabilized with natural alpha/gamma/delta-tocopherols and rosemary carnosic acid (0% BHA/BHT/Ethoxyquin), and sealed in high-barrier laminates.",
          descId: "Pertumbuhan mikroba dan ketengikan lemak meningkat cepat di iklim tropis lembap. Setiap batch dikeringkan hingga aktivitas air aman (umumnya Aw < 0.60), distabilkan dengan campuran tokoferol Vitamin E alami serta ekstrak rosemary (0% BHA/BHT), lalu dikemas kedap udara."
        }
      ].map(function (c) {
        return (
          '<article class="pt6-sci-card">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="pt6-sci-card-body">' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      app.innerHTML =
        /* 1. Bright Sky-Blue Minimalist Hero + Pure Unobstructed Panorama (Image 01) */
        '<section class="pt6-hero">' +
          '<div class="corp-container">' +
            '<div class="pt6-hero-head">' +
              '<div>' +
                '<h1>' + tx("B2B Distribution, Tri-Channel & Turnkey Korean Cleanroom ODM.", "Kemitraan Distribusi B2B, Tri-Channel & Turnkey ODM Ruang Bersih Korea.") + '</h1>' +
                '<p>' +
                  tx(
                    "Partner with sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia across six commercial and technical tracks—backed by South Korean HACCP & ISO 9001 fresh-meat extrusion science, protected wholesale margins, and end-to-end Team RA regulatory execution.",
                    "Bermitra bersama sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia melalui enam jalur komersial dan teknis—didukung sains ekstrusi daging segar HACCP & ISO 9001 Korea Selatan, proteksi margin grosir, serta pendampingan regulasi Team RA."
                  ) +
                '</p>' +
              '</div>' +
              '<div>' +
                '<a class="corp-btn corp-btn-primary" href="./contact.html?track=odm">' + tx("Configure Partnership or ODM Brief →", "Susun Proposal Kemitraan / ODM →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="pt6-panorama">' +
              '<img src="' + IMG_BASE + 'part-01-partnership-hero.jpg' + VER_TAG + '" alt="sisPet Korean Cleanroom R&D and B2B Partnership Center">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. Six Clean Partnership Tracks (Pure Photos 02 ~ 07, Zero Overlay Tags, 1 Link Each) */
        '<section class="pt6-tracks-sec">' +
          '<div class="corp-container">' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Six Focused Commercial & Development Tracks", "Enam Jalur Kemitraan Komersial & Pengembangan") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Select the track aligned with your distribution territory, clinical/salon network, private-label brand roadmap, or technology collaboration.",
                "Pilih jalur kerja sama yang sesuai dengan jaringan distribusi, klinik/salon, rencana merek eksklusif (ODM), maupun kolaborasi teknologi Anda."
              ) +
            '</p>' +
            '<div class="pt6-track-list">' + tracksHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 3. Korean ODM Food-Engineering & Nutrient Science Trio (Pure Photos 08 ~ 10) */
        '<section class="pt6-odm-sci-sec" id="odm-food-science">' +
          '<div class="corp-container">' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Korean ODM Extrusion & Nutrient Preservation Engineering", "Rekayasa Ekstrusi ODM Korea & Sains Pelestarian Nutrisi") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Why leading retail chains, veterinary groups, and emerging brand owners build their private-label lines on our Korean FMIS & vacuum-infusion platform.",
                "Alasan jaringan ritel modern, grup klinik hewan, dan pemilik merek membangun lini private-label mereka di atas teknologi FMIS & vacuum-infusion Korea kami."
              ) +
            '</p>' +
            '<div class="pt6-sci-grid">' + odmSciCards + '</div>' +
          '</div>' +
        '</section>' +

        /* 4. Concise ODM & Supply Engineering Benchmark Matrix */
        '<section class="pt6-matrix-sec">' +
          '<div class="corp-container">' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("ODM Food-Engineering & Quality Specification Matrix", "Matriks Spesifikasi Rekayasa Pangan & Mutu ODM") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Representative Korean cleanroom engineering targets; final guaranteed analysis, batch MOQs, film printing options, and registration timelines adjust per SKU specification and destination country rules.",
                "Target rekayasa representatif ruang bersih Korea; nilai analisis terjamin akhir, MOQ produksi, opsi cetak kemasan, dan jadwal izin edar menyesuaikan spesifikasi tiap SKU serta regulasi negara tujuan."
              ) +
            '</p>' +
            '<div class="pt6-table-wrap">' +
              '<table class="pt6-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Engineering Stage", "Tahap Rekayasa") + '</th>' +
                  '<th>' + tx("Process & Scientific Control", "Kontrol Proses & Ilmiah") + '</th>' +
                  '<th>' + tx("Target Benchmark", "Target Parameter") + '</th>' +
                  '<th>' + tx("Nutritional & Commercial Value", "Nilai Nutrisi & Bisnis") + '</th>' +
                '</tr></thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td>' + tx("1. Raw Protein Gate", "1. Seleksi Protein Segar") + '</td>' +
                    '<td>' + tx("Inbound NIR scan, 3-panel mycotoxin & lipid AV/POV freshness screening", "Pemindaian NIR, uji 3-panel mikotoksin & kesegaran lemak AV/POV") + '</td>' +
                    '<td>' + tx("Chilled food-grade meats; 0% rendered meat-meal", "Daging dingin kualitas pangan; 0% meat-meal") + '</td>' +
                    '<td>' + tx("Preserves reactive lysine bioavailability & lowers colonic odor metabolites", "Menjaga bioavailabilitas asam amino & mengurangi bau feses") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("2. Hydrothermal Extrusion", "2. Ekstrusi Hidrotermal") + '</td>' +
                    '<td>' + tx("Potable-water twin-screw SME control & precision die expansion", "Kontrol energi mekanis twin-screw air layak minum & cetakan presisi") + '</td>' +
                    '<td>' + tx("High starch gelatinization; 5.0mm–13.0mm dies", "Gelatinisasi pati optimal; kibble 5.0mm–13.0mm") + '</td>' +
                    '<td>' + tx("Prevents osmotic GI upset and matches toy, feline, senior, or large-breed jaws", "Mencegah gangguan cerna & sesuai anatomi rahang tiap ras/usia") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("3. Vacuum Core Coating", "3. Pelapisan Inti Vakum") + '</td>' +
                    '<td>' + tx("Post-drying negative-pressure infusion of marine oils & synbiotics", "Infiltrasi tekanan negatif pasca-pengeringan untuk omega & sinbiotik") + '</td>' +
                    '<td>' + tx("Core capillary penetration without surface grease", "Meresap ke pori inti tanpa permukaan berminyak") + '</td>' +
                    '<td>' + tx("Protects heat-labile EPA/DHA, B-vitamins & probiotics for coat and gut efficacy", "Melindungi EPA/DHA, vitamin B & probiotik dari kerusakan panas") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("4. Barrier & Shelf Guard", "4. Proteksi Kemasan Tropis") + '</td>' +
                    '<td>' + tx("Enclosed Chain-Vey, X-Ray/metal scan, mixed tocopherols & VMPET/Alu film", "Pipa Chain-Vey, X-Ray, tokoferol alami & laminasi VMPET/Aluminium") + '</td>' +
                    '<td>' + tx("Typical dry Aw < 0.60; ~18-month sealed design", "Target kering Aw < 0.60; desain simpan ~18 bulan") + '</td>' +
                    '<td>' + tx("50g trial to 8.5kg formats backed by 24-mo archive, MAFRA cert & Team RA", "Format 50g–8.5kg lengkap arsip 24 bulan, sertifikat MAFRA & Team RA") + '</td>' +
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

  function initStep6Partnership() {
    setTimeout(renderCleanPartnershipPage, 45);
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderCleanPartnershipPage, 65);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep6Partnership);
  } else {
    initStep6Partnership();
  }
})();