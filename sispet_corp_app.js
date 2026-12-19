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

  /* Reusable Dual Korean Live Portals Spotlight (DAZZLE x CA KOREA) */
  function buildDualLivePortalsSpotlight(includeMatrix) {
    var LP = D.livePortals;
    if (!LP) return "";

    function renderPortalCard(p, isWarm) {
      var links = p.deepLinks.map(function (dl) {
        return '<a class="portal-deep-item" href="' + dl.href + '"><span>' + tx(dl.en, dl.id) + '</span><span>↗</span></a>';
      }).join("");

      return (
        '<article class="portal-showcase-card">' +
          '<div class="portal-sc-banner">' +
            '<img class="sc-bg" src="' + p.photo + '" alt="' + p.titleEn + '" loading="lazy">' +
            '<span class="portal-sc-domain">🌐 ' + p.domainLabel + '</span>' +
            '<div class="portal-sc-headline">' +
              '<small>' + tx(p.kickerEn, p.kickerId) + '</small>' +
              '<h3>' + tx(p.titleEn, p.titleId) + '</h3>' +
            '</div>' +
            '<img class="portal-sc-crest" src="' + p.crest + '" alt="' + p.titleEn + ' Crest" loading="lazy">' +
          '</div>' +
          '<div class="portal-sc-body">' +
            '<div>' +
              '<p style="font-size:13.8px;color:var(--corp-muted);line-height:1.65;margin:0;">' + tx(p.descEn, p.descId) + '</p>' +
              '<div class="portal-deep-grid">' + links + '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
              '<a class="corp-btn ' + (isWarm ? 'corp-btn-primary' : 'corp-btn-navy') + '" style="flex:1;" href="' + p.homeHref + '">' + tx("Open Live Portal ↗", "Buka Portal Resmi ↗") + '</a>' +
              '<a class="corp-btn corp-btn-outline" href="' + p.catalogHref + '">' + tx("Full SKU Catalog →", "Katalog Lengkap →") + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    var matrixBlock = "";
    if (includeMatrix && Array.isArray(LP.channelMatrix)) {
      var rows = LP.channelMatrix.map(function (r) {
        return (
          '<tr>' +
            '<td style="font-weight:800;color:var(--corp-navy);">' + tx(r.chEn, r.chId) + '</td>' +
            '<td style="color:var(--corp-muted);font-size:12.8px;">' + tx(r.focusEn, r.focusId) + '</td>' +
            '<td><a class="ctx-pill-link is-warm" href="' + r.dazzleLink.href + '">' + tx(r.dazzleLink.en, r.dazzleLink.id) + '</a></td>' +
            '<td><a class="ctx-pill-link" href="' + r.caLink.href + '">' + tx(r.caLink.en, r.caLink.id) + '</a></td>' +
          '</tr>'
        );
      }).join("");

      matrixBlock =
        '<div style="margin-top:32px;">' +
          '<div style="margin-bottom:14px;">' +
            '<span class="corp-chip is-highlight">' + tx("CHANNEL-MATCHED KOREAN NUTRITION GUIDE", "PANDUAN PEMILIHAN PRODUK KOREA PER KANAL") + '</span>' +
            '<h3 style="font-size:20px;font-weight:800;color:var(--corp-navy);margin:8px 0 4px;">' + tx("Which Korean Sub-Portal Fits Your B2B Channel?", "Rekomendasi Kombinasi DAZZLE &amp; CA KOREA Berdasarkan Kanal Bisnis Anda") + '</h3>' +
            '<p style="font-size:13.5px;color:var(--corp-muted);margin:0;">' + tx("Actual SKU mix and commercial terms vary by territory and order tier; click any lineup below to inspect detailed specifications.", "Kombinasi SKU dan ketentuan grosir menyesuaikan wilayah serta skala pesanan; klik tautan di bawah untuk melihat spesifikasi detail.") + '</p>' +
          '</div>' +
          '<div class="portal-matrix-wrap">' +
            '<table class="portal-matrix-table">' +
              '<thead><tr>' +
                '<th>' + tx("Partner Business Channel", "Kanal Bisnis Mitra") + '</th>' +
                '<th>' + tx("Key Merchandising Focus", "Fokus Utama Penjualan") + '</th>' +
                '<th>DAZZLE (/dazzle)</th>' +
                '<th>CA KOREA (/ca-korea)</th>' +
              '</tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="portal-duo-grid">' +
        renderPortalCard(LP.dazzle, true) +
        renderPortalCard(LP.caKorea, false) +
      '</div>' +
      matrixBlock
    );
  }

  /* 6-Tile Clickable Visual Ecosystem Lookbook Gallery */
  function buildVisualLookbookSection() {
    var tiles = [
      { href: "./solutions.html",                        img: "./storage/photos/hero-vet-dog.jpg",       tag: "VET CLINICS & HOSPITALS",  en: "Clinical Diagnostics & Cold-Chain Vaccines", id: "Vaksin Rantai Dingin & Diagnostik Klinik", subEn: "Clinical Edition • POC Kits • SISTAR Medix", subId: "Clinical Edition • Rapid Test • SISTAR Medix", ctaEn: "Explore Clinical Supply →", ctaId: "Lihat Suplai Klinik →" },
      { href: "./dazzle/index.html",                     img: "./storage/photos/brand-dazzle-photo.jpg", tag: "DAZZLE LIVE PORTAL",        en: "DAZZLE Korean Super-Premium Nutrition",      id: "Nutrisi Super-Premium Korea DAZZLE",       subEn: "SAJO 70-Yr HACCP • 5mm Small Breed • FLUTD", subId: "SAJO HACCP • 5mm Small Breed • FLUTD", ctaEn: "Open sispet.../dazzle ↗", ctaId: "Buka Portal /dazzle ↗" },
      { href: "./ca-korea/index.html",                   img: "./storage/photos/brand-cakorea-photo.jpg",tag: "CA KOREA LIVE PORTAL",      en: "CA KOREA 28-SKU Full-Spectrum B2B",          id: "Portofolio 28 SKU Korea CA KOREA",         subEn: "Newell Grain-Free • New Blue Cat 7–20kg • Treats", subId: "Newell Grain-Free • New Blue Cat 7–20kg", ctaEn: "Open sispet.../ca-korea ↗", ctaId: "Buka Portal /ca-korea ↗" },
      { href: "./brands.html#ayurvedic",                 img: "./storage/photos/hero-grooming-spa.jpg",  tag: "THERAPEUTIC PET SALONS",   en: "Ayurvedic Spa & Salon Add-On Treats",        id: "Spa Salon Ayurveda & Camilan Grooming",    subEn: "IruKa School • Tear-Stain Soft • Newell Snacks", subId: "Sekolah IruKa • Soft Tear-Stain • Newell", ctaEn: "View Salon Ecosystem →", ctaId: "Lihat Ekosistem Salon →" },
      { href: "./dazzle/manufacturing-ingredients.html", img: "./storage/photos/hero-rnd-lab.jpg",       tag: "KOREAN HACCP & SISLAB R&D",en: "Verified Korean Mills & Turnkey ODM",        id: "Pabrik HACCP Korea & R&D Manufaktur ODM",  subEn: "SAJO DONGAONE • CA KOREA • Team RA Compliance", subId: "SAJO DONGAONE • CA KOREA • Izin Tim RA", ctaEn: "Inspect Korean Mfg QC ↗", ctaId: "Lihat Standar Pabrik ↗" },
      { href: "./proposals.html",                        img: "./storage/photos/hero-b2b-warehouse.jpg", tag: "VOLUME-WISE LOGISTICS",    en: "Container, Pallet & 6-Mo Exchange Deals",    id: "Kontainer, Palet & Tukar Stok 6 Bulan",    subEn: "SISTAR Fair 3-Card • Free Scheduled RPF Delivery", subId: "SISTAR Fair 3-Card • Gratis Kirim RPF", ctaEn: "View B2B Proposals →", ctaId: "Lihat Proposal B2B →" }
    ];

    var html = tiles.map(function (t) {
      return (
        '<a class="lookbook-tile" href="' + t.href + '">' +
          '<img src="' + t.img + '" alt="' + t.en + '" loading="lazy">' +
          '<div class="lookbook-overlay">' +
            '<small>' + t.tag + '</small>' +
            '<strong>' + tx(t.en, t.id) + '</strong>' +
            '<span>' + tx(t.subEn, t.subId) + '</span>' +
            '<span class="lookbook-cta">' + tx(t.ctaEn, t.ctaId) + '</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker">' + tx("VISUAL ECOSYSTEM • CLICK ANY PILLAR TO EXPLORE", "EKOSISTEM VISUAL • KLIK UNTUK MENJELAJAHI PORTAL") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Inside <em>sisPet Inc., DAZZLE &amp; CA KOREA</em> Operations", "Operasional Terpadu <em>sisPet Inc., DAZZLE &amp; CA KOREA</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Connecting Korean HACCP/feed manufacturing and sisLab R&D directly with Indonesian veterinary clinics, pet shops, salons, and regional wholesalers.", "Menghubungkan pabrik pakan Korea dan R&D sisLab langsung dengan klinik hewan, pet shop, salon grooming, serta grosir regional di Indonesia.") + '</p>' +
        '</div>' +
        '<div class="lookbook-grid">' + html + '</div>' +
      '</div></section>'
    );
  }

  /* Reusable SISTAR Fair 3-Card Spotlight (#fair-3-card) */
  function buildFair3CardSection(showFullLink) {
    var P = D.b2bProposals;
    var fairPhotos = [
      "./storage/photos/brand-dazzle-photo.jpg",
      "./storage/photos/brand-cakorea-photo.jpg",
      "./storage/photos/hero-b2b-partnership.jpg"
    ];
    var fairPortalLinks = [
      { en: "Eligible: DAZZLE Catalog ↗", id: "Berlaku: Katalog DAZZLE ↗", href: "./dazzle/shop.html" },
      { en: "Eligible: CA KOREA 7–20kg Bulk ↗", id: "Berlaku: Bulk CA KOREA ↗", href: "./ca-korea/shop.html" },
      { en: "DAZZLE & CA KOREA B2B Terms ↗", id: "Program B2B DAZZLE & CA KOREA ↗", href: "./ca-korea/b2b-partnership.html" }
    ];

    var cardsHtml = P.fairCards.map(function (fc, idx) {
      var title = tx(fc.titleEn, fc.titleId);
      var bullets = (lang === "id" ? fc.bulletsId : fc.bulletsEn).map(function (b) { return '<li>' + b + '</li>'; }).join("");
      var claimHref = "./contact.html?offer=" + encodeURIComponent(fc.offerCode);
      var waMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to claim / receive the official Offer Sheet for: " + fc.offerCode;
      var pImg = fairPhotos[idx % fairPhotos.length];
      var pl = fairPortalLinks[idx % fairPortalLinks.length];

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
            '<div style="margin-bottom:14px;"><a href="' + pl.href + '" style="color:#FDE68A;font-family:var(--corp-font-mono);font-size:11.5px;font-weight:700;text-decoration:underline;">' + tx(pl.en, pl.id) + '</a></div>' +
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
              tx("3 High-Impact Win-Win Deals Across <em>DAZZLE, CA KOREA &amp; SISTAR Lines</em>", "3 Penawaran Win-Win untuk <em>Lini DAZZLE, CA KOREA &amp; Portofolio SISTAR</em>") +
            '</h2>' +
            '<p style="margin:0;font-size:14.5px;color:#E2E8F0 !important;">' +
              tx("Synchronized with proposal.sistarcompany.com/sistar-fair/#fair-3-card — combining stacked margins, RPF monthly cashbacks, and 6-month stock exchange security.", "Terintegrasi dengan proposal.sistarcompany.com/sistar-fair/#fair-3-card — margin berlapis, cashback RPF bulanan, dan perlindungan tukar stok 6 bulan.") +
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
          '<p style="font-size:14.5px;color:var(--corp-muted);line-height:1.68;margin:0 0 14px 0;">' + tx(cur.descEn, cur.descId) + '</p>' +
          '<div class="ctx-links-row" style="margin-bottom:18px;">' +
            '<a class="ctx-pill-link is-warm" href="./dazzle/shop.html">' + tx("Browse DAZZLE SKUs ↗", "Lihat SKU DAZZLE ↗") + '</a>' +
            '<a class="ctx-pill-link" href="./ca-korea/shop.html">' + tx("Browse CA KOREA 28 SKUs ↗", "Lihat 28 SKU CA KOREA ↗") + '</a>' +
          '</div>' +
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
      "./storage/photos/brand-dazzle-photo.jpg",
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

  /* Header & Footer Shell with Brand Portal Dropdown & Contextual Footer Links */
  function renderShell() {
    document.body.classList.add("sispet-corp-body");
    document.documentElement.setAttribute("lang", lang);
    var page = document.body.getAttribute("data-corp-page") || "home";
    var m = D.meta;
    var P = D.b2bProposals;

    var navHtml =
      '<a href="./index.html"' + (page === "home" ? ' class="is-active"' : '') + '>' + tx("Home", "Beranda") + '</a>' +
      '<div class="corp-nav-item">' +
        '<a href="./brands.html"' + (page === "brands" ? ' class="is-active"' : '') + '>' + tx("Our Brands (9) ▾", "Brand Kami (9) ▾") + '</a>' +
        '<div class="corp-nav-dropdown">' +
          '<a href="./brands.html"><span>' + tx("All 9 SISTAR Brands Overview", " Ikhtisar 9 Brand SISTAR") + '</span><span class="dd-badge is-blue">9 Brands</span></a>' +
          '<div class="dd-divider"></div>' +
          '<a href="./dazzle/index.html"><span>🇰🇷 DAZZLE Super-Premium Portal</span><span class="dd-badge">/dazzle ↗</span></a>' +
          '<a href="./ca-korea/index.html"><span>🇰🇷 CA KOREA B2B Portal</span><span class="dd-badge">/ca-korea ↗</span></a>' +
          '<div class="dd-divider"></div>' +
          '<a href="./brands.html#scarlett"><span>Scarlett • Forever Young • N.B.S.</span><span>→</span></a>' +
          '<a href="./brands.html#clinical"><span>Clinical • Botanical • Ayurvedic • IruKa</span><span>→</span></a>' +
        '</div>' +
      '</div>' +
      '<a href="./solutions.html"' + (page === "solutions" ? ' class="is-active"' : '') + '>' + tx("Products & AI", "Produk & AI") + '</a>' +
      '<a href="./partnership.html"' + (page === "partnership" ? ' class="is-active"' : '') + '>' + tx("Partnership & ODM", "Kemitraan & ODM") + '</a>' +
      '<a href="./about.html"' + (page === "about" ? ' class="is-active"' : '') + '>' + tx("20-Yr Milestone", "20 Thn Milestone") + '</a>' +
      '<a href="./contact.html"' + (page === "contact" ? ' class="is-active"' : '') + '>' + tx("Contact", "Kontak") + '</a>';

    var mobHtml =
      '<a href="./index.html"><span>' + tx("Home", "Beranda") + '</span><span>→</span></a>' +
      '<a href="./brands.html"><span>' + tx("Our Brands (9)", "Brand Kami (9)") + '</span><span>→</span></a>' +
      '<a href="./dazzle/index.html" style="color:var(--corp-orange-dark);"><span>🇰🇷 DAZZLE Live Portal (/dazzle)</span><span>↗</span></a>' +
      '<a href="./ca-korea/index.html" style="color:var(--corp-azure);"><span>🇰🇷 CA KOREA Live Portal (/ca-korea)</span><span>↗</span></a>' +
      '<a href="./solutions.html"><span>' + tx("Products & AI (9 Pillars)", "Produk & AI (9 Kategori)") + '</span><span>→</span></a>' +
      '<a href="./partnership.html"><span>' + tx("Partnership & ODM", "Kemitraan & ODM") + '</span><span>→</span></a>' +
      '<a href="./about.html"><span>' + tx("20-Yr Milestone", "20 Thn Milestone") + '</span><span>→</span></a>' +
      '<a href="./contact.html"><span>' + tx("Contact", "Kontak") + '</span><span>→</span></a>' +
      '<a href="./proposals.html" style="color:var(--corp-orange-dark);"><span>🔥 ' + tx("B2B Proposals", "Proposal B2B") + '</span><span>→</span></a>';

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
          '<a href="' + m.domains.dazzle + '" style="color:#86EFAC;font-weight:700;">DAZZLE Portal ↗</a>' +
          '<a href="' + m.domains.caKorea + '" style="color:#7DD3FC;font-weight:700;">CA KOREA Portal ↗</a>' +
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
    drw.innerHTML = '<nav class="corp-mob-nav">' + mobHtml + '</nav>' +
      '<div class="corp-mob-card"><strong style="color:#FDE68A;">' + m.topIdentity + '</strong><br><a href="' + m.domains.ptSistar + '" target="_blank" class="pt-inline-link">' + m.indonesiaEntity + ' ↗</a>' +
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
    var bLinks = D.brands.map(function (b) {
      var suffix = (b.id === "dazzle" || b.id === "ca-korea") ? " ↗" : "";
      return '<li><a href="' + b.href + '">' + b.name + suffix + '</a></li>';
    }).join("");
    ftr.innerHTML =
      '<div class="corp-container"><div class="corp-ftr-grid">' +
        '<div class="corp-ftr-col">' +
          '<div class="corp-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
          '<div class="corp-ftr-sub">' + m.indonesiaEntity + ' • 20 Years Beloved in Pet Healthcare</div>' +
          '<p style="font-size:13.5px;color:#94A3B8;line-height:1.65;">' + tx("Multi-brand pet healthcare supplier, nationwide distributor, turnkey R&D/ODM manufacturer, and AI volume trading group.", "Grup kesehatan hewan multi-brand, distributor nasional, manufaktur R&D/ODM, dan pelopor AI Volume Trading.") + '</p>' +
          '<div style="font-size:13px;line-height:1.8;">' +
            '<a href="./dazzle/index.html" style="color:#86EFAC;text-decoration:none;font-weight:800;">🇰🇷 sispet.sistarcompany.com/dazzle ↗</a><br>' +
            '<a href="./ca-korea/index.html" style="color:#7DD3FC;text-decoration:none;font-weight:800;">🇰🇷 sispet.sistarcompany.com/ca-korea ↗</a><br>' +
            '<a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;text-decoration:none;font-weight:800;">★ proposal.sistarcompany.com/sistar-fair ↗</a><br>' +
            '<a href="' + m.domains.sistar + '" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="' + m.domains.medix + '" target="_blank" style="color:#CBD5E1;text-decoration:none;font-weight:700;">sistar-medix ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-ftr-col"><h4>' + tx("SISTAR 9 Brands", "9 Brand SISTAR") + '</h4><ul class="corp-ftr-links">' + bLinks + '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Live Catalogs & Proposals", "Katalog Aktif & Proposal") + '</h4><ul class="corp-ftr-links">' +
          '<li><a href="./proposals.html" style="color:#FDE68A;font-weight:700;">🔥 SISTAR Fair &amp; B2B Proposals</a></li>' +
          '<li><a href="./dazzle/shop.html" style="color:#86EFAC;font-weight:700;">DAZZLE Super-Premium SKUs ↗</a></li>' +
          '<li><a href="./ca-korea/shop.html" style="color:#7DD3FC;font-weight:700;">CA KOREA 28-SKU Master Catalog ↗</a></li>' +
          '<li><a href="./solutions.html">Vaccines, Diagnostics &amp; Petfood</a></li>' +
          '<li><a href="./solutions.html">Hygienic, Litters &amp; General Living</a></li>' +
          '<li><a href="./partnership.html">6-Mo Exchange &amp; ODM R&amp;D</a></li>' +
          '<li><a href="./about.html">20-Year Milestone</a></li>' +
        '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Direct Contact", "Kontak Resmi") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong><a href="./index.html" style="color:#FFF;text-decoration:none;">' + m.topIdentity + '</a></strong><br><a href="' + m.domains.ptSistar + '" target="_blank" class="pt-inline-link">' + m.indonesiaEntity + ' ↗</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to inquire about partnership & supply.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:700;">💬 WhatsApp: ' + m.whatsappDisplay + '</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + m.email + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + m.email + '</a></p>' +
          '<p style="font-size:12.5px;margin:0;"><a href="./contact.html" style="color:#93C5FD;text-decoration:none;font-weight:700;">Online Inquiry &amp; Offer Builder →</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="corp-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>DAZZLE (/dazzle) • CA KOREA (/ca-korea) • AI Volume Trading • ODM • Shop / Clinic / Salon</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "corp-wa-widget";
    w.innerHTML =
      '<div class="corp-wa-pop"><div class="corp-wa-hdr"><strong>sisPet Inc. • PT. SISTAR Indonesia</strong><span>Direct WhatsApp: ' + m.whatsappDisplay + '</span></div>' +
      '<div class="corp-wa-body">' +
        '<a class="corp-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa("Hello sisPet Inc., I want to claim the SISTAR Fair 3-Card Offer (DAZZLE / CA KOREA / SISTAR Brands).") + '" target="_blank"><div>🔥 ' + tx("SISTAR Fair 3-Card Offer", "Paket 3-Kartu SISTAR Fair") + '<small style="color:#C2410C;">Up to 50%+ Value • Free Goods • Exchange</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like B2B Offer Sheets for DAZZLE Super-Premium & CA KOREA (28 SKUs).") + '" target="_blank"><div>' + tx("DAZZLE & CA KOREA B2B Supply", "Suplai Grosir DAZZLE & CA KOREA") + '<small>1.5kg Retail to 20kg Bulk • Zero SRP</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I am interested in ODM Manufacturing / AI Pet-Tech / Academy Partnership.") + '" target="_blank"><div>' + tx("ODM, AI Tech & Academy", "Manufaktur ODM, AI & Akademi") + '<small>sisLab R&D • Zero-Cost 2x Income</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn">💬 ' + tx("WhatsApp Inquiry", "WhatsApp Kami") + '</button>';
    document.body.appendChild(w);
    document.getElementById("corp-wa-btn").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("is-open"); });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) w.classList.remove("is-open"); });
  }

  /* Photo-Rich Brand Card with Contextual Deep-Links for DAZZLE & CA KOREA */
  function brandCardHtml(b) {
    var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
    var pSrc = b.photo || "./storage/photos/cat-03-petfood.jpg";

    var quickLinksHtml = "";
    if (Array.isArray(b.quickLinks) && b.quickLinks.length > 0) {
      var pills = b.quickLinks.map(function (ql) {
        return '<a class="ctx-pill-link' + (b.id === "dazzle" ? " is-warm" : "") + '" href="' + ql.href + '">' + tx(ql.en, ql.id) + '</a>';
      }).join("");
      quickLinksHtml =
        '<div class="ctx-links-box">' +
          '<span class="ctx-links-lbl">' + tx("Direct Sub-Portal Pages:", "Akses Cepat Halaman Produk:") + '</span>' +
          '<div class="ctx-links-row">' + pills + '</div>' +
        '</div>';
    }

    var primaryLinkTxt = (b.id === "dazzle")
      ? tx("Open DAZZLE Portal ↗", "Buka Portal DAZZLE ↗")
      : (b.id === "ca-korea" ? tx("Open CA KOREA Portal ↗", "Buka Portal CA KOREA ↗") : tx("Brand Dossier", "Profil Brand"));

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
        quickLinksHtml +
      '</div><div class="corp-card-footer">' +
        '<a href="' + b.href + '">' + primaryLinkTxt + '</a>' +
        '<a href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Get Offer Sheet →", "Minta Offer Sheet →") + '</a>' +
      '</div></article>'
    );
  }

  /* Photo-Rich Category Card with Content-Matched Sub-Portal Links */
  function catCardHtml(c) {
    var title = tx(c.en, c.id);
    var pSrc = c.photo || "./storage/photos/cat-03-petfood.jpg";

    var ctxHtml = "";
    if (Array.isArray(c.contextLinks) && c.contextLinks.length > 0) {
      var links = c.contextLinks.map(function (cl) {
        return '<a class="ctx-pill-link' + (cl.warm ? ' is-warm' : '') + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      ctxHtml =
        '<div class="ctx-links-box">' +
          '<span class="ctx-links-lbl">' + tx("Live Korean Catalogs in This Category:", "Katalog Aktif pada Kategori Ini:") + '</span>' +
          '<div class="ctx-links-row">' + links + '</div>' +
        '</div>';
    }

    return (
      '<article class="corp-card"><div>' +
        '<div class="card-photo-banner">' +
          '<img src="' + pSrc + '" alt="' + title + '" loading="lazy">' +
          '<span class="card-photo-pill">' + c.icon + ' ' + c.code + '</span>' +
        '</div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + tx(c.descEn, c.descId) + '</p>' +
        ctxHtml +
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
          '<p>' + tx("Modeled on leading US multi-brand pet manufacturers and one-stop distributors, sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia unite 9 signature brands—including live Korean B2B portals for DAZZLE (/dazzle) and CA KOREA (/ca-korea, 28 SKUs)—with 9 supply pillars, turnkey R&D/ODM, and Win-Win B2B Proposals.", "Mengadopsi arsitektur produsen multi-brand & distributor one-stop terkemuka AS, sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menyatukan 9 brand unggulan—termasuk portal resmi B2B Korea DAZZLE (/dazzle) dan CA KOREA (/ca-korea, 28 SKU)—dengan 9 pilar suplai, R&D/ODM, dan Proposal Win-Win.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="#live-korean-portals">' + tx("Explore DAZZLE & CA KOREA Portals →", "Jelajahi Portal DAZZLE & CA KOREA →") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./proposals.html">🔥 ' + tx("SISTAR Fair B2B Proposals", "Proposal SISTAR Fair") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to discuss partnership & supply.") + '" target="_blank">💬 WhatsApp: ' + D.meta.whatsappDisplay + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<div class="hero-photo-mosaic">' +
            '<div class="hero-mosaic-main"><img src="./storage/photos/hero-vet-dog.jpg" alt="Veterinary & Pet Healthcare"><span class="hero-img-caption">20+ YRS CLINICAL &amp; PET HEALTHCARE</span></div>' +
            '<div class="hero-mosaic-stack">' +
              '<a class="hero-mosaic-sub" href="./dazzle/index.html" style="display:block;"><img src="./storage/photos/brand-dazzle-photo.jpg" alt="DAZZLE Portal"><span class="hero-img-caption">DAZZLE PORTAL (/dazzle) ↗</span></a>' +
              '<a class="hero-mosaic-sub" href="./ca-korea/index.html" style="display:block;"><img src="./storage/photos/brand-cakorea-photo.jpg" alt="CA KOREA Portal"><span class="hero-img-caption">CA KOREA 28 SKUS (/ca-korea) ↗</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">' + tx("LIVE KOREAN B2B CATALOGS", "KATALOG B2B KOREA AKTIF") + '</span><h3>' + tx("Direct Access to DAZZLE &amp; CA KOREA SKU Specs", "Akses Langsung Spesifikasi SKU DAZZLE &amp; CA KOREA") + '</h3><p>' + tx("Inspect clinical 5mm/FLUTD super-premium formulas (/dazzle) or 28 grain-free to 20kg cattery/kennel bulk lines (/ca-korea).", "Lihat formula super-premium klinis 5mm/FLUTD (/dazzle) atau 28 lini grain-free hingga bulk komersial 20kg (/ca-korea).") + '</p></div>' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-kpi-bar"><div class="corp-container"><div class="corp-kpi-grid">' + kpis + '</div></div></section>' +

      /* NEW DEDICATED CONTEXTUAL SPOTLIGHT: DAZZLE x CA KOREA LIVE PORTALS */
      '<section id="live-korean-portals" class="corp-section is-alt" style="scroll-margin-top:120px;"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("FLAGSHIP KOREAN IMPORT PORTALS • DIRECT SKU & B2B ACCESS", "PORTAL RESMI IMPOR KOREA • AKSES LANGSUNG KATALOG & B2B") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Two Dedicated Korean Pet Nutrition Portals — <em>Tailored by Market &amp; Channel</em>", "Dua Portal Khusus Nutrisi Hewan Korea — <em>Terstruktur Sesuai Segmen Pasar</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Jump directly into our specialized product portals to review guaranteed analysis, Korean HACCP/feed manufacturing credentials, and channel-protected wholesale programs.", "Masuk langsung ke masing-masing portal brand untuk meninjau analisis nutrisi, sertifikasi pabrik Korea, serta program kemitraan grosir B2B.") + '</p>' +
        '</div>' +
        buildDualLivePortalsSpotlight(true) +
      '</div></section>' +

      /* 9 BRANDS WITH REAL PHOTOS + FLOATING EMBLEMS + DEEP LINKS */
      '<section class="corp-section"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("OUR BRANDS • SISTAR MULTI-BRAND PORTFOLIO", "PORTOFOLIO 9 BRAND UTAMA SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("Nine Signature Brands Built for <em>Every Pet Healthcare Channel</em>", "Sembilan Brand Spesialis untuk <em>Setiap Kanal Kesehatan Hewan</em>") + '</h2>' +
        '<p class="corp-sec-desc">' + tx("Spanning culinary feline diets, canine longevity, clinical therapeutics, Ayurvedic grooming spas, and live Korean portals (DAZZLE & CA KOREA).", "Mencakup nutrisi kuliner kucing, vitalitas anjing, perawatan klinis dokter hewan, spa salon Ayurveda, serta portal aktif Korea (DAZZLE & CA KOREA).") + '</p></div>' +
        '<div class="corp-filter-bar">' +
          '<button class="corp-filter-btn' + (bFilter==="all"?" is-active":"") + '" data-bf="all">' + tx("All 9 Brands", "Semua 9 Brand") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="nutrition"?" is-active":"") + '" data-bf="nutrition">' + tx("Pet Nutrition (4)", "Nutrisi (4)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="clinical"?" is-active":"") + '" data-bf="clinical">' + tx("Clinical & N.B.S. (2)", "Klinis & Sains (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="wellness"?" is-active":"") + '" data-bf="wellness">' + tx("Botanical & Ayurvedic (2)", "Botani & Spa (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="ecosystem"?" is-active":"") + '" data-bf="ecosystem">' + tx("IruKa Ecosystem (1)", "Ekosistem IruKa (1)") + '</button>' +
        '</div>' +
        '<div class="corp-grid-4">' + bGrid + '</div>' +
      '</div></section>' +

      /* 6-TILE CLICKABLE VISUAL OPERATIONS GALLERY */
      buildVisualLookbookSection() +

      /* 9 PRODUCT & AI CATEGORIES WITH CONTEXTUAL SUB-PORTAL PILLS */
      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker">' + tx("PRODUCTS & SOLUTIONS • 9 SUPPLY PILLARS", "9 KATEGORI PRODUK & SOLUSI AI") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("From <em>Vaccines &amp; Diagnostics</em> to Korean Petfood, Litters &amp; AI Tech", "Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood Korea, Pasir &amp; Solusi AI") + '</h2></div>' +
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

      /* 20-YR MILESTONE & 4-PORTAL CORPORATE ECOSYSTEM */
      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("20-YEAR MILESTONE & CORPORATE ECOSYSTEM", "MILESTONE 20 TAHUN & EKOSISTEM GRUP SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("20 Years Dedicated to Pet Healthcare — <em>Connected Across Live Portals</em>", "20 Tahun Dedikasi Kesehatan Hewan — <em>Terhubung di Seluruh Portal Resmi</em>") + '</h2></div>' +
        '<div class="corp-timeline" style="margin-bottom:32px;">' + miles + '</div>' +
        '<div class="corp-grid-4">' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/hero-b2b-partnership.jpg" alt="SISTAR Fair" loading="lazy"><span class="card-photo-pill">LIVE PROPOSAL HUB</span></div><h3>SISTAR Fair Portal</h3><p>' + tx("Official Supplier's Fair & 3-Card Win-Win Offer Sheet portal.", "Portal interaktif Supplier's Fair & penawaran 3-Kartu Win-Win SISTAR.") + '</p></div><div class="corp-card-footer"><a href="https://proposal.sistarcompany.com/sistar-fair/#fair-3-card" target="_blank">proposal.sistarcompany.com/sistar-fair ↗</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/cat-02-diagnostics.jpg" alt="SISTAR Medix" loading="lazy"><span class="card-photo-pill">CORPORATE &amp; MEDIX</span></div><h3>SISTAR &amp; PT. SISTAR Indonesia</h3><p>' + tx("Parent group (sistarcompany.com), PT. SISTAR Indonesia HQ & SISTAR Medix diagnostics.", "Grup induk (sistarcompany.com), kantor pusat PT. SISTAR Indonesia & SISTAR Medix.") + '</p></div><div class="corp-card-footer"><a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a><a href="https://sistar-medix.sistarcompany.com" target="_blank">Medix ↗</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-dazzle-photo.jpg" alt="DAZZLE Korea" loading="lazy"><span class="card-photo-pill">SUPER-PREMIUM PORTAL</span></div><h3>DAZZLE (/dazzle)</h3><p>' + tx("Korean Super-Premium Pet Nutrition (SAJO HACCP, Small Breed 5mm, FLUTD & Soft Gen-2).", "Portal resmi DAZZLE Super-Premium Korea (SAJO HACCP, Small Breed 5mm, FLUTD & Soft Gen-2).") + '</p></div><div class="corp-card-footer"><a href="./dazzle/index.html">sispet.../dazzle →</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-cakorea-photo.jpg" alt="CA KOREA" loading="lazy"><span class="card-photo-pill">28 KOREAN SKUS PORTAL</span></div><h3>CA KOREA (/ca-korea)</h3><p>' + tx("28 Korean Dog, Cat & Treat SKUs: Newell Grain-Free, New Blue Cat (7–20kg), Friend & Pro Kennel.", "28 SKU Nutrisi Anjing, Kucing & Camilan Korea: Newell Grain-Free, New Blue Cat & Pro Kennel.") + '</p></div><div class="corp-card-footer"><a href="./ca-korea/index.html">sispet.../ca-korea →</a></div></div>' +
        '</div>' +
      '</div></section>';

    el.querySelectorAll("[data-bf]").forEach(function (btn) {
      btn.addEventListener("click", function () { bFilter = btn.getAttribute("data-bf"); renderHome(el); linkifyPtSistarInDom(el); });
    });
    el.querySelectorAll("[data-cf]").forEach(function (btn) {
      btn.addEventListener("click", function () { cFilter = btn.getAttribute("data-cf"); renderHome(el); linkifyPtSistarInDom(el); });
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
    var offerCtxLinks = [
      [
        { en: "CA KOREA 15–20kg Bulk B2B ↗", id: "Bulk 15–20kg CA KOREA ↗", href: "./ca-korea/b2b-partnership.html" },
        { en: "DAZZLE 15kg & B2B Program ↗", id: "Bulk 15kg & B2B DAZZLE ↗", href: "./dazzle/b2b-partnership.html", warm: true }
      ],
      [
        { en: "DAZZLE 5mm, FLUTD & 70g×150 ↗", id: "DAZZLE 5mm & Sampel 70g ↗", href: "./dazzle/shop.html", warm: true },
        { en: "CA KOREA Newell & 10 Snacks ↗", id: "Newell & 10 Camilan CA KOREA ↗", href: "./ca-korea/shop.html" }
      ],
      [
        { en: "Salon Add-On: DAZZLE Tear-Stain ↗", id: "DAZZLE Soft Tear-Stain ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html", warm: true },
        { en: "Newell Grooming Snacks ↗", id: "Camilan Newell 10-in-1 ↗", href: "./ca-korea/product__newell-pet-snack-10.html" }
      ],
      [
        { en: "DAZZLE Retail Lineup ↗", id: "Lini Ritel DAZZLE ↗", href: "./dazzle/index.html", warm: true },
        { en: "CA KOREA Newell Retail Packs ↗", id: "Lini Ritel Newell ↗", href: "./ca-korea/product__newell-grainfree-dog-2kg.html" }
      ],
      [
        { en: "DAZZLE Trial-Driven Sell-Out ↗", id: "Konversi Sampel DAZZLE ↗", href: "./dazzle/b2b-partnership.html", warm: true },
        { en: "CA KOREA High-Turnover SKUs ↗", id: "SKU Perputaran Cepat CA KOREA ↗", href: "./ca-korea/category-cat.html" }
      ],
      [
        { en: "Ref: SAJO 70-Yr HACCP Plant ↗", id: "Ref: Pabrik SAJO HACCP ↗", href: "./dazzle/manufacturing-ingredients.html", warm: true },
        { en: "Ref: CA KOREA Feed Mfg QC ↗", id: "Ref: Standar Pabrik CA KOREA ↗", href: "./ca-korea/manufacturing-quality.html" }
      ]
    ];

    var audienceOffers = [
      ["OFFER SHEET A • VOLUME & PROVINCIAL", "Volume-Wise Provincial Wholesaler Proposal", "Proposal Grosir Provinsi & Volume Kontainer", "Container / pallet volume discounts, territorial exclusivity, online order routing, and 30-day credit track across CA KOREA (7kg–20kg) & DAZZLE.", "Struktur diskon volume kontainer/palet, hak eksklusif wilayah, limpahan order online & jalur kredit 30 hari untuk CA KOREA & DAZZLE."],
      ["OFFER SHEET B • RETAIL & VET CLINIC", "SISTAR Fair Pet Shop & Vet Clinic Booster", "Paket Booster Pet Shop & Klinik Hewan", "Stacked base + Fair promo discount + high-SRP Free Goods (~50%+ value), DAZZLE 70g trial cartons, Newell Grain-Free & 6-mo exchange.", "Diskon berlapis + produk gratis (~50%+ nilai efektif), sampel DAZZLE 70g, Newell Grain-Free & perlindungan tukar stok 6 bulan."],
      ["OFFER SHEET C • SALON & ACADEMY", "Zero-Cost Double Income Salon & School", "Zero-Cost Double Income Salon & Sekolah", "Salon/school franchise upgrade paired with Ayurvedic spa bottles, DAZZLE Tear-Stain Soft add-ons, Newell snacks & IruKa licensing.", "Upgrade salon/akademi dengan botol nama hewan Ayurveda, DAZZLE Soft Tear-Stain, camilan Newell & sertifikasi IruKa."],
      ["OFFER SHEET D • SOD NON-INVENTORY", "SISTAR SOD (No-Stock) & Influencer Mall", "SISTAR SOD (Tanpa Stok) & Live Mall", "Build online pet revenue without upfront warehouse stock via sisPet.id dropship, affiliate links, and mall.sisTV.id celebrity channels.", "Raih bagi hasil penjualan online tanpa beban stok gudang melalui dropship sisPet.id, afiliasi, dan live-commerce mall.sisTV.id."],
      ["OFFER SHEET E • LAUNCH & WIN-BACK", "New Account 1st/2nd Order & Win-Back Pack", "Paket Akuisisi Akun Baru & Re-Aktivasi", "1st & 2nd order entry incentives, product exchange offsetting, and field SPG sell-out support for fast shelf rotation.", "Insentif pesanan ke-1 & ke-2, opsi tukar produk (product exchange), serta dukungan tim SPG lapangan."],
      ["OFFER SHEET F • CUSTOM ODM & CO-BRAND", "Korean & Global Factory ODM Proposal", "Proposal Manufaktur ODM / Merek Sendiri", "Leverage verified Korean production capacity (proven by our DAZZLE & CA KOREA supply lines) and sisLab R&D for your private label.", "Manfaatkan jaringan pabrik teruji di Korea (seperti lini DAZZLE & CA KOREA) dan Pusat R&D sisLab untuk merek eksklusif Anda."]
    ].map(function (of, i) {
      var title = tx(of[1], of[2]);
      var pills = (offerCtxLinks[i] || []).map(function (cl) {
        return '<a class="ctx-pill-link' + (cl.warm ? ' is-warm' : '') + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      return (
        '<article class="corp-card">' +
          '<div><div class="card-photo-banner"><img src="' + offerPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + of[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(of[3], of[4]) + '</p>' +
          '<div class="ctx-links-box"><span class="ctx-links-lbl">' + tx("Matched Product Portals:", "Portal Produk Terkait:") + '</span><div class="ctx-links-row">' + pills + '</div></div>' +
          '</div>' +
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
          '<h1>' + tx("Special <em>Win-Win Proposals</em> — High Margins, Stock Exchange Protection &amp; Shared Growth", "Proposal <em>Win-Win</em> — Margin Optimal, Perlindungan Tukar Stok &amp; Tumbuh Bersama") + '</h1>' +
          '<p>' + tx("Explore our live SISTAR Fair 3-Card Deals, Partner Tier Simulator, and Offer Sheets applicable across DAZZLE (/dazzle), CA KOREA (/ca-korea, 28 SKUs), and all SISTAR lines.", "Jelajahi Paket 3-Kartu SISTAR Fair, Simulator Level Mitra, dan Offer Sheet resmi untuk lini DAZZLE (/dazzle), CA KOREA (/ca-korea, 28 SKU), serta seluruh portofolio SISTAR.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("Open SISTAR Fair #fair-3-card ↗", "Buka Portal SISTAR Fair ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./dazzle/b2b-partnership.html">DAZZLE B2B ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./ca-korea/b2b-partnership.html">CA KOREA B2B ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-b2b-partnership.jpg" alt="B2B Partnership Consultation"><span class="hero-img-caption">SISTAR FAIR WIN-WIN DEALERSHIP • DAZZLE &amp; CA KOREA ELIGIBLE</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildFair3CardSection(false) + '</div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("PARTNER TIER SIMULATOR", "SIMULATOR LEVEL MITRA") + '</span><h2 class="corp-sec-title">' + tx("Compare Partner Tiers &amp; <em>Unlock Progressive Perks</em>", "Bandingkan Level Kemitraan &amp; <em>Keuntungan Berjenjang</em>") + '</h2></div><div id="b2b-sim-mount">' + buildSimulatorInner() + '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker">' + tx("8 MOTIVATION & RISK-SHIELD GEARS", "8 RODA INSENTIF & PERLINDUNGAN MITRA") + '</span><h2 class="corp-sec-title">' + tx("Financial Upside Paired with <em>6-Month Stock Exchange Security</em>", "Insentif Finansial dengan <em>Perlindungan Tukar Stok 6 Bulan</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("TAILORED OFFER SHEETS", "DAFTAR OFFER SHEET RESMI") + '</span><h2 class="corp-sec-title">' + tx("Select Your <em>Official SISTAR Offer Sheet</em>", "Pilih Paket <em>Offer Sheet Resmi SISTAR</em>") + '</h2></div><div class="corp-grid-3">' + audienceOffers + '</div></div></section>';

    bindSimulatorEvents(el);
  }

  /* 3. BRANDS PAGE (Dual Real Lifestyle Photo + Emblem + Deep SKU Links) */
  function renderBrandsPage(el) {
    var rows = D.brands.map(function (b) {
      var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
      var chans = b.channels.map(function (c) { return '<span class="corp-chip" style="margin-right:5px;margin-bottom:5px;">' + c + '</span>'; }).join("");
      var extra = b.id === "dazzle"
        ? '<a class="corp-btn corp-btn-navy" href="./dazzle/index.html">' + tx("Open Live DAZZLE Portal ↗", "Buka Portal DAZZLE ↗") + '</a>'
        : (b.id === "ca-korea"
            ? '<a class="corp-btn corp-btn-navy" href="./ca-korea/index.html">' + tx("Open Live CA KOREA Portal ↗", "Buka Portal CA KOREA ↗") + '</a>'
            : '<a class="corp-btn corp-btn-outline" href="./proposals.html">' + tx("View Fair 3-Card Perks →", "Lihat Promo SISTAR Fair →") + '</a>');

      var deepBox = "";
      if (Array.isArray(b.quickLinks) && b.quickLinks.length > 0) {
        var pills = b.quickLinks.map(function (ql) {
          return '<a class="ctx-pill-link' + (b.id === "dazzle" ? " is-warm" : "") + '" href="' + ql.href + '">' + tx(ql.en, ql.id) + '</a>';
        }).join("");
        var domTxt = b.id === "dazzle" ? "sispet.sistarcompany.com/dazzle" : "sispet.sistarcompany.com/ca-korea";
        deepBox =
          '<div class="ctx-links-box" style="margin-top:14px;">' +
            '<span class="ctx-links-lbl">🌐 ' + domTxt + ' — ' + tx("Direct Subpages:", "Tautan Langsung Sub-Halaman:") + '</span>' +
            '<div class="ctx-links-row">' + pills + '</div>' +
          '</div>';
      }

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
            deepBox +
            '<div class="corp-btn-row" style="margin-top:16px;"><a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Request Brand Offer Sheet →", "Minta Offer Sheet Brand →") + '</a><a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc., I would like distribution & Offer Sheet details for brand: " + b.name) + '" target="_blank">💬 WhatsApp</a>' + extra + '</div>' +
          '</div></article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ SISTAR MULTI-BRAND PORTFOLIO (9 CORE BRANDS)</span>' +
        '<h1>' + tx("Nine Specialized Pet Healthcare Brands for <em>Retail, Clinics, Salons &amp; ODM</em>", "Sembilan Brand Kesehatan Hewan untuk <em>Ritel, Klinik, Salon &amp; ODM</em>") + '</h1>' +
        '<p>' + tx("Featuring dedicated live Korean B2B portals for DAZZLE (sispet.sistarcompany.com/dazzle) and CA KOREA (sispet.sistarcompany.com/ca-korea) alongside our clinical, botanical, Ayurvedic, and O2O brands.", "Dilengkapi portal B2B aktif untuk DAZZLE (sispet.sistarcompany.com/dazzle) dan CA KOREA (sispet.sistarcompany.com/ca-korea) bersama lini klinis, botani, Ayurveda, dan akademi O2O kami.") + '</p>' +
        '<div class="corp-btn-row">' +
          '<a class="corp-btn corp-btn-primary" href="./dazzle/index.html">🇰🇷 DAZZLE Live Portal ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./ca-korea/index.html">🇰🇷 CA KOREA Portal (28 SKUs) ↗</a>' +
        '</div></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-cat-wellness.jpg" alt="SISTAR Brand Portfolio"><span class="hero-img-caption">9 SIGNATURE BRANDS • 2 LIVE KOREAN SUB-PORTALS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildDualLivePortalsSpotlight(false) + '</div></section>' +
      '<section class="corp-section"><div class="corp-container">' + rows + '</div></section>';
  }

  /* 4. SOLUTIONS PAGE (9 Categories with Context Pills + Korean Nutrition Matrix) */
  function renderSolutionsPage(el) {
    var cards = D.categories.map(catCardHtml).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ 9 PRODUCT CATEGORIES, PET-TECH &amp; AI VOLUME TRADING</span>' +
        '<h1>' + tx("One-Stop Supply — From <em>Vaccines &amp; Diagnostics</em> to Korean Petfood, Litters &amp; AI Tech", "Pusat Suplai One-Stop — Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood Korea, Pasir &amp; AI") + '</h1>' +
        '<p>' + tx("Consolidate procurement across clinical biologicals, DAZZLE Super-Premium (/dazzle), CA KOREA 28-SKU Dog/Cat/Treat lines (/ca-korea), litters, salon equipment, and AI volume deals.", "Pusatkan pengadaan Vaksin, Diagnostik, DAZZLE Super-Premium (/dazzle), 28 SKU Anjing/Kucing/Camilan CA KOREA (/ca-korea), Pasir Kucing, Salon, hingga Pet-Tech.") + '</p>' +
        '<div class="corp-btn-row">' +
          '<a class="corp-btn corp-btn-primary" href="./dazzle/shop.html">DAZZLE SKU Catalog ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./ca-korea/shop.html">CA KOREA 28-SKU Catalog ↗</a>' +
        '</div></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/cat-02-diagnostics.jpg" alt="Diagnostics and Solutions"><span class="hero-img-caption">9 COMPREHENSIVE CLINICAL, NUTRITIONAL &amp; AI PILLARS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + cards + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("LIVE KOREAN PETFOOD & TREAT CATALOGS", "KATALOG AKTIF PAKAN & CAMILAN KOREA") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Direct Product &amp; Channel Matching: <em>DAZZLE vs. CA KOREA</em>", "Pemetaan Produk &amp; Kanal B2B: <em>DAZZLE vs. CA KOREA</em>") + '</h2>' +
        '</div>' +
        buildDualLivePortalsSpotlight(true) +
      '</div></section>' +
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
    var trackLinks = [
      [
        { en: "CA KOREA 15–20kg Volume B2B ↗", id: "Program Grosir CA KOREA ↗", href: "./ca-korea/b2b-partnership.html" },
        { en: "DAZZLE Regional B2B Program ↗", id: "Program B2B DAZZLE ↗", href: "./dazzle/b2b-partnership.html", warm: true }
      ],
      [
        { en: "DAZZLE 5mm, FLUTD & 70g×150 ↗", id: "DAZZLE 5mm & Sampel 70g ↗", href: "./dazzle/index.html", warm: true },
        { en: "CA KOREA Newell & Retail Snacks ↗", id: "Newell & Camilan Ritel ↗", href: "./ca-korea/shop.html" }
      ],
      [
        { en: "Salon Add-On: DAZZLE Tear-Stain ↗", id: "DAZZLE Soft Tear-Stain ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html", warm: true },
        { en: "Newell 10-in-1 Reward Snacks ↗", id: "Camilan Newell 10 Varian ↗", href: "./ca-korea/category-treats.html" }
      ],
      [
        { en: "SAJO DONGAONE 70-Yr HACCP ↗", id: "Pabrik SAJO HACCP (/dazzle) ↗", href: "./dazzle/manufacturing-ingredients.html", warm: true },
        { en: "CA KOREA Feed Mfg Standards ↗", id: "Standar Pabrik CA KOREA ↗", href: "./ca-korea/manufacturing-quality.html" }
      ],
      [
        { en: "SISTAR Fair 3-Card Rewards →", id: "Insentif 3-Kartu SISTAR Fair →", href: "./proposals.html", warm: true }
      ],
      [
        { en: "DAZZLE Direct Inquiry Desk ↗", id: "Meja Kontak DAZZLE ↗", href: "./dazzle/contact-us.html", warm: true },
        { en: "CA KOREA SKU Offer Desk ↗", id: "Meja Offer Sheet CA KOREA ↗", href: "./ca-korea/contact-us.html" }
      ]
    ];

    var tracks = [
      ["TRACK 01 • VOLUME & TERRITORY", "Regional Exclusive Distributor & Volume Deal", "Distributor Eksklusif Wilayah & Volume Deal", "Volume container/pallet tiers across CA KOREA (New Blue Cat 7kg–20kg, Pro Kennel) & DAZZLE (1.5kg/15kg), territorial exclusivity, and online order routing.", "Skema kontainer/palet untuk CA KOREA (New Blue Cat 7kg–20kg, Pro Kennel) & DAZZLE (1.5kg/15kg), hak eksklusif wilayah & limpahan order online."],
      ["TRACK 02 • TRI-CHANNEL RETAIL", "Pet Shop • Vet Clinic • Pet Salon Accounts", "Kemitraan Pet Shop • Klinik Hewan • Salon", "Stacked Fair discount + Free Goods, 6-month exchange protection, DAZZLE 70g trial boxes, Newell Grain-Free, cold-chain vaccines & sisCart map booking.", "Diskon berlapis Fair + Barang Gratis, tukar stok 6 bulan, sampel DAZZLE 70g, Newell Grain-Free, vaksin klinik & booking peta sisCart."],
      ["TRACK 03 • ZERO-COST 2X INCOME", "Salon / School Upgrade & SOD Non-Inventory", "Zero-Cost Double Income & Bisnis Tanpa Stok", "Salon/school franchise upgrade with IruKa/EduSis licensing, functional salon checkout treats, or non-inventory dropship & mall.sisTV.id live commerce.", "Upgrade waralaba salon/sekolah dengan sertifikasi IruKa, produk kasir salon, atau reseller tanpa stok (SISTAR SOD) & live mall."],
      ["TRACK 04 • ODM & CO-BRANDING", "Turnkey ODM Manufacturing (sisLab & Korea)", "Manufaktur Private-Label ODM & Co-Branding", "Leverage verified Korean production capabilities (demonstrated across our SAJO DONGAONE /dazzle & /ca-korea lines) plus sisLab R&D and Team RA licensing.", "Manfaatkan kapabilitas pabrik pakan teruji di Korea (seperti pada lini /dazzle & /ca-korea) bersama Pusat R&D sisLab dan perizinan Tim RA."],
      ["TRACK 05 • MILEAGE & VIP CLUB", "VIP sisMarket Dealer & Korea/Bali Rewards", "Dealer VIP sisMarket & Reward Korea/Bali", "Membership Tiers I/II/III accumulating Purchase-Mileage for business support funds, cashback, Korean factory tours & Bali trips.", "Program Membership I/II/III dengan poin mileage untuk dana promosi, cashback, tur pabrik Korea, dan wisata luar negeri."],
      ["TRACK 06 • TECH & GLOBAL", "AI / IT Co-Development & Global Principals", "Kolaborasi AI / IT & Prinsipal Global", "Co-develop IoT/SaaS with our 3-yr IT company, or launch your overseas brand in Indonesia with dedicated B2B sub-portals like /dazzle & /ca-korea.", "Kolaborasi teknologi AI/IoT atau luncurkan brand global Anda di Indonesia lengkap dengan sub-portal B2B khusus seperti /dazzle & /ca-korea."]
    ].map(function (t, i) {
      var title = tx(t[1], t[2]);
      var pills = (trackLinks[i] || []).map(function (cl) {
        return '<a class="ctx-pill-link' + (cl.warm ? ' is-warm' : '') + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      return (
        '<div class="corp-card"><div>' +
          '<div class="card-photo-banner"><img src="' + trackPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + t[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(t[3], t[4]) + '</p>' +
          '<div class="ctx-links-box"><span class="ctx-links-lbl">' + tx("Reference Pages:", "Halaman Referensi:") + '</span><div class="ctx-links-row">' + pills + '</div></div>' +
          '</div>' +
          '<div class="corp-card-footer"><a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a><a href="' + wa("Hello sisPet Inc., I would like to discuss: " + title) + '" target="_blank">💬 WhatsApp</a></div></div>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ PARTNERSHIP, DISTRIBUTION &amp; ODM DEVELOPMENT</span>' +
        '<h1>' + tx("Six Win-Win Partnership Pathways Backed by <em>Korean Mills, R&amp;D &amp; Exchange Safety</em>", "Enam Jalur Kemitraan Win-Win dengan <em>Pabrik Korea, R&amp;D &amp; Tukar Stok</em>") + '</h1>' +
        '<p>' + tx("Inspect our live Korean brand implementations (/dazzle & /ca-korea) and choose the commercial or ODM track aligned with your business.", "Tinjau implementasi nyata portal brand Korea kami (/dazzle & /ca-korea) dan pilih jalur distribusi atau ODM yang sesuai bagi bisnis Anda.") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-rnd-lab.jpg" alt="ODM and R&D Center"><span class="hero-img-caption">SISLAB R&amp;D • SAJO HACCP (/dazzle) • CA KOREA (/ca-korea)</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + tracks + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">8 PARTNER MOTIVATION GEARS</span><h2 class="corp-sec-title">' + tx("Built-In Financial, Logistical &amp; <em>Stock Exchange Support</em>", "Insentif Finansial, Logistik Gratis &amp; <em>Perlindungan Tukar Stok</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>';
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
        '<h1>' + tx("Our 20-Year Milestone &amp; <em>Connected SISTAR Portal Ecosystem</em>", "20 Tahun Milestone Kesehatan Hewan &amp; <em>Ekosistem Portal Grup SISTAR</em>") + '</h1>' +
        '<p>' + tx("From 20 years of nationwide distribution, Korean principal alliances, and ODM manufacturing to our dedicated IT company (3 years ago), AI PetTech & R&D Center (2 years ago), and live Korean brand portals (/dazzle & /ca-korea).", "Perjalanan 20 tahun distribusi nasional, aliansi prinsipal Korea, dan manufaktur ODM—diperkuat perusahaan IT (3 tahun lalu), Pusat R&D & AI PetTech (2 tahun lalu), serta portal aktif brand Korea (/dazzle & /ca-korea).") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/mile-01-heritage.jpg" alt="20 Years Beloved in Pet Healthcare"><span class="hero-img-caption">20+ YEARS DEDICATED TO COMPANION ANIMAL WELLNESS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-timeline" style="margin-bottom:44px;">' + miles + '</div>' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("LIVE KOREAN B2B BRAND PORTALS", "PORTAL RESMI B2B BRAND KOREA") + '</span><h2 class="corp-sec-title">' + tx("20 Years of Korean Sourcing Mastery — <em>Live Online Today</em>", "20 Tahun Keahlian Rantai Pasok Korea — <em>Hadir dalam Portal Spesialis</em>") + '</h2></div>' +
        buildDualLivePortalsSpotlight(false) +
      '</div></section>' +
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
      "DAZZLE Korean Super-Premium B2B Offer Sheet (/dazzle)",
      "CA KOREA 28-SKU Wholesale & 7–20kg Bulk Offer Sheet (/ca-korea)",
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
      var defChk = (b.id === "dazzle" || b.id === "ca-korea" || i < 2);
      var portalBadge = b.id === "dazzle"
        ? ' <a href="./dazzle/shop.html" target="_blank" style="font-size:11px;color:var(--corp-orange-dark);">(/dazzle SKUs ↗)</a>'
        : (b.id === "ca-korea" ? ' <a href="./ca-korea/shop.html" target="_blank" style="font-size:11px;color:var(--corp-azure);">(/ca-korea 28 SKUs ↗)</a>' : '');
      return '<label class="smart-chk"><input type="checkbox" class="cb-br" value="' + b.name + '"' + (defChk ? ' checked' : '') + '><span>' + b.name + portalBadge + '</span></label>';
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
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 SISTAR Fair #fair-3-card ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./dazzle/contact-us.html">DAZZLE Inquiry Desk ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./ca-korea/contact-us.html">CA KOREA Inquiry Desk ↗</a>' +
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
          '<div style="padding:13px;border-radius:12px;background:var(--corp-azure-soft);border:1px solid rgba(20,93,160,0.25);margin:14px 0;">' +
            '<strong style="display:block;font-size:12px;color:var(--corp-navy);margin-bottom:6px;">🇰🇷 ' + tx("Brand-Specific SKU Catalogs & Desks", "Katalog SKU & Meja Khusus Brand") + '</strong>' +
            '<a href="./dazzle/index.html" style="font-size:12.5px;font-weight:800;color:var(--corp-orange-dark);display:block;margin-bottom:4px;">• sispet.sistarcompany.com/dazzle ↗</a>' +
            '<a href="./ca-korea/index.html" style="font-size:12.5px;font-weight:800;color:var(--corp-azure);display:block;">• sispet.sistarcompany.com/ca-korea ↗</a>' +
          '</div>' +
          '<div style="padding:13px;border-radius:12px;background:var(--corp-orange-soft);border:1px solid rgba(232,93,42,0.3);margin:14px 0;">' +
            '<strong style="display:block;font-size:12px;color:var(--corp-orange-dark);">🔥 SISTAR Fair 3-Card Portal</strong>' +
            '<a href="' + P.fair3CardUrl + '" target="_blank" style="font-size:12.5px;font-weight:800;color:var(--corp-navy);">proposal.sistarcompany.com/sistar-fair ↗</a>' +
          '</div>' +
          '<p style="font-size:13px;line-height:1.8;margin:0;"><a href="https://sispet.sistarcompany.com">sispet.sistarcompany.com</a><br>' +
          '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank">PT. SISTAR Indonesia ↗</a><br>' +
          '<a href="https://sistarcompany.com" target="_blank">sistarcompany.com ↗</a><br>' +
          '<a href="https://sistar-medix.sistarcompany.com" target="_blank">sistar-medix.sistarcompany.com ↗</a></p>' +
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
          '<div class="smart-field"><label class="lbl">' + tx("6. Motivation &amp; Stock-Protection Perks", "6. Program Insentif &amp; Perlindungan Stok") + '</label><div class="smart-chk-grid">' + motChecks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("7. Target SISTAR Brands (9 Portfolio — Click Links to Preview SKUs)", "7. Pilihan Brand SISTAR (9 Brand — Klik Tautan untuk Cek SKU)") + '</label><div class="smart-chk-grid">' + bChks + '</div></div>' +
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