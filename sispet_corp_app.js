(function () {
  "use strict";
  var D = window.SISPET_CORP_DATA;
  if (!D) return;

  var LANG_KEY = "sispet_corp_lang";
  var lang = "en";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "id" || q === "en") { lang = q; localStorage.setItem(LANG_KEY, q); }
    else if (localStorage.getItem(LANG_KEY) === "id") { lang = "id"; }
  } catch (e) {}

  var bFilter = "all";
  var cFilter = "all";

  function tx(enVal, idVal) { return lang === "id" ? (idVal || enVal) : enVal; }
  function wa(msg) { return "https://wa.me/" + D.meta.whatsappIntl + (msg ? "?text=" + encodeURIComponent(msg) : ""); }

  function renderShell() {
    document.body.classList.add("sispet-corp-body");
    document.documentElement.setAttribute("lang", lang);
    var page = document.body.getAttribute("data-corp-page") || "home";
    var m = D.meta;

    var navs = [
      { id: "home",        href: "./index.html",       en: "Home",             idTxt: "Beranda" },
      { id: "brands",      href: "./brands.html",      en: "Our Brands (8)",   idTxt: "Brand Kami (8)" },
      { id: "solutions",   href: "./solutions.html",   en: "Products & AI",    idTxt: "Produk & AI" },
      { id: "partnership", href: "./partnership.html", en: "B2B & ODM",        idTxt: "Kemitraan B2B & ODM" },
      { id: "about",       href: "./about.html",       en: "20-Yr Milestone",  idTxt: "20 Thn Milestone" },
      { id: "contact",     href: "./contact.html",     en: "Contact",          idTxt: "Kontak" }
    ];

    var navHtml = navs.map(function (n) {
      return '<a href="' + n.href + '"' + (page === n.id ? ' class="is-active"' : '') + '>' + tx(n.en, n.idTxt) + '</a>';
    }).join("");
    var mobHtml = navs.map(function (n) {
      return '<a href="' + n.href + '"><span>' + tx(n.en, n.idTxt) + '</span><span>→</span></a>';
    }).join("");

    var oldH = document.getElementById("corp-unified-header"); if (oldH) oldH.remove();
    var oldD = document.getElementById("corp-mobile-drawer");  if (oldD) oldD.remove();
    var oldF = document.getElementById("corp-unified-footer"); if (oldF) oldF.remove();
    var oldW = document.getElementById("corp-wa-widget");      if (oldW) oldW.remove();

    var hdr = document.createElement("header");
    hdr.id = "corp-unified-header";
    hdr.innerHTML =
      '<div class="corp-topbar"><div class="corp-topbar-inner">' +
        '<div class="corp-top-id"><span class="corp-top-badge">' + tx("20+ YRS PET HEALTHCARE", "20+ THN KESEHATAN HEWAN") + '</span>' +
        '<span class="corp-top-entity">' + m.topIdentity + ' &nbsp;|&nbsp; <span>' + m.indonesiaEntity + '</span></span></div>' +
        '<div class="corp-top-links">' +
          '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a>' +
          '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix</a>' +
          '<a href="' + m.domains.dazzle + '">DAZZLE Portal ↗</a>' +
        '</div>' +
      '</div></div>' +
      '<div class="corp-navbar">' +
        '<a class="corp-logo-link" href="./index.html">' +
          '<span class="corp-logo-main"><span><span class="c-sis">sis</span>Pet Inc.</span><span class="c-sc-pill">*sc- sistar company</span></span>' +
          '<span class="corp-logo-sub">' + m.indonesiaEntity + ' • Global B2B Pet Healthcare, ODM &amp; AI Pet-Tech</span>' +
        '</a>' +
        '<nav class="corp-nav">' + navHtml + '</nav>' +
        '<div class="corp-hdr-actions">' +
          '<div class="corp-lang-toggle">' +
            '<button type="button" class="corp-lang-btn' + (lang === "en" ? " is-active" : "") + '" data-lang="en">EN</button>' +
            '<button type="button" class="corp-lang-btn' + (lang === "id" ? " is-active" : "") + '" data-lang="id">ID</button>' +
          '</div>' +
          '<a class="corp-hdr-cta" href="./contact.html">' + tx("B2B Partner Desk →", "Meja Mitra B2B →") + '</a>' +
          '<button type="button" class="corp-mob-btn" id="corp-mob-btn">☰</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("div");
    drw.id = "corp-mobile-drawer";
    drw.innerHTML = '<nav class="corp-mob-nav">' + mobHtml + '</nav>' +
      '<div class="corp-mob-card"><strong style="color:#FDE68A;">' + m.topIdentity + '</strong><br>' + m.indonesiaEntity +
      '<br><br>WhatsApp: <a href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to discuss a B2B partnership.") + '" target="_blank">' + m.whatsappDisplay + '</a>' +
      '<br>Email: <a href="mailto:' + m.email + '">' + m.email + '</a></div>';
    hdr.insertAdjacentElement("afterend", drw);

    hdr.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.getAttribute("data-lang");
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        boot();
      });
    });
    document.getElementById("corp-mob-btn").addEventListener("click", function () {
      var o = drw.classList.toggle("is-open");
      this.textContent = o ? "✕" : "☰";
    });

    var ftr = document.createElement("footer");
    ftr.id = "corp-unified-footer";
    var bLinks = D.brands.map(function (b) { return '<li><a href="' + b.href + '">' + b.name + '</a></li>'; }).join("");
    ftr.innerHTML =
      '<div class="corp-container"><div class="corp-ftr-grid">' +
        '<div class="corp-ftr-col">' +
          '<div class="corp-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
          '<div class="corp-ftr-sub">' + m.indonesiaEntity + ' • 20 Years Beloved in Pet Healthcare</div>' +
          '<p style="font-size:13.5px;color:#94A3B8;line-height:1.65;">' + tx("Multi-brand pet healthcare supplier, nationwide distributor, turnkey R&D/ODM manufacturer, and AI volume trading group across Korea, Indonesia, and global markets.", "Grup kesehatan hewan multi-brand, distributor nasional, manufaktur R&D/ODM, dan pelopor AI Volume Trading di Korea, Indonesia, dan pasar global.") + '</p>' +
          '<div style="font-size:13px;"><a href="' + m.domains.sistar + '" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="' + m.domains.medix + '" target="_blank" style="color:#7DD3FC;text-decoration:none;font-weight:700;">sistar-medix.sistarcompany.com ↗</a></div>' +
        '</div>' +
        '<div class="corp-ftr-col"><h4>' + tx("SISTAR 8 Brands", "8 Brand SISTAR") + '</h4><ul class="corp-ftr-links">' + bLinks + '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Products & AI Tech", "Produk & Solusi AI") + '</h4><ul class="corp-ftr-links">' +
          '<li><a href="./solutions.html">Vaccines &amp; Diagnostics</a></li>' +
          '<li><a href="./solutions.html">Petfood &amp; Nutrients</a></li>' +
          '<li><a href="./solutions.html">Hygienic Items &amp; Litters</a></li>' +
          '<li><a href="./solutions.html">Grooming &amp; Pet Living</a></li>' +
          '<li><a href="./solutions.html">Pet-Tech &amp; AI Volume Deals</a></li>' +
          '<li><a href="./partnership.html">ODM Manufacturing &amp; R&amp;D</a></li>' +
          '<li><a href="./about.html">20-Year Milestone</a></li>' +
        '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Official B2B Desk", "Kontak Resmi B2B") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to connect with the B2B Partnership Desk.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:700;">💬 WhatsApp: ' + m.whatsappDisplay + '</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + m.email + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + m.email + '</a></p>' +
          '<p style="font-size:12.5px;margin:0;"><a href="' + m.domains.ptSistar + '" target="_blank" style="color:#93C5FD;text-decoration:none;">PT. SISTAR Indonesia Profile ↗</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="corp-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>AI • Pet Tech • Volume-Wise AI Trading • Global Presences • ODM • Shop / Clinic / Salon</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "corp-wa-widget";
    w.innerHTML =
      '<div class="corp-wa-pop"><div class="corp-wa-hdr"><strong>sisPet Inc. • PT. SISTAR Indonesia</strong><span>WhatsApp B2B &amp; Dev: ' + m.whatsappDisplay + '</span></div>' +
      '<div class="corp-wa-body">' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like to inquire about B2B Distribution & Volume-Wise AI Deals.") + '" target="_blank"><div>' + tx("B2B Sales & Volume Deals", "Distribusi B2B & Volume Deal") + '<small>Pet Shop • Vet Clinic • Salon • Wholesale</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like to inquire about ODM Manufacturing & R&D Co-Branding.") + '" target="_blank"><div>' + tx("ODM Manufacturing & R&D", "Manufaktur ODM & R&D") + '<small>Private Label • Formulation • Sourcing</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like to discuss AI / Pet-Tech / Academy Development Partnership.") + '" target="_blank"><div>' + tx("AI / Pet-Tech & Academy Dev", "Kemitraan AI / Pet-Tech & Akademi") + '<small>sisMarket • sisCart • IruKa School</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn">💬 ' + tx("B2B & ODM Desk", "Meja B2B & ODM") + '</button>';
    document.body.appendChild(w);
    document.getElementById("corp-wa-btn").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("is-open"); });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) w.classList.remove("is-open"); });
  }

  function brandCardHtml(b) {
    var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
    return (
      '<article class="corp-card"><div>' +
        '<img class="brand-crest-img" src="' + b.img + '" alt="' + b.name + '">' +
        '<span class="corp-chip is-highlight">' + tx(b.badgeEn, b.badgeId) + '</span>' +
        '<h3>' + b.name + '</h3>' +
        '<div class="corp-brand-tagline">“' + tx(b.tagEn, b.tagId) + '”</div>' +
        '<p>' + tx(b.descEn, b.descId) + '</p>' +
        '<ul class="corp-bullet-list">' + feats + '</ul>' +
      '</div><div class="corp-card-footer">' +
        '<a href="' + b.href + '">' + (b.id === "dazzle" ? tx("Open Live Portal ↗", "Buka Portal DAZZLE ↗") : tx("Brand Dossier", "Profil Brand")) + '</a>' +
        '<a href="' + wa("Hello sisPet Inc., I would like B2B distribution / ODM info for brand: " + b.name) + '" target="_blank">' + tx("B2B Supply →", "Suplai B2B →") + '</a>' +
      '</div></article>'
    );
  }

  function catCardHtml(c) {
    var title = tx(c.en, c.id);
    return (
      '<article class="corp-card"><div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-size:26px;">' + c.icon + '</span><span class="corp-chip">' + c.code + '</span></div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + tx(c.descEn, c.descId) + '</p>' +
      '</div><div>' +
        '<div style="padding:9px 11px;background:var(--corp-bg);border:1px solid var(--corp-border);border-radius:9px;font-family:var(--corp-font-mono);font-size:11px;font-weight:700;color:var(--corp-navy);margin-bottom:12px;">' + tx(c.itemsEn, c.itemsId) + '</div>' +
        '<div class="corp-card-footer"><a href="./solutions.html">' + tx("Specs & Tiers", "Detail Kategori") + '</a>' +
        '<a href="' + wa("Hello sisPet Inc., I would like B2B procurement / ODM terms for: " + title) + '" target="_blank">' + tx("Inquire B2B →", "Tanya B2B →") + '</a></div>' +
      '</div></article>'
    );
  }

  function renderHome(el) {
    var kpis = D.kpis.map(function (k) {
      return '<div class="corp-kpi-item"><div class="corp-kpi-num">' + k.num + '</div><div class="corp-kpi-lbl">' + tx(k.en, k.id) + '</div><div class="corp-kpi-sub">' + tx(k.subEn, k.subId) + '</div></div>';
    }).join("");
    var bGrid = D.brands.filter(function (b) { return bFilter === "all" || b.seg === bFilter; }).map(brandCardHtml).join("");
    var cGrid = D.categories.filter(function (c) { return cFilter === "all" || c.grp === cFilter; }).map(catCardHtml).join("");
    var kfs = D.keyFeatures.map(function (f) {
      return '<div class="dark-bento-card"><span class="corp-kicker-dark" style="margin-bottom:6px;">' + f.tag + '</span><h3>' + tx(f.en, f.id) + '</h3><p>' + tx(f.descEn, f.descId) + '</p></div>';
    }).join("");
    var miles = D.milestones.map(function (ms) {
      return '<div class="corp-mile-card' + (ms.accent ? ' is-accent' : '') + '"><div class="corp-mile-era">' + tx(ms.eraEn, ms.eraId) + '</div><h4>' + tx(ms.en, ms.id) + '</h4><p>' + tx(ms.descEn, ms.descId) + '</p></div>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">✦ SISPET INC., *SC- SISTAR COMPANY • PT. SISTAR INDONESIA</span>' +
          '<h1>' + tx("20 Years Beloved in Pet Healthcare — Scaled by <em>Multi-Brand Supply, ODM &amp; AI Pet-Tech</em>", "20 Tahun Dipercaya di Kesehatan Hewan — Diperkuat <em>Multi-Brand, ODM &amp; AI Pet-Tech</em>") + '</h1>' +
          '<p>' + tx("Modeled on leading US multi-brand pet product manufacturers and one-stop distributors (Central Garden & Pet / Compana Pet Brands reference), sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia unite 8 signature brands, 9 product/AI pillars, turnkey R&D/ODM manufacturing, and volume-wise AI trading for B2B & development partners.", "Mengadopsi arsitektur perusahaan pemilik brand sekaligus distributor one-stop terkemuka AS, sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menyatukan 8 brand unggulan, 9 kategori produk/AI, manufaktur R&D/ODM, dan Volume-Wise AI Trading bagi mitra B2B & pengembangan.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="./partnership.html">' + tx("B2B Sales & Volume Deals →", "Penjualan B2B & Volume Deal →") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./solutions.html">' + tx("9 Product & AI Pillars", "9 Kategori Produk & AI") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to discuss a B2B / ODM partnership.") + '" target="_blank">💬 WhatsApp: ' + D.meta.whatsappDisplay + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<img src="./storage/corp/hero-b2b-architecture.svg" alt="sisPet Architecture" style="width:100%;height:auto;border-radius:12px;margin-bottom:14px;display:block;">' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("TARGET 01 • B2B SALES, PROCUREMENT & DISTRIBUTION", "TARGET 01 • PENJUALAN B2B, PENGADAAN & DISTRIBUSI") + '</span><h3>' + tx("For Distributors, Pet Shops, Vet Clinics & Salons", "Untuk Distributor, Pet Shop, Klinik Hewan & Salon") + '</h3><p>' + tx("Container, pallet & group-buy volume deals on AI commerce (sisMarket) + nationwide tri-channel sell-out kits.", "Transaksi volume kontainer, palet & group-buy AI (sisMarket) + dukungan penjualan toko, klinik & salon.") + '</p></div>' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("TARGET 02 • BUSINESS, ODM & AI TECH DEVELOPMENT", "TARGET 02 • PENGEMBANGAN ODM, R&D & AI PET-TECH") + '</span><h3>' + tx("For ODM Private-Label, R&D & Tech Co-Developers", "Untuk Mitra Manufaktur ODM, R&D & Platform AI") + '</h3><p>' + tx("Backed by our 3-year IT subsidiary and 2-year AI PetTech, Manufacturing & R&D Center (sisLab).", "Didukung perusahaan IT internal (3 tahun) serta Pusat R&D, Manufaktur & AI PetTech (2 tahun).") + '</p></div>' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-kpi-bar"><div class="corp-container"><div class="corp-kpi-grid">' + kpis + '</div></div></section>' +

      '<section class="corp-section"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("OUR BRANDS • SISTAR MULTI-BRAND PORTFOLIO", "PORTOFOLIO 8 BRAND UTAMA SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("Eight Signature Brands Built for <em>B2B Channel Growth</em>", "Delapan Brand Spesialis untuk <em>Pertumbuhan Mitra B2B</em>") + '</h2>' +
        '<p class="corp-sec-desc">' + tx("US brand-house structure crafted for Pet Shops, Veterinary Clinics, Therapeutic Grooming Salons, and Volume Distributors.", "Portofolio multi-brand terstruktur bagi Pet Shop, Klinik Hewan, Salon Grooming Terapeutik, dan Distributor.") + '</p></div>' +
        '<div class="corp-filter-bar">' +
          '<button class="corp-filter-btn' + (bFilter==="all"?" is-active":"") + '" data-bf="all">' + tx("All 8 Brands", "Semua 8 Brand") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="nutrition"?" is-active":"") + '" data-bf="nutrition">' + tx("Pet Nutrition (3)", "Nutrisi (3)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="clinical"?" is-active":"") + '" data-bf="clinical">' + tx("Clinical & N.B.S. (2)", "Klinis & Sains (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="wellness"?" is-active":"") + '" data-bf="wellness">' + tx("Botanical & Ayurvedic (2)", "Botani & Spa (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="ecosystem"?" is-active":"") + '" data-bf="ecosystem">' + tx("IruKa Ecosystem (1)", "Ekosistem IruKa (1)") + '</button>' +
        '</div>' +
        '<div class="corp-grid-4">' + bGrid + '</div>' +
      '</div></section>' +

      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker">' + tx("PRODUCTS & SOLUTIONS • ONE-STOP B2B CATALOG", "9 KATEGORI PRODUK & SOLUSI AI") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("From <em>Vaccines &amp; Diagnostics</em> to Petfood, Litters &amp; AI Tech", "Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood, Pasir &amp; Solusi AI") + '</h2></div>' +
        '<div class="corp-filter-bar">' +
          '<button class="corp-filter-btn' + (cFilter==="all"?" is-active":"") + '" data-cf="all">' + tx("All 9 Pillars", "Semua 9 Kategori") + '</button>' +
          '<button class="corp-filter-btn' + (cFilter==="medical"?" is-active":"") + '" data-cf="medical">' + tx("Vaccines & Diagnostics", "Vaksin & Diagnostik") + '</button>' +
          '<button class="corp-filter-btn' + (cFilter==="nutrition"?" is-active":"") + '" data-cf="nutrition">' + tx("Petfood & Nutrients", "Petfood & Suplemen") + '</button>' +
          '<button class="corp-filter-btn' + (cFilter==="care"?" is-active":"") + '" data-cf="care">' + tx("Hygienic & Litters", "Kebersihan & Pasir") + '</button>' +
          '<button class="corp-filter-btn' + (cFilter==="general"?" is-active":"") + '" data-cf="general">' + tx("Grooming & Living", "Grooming & Umum") + '</button>' +
          '<button class="corp-filter-btn' + (cFilter==="tech"?" is-active":"") + '" data-cf="tech">' + tx("Pet-Tech & AI", "Pet-Tech & AI") + '</button>' +
        '</div>' +
        '<div class="corp-grid-3">' + cGrid + '</div>' +
      '</div></section>' +

      '<section class="corp-section is-dark corp-dark-surface"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker-dark">KEY FEATURES • 6 COMPETITIVE PILLARS</span>' +
        '<h2 class="corp-sec-title" style="color:#FFF !important;">' + tx("AI, Pet-Tech, Volume Trading &amp; <em>Turnkey ODM Infrastructure</em>", "AI, Pet-Tech, Transaksi Volume &amp; <em>Infrastruktur Manufaktur ODM</em>") + '</h2></div>' +
        '<div class="corp-grid-3">' + kfs + '</div>' +
      '</div></section>' +

      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("20-YEAR MILESTONE & CORPORATE ECOSYSTEM", "MILESTONE 20 TAHUN & EKOSISTEM GRUP SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("20 Years Dedicated to Pet Healthcare — <em>United with SISTAR &amp; Medix</em>", "20 Tahun Dedikasi Kesehatan Hewan — <em>Bersinergi dengan SISTAR &amp; Medix</em>") + '</h2></div>' +
        '<div class="corp-timeline" style="margin-bottom:32px;">' + miles + '</div>' +
        '<div class="corp-grid-3">' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">CORPORATE HQ</span><h3>sistarcompany.com</h3><p>' + tx("Parent group ('Makes Meaningful Differences in Life') & PT. SISTAR Indonesia operational headquarters.", "Grup induk perusahaan & kantor pusat operasional PT. SISTAR Indonesia.") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com" target="_blank">Visit sistarcompany.com ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">MEDICAL & DIAGNOSTICS</span><h3>sistar-medix.sistarcompany.com</h3><p>' + tx("Medical & clinical diagnostics sister division powering POC diagnostic & bioscience synergy.", "Divisi medis & diagnostik klinis yang memperkuat sinergi alat uji cepat veteriner.") + '</p></div><div class="corp-card-footer"><a href="https://sistar-medix.sistarcompany.com" target="_blank">Visit sistar-medix ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">SUPER-PREMIUM PORTAL</span><h3>DAZZLE Indonesia (/dazzle/)</h3><p>' + tx("Dedicated showcase for DAZZLE 100% Korean Super-Premium Pet Nutrition (SAJO HACCP, Small Breed 5mm, Pork-Free).", "Portal resmi B2B DAZZLE Super-Premium Korea (SAJO HACCP, Small Breed 5mm, 100% Pork-Free).") + '</p></div><div class="corp-card-footer"><a href="./dazzle/index.html">Open DAZZLE Portal →</a></div></div>' +
        '</div>' +
      '</div></section>';

    el.querySelectorAll("[data-bf]").forEach(function (btn) {
      btn.addEventListener("click", function () { bFilter = btn.getAttribute("data-bf"); renderHome(el); });
    });
    el.querySelectorAll("[data-cf]").forEach(function (btn) {
      btn.addEventListener("click", function () { cFilter = btn.getAttribute("data-cf"); renderHome(el); });
    });
  }

  function renderBrandsPage(el) {
    var rows = D.brands.map(function (b) {
      var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
      var chans = b.channels.map(function (c) { return '<span class="corp-chip" style="margin-right:5px;">' + c + '</span>'; }).join("");
      var extra = b.id === "dazzle" ? '<a class="corp-btn corp-btn-navy" href="./dazzle/index.html">' + tx("Open Live DAZZLE Portal ↗", "Buka Portal DAZZLE ↗") + '</a>' : '<a class="corp-btn corp-btn-outline" href="./contact.html">' + tx("ODM / Territory Inquiry →", "Tanya Wilayah / ODM →") + '</a>';
      return (
        '<article id="' + b.id + '" class="dossier-row">' +
          '<div><img class="brand-crest-img" src="' + b.img + '" alt="' + b.name + '"><div style="margin-top:8px;">' + chans + '</div></div>' +
          '<div><span class="corp-chip is-highlight">' + tx(b.badgeEn, b.badgeId) + '</span>' +
            '<h3 style="font-size:26px;font-weight:800;color:var(--corp-navy);margin:8px 0 4px;">' + b.name + '</h3>' +
            '<div class="corp-brand-tagline" style="font-size:15px;">“' + tx(b.tagEn, b.tagId) + '”</div>' +
            '<p style="font-size:14.8px;color:var(--corp-ink);">' + tx(b.descEn, b.descId) + '</p>' +
            '<ul class="corp-bullet-list">' + feats + '</ul>' +
            '<div class="corp-btn-row" style="margin-top:14px;"><a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc., I would like B2B distribution terms for brand: " + b.name) + '" target="_blank">💬 ' + tx("Request B2B Distribution", "Minta Penawaran B2B") + '</a>' + extra + '</div>' +
          '</div></article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ SISTAR MULTI-BRAND PORTFOLIO (8 CORE BRANDS)</span>' +
        '<h1>' + tx("Eight Specialized Pet Healthcare Brands for <em>B2B Distribution &amp; ODM</em>", "Delapan Brand Kesehatan Hewan untuk <em>Distribusi B2B &amp; ODM</em>") + '</h1>' +
        '<p>' + tx("Structured on US multi-brand supplier/distributor portfolios (Central Garden & Pet / Compana Pet Brands reference) and ready for SISTAR partner customization.", "Mengikuti struktur portofolio perusahaan multi-brand & distributor AS untuk Pet Shop, Klinik Hewan, Salon Grooming, dan Mitra ODM.") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container">' + rows + '</div></section>';
  }

  function renderSolutionsPage(el) {
    var cards = D.categories.map(catCardHtml).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ 9 PRODUCT CATEGORIES, PET-TECH &amp; AI VOLUME TRADING</span>' +
        '<h1>' + tx("One-Stop B2B Supply — From <em>Vaccines &amp; Diagnostics</em> to Petfood &amp; AI Solutions", "Pusat Suplai One-Stop B2B — Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood &amp; Solusi AI") + '</h1>' +
        '<p>' + tx("Consolidate your procurement across clinical biologicals, super-premium petfood, litters, general pet merchandise, smart IoT Pet-Tech, and container/pallet/group-buy Volume Deals on sisMarket AI.", "Pusatkan pengadaan B2B Anda mulai dari vaksin rantai dingin, diagnostik cepat, pakan super-premium, pasir kucing, peralatan salon, hingga Volume AI Trading.") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + cards + '</div></div></section>' +
      '<section class="corp-section is-dark corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">VOLUME-WISE DEAL ON AI COMMERCE / AI TRADING</span>' +
        '<h2 class="corp-sec-title" style="color:#FFF !important;">' + tx("4 Scalable Procurement Tiers via <em>sisMarket AI</em>", "4 Skema Pengadaan Grosir via <em>sisMarket AI</em>") + '</h2>' +
        '<div class="corp-grid-4" style="margin-top:26px;">' +
          '<div class="dark-bento-card"><span class="corp-kicker-dark">TIER 01</span><h3>FCL Container Direct</h3><p>' + tx("20ft/40ft factory-to-warehouse deals for Petfood, Cat Litters & Underpads.", "Kontainer penuh langsung pabrik untuk Pakan, Pasir Kucing & Underpad.") + '</p></div>' +
          '<div class="dark-bento-card"><span class="corp-kicker-dark">TIER 02</span><h3>Pallet &amp; AI Group-Buy</h3><p>' + tx("Regional demand pooling across JKT, BDG, SMR, SBY, MDN, BLI & SLW.", "Konsolidasi palet & pembelian kolektif sub-distributor lintas kota.") + '</p></div>' +
          '<div class="dark-bento-card"><span class="corp-kicker-dark">TIER 03</span><h3>Shop / Clinic / Salon Kit</h3><p>' + tx("Curated starter assortments + 70g trial boxes, VadeMecum, POPs & sisCart.", "Paket siap jual lengkap dengan sampel 70g, POP, VadeMecum & sisCart.") + '</p></div>' +
          '<div class="dark-bento-card"><span class="corp-kicker-dark">TIER 04</span><h3>Zero-Stock &amp; Custom ODM</h3><p>' + tx("Asset-light online reselling (mall.sisTV.id) & turnkey sisLab R&D private label.", "Reseller tanpa stok, live mall selebritas & produksi merek sendiri (ODM).") + '</p></div>' +
        '</div>' +
      '</div></section>';
  }

  function renderPartnershipPage(el) {
    var tracks = [
      ["TRACK 01 • DISTRIBUTION", "Regional Sub-Distribution & Volume AI Deals", "Sub-Distribusi Wilayah & Volume AI Deal", "Territorial wholesale accounts, container/pallet/group-buy tiers on sisMarket, and protected SRP margins.", "Hak distribusi wilayah, skema harga kontainer/palet/group-buy di sisMarket, dan proteksi margin mitra."],
      ["TRACK 02 • TRI-CHANNEL", "Pet Shop • Pet Clinic • Pet Salon Accounts", "Kemitraan Pet Shop • Klinik Hewan • Salon", "70g sample boxes, cold-chain vaccines/diagnostics, Therapeutic Grooming protocols, and sisCart map booking.", "Karton sampel 70g, vaksin/diagnostik klinik, protokol salon Therapeutic Grooming & booking peta sisCart."],
      ["TRACK 03 • ODM & R&D", "Turnkey ODM / OEM Manufacturing (sisLab)", "Manufaktur Private-Label ODM / OEM (sisLab)", "Custom clinical/holistic/Ayurvedic formulations, packaging design, Team RA licensing, and HACCP/GMP production.", "Formulasi khusus di Pusat R&D, desain kemasan, pengurusan izin edar/impor (RA), dan produksi massal."],
      ["TRACK 04 • O2O & LIVE", "Zero-Stock Resellers & Celebrity Malls (sisTV)", "Reseller Tanpa Stok & Live Mall Selebritas", "Dropship fulfillment via sisPet.id / s-Quick and co-branded influencer video commerce on mall.sisTV.id.", "Program tanpa modal stok serta kolaborasi video live-shopping selebritas di mall.sisTV.id."],
      ["TRACK 05 • ACADEMY", "IruKa Grooming School, License & Franchise", "Sekolah Grooming IruKa, Sertifikasi & Waralaba", "Standardized grooming curriculum, EduSis online/Zoom certification, P.I.K. toolkits, and O2O shop/salon franchises.", "Kurikulum grooming standar Korea, sertifikasi EduSis, peralatan P.I.K., dan waralaba salon/toko."],
      ["TRACK 06 • TECH & GLOBAL", "AI / Pet-Tech Co-Dev & Global Principals", "Kolaborasi AI / Pet-Tech & Prinsipal Global", "Joint IoT/app/AI development with our 3-year IT subsidiary or Indonesia market entry for overseas manufacturers.", "Pengembangan bersama aplikasi/IoT/AI atau kemitraan importir-distributor nasional bagi pabrik luar negeri."]
    ].map(function (t) {
      var title = tx(t[1], t[2]);
      return '<div class="corp-card"><div><span class="corp-chip is-highlight">' + t[0] + '</span><h3>' + title + '</h3><p>' + tx(t[3], t[4]) + '</p></div>' +
        '<div class="corp-card-footer"><a href="./contact.html">' + tx("Apply Online →", "Daftar Sekarang →") + '</a><a href="' + wa("Hello sisPet Inc., I would like to apply for: " + title) + '" target="_blank">💬 WhatsApp</a></div></div>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ B2B SALES, PROCUREMENT, ODM &amp; DEVELOPMENT PARTNERSHIPS</span>' +
        '<h1>' + tx("Six Structured Partnership Tracks to Grow with <em>SISTAR</em>", "Enam Jalur Kemitraan Strategis Bersama <em>SISTAR</em>") + '</h1>' +
        '<p>' + tx("Equally dedicated to B2B commercial distribution/procurement partners and ODM/R&D/AI Pet-Tech development partners.", "Dirancang seimbang untuk mitra penjualan/distribusi B2B maupun mitra pengembangan produk ODM & teknologi AI Pet-Tech.") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + tracks + '</div></div></section>';
  }

  function renderAboutPage(el) {
    var miles = D.milestones.map(function (ms) {
      return '<div class="corp-mile-card' + (ms.accent ? ' is-accent' : '') + '"><div class="corp-mile-era">' + tx(ms.eraEn, ms.eraId) + '</div><h4>' + tx(ms.en, ms.id) + '</h4><p>' + tx(ms.descEn, ms.descId) + '</p></div>';
    }).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ 20 YEARS BELOVED • DEDICATED TO PET HEALTHCARE</span>' +
        '<h1>' + tx("Our 20-Year Milestone &amp; <em>SISTAR Corporate Ecosystem</em>", "20 Tahun Milestone Kesehatan Hewan &amp; <em>Ekosistem Grup SISTAR</em>") + '</h1>' +
        '<p>' + tx("From 20 years of nationwide distribution, ODM manufacturing, and online commerce to establishing our dedicated IT company (3 years ago) and launching our AI PetTech, Manufacturing & R&D Center (2 years ago).", "Perjalanan 20 tahun distribusi nasional, manufaktur ODM, dan bisnis online—dipercepat oleh pendirian perusahaan IT (3 tahun lalu) serta peluncuran AI PetTech, Manufaktur & Pusat R&D (2 tahun lalu).") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-timeline" style="margin-bottom:36px;">' + miles + '</div>' +
        '<div class="corp-grid-2">' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">PARENT GROUP &amp; INDONESIA HQ</span><h3>SISTAR Company &amp; PT. SISTAR Indonesia</h3><p>' + tx("Guided by 'Makes Meaningful Differences in Life', operating cross-border healthcare, R&D, Regulatory Affairs (RA), and nationwide Indonesian distribution.", "Menaungi bisnis kesehatan lintas negara, R&D, perizinan regulasi (RA), dan jaringan distribusi nasional di Indonesia.") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">MEDICAL &amp; DIAGNOSTIC DIVISION</span><h3>SISTAR Medix</h3><p>' + tx("Medical devices, clinical analyzers, and diagnostic technology sister division driving synergy with sisPet Veterinary Diagnostics & Clinical Edition.", "Divisi alat kesehatan & diagnostik medis yang memperkuat lini Diagnostik Veteriner dan Clinical Edition sisPet.") + '</p></div><div class="corp-card-footer"><a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a></div></div>' +
        '</div>' +
      '</div></section>';
  }

  function renderContactPage(el) {
    var m = D.meta;
    var bChks = D.brands.map(function (b, i) {
      return '<label class="smart-chk"><input type="checkbox" class="cb-br" value="' + b.name + '"' + (i < 4 ? ' checked' : '') + '><span>' + b.name + '</span></label>';
    }).join("");
    var cChks = D.categories.map(function (c, i) {
      var nm = tx(c.en, c.id);
      return '<label class="smart-chk"><input type="checkbox" class="cb-cat" value="' + nm + '"' + (i === 2 || i === 3 || i === 8 ? ' checked' : '') + '><span>' + c.icon + ' ' + nm + '</span></label>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ OFFICIAL B2B SALES, PROCUREMENT &amp; DEVELOPMENT DESK</span>' +
        '<h1>' + tx("Connect Directly with <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>", "Hubungi Langsung <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>") + '</h1>' +
        '<p>WhatsApp: <strong>' + m.whatsappDisplay + '</strong> &nbsp;|&nbsp; Email: <strong>' + m.email + '</strong></p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="smart-layout">' +
        '<aside class="smart-panel">' +
          '<h3 style="margin-top:0;color:var(--corp-navy);">' + tx("Corporate Contact Registry", "Identitas Resmi Korporasi") + '</h3>' +
          '<p><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p>📱 WhatsApp: <a href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia") + '" target="_blank" style="color:var(--corp-wa);font-weight:800;">' + m.whatsappDisplay + '</a><br>' +
          '✉ Email: <a href="mailto:' + m.email + '" style="color:var(--corp-azure);font-weight:800;">' + m.email + '</a></p>' +
          '<hr style="border:none;border-top:1px solid var(--corp-border);margin:18px 0;">' +
          '<p style="font-size:13.5px;line-height:1.8;"><a href="https://sispet.sistarcompany.com">sispet.sistarcompany.com</a><br>' +
          '<a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><br>' +
          '<a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a><br>' +
          '<a href="./dazzle/index.html">sispet.sistarcompany.com/dazzle ↗</a></p>' +
        '</aside>' +
        '<div class="smart-panel">' +
          '<h3 style="margin-top:0;color:var(--corp-navy);">' + tx("Smart B2B, Procurement &amp; ODM Proposal Builder", "Formulir Pintar Kemitraan B2B, Pengadaan &amp; ODM") + '</h3>' +
          '<div class="smart-field"><label class="lbl">' + tx("1. Partnership Track", "1. Jalur Kemitraan") + '</label>' +
            '<select id="f-track">' +
              '<option>B2B Distribution &amp; Volume-Wise AI Deals</option>' +
              '<option>Pet Shop / Vet Clinic / Pet Salon Supply</option>' +
              '<option>ODM / OEM Private-Label Manufacturing &amp; R&amp;D</option>' +
              '<option>AI / Pet-Tech / O2O Platform &amp; IruKa Academy</option>' +
            '</select></div>' +
          '<div class="corp-grid-2"><div class="smart-field"><label class="lbl">' + tx("2. Company / Store / Clinic Name", "2. Nama Perusahaan / Toko / Klinik") + '</label><input type="text" id="f-comp" placeholder="PT. ... / Clinic / Shop"></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("3. City / Country &amp; Your Contact", "3. Kota / Negara &amp; Kontak Anda") + '</label><input type="text" id="f-loc" placeholder="Jakarta / +62..."></div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("4. Target SISTAR Brands", "4. Pilihan Brand SISTAR") + '</label><div class="smart-chk-grid">' + bChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("5. Target Product &amp; AI Pillars", "5. Pilihan Kategori Produk &amp; AI") + '</label><div class="smart-chk-grid">' + cChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("6. Notes / Target Volume", "6. Catatan Tambahan") + '</label><textarea id="f-note"></textarea></div>' +
          '<pre class="smart-preview" id="f-prev"></pre>' +
          '<div class="corp-btn-row" style="margin-top:0;">' +
            '<button type="button" class="corp-btn corp-btn-wa" id="f-wa">💬 ' + tx("Send via WhatsApp (081 394 411 002)", "Kirim ke WhatsApp (081 394 411 002)") + '</button>' +
            '<button type="button" class="corp-btn corp-btn-primary" id="f-mail">✉ ' + tx("Send via Official Email", "Kirim via Email Resmi") + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';

    function buildMsg() {
      var brs = []; el.querySelectorAll(".cb-br:checked").forEach(function (c) { brs.push(c.value); });
      var cts = []; el.querySelectorAll(".cb-cat:checked").forEach(function (c) { cts.push(c.value); });
      var txt = "[sisPet Inc., *sc- sistar company | PT. SISTAR Indonesia — B2B Proposal]\n" +
        "• Track: " + document.getElementById("f-track").value + "\n" +
        "• Organization: " + (document.getElementById("f-comp").value || "-") + "\n" +
        "• Location/Contact: " + (document.getElementById("f-loc").value || "-") + "\n" +
        "• Brands: " + (brs.join(", ") || "All") + "\n" +
        "• Categories: " + (cts.join(", ") || "All") + "\n" +
        "• Notes: " + (document.getElementById("f-note").value || "-");
      document.getElementById("f-prev").textContent = txt;
      return txt;
    }
    el.querySelectorAll("input, select, textarea").forEach(function (i) {
      i.addEventListener("input", buildMsg); i.addEventListener("change", buildMsg);
    });
    buildMsg();
    document.getElementById("f-wa").addEventListener("click", function () { window.open(wa(buildMsg()), "_blank"); });
    document.getElementById("f-mail").addEventListener("click", function () {
      window.location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("[sisPet Inc. B2B Inquiry]") + "&body=" + encodeURIComponent(buildMsg());
    });
  }

  function boot() {
    renderShell();
    var app = document.getElementById("corp-app");
    if (!app) return;
    var pg = document.body.getAttribute("data-corp-page") || "home";
    if (pg === "home") renderHome(app);
    else if (pg === "brands") renderBrandsPage(app);
    else if (pg === "solutions") renderSolutionsPage(app);
    else if (pg === "partnership") renderPartnershipPage(app);
    else if (pg === "about") renderAboutPage(app);
    else if (pg === "contact") renderContactPage(app);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();