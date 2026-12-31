/* ==========================================================================
   sisPet Inc. — Step 8 Minimalist Contact Desk & 5-Team Technical Protocols
   - Preserves ?track=, ?cat=, ?offer=, ?brand= URL auto-presets across pages
   - Retains all typed form inputs & chip selections across EN <-> ID toggles
   - Direct dispatch to Official WhatsApp (081 394 411 002) & Email
     (sispet@sistarcompany.com) + secondary support line (0857-2218-1825)
   - Integrates 10 pure unobstructed sky-blue/white sisPet-stamped visuals
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "contact") return;

  var IMG_BASE = "./storage/page_contact/";
  var VER_TAG  = "?v=20261231_step8_contact";
  var WA_MAIN  = { display: "081 394 411 002", intl: "6281394411002" };
  var WA_SUB   = { display: "0857-2218-1825",  intl: "6285722181825" };
  var EMAIL    = "sispet@sistarcompany.com";
  var rendering = false;

  var BRANDS_9 = [
    "Scarlett the Cat",
    "Forever-Young Dog",
    "N.B.S. (Nutri Balance System)",
    "SISTAR Botanical Edition",
    "SISTAR Clinical Edition",
    "SISTAR Ayurvedic Therapy",
    "IruKa is Back",
    "DAZZLE",
    "CA KOREA"
  ];

  var CATS_9 = [
    "Vaccines",
    "Diagnostics",
    "Petfood",
    "Nutrients",
    "Hygienic Items",
    "Litters",
    "General & Derma Living",
    "Pet-Tech",
    "AI & Smart Supply"
  ];

  var CAT_I18N = {
    "Vaccines":               { en: "Vaccines",               id: "Vaksin Veteriner" },
    "Diagnostics":            { en: "Diagnostics",            id: "Diagnostik Klinis" },
    "Petfood":                { en: "Petfood",                id: "Pakan Hewan (Petfood)" },
    "Nutrients":              { en: "Nutrients",              id: "Nutrisi & Suplemen" },
    "Hygienic Items":         { en: "Hygienic Items",         id: "Produk Higienitas" },
    "Litters":                { en: "Litters",                id: "Pasir Kucing (Litters)" },
    "General & Derma Living": { en: "General & Derma Living", id: "Grooming Derma & Living" },
    "Pet-Tech":               { en: "Pet-Tech",               id: "Perangkat Pintar Pet-Tech" },
    "AI & Smart Supply":      { en: "AI & Smart Supply",      id: "AI & Rantai Pasok RPF" }
  };

  var SCALE_OPTIONS = [
    { key: "Pallet / Regional Assortment", en: "Pallet / sisMarket Regional Wholesale & RPF", id: "Palet / Grosir Wilayah sisMarket & Kontrak RPF" },
    { key: "FCL Full Container",           en: "FCL Full Container (Direct Export / Regional Master)", id: "Kontainer Penuh FCL (Ekspor Langsung / Master Wilayah)" },
    { key: "Clinic / Store / Salon Starter", en: "Vet Clinic / Pet Shop / Salon Starter + 50g Trial Kit", id: "Paket Awal Klinik / Pet Shop / Salon + Kit Sampel 50g" },
    { key: "Turnkey Korean ODM",           en: "Turnkey Korean Private-Label ODM (50g to 8.5kg)", id: "Produksi Merek Sendiri Turnkey ODM Korea (50g–8.5kg)" },
    { key: "Hybrid Brand + ODM",           en: "Hybrid Deal (Immediate Brand Supply + Custom ODM)", id: "Kontrak Hibrida (Pasokan Brand Langsung + Merek ODM)" },
    { key: "O2O / AI Co-Development",      en: "O2O Reseller / AI Pet-Tech Co-Development", id: "Reseller O2O / Kolaborasi Pengembangan AI Pet-Tech" }
  ];
  var TRACK_OPTIONS = [
    { key: "distribution", en: "B2B Wholesale & Regional Distribution", id: "Distribusi Grosir B2B & Wilayah" },
    { key: "trichannel",   en: "Tri-Channel (Vet Clinic / Pet Shop / Salon)", id: "Tri-Channel (Klinik / Pet Shop / Salon)" },
    { key: "odm",          en: "Turnkey Korean Private-Label ODM", id: "Manufaktur Merek Sendiri (Turnkey ODM Korea)" },
    { key: "hybrid",       en: "Hybrid Deal (Ready Brand + Custom ODM)", id: "Kontrak Hibrida (Distribusi Brand + ODM)" },
    { key: "o2o",          en: "O2O Commerce & sisMarket Group-Buy", id: "Niaga O2O & Group-Buy sisMarket" },
    { key: "franchise",    en: "IruKa Derma-Grooming Academy & Care", id: "Akademi Grooming IruKa & Layanan Terpadu" },
    { key: "techdev",      en: "AI Pet-Tech & Veterinary R&D Co-Dev", id: "Kolaborasi AI Pet-Tech & R&D Veteriner" }
  ];

  var DOSSIER_CHECKS = [
    { key: "twobowl", en: "50g Two-Bowl Palatability & Fecal Rubric Kit", id: "Kit Sampel 50g Uji Makan Two-Bowl & Skor Feses" },
    { key: "coa",     en: "Batch COA (NIR / Mycotoxin / AV-POV) Sample", id: "Contoh COA Batch (NIR / Mikotoksin / AV-POV)" },
    { key: "ra12",    en: "12-Item Regulatory Label & Quarantine Guide", id: "Panduan Audit Label 12 Poin & Karantina Impor" },
    { key: "rpf",     en: "SISTAR Fair 3-Card & 3–6 Mo RPF Margin Sheet", id: "Offer Sheet SISTAR Fair & Rabat RPF 3–6 Bulan" }
  ];

  var state = {
    initialized: false,
    track: "distribution",
    offerNote: "",
    company: "",
    person: "",
    region: "",
    scale: "Pallet / Regional Assortment",
    brands: ["Scarlett the Cat", "Forever-Young Dog"],
    cats: ["Petfood", "Nutrients"],
    dossiers: ["twobowl", "rpf"],
    notes: ""
  };

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) { return getLang() === "id" ? (id || en) : en; }

  function toggleInArray(arr, val) {
    var idx = arr.indexOf(val);
    if (idx === -1) arr.push(val);
    else arr.splice(idx, 1);
  }

  function applyUrlPresetsOnce() {
    if (state.initialized) return;
    state.initialized = true;
    try {
      var qs = new URLSearchParams(window.location.search);
      var tr = (qs.get("track") || "").toLowerCase().trim();
      if (tr) {
        var presets = {
          distribution: { track: "distribution", brands: ["Scarlett the Cat", "Forever-Young Dog", "DAZZLE", "CA KOREA"], cats: ["Petfood", "Nutrients", "Litters"], dossiers: ["rpf", "coa"] },
          trichannel:   { track: "trichannel",   brands: ["Scarlett the Cat", "Forever-Young Dog", "SISTAR Clinical Edition", "SISTAR Botanical Edition"], cats: ["Petfood", "Nutrients", "Vaccines", "Diagnostics"], dossiers: ["twobowl", "rpf"] },
          odm:          { track: "odm",          brands: ["Scarlett the Cat", "Forever-Young Dog", "N.B.S. (Nutri Balance System)"], cats: ["Petfood", "Nutrients"], dossiers: ["twobowl", "coa", "ra12"] },
          o2o:          { track: "o2o",          brands: ["Scarlett the Cat", "Forever-Young Dog", "DAZZLE"], cats: ["Petfood", "Litters", "AI & Smart Supply"], dossiers: ["twobowl", "rpf"] },
          franchise:    { track: "franchise",    brands: ["IruKa is Back", "SISTAR Botanical Edition", "SISTAR Ayurvedic Therapy"], cats: ["General & Derma Living", "Hygienic Items", "Petfood"], dossiers: ["twobowl"] },
          techdev:      { track: "techdev",      brands: ["N.B.S. (Nutri Balance System)", "SISTAR Clinical Edition"], cats: ["Pet-Tech", "AI & Smart Supply", "Diagnostics"], dossiers: ["coa"] }
        };
        if (presets[tr]) {
          state.track    = presets[tr].track;
          state.brands   = presets[tr].brands.slice();
          state.cats     = presets[tr].cats.slice();
          state.dossiers = presets[tr].dossiers.slice();
        }
      }

      var catParam = qs.get("cat");
      if (catParam) {
        var splitCats = catParam.split(",");
        var matchedCats = [];
        for (var i = 0; i < splitCats.length; i++) {
          var needle = splitCats[i].trim().toLowerCase();
          if (!needle) continue;
          for (var c = 0; c < CATS_9.length; c++) {
            if (CATS_9[c].toLowerCase().indexOf(needle) !== -1 || needle.indexOf(CATS_9[c].toLowerCase()) !== -1) {
              if (matchedCats.indexOf(CATS_9[c]) === -1) matchedCats.push(CATS_9[c]);
            }
          }
        }
        if (matchedCats.length > 0) state.cats = matchedCats;
      }

      var offerParam = qs.get("offer");
      if (offerParam) {
        state.offerNote = offerParam.trim();
        if (state.dossiers.indexOf("rpf") === -1) state.dossiers.push("rpf");
      }

      var brandParam = qs.get("brand");
      if (brandParam) {
        for (var b = 0; b < BRANDS_9.length; b++) {
          if (BRANDS_9[b].toLowerCase().indexOf(brandParam.toLowerCase()) !== -1) {
            state.brands = [BRANDS_9[b]];
            break;
          }
        }
      }
    } catch (e) {}
  }

  function buildBriefText() {
    var trackObj = TRACK_OPTIONS[0];
    for (var i = 0; i < TRACK_OPTIONS.length; i++) {
      if (TRACK_OPTIONS[i].key === state.track) { trackObj = TRACK_OPTIONS[i]; break; }
    }

    var dossierNames = [];
    for (var d = 0; d < DOSSIER_CHECKS.length; d++) {
      if (state.dossiers.indexOf(DOSSIER_CHECKS[d].key) !== -1) {
        dossierNames.push(tx(DOSSIER_CHECKS[d].en, DOSSIER_CHECKS[d].id));
      }
    }

    var lines = [
      tx("[sisPet Inc. & PT. SISTAR Indonesia — B2B / ODM Partnership Brief]", "[sisPet Inc. & PT. SISTAR Indonesia — Ringkasan Permintaan Kemitraan B2B / ODM]"),
      "• " + tx("Track: ", "Jalur: ") + tx(trackObj.en, trackObj.id),
      state.offerNote ? ("• " + tx("Selected Proposal: ", "Program Proposal: ") + state.offerNote) : null,
      "• " + tx("Organization: ", "Perusahaan / Klinik: ") + (state.company || tx("(To advise)", "(Akan diinformasikan)")),
      "• " + tx("Contact & City/Country: ", "Kontak & Kota/Negara: ") + (state.person || "-") + " / " + (state.region || "-"),
      "• " + tx("Target Order Structure: ", "Skala Transaksi: ") + (function(){ for (var si=0; si<SCALE_OPTIONS.length; si++) { if (SCALE_OPTIONS[si].key === state.scale) return tx(SCALE_OPTIONS[si].en, SCALE_OPTIONS[si].id); } return state.scale; })(),
      "• " + tx("Brands of Interest: ", "Brand Pilihan: ") + (state.brands.length ? state.brands.join(", ") : tx("Open Consultation", "Konsultasi Terbuka")),
      "• " + tx("Healthcare Categories: ", "Kategori Produk: ") + (state.cats.length ? state.cats.map(function(ck){ return CAT_I18N[ck] ? tx(CAT_I18N[ck].en, CAT_I18N[ck].id) : ck; }).join(", ") : tx("Full Portfolio", "Portofolio Lengkap")),
      "• " + tx("Requested Scientific / RA Dossiers: ", "Dokumen Teknis & Sampel: ") + (dossierNames.length ? dossierNames.join("; ") : "-"),
      state.notes ? ("• " + tx("Notes: ", "Catatan Tambahan: ") + state.notes) : null
    ];

    var out = [];
    for (var k = 0; k < lines.length; k++) {
      if (lines[k]) out.push(lines[k]);
    }
    return out.join("\n");
  }

  function updateDispatchBindings(app) {
    var brief = buildBriefText();
    var pre = app.querySelector("#ct8-brief-pre");
    if (pre) pre.textContent = brief;

    var waMainEl = app.querySelector("#ct8-send-wa-main");
    if (waMainEl) {
      waMainEl.setAttribute("href", "https://wa.me/" + WA_MAIN.intl + "?text=" + encodeURIComponent(brief));
    }

    var waSubEl = app.querySelector("#ct8-send-wa-sub");
    if (waSubEl) {
      waSubEl.setAttribute("href", "https://wa.me/" + WA_SUB.intl + "?text=" + encodeURIComponent(brief));
    }

    var mailEl = app.querySelector("#ct8-send-email");
    if (mailEl) {
      var subj = "[sisPet B2B/ODM] " + (state.company || "Partner Inquiry") + " — " + state.track.toUpperCase();
      mailEl.setAttribute("href", "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(brief));
    }
  }

  function renderCleanContactPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app") || document.querySelector("main");
    if (!app) return;

    applyUrlPresetsOnce();
    rendering = true;
    try {
      var trackOptsHtml = TRACK_OPTIONS.map(function (t) {
        return '<option value="' + t.key + '"' + (state.track === t.key ? ' selected' : '') + '>' + tx(t.en, t.id) + '</option>';
      }).join("");

      var scaleOptsHtml = SCALE_OPTIONS.map(function (sc) { return '<option value="' + sc.key + '"' + (state.scale === sc.key ? ' selected' : '') + '>' + tx(sc.en, sc.id) + '</option>'; }).join("");

      var brandChipsHtml = BRANDS_9.map(function (b) {
        var on = state.brands.indexOf(b) !== -1;
        return '<button type="button" class="ct8-chip' + (on ? ' is-on' : '') + '" data-ct8-brand="' + b + '">' + b + '</button>';
      }).join("");

      var catChipsHtml = CATS_9.map(function (c) {
        var on = state.cats.indexOf(c) !== -1;
        var lbl = CAT_I18N[c] ? tx(CAT_I18N[c].en, CAT_I18N[c].id) : c; return '<button type="button" class="ct8-chip' + (on ? ' is-on' : '') + '" data-ct8-cat="' + c + '">' + lbl + '</button>';
      }).join("");

      var dossierChipsHtml = DOSSIER_CHECKS.map(function (d) {
        var on = state.dossiers.indexOf(d.key) !== -1;
        return '<button type="button" class="ct8-chip' + (on ? ' is-on' : '') + '" data-ct8-dossier="' + d.key + '">' + tx(d.en, d.id) + '</button>';
      }).join("");

      /* 5 Dedicated Operational & Scientific Desks (Images 02 ~ 06) */
      var desksData = [
        {
          img: "contact-02-commercial-petbiz.jpg",
          stepEn: "DESK 01 · COMMERCIAL PET BIZ & ASSORTMENT ARCHITECTURE",
          stepId: "MEJA 01 · COMMERCIAL PET BIZ & ARSITEKTUR KURASI PRODUK",
          titleEn: "Wholesale Margin Protection, Territory Assortment & ME Calorie Matching",
          titleId: "Proteksi Margin Grosir, Kurasi Wilayah & Penyesuaian Kepadatan Kalori ME",
          descEn: "Structures B2B wholesale price tiers, regional distribution scopes, and SISTAR Fair 3-Card terms for importers, provincial sub-distributors, and multi-store pet retail chains.",
          descId: "Menyusun jenjang harga grosir B2B, cakupan distribusi wilayah, serta program SISTAR Fair 3-Card bagi importir, sub-distributor provinsi, dan jaringan pet shop.",
          protoEn: "Nutritional Assortment Protocol: Matches Metabolizable Energy (ME, kcal/kg) profiles, kibble die sizes (5.0mm–13.0mm), and 50g-to-8.5kg bag ratios to local breed demographics and store turnover speed.",
          protoId: "Protokol Kurasi Nutrisi: Menyelaraskan kepadatan Energi Metabolis (ME, kcal/kg), ukuran kibble (5.0mm–13.0mm), serta rasio kemasan 50g hingga 8.5kg dengan profil ras lokal dan kecepatan putar rak."
        },
        {
          img: "contact-03-team-iruka-salon-vet.jpg",
          stepEn: "DESK 02 · TEAM IRUKA — CLINIC, DERMA SALON & ACADEMY DESK",
          stepId: "MEJA 02 · TEAM IRUKA — KLINIK, SALON DERMA & AKADEMI EDUSIS",
          titleEn: "Vet Corner Adjunct Counseling & pH-Buffered Derma-Grooming Workflows",
          titleId: "Konseling Nutrisi Vet Corner & Standar Grooming Dermatologis Sesuai pH",
          descEn: "Supports veterinary clinics, therapeutic grooming salons, and EduSis academy partners with condition-coded VadeMecum sheets, 50g post-grooming trial kits, and staff certification.",
          descId: "Mendukung klinik dokter hewan, salon grooming terapeutik, dan mitra akademi EduSis melalui panduan klinis VadeMecum, kit sampel 50g pasca-mandi, serta pelatihan staf.",
          protoEn: "Clinical & Derma Protocol: Pairs internal urinary pH (~6.2–6.5), controlled senior phosphorus (~0.65%), and hydrolyzed gut diets with Botanical/Ayurvedic topical care buffered to companion epidermal pH (~6.5–7.5).",
          protoId: "Protokol Klinis & Derma: Memadukan diet kontrol pH kemih (~6.2–6.5), rendah fosfor senior (~0.65%), dan pencernaan sensitif dengan terapi sampo Botanical/Ayurvedic sesuai pH kulit hewan (~6.5–7.5)."
        },
        {
          img: "contact-04-team-online-ai.jpg",
          stepEn: "DESK 03 · TEAM ONLINE, O2O PLATFORMS & AI PET-TECH",
          stepId: "MEJA 03 · TEAM ONLINE, PLATFORM O2O & AI PET-TECH",
          titleEn: "Connected O2O Commerce (sisMarket.id · sisCart · sisTV) & Biometric IoT",
          titleId: "Integrasi Niaga O2O (sisMarket.id · sisCart · sisTV) & Telemetri IoT",
          descEn: "Coordinates non-dumping digital reseller onboarding, local shop pickup via sisCart, creator live-commerce on mall.sisTV.id, and smart feeding/hydration hardware or AI triage co-development.",
          descId: "Mengelola kemitraan reseller digital tanpa perang harga, fitur ambil di toko lokal via sisCart, live-commerce mall.sisTV.id, serta kolaborasi perangkat pintar IoT dan AI.",
          protoEn: "Telemetry & Conversion Protocol: Connects gram-accurate portioning, voluntary feline hydration logs, and 7-day digestive transition guides to authorized partner replenishment.",
          protoId: "Protokol Telemetri & Konversi: Menghubungkan pencatatan porsi presisi gram, pemantauan hidrasi harian, dan panduan transisi cerna 7 hari langsung ke jaringan stok mitra resmi."
        },
        {
          img: "contact-05-team-ra-coa-dossier.jpg",
          stepEn: "DESK 04 · TEAM RA — REGULATORY AFFAIRS & ANALYTICAL DOSSIERS",
          stepId: "MEJA 04 · TEAM RA — REGULASI EKSPOR-IMPOR & DOKUMEN ANALITIK",
          titleEn: "Batch COA Verification, 12-Item Nutritional Label Audits & Quarantine Licensing",
          titleId: "Verifikasi COA Batch, Audit Label Nutrisi 12 Poin & Perizinan Karantina",
          descEn: "Manages cross-border export-import documentation between Korean HACCP/ISO 9001 plants and destination regulatory authorities, including Korean MAFRA Veterinary Health Certificates and local feed/biologics registration.",
          descId: "Menangani dokumen kepatuhan lintas negara antara pabrik HACCP/ISO 9001 Korea dan otoritas negara tujuan, mencakup Sertifikat Kesehatan Karantina MAFRA Korea serta registrasi izin edar impor.",
          protoEn: "Analytical Dossier Protocol: Prepares AAFCO/FEDIAF guaranteed analysis sheets, amino-acid & EPA/DHA profiles, NIR proximate logs, 3-panel mycotoxin & Salmonella-negative COAs, and AV/POV lipid stability records.",
          protoId: "Protokol Dokumen Analitik: Menyiapkan lembar analisis nutrisi AAFCO/FEDIAF, profil asam amino & EPA/DHA, hasil uji NIR, COA bebas Salmonella & 3-panel mikotoksin, serta catatan kesegaran lemak AV/POV."
        },
        {
          img: "contact-06-team-scm-rpf-logistics.jpg",
          stepEn: "DESK 05 · TEAM CS & SCM — RPF FORECASTING & COLD-CHAIN LOGISTICS",
          stepId: "MEJA 05 · TEAM CS & SCM — PERENCANAAN RPF & LOGISTIK RANTAI DINGIN",
          titleEn: "3–6 Month Rolling Forecast (RPF) Scheduling, Aw < 0.60 & 2°C–8°C Custody",
          titleId: "Penjadwalan RPF 3–6 Bulan, Proteksi Aw < 0.60 & Rantai Dingin 2°C–8°C",
          descEn: "Aligns monthly Korean extrusion and packaging slots with regional warehouse buffers, scheduled zone deliveries, and SISTAR Fair 6-month slow-SKU rotation support.",
          descId: "Menyelaraskan slot ekstrusi dan pengemasan bulanan di Korea dengan stok penyangga wilayah, pengiriman zona terjadwal, serta dukungan rotasi stok 6 bulan SISTAR Fair.",
          protoEn: "Thermodynamic Custody Protocol: Separates dry high-barrier NO AIR-HOLE nutrition cargo (dried to typical Aw < 0.60) from temperature-logged 2°C–8°C vaccine and POC diagnostic cold-chain shipments.",
          protoId: "Protokol Termodinamika Logistik: Memisahkan kargo pakan kering berlapis kedap NO AIR-HOLE (aktivitas air umumnya Aw < 0.60) dari pengiriman rantai dingin terpantau 2°C–8°C untuk vaksin dan kit diagnostik."
        }
      ];

      var desksHtml = desksData.map(function (d) {
        return (
          '<article class="ct8-desk-row">' +
            '<div class="ct8-desk-photo">' +
              '<img src="' + IMG_BASE + d.img + VER_TAG + '" alt="' + d.titleEn + '" loading="lazy">' +
            '</div>' +
            '<div class="ct8-desk-body">' +
              '<span class="ct8-desk-step">' + tx(d.stepEn, d.stepId) + '</span>' +
              '<h3>' + tx(d.titleEn, d.titleId) + '</h3>' +
              '<p>' + tx(d.descEn, d.descId) + '</p>' +
              '<div class="ct8-protocol-box"><p>' + tx(d.protoEn, d.protoId) + '</p></div>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      /* 3 Pre-Contract Scientific & Regional Onboarding Cards (Images 07 ~ 09) */
      var onboardHtml = [
        {
          img: "contact-07-sample-twobowl-kit.jpg",
          tagEn: "STEP 01 · SENSORY & DIGESTIVE EVALUATION",
          tagId: "TAHAP 01 · EVALUASI PALATABILITAS & CERNA",
          titleEn: "50g Foil Trial Kit & Two-Bowl Stool Rubric",
          titleId: "Kit Uji Sachet 50g & Rubrik Feses Two-Bowl",
          descEn: "Qualified B2B buyers and ODM partners can request nitrogen-flushed 50g evaluation sachets and target kibble geometries to verify voluntary first-choice intake and Grade 2.0–2.5 stool firmness prior to contract commitment.",
          descId: "Calon mitra B2B dan ODM terverifikasi dapat meminta paket sampel 50g kedap oksigen beserta ukuran kibble sasaran untuk menguji nafsu makan Two-Bowl dan kepadatan feses Grade 2.0–2.5 sebelum kontrak."
        },
        {
          img: "contact-08-quarantine-coldchain.jpg",
          tagEn: "STEP 02 · EXPORT QA & COLD-CHAIN GATE",
          tagId: "TAHAP 02 · DOKUMEN QA & RANTAI DINGIN",
          titleEn: "Test-and-Hold COA & Monitored Biologics Transit",
          titleId: "Rilis COA Test-and-Hold & Rantai Dingin Terpantau",
          descEn: "Team RA shares representative batch Certificates of Analysis, 12-item compliant label templates, Korean MAFRA quarantine workflows, and 2°C–8°C biologics handling specifications matched to your product scope.",
          descId: "Team RA menyiapkan contoh COA batch, templat kepatuhan label 12 poin, alur sertifikat karantina MAFRA Korea, serta standar penanganan rantai dingin 2°C–8°C sesuai cakupan produk Anda."
        },
        {
          img: "contact-09-indonesia-regional-hub.jpg",
          tagEn: "STEP 03 · REGIONAL CORRIDOR ACTIVATION",
          tagId: "TAHAP 03 · AKTIVASI JARINGAN DISTRIBUSI",
          titleEn: "Indonesia Nationwide & Cross-Border Supply",
          titleId: "Distribusi Nasional Indonesia & Lintas Negara",
          descEn: "PT. SISTAR Indonesia coordinates regional supply across Jabodetabek, Bandung, Semarang, Surabaya, Medan, Bali, and Sulawesi alongside direct FOB/CIF Korean container dispatches for international ODM clients.",
          descId: "PT. SISTAR Indonesia mengoordinasikan pasokan wilayah Jabodetabek, Bandung, Semarang, Surabaya, Medan, Bali, dan Sulawesi di samping pengapalan kontainer FOB/CIF langsung dari Korea bagi klien internasional."
        }
      ].map(function (c) {
        return (
          '<article class="ct8-onboard-card">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="ct8-onboard-body">' +
              '<span class="ct8-desk-step">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      app.innerHTML =
        /* 1. Bright Sky-Blue Hero + Pure 21:9 Partnership & R&D Lounge Panorama (Image 01) */
        '<section class="ct8-hero" data-c8-mounted="1">' +
          '<div class="corp-container">' +
            '<div class="ct8-hero-head">' +
              '<div>' +
                '<span class="ct8-eyebrow">' + tx("CONTACT & SMART PARTNERSHIP DESK · SISPET INC. & PT. SISTAR INDONESIA", "MEJA KONTAK & KEMITRAAN B2B · SISPET INC. & PT. SISTAR INDONESIA") + '</span>' +
                '<h1>' + tx("Direct B2B, Clinical Supply & Korean ODM Consultation.", "Konsultasi Langsung Distribusi B2B, Pasokan Klinis & ODM Korea.") + '</h1>' +
                '<p>' +
                  tx(
                    "Configure your wholesale assortment, clinical/salon supply scope, or custom Korean private-label ODM brief below—routed directly to our five specialized commercial, veterinary, regulatory, and logistics desks.",
                    "Susun kebutuhan kurasi grosir, pasokan klinik/salon, atau proyek merek eksklusif (ODM) Korea Anda di bawah ini—terhubung langsung dengan lima tim spesialis komersial, veteriner, regulasi, dan logistik kami."
                  ) +
                '</p>' +
              '</div>' +
              '<div>' +
                '<a class="corp-btn corp-btn-primary" href="#ct8-builder">' + tx("Configure Partnership Brief ↓", "Susun Ringkasan Proposal ↓") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="ct8-panorama">' +
              '<img src="' + IMG_BASE + 'contact-01-concierge-hero.jpg' + VER_TAG + '" alt="sisPet B2B Partnership Concierge Lounge and Veterinary Nutrition R&D Suites">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. Spacious 2-Column Concierge Card (Image 10) + Interactive Smart Brief Builder */
        '<section class="ct8-workspace-sec" id="ct8-builder">' +
          '<div class="corp-container">' +
            '<div class="ct8-workspace-grid">' +
              '<aside class="ct8-concierge-card">' +
                '<div class="ct8-concierge-photo">' +
                  '<img src="' + IMG_BASE + 'contact-10-direct-partner-care.jpg' + VER_TAG + '" alt="Minimalist Companion Nutrition Sample Sachets Kibble Bowl and Botanical Dropper">' +
                '</div>' +
                '<span class="ct8-desk-step">' + tx("OFFICIAL CORPORATE CHANNELS", "KANAL KOMUNIKASI RESMI KORPORAT") + '</span>' +
                '<h2>' + tx("One Desk Connecting Korea R&D and Indonesia Execution", "Satu Pintu Menghubungkan R&D Korea dan Eksekusi Indonesia") + '</h2>' +
                '<p>' +
                  tx(
                    "Whether requesting a regional wholesale offer sheet, 50g clinical palatability samples, or a turnkey Korean HACCP private-label quote, your brief is reviewed jointly by our commercial and technical leads.",
                    "Baik untuk permintaan offer sheet grosir wilayah, sampel uji palatabilitas 50g, maupun penawaran produksi merek sendiri (ODM) pabrik HACCP Korea, permohonan Anda ditinjau terpadu oleh tim komersial dan teknis kami."
                  ) +
                '</p>' +
                '<div class="ct8-direct-list">' +
                  '<div class="ct8-direct-item">' +
                    '<small>' + tx("PRIMARY B2B & ODM WHATSAPP DESK", "WHATSAPP UTAMA B2B & ODM") + '</small>' +
                    '<a href="https://wa.me/' + WA_MAIN.intl + '" target="_blank" rel="noopener">' + WA_MAIN.display + ' ↗</a>' +
                  '</div>' +
                  '<div class="ct8-direct-item">' +
                    '<small>' + tx("SECONDARY PARTNER SUPPORT LINE", "LINI DUKUNGAN MITRA KEDUA") + '</small>' +
                    '<a href="https://wa.me/' + WA_SUB.intl + '" target="_blank" rel="noopener">' + WA_SUB.display + ' ↗</a>' +
                  '</div>' +
                  '<div class="ct8-direct-item">' +
                    '<small>' + tx("OFFICIAL PROCUREMENT & ODM EMAIL", "EMAIL RESMI PENGADAAN & ODM") + '</small>' +
                    '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>' +
                  '</div>' +
                  '<div class="ct8-direct-item">' +
                    '<small>' + tx("OPERATING ENTITIES", "ENTITAS OPERASIONAL") + '</small>' +
                    '<strong>sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia</strong>' +
                  '</div>' +
                '</div>' +
              '</aside>' +

              '<div class="ct8-builder-card">' +
                '<span class="ct8-desk-step">' + tx("SMART B2B · PROCUREMENT · ODM BRIEF BUILDER", "PENYUSUN PROPOSAL PINTAR B2B · PENGADAAN · ODM") + '</span>' +
                '<h2>' + tx("Build & Dispatch Your Structured Inquiry", "Susun & Kirimkan Permintaan Kemitraan Terstruktur") + '</h2>' +
                '<p class="ct8-builder-lead">' +
                  tx(
                    "Selections automatically format a ready-to-send commercial and technical brief. Switching between EN and ID preserves all entries.",
                    "Pilihan Anda secara otomatis membentuk dokumen ringkasan komersial dan teknis siap kirim. Beralih bahasa EN / ID tetap menyimpan seluruh isian Anda."
                  ) +
                '</p>' +

                '<div class="ct8-form-group">' +
                  '<div class="ct8-input-grid">' +
                    '<div>' +
                      '<label class="ct8-label" for="ct8-track">' + tx("1. Partnership Track", "1. Jalur Kemitraan") + '</label>' +
                      '<select id="ct8-track" class="ct8-select">' + trackOptsHtml + '</select>' +
                    '</div>' +
                    '<div>' +
                      '<label class="ct8-label" for="ct8-scale">' + tx("2. Target Order / Program Structure", "2. Skala Pesanan / Struktur Program") + '</label>' +
                      '<select id="ct8-scale" class="ct8-select">' + scaleOptsHtml + '</select>' +
                    '</div>' +
                  '</div>' +
                '</div>' +

                '<div class="ct8-form-group">' +
                  '<div class="ct8-input-grid">' +
                    '<div>' +
                      '<label class="ct8-label" for="ct8-company">' + tx("3. Company / Clinic / Store Name", "3. Nama Perusahaan / Klinik / Toko") + '</label>' +
                      '<input id="ct8-company" type="text" class="ct8-input" placeholder="' + tx("e.g., Prima Vet & Pet Care", "mis. Prima Vet & Pet Care") + '">' +
                    '</div>' +
                    '<div>' +
                      '<label class="ct8-label" for="ct8-person">' + tx("4. Contact Person & Title", "4. Nama Kontak & Jabatan") + '</label>' +
                      '<input id="ct8-person" type="text" class="ct8-input" placeholder="' + tx("e.g., Purchasing Director / Vet Lead", "mis. Direktur Pembelian / Dokter Hewan") + '">' +
                    '</div>' +
                  '</div>' +
                '</div>' +

                '<div class="ct8-form-group">' +
                  '<label class="ct8-label" for="ct8-region">' + tx("5. City, Province & Country (Distribution Territory)", "5. Kota, Provinsi & Negara (Wilayah Distribusi)") + '</label>' +
                  '<input id="ct8-region" type="text" class="ct8-input" placeholder="' + tx("e.g., Jakarta / Surabaya / Bali / ASEAN Export", "mis. Jakarta / Surabaya / Medan / Bali") + '">' +
                '</div>' +

                '<div class="ct8-form-group">' +
                  '<span class="ct8-label">' + tx("6. Brands of Interest (Multi-Select)", "6. Pilihan Brand (Dapat Lebih dari Satu)") + '</span>' +
                  '<div class="ct8-chip-wrap">' + brandChipsHtml + '</div>' +
                '</div>' +

                '<div class="ct8-form-group">' +
                  '<span class="ct8-label">' + tx("7. Product & Clinical Solution Pillars (Multi-Select)", "7. Kategori Produk & Solusi Klinis (Multi-Pilih)") + '</span>' +
                  '<div class="ct8-chip-wrap">' + catChipsHtml + '</div>' +
                '</div>' +

                '<div class="ct8-form-group">' +
                  '<span class="ct8-label">' + tx("8. Scientific, Sampling & Regulatory Dossiers Needed", "8. Dokumen Ilmiah, Sampel Uji & Regulasi yang Dibutuhkan") + '</span>' +
                  '<div class="ct8-chip-wrap">' + dossierChipsHtml + '</div>' +
                '</div>' +

                '<div class="ct8-form-group" style="margin-bottom:0;">' +
                  '<label class="ct8-label" for="ct8-notes">' + tx("9. Target Specifications, Monthly Volume or ODM Notes", "9. Catatan Spesifikasi, Target Volume atau Kebutuhan ODM") + '</label>' +
                  '<textarea id="ct8-notes" class="ct8-textarea" placeholder="' + tx("Share target species, kibble size (5mm–13mm), pack weights (50g–8.5kg), or timeline...", "Tuliskan target hewan, ukuran kibble (5mm–13mm), ukuran kemasan (50g–8.5kg), atau jadwal...") + '"></textarea>' +
                '</div>' +

                '<div class="ct8-preview-box">' +
                  '<div class="ct8-preview-head">' +
                    '<strong>' + tx("GENERATED EXECUTIVE BRIEF PREVIEW", "PRATINJAU DOKUMEN PERMINTAAN KEMITRAAN") + '</strong>' +
                    '<button type="button" class="ct8-copy-btn" id="ct8-copy-btn">' + tx("Copy Brief", "Salin Teks") + '</button>' +
                  '</div>' +
                  '<pre class="ct8-preview-pre" id="ct8-brief-pre"></pre>' +
                '</div>' +

                '<div class="ct8-dispatch-row">' +
                  '<a id="ct8-send-wa-main" class="corp-btn corp-btn-primary" href="#" target="_blank" rel="noopener">' + tx("Send via Official WhatsApp (081 394 411 002) →", "Kirim via WhatsApp Resmi (081 394 411 002) →") + '</a>' +
                  '<a id="ct8-send-email" class="corp-btn corp-btn-outline" href="#">' + tx("Send via Email (sispet@sistarcompany.com) →", "Kirim via Email (sispet@sistarcompany.com) →") + '</a>' +
                  '<a id="ct8-send-wa-sub" class="corp-btn corp-btn-outline" href="#" target="_blank" rel="noopener">' + tx("WhatsApp Line 2 (0857-2218-1825)", "WhatsApp Lini 2 (0857-2218-1825)") + '</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 3. Five Specialized Operational, Nutritional & Regulatory Desks (Pure Photos 02 ~ 06) */
        '<section class="ct8-desks-sec" id="dedicated-desks">' +
          '<div class="corp-container">' +
            '<span class="ct8-eyebrow">' + tx("5 SPECIALIZED COMMERCIAL, CLINICAL & REGULATORY DESKS", "5 TIM SPESIALIS KOMERSIAL, KLINIS & REGULASI") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Domain-Specific Teams Supporting Every Partnership Stage", "Tim Spesialis yang Mendampingi Setiap Tahap Kemitraan") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Inquiries are matched directly with the functional team responsible for nutritional assortment planning, clinical/salon protocols, O2O telemetry, export-import regulatory dossiers, and cold/clean supply execution.",
                "Setiap permohonan ditangani langsung oleh tim fungsional yang membidangi kurasi nutrisi, protokol klinik/salon, ekosistem digital O2O, perizinan regulasi ekspor-impor, serta logistik terjadwal."
              ) +
            '</p>' +
            '<div class="ct8-desk-stack">' + desksHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 4. Three-Step Scientific & Cross-Border Onboarding Workflow (Pure Photos 07 ~ 09) */
        '<section class="ct8-onboard-sec">' +
          '<div class="corp-container">' +
            '<span class="ct8-eyebrow">' + tx("PRE-CONTRACT TECHNICAL & REGIONAL ONBOARDING", "PROSES VERIFIKASI TEKNIS & AKTIVASI DISTRIBUSI") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("From Palatability Sampling to Compliant Regional Delivery", "Dari Uji Sampel Palatabilitas hingga Pengiriman Resmi Terjadwal") +
            '</h2>' +
            '<div class="ct8-onboard-grid">' + onboardHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 5. Clean Desk & Technical Dossier Reference Table */
        '<section class="ct8-matrix-sec">' +
          '<div class="corp-container">' +
            '<span class="ct8-eyebrow">' + tx("TECHNICAL DOSSIER & DESK SUMMARY MATRIX", "RINGKASAN DOKUMEN TEKNIS & MANDAT TIM") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Consultation Deliverables & Quality Documentation Scope", "Cakupan Dokumen Mutu & Layanan Konsultasi Mitra") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Representative deliverables and preparation scopes across our five operational desks; exact regulatory filings, minimum batch runs, and transit schedules vary by product category, order scale, and destination jurisdiction.",
                "Cakupan layanan dan dokumen representatif di lima meja operasional kami; persyaratan registrasi spesifik, skala batch minimum, serta jadwal pengiriman menyesuaikan kategori produk, volume pesanan, dan regulasi wilayah tujuan."
              ) +
            '</p>' +
            '<div class="ct8-table-wrap">' +
              '<table class="ct8-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Dedicated Desk", "Meja Spesialis") + '</th>' +
                  '<th>' + tx("Primary Partner Profile", "Profil Mitra Utama") + '</th>' +
                  '<th>' + tx("Scientific & Technical Deliverable", "Dokumen Ilmiah & Teknis") + '</th>' +
                  '<th>' + tx("Commercial Outcome", "Nilai Kemitraan") + '</th>' +
                '</tr></thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td>1. Commercial Pet Biz</td>' +
                    '<td>' + tx("Importers, Regional Wholesalers & Pet Retail Chains", "Importir, Grosir Provinsi & Jaringan Pet Shop") + '</td>' +
                    '<td>' + tx("ME calorie/format assortment blueprint & SISTAR Fair 3-Card offer sheet", "Peta kurasi kalori ME/ukuran kemasan & offer sheet SISTAR Fair 3-Card") + '</td>' +
                    '<td>' + tx("Protected wholesale margins under Zero Public Price discipline", "Margin grosir terlindungi dengan disiplin Tanpa Harga Publik") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>2. Team Iruka</td>' +
                    '<td>' + tx("Veterinary Clinics, Grooming Spas & EduSis Trainees", "Klinik Dokter Hewan, Salon Grooming & Akademi EduSis") + '</td>' +
                    '<td>' + tx("VadeMecum clinical nutrition sheets, pH 6.5–7.5 derma guides & 50g kits", "Panduan klinis VadeMecum, protokol derma pH 6.5–7.5 & kit sampel 50g") + '</td>' +
                    '<td>' + tx("Converts clinical & grooming consultations into recurring bag sales", "Mengubah konsultasi klinik & salon menjadi penjualan pakan berulang") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>3. Team Online &amp; AI</td>' +
                    '<td>' + tx("O2O Resellers, Creators & Pet-Tech Hardware Partners", "Reseller O2O, Kreator & Mitra Perangkat Pintar Pet-Tech") + '</td>' +
                    '<td>' + tx("sisMarket/sisCart catalog feeds, 7-day transition guides & IoT data specs", "Integrasi katalog sisMarket/sisCart, panduan transisi 7 hari & spesifikasi IoT") + '</td>' +
                    '<td>' + tx("Routes digital pet-parent demand to authorized local partner inventory", "Mengarahkan permintaan digital ke stok mitra resmi di wilayah terkait") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>4. Team RA</td>' +
                    '<td>' + tx("Private-Label ODM Clients & Direct Export Buyers", "Klien Merek Sendiri (ODM) & Pembeli Ekspor Langsung") + '</td>' +
                    '<td>' + tx("Batch COA (NIR, mycotoxin, AV/POV), 12-item label audit & MAFRA health cert", "COA batch (NIR, mikotoksin, AV/POV), audit label 12 poin & sertifikat MAFRA") + '</td>' +
                    '<td>' + tx("Streamlines customs clearance and compliant private-label registration", "Memperlancar kepabeanan resmi serta registrasi izin edar merek ODM") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>5. Team CS &amp; SCM</td>' +
                    '<td>' + tx("RPF Contract Distributors & Vet Biologics Accounts", "Distributor Kontrak RPF & Rumah Sakit Hewan") + '</td>' +
                    '<td>' + tx("3–6 mo RPF schedule, Aw < 0.60 barrier logs & 2°C–8°C cold-chain records", "Jadwal RPF 3–6 bulan, proteksi Aw < 0.60 & catatan rantai dingin 2°C–8°C") + '</td>' +
                    '<td>' + tx("Supports fresh batch turnover, 5–10% RPF rebates & 6-mo stock rotation", "Mendukung kesegaran stok, rabat RPF 5–10% & program rotasi stok 6 bulan") + '</td>' +
                  '</tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';

      /* Restore input values & bind interactive listeners */
      var companyEl = app.querySelector("#ct8-company");
      var personEl  = app.querySelector("#ct8-person");
      var regionEl  = app.querySelector("#ct8-region");
      var notesEl   = app.querySelector("#ct8-notes");
      var trackEl   = app.querySelector("#ct8-track");
      var scaleEl   = app.querySelector("#ct8-scale");

      if (companyEl) {
        companyEl.value = state.company;
        companyEl.addEventListener("input", function () { state.company = companyEl.value; updateDispatchBindings(app); });
      }
      if (personEl) {
        personEl.value = state.person;
        personEl.addEventListener("input", function () { state.person = personEl.value; updateDispatchBindings(app); });
      }
      if (regionEl) {
        regionEl.value = state.region;
        regionEl.addEventListener("input", function () { state.region = regionEl.value; updateDispatchBindings(app); });
      }
      if (notesEl) {
        notesEl.value = state.notes;
        notesEl.addEventListener("input", function () { state.notes = notesEl.value; updateDispatchBindings(app); });
      }
      if (trackEl) {
        trackEl.addEventListener("change", function () { state.track = trackEl.value; updateDispatchBindings(app); });
      }
      if (scaleEl) {
        scaleEl.addEventListener("change", function () { state.scale = scaleEl.value; updateDispatchBindings(app); });
      }

      app.querySelectorAll("[data-ct8-brand]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = btn.getAttribute("data-ct8-brand");
          toggleInArray(state.brands, v);
          btn.classList.toggle("is-on", state.brands.indexOf(v) !== -1);
          updateDispatchBindings(app);
        });
      });

      app.querySelectorAll("[data-ct8-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = btn.getAttribute("data-ct8-cat");
          toggleInArray(state.cats, v);
          btn.classList.toggle("is-on", state.cats.indexOf(v) !== -1);
          updateDispatchBindings(app);
        });
      });

      app.querySelectorAll("[data-ct8-dossier]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = btn.getAttribute("data-ct8-dossier");
          toggleInArray(state.dossiers, v);
          btn.classList.toggle("is-on", state.dossiers.indexOf(v) !== -1);
          updateDispatchBindings(app);
        });
      });

      var copyBtn = app.querySelector("#ct8-copy-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var txt = buildBriefText();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(function () {
              copyBtn.textContent = "✓ " + tx("Copied", "Tersalin");
              setTimeout(function () { copyBtn.textContent = tx("Copy Brief", "Salin Teks"); }, 1800);
            });
          }
        });
      }

      updateDispatchBindings(app);
    } finally {
      rendering = false;
    }
  }

  function initStep8Contact() {
    setTimeout(renderCleanContactPage, 60);

    var app = document.getElementById("corp-app") || document.querySelector("main");
    if (app && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (!rendering && !app.querySelector("[data-c8-mounted='1']")) {
          setTimeout(renderCleanContactPage, 35);
        }
      });
      obs.observe(app, { childList: true });
    }

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderCleanContactPage, 75);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep8Contact);
  } else {
    initStep8Contact();
  }
})();