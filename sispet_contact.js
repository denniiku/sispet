/* ==========================================================================
   sispet.sistarcompany.com — Stage 7 Smart B2B & Development Contact Engine
   - Auto-syncs ?track=distribution|trichannel|odm|o2o|franchise|techdev
   - Preserves user inputs across instant EN <-> ID language switches
   - Dispatches structured brief to WhatsApp (081 394 411 002) or Email
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SISPET_CORP_DATA;
  var CORP = window.SISPET_CORP;
  if (!DATA || !CORP) return;

  var formState = {
    initialized: false,
    track: "distribution",
    scaleIdx: 0,
    company: "",
    person: "",
    location: "",
    contactBack: "",
    notes: "",
    brands: ["nbs", "dazzle", "scarlett", "forever-young"],
    cats: ["CAT-03", "CAT-04", "CAT-09"]
  };

  var TRACK_PRESETS = {
    distribution: {
      scaleIdx: 0,
      brands: ["nbs", "dazzle", "scarlett", "forever-young"],
      cats: ["CAT-03", "CAT-05", "CAT-06"]
    },
    trichannel: {
      scaleIdx: 2,
      brands: ["dazzle", "clinical", "ayurvedic", "botanical"],
      cats: ["CAT-01", "CAT-02", "CAT-03", "CAT-07"]
    },
    odm: {
      scaleIdx: 3,
      brands: ["nbs", "botanical", "clinical", "iruka"],
      cats: ["CAT-03", "CAT-04", "CAT-05", "CAT-07"]
    },
    o2o: {
      scaleIdx: 4,
      brands: ["scarlett", "forever-young", "botanical", "iruka"],
      cats: ["CAT-03", "CAT-08", "CAT-09"]
    },
    franchise: {
      scaleIdx: 5,
      brands: ["iruka", "ayurvedic", "botanical"],
      cats: ["CAT-07", "CAT-08", "CAT-09"]
    },
    techdev: {
      scaleIdx: 5,
      brands: ["nbs", "clinical", "iruka"],
      cats: ["CAT-01", "CAT-02", "CAT-09"]
    }
  };

  function initFromQueryOnce() {
    if (formState.initialized) return;
    formState.initialized = true;
    var params = new URLSearchParams(window.location.search);
    var qTrack = (params.get("track") || "").toLowerCase();
    if (TRACK_PRESETS[qTrack]) {
      formState.track = qTrack;
      formState.scaleIdx = TRACK_PRESETS[qTrack].scaleIdx;
      formState.brands = TRACK_PRESETS[qTrack].brands.slice();
      formState.cats = TRACK_PRESETS[qTrack].cats.slice();
    }
  }

  var COPY = {
    en: {
      heroKicker: "OFFICIAL B2B COMMERCIAL, PROCUREMENT & DEVELOPMENT DESK",
      heroTitle: "Connect Directly with <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>",
      heroDesc: "Whether you are opening a regional distribution account, procuring volume-wise AI container/pallet deals, stocking your Pet Shop/Clinic/Salon, or co-developing an ODM brand and AI Pet-Tech project—configure your brief below for immediate executive response.",
      heroBtnWa: "💬 Direct WhatsApp: 081 394 411 002",
      heroBtnMail: "✉ sispet@sistarcompany.com",

      sideCorpTitle: "Corporate & Regional Registry",
      lblTopId: "Top Corporate Host",
      lblIndoHq: "Indonesia Legal Entity",
      lblWa: "Official WhatsApp B2B & ODM Desk",
      lblMail: "Official Corporate Email",
      lblDomains: "Corporate Family & Brand Portals",
      sideTeamsTitle: "5 Specialized B2B Execution Teams",
      teams: [
        ["Commercial Pet Biz Desk", "Regional distribution, volume AI deals, Pet Shops & Vet Clinics."],
        ["Team IruKa & Academy", "Therapeutic Grooming Salons, Grooming School (EduSis) & Franchise."],
        ["sisLab R&D & ODM Desk", "Custom formulations, private-label packaging & manufacturing."],
        ["Team Online, IT & AI", "sisMarket, sisPet/sisMall, sisCart O2O CRM, sisTV & IoT Pet-Tech."],
        ["Team RA & Team CS/SCM", "Export/Import licensing, cold-chain logistics & forecast supply."]
      ],

      formKicker: "SMART PARTNERSHIP & PROCUREMENT PROPOSAL BUILDER",
      formTitle: "Configure Your B2B / ODM Inquiry Brief",
      formSub: "Check your target brands and product pillars—your structured message updates automatically below.",
      lblTrack: "1. Primary Partnership / Inquiry Track",
      tracks: [
        { val: "distribution", text: "B2B Regional Distribution & Volume-Wise AI Deals (Wholesale / Importer)" },
        { val: "trichannel",   text: "Authorized Pet Shop / Veterinary Clinic / Pet Salon Supply" },
        { val: "odm",          text: "ODM / OEM Private-Label Manufacturing & sisLab R&D Co-Brand" },
        { val: "o2o",          text: "Zero-Stock Online Reseller / Influencer & Celebrity Live Mall (sisTV)" },
        { val: "franchise",    text: "IruKa Grooming School, Certification (EduSis) & O2O Franchise" },
        { val: "techdev",      text: "AI / Pet-Tech Co-Development or Global Principal Supply Proposal" }
      ],
      lblScale: "2. Preferred Commercial Scale / Program",
      scales: [
        "FCL Full Container / Principal Direct Contract",
        "Mixed Pallet / Regional Group-Buy (sisMarket.id)",
        "Shop / Clinic / Salon Curated Starter + Sell-Out Kit",
        "Custom ODM / Private-Label R&D Production Run",
        "Asset-Light Zero-Stock O2O / Live Commerce Partnership",
        "Strategic Tech / Academy / Principal Alliance"
      ],
      lblComp: "3. Company / Store / Clinic / Organization Name",
      phComp: "e.g., PT. Mitra Satwa / Happy Vet Clinic / Global Pet Co.",
      lblPerson: "4. Contact Person & Title",
      phPerson: "e.g., Budi Santoso (Director / Procurement Mgr)",
      lblLoc: "5. Country & City / Territory",
      phLoc: "e.g., Jakarta, Surabaya, Bali, Seoul, Singapore...",
      lblBack: "6. Your WhatsApp / Phone or Email",
      phBack: "e.g., +62 812-xxxx-xxxx / buyer@company.com",

      lblBrands: "7. Interested SISTAR Brands (8 Core Portfolio)",
      preAllBrands: "Select All 8 Brands",
      preNutriBrands: "Nutrition Focus",
      preClinicSalon: "Clinic & Salon Focus",
      preClearBrands: "Clear",

      lblCats: "8. Interested Product & AI Solution Categories (9 Pillars)",
      preAllCats: "Select All 9 Pillars",
      preClearCats: "Clear",

      lblNotes: "9. Project Details, Target Volume, or Questions (Optional)",
      phNotes: "Share your current sales channels, target launch timeline, MOQ questions, or ODM concept...",
      prevTitle: "LIVE STRUCTURED EXECUTIVE BRIEF",
      btnWa: "💬 Dispatch via WhatsApp (081 394 411 002)",
      btnMail: "✉ Send via Email (sispet@sistarcompany.com)",
      btnCopy: "📋 Copy",
      copied: "✓ Copied!"
    },

    id: {
      heroKicker: "MEJA RESMI KOMERSIAL B2B, PENGADAAN & PENGEMBANGAN BISNIS",
      heroTitle: "Terhubung Langsung dengan <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>",
      heroDesc: "Baik Anda ingin membuka akun sub-distributor wilayah, pengadaan volume kontainer/palet berbasis AI, suplai Pet Shop/Klinik/Salon, maupun pembuatan merek sendiri (ODM) dan kolaborasi AI Pet-Tech—susun ringkasan kebutuhan Anda di bawah ini untuk respon cepat tim eksekutif kami.",
      heroBtnWa: "💬 WhatsApp Langsung: 081 394 411 002",
      heroBtnMail: "✉ sispet@sistarcompany.com",

      sideCorpTitle: "Identitas Resmi Korporasi",
      lblTopId: "Identitas Utama Korporasi",
      lblIndoHq: "Badan Hukum Resmi Indonesia",
      lblWa: "WhatsApp Resmi B2B & ODM",
      lblMail: "Email Korporasi Resmi",
      lblDomains: "Ekosistem Web Grup SISTAR",
      sideTeamsTitle: "5 Tim Spesialis Pendukung Mitra B2B",
      teams: [
        ["Meja Komersial Pet Biz", "Distribusi wilayah, Volume AI Deal, Pet Shop & Klinik Hewan."],
        ["Tim IruKa & Akademi", "Salon Therapeutic Grooming, Sekolah Grooming (EduSis) & Waralaba."],
        ["Pusat R&D sisLab & ODM", "Formulasi khusus, desain kemasan private-label & pabrikasi."],
        ["Tim Online, IT & AI", "sisMarket, sisPet/sisMall, CRM O2O sisCart, sisTV & IoT Pet-Tech."],
        ["Tim Regulasi (RA) & CS/SCM", "Izin edar/impor, rantai dingin vaksin & manajemen stok/logistik."]
      ],

      formKicker: "FORMULIR PINTAR PROPOSAL KEMITRAAN B2B & ODM",
      formTitle: "Susun Permintaan Kemitraan B2B / ODM Anda",
      formSub: "Centang brand serta kategori produk yang diminati—ringkasan pesan resmi akan terbentuk otomatis di bawah.",
      lblTrack: "1. Jalur Kemitraan Utama",
      tracks: [
        { val: "distribution", text: "Sub-Distribusi Regional B2B & Volume-Wise AI Deal (Grosir / Importir)" },
        { val: "trichannel",   text: "Suplai Resmi Pet Shop / Klinik Hewan / Salon Grooming" },
        { val: "odm",          text: "Manufaktur Private-Label ODM / OEM & Riset R&D sisLab" },
        { val: "o2o",          text: "Reseller Online Tanpa Stok / Kolaborasi Live Mall Selebritas (sisTV)" },
        { val: "franchise",    text: "Sekolah Grooming IruKa, Sertifikasi (EduSis) & Waralaba O2O" },
        { val: "techdev",      text: "Kolaborasi Pengembangan AI / Pet-Tech atau Penawaran Prinsipal Global" }
      ],
      lblScale: "2. Skala Transaksi / Program yang Diinginkan",
      scales: [
        "Kontainer Penuh (FCL) / Kontrak Prinsipal Langsung",
        "Palet Campuran / Group-Buy Regional (sisMarket.id)",
        "Paket Starter Terkurasi Toko / Klinik / Salon + Kit POP",
        "Produksi Khusus ODM / Private-Label R&D",
        "Kemitraan O2O Tanpa Stok (Dropship / Live Commerce)",
        "Aliansi Strategis Teknologi / Akademi / Prinsipal"
      ],
      lblComp: "3. Nama Perusahaan / Toko / Klinik / Institusi",
      phComp: "Contoh: PT. Nusantara Pet / Klinik Hewan Sehat",
      lblPerson: "4. Nama PIC & Jabatan",
      phPerson: "Contoh: drh. Andi / Ibu Sinta (Owner / Purchasing)",
      lblLoc: "5. Negara & Kota / Wilayah Distribusi",
      phLoc: "Contoh: Jakarta, Surabaya, Bandung, Bali, Medan...",
      lblBack: "6. Nomor WhatsApp / Telepon atau Email Anda",
      phBack: "Contoh: 0812-xxxx-xxxx / mitra@perusahaan.com",

      lblBrands: "7. Pilihan Brand SISTAR yang Diminati (8 Brand)",
      preAllBrands: "Pilih Semua 8 Brand",
      preNutriBrands: "Fokus Nutrisi",
      preClinicSalon: "Fokus Klinik & Salon",
      preClearBrands: "Reset",

      lblCats: "8. Pilihan Kategori Produk & Solusi AI (9 Pilar)",
      preAllCats: "Pilih Semua 9 Pilar",
      preClearCats: "Reset",

      lblNotes: "9. Catatan Tambahan, Target Volume, atau Pertanyaan (Opsional)",
      phNotes: "Tuliskan profil kanal penjualan Anda saat ini, rencana jadwal mulai, diskusi MOQ, atau konsep produk ODM...",
      prevTitle: "PRATINJAU PESAN RESMI B2B (OTOMATIS)",
      btnWa: "💬 Kirim ke WhatsApp (081 394 411 002)",
      btnMail: "✉ Kirim via Email (sispet@sistarcompany.com)",
      btnCopy: "📋 Salin",
      copied: "✓ Tersalin!"
    }
  };

  function syncDomToState() {
    var trEl = document.getElementById("ct-track");
    if (!trEl) return;
    formState.track       = trEl.value;
    formState.scaleIdx    = (document.getElementById("ct-scale") || {}).selectedIndex || 0;
    formState.company     = ((document.getElementById("ct-comp") || {}).value || "");
    formState.person      = ((document.getElementById("ct-person") || {}).value || "");
    formState.location    = ((document.getElementById("ct-loc") || {}).value || "");
    formState.contactBack = ((document.getElementById("ct-back") || {}).value || "");
    formState.notes       = ((document.getElementById("ct-notes") || {}).value || "");

    var bArr = [];
    document.querySelectorAll(".ct-brand-cb:checked").forEach(function (cb) {
      bArr.push(cb.getAttribute("data-id"));
    });
    formState.brands = bArr;

    var cArr = [];
    document.querySelectorAll(".ct-cat-cb:checked").forEach(function (cb) {
      cArr.push(cb.getAttribute("data-code"));
    });
    formState.cats = cArr;
  }

  function composeBrief(c) {
    var trackObj = c.tracks.filter(function (t) { return t.val === formState.track; })[0] || c.tracks[0];
    var scaleTxt = c.scales[formState.scaleIdx] || c.scales[0];

    var chosenBrands = DATA.brands.filter(function (b) {
      return formState.brands.indexOf(b.id) !== -1;
    }).map(function (b) { return b.name; });

    var chosenCats = DATA.categories.filter(function (cat) {
      return formState.cats.indexOf(cat.code) !== -1;
    }).map(function (cat) { return CORP.t(cat.name); });

    var lines = [
      "[sisPet Inc., *sc- sistar company | PT. SISTAR Indonesia — B2B & ODM Brief]",
      "• Track: " + trackObj.text,
      "• Commercial Scale: " + scaleTxt,
      "• Organization: " + (formState.company.trim() || "(To be provided)"),
      "• Contact PIC: " + (formState.person.trim() || "-"),
      "• Territory / City: " + (formState.location.trim() || "-"),
      "• Reply Contact: " + (formState.contactBack.trim() || "-"),
      "",
      "[Target SISTAR Brands]",
      "  " + (chosenBrands.length ? chosenBrands.join(" | ") : "Open Multi-Brand Consultation"),
      "",
      "[Target Product & AI Pillars]",
      "  " + (chosenCats.length ? chosenCats.join(" | ") : "Full 9-Pillar Supply & Tech Review")
    ];

    if (formState.notes.trim()) {
      lines.push("");
      lines.push("[Notes] " + formState.notes.trim());
    }

    var text = lines.join("\n");
    var prev = document.getElementById("ct-live-preview");
    if (prev) prev.textContent = text;
    return text;
  }

  function renderPage() {
    initFromQueryOnce();
    var root = document.getElementById("corp-contact-app");
    if (!root) return;

    var lang = CORP.getLang();
    var c = COPY[lang] || COPY.en;
    var m = DATA.meta;

    var teamsHtml = c.teams.map(function (tm) {
      return '<li><strong>' + tm[0] + '</strong>' + tm[1] + '</li>';
    }).join("");

    var trackOptsHtml = c.tracks.map(function (tr) {
      var sel = (tr.val === formState.track) ? " selected" : "";
      return '<option value="' + tr.val + '"' + sel + '>' + tr.text + '</option>';
    }).join("");

    var scaleOptsHtml = c.scales.map(function (sc, idx) {
      var sel = (idx === formState.scaleIdx) ? " selected" : "";
      return '<option value="' + idx + '"' + sel + '>' + sc + '</option>';
    }).join("");

    var brandChecksHtml = DATA.brands.map(function (b) {
      var chk = (formState.brands.indexOf(b.id) !== -1) ? " checked" : "";
      return (
        '<label class="ct-chk-pill">' +
          '<input type="checkbox" class="ct-brand-cb" data-id="' + b.id + '" data-seg="' + b.segment + '"' + chk + '>' +
          '<span>' + b.name + '</span>' +
        '</label>'
      );
    }).join("");

    var catChecksHtml = DATA.categories.map(function (cat) {
      var chk = (formState.cats.indexOf(cat.code) !== -1) ? " checked" : "";
      return (
        '<label class="ct-chk-pill">' +
          '<input type="checkbox" class="ct-cat-cb" data-code="' + cat.code + '"' + chk + '>' +
          '<span>' + cat.icon + ' ' + CORP.t(cat.name) + '</span>' +
        '</label>'
      );
    }).join("");

    root.innerHTML =
      /* 1. HERO */
      '<section class="corp-hero corp-dark-surface">' +
        '<div class="corp-container">' +
          '<div class="corp-hero-grid">' +
            '<div>' +
              '<span class="corp-kicker-dark">✦ ' + c.heroKicker + '</span>' +
              '<h1>' + c.heroTitle + '</h1>' +
              '<p>' + c.heroDesc + '</p>' +
              '<div class="corp-btn-row">' +
                '<a class="corp-btn corp-btn-wa" href="' + CORP.waLink("Hello sisPet Inc. (" + m.indonesiaEntity + "), I would like to discuss a B2B / ODM partnership.") + '" target="_blank" rel="noopener">' + c.heroBtnWa + '</a>' +
                '<a class="corp-btn corp-btn-glass" href="mailto:' + m.email + '">' + c.heroBtnMail + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="corp-dual-panel">' +
              '<img style="width:100%;height:auto;border-radius:12px;display:block;" src="/storage/corp/contact-global-network.svg" alt="sisPet Global and Indonesia Network">' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. SIDEBAR DIRECTORY + SMART PROPOSAL BUILDER */
      '<section class="corp-section">' +
        '<div class="corp-container">' +
          '<div class="ct-layout">' +

            '<aside class="ct-sidebar">' +
              '<div class="ct-info-card">' +
                '<h2>' + c.sideCorpTitle + '</h2>' +
                '<div class="ct-info-row"><small>' + c.lblTopId + '</small><strong>' + m.topIdentity + ' (SISPET Inc.)</strong></div>' +
                '<div class="ct-info-row"><small>' + c.lblIndoHq + '</small><strong>' + m.indonesiaEntity + '</strong></div>' +
                '<div class="ct-info-row"><small>' + c.lblWa + '</small><a class="is-wa" href="' + CORP.waLink("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to connect with the B2B Partnership Desk.") + '" target="_blank" rel="noopener">📱 ' + m.whatsappDisplay + '</a></div>' +
                '<div class="ct-info-row"><small>' + c.lblMail + '</small><a href="mailto:' + m.email + '">✉ ' + m.email + '</a></div>' +
                '<div class="ct-info-row">' +
                  '<small>' + c.lblDomains + '</small>' +
                  '<a href="' + m.domains.sispet + '">sispet.sistarcompany.com</a><br>' +
                  '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com ↗</a><br>' +
                  '<a href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a><br>' +
                  '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix.sistarcompany.com ↗</a><br>' +
                  '<a href="' + m.domains.dazzle + '">sispet.sistarcompany.com/dazzle ↗</a>' +
                '</div>' +
              '</div>' +

              '<div class="ct-info-card">' +
                '<h2>' + c.sideTeamsTitle + '</h2>' +
                '<ul class="ct-teams-list">' + teamsHtml + '</ul>' +
              '</div>' +
            '</aside>' +

            '<div class="ct-builder-card">' +
              '<span class="corp-kicker is-orange">' + c.formKicker + '</span>' +
              '<h2>' + c.formTitle + '</h2>' +
              '<p style="font-size:14px;color:var(--corp-muted);margin:0 0 22px 0;">' + c.formSub + '</p>' +

              '<form id="ct-smart-form" onsubmit="return false;">' +
                '<div class="ct-field">' +
                  '<label class="ct-label" for="ct-track">' + c.lblTrack + '</label>' +
                  '<select id="ct-track">' + trackOptsHtml + '</select>' +
                '</div>' +

                '<div class="ct-field">' +
                  '<label class="ct-label" for="ct-scale">' + c.lblScale + '</label>' +
                  '<select id="ct-scale">' + scaleOptsHtml + '</select>' +
                '</div>' +

                '<div class="ct-form-grid-2">' +
                  '<div class="ct-field">' +
                    '<label class="ct-label" for="ct-comp">' + c.lblComp + '</label>' +
                    '<input type="text" id="ct-comp" placeholder="' + c.phComp + '">' +
                  '</div>' +
                  '<div class="ct-field">' +
                    '<label class="ct-label" for="ct-person">' + c.lblPerson + '</label>' +
                    '<input type="text" id="ct-person" placeholder="' + c.phPerson + '">' +
                  '</div>' +
                '</div>' +

                '<div class="ct-form-grid-2">' +
                  '<div class="ct-field">' +
                    '<label class="ct-label" for="ct-loc">' + c.lblLoc + '</label>' +
                    '<input type="text" id="ct-loc" placeholder="' + c.phLoc + '">' +
                  '</div>' +
                  '<div class="ct-field">' +
                    '<label class="ct-label" for="ct-back">' + c.lblBack + '</label>' +
                    '<input type="text" id="ct-back" placeholder="' + c.phBack + '">' +
                  '</div>' +
                '</div>' +

                '<div class="ct-field">' +
                  '<label class="ct-label">' + c.lblBrands + '</label>' +
                  '<div class="ct-preset-strip">' +
                    '<button type="button" class="ct-preset-btn" data-bpre="all">' + c.preAllBrands + '</button>' +
                    '<button type="button" class="ct-preset-btn" data-bpre="nutri">' + c.preNutriBrands + '</button>' +
                    '<button type="button" class="ct-preset-btn" data-bpre="clin">' + c.preClinicSalon + '</button>' +
                    '<button type="button" class="ct-preset-btn" data-bpre="none" style="background:#F1F5F9;color:#475569;">' + c.preClearBrands + '</button>' +
                  '</div>' +
                  '<div class="ct-check-grid">' + brandChecksHtml + '</div>' +
                '</div>' +

                '<div class="ct-field">' +
                  '<label class="ct-label">' + c.lblCats + '</label>' +
                  '<div class="ct-preset-strip">' +
                    '<button type="button" class="ct-preset-btn" data-cpre="all">' + c.preAllCats + '</button>' +
                    '<button type="button" class="ct-preset-btn" data-cpre="none" style="background:#F1F5F9;color:#475569;">' + c.preClearCats + '</button>' +
                  '</div>' +
                  '<div class="ct-check-grid is-3col">' + catChecksHtml + '</div>' +
                '</div>' +

                '<div class="ct-field">' +
                  '<label class="ct-label" for="ct-notes">' + c.lblNotes + '</label>' +
                  '<textarea id="ct-notes" placeholder="' + c.phNotes + '"></textarea>' +
                '</div>' +

                '<div class="ct-preview-panel">' +
                  '<div class="ct-preview-hdr">' +
                    '<span>✦ ' + c.prevTitle + '</span>' +
                    '<span>sisPet Inc. • PT. SISTAR Indonesia</span>' +
                  '</div>' +
                  '<pre class="ct-preview-text" id="ct-live-preview"></pre>' +
                '</div>' +

                '<div class="ct-dispatch-btns">' +
                  '<button type="button" class="corp-btn corp-btn-wa" id="ct-send-wa">' + c.btnWa + '</button>' +
                  '<button type="button" class="corp-btn corp-btn-primary" id="ct-send-mail">' + c.btnMail + '</button>' +
                  '<button type="button" class="corp-btn corp-btn-navy" id="ct-copy-btn">' + c.btnCopy + '</button>' +
                '</div>' +
              '</form>' +
            '</div>' +

          '</div>' +
        '</div>' +
      '</section>';

    // 기존 입력값 복원
    document.getElementById("ct-comp").value   = formState.company;
    document.getElementById("ct-person").value = formState.person;
    document.getElementById("ct-loc").value    = formState.location;
    document.getElementById("ct-back").value   = formState.contactBack;
    document.getElementById("ct-notes").value  = formState.notes;

    composeBrief(c);
    bindContactEvents(c);
  }

  function bindContactEvents(c) {
    var trEl = document.getElementById("ct-track");
    if (trEl) {
      trEl.addEventListener("change", function () {
        var nextTrack = trEl.value;
        var pre = TRACK_PRESETS[nextTrack];
        if (pre) {
          var scEl = document.getElementById("ct-scale");
          if (scEl) scEl.selectedIndex = pre.scaleIdx;
          document.querySelectorAll(".ct-brand-cb").forEach(function (cb) {
            cb.checked = pre.brands.indexOf(cb.getAttribute("data-id")) !== -1;
          });
          document.querySelectorAll(".ct-cat-cb").forEach(function (cb) {
            cb.checked = pre.cats.indexOf(cb.getAttribute("data-code")) !== -1;
          });
        }
        syncDomToState();
        composeBrief(c);
      });
    }

    ["ct-scale", "ct-comp", "ct-person", "ct-loc", "ct-back", "ct-notes"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", function () { syncDomToState(); composeBrief(c); });
        el.addEventListener("change", function () { syncDomToState(); composeBrief(c); });
      }
    });

    document.querySelectorAll(".ct-brand-cb, .ct-cat-cb").forEach(function (cb) {
      cb.addEventListener("change", function () { syncDomToState(); composeBrief(c); });
    });

    document.querySelectorAll("[data-bpre]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-bpre");
        document.querySelectorAll(".ct-brand-cb").forEach(function (cb) {
          var seg = cb.getAttribute("data-seg");
          if (mode === "all")   cb.checked = true;
          if (mode === "none")  cb.checked = false;
          if (mode === "nutri") cb.checked = (seg === "nutrition");
          if (mode === "clin")  cb.checked = (seg === "clinical" || seg === "wellness" || seg === "ecosystem");
        });
        syncDomToState();
        composeBrief(c);
      });
    });

    document.querySelectorAll("[data-cpre]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-cpre");
        document.querySelectorAll(".ct-cat-cb").forEach(function (cb) {
          cb.checked = (mode === "all");
        });
        syncDomToState();
        composeBrief(c);
      });
    });

    var waBtn = document.getElementById("ct-send-wa");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        syncDomToState();
        window.open(CORP.waLink(composeBrief(c)), "_blank");
      });
    }

    var mailBtn = document.getElementById("ct-send-mail");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        syncDomToState();
        var brief = composeBrief(c);
        var org = formState.company.trim() || "Partner";
        var subj = "[sisPet Inc. B2B / ODM Proposal] " + org;
        window.location.href = "mailto:" + DATA.meta.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(brief);
      });
    }

    var copyBtn = document.getElementById("ct-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        syncDomToState();
        var brief = composeBrief(c);
        var orig = copyBtn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(brief).then(function () {
            copyBtn.textContent = c.copied;
            setTimeout(function () { copyBtn.textContent = orig; }, 2000);
          });
        }
      });
    }
  }

  CORP.onLangChange(function () {
    syncDomToState();
    renderPage();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderPage);
  } else {
    renderPage();
  }
})();