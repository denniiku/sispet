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

  /* Reusable SISTAR Fair 3-Card Spotlight Component (#fair-3-card) */
  function buildFair3CardSection(showFullLink) {
    var P = D.b2bProposals;
    var cardsHtml = P.fairCards.map(function (fc, idx) {
      var title = tx(fc.titleEn, fc.titleId);
      var bullets = (lang === "id" ? fc.bulletsId : fc.bulletsEn).map(function (b) { return '<li>' + b + '</li>'; }).join("");
      var claimHref = "./contact.html?offer=" + encodeURIComponent(fc.offerCode);
      var waMsg = "Hello sisPet B2B Desk (PT. SISTAR Indonesia), I would like to claim / receive the official Offer Sheet for: " + fc.offerCode;

      return (
        '<article class="fair-deal-card' + (fc.featured ? ' is-featured' : '') + '">' +
          '<div>' +
            '<div class="fair-card-no">' + fc.no + '</div>' +
            '<div class="fair-big-metric"><span>' + fc.metric + '</span></div>' +
            '<div style="font-family:var(--corp-font-mono);font-size:11px;color:#93C5FD;margin-bottom:12px;">' + tx(fc.metricSubEn, fc.metricSubId) + '</div>' +
            '<h3>' + title + '</h3>' +
            '<p>' + tx(fc.descEn, fc.descId) + '</p>' +
            '<ul class="fair-deal-list">' + bullets + '</ul>' +
          '</div>' +
          '<div class="fair-card-btns">' +
            '<a class="corp-btn corp-btn-primary" style="width:100%;" href="' + claimHref + '">' + tx("Claim Offer at sisPet B2B Desk →", "Klaim Paket di sisPet B2B Desk →") + '</a>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
              '<a class="corp-btn corp-btn-wa" style="min-height:40px;padding:8px 10px;font-size:12px;" href="' + wa(waMsg) + '" target="_blank" rel="noopener">💬 WhatsApp</a>' +
              '<a class="corp-btn corp-btn-glass" style="min-height:40px;padding:8px 10px;font-size:12px;" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">Fair Deck ↗</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var extraBtn = showFullLink
      ? '<a class="corp-btn corp-btn-primary" href="./proposals.html">' + tx("Explore All B2B Proposals & Rewards →", "Lihat Semua Proposal & Insentif B2B →") + '</a>'
      : '';

    return (
      '<div id="fair-3-card" class="fair-3card-wrap corp-dark-surface" style="scroll-margin-top:130px;">' +
        '<div class="fair-3card-head">' +
          '<div style="max-width:760px;">' +
            '<span class="corp-kicker-dark">🔥 SISTAR FAIR SPECIAL B2B PROPOSALS • LIMITED PARTNER SLOTS</span>' +
            '<h2 style="font-size:clamp(24px,2.9vw,36px);font-weight:800;margin:0 0 10px 0;color:#FFFFFF !important;">' +
              tx("3 High-Impact Win-Win Deals Engineered to <em>Maximize Your Store &amp; Distribution Profit</em>", "3 Penawaran Win-Win Berdampak Tinggi untuk <em>Memaksimalkan Profit Toko &amp; Distribusi Anda</em>") +
            '</h2>' +
            '<p style="margin:0;font-size:14.5px;color:#E2E8F0 !important;">' +
              tx("Synchronized with the official SISTAR Fair Proposal Portal (proposal.sistarcompany.com/sistar-fair/#fair-3-card). Lock in stacked margins, RPF monthly cashbacks, and 6-month buy-back security through the sisPet B2B Desk.", "Terintegrasi langsung dengan Portal Proposal Resmi SISTAR Fair (proposal.sistarcompany.com/sistar-fair/#fair-3-card). Amankan margin berlapis, cashback RPF bulanan, dan jaminan buy-back 6 bulan melalui sisPet B2B Desk.") +
            '</p>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
            '<a class="corp-btn corp-btn-glass" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">' + tx("Open Official SISTAR Fair 3-Card ↗", "Buka Portal Resmi SISTAR Fair ↗") + '</a>' +
            extraBtn +
          '</div>' +
        '</div>' +
        '<div class="fair-3card-grid">' + cardsHtml + '</div>' +
      '</div>'
    );
  }

  /* Reusable Interactive Partner Tier & Motivation Simulator */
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
    var waMsg = "Hello sisPet B2B Desk, I would like to request a customized B2B Proposal & Offer Sheet for: " + tierName;

    return (
      '<div class="mot-tier-tabs" role="tablist">' + tabsHtml + '</div>' +
      '<div class="mot-sim-output">' +
        '<div>' +
          '<span class="corp-kicker is-orange">' + cur.code + '</span>' +
          '<h3 style="font-size:clamp(20px,2.2vw,26px);font-weight:800;color:var(--corp-navy);margin:6px 0 10px;">' + tx(cur.headlineEn, cur.headlineId) + '</h3>' +
          '<p style="font-size:14.5px;color:var(--corp-muted);line-height:1.68;margin:0 0 22px 0;">' + tx(cur.descEn, cur.descId) + '</p>' +
          '<div class="corp-btn-row" style="margin-top:0;">' +
            '<a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent(tierName) + '">' + tx("Configure Proposal at sisPet B2B Desk →", "Susun Proposal di sisPet B2B Desk →") + '</a>' +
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
    return D.b2bProposals.motivationGears.map(function (g) {
      return (
        '<div class="gear-card">' +
          '<div class="gear-icon-row"><span style="font-size:24px;">' + g.icon + '</span><span class="gear-num">' + g.num + '</span></div>' +
          '<h4>' + tx(g.en, g.id) + '</h4>' +
          '<p>' + tx(g.descEn, g.descId) + '</p>' +
        '</div>'
      );
    }).join("");
  }

  function renderShell() {
    document.body.classList.add("sispet-corp-body");
    document.documentElement.setAttribute("lang", lang);
    var page = document.body.getAttribute("data-corp-page") || "home";
    var m = D.meta;
    var P = D.b2bProposals;

    var navs = [
      { id: "home",        href: "./index.html",       en: "Home",             idTxt: "Beranda",       hot: false },
      { id: "proposals",   href: "./proposals.html",   en: "🔥 B2B Proposals", idTxt: "🔥 Proposal B2B", hot: true  },
      { id: "brands",      href: "./brands.html",      en: "Brands (8)",       idTxt: "Brand (8)",     hot: false },
      { id: "solutions",   href: "./solutions.html",   en: "Products & AI",    idTxt: "Produk & AI",   hot: false },
      { id: "partnership", href: "./partnership.html", en: "B2B & ODM",        idTxt: "B2B & ODM",     hot: false },
      { id: "about",       href: "./about.html",       en: "20-Yr Milestone",  idTxt: "20 Thn",        hot: false },
      { id: "contact",     href: "./contact.html",     en: "sisPet B2B Desk",  idTxt: "sisPet B2B Desk", hot: false }
    ];

    var navHtml = navs.map(function (n) {
      var cls = [];
      if (page === n.id) cls.push("is-active");
      if (n.hot) cls.push("is-hot-nav");
      return '<a href="' + n.href + '"' + (cls.length ? ' class="' + cls.join(" ") + '"' : '') + '>' + tx(n.en, n.idTxt) + '</a>';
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
        '<span class="corp-top-entity">' + m.topIdentity + ' &nbsp;|&nbsp; <span>' + m.indonesiaEntity + '</span></span></div>' +
        '<div class="corp-top-links">' +
          '<a href="' + P.fair3CardUrl + '" target="_blank" rel="noopener" style="color:#FDE68A;font-weight:700;">★ SISTAR Fair 3-Card ↗</a>' +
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
          '<a class="corp-hdr-cta" href="./contact.html">' + tx("sisPet B2B Desk →", "sisPet B2B Desk →") + '</a>' +
          '<button type="button" class="corp-mob-btn" id="corp-mob-btn">☰</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("div");
    drw.id = "corp-mobile-drawer";
    drw.innerHTML = '<nav class="corp-mob-nav">' + mobHtml + '</nav>' +
      '<div class="corp-mob-card"><strong style="color:#FDE68A;">' + m.topIdentity + '</strong><br>' + m.indonesiaEntity +
      '<br><br><a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;">🔥 Open Official SISTAR Fair 3-Card Proposal ↗</a>' +
      '<br><br>WhatsApp: <a href="' + wa("Hello sisPet B2B Desk, I would like to discuss B2B Proposals & SISTAR Fair offers.") + '" target="_blank">' + m.whatsappDisplay + '</a>' +
      '<br>Email: <a href="mailto:' + m.email + '">' + m.email + '</a></div>';
    hdr.insertAdjacentElement("afterend", drw);

    /* Top Live Campaign Motivation Ribbon */
    var rib = document.createElement("div");
    rib.id = "corp-fair-ribbon";
    rib.className = "fair-promo-ribbon";
    rib.innerHTML =
      '<div class="fair-promo-inner">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
          '<span class="fair-promo-pill">LIVE B2B OFFER</span>' +
          '<strong>' + tx("SISTAR Fair 3-Card Win-Win Proposals: Up to 50%+ Partner Value • 5%–10% RPF Cashback • 6-Month Buy-Back Guarantee!", "Proposal Win-Win 3-Kartu SISTAR Fair: Nilai Margin ~50%+ • Cashback RPF 5%–10% • Garansi Buy-Back 6 Bulan!") + '</strong>' +
        '</div>' +
        '<div class="fair-promo-actions">' +
          '<a class="fair-promo-link" href="./proposals.html">' + tx("View B2B Offer Packages →", "Lihat Paket Proposal B2B →") + '</a>' +
          '<a class="fair-promo-link is-dark" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">SISTAR Fair #fair-3-card ↗</a>' +
        '</div>' +
      '</div>';
    drw.insertAdjacentElement("afterend", rib);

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
          '<p style="font-size:13.5px;color:#94A3B8;line-height:1.65;">' + tx("Multi-brand pet healthcare supplier, nationwide distributor, turnkey R&D/ODM manufacturer, and AI volume trading group empowering partners with Win-Win Offer Sheets.", "Grup kesehatan hewan multi-brand, distributor nasional, manufaktur R&D/ODM, dan pelopor AI Volume Trading dengan paket kemitraan Win-Win.") + '</p>' +
          '<div style="font-size:13px;"><a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;text-decoration:none;font-weight:800;">★ proposal.sistarcompany.com/sistar-fair ↗</a><br><a href="' + m.domains.sistar + '" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="' + m.domains.medix + '" target="_blank" style="color:#7DD3FC;text-decoration:none;font-weight:700;">sistar-medix ↗</a></div>' +
        '</div>' +
        '<div class="corp-ftr-col"><h4>' + tx("SISTAR 8 Brands", "8 Brand SISTAR") + '</h4><ul class="corp-ftr-links">' + bLinks + '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("B2B Proposals & Supply", "Proposal B2B & Suplai") + '</h4><ul class="corp-ftr-links">' +
          '<li><a href="./proposals.html" style="color:#FDE68A;font-weight:700;">🔥 SISTAR Fair &amp; B2B Offer Sheets</a></li>' +
          '<li><a href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">Official SISTAR Fair 3-Card ↗</a></li>' +
          '<li><a href="./solutions.html">Vaccines, Diagnostics &amp; Petfood</a></li>' +
          '<li><a href="./solutions.html">Hygienic, Litters &amp; General Living</a></li>' +
          '<li><a href="./solutions.html">Pet-Tech &amp; AI Volume Deals</a></li>' +
          '<li><a href="./partnership.html">6-Mo Buy-Back &amp; ODM R&amp;D</a></li>' +
          '<li><a href="./about.html">20-Year Milestone</a></li>' +
        '</ul></div>' +
        '<div class="corp-ftr-col"><h4>sisPet B2B Desk</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="' + wa("Hello sisPet B2B Desk (PT. SISTAR Indonesia), I would like to request an official B2B Offer Sheet.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:700;">💬 WhatsApp: ' + m.whatsappDisplay + '</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + m.email + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + m.email + '</a></p>' +
          '<p style="font-size:12.5px;margin:0;"><a href="./contact.html" style="color:#93C5FD;text-decoration:none;font-weight:700;">Configure Custom Proposal Online →</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="corp-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>SISTAR Fair 3-Card • 6-Mo Buy-Back • Volume AI Trading • Zero-Cost 2x Income • ODM</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "corp-wa-widget";
    w.innerHTML =
      '<div class="corp-wa-pop"><div class="corp-wa-hdr"><strong>sisPet B2B Desk • PT. SISTAR Indonesia</strong><span>Direct Offer Sheets &amp; Fair Deals: ' + m.whatsappDisplay + '</span></div>' +
      '<div class="corp-wa-body">' +
        '<a class="corp-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa("Hello sisPet B2B Desk, I want to claim the SISTAR Fair 3-Card Special Offer (Up to 50%+ Value / Free Goods / Buy-Back).") + '" target="_blank"><div>🔥 ' + tx("Claim SISTAR Fair 3-Card Deal", "Klaim Paket 3-Kartu SISTAR Fair") + '<small style="color:#C2410C;">Up to 50%+ Value • Free Goods • Priority Slot</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet B2B Desk, I would like the Volume-Wise / RPF Cashback & Territorial Exclusivity Proposal.") + '" target="_blank"><div>' + tx("Volume-Wise & RPF Cashback", "Proposal Volume & Cashback RPF") + '<small>5%–10% Monthly Rebate • Free Zone Delivery</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet B2B Desk, I am interested in Zero-Cost Double Income / SOD Non-Inventory / ODM Manufacturing.") + '" target="_blank"><div>' + tx("Zero-Cost 2x Income / SOD / ODM", "Zero-Cost 2x Income / SOD / ODM") + '<small>6-Mo Buy-Back • Salon/School • Custom Brand</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" style="background:#EEF2F7;border-color:#CBD5E1;color:#0B1F3A;" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener"><div>' + tx("Open Official SISTAR Fair Deck ↗", "Buka Deck Resmi SISTAR Fair ↗") + '<small style="color:#145DA0;">proposal.sistarcompany.com/sistar-fair</small></div><span>↗</span></a>' +
      '</div></div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn">💬 sisPet B2B Desk</button>';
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
        '<a href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Get Offer Sheet →", "Minta Offer Sheet →") + '</a>' +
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
        '<div class="corp-card-footer"><a href="./proposals.html">' + tx("Fair Deal Eligible", "Promo SISTAR Fair") + '</a>' +
        '<a href="./contact.html?offer=' + encodeURIComponent("Category Proposal: " + title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a></div>' +
      '</div></article>'
    );
  }

  /* ========================================================================
     1. HOME PAGE (Upgraded with SISTAR Fair 3-Card + Partner Tier Simulator)
     ======================================================================== */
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
          '<h1>' + tx("20 Years Beloved in Pet Healthcare — Powered by <em>Win-Win B2B Proposals, ODM &amp; AI Pet-Tech</em>", "20 Tahun Dipercaya di Kesehatan Hewan — Diperkuat <em>Proposal B2B Win-Win, ODM &amp; AI Pet-Tech</em>") + '</h1>' +
          '<p>' + tx("Uniting 8 signature brands, 9 clinical-to-lifestyle supply pillars, turnkey R&D/ODM manufacturing, and our high-margin SISTAR Fair 3-Card B2B Proposal System (Up to 50%+ effective partner value, 5%–10% RPF monthly cashback, and 6-month buy-back security).", "Menyatukan 8 brand unggulan, 9 kategori suplai lengkap, manufaktur R&D/ODM, serta Sistem Proposal B2B 3-Kartu SISTAR Fair (Nilai keuntungan mitra hingga ~50%+, cashback RPF 5%–10%/bulan, dan jaminan buy-back 6 bulan).") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="#fair-3-card">🔥 ' + tx("Claim SISTAR Fair 3-Card Deal →", "Klaim Paket 3-Kartu SISTAR Fair →") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./proposals.html">' + tx("B2B Offer Sheets & Rewards", "Offer Sheet & Insentif B2B") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet B2B Desk (PT. SISTAR Indonesia), I would like to receive the SISTAR Fair B2B Proposal & Offer Sheet.") + '" target="_blank">💬 sisPet B2B Desk: ' + D.meta.whatsappDisplay + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<img src="./storage/corp/b2b-fair-3card-engine.svg" alt="SISTAR Fair 3-Card Win-Win Engine" style="width:100%;height:auto;border-radius:12px;margin-bottom:14px;display:block;">' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("MOTIVATION 01 • B2B SALES, VOLUME & FAIR DEALS", "MOTIVASI 01 • PENJUALAN B2B, VOLUME & SISTAR FAIR") + '</span><h3>' + tx("Up to 50%+ Value • RPF Cashback • 6-Mo Buy-Back", "Margin ~50%+ • Cashback RPF • Garansi Buy-Back 6 Bln") + '</h3><p>' + tx("Protected territorial margins, free scheduled zone delivery, Korea/Bali mileage rewards, and O2O online orders routed directly to partner stores.", "Margin wilayah terlindungi, pengiriman rutin gratis, poin mileage tur Korea/Bali, serta limpahan order online ke toko mitra.") + '</p></div>' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("MOTIVATION 02 • ZERO-COST 2X INCOME, SOD & ODM", "MOTIVASI 02 • ZERO-COST 2X INCOME, SOD & ODM") + '</span><h3>' + tx("Asset-Light Growth & Turnkey sisLab R&D Mfg.", "Pertumbuhan Tanpa Risiko Stok & Pabrikasi ODM") + '</h3><p>' + tx("Non-inventory SOD dropship/live malls (mall.sisTV.id), salon/school dual-income upgrades, and custom private-label ODM.", "Bisnis tanpa stok (SOD), upgrade penghasilan ganda salon/akademi, serta pembuatan merek sendiri (ODM).") + '</p></div>' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-kpi-bar"><div class="corp-container"><div class="corp-kpi-grid">' + kpis + '</div></div></section>' +

      /* NEW SPOTLIGHT: SISTAR FAIR 3-CARD B2B PROPOSAL ENGINE */
      '<section class="corp-section is-alt"><div class="corp-container">' +
        buildFair3CardSection(true) +
      '</div></section>' +

      /* NEW INTERACTIVE PARTNER PROFIT & MOTIVATION SIMULATOR */
      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("INTERACTIVE B2B MOTIVATION SIMULATOR • SISPET B2B DESK", "SIMULATOR KEUNTUNGAN & INSENTIF MITRA • SISPET B2B DESK") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("See What You Unlock When You Partner with <em>SISTAR</em>", "Lihat Keuntungan Nyata Saat Bermitra dengan <em>SISTAR</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Click your preferred partnership tier below to inspect your financial margins, buy-back risk shield, free logistics, and loyalty rewards.", "Klik tingkatan kemitraan yang sesuai dengan bisnis Anda untuk melihat paket margin, garansi buy-back, subsidi logistik, dan poin reward.") + '</p>' +
        '</div>' +
        '<div id="b2b-sim-mount">' + buildSimulatorInner() + '</div>' +
      '</div></section>' +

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
          '<div class="corp-card"><div><span class="corp-chip is-highlight">LIVE PROPOSAL PORTAL</span><h3>SISTAR Fair Portal</h3><p>' + tx("Official interactive Supplier's Fair & 3-Card B2B Win-Win Offer Sheet portal.", "Portal interaktif resmi Supplier's Fair & penawaran 3-Kartu B2B SISTAR.") + '</p></div><div class="corp-card-footer"><a href="https://proposal.sistarcompany.com/sistar-fair/#fair-3-card" target="_blank">proposal.sistarcompany.com/sistar-fair ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">CORPORATE &amp; MEDIX</span><h3>SISTAR &amp; SISTAR Medix</h3><p>' + tx("Parent corporate headquarters (sistarcompany.com) & medical diagnostics sister division.", "Grup induk perusahaan (sistarcompany.com) & divisi diagnostik medis (sistar-medix).") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">SUPER-PREMIUM PORTAL</span><h3>DAZZLE Indonesia (/dazzle/)</h3><p>' + tx("Dedicated showcase for DAZZLE 100% Korean Super-Premium Pet Nutrition (SAJO HACCP, Small Breed 5mm, Pork-Free).", "Portal resmi B2B DAZZLE Super-Premium Korea (SAJO HACCP, Small Breed 5mm, 100% Pork-Free).") + '</p></div><div class="corp-card-footer"><a href="./dazzle/index.html">Open DAZZLE Portal →</a></div></div>' +
        '</div>' +
      '</div></section>';

    bindSimulatorEvents(el);
    el.querySelectorAll("[data-bf]").forEach(function (btn) {
      btn.addEventListener("click", function () { bFilter = btn.getAttribute("data-bf"); renderHome(el); });
    });
    el.querySelectorAll("[data-cf]").forEach(function (btn) {
      btn.addEventListener("click", function () { cFilter = btn.getAttribute("data-cf"); renderHome(el); });
    });
  }

  /* ========================================================================
     2. DEDICATED B2B PROPOSALS & SISTAR FAIR HUB PAGE (proposals.html)
     ======================================================================== */
  function renderProposalsPage(el) {
    var P = D.b2bProposals;
    var audienceOffers = [
      ["OFFER SHEET A • VOLUME & PROVINCIAL", "Volume-Wise Provincial Wholesaler Proposal", "Proposal Grosir Provinsi & Volume Kontainer", "Container / pallet volume discounts (up to 50% structure), territorial exclusivity, online order routing, and 30-day credit track for regular accounts.", "Struktur diskon volume kontainer/palet, hak eksklusif wilayah, limpahan order online ke jaringan Anda, dan jalur kredit 30 hari."],
      ["OFFER SHEET B • RETAIL & VET CLINIC", "SISTAR Fair Pet Shop & Vet Clinic Booster", "Paket Booster Pet Shop & Klinik Hewan", "Stacked base + Fair promo discount + high-SRP Free Goods (~50%+ effective value), 70g trial cartons, cold-chain vaccines/POC kits & 6-mo buy-back.", "Diskon berlapis + produk gratis bernilai tinggi (~50%+ nilai efektif), karton sampel 70g, vaksin/diagnostik klinik & garansi buy-back 6 bulan."],
      ["OFFER SHEET C • SALON & ACADEMY", "Zero-Cost Double Income Salon & School", "Zero-Cost Double Income Salon & Sekolah", "Free salon/school franchise upgrade paired with annual binding product commitment, Ayurvedic name-tag spa bottles, and IruKa/EduSis licensing.", "Upgrade salon/akademi tanpa biaya awal dengan komitmen suplai tahunan, program botol nama hewan Ayurveda, dan sertifikasi IruKa."],
      ["OFFER SHEET D • SOD NON-INVENTORY", "SISTAR SOD (No-Stock) & Influencer Mall", "SISTAR SOD (Tanpa Stok) & Live Mall", "Zero upfront purchasing or warehouse risk—earn profit shares via sisPet.id dropship, affiliate links, and co-branded mall.sisTV.id celebrity channels.", "Tanpa modal stok awal—raih bagi hasil penjualan melalui dropship sisPet.id, afiliasi, dan kanal live-commerce mall.sisTV.id."],
      ["OFFER SHEET E • RE-ACTIVATION & WIN-BACK", "New Account 1st/2nd Order & Win-Back Pack", "Paket Akuisisi Akun Baru & Re-Aktivasi", "Aggressive 1st & 2nd order entry incentives, product exchange offsetting for sleeping accounts, and dedicated field SPG sell-out support.", "Insentif khusus pesanan ke-1 & ke-2, opsi tukar produk (product exchange), serta dukungan tim SPG agar barang cepat terjual."],
      ["OFFER SHEET F • CUSTOM ODM & CO-BRAND", "Global Factory ODM / Private-Label Proposal", "Proposal Manufaktur ODM / Merek Sendiri", "Leverage Korea's top production capacity & 50+ years formulation heritage via sisLab R&D to launch your exclusive brand with full RA compliance.", "Manfaatkan kapasitas pabrik kelas dunia di Korea & Pusat R&D sisLab untuk meluncurkan merek eksklusif Anda lengkap dengan izin edar."]
    ].map(function (of) {
      var title = tx(of[1], of[2]);
      return (
        '<article class="corp-card">' +
          '<div><span class="corp-chip is-highlight">' + of[0] + '</span><h3>' + title + '</h3><p>' + tx(of[3], of[4]) + '</p></div>' +
          '<div class="corp-card-footer">' +
            '<a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request This Offer Sheet →", "Minta Offer Sheet Ini →") + '</a>' +
            '<a href="' + wa("Hello sisPet B2B Desk, please send me the detailed Offer Sheet for: " + title) + '" target="_blank">💬 WhatsApp</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">🔥 OFFICIAL B2B PROPOSALS, OFFER SHEETS &amp; PARTNER MOTIVATION CENTER</span>' +
          '<h1>' + tx("Special <em>Win-Win B2B Proposals</em> — High Margins, Zero Dead-Stock Risk &amp; Shared Growth", "Proposal <em>B2B Win-Win</em> — Margin Maksimal, Nol Risiko Stok Mati &amp; Tumbuh Bersama") + '</h1>' +
          '<p>' + tx("We don't just sell inventory—we engineer partner profitability. Explore our live SISTAR Fair 3-Card Deals, 8 Motivation & Risk-Shield Gears, and tailored Offer Sheets managed directly by the sisPet B2B Desk.", "Kami tidak sekadar menjual barang—kami merancang profitabilitas mitra. Jelajahi Paket 3-Kartu SISTAR Fair, 8 Insentif Penggerak Profit, dan Offer Sheet resmi yang dikelola langsung oleh sisPet B2B Desk.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("Open SISTAR Fair #fair-3-card Portal ↗", "Buka Portal Resmi SISTAR Fair ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./contact.html">' + tx("Build Custom Proposal Online", "Susun Proposal Kustom") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet B2B Desk, I would like to schedule a brief B2B Proposal & Offer Sheet consultation.") + '" target="_blank">💬 WhatsApp B2B Desk</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<img src="./storage/corp/b2b-fair-3card-engine.svg" alt="SISTAR Fair 3-Card Proposal Architecture" style="width:100%;height:auto;border-radius:12px;display:block;">' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-section is-alt"><div class="corp-container">' +
        buildFair3CardSection(false) +
      '</div></section>' +

      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("02 • PARTNER TIER & PROFITABILITY SIMULATOR", "02 • SIMULATOR LEVEL MITRA & KEUNTUNGAN") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Compare Partner Tiers &amp; <em>Unlock Progressive Benefits</em>", "Bandingkan Level Kemitraan &amp; <em>Keuntungan Berjenjang</em>") + '</h2>' +
        '</div>' +
        '<div id="b2b-sim-mount">' + buildSimulatorInner() + '</div>' +
      '</div></section>' +

      '<section class="corp-section"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker">' + tx("03 • 8 MOTIVATION & RISK-MITIGATION GEARS", "03 • 8 RODA INSENTIF & PERLINDUNGAN MITRA") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Why Top Distributors, Shops &amp; Clinics Choose <em>sisPet B2B Proposals</em>", "Mengapa Distributor, Toko &amp; Klinik Memilih <em>Proposal B2B sisPet</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Every SISTAR proposal combines aggressive financial upside with ironclad operational and inventory protection.", "Setiap proposal SISTAR memadukan insentif finansial agresif dengan perlindungan stok dan dukungan pemasaran nyata.") + '</p>' +
        '</div>' +
        '<div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div>' +
      '</div></section>' +

      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("04 • READY-TO-DISPATCH OFFER SHEETS BY AUDIENCE", "04 • DAFTAR OFFER SHEET SIAP KIRIM SESUAI KEBUTUHAN") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Select Your <em>Official SISTAR Offer Sheet</em> Package", "Pilih Paket <em>Offer Sheet Resmi SISTAR</em> Anda") + '</h2>' +
        '</div>' +
        '<div class="corp-grid-3">' + audienceOffers + '</div>' +
      '</div></section>';

    bindSimulatorEvents(el);
  }

  function renderBrandsPage(el) {
    var rows = D.brands.map(function (b) {
      var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
      var chans = b.channels.map(function (c) { return '<span class="corp-chip" style="margin-right:5px;">' + c + '</span>'; }).join("");
      var extra = b.id === "dazzle" ? '<a class="corp-btn corp-btn-navy" href="./dazzle/index.html">' + tx("Open Live DAZZLE Portal ↗", "Buka Portal DAZZLE ↗") + '</a>' : '<a class="corp-btn corp-btn-outline" href="./proposals.html">' + tx("View Fair 3-Card Perks →", "Lihat Promo SISTAR Fair →") + '</a>';
      return (
        '<article id="' + b.id + '" class="dossier-row">' +
          '<div><img class="brand-crest-img" src="' + b.img + '" alt="' + b.name + '"><div style="margin-top:8px;">' + chans + '</div></div>' +
          '<div><span class="corp-chip is-highlight">' + tx(b.badgeEn, b.badgeId) + '</span>' +
            '<h3 style="font-size:26px;font-weight:800;color:var(--corp-navy);margin:8px 0 4px;">' + b.name + '</h3>' +
            '<div class="corp-brand-tagline" style="font-size:15px;">“' + tx(b.tagEn, b.tagId) + '”</div>' +
            '<p style="font-size:14.8px;color:var(--corp-ink);">' + tx(b.descEn, b.descId) + '</p>' +
            '<ul class="corp-bullet-list">' + feats + '</ul>' +
            '<div class="corp-btn-row" style="margin-top:14px;"><a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Request Brand Offer Sheet →", "Minta Offer Sheet Brand →") + '</a><a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet B2B Desk, I would like B2B Offer Sheet & Fair terms for brand: " + b.name) + '" target="_blank">💬 WhatsApp</a>' + extra + '</div>' +
          '</div></article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ SISTAR MULTI-BRAND PORTFOLIO (8 CORE BRANDS)</span>' +
        '<h1>' + tx("Eight Specialized Pet Healthcare Brands — Eligible for <em>SISTAR Fair Win-Win Proposals</em>", "Delapan Brand Kesehatan Hewan — Didukung <em>Proposal Win-Win SISTAR Fair</em>") + '</h1>' +
        '<p>' + tx("Combine multiple SISTAR brands under one consolidated B2B Offer Sheet to unlock higher volume discounts, RPF cashbacks, and 6-month buy-back protection.", "Gabungkan beberapa brand SISTAR dalam satu Offer Sheet B2B untuk membuka diskon volume lebih besar, cashback RPF, dan jaminan buy-back 6 bulan.") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container">' + rows + '</div></section>';
  }

  function renderSolutionsPage(el) {
    var cards = D.categories.map(catCardHtml).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ 9 PRODUCT CATEGORIES, PET-TECH &amp; AI VOLUME TRADING</span>' +
        '<h1>' + tx("One-Stop B2B Supply — Backed by <em>Volume-Wise AI Deals &amp; Offer Sheets</em>", "Pusat Suplai One-Stop B2B — Didukung <em>Volume AI Deal &amp; Offer Sheet</em>") + '</h1>' +
        '<p>' + tx("Consolidate procurement across Vaccines, Diagnostics, Petfood, Nutrients, Hygienic Items, Litters, Grooming, Living, and Pet-Tech with guaranteed supply & buy-back safety.", "Pusatkan pengadaan Vaksin, Diagnostik, Petfood, Suplemen, Kebersihan, Pasir Kucing, Salon, hingga Pet-Tech dengan jaminan rantai pasok & buy-back.") + '</p>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + cards + '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildFair3CardSection(true) + '</div></section>';
  }

  function renderPartnershipPage(el) {
    var tracks = [
      ["TRACK 01 • VOLUME & TERRITORY", "Regional Exclusive Distributor & Volume Deal", "Distributor Eksklusif Wilayah & Volume Deal", "Up to 50% volume structure, territorial exclusivity, SISTAR online order routing to your network, and 30-day repeat credit track.", "Struktur margin volume maksimal, eksklusivitas wilayah, limpahan order online ke jaringan Anda & jalur kredit 30 hari."],
      ["TRACK 02 • SISTAR FAIR RETAIL", "Pet Shop • Vet Clinic • Pet Salon Fair Pack", "Paket SISTAR Fair Toko • Klinik • Salon", "Stacked Fair discount + Free Goods (~50%+ value), 6-month buy-back guarantee, 70g trial boxes, and free sisCart O2O booking.", "Diskon berlapis Fair + Barang Gratis (~50%+ nilai), garansi buy-back 6 bulan, sampel 70g & booking peta sisCart."],
      ["TRACK 03 • ZERO-COST 2X INCOME", "Salon / School Upgrade & SOD Non-Inventory", "Zero-Cost Double Income & Bisnis Tanpa Stok", "Free franchise/salon upgrade with binding annual order, IruKa/EduSis licensing, or zero-stock dropship & mall.sisTV.id live commerce.", "Upgrade waralaba salon/sekolah tanpa biaya awal, sertifikasi IruKa, atau reseller tanpa stok (SISTAR SOD) & live mall."],
      ["TRACK 04 • ODM & CO-BRANDING", "Turnkey ODM Manufacturing (sisLab & Korea)", "Manufaktur Private-Label ODM & Co-Branding", "Access Korea's #1 production capacity & 50-yr formulation heritage via sisLab R&D, localized packaging, and full RA licensing.", "Akses pabrik kapasitas tinggi di Korea & Pusat R&D sisLab untuk merek eksklusif Anda lengkap dengan izin regulasi RA."],
      ["TRACK 05 • MILEAGE & VIP CLUB", "VIP sisMarket Dealer & Korea/Bali Rewards", "Dealer VIP sisMarket & Reward Korea/Bali", "Membership Tiers I/II/III accumulating Purchase-Mileage for business support funds, cashback, Korea factory tours & Bali trips.", "Program Membership I/II/III dengan poin mileage untuk dana promosi, cashback, tur pabrik Korea, dan wisata luar negeri."],
      ["TRACK 06 • TECH & REFERRAL", "AI / IT Co-Development & Referral Rewards", "Kolaborasi AI / IT & Komisi Referensi B2B", "Co-develop IoT/SaaS with our 3-yr IT company, or earn direct cash/credit bonuses by referring new wholesale customers to SISTAR.", "Kolaborasi pengembangan teknologi AI/IoT, atau raih komisi tunai langsung dengan mereferensikan mitra grosir baru."]
    ].map(function (t) {
      var title = tx(t[1], t[2]);
      return '<div class="corp-card"><div><span class="corp-chip is-highlight">' + t[0] + '</span><h3>' + title + '</h3><p>' + tx(t[3], t[4]) + '</p></div>' +
        '<div class="corp-card-footer"><a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a><a href="' + wa("Hello sisPet B2B Desk, I would like to discuss: " + title) + '" target="_blank">💬 WhatsApp</a></div></div>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container">' +
        '<span class="corp-kicker-dark">✦ B2B PARTNERSHIP, MOTIVATION &amp; ODM DEVELOPMENT</span>' +
        '<h1>' + tx("Six Win-Win Partnership Pathways Backed by <em>Ironclad Risk Protection</em>", "Enam Jalur Kemitraan Win-Win dengan <em>Perlindungan Risiko Penuh</em>") + '</h1>' +
        '<p>' + tx("Explore our 8 Partner Motivation Gears below or open the official SISTAR Fair 3-Card Proposal portal.", "Jelajahi 8 Roda Insentif Mitra di bawah atau buka langsung portal resmi 3-Kartu SISTAR Fair.") + '</p>' +
        '<div class="corp-btn-row"><a class="corp-btn corp-btn-primary" href="./proposals.html">🔥 ' + tx("View SISTAR Fair 3-Card Offers →", "Lihat Paket 3-Kartu SISTAR Fair →") + '</a><a class="corp-btn corp-btn-glass" href="' + D.b2bProposals.fair3CardUrl + '" target="_blank">proposal.sistarcompany.com/sistar-fair ↗</a></div>' +
      '</div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + tracks + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">8 PARTNER MOTIVATION GEARS</span><h2 class="corp-sec-title">' + tx("Built-In Financial, Logistical &amp; <em>Buy-Back Guarantees</em>", "Insentif Finansial, Logistik Gratis &amp; <em>Garansi Buy-Back</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>';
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
        '<div class="corp-grid-3">' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">PARENT GROUP &amp; INDONESIA HQ</span><h3>SISTAR Company &amp; PT. SISTAR Indonesia</h3><p>' + tx("Guided by 'Makes Meaningful Differences in Life', operating cross-border healthcare, R&D, Regulatory Affairs (RA), and nationwide Indonesian distribution.", "Menaungi bisnis kesehatan lintas negara, R&D, perizinan regulasi (RA), dan jaringan distribusi nasional di Indonesia.") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">MEDICAL &amp; DIAGNOSTIC DIVISION</span><h3>SISTAR Medix</h3><p>' + tx("Medical devices, clinical analyzers, and diagnostic technology sister division driving synergy with sisPet Veterinary Diagnostics & Clinical Edition.", "Divisi alat kesehatan & diagnostik medis yang memperkuat lini Diagnostik Veteriner dan Clinical Edition sisPet.") + '</p></div><div class="corp-card-footer"><a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a></div></div>' +
          '<div class="corp-card"><div><span class="corp-chip is-highlight">B2B PROPOSAL PORTAL</span><h3>SISTAR Fair Proposal Hub</h3><p>' + tx("Live interactive Supplier's Fair & 3-Card Win-Win Offer Sheet platform for Indonesian & regional partners.", "Platform proposal interaktif resmi Supplier's Fair & 3-Kartu Win-Win untuk mitra B2B.") + '</p></div><div class="corp-card-footer"><a href="https://proposal.sistarcompany.com/sistar-fair/#fair-3-card" target="_blank">proposal.sistarcompany.com/sistar-fair ↗</a></div></div>' +
        '</div>' +
      '</div></section>';
  }

  /* ========================================================================
     6. UPGRADED SISPET B2B DESK & OFFER SHEET PROPOSAL BUILDER (contact.html)
     ======================================================================== */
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
    if (preOffer && offerOptions.indexOf(preOffer) === -1) {
      offerOptions.unshift(preOffer);
    }
    var offerOptsHtml = offerOptions.map(function (o) {
      var sel = (preOffer && o === preOffer) ? " selected" : "";
      return '<option value="' + o + '"' + sel + '>' + o + '</option>';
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
          '<span class="corp-kicker-dark">✦ SISPET B2B DESK • OFFICIAL OFFER SHEET &amp; PROPOSAL CONCIERGE</span>' +
          '<h1>' + tx("Claim Your <em>SISTAR Fair Offer Sheet</em> &amp; Custom B2B Proposal", "Klaim <em>Offer Sheet SISTAR Fair</em> &amp; Proposal B2B Kustom Anda") + '</h1>' +
          '<p>' + tx("Select your desired SISTAR Fair 3-Card package, check the motivation incentives most valuable to your business, and dispatch directly to our executive B2B Desk via WhatsApp (081 394 411 002) or Email (sispet@sistarcompany.com).", "Pilih paket 3-Kartu SISTAR Fair yang Anda inginkan, centang program insentif & garansi buy-back yang paling dibutuhkan bisnis Anda, lalu kirim langsung ke sisPet B2B Desk.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("Reference: SISTAR Fair #fair-3-card ↗", "Referensi: SISTAR Fair #fair-3-card ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./proposals.html">' + tx("Compare All Offer Packages", "Bandingkan Semua Paket") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<img src="./storage/corp/b2b-fair-3card-engine.svg" alt="SISTAR Fair 3-Card Engine" style="width:100%;height:auto;border-radius:12px;display:block;">' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-section"><div class="corp-container"><div class="smart-layout">' +
        '<aside class="smart-panel">' +
          '<span class="corp-chip is-highlight" style="margin-bottom:10px;">DIRECT EXECUTIVE DESK</span>' +
          '<h3 style="margin-top:0;color:var(--corp-navy);">sisPet B2B Desk Registry</h3>' +
          '<p><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p>📱 WhatsApp: <a href="' + wa("Hello sisPet B2B Desk / PT. SISTAR Indonesia") + '" target="_blank" style="color:var(--corp-wa);font-weight:800;">' + m.whatsappDisplay + '</a><br>' +
          '✉ Email: <a href="mailto:' + m.email + '" style="color:var(--corp-azure);font-weight:800;">' + m.email + '</a></p>' +
          '<div style="padding:14px;border-radius:12px;background:var(--corp-orange-soft);border:1px solid rgba(232,93,42,0.3);margin:16px 0;">' +
            '<strong style="display:block;font-size:12.5px;color:var(--corp-orange-dark);margin-bottom:4px;">🔥 SISTAR Fair 3-Card Portal</strong>' +
            '<a href="' + P.fair3CardUrl + '" target="_blank" rel="noopener" style="font-size:13px;font-weight:800;color:var(--corp-navy);">proposal.sistarcompany.com/sistar-fair/#fair-3-card ↗</a>' +
          '</div>' +
          '<hr style="border:none;border-top:1px solid var(--corp-border);margin:16px 0;">' +
          '<p style="font-size:13.5px;line-height:1.85;margin:0;"><a href="https://sispet.sistarcompany.com">sispet.sistarcompany.com</a><br>' +
          '<a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><br>' +
          '<a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a><br>' +
          '<a href="./dazzle/index.html">sispet.sistarcompany.com/dazzle ↗</a></p>' +
        '</aside>' +

        '<div class="smart-panel">' +
          '<span class="corp-kicker is-orange">WIN-WIN OFFER SHEET &amp; PROPOSAL BUILDER</span>' +
          '<h3 style="margin:4px 0 16px;font-size:23px;color:var(--corp-navy);">' + tx("Configure Your B2B Deal &amp; Motivation Package", "Susun Paket Penawaran &amp; Insentif B2B Anda") + '</h3>' +

          '<div class="smart-field"><label class="lbl">' + tx("1. Select B2B Offer Sheet / SISTAR Fair Package", "1. Pilih Paket Offer Sheet / SISTAR Fair") + '</label>' +
            '<select id="f-offer">' + offerOptsHtml + '</select></div>' +

          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("2. Partner Business Type &amp; Target Scale", "2. Tipe Bisnis &amp; Skala Pembelian") + '</label>' +
              '<select id="f-scale">' +
                '<option>Priority Fair Reseller Slot (Starter Pack + Free Goods)</option>' +
                '<option>Monthly Rolling Forecast (RPF >= IDR 5M–10M+ Cashback)</option>' +
                '<option>Provincial Wholesaler / Container-Pallet Volume Deal</option>' +
                '<option>Vet Clinic / Therapeutic Grooming Salon / School</option>' +
                '<option>SISTAR SOD Non-Inventory / Influencer Mall / Custom ODM</option>' +
              '</select></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("3. Preferred Payment / Commercial Option", "3. Preferensi Pembayaran / Termin") + '</label>' +
              '<select id="f-pay">' +
                '<option>Advance / COD (Unlock Extra Margin Bonus)</option>' +
                '<option> initial Advance + 30-Day Credit Track on Repeat RPF</option>' +
                '<option>Zero-Cost Double Income / SOD Profit-Share Model</option>' +
              '</select></div>' +
          '</div>' +

          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("4. Company / Store / Clinic Name &amp; PIC", "4. Nama Perusahaan / Toko / Klinik &amp; PIC") + '</label><input type="text" id="f-comp" placeholder="PT. ... / Pet Shop / Dr. ..."></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("5. Territory (City / Province) &amp; WhatsApp/Email", "5. Kota / Provinsi &amp; Kontak WhatsApp/Email") + '</label><input type="text" id="f-loc" placeholder="Jakarta / Surabaya / +62 812..."></div>' +
          '</div>' +

          '<div class="smart-field"><label class="lbl">' + tx("6. Motivation &amp; Risk-Shield Benefits to Include", "6. Program Insentif &amp; Perlindungan yang Diinginkan") + '</label><div class="smart-chk-grid">' + motChecks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("7. Target SISTAR Brands (8 Portfolio)", "7. Pilihan Brand SISTAR") + '</label><div class="smart-chk-grid">' + bChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("8. Target Product &amp; AI Solution Pillars", "8. Pilihan Kategori Produk &amp; AI") + '</label><div class="smart-chk-grid">' + cChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("9. Additional Notes / Monthly Forecast Idea", "9. Catatan Tambahan / Estimasi Kebutuhan") + '</label><textarea id="f-note" placeholder="Tell us your target launch date, store count, or specific SKU requests..."></textarea></div>' +

          '<pre class="smart-preview" id="f-prev"></pre>' +
          '<div class="corp-btn-row" style="margin-top:0;">' +
            '<button type="button" class="corp-btn corp-btn-wa" id="f-wa">💬 ' + tx("Send Proposal Request to sisPet B2B Desk (WA)", "Kirim Permintaan Proposal ke WA B2B Desk") + '</button>' +
            '<button type="button" class="corp-btn corp-btn-primary" id="f-mail">✉ ' + tx("Send Formal Request via Email", "Kirim Resmi via Email") + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';

    function buildMsg() {
      var mots = []; el.querySelectorAll(".cb-mot:checked").forEach(function (c) { mots.push(c.value); });
      var brs  = []; el.querySelectorAll(".cb-br:checked").forEach(function (c) { brs.push(c.value); });
      var cts  = []; el.querySelectorAll(".cb-cat:checked").forEach(function (c) { cts.push(c.value); });
      var txt =
        "[sisPet B2B Desk — SISTAR Fair & Win-Win Proposal Request]\n" +
        "• Offer Package: " + document.getElementById("f-offer").value + "\n" +
        "• Partner Scale: " + document.getElementById("f-scale").value + "\n" +
        "• Payment Track: " + document.getElementById("f-pay").value + "\n" +
        "• Partner / PIC: " + (document.getElementById("f-comp").value || "(To be provided)") + "\n" +
        "• Territory & Contact: " + (document.getElementById("f-loc").value || "-") + "\n" +
        "• Requested Perks: " + (mots.join(" | ") || "Standard Fair Perks") + "\n" +
        "• Target Brands: " + (brs.join(", ") || "Multi-Brand") + "\n" +
        "• Target Pillars: " + (cts.join(", ") || "Multi-Category") + "\n" +
        "• Notes: " + (document.getElementById("f-note").value || "-") + "\n" +
        "• Ref: https://proposal.sistarcompany.com/sistar-fair/#fair-3-card";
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
      window.location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("[sisPet B2B Desk — Offer Sheet Request] " + comp) + "&body=" + encodeURIComponent(buildMsg());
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
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();