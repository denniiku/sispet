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
  var simIdx  = 0;

  function tx(enVal, idVal) { return lang === "id" ? (idVal || enVal) : enVal; }
  function wa(msg) { return "https://wa.me/" + D.meta.whatsappIntl + (msg ? "?text=" + encodeURIComponent(msg) : ""); }

  /* 6-Tile Visual Ecosystem Lookbook Gallery */
  function buildVisualLookbookSection() {
    var tiles = [
      { img: "./storage/photos/hero-vet-dog.jpg",        tag: "VET CLINICS & HOSPITALS",   en: "Clinical Diagnostics & Cold-Chain Vaccines", id: "Vaksin Rantai Dingin & Diagnostik Klinik", subEn: "Clinical Edition • POC Kits • SISTAR Medix Synergy", subId: "Clinical Edition • Rapid Test • Sinergi SISTAR Medix" },
      { img: "./storage/photos/cat-03-petfood.jpg",      tag: "SUPER-PREMIUM NUTRITION",   en: "Holistic Canine & Feline Culinary Diets",    id: "Nutrisi Super-Premium Anjing & Kucing",     subEn: "Scarlett • Forever Young • N.B.S. • DAZZLE Korea",   subId: "Scarlett • Forever Young • N.B.S. • DAZZLE Korea" },
      { img: "./storage/photos/hero-grooming-spa.jpg",   tag: "THERAPEUTIC PET SALONS",    en: "Ayurvedic & Botanical Spa Grooming",         id: "Spa Salon Ayurveda & Grooming Terapeutik", subEn: "IruKa Grooming School • Pro Tools • Salon Gallons",  subId: "Sekolah Grooming IruKa • Alat Pro • Galon Salon" },
      { img: "./storage/photos/hero-rnd-lab.jpg",        tag: "SISLAB R&D & ODM PLANT",    en: "Turnkey ODM Formulation & Quality QC",       id: "Pusat R&D sisLab & Manufaktur ODM",         subEn: "HACCP / GMP • Accredited COA • Team RA Compliance", subId: "HACCP / GMP • Uji Lab COA • Perizinan Tim RA" },
      { img: "./storage/photos/hero-b2b-warehouse.jpg",  tag: "VOLUME-WISE LOGISTICS",     en: "Container, Pallet & Zone Delivery Hub",      id: "Gudang Kontainer, Palet & Pengiriman Zona", subEn: "6-Month Buy-Back • Free Scheduled RPF Delivery",   subId: "Garansi Buy-Back 6 Bln • Gratis Kirim Rutin RPF" },
      { img: "./storage/photos/kf-01-ai-commerce.jpg",   tag: "AI PET-TECH & O2O SUITE",   en: "sisMarket AI Trading & sisCart CRM",         id: "Perdagangan AI sisMarket & CRM O2O sisCart", subEn: "3-Yr IT Corp • 2-Yr AI PetTech • mall.sisTV.id",    subId: "Perusahaan IT (3Th) • AI PetTech • mall.sisTV.id" }
    ];

    var html = tiles.map(function (t) {
      return (
        '<div class="lookbook-tile">' +
          '<img src="' + t.img + '" alt="' + t.en + '" loading="lazy">' +
          '<div class="lookbook-overlay">' +
            '<small>' + t.tag + '</small>' +
            '<strong>' + tx(t.en, t.id) + '</strong>' +
            '<span>' + tx(t.subEn, t.subId) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    return (
      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker">' + tx("VISUAL ECOSYSTEM • FIELD TO LABORATORY", "EKOSISTEM VISUAL • DARI R&D HINGGA KLINIK & TOKO") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Inside <em>sisPet Inc. &amp; PT. SISTAR Indonesia</em> Operations", "Operasional Terpadu <em>sisPet Inc. &amp; PT. SISTAR Indonesia</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Connecting R&D laboratories, HACCP/ODM manufacturing, nationwide logistics, veterinary hospitals, therapeutic salons, and AI commerce.", "Menghubungkan laboratorium R&D, pabrikasi ODM, logistik nasional, rumah sakit hewan, salon terapeutik, dan perdagangan AI.") + '</p>' +
        '</div>' +
        '<div class="lookbook-grid">' + html + '</div>' +
      '</div></section>'
    );
  }

  /* Reusable SISTAR Fair 3-Card Spotlight (#fair-3-card) with Photo Headers */
  function buildFair3CardSection(showFullLink) {
    var P = D.b2bProposals;
    var fairPhotos = [
      "./storage/photos/brand-dazzle-photo.jpg",
      "./storage/photos/hero-b2b-warehouse.jpg",
      "./storage/photos/hero-b2b-partnership.jpg"
    ];

    var cardsHtml = P.fairCards.map(function (fc, idx) {
      var title = tx(fc.titleEn, fc.titleId);
      var bullets = (lang === "id" ? fc.bulletsId : fc.bulletsEn).map(function (b) { return '<li>' + b + '</li>'; }).join("");
      var claimHref = "./contact.html?offer=" + encodeURIComponent(fc.offerCode);
      var waMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to claim / receive the official Offer Sheet for: " + fc.offerCode;
      var pImg = fairPhotos[idx % fairPhotos.length];

      return (
        '<article class="fair-deal-card' + (fc.featured ? ' is-featured' : '') + '">' +
          '<div>' +
            '<div style="height:142px;margin:-28px -24px 16px -24px;overflow:hidden;border-radius:18px 18px 0 0;border-bottom:1px solid rgba(255,255,255,0.16);">' +
              '<img src="' + pImg + '" alt="' + title + '" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy">' +
            '</div>' +
            '<div class="fair-card-no">' + fc.no + '</div>' +
            '<div class="fair-big-metric"><span>' + fc.metric + '</span></div>' +
            '<div style="font-family:var(--corp-font-mono);font-size:11px;color:#93C5FD;margin-bottom:12px;">' + tx(fc.metricSubEn, fc.metricSubId) + '</div>' +
            '<h3>' + title + '</h3>' +
            '<p>' + tx(fc.descEn, fc.descId) + '</p>' +
            '<ul class="fair-deal-list">' + bullets + '</ul>' +
          '</div>' +
          '<div class="fair-card-btns">' +
            '<a class="corp-btn corp-btn-primary" style="width:100%;" href="' + claimHref + '">' + tx("Claim Offer Package →", "Klaim Paket Ini →") + '</a>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
              '<a class="corp-btn corp-btn-wa" style="min-height:40px;padding:8px 10px;font-size:12px;" href="' + wa(waMsg) + '" target="_blank" rel="noopener">💬 WhatsApp</a>' +
              '<a class="corp-btn corp-btn-glass" style="min-height:40px;padding:8px 10px;font-size:12px;" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">Fair Deck ↗</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var extraBtn = showFullLink
      ? '<a class="corp-btn corp-btn-primary" href="./proposals.html">' + tx("Explore All B2B Proposals →", "Lihat Semua Proposal B2B →") + '</a>'
      : '';

    return (
      '<div id="fair-3-card" class="fair-3card-wrap corp-dark-surface" style="scroll-margin-top:130px;">' +
        '<div class="fair-3card-head">' +
          '<div style="max-width:760px;">' +
            '<span class="corp-kicker-dark">🔥 SISTAR FAIR SPECIAL PROPOSALS • WIN-WIN PARTNER PACKAGES</span>' +
            '<h2 style="font-size:clamp(24px,2.9vw,36px);font-weight:800;margin:0 0 10px 0;color:#FFFFFF !important;">' +
              tx("3 High-Impact Win-Win Deals Engineered to <em>Maximize Partner Profit</em>", "3 Penawaran Win-Win untuk <em>Memaksimalkan Profit Toko &amp; Distribusi</em>") +
            '</h2>' +
            '<p style="margin:0;font-size:14.5px;color:#E2E8F0 !important;">' +
              tx("Synchronized with proposal.sistarcompany.com/sistar-fair/#fair-3-card — combining stacked margins, RPF monthly cashbacks, and 6-month buy-back security.", "Terintegrasi dengan proposal.sistarcompany.com/sistar-fair/#fair-3-card — margin berlapis, cashback RPF bulanan, dan garansi buy-back 6 bulan.") +
            '</p>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
            '<a class="corp-btn corp-btn-glass" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">' + tx("Official SISTAR Fair 3-Card ↗", "Portal Resmi SISTAR Fair ↗") + '</a>' +
            extraBtn +
          '</div>' +
        '</div>' +
        '<div class="fair-3card-grid">' + cardsHtml + '</div>' +
      '</div>'
    );
  }

  function buildSimulatorInner() {
    var P = D.b2bProposals;
    var cur = P.simTiers[simIdx] || P.simTiers[0];
    var tabsHtml = P.simTiers.map(function (st, idx) {
      return (
        '<button type="button" class="mot-tier-btn' + (idx === simIdx ? ' is-active' : '') + '" data-sim-idx="' + idx + '">' +
          '<small>' + st.code + '</small>' +
          '<strong>' + tx(st.nameEn, st.nameId) + '</strong>' +
        '</button>'
      );
    }).join("");

    var perks = (lang === "id" ? cur.perksId : cur.perksEn).map(function (pk) {
      return '<div class="mot-perk-tile"><small>' + pk[0] + '</small><strong>' + pk[1] + '</strong></div>';
    }).join("");

    var tierName = tx(cur.nameEn, cur.nameId);
    var waMsg = "Hello sisPet Inc., I would like to request a customized Proposal & Offer Sheet for: " + tierName;

    return (
      '<div class="mot-tier-tabs" role="tablist">' + tabsHtml + '</div>' +
      '<div class="mot-sim-output">' +
        '<div>' +
          '<span class="corp-kicker is-orange">' + cur.code + '</span>' +
          '<h3 style="font-size:clamp(20px,2.2vw,26px);font-weight:800;color:var(--corp-navy);margin:6px 0 10px;">' + tx(cur.headlineEn, cur.headlineId) + '</h3>' +
          '<p style="font-size:14.5px;color:var(--corp-muted);line-height:1.68;margin:0 0 22px 0;">' + tx(cur.descEn, cur.descId) + '</p>' +
          '<div class="corp-btn-row" style="margin-top:0;">' +
            '<a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent(tierName) + '">' + tx("Configure Custom Proposal →", "Susun Proposal Kustom →") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa(waMsg) + '" target="_blank" rel="noopener">💬 ' + tx("Instant WhatsApp Offer", "Minta Offer Sheet via WA") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="mot-perk-grid">' + perks + '</div>' +
      '</div>'
    );
  }

  function bindSimulatorEvents(container) {
    container.querySelectorAll("[data-sim-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        simIdx = parseInt(btn.getAttribute("data-sim-idx"), 10) || 0;
        var simBox = document.getElementById("b2b-sim-mount");
        if (simBox) {
          simBox.innerHTML = buildSimulatorInner();
          bindSimulatorEvents(simBox);
        }
      });
    });
  }

  function buildMotivationGearsGrid() {
    var gearPhotos = [
      "./storage/photos/cat-03-petfood.jpg",
      "./storage/photos/hero-b2b-warehouse.jpg",
      "./storage/photos/kf-04-global-network.jpg",
      "./storage/photos/kf-03-volume-cargo.jpg",
      "./storage/photos/mile-04-global-hub.jpg",
      "./storage/photos/hero-grooming-spa.jpg",
      "./storage/photos/kf-06-trichannel.jpg",
      "./storage/photos/kf-01-ai-commerce.jpg"
    ];
    return D.b2bProposals.motivationGears.map(function (g, i) {
      return (
        '<div class="gear-card">' +
          '<div style="height:118px;margin:-22px -22px 14px -22px;overflow:hidden;border-radius:17px 17px 0 0;">' +
            '<img src="' + gearPhotos[i % gearPhotos.length] + '" alt="' + g.en + '" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy">' +
          '</div>' +
          '<div class="gear-icon-row"><span style="font-size:22px;">' + g.icon + '</span><span class="gear-num">' + g.num + '</span></div>' +
          '<h4>' + tx(g.en, g.id) + '</h4>' +
          '<p>' + tx(g.descEn, g.descId) + '</p>' +
        '</div>'
      );
    }).join("");
  }

  /* Clean Balanced Header (Single 'B2B Proposals ->' button on far right) */
  function renderShell() {
    document.body.classList.add("sispet-corp-body");
    document.documentElement.setAttribute("lang", lang);
    var page = document.body.getAttribute("data-corp-page") || "home";
    var m = D.meta;
    var P = D.b2bProposals;

    var navs = [
      { id: "home",        href: "./index.html",       en: "Home",              idTxt: "Beranda" },
      { id: "brands",      href: "./brands.html",      en: "Our Brands (9)",    idTxt: "Brand Kami (9)" },
      { id: "solutions",   href: "./solutions.html",   en: "Products & AI",     idTxt: "Produk & AI" },
      { id: "partnership", href: "./partnership.html", en: "Partnership & ODM", idTxt: "Kemitraan & ODM" },
      { id: "about",       href: "./about.html",       en: "20-Yr Milestone",   idTxt: "20 Thn Milestone" },
      { id: "contact",     href: "./contact.html",     en: "Contact",           idTxt: "Kontak" }
    ];

    var navHtml = navs.map(function (n) {
      return '<a href="' + n.href + '"' + (page === n.id ? ' class="is-active"' : '') + '>' + tx(n.en, n.idTxt) + '</a>';
    }).join("");
    var mobHtml = navs.map(function (n) {
      return '<a href="' + n.href + '"><span>' + tx(n.en, n.idTxt) + '</span><span>→</span></a>';
    }).join("");

    ["corp-unified-header", "corp-mobile-drawer", "corp-fair-ribbon", "corp-unified-footer", "corp-wa-widget"].forEach(function (id) {
      var old = document.getElementById(id); if (old) old.remove();
    });

    var hdr = document.createElement("header");
    hdr.id = "corp-unified-header";
    hdr.innerHTML =
      '<div class="corp-topbar"><div class="corp-topbar-inner">' +
        '<div class="corp-top-id"><span class="corp-top-badge">' + tx("20+ YRS PET HEALTHCARE", "20+ THN KESEHATAN HEWAN") + '</span>' +
        '<span class="corp-top-entity"><a class="corp-top-home-link" href="./index.html" title="sispet.sistarcompany.com">' + m.topIdentity + '</a> &nbsp;|&nbsp; <a class="corp-top-pt-link" href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">' + m.indonesiaEntity + ' ↗</a></span></div>' +
        '<div class="corp-top-links">' +
          '<a href="' + P.fair3CardUrl + '" target="_blank" rel="noopener" style="color:#FDE68A;font-weight:700;">★ SISTAR Fair 3-Card ↗</a>' +
          '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a>' +
          '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix</a>' +
          '<a href="' + m.domains.dazzle + '">DAZZLE Portal ↗</a><a href="./ca-korea/index.html" style="color:#7DD3FC;font-weight:700;">CA KOREA Portal ↗</a>' +
        '</div>' +
      '</div></div>' +
      '<div class="corp-navbar">' +
        '<div class="corp-logo-link">' +
          '<a class="corp-logo-main" href="./index.html" style="text-decoration:none;"><span><span class="c-sis">sis</span>Pet Inc.</span><span class="c-sc-pill">*sc- sistar company</span></a>' +
          '<span class="corp-logo-sub"><a class="corp-sub-pt-link" href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">' + m.indonesiaEntity + '</a> • Pet Healthcare, Multi-Brand, ODM &amp; AI Pet-Tech</span>' +
        '</div>' +
        '<nav class="corp-nav">' + navHtml + '</nav>' +
        '<div class="corp-hdr-actions">' +
          '<div class="corp-lang-toggle">' +
            '<button type="button" class="corp-lang-btn' + (lang === "en" ? " is-active" : "") + '" data-lang="en">EN</button>' +
            '<button type="button" class="corp-lang-btn' + (lang === "id" ? " is-active" : "") + '" data-lang="id">ID</button>' +
          '</div>' +
          '<a class="corp-hdr-cta" href="./proposals.html" style="' + (page === "proposals" ? "background:var(--corp-navy);" : "") + '">' + tx("B2B Proposals →", "Proposal B2B →") + '</a>' +
          '<button type="button" class="corp-mob-btn" id="corp-mob-btn">☰</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("div");
    drw.id = "corp-mobile-drawer";
    drw.innerHTML = '<nav class="corp-mob-nav">' + mobHtml + '<a href="./proposals.html" style="color:var(--corp-orange-dark);"><span>' + tx("B2B Proposals", "Proposal B2B") + '</span><span>→</span></a><a href="./ca-korea/index.html" style="color:#145DA0;"><span>🇰🇷 CA KOREA Portal (28 SKUs)</span><span>↗</span></a></nav>' +
      '<div class="corp-mob-card"><strong style="color:#FDE68A;">' + m.topIdentity + '</strong><br>' + m.indonesiaEntity +
      '<br><br><a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;">🔥 SISTAR Fair 3-Card Proposal ↗</a>' +
      '<br><br>WhatsApp: <a href="' + wa("Hello sisPet Inc., I would like to discuss partnership & product supply.") + '" target="_blank">' + m.whatsappDisplay + '</a>' +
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
          '<p style="font-size:13.5px;color:#94A3B8;line-height:1.65;">' + tx("Multi-brand pet healthcare supplier, nationwide distributor, turnkey R&D/ODM manufacturer, and AI volume trading group.", "Grup kesehatan hewan multi-brand, distributor nasional, manufaktur R&D/ODM, dan pelopor AI Volume Trading.") + '</p>' +
          '<div style="font-size:13px;"><a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;text-decoration:none;font-weight:800;">★ proposal.sistarcompany.com/sistar-fair ↗</a><br><a href="' + m.domains.sistar + '" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="' + m.domains.medix + '" target="_blank" style="color:#7DD3FC;text-decoration:none;font-weight:700;">sistar-medix ↗</a></div>' +
        '</div>' +
        '<div class="corp-ftr-col"><h4>' + tx("SISTAR 9 Brands", "9 Brand SISTAR") + '</h4><ul class="corp-ftr-links">' + bLinks + '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Products & Proposals", "Produk & Proposal") + '</h4><ul class="corp-ftr-links">' +
          '<li><a href="./proposals.html" style="color:#FDE68A;font-weight:700;">🔥 SISTAR Fair &amp; B2B Proposals</a></li>' +
          '<li><a href="./solutions.html">Vaccines, Diagnostics &amp; Petfood</a></li>' +
          '<li><a href="./solutions.html">Hygienic, Litters &amp; General Living</a></li>' +
          '<li><a href="./solutions.html">Pet-Tech &amp; AI Volume Deals</a></li>' +
          '<li><a href="./partnership.html">6-Mo Buy-Back &amp; ODM R&amp;D</a></li>' +
          '<li><a href="./ca-korea/index.html" style="color:#7DD3FC;font-weight:700;">🇰🇷 CA KOREA Portal (28 SKUs) ↗</a></li><li><a href="./about.html">20-Year Milestone</a></li>' +
        '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Direct Contact", "Kontak Resmi") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to inquire about partnership & supply.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:700;">💬 WhatsApp: ' + m.whatsappDisplay + '</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + m.email + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + m.email + '</a></p>' +
          '<p style="font-size:12.5px;margin:0;"><a href="./contact.html" style="color:#93C5FD;text-decoration:none;font-weight:700;">Online Inquiry &amp; Offer Builder →</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="corp-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>AI • Pet Tech • Volume AI Trading • 6-Mo Buy-Back • ODM • Shop / Clinic / Salon</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "corp-wa-widget";
    w.innerHTML =
      '<div class="corp-wa-pop"><div class="corp-wa-hdr"><strong>sisPet Inc. • PT. SISTAR Indonesia</strong><span>Direct WhatsApp: ' + m.whatsappDisplay + '</span></div>' +
      '<div class="corp-wa-body">' +
        '<a class="corp-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa("Hello sisPet Inc., I want to claim the SISTAR Fair 3-Card Offer (Up to 50%+ Value / Free Goods / Buy-Back).") + '" target="_blank"><div>🔥 ' + tx("SISTAR Fair 3-Card Offer", "Paket 3-Kartu SISTAR Fair") + '<small style="color:#C2410C;">Up to 50%+ Value • Free Goods • Buy-Back</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like to inquire about Product Distribution & Volume Deals.") + '" target="_blank"><div>' + tx("Distribution & Volume Deals", "Distribusi & Volume Deal") + '<small>Pet Shop • Vet Clinic • Salon • Wholesale</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I am interested in ODM Manufacturing / AI Pet-Tech / Academy Partnership.") + '" target="_blank"><div>' + tx("ODM, AI Tech & Academy", "Manufaktur ODM, AI & Akademi") + '<small>sisLab R&D • Zero-Cost 2x Income</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn">💬 ' + tx("WhatsApp Inquiry", "WhatsApp Kami") + '</button>';
    document.body.appendChild(w);
    document.getElementById("corp-wa-btn").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("is-open"); });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) w.classList.remove("is-open"); });
  }

  /* Photo-Rich Brand Card (Real HD Photo + Floating Brand Crest) */
  function brandCardHtml(b) {
    var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
    var pSrc = b.photo || "./storage/photos/cat-03-petfood.jpg";
    return (
      '<article class="corp-card"><div>' +
        '<div class="brand-photo-header">' +
          '<img class="b-main-photo" src="' + pSrc + '" alt="' + b.name + '" loading="lazy">' +
          '<span class="brand-photo-badge">' + tx(b.badgeEn, b.badgeId) + '</span>' +
          '<img class="brand-crest-floating" src="' + b.img + '" alt="' + b.name + ' Emblem" loading="lazy">' +
        '</div>' +
        '<h3>' + b.name + '</h3>' +
        '<div class="corp-brand-tagline">“' + tx(b.tagEn, b.tagId) + '”</div>' +
        '<p>' + tx(b.descEn, b.descId) + '</p>' +
        '<ul class="corp-bullet-list">' + feats + '</ul>' +
      '</div><div class="corp-card-footer">' +
        '<a href="' + b.href + '">' + (b.id === "dazzle" ? tx("Open Live DAZZLE Portal ↗", "Buka Portal DAZZLE ↗") : (b.id === "ca-korea" ? tx("Open Live CA KOREA Portal ↗", "Buka Portal CA KOREA ↗") : tx("Brand Dossier", "Profil Brand"))) + '</a>' +
        '<a href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Get Offer Sheet →", "Minta Offer Sheet →") + '</a>' +
      '</div></article>'
    );
  }

  /* Photo-Rich Category Card */
  function catCardHtml(c) {
    var title = tx(c.en, c.id);
    var pSrc = c.photo || "./storage/photos/cat-03-petfood.jpg";
    return (
      '<article class="corp-card"><div>' +
        '<div class="card-photo-banner">' +
          '<img src="' + pSrc + '" alt="' + title + '" loading="lazy">' +
          '<span class="card-photo-pill">' + c.icon + ' ' + c.code + '</span>' +
        '</div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + tx(c.descEn, c.descId) + '</p>' +
      '</div><div>' +
        '<div style="padding:9px 11px;background:var(--corp-bg);border:1px solid var(--corp-border);border-radius:9px;font-family:var(--corp-font-mono);font-size:11px;font-weight:700;color:var(--corp-navy);margin-bottom:12px;">' + tx(c.itemsEn, c.itemsId) + '</div>' +
        '<div class="corp-card-footer"><a href="./solutions.html">' + tx("Category Specs", "Detail Kategori") + '</a>' +
        '<a href="./contact.html?offer=' + encodeURIComponent("Category Proposal: " + title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a></div>' +
      '</div></article>'
    );
  }

  /* 1. HOME PAGE */
  function renderHome(el) {
    var kpis = D.kpis.map(function (k) {
      return '<div class="corp-kpi-item"><div class="corp-kpi-num">' + k.num + '</div><div class="corp-kpi-lbl">' + tx(k.en, k.id) + '</div><div class="corp-kpi-sub">' + tx(k.subEn, k.subId) + '</div></div>';
    }).join("");
    var bGrid = D.brands.filter(function (b) { return bFilter === "all" || b.seg === bFilter; }).map(brandCardHtml).join("");
    var cGrid = D.categories.filter(function (c) { return cFilter === "all" || c.grp === cFilter; }).map(catCardHtml).join("");
    var kfs = D.keyFeatures.map(function (f) {
      var kp = f.photo || "./storage/photos/kf-01-ai-commerce.jpg";
      return (
        '<div class="dark-bento-card">' +
          '<div class="dark-photo-thumb"><img src="' + kp + '" alt="' + f.en + '" loading="lazy"></div>' +
          '<span class="corp-kicker-dark" style="margin-bottom:6px;">' + f.tag + '</span>' +
          '<h3>' + tx(f.en, f.id) + '</h3>' +
          '<p>' + tx(f.descEn, f.descId) + '</p>' +
        '</div>'
      );
    }).join("");
    var miles = D.milestones.map(function (ms) {
      var mp = ms.photo || "./storage/photos/mile-01-heritage.jpg";
      return (
        '<div class="corp-mile-card' + (ms.accent ? ' is-accent' : '') + '">' +
          '<div class="mile-photo-thumb"><img src="' + mp + '" alt="' + ms.en + '" loading="lazy"></div>' +
          '<div class="corp-mile-era">' + tx(ms.eraEn, ms.eraId) + '</div>' +
          '<h4>' + tx(ms.en, ms.id) + '</h4>' +
          '<p>' + tx(ms.descEn, ms.descId) + '</p>' +
        '</div>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">✦ SISPET INC., *SC- SISTAR COMPANY • PT. SISTAR INDONESIA</span>' +
          '<h1>' + tx("20 Years Beloved in Pet Healthcare — Scaled by <em>Multi-Brand Supply, ODM &amp; AI Pet-Tech</em>", "20 Tahun Dipercaya di Kesehatan Hewan — Diperkuat <em>Multi-Brand, ODM &amp; AI Pet-Tech</em>") + '</h1>' +
          '<p>' + tx("Modeled on leading US multi-brand pet manufacturers and one-stop distributors, sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia unite 9 signature brands, 9 clinical-to-lifestyle supply pillars, turnkey R&D/ODM manufacturing, and Win-Win B2B Proposals.", "Mengadopsi arsitektur produsen multi-brand & distributor one-stop terkemuka AS, sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menyatukan 9 brand unggulan, 9 pilar produk/AI, manufaktur R&D/ODM, dan Proposal Win-Win.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="./brands.html">' + tx("Explore 9 Core Brands →", "Jelajahi 9 Brand Kami →") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./proposals.html">🔥 ' + tx("SISTAR Fair B2B Proposals", "Proposal SISTAR Fair") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to discuss partnership & supply.") + '" target="_blank">💬 WhatsApp: ' + D.meta.whatsappDisplay + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<div class="hero-photo-mosaic">' +
            '<div class="hero-mosaic-main"><img src="./storage/photos/hero-vet-dog.jpg" alt="Veterinary & Pet Healthcare"><span class="hero-img-caption">20+ YRS CLINICAL &amp; PET HEALTHCARE</span></div>' +
            '<div class="hero-mosaic-stack">' +
              '<div class="hero-mosaic-sub"><img src="./storage/photos/hero-cat-wellness.jpg" alt="Feline & Canine Nutrition"><span class="hero-img-caption">9 SIGNATURE BRANDS</span></div>' +
              '<div class="hero-mosaic-sub"><img src="./storage/photos/hero-rnd-lab.jpg" alt="R&D and ODM Manufacturing"><span class="hero-img-caption">R&amp;D • ODM • AI TECH</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("COMMERCIAL & DISTRIBUTION", "DISTRIBUSI & RITEL MULTI-KANAL") + '</span><h3>' + tx("For Distributors, Pet Shops, Vet Clinics & Salons", "Untuk Distributor, Pet Shop, Klinik Hewan & Salon") + '</h3><p>' + tx("Up to 50%+ SISTAR Fair partner value, RPF cashbacks, 6-month buy-back safety & nationwide logistics.", "Nilai keuntungan mitra ~50%+, cashback RPF, garansi buy-back 6 bulan & pengiriman nasional.") + '</p></div>' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-kpi-bar"><div class="corp-container"><div class="corp-kpi-grid">' + kpis + '</div></div></section>' +

      /* 8 BRANDS WITH REAL PHOTOS + FLOATING EMBLEMS */
      '<section class="corp-section"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("OUR BRANDS • SISTAR MULTI-BRAND PORTFOLIO", "PORTOFOLIO 9 BRAND UTAMA SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("Nine Signature Brands Built for <em>Every Pet Healthcare Channel</em>", "Sembilan Brand Spesialis untuk <em>Setiap Kanal Kesehatan Hewan</em>") + '</h2>' +
        '<p class="corp-sec-desc">' + tx("Spanning culinary feline diets, canine longevity, clinical therapeutics, Ayurvedic grooming spas, and Korean Super-Premium nutrition.", "Mencakup nutrisi kuliner kucing, vitalitas anjing, perawatan klinis dokter hewan, spa salon Ayurveda, hingga Super-Premium Korea.") + '</p></div>' +
        '<div class="corp-filter-bar">' +
          '<button class="corp-filter-btn' + (bFilter==="all"?" is-active":"") + '" data-bf="all">' + tx("All 9 Brands", "Semua 9 Brand") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="nutrition"?" is-active":"") + '" data-bf="nutrition">' + tx("Pet Nutrition (4)", "Nutrisi (4)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="clinical"?" is-active":"") + '" data-bf="clinical">' + tx("Clinical & N.B.S. (2)", "Klinis & Sains (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="wellness"?" is-active":"") + '" data-bf="wellness">' + tx("Botanical & Ayurvedic (2)", "Botani & Spa (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="ecosystem"?" is-active":"") + '" data-bf="ecosystem">' + tx("IruKa Ecosystem (1)", "Ekosistem IruKa (1)") + '</button>' +
        '</div>' +
        '<div class="corp-grid-4">' + bGrid + '</div>' +
      '</div></section>' +

      /* 6-TILE VISUAL OPERATIONS GALLERY */
      buildVisualLookbookSection() +

      /* 9 PRODUCT & AI CATEGORIES WITH PHOTOS */
      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker">' + tx("PRODUCTS & SOLUTIONS • 9 SUPPLY PILLARS", "9 KATEGORI PRODUK & SOLUSI AI") + '</span>' +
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

      /* SISTAR FAIR 3-CARD SPOTLIGHT */
      '<section class="corp-section is-white"><div class="corp-container">' +
        buildFair3CardSection(true) +
      '</div></section>' +

      /* 6 KEY FEATURES WITH PHOTOS */
      '<section class="corp-section is-dark corp-dark-surface"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker-dark">KEY FEATURES • 6 COMPETITIVE PILLARS</span>' +
        '<h2 class="corp-sec-title" style="color:#FFF !important;">' + tx("AI, Pet-Tech, Volume Trading &amp; <em>Turnkey ODM Infrastructure</em>", "AI, Pet-Tech, Transaksi Volume &amp; <em>Infrastruktur Manufaktur ODM</em>") + '</h2></div>' +
        '<div class="corp-grid-3">' + kfs + '</div>' +
      '</div></section>' +

      /* 20-YR MILESTONE WITH PHOTOS */
      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("20-YEAR MILESTONE & CORPORATE ECOSYSTEM", "MILESTONE 20 TAHUN & EKOSISTEM GRUP SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("20 Years Dedicated to Pet Healthcare — <em>United with SISTAR &amp; Medix</em>", "20 Tahun Dedikasi Kesehatan Hewan — <em>Bersinergi dengan SISTAR &amp; Medix</em>") + '</h2></div>' +
        '<div class="corp-timeline" style="margin-bottom:32px;">' + miles + '</div>' +
        '<div class="corp-grid-4">' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/hero-b2b-partnership.jpg" alt="SISTAR Fair" loading="lazy"><span class="card-photo-pill">LIVE PROPOSAL HUB</span></div><h3>SISTAR Fair Portal</h3><p>' + tx("Official interactive Supplier's Fair & 3-Card Win-Win Offer Sheet portal.", "Portal interaktif resmi Supplier's Fair & penawaran 3-Kartu Win-Win SISTAR.") + '</p></div><div class="corp-card-footer"><a href="https://proposal.sistarcompany.com/sistar-fair/#fair-3-card" target="_blank">proposal.sistarcompany.com/sistar-fair ↗</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/cat-02-diagnostics.jpg" alt="SISTAR Medix" loading="lazy"><span class="card-photo-pill">CORPORATE &amp; MEDIX</span></div><h3>SISTAR &amp; PT. SISTAR Indonesia</h3><p>' + tx("Parent group (sistarcompany.com), PT. SISTAR Indonesia HQ & SISTAR Medix diagnostics.", "Grup induk (sistarcompany.com), kantor pusat PT. SISTAR Indonesia & SISTAR Medix.") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a><a href="https://sistar-medix.sistarcompany.com" target="_blank">Medix ↗</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-dazzle-photo.jpg" alt="DAZZLE Korea" loading="lazy"><span class="card-photo-pill">SUPER-PREMIUM PORTAL</span></div><h3>DAZZLE Indonesia (/dazzle/)</h3><p>' + tx("100% Korean Super-Premium Pet Nutrition (SAJO HACCP, Small Breed 5mm, 100% Pork-Free).", "Portal resmi DAZZLE Super-Premium Korea (SAJO HACCP, Small Breed 5mm, 100% Pork-Free).") + '</p></div><div class="corp-card-footer"><a href="./dazzle/index.html">Open DAZZLE Portal →</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-cakorea-photo.jpg" alt="CA KOREA" loading="lazy"><span class="card-photo-pill">28 KOREAN SKUS PORTAL</span></div><h3>CA KOREA (/ca-korea/)</h3><p>' + tx("28 Korean Dog, Cat & Treat SKUs: Newell Grain-Free, New Blue Cat (7–20kg), Friend & Pro Kennel.", "28 SKU Nutrisi Anjing, Kucing & Camilan Korea: Newell Grain-Free, New Blue Cat & Pro Kennel.") + '</p></div><div class="corp-card-footer"><a href="./ca-korea/index.html">Open CA KOREA Portal →</a></div></div>' +
        '</div>' +
      '</div></section>';

    el.querySelectorAll("[data-bf]").forEach(function (btn) {
      btn.addEventListener("click", function () { bFilter = btn.getAttribute("data-bf"); renderHome(el); });
    });
    el.querySelectorAll("[data-cf]").forEach(function (btn) {
      btn.addEventListener("click", function () { cFilter = btn.getAttribute("data-cf"); renderHome(el); });
    });
  }

  /* 2. B2B PROPOSALS PAGE */
  function renderProposalsPage(el) {
    var P = D.b2bProposals;
    var offerPhotos = [
      "./storage/photos/kf-03-volume-cargo.jpg",
      "./storage/photos/hero-vet-dog.jpg",
      "./storage/photos/hero-grooming-spa.jpg",
      "./storage/photos/kf-01-ai-commerce.jpg",
      "./storage/photos/kf-06-trichannel.jpg",
      "./storage/photos/kf-05-odm-factory.jpg"
    ];
    var audienceOffers = [
      ["OFFER SHEET A • VOLUME & PROVINCIAL", "Volume-Wise Provincial Wholesaler Proposal", "Proposal Grosir Provinsi & Volume Kontainer", "Container / pallet volume discounts (up to 50% structure), territorial exclusivity, online order routing, and 30-day credit track.", "Struktur diskon volume kontainer/palet, hak eksklusif wilayah, limpahan order online & jalur kredit 30 hari."],
      ["OFFER SHEET B • RETAIL & VET CLINIC", "SISTAR Fair Pet Shop & Vet Clinic Booster", "Paket Booster Pet Shop & Klinik Hewan", "Stacked base + Fair promo discount + high-SRP Free Goods (~50%+ effective value), 70g trial cartons & 6-mo buy-back.", "Diskon berlapis + produk gratis (~50%+ nilai efektif), karton sampel 70g, vaksin/diagnostik & garansi buy-back 6 bulan."],
      ["OFFER SHEET C • SALON & ACADEMY", "Zero-Cost Double Income Salon & School", "Zero-Cost Double Income Salon & Sekolah", "Free salon/school franchise upgrade paired with annual binding product commitment, Ayurvedic spa bottles & IruKa licensing.", "Upgrade salon/akademi tanpa biaya awal dengan komitmen suplai tahunan, botol nama hewan Ayurveda & sertifikasi IruKa."],
      ["OFFER SHEET D • SOD NON-INVENTORY", "SISTAR SOD (No-Stock) & Influencer Mall", "SISTAR SOD (Tanpa Stok) & Live Mall", "Zero upfront inventory risk—earn profit shares via sisPet.id dropship, affiliate links, and mall.sisTV.id celebrity channels.", "Tanpa modal stok awal—raih bagi hasil melalui dropship sisPet.id, afiliasi, dan live-commerce mall.sisTV.id."],
      ["OFFER SHEET E • LAUNCH & WIN-BACK", "New Account 1st/2nd Order & Win-Back Pack", "Paket Akuisisi Akun Baru & Re-Aktivasi", "Aggressive 1st & 2nd order entry incentives, product exchange offsetting, and dedicated field SPG sell-out support.", "Insentif khusus pesanan ke-1 & ke-2, opsi tukar produk (product exchange), serta dukungan tim SPG lapangan."],
      ["OFFER SHEET F • CUSTOM ODM & CO-BRAND", "Global Factory ODM / Private-Label Proposal", "Proposal Manufaktur ODM / Merek Sendiri", "Leverage Korea's top production capacity & 50+ years formulation heritage via sisLab R&D to launch your exclusive brand.", "Manfaatkan kapasitas pabrik kelas dunia di Korea & Pusat R&D sisLab untuk meluncurkan merek eksklusif Anda."]
    ].map(function (of, i) {
      var title = tx(of[1], of[2]);
      return (
        '<article class="corp-card">' +
          '<div><div class="card-photo-banner"><img src="' + offerPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + of[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(of[3], of[4]) + '</p></div>' +
          '<div class="corp-card-footer">' +
            '<a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request Offer Sheet →", "Minta Offer Sheet →") + '</a>' +
            '<a href="' + wa("Hello sisPet Inc., please send me the Offer Sheet for: " + title) + '" target="_blank">💬 WhatsApp</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">🔥 OFFICIAL B2B PROPOSALS, OFFER SHEETS &amp; PARTNER MOTIVATION</span>' +
          '<h1>' + tx("Special <em>Win-Win Proposals</em> — High Margins, Zero Dead-Stock Risk &amp; Shared Growth", "Proposal <em>Win-Win</em> — Margin Maksimal, Nol Risiko Stok Mati &amp; Tumbuh Bersama") + '</h1>' +
          '<p>' + tx("Explore our live SISTAR Fair 3-Card Deals, interactive Partner Tier Simulator, and 8 Motivation Gears engineered for mutual profitability.", "Jelajahi Paket 3-Kartu SISTAR Fair, Simulator Keuntungan Mitra, dan 8 Roda Insentif kami.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("Open SISTAR Fair #fair-3-card ↗", "Buka Portal SISTAR Fair ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./contact.html">' + tx("Configure Custom Proposal", "Susun Proposal Kustom") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-b2b-partnership.jpg" alt="B2B Partnership Consultation"><span class="hero-img-caption">SISTAR FAIR WIN-WIN DEALERSHIP • proposal.sistarcompany.com/sistar-fair</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildFair3CardSection(false) + '</div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("PARTNER TIER SIMULATOR", "SIMULATOR LEVEL MITRA") + '</span><h2 class="corp-sec-title">' + tx("Compare Partner Tiers &amp; <em>Unlock Progressive Perks</em>", "Bandingkan Level Kemitraan &amp; <em>Keuntungan Berjenjang</em>") + '</h2></div><div id="b2b-sim-mount">' + buildSimulatorInner() + '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker">' + tx("8 MOTIVATION & RISK-SHIELD GEARS", "8 RODA INSENTIF & PERLINDUNGAN MITRA") + '</span><h2 class="corp-sec-title">' + tx("Financial Upside Paired with <em>6-Month Buy-Back Security</em>", "Insentif Finansial dengan <em>Garansi Buy-Back 6 Bulan</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("TAILORED OFFER SHEETS", "DAFTAR OFFER SHEET RESMI") + '</span><h2 class="corp-sec-title">' + tx("Select Your <em>Official SISTAR Offer Sheet</em>", "Pilih Paket <em>Offer Sheet Resmi SISTAR</em>") + '</h2></div><div class="corp-grid-3">' + audienceOffers + '</div></div></section>';

    bindSimulatorEvents(el);
  }

  /* 3. BRANDS PAGE (Dual Real Lifestyle Photo + Brand Emblem Dossier) */
  function renderBrandsPage(el) {
    var rows = D.brands.map(function (b) {
      var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
      var chans = b.channels.map(function (c) { return '<span class="corp-chip" style="margin-right:5px;margin-bottom:5px;">' + c + '</span>'; }).join("");
      var extra = b.id === "dazzle" ? '<a class="corp-btn corp-btn-navy" href="./dazzle/index.html">' + tx("Open Live DAZZLE Portal ↗", "Buka Portal DAZZLE ↗") + '</a>' : (b.id === "ca-korea" ? '<a class="corp-btn corp-btn-navy" href="./ca-korea/index.html">' + tx("Open Live CA KOREA Portal ↗", "Buka Portal CA KOREA ↗") + '</a>' : '<a class="corp-btn corp-btn-outline" href="./proposals.html">' + tx("View Fair 3-Card Perks →", "Lihat Promo SISTAR Fair →") + '</a>');
      var pSrc = b.photo || "./storage/photos/cat-03-petfood.jpg";
      return (
        '<article id="' + b.id + '" class="dossier-row">' +
          '<div class="dossier-photo-stack">' +
            '<img class="dossier-real-photo" src="' + pSrc + '" alt="' + b.name + ' Lifestyle" loading="lazy">' +
            '<img class="brand-crest-img" src="' + b.img + '" alt="' + b.name + ' Emblem" style="margin-bottom:0;" loading="lazy">' +
            '<div>' + chans + '</div>' +
          '</div>' +
          '<div><span class="corp-chip is-highlight">' + tx(b.badgeEn, b.badgeId) + '</span>' +
            '<h3 style="font-size:27px;font-weight:800;color:var(--corp-navy);margin:8px 0 6px;">' + b.name + '</h3>' +
            '<div class="corp-brand-tagline" style="font-size:15.5px;">“' + tx(b.tagEn, b.tagId) + '”</div>' +
            '<p style="font-size:15px;color:var(--corp-ink);line-height:1.72;">' + tx(b.descEn, b.descId) + '</p>' +
            '<ul class="corp-bullet-list">' + feats + '</ul>' +
            '<div class="corp-btn-row" style="margin-top:16px;"><a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Request Brand Offer Sheet →", "Minta Offer Sheet Brand →") + '</a><a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc., I would like distribution & Offer Sheet details for brand: " + b.name) + '" target="_blank">💬 WhatsApp</a>' + extra + '</div>' +
          '</div></article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ SISTAR MULTI-BRAND PORTFOLIO (9 CORE BRANDS)</span>' +
        '<h1>' + tx("Nine Specialized Pet Healthcare Brands for <em>Retail, Clinics, Salons &amp; ODM</em>", "Sembilan Brand Kesehatan Hewan untuk <em>Ritel, Klinik, Salon &amp; ODM</em>") + '</h1>' +
        '<p>' + tx("Structured on US multi-brand supplier/distributor portfolios and backed by SISTAR Fair Win-Win partner incentives.", "Portofolio multi-brand lengkap untuk Pet Shop, Klinik Hewan, Salon Grooming, dan Mitra ODM.") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-cat-wellness.jpg" alt="SISTAR Brand Portfolio"><span class="hero-img-caption">9 SIGNATURE BRANDS • NUTRITION TO THERAPEUTIC SPA</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container">' + rows + '</div></section>';
  }

  /* 4. SOLUTIONS PAGE */
  function renderSolutionsPage(el) {
    var cards = D.categories.map(catCardHtml).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ 9 PRODUCT CATEGORIES, PET-TECH &amp; AI VOLUME TRADING</span>' +
        '<h1>' + tx("One-Stop Supply — From <em>Vaccines &amp; Diagnostics</em> to Petfood, Litters &amp; AI Tech", "Pusat Suplai One-Stop — Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood, Pasir &amp; AI") + '</h1>' +
        '<p>' + tx("Consolidate procurement across clinical biologicals, super-premium petfood, litters, salon equipment, general pet living, and AI volume deals.", "Pusatkan pengadaan Vaksin, Diagnostik, Petfood, Suplemen, Kebersihan, Pasir Kucing, Salon, hingga Pet-Tech.") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/cat-02-diagnostics.jpg" alt="Diagnostics and Solutions"><span class="hero-img-caption">9 COMPREHENSIVE CLINICAL, NUTRITIONAL &amp; AI PILLARS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + cards + '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildFair3CardSection(true) + '</div></section>';
  }

  /* 5. PARTNERSHIP & ODM PAGE */
  function renderPartnershipPage(el) {
    var trackPhotos = [
      "./storage/photos/kf-03-volume-cargo.jpg",
      "./storage/photos/kf-06-trichannel.jpg",
      "./storage/photos/hero-grooming-spa.jpg",
      "./storage/photos/kf-05-odm-factory.jpg",
      "./storage/photos/mile-04-global-hub.jpg",
      "./storage/photos/kf-02-smart-iot.jpg"
    ];
    var tracks = [
      ["TRACK 01 • VOLUME & TERRITORY", "Regional Exclusive Distributor & Volume Deal", "Distributor Eksklusif Wilayah & Volume Deal", "Up to 50% volume structure, territorial exclusivity, SISTAR online order routing to your network, and 30-day repeat credit track.", "Struktur margin volume maksimal, eksklusivitas wilayah, limpahan order online ke jaringan Anda & jalur kredit 30 hari."],
      ["TRACK 02 • TRI-CHANNEL RETAIL", "Pet Shop • Vet Clinic • Pet Salon Accounts", "Kemitraan Pet Shop • Klinik Hewan • Salon", "Stacked Fair discount + Free Goods, 6-month buy-back guarantee, 70g trial boxes, cold-chain vaccines & free sisCart map booking.", "Diskon berlapis Fair + Barang Gratis, garansi buy-back 6 bulan, sampel 70g, vaksin klinik & booking peta sisCart."],
      ["TRACK 03 • ZERO-COST 2X INCOME", "Salon / School Upgrade & SOD Non-Inventory", "Zero-Cost Double Income & Bisnis Tanpa Stok", "Free franchise/salon upgrade with binding annual order, IruKa/EduSis licensing, or zero-stock dropship & mall.sisTV.id live commerce.", "Upgrade waralaba salon/sekolah tanpa biaya awal, sertifikasi IruKa, atau reseller tanpa stok (SISTAR SOD) & live mall."],
      ["TRACK 04 • ODM & CO-BRANDING", "Turnkey ODM Manufacturing (sisLab & Korea)", "Manufaktur Private-Label ODM & Co-Branding", "Access Korea's top production capacity & 50-yr formulation heritage via sisLab R&D, localized packaging, and full RA licensing.", "Akses pabrik kapasitas tinggi di Korea & Pusat R&D sisLab untuk merek eksklusif Anda lengkap dengan izin regulasi RA."],
      ["TRACK 05 • MILEAGE & VIP CLUB", "VIP sisMarket Dealer & Korea/Bali Rewards", "Dealer VIP sisMarket & Reward Korea/Bali", "Membership Tiers I/II/III accumulating Purchase-Mileage for business support funds, cashback, Korea factory tours & Bali trips.", "Program Membership I/II/III dengan poin mileage untuk dana promosi, cashback, tur pabrik Korea, dan wisata luar negeri."],
      ["TRACK 06 • TECH & GLOBAL", "AI / IT Co-Development & Global Principals", "Kolaborasi AI / IT & Prinsipal Global", "Co-develop IoT/SaaS with our 3-yr IT company, or enter the Indonesian market via our 20-year nationwide importer/distributor network.", "Kolaborasi teknologi AI/IoT atau kemitraan importir-distributor nasional bagi pabrik luar negeri."]
    ].map(function (t, i) {
      var title = tx(t[1], t[2]);
      return (
        '<div class="corp-card"><div>' +
          '<div class="card-photo-banner"><img src="' + trackPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + t[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(t[3], t[4]) + '</p></div>' +
          '<div class="corp-card-footer"><a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a><a href="' + wa("Hello sisPet Inc., I would like to discuss: " + title) + '" target="_blank">💬 WhatsApp</a></div></div>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ PARTNERSHIP, DISTRIBUTION &amp; ODM DEVELOPMENT</span>' +
        '<h1>' + tx("Six Win-Win Partnership Pathways Backed by <em>R&amp;D, ODM &amp; Buy-Back Safety</em>", "Enam Jalur Kemitraan Win-Win dengan <em>R&amp;D, ODM &amp; Garansi Buy-Back</em>") + '</h1>' +
        '<p>' + tx("Equally serving commercial sales/procurement partners and ODM/R&D/AI Pet-Tech development partners.", "Melayani mitra distribusi/pengadaan komersial maupun mitra manufaktur ODM & teknologi AI Pet-Tech.") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-rnd-lab.jpg" alt="ODM and R&D Center"><span class="hero-img-caption">SISLAB R&amp;D • TURNKEY ODM • NATIONWIDE DISTRIBUTION</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + tracks + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">8 PARTNER MOTIVATION GEARS</span><h2 class="corp-sec-title">' + tx("Built-In Financial, Logistical &amp; <em>Buy-Back Guarantees</em>", "Insentif Finansial, Logistik Gratis &amp; <em>Garansi Buy-Back</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>';
  }

  /* 6. ABOUT / 20-YR MILESTONE PAGE */
  function renderAboutPage(el) {
    var miles = D.milestones.map(function (ms) {
      var mp = ms.photo || "./storage/photos/mile-01-heritage.jpg";
      return (
        '<div class="corp-mile-card' + (ms.accent ? ' is-accent' : '') + '">' +
          '<div class="mile-photo-thumb"><img src="' + mp + '" alt="' + ms.en + '" loading="lazy"></div>' +
          '<div class="corp-mile-era">' + tx(ms.eraEn, ms.eraId) + '</div>' +
          '<h4>' + tx(ms.en, ms.id) + '</h4>' +
          '<p>' + tx(ms.descEn, ms.descId) + '</p>' +
        '</div>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ 20 YEARS BELOVED • DEDICATED TO PET HEALTHCARE</span>' +
        '<h1>' + tx("Our 20-Year Milestone &amp; <em>SISTAR Corporate Ecosystem</em>", "20 Tahun Milestone Kesehatan Hewan &amp; <em>Ekosistem Grup SISTAR</em>") + '</h1>' +
        '<p>' + tx("From 20 years of nationwide distribution, ODM manufacturing, and online commerce to establishing our dedicated IT company (3 years ago) and launching our AI PetTech, Manufacturing & R&D Center (2 years ago).", "Perjalanan 20 tahun distribusi nasional, manufaktur ODM, dan bisnis online—dipercepat oleh pendirian perusahaan IT (3 tahun lalu) serta peluncuran AI PetTech, Manufaktur & Pusat R&D (2 tahun lalu).") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/mile-01-heritage.jpg" alt="20 Years Beloved in Pet Healthcare"><span class="hero-img-caption">20+ YEARS DEDICATED TO COMPANION ANIMAL WELLNESS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-timeline" style="margin-bottom:36px;">' + miles + '</div></div></section>' +
      buildVisualLookbookSection();
  }

  /* 7. CONTACT & PROPOSAL BUILDER PAGE */
  function renderContactPage(el) {
    var m = D.meta;
    var P = D.b2bProposals;
    var preOffer = "";
    try { preOffer = new URLSearchParams(window.location.search).get("offer") || ""; } catch (e) {}

    var offerOptions = [
      "SISTAR Fair Card 01 — Max Margin & Free-Goods Offer (~50%+ Value)",
      "SISTAR Fair Card 02 — Volume-Wise & RPF Monthly Cashback (5%–10%)",
      "SISTAR Fair Card 03 — 6-Mo Buy-Back & Zero-Cost Double Income",
      "Territorial Exclusivity + Online Order Routing Deal",
      "SISTAR SOD (Zero-Inventory Dropship / Affiliate / mall.sisTV.id)",
      "Turnkey ODM / Private-Label Manufacturing & sisLab R&D"
    ];
    if (preOffer && offerOptions.indexOf(preOffer) === -1) offerOptions.unshift(preOffer);
    var offerOptsHtml = offerOptions.map(function (o) {
      return '<option value="' + o + '"' + (preOffer && o === preOffer ? ' selected' : '') + '>' + o + '</option>';
    }).join("");

    var motChecks = [
      "Stacked Fair Discount + Free Goods",
      "5%–10% Monthly RPF Cashback",
      "6-Month Buy-Back / Stock Exchange",
      "Free Scheduled Zone / Day Delivery",
      "Territorial Exclusivity & O2O Orders",
      "Korea Factory Tour / Bali Mileage",
      "Zero-Cost Double Income / SOD",
      "70g Trial Samples, POP & SPG Support"
    ].map(function (mc, i) {
      return '<label class="smart-chk"><input type="checkbox" class="cb-mot" value="' + mc + '"' + (i < 4 ? ' checked' : '') + '><span>' + mc + '</span></label>';
    }).join("");

    var bChks = D.brands.map(function (b, i) {
      return '<label class="smart-chk"><input type="checkbox" class="cb-br" value="' + b.name + '"' + (i === 0 || i === 1 || i === 2 || i === 7 ? ' checked' : '') + '><span>' + b.name + '</span></label>';
    }).join("");

    var cChks = D.categories.map(function (c, i) {
      var nm = tx(c.en, c.id);
      return '<label class="smart-chk"><input type="checkbox" class="cb-cat" value="' + nm + '"' + (i === 2 || i === 3 || i === 8 ? ' checked' : '') + '><span>' + c.icon + ' ' + nm + '</span></label>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">✦ DIRECT CONTACT • PARTNERSHIP, PROCUREMENT &amp; ODM</span>' +
          '<h1>' + tx("Connect Directly with <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>", "Hubungi Langsung <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>") + '</h1>' +
          '<p>WhatsApp: <strong>' + m.whatsappDisplay + '</strong> &nbsp;|&nbsp; Email: <strong>' + m.email + '</strong></p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("SISTAR Fair #fair-3-card ↗", "SISTAR Fair #fair-3-card ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./proposals.html">' + tx("Compare Offer Packages", "Bandingkan Paket Proposal") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-b2b-warehouse.jpg" alt="Warehouse and Global Supply"><span class="hero-img-caption">NATIONWIDE INDONESIA &amp; CROSS-BORDER SUPPLY DESK</span></div>' +
      '</div></div></section>' +

      '<section class="corp-section"><div class="corp-container"><div class="smart-layout">' +
        '<aside class="smart-panel">' +
          '<img src="./storage/photos/hero-vet-dog.jpg" alt="sisPet Healthcare" style="width:100%;height:170px;object-fit:cover;border-radius:12px;margin-bottom:16px;display:block;" loading="lazy">' +
          '<h3 style="margin-top:0;color:var(--corp-navy);">Corporate Contact Registry</h3>' +
          '<p><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p>📱 WhatsApp: <a href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia") + '" target="_blank" style="color:var(--corp-wa);font-weight:800;">' + m.whatsappDisplay + '</a><br>' +
          '✉ Email: <a href="mailto:' + m.email + '" style="color:var(--corp-azure);font-weight:800;">' + m.email + '</a></p>' +
          '<div style="padding:13px;border-radius:12px;background:var(--corp-orange-soft);border:1px solid rgba(232,93,42,0.3);margin:14px 0;">' +
            '<strong style="display:block;font-size:12px;color:var(--corp-orange-dark);">🔥 SISTAR Fair 3-Card Portal</strong>' +
            '<a href="' + P.fair3CardUrl + '" target="_blank" style="font-size:12.5px;font-weight:800;color:var(--corp-navy);">proposal.sistarcompany.com/sistar-fair ↗</a>' +
          '</div>' +
          '<p style="font-size:13px;line-height:1.8;margin:0;"><a href="https://sispet.sistarcompany.com">sispet.sistarcompany.com</a><br>' +
          '<a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><br>' +
          '<a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a><br>' +
          '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a><br><a href="./dazzle/index.html">sispet.sistarcompany.com/dazzle ↗</a><br><a href="./ca-korea/index.html">sispet.sistarcompany.com/ca-korea ↗</a></p>' +
        '</aside>' +

        '<div class="smart-panel">' +
          '<span class="corp-kicker is-orange">SMART PROPOSAL &amp; INQUIRY BUILDER</span>' +
          '<h3 style="margin:4px 0 16px;font-size:23px;color:var(--corp-navy);">' + tx("Configure Your Deal, Brands &amp; ODM Inquiry", "Susun Paket Penawaran, Brand &amp; Kemitraan Anda") + '</h3>' +
          '<div class="smart-field"><label class="lbl">' + tx("1. Select Offer Sheet / Partnership Package", "1. Pilih Paket Offer Sheet / Kemitraan") + '</label><select id="f-offer">' + offerOptsHtml + '</select></div>' +
          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("2. Partner Business Type &amp; Scale", "2. Tipe Bisnis &amp; Skala") + '</label><select id="f-scale"><option>Priority Fair Reseller Slot (Starter + Free Goods)</option><option>Monthly Rolling Forecast (RPF 5%–10% Cashback)</option><option>Provincial Wholesaler / Container-Pallet Volume</option><option>Vet Clinic / Therapeutic Grooming Salon / School</option><option>SISTAR SOD Non-Inventory / Custom ODM</option></select></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("3. Preferred Payment Option", "3. Opsi Pembayaran") + '</label><select id="f-pay"><option>Advance / COD (Extra Margin Bonus)</option><option>Initial Advance + 30-Day Credit on Repeat RPF</option><option>Zero-Cost Double Income / SOD Profit-Share</option></select></div>' +
          '</div>' +
          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("4. Company / Store / Clinic Name &amp; PIC", "4. Nama Perusahaan / Toko / Klinik &amp; PIC") + '</label><input type="text" id="f-comp" placeholder="PT. ... / Clinic / Salon"></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("5. City / Country &amp; Your Contact", "5. Kota / Negara &amp; Kontak WA/Email") + '</label><input type="text" id="f-loc" placeholder="Jakarta / Surabaya / +62..."></div>' +
          '</div>' +
          '<div class="smart-field"><label class="lbl">' + tx("6. Motivation &amp; Risk-Shield Perks", "6. Program Insentif &amp; Garansi") + '</label><div class="smart-chk-grid">' + motChecks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("7. Target SISTAR Brands", "7. Pilihan Brand SISTAR") + '</label><div class="smart-chk-grid">' + bChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("8. Target Product &amp; AI Pillars", "8. Pilihan Kategori Produk &amp; AI") + '</label><div class="smart-chk-grid">' + cChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("9. Notes", "9. Catatan Tambahan") + '</label><textarea id="f-note"></textarea></div>' +
          '<pre class="smart-preview" id="f-prev"></pre>' +
          '<div class="corp-btn-row" style="margin-top:0;">' +
            '<button type="button" class="corp-btn corp-btn-wa" id="f-wa">💬 ' + tx("Send via WhatsApp (081 394 411 002)", "Kirim ke WhatsApp (081 394 411 002)") + '</button>' +
            '<button type="button" class="corp-btn corp-btn-primary" id="f-mail">✉ ' + tx("Send via Official Email", "Kirim via Email Resmi") + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';

    function buildMsg() {
      var mots = []; el.querySelectorAll(".cb-mot:checked").forEach(function (c) { mots.push(c.value); });
      var brs  = []; el.querySelectorAll(".cb-br:checked").forEach(function (c) { brs.push(c.value); });
      var cts  = []; el.querySelectorAll(".cb-cat:checked").forEach(function (c) { cts.push(c.value); });
      var txt =
        "[sisPet Inc. | PT. SISTAR Indonesia — Partnership & Offer Request]\n" +
        "• Offer Package: " + document.getElementById("f-offer").value + "\n" +
        "• Partner Scale: " + document.getElementById("f-scale").value + "\n" +
        "• Payment Track: " + document.getElementById("f-pay").value + "\n" +
        "• Partner / PIC: " + (document.getElementById("f-comp").value || "(To be provided)") + "\n" +
        "• City & Contact: " + (document.getElementById("f-loc").value || "-") + "\n" +
        "• Perks: " + (mots.join(" | ") || "Standard") + "\n" +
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
      var comp = document.getElementById("f-comp").value || "Partner";
      window.location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("[sisPet Inc. Proposal Request] " + comp) + "&body=" + encodeURIComponent(buildMsg());
    });
  }

  function linkifyPtSistarInDom(rootEl) {
    if (!rootEl) return;
    var PT_URL = "https://sistarcompany.com/pt-sistar-indonesia/";
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
    var targets = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p) continue;
      if (p.closest("a, button, option, select, textarea, pre, script, style, title")) continue;
      if (n.nodeValue && n.nodeValue.indexOf("PT. SISTAR Indonesia") !== -1) {
        targets.push(n);
      }
    }
    targets.forEach(function (textNode) {
      var parts = textNode.nodeValue.split("PT. SISTAR Indonesia");
      var frag = document.createDocumentFragment();
      parts.forEach(function (part, idx) {
        if (part) frag.appendChild(document.createTextNode(part));
        if (idx < parts.length - 1) {
          var a = document.createElement("a");
          a.href = PT_URL;
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "pt-inline-link";
          a.textContent = "PT. SISTAR Indonesia";
          frag.appendChild(a);
        }
      });
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }
  function boot() {
    renderShell();
    var app = document.getElementById("corp-app");
    if (!app) return;
    var pg = document.body.getAttribute("data-corp-page") || "home";
    if (pg === "home") renderHome(app);
    else if (pg === "proposals") renderProposalsPage(app);
    else if (pg === "brands") renderBrandsPage(app);
    else if (pg === "solutions") renderSolutionsPage(app);
    else if (pg === "partnership") renderPartnershipPage(app);
    else if (pg === "about") renderAboutPage(app);
    else if (pg === "contact") renderContactPage(app);
    linkifyPtSistarInDom(document.body);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();