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

  /* Reusable 4-Portal Korean Brand & Turnkey ODM Spotlight (2x2 Grid + 5-Row Channel/ODM Matrix) */
  function buildDualLivePortalsSpotlight(includeMatrix) {
    var LP = D.livePortals;
    if (!LP) return "";

    function renderPortalCard(p, btnClass) {
      var links = p.deepLinks.map(function (dl) {
        var isOdmLink = (dl.href || "").indexOf("b2b-odm") !== -1;
        var extraStyle = isOdmLink ? ' style="background:#FEF3C7;border-color:#F59E0B;color:#92400E !important;"' : '';
        return '<a class="portal-deep-item"' + extraStyle + ' href="' + dl.href + '"><span>' + tx(dl.en, dl.id) + '</span><span>↗</span></a>';
      }).join("");

      var odmRibbon = p.odmBadge ? '<span class="portal-odm-ribbon">' + p.odmBadge + '</span>' : '';
      var secondBtn = p.odmBadge
        ? '<a class="corp-btn corp-btn-outline" style="border-color:#F59E0B;color:#92400E;" href="' + p.b2bHref + '">🏭 ' + tx("Custom ODM →", "Turnkey ODM →") + '</a>'
        : '<a class="corp-btn corp-btn-outline" href="' + p.catalogHref + '">' + tx("Full SKU Catalog →", "Katalog Lengkap →") + '</a>';

      return (
        '<article class="portal-showcase-card">' +
          '<div class="portal-sc-banner">' +
            '<img class="sc-bg" src="' + p.photo + '" alt="' + p.titleEn + '" loading="lazy">' +
            '<span class="portal-sc-domain">🌐 ' + p.domainLabel + '</span>' +
            odmRibbon +
            '<div class="portal-sc-headline">' +
              '<small>' + tx(p.kickerEn, p.kickerId) + '</small>' +
              '<h3>' + tx(p.titleEn, p.titleId) + '</h3>' +
            '</div>' +
            '<img class="portal-sc-crest" src="' + p.crest + '" alt="' + p.titleEn + ' Crest" loading="lazy">' +
          '</div>' +
          '<div class="portal-sc-body">' +
            '<div>' +
              '<p style="font-size:13.6px;color:var(--corp-muted);line-height:1.65;margin:0;">' + tx(p.descEn, p.descId) + '</p>' +
              '<div class="portal-deep-grid">' + links + '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
              '<a class="corp-btn ' + btnClass + '" style="flex:1;" href="' + p.homeHref + '">' + tx("Open Live Portal ↗", "Buka Portal Resmi ↗") + '</a>' +
              secondBtn +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    var matrixBlock = "";
    if (includeMatrix && Array.isArray(LP.channelMatrix)) {
      var rows = LP.channelMatrix.map(function (r) {
        var impPills = (r.importLinks || []).map(function (l) {
          return '<a class="ctx-pill-link' + (l.warm ? ' is-warm' : '') + '" style="margin:2px;" href="' + l.href + '">' + tx(l.en, l.id) + '</a>';
        }).join(" ");
        var odmPills = (r.odmLinks || []).map(function (l) {
          return '<a class="ctx-pill-link' + (l.odm ? ' is-odm' : '') + '" style="margin:2px;" href="' + l.href + '">' + tx(l.en, l.id) + '</a>';
        }).join(" ");

        return (
          '<tr>' +
            '<td style="font-weight:800;color:var(--corp-navy);">' + tx(r.chEn, r.chId) + '</td>' +
            '<td style="color:var(--corp-muted);font-size:12.6px;">' + tx(r.focusEn, r.focusId) + '</td>' +
            '<td>' + impPills + '</td>' +
            '<td>' + odmPills + '</td>' +
          '</tr>'
        );
      }).join("");

      matrixBlock =
        '<div style="margin-top:32px;">' +
          '<div style="margin-bottom:14px;">' +
            '<span class="corp-chip is-highlight">' + tx("4-PORTAL B2B & TURNKEY ODM MATCHING GUIDE", "PANDUAN PEMILIHAN 4 PORTAL B2B & TURNKEY ODM") + '</span>' +
            '<h3 style="font-size:20px;font-weight:800;color:var(--corp-navy);margin:8px 0 4px;">' + tx("Match Your Business Channel or Private-Label ODM Project to Our 4 Live Portals", "Rekomendasi Kurasi DAZZLE, CA KOREA, Scarlett &amp; Forever-Young Sesuai Bisnis Anda") + '</h3>' +
            '<p style="font-size:13.4px;color:var(--corp-muted);margin:0;">' + tx("Commercial terms, MOQs, and final registered tolerances adjust by territory and contract structure; click any lineup below to review detailed specifications.", "Ketentuan grosir, MOQ, dan spesifikasi registrasi menyesuaikan wilayah serta kontrak; klik tautan di bawah untuk melihat spesifikasi detail.") + '</p>' +
          '</div>' +
          '<div class="portal-matrix-wrap">' +
            '<table class="portal-matrix-table">' +
              '<thead><tr>' +
                '<th>' + tx("Partner Channel / Project", "Kanal Bisnis / Proyek") + '</th>' +
                '<th>' + tx("Key Merchandising Focus", "Fokus Utama Penjualan") + '</th>' +
                '<th>DAZZLE (/dazzle) &amp; CA KOREA (/ca-korea)</th>' +
                '<th>Scarlett (/scarlettthecat) &amp; Forever-Young (/foreveryoungdog)</th>' +
              '</tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="portal-duo-grid">' +
        renderPortalCard(LP.scarlett, "corp-btn-primary") +
        renderPortalCard(LP.foreverYoung, "corp-btn-navy") +
        renderPortalCard(LP.dazzle, "corp-btn-primary") +
        renderPortalCard(LP.caKorea, "corp-btn-navy") +
      '</div>' +
      matrixBlock
    );
  }

  /* 6-Tile Clickable Visual Ecosystem Lookbook Gallery */
  function buildVisualLookbookSection() {
    var tiles = [
      { href: "./scarlettthecat/index.html",               img: D.livePortals.scarlett.photo,      tag: "SCARLETT LIVE & ODM PORTAL",  en: "Scarlett the Cat — 6 Human-Grade Feline SKUs", id: "Scarlett the Cat — 6 SKU Kucing Human-Grade", subEn: "Salmon & Blueberry • Hairball • Custom ODM", subId: "Salmon & Blueberry • Hairball • Turnkey ODM", ctaEn: "Open /scarlettthecat ↗", ctaId: "Buka /scarlettthecat ↗" },
      { href: "./foreveryoungdog/index.html",             img: D.livePortals.foreverYoung.photo,  tag: "FOREVER-YOUNG LIVE & ODM",    en: "Forever-Young Dog — 12 Human-Grade SKUs",      id: "Forever-Young Dog — 12 SKU Anjing Human-Grade",subEn: "~8mm & ~13mm Large Bite • Ginseng • Mussel", subId: "~8mm & ~13mm Large Bite • Ginseng • Sendi", ctaEn: "Open /foreveryoungdog ↗", ctaId: "Buka /foreveryoungdog ↗" },
      { href: "./dazzle/index.html",                      img: "./storage/photos/brand-dazzle-photo.jpg", tag: "DAZZLE LIVE PORTAL",   en: "DAZZLE Korean Super-Premium Nutrition",        id: "Nutrisi Super-Premium Korea DAZZLE",          subEn: "SAJO 70-Yr HACCP • 5mm Small Breed • FLUTD", subId: "SAJO HACCP • 5mm Small Breed • FLUTD", ctaEn: "Open /dazzle ↗", ctaId: "Buka /dazzle ↗" },
      { href: "./ca-korea/index.html",                    img: "./storage/photos/brand-cakorea-photo.jpg",tag: "CA KOREA LIVE PORTAL", en: "CA KOREA 28-SKU Full-Spectrum B2B",            id: "Portofolio 28 SKU Korea CA KOREA",            subEn: "Newell Grain-Free • New Blue Cat 7–20kg", subId: "Newell Grain-Free • New Blue Cat 7–20kg", ctaEn: "Open /ca-korea ↗", ctaId: "Buka /ca-korea ↗" },
      { href: "./foreveryoungdog/manufacturing-facility.html", img: "./storage/photos/hero-rnd-lab.jpg",  tag: "3-ZONE CLEANROOM & CHAIN-VEY", en: "Korean HACCP/ISO 9001 & Turnkey ODM",    id: "Pabrik Ruang Bersih Korea & Turnkey ODM",     subEn: "NIR Screening • Chain-Vey • sisLab & Team RA", subId: "Uji NIR • Chain-Vey • sisLab & Team RA", ctaEn: "Inspect ODM Facility ↗", ctaId: "Lihat Pabrik ODM ↗" },
      { href: "./proposals.html",                         img: "./storage/photos/hero-b2b-warehouse.jpg", tag: "SISTAR FAIR WIN-WIN DEALS",en: "Container, Pallet & 6-Mo Exchange Deals",     id: "Kontainer, Palet & Tukar Stok 6 Bulan",       subEn: "SISTAR Fair 3-Card • Free Scheduled RPF Delivery", subId: "SISTAR Fair 3-Card • Gratis Kirim RPF", ctaEn: "View B2B Proposals →", ctaId: "Lihat Proposal B2B →" }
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
          '<span class="corp-kicker">' + tx("CONNECTED 4-PORTAL ECOSYSTEM • CLICK ANY PILLAR", "EKOSISTEM 4 PORTAL AKTIF • KLIK UNTUK MENJELAJAHI") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Inside <em>sisPet Inc.</em> — 4 Korean Brand Portals &amp; Turnkey ODM", "Operasional Terpadu <em>sisPet Inc.</em> — 4 Portal Brand Korea &amp; ODM") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Linking Korean human-grade cleanroom mills, SAJO HACCP, and CA KOREA directly with regional distributors, clinics, pet shops, salons, and private-label ODM founders.", "Menghubungkan pabrik ruang bersih human-grade Korea, SAJO HACCP, dan CA KOREA langsung dengan distributor wilayah, klinik hewan, pet shop, salon, serta pemilik brand ODM.") + '</p>' +
        '</div>' +
        '<div class="lookbook-grid">' + html + '</div>' +
      '</div></section>'
    );
  }

  /* Reusable SISTAR Fair 3-Card Spotlight */
  function buildFair3CardSection(showFullLink) {
    var P = D.b2bProposals;
    var fairPhotos = [
      "./storage/photos/brand-dazzle-photo.jpg",
      "./storage/photos/brand-cakorea-photo.jpg",
      D.livePortals.foreverYoung.photo
    ];
    var fairPortalLinks = [
      { en: "Eligible: DAZZLE & Scarlett SKUs ↗", id: "Berlaku: DAZZLE & Scarlett ↗", href: "./scarlettthecat/shop.html" },
      { en: "Eligible: CA KOREA & Forever-Young ↗", id: "Berlaku: CA KOREA & Forever-Young ↗", href: "./foreveryoungdog/shop.html" },
      { en: "🏭 Explore Turnkey Custom ODM ↗", id: "🏭 Lihat Program Turnkey ODM ↗", href: "./foreveryoungdog/b2b-odm.html" }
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
            '<span class="corp-kicker-dark">🔥 SISTAR FAIR SPECIAL PROPOSALS • 4 PORTALS &amp; ODM</span>' +
            '<h2 style="font-size:clamp(24px,2.9vw,36px);font-weight:800;margin:0 0 10px 0;color:#FFFFFF !important;">' +
              tx("3 Win-Win Deals Across <em>Scarlett, Forever-Young, DAZZLE &amp; CA KOREA</em>", "3 Penawaran Win-Win untuk <em>Scarlett, Forever-Young, DAZZLE &amp; CA KOREA</em>") +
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
            '<a class="ctx-pill-link is-odm" href="./scarlettthecat/b2b-odm.html">Scarlett Cat (6 + ODM) ↗</a>' +
            '<a class="ctx-pill-link is-odm" href="./foreveryoungdog/b2b-odm.html">Forever-Young (12 + ODM) ↗</a>' +
            '<a class="ctx-pill-link is-warm" href="./dazzle/shop.html">DAZZLE ↗</a>' +
            '<a class="ctx-pill-link" href="./ca-korea/shop.html">CA KOREA (28) ↗</a>' +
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
      "./storage/photos/kf-05-odm-factory.jpg",
      "./storage/photos/kf-03-volume-cargo.jpg",
      "./storage/photos/kf-04-global-network.jpg",
      "./storage/photos/mile-04-global-hub.jpg",
      "./storage/photos/brand-dazzle-photo.jpg",
      "./storage/photos/hero-grooming-spa.jpg"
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

  /* Unified Corporate Header & Footer Shell with All 4 Live Korean Brand & ODM Portals */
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
          '<a href="./brands.html"><span>' + tx("All 9 SISTAR Brands Overview", "Ikhtisar 9 Brand SISTAR") + '</span><span class="dd-badge is-blue">9 Brands</span></a>' +
          '<div class="dd-divider"></div>' +
          '<a href="./scarlettthecat/index.html"><span>🐾 Scarlett the Cat (6 SKUs)</span><span class="dd-badge">LIVE + ODM ↗</span></a>' +
          '<a href="./foreveryoungdog/index.html"><span>🐾 Forever-Young Dog (12 SKUs)</span><span class="dd-badge">LIVE + ODM ↗</span></a>' +
          '<a href="./dazzle/index.html"><span>🇰🇷 DAZZLE Super-Premium</span><span class="dd-badge">/dazzle ↗</span></a>' +
          '<a href="./ca-korea/index.html"><span>🇰🇷 CA KOREA (28 SKUs)</span><span class="dd-badge is-blue">/ca-korea ↗</span></a>' +
          '<div class="dd-divider"></div>' +
          '<a href="./brands.html#nbs"><span>N.B.S. • Clinical • Botanical • Ayurvedic • IruKa</span><span>→</span></a>' +
        '</div>' +
      '</div>' +
      '<a href="./solutions.html"' + (page === "solutions" ? ' class="is-active"' : '') + '>' + tx("Products & AI", "Produk & AI") + '</a>' +
      '<a href="./partnership.html"' + (page === "partnership" ? ' class="is-active"' : '') + '>' + tx("Partnership & ODM", "Kemitraan & ODM") + '</a>' +
      '<a href="./about.html"' + (page === "about" ? ' class="is-active"' : '') + '>' + tx("20-Yr Milestone", "20 Thn Milestone") + '</a>' +
      '<a href="./contact.html"' + (page === "contact" ? ' class="is-active"' : '') + '>' + tx("Contact", "Kontak") + '</a>';

    var mobHtml =
      '<a href="./index.html"><span>' + tx("Home", "Beranda") + '</span><span>→</span></a>' +
      '<a href="./brands.html"><span>' + tx("Our Brands (9)", "Brand Kami (9)") + '</span><span>→</span></a>' +
      '<a href="./scarlettthecat/index.html" style="color:#7A1622;"><span>🐾 Scarlett the Cat (6 SKUs &amp; ODM)</span><span>↗</span></a>' +
      '<a href="./foreveryoungdog/index.html" style="color:#134636;"><span>🐾 Forever-Young Dog (12 SKUs &amp; ODM)</span><span>↗</span></a>' +
      '<a href="./dazzle/index.html" style="color:var(--corp-orange-dark);"><span>🇰🇷 DAZZLE Live Portal (/dazzle)</span><span>↗</span></a>' +
      '<a href="./ca-korea/index.html" style="color:var(--corp-azure);"><span>🇰🇷 CA KOREA Live Portal (/ca-korea)</span><span>↗</span></a>' +
      '<a href="./solutions.html"><span>' + tx("Products & AI (9 Pillars)", "Produk & AI (9 Kategori)") + '</span><span>→</span></a>' +
      '<a href="./partnership.html"><span>' + tx("Partnership & Custom ODM", "Kemitraan & Turnkey ODM") + '</span><span>→</span></a>' +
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
        '<div class="corp-top-id"><span class="corp-top-badge">' + tx("20+ YRS • B2B & ODM", "20+ THN • B2B & ODM") + '</span>' +
        '<span class="corp-top-entity"><a class="corp-top-home-link" href="./index.html" title="sispet.sistarcompany.com">' + m.topIdentity + '</a> &nbsp;|&nbsp; <a class="corp-top-pt-link" href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">' + m.indonesiaEntity + ' ↗</a></span></div>' +
        '<div class="corp-top-links">' +
          '<a href="' + P.fair3CardUrl + '" target="_blank" rel="noopener" style="color:#FDE68A;font-weight:700;">★ Fair 3-Card ↗</a>' +
          '<a href="' + m.domains.dazzle + '" style="color:#86EFAC;font-weight:700;">DAZZLE ↗</a>' +
          '<a href="' + m.domains.caKorea + '" style="color:#7DD3FC;font-weight:700;">CA KOREA ↗</a>' +
          '<a href="' + m.domains.scarlett + '" style="color:#FCA5A5;font-weight:700;">Scarlett Cat ↗</a>' +
          '<a href="' + m.domains.foreverYoung + '" style="color:#A7F3D0;font-weight:700;">Forever-Young ↗</a>' +
          '<a class="corp-odm-top-pill" href="./foreveryoungdog/b2b-odm.html">🏭 ' + tx("Korean ODM ↗", "ODM Korea ↗") + '</a>' +
        '</div>' +
      '</div></div>' +
      '<div class="corp-navbar">' +
        '<div class="corp-logo-link">' +
          '<a class="corp-logo-main" href="./index.html" style="text-decoration:none;"><span><span class="c-sis">sis</span>Pet Inc.</span><span class="c-sc-pill">*sc- sistar company</span></a>' +
          '<span class="corp-logo-sub"><a class="corp-sub-pt-link" href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">' + m.indonesiaEntity + '</a> • Pet Healthcare, Multi-Brand, Turnkey Korean ODM &amp; AI</span>' +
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
      '<br><br><a href="./foreveryoungdog/b2b-odm.html" style="color:#FDE68A;">🏭 Custom Korean ODM by sisPet Inc. ↗</a>' +
      '<br><a href="' + P.fair3CardUrl + '" target="_blank" style="color:#FDBA74;">🔥 SISTAR Fair 3-Card Proposal ↗</a>' +
      '<br><br>WhatsApp: <a href="' + wa("Hello sisPet Inc., I would like to discuss B2B partnership or Custom ODM production.") + '" target="_blank">' + m.whatsappDisplay + '</a>' +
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
      var isLive = (b.id === "dazzle" || b.id === "ca-korea" || b.id === "scarlett" || b.id === "forever-young");
      return '<li><a href="' + b.href + '"' + (isLive ? ' style="color:#F8FAFC;font-weight:700;"' : '') + '>' + b.name + (isLive ? " ↗" : "") + '</a></li>';
    }).join("");

    ftr.innerHTML =
      '<div class="corp-container"><div class="corp-ftr-grid">' +
        '<div class="corp-ftr-col">' +
          '<div class="corp-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
          '<div class="corp-ftr-sub">' + m.indonesiaEntity + ' • 20 Years Beloved in Pet Healthcare</div>' +
          '<p style="font-size:13.4px;color:#94A3B8;line-height:1.65;">' + tx("Multi-brand pet healthcare supplier, nationwide distributor, turnkey Korean human-grade ODM manufacturer, and AI volume trading group.", "Grup kesehatan hewan multi-brand, distributor nasional, manufaktur turnkey ODM human-grade Korea, dan AI Volume Trading.") + '</p>' +
          '<div style="font-size:12.8px;line-height:1.85;">' +
            '<a href="./scarlettthecat/index.html" style="color:#FCA5A5;text-decoration:none;font-weight:800;">🐾 sispet.sistarcompany.com/scarlettthecat (6 + ODM) ↗</a><br>' +
            '<a href="./foreveryoungdog/index.html" style="color:#A7F3D0;text-decoration:none;font-weight:800;">🐾 sispet.sistarcompany.com/foreveryoungdog (12 + ODM) ↗</a><br>' +
            '<a href="./dazzle/index.html" style="color:#86EFAC;text-decoration:none;font-weight:800;">🇰🇷 sispet.sistarcompany.com/dazzle ↗</a><br>' +
            '<a href="./ca-korea/index.html" style="color:#7DD3FC;text-decoration:none;font-weight:800;">🇰🇷 sispet.sistarcompany.com/ca-korea ↗</a><br>' +
            '<a href="' + m.domains.sistar + '" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="' + m.domains.medix + '" target="_blank" style="color:#CBD5E1;text-decoration:none;font-weight:700;">sistar-medix ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-ftr-col"><h4>' + tx("SISTAR 9 Brands", "9 Brand SISTAR") + '</h4><ul class="corp-ftr-links">' + bLinks + '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Live Catalogs & Turnkey ODM", "Katalog Aktif & Turnkey ODM") + '</h4><ul class="corp-ftr-links">' +
          '<li><a href="./proposals.html" style="color:#FDE68A;font-weight:700;">🔥 SISTAR Fair &amp; B2B Proposals</a></li>' +
          '<li><a href="./scarlettthecat/shop.html" style="color:#FCA5A5;font-weight:700;">Scarlett Cat 6-SKU &amp; ODM ↗</a></li>' +
          '<li><a href="./foreveryoungdog/shop.html" style="color:#A7F3D0;font-weight:700;">Forever-Young 12-SKU &amp; ODM ↗</a></li>' +
          '<li><a href="./dazzle/shop.html" style="color:#86EFAC;font-weight:700;">DAZZLE Super-Premium SKUs ↗</a></li>' +
          '<li><a href="./ca-korea/shop.html" style="color:#7DD3FC;font-weight:700;">CA KOREA 28-SKU Master Catalog ↗</a></li>' +
          '<li><a href="./foreveryoungdog/manufacturing-facility.html">Korean 3-Zone Chain-Vey Facility ↗</a></li>' +
          '<li><a href="./partnership.html">6-Mo Exchange &amp; ODM R&amp;D</a></li>' +
        '</ul></div>' +
        '<div class="corp-ftr-col"><h4>' + tx("Direct Contact", "Kontak Resmi") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong><a href="./index.html" style="color:#FFF;text-decoration:none;">' + m.topIdentity + '</a></strong><br><a href="' + m.domains.ptSistar + '" target="_blank" class="pt-inline-link">' + m.indonesiaEntity + ' ↗</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to inquire about B2B supply or Custom Korean ODM.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:700;">💬 WhatsApp: ' + m.whatsappDisplay + '</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + m.email + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + m.email + '</a></p>' +
          '<p style="font-size:12.5px;margin:0;"><a href="./contact.html" style="color:#93C5FD;text-decoration:none;font-weight:700;">Online B2B &amp; ODM Brief Builder →</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="corp-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>Scarlett (/scarlettthecat) • Forever-Young (/foreveryoungdog) • DAZZLE (/dazzle) • CA KOREA (/ca-korea)</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "corp-wa-widget";
    w.innerHTML =
      '<div class="corp-wa-pop"><div class="corp-wa-hdr"><strong>sisPet Inc. • PT. SISTAR Indonesia</strong><span>Direct WhatsApp: ' + m.whatsappDisplay + '</span></div>' +
      '<div class="corp-wa-body">' +
        '<a class="corp-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa("Hello sisPet Inc., we are interested in Custom Private-Label ODM or B2B supply on the Scarlett the Cat (6 SKUs) & Forever-Young Dog (12 SKUs) Korean human-grade lines.") + '" target="_blank"><div>🏭 ' + tx("Scarlett & Forever-Young (B2B / ODM)", "Scarlett & Forever-Young (B2B / ODM)") + '<small style="color:#C2410C;">18 Human-Grade SKUs • Turnkey Korean ODM</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I want to claim the SISTAR Fair 3-Card Offer & Offer Sheets (DAZZLE / CA KOREA / Scarlett / Forever-Young).") + '" target="_blank"><div>🔥 ' + tx("SISTAR Fair 3-Card & B2B Supply", "Paket 3-Kartu SISTAR Fair & Grosir") + '<small>Up to 50%+ Value • 6-Mo Stock Exchange</small></div><span>→</span></a>' +
        '<a class="corp-wa-opt" href="' + wa("Hello sisPet Inc., I would like B2B Offer Sheets for DAZZLE Super-Premium & CA KOREA (28 SKUs).") + '" target="_blank"><div>' + tx("DAZZLE & CA KOREA Wholesale", "Grosir DAZZLE & CA KOREA (28 SKU)") + '<small>1.5kg Retail to 20kg Bulk • Zero SRP</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn">💬 ' + tx("WhatsApp Inquiry", "WhatsApp Kami") + '</button>';
    document.body.appendChild(w);
    document.getElementById("corp-wa-btn").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("is-open"); });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) w.classList.remove("is-open"); });
  }

  /* Brand Card with Live Portal & Custom ODM Deep-Links */
  function brandCardHtml(b) {
    var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
    var pSrc = b.photo || "./storage/photos/cat-03-petfood.jpg";

    var quickLinksHtml = "";
    if (Array.isArray(b.quickLinks) && b.quickLinks.length > 0) {
      var pills = b.quickLinks.map(function (ql) {
        var cls = ql.odm ? " is-odm" : (b.id === "dazzle" ? " is-warm" : "");
        return '<a class="ctx-pill-link' + cls + '" href="' + ql.href + '">' + tx(ql.en, ql.id) + '</a>';
      }).join("");
      quickLinksHtml =
        '<div class="ctx-links-box">' +
          '<span class="ctx-links-lbl">' + tx("Direct Sub-Portal Pages:", "Akses Cepat Sub-Portal:") + '</span>' +
          '<div class="ctx-links-row">' + pills + '</div>' +
        '</div>';
    }

    var livePortalMap = {
      "dazzle":        tx("Open DAZZLE Portal ↗", "Buka Portal DAZZLE ↗"),
      "ca-korea":      tx("Open CA KOREA Portal ↗", "Buka Portal CA KOREA ↗"),
      "scarlett":      tx("Open Scarlett Portal ↗", "Buka Portal Scarlett ↗"),
      "forever-young": tx("Open Forever-Young ↗", "Buka Portal Forever-Young ↗")
    };
    var primaryLinkTxt = livePortalMap[b.id] || tx("Brand Dossier", "Profil Brand");
    var secondLink = b.odmHref
      ? '<a href="' + b.odmHref + '" style="color:#B45309;">🏭 ' + tx("Custom ODM →", "Turnkey ODM →") + '</a>'
      : '<a href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet: " + b.name) + '">' + tx("Get Offer Sheet →", "Minta Offer Sheet →") + '</a>';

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
        secondLink +
      '</div></article>'
    );
  }

  function catCardHtml(c) {
    var title = tx(c.en, c.id);
    var pSrc = c.photo || "./storage/photos/cat-03-petfood.jpg";

    var ctxHtml = "";
    if (Array.isArray(c.contextLinks) && c.contextLinks.length > 0) {
      var links = c.contextLinks.map(function (cl) {
        var cls = cl.odm ? " is-odm" : (cl.warm ? " is-warm" : "");
        return '<a class="ctx-pill-link' + cls + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      ctxHtml =
        '<div class="ctx-links-box">' +
          '<span class="ctx-links-lbl">' + tx("Live Korean Catalogs & ODM Lines:", "Katalog Aktif & Lini ODM:") + '</span>' +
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
          '<h1>' + tx("20 Years Beloved in Pet Healthcare — Scaled by <em>4 Live Korean Brand Portals, Turnkey ODM &amp; AI</em>", "20 Tahun Dipercaya di Kesehatan Hewan — Diperkuat <em>4 Portal Brand Korea, Turnkey ODM &amp; AI</em>") + '</h1>' +
          '<p>' + tx("sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia unite 9 signature brands—featuring 4 live Korean B2B &amp; ODM portals: Scarlett the Cat (/scarlettthecat, 6 human-grade SKUs), Forever-Young Dog (/foreveryoungdog, 12 human-grade SKUs), DAZZLE (/dazzle), and CA KOREA (/ca-korea, 28 SKUs)—with 9 supply pillars and SISTAR Fair Win-Win Proposals.", "sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menyatukan 9 brand unggulan—dilengkapi 4 portal aktif B2B &amp; ODM Korea: Scarlett the Cat (/scarlettthecat, 6 SKU human-grade), Forever-Young Dog (/foreveryoungdog, 12 SKU human-grade), DAZZLE (/dazzle), dan CA KOREA (/ca-korea, 28 SKU)—bersama 9 pilar suplai.") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="#live-korean-portals">' + tx("Explore All 4 Korean Portals →", "Jelajahi 4 Portal Brand Korea →") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./foreveryoungdog/b2b-odm.html">🏭 ' + tx("Custom Korean ODM by sisPet Inc.", "Produksi ODM Korea sisPet Inc.") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to discuss B2B distribution or Custom Korean ODM.") + '" target="_blank">💬 WhatsApp: ' + D.meta.whatsappDisplay + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="corp-dual-panel">' +
          '<div class="hero-photo-mosaic">' +
            '<a class="hero-mosaic-main" href="./foreveryoungdog/index.html" style="display:block;"><img src="' + D.livePortals.foreverYoung.photo + '" alt="Forever-Young Dog 12 SKUs"><span class="hero-img-caption">FOREVER-YOUNG DOG (12 SKUS + ODM) ↗</span></a>' +
            '<div class="hero-mosaic-stack">' +
              '<a class="hero-mosaic-sub" href="./scarlettthecat/index.html" style="display:block;"><img src="' + D.livePortals.scarlett.photo + '" alt="Scarlett the Cat 6 SKUs"><span class="hero-img-caption">SCARLETT CAT (6 SKUS + ODM) ↗</span></a>' +
              '<a class="hero-mosaic-sub" href="./dazzle/index.html" style="display:block;"><img src="./storage/photos/brand-dazzle-photo.jpg" alt="DAZZLE & CA KOREA"><span class="hero-img-caption">DAZZLE &amp; CA KOREA (28) ↗</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="corp-dual-track"><span class="corp-dual-tag">🏭 TURNKEY KOREAN ODM + B2B</span><h3>' + tx("Distribute Our Korean Brands — Or Launch Your Own via sisPet Inc. ODM", "Distribusikan Brand Kami — Atau Produksi Merek Anda via ODM sisPet Inc.") + '</h3><p>' + tx("Inspect 18 human-grade ODM-ready formulas (/scarlettthecat &amp; /foreveryoungdog), SAJO HACCP (/dazzle), and 28 grain-free to 20kg bulk SKUs (/ca-korea).", "Tinjau 18 formula human-grade siap ODM (/scarlettthecat &amp; /foreveryoungdog), SAJO HACCP (/dazzle), serta 28 SKU ritel hingga bulk 20kg (/ca-korea).") + '</p></div>' +
        '</div>' +
      '</div></div></section>' +

      '<section class="corp-kpi-bar"><div class="corp-container"><div class="corp-kpi-grid">' + kpis + '</div></div></section>' +

      /* 4 LIVE KOREAN BRAND & TURNKEY ODM PORTALS SPOTLIGHT */
      '<section id="live-korean-portals" class="corp-section is-alt" style="scroll-margin-top:120px;"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("4 LIVE KOREAN SUB-PORTALS • B2B DISTRIBUTION & TURNKEY PRIVATE-LABEL ODM", "4 SUB-PORTAL AKTIF KOREA • DISTRIBUSI B2B & TURNKEY ODM") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Four Dedicated Korean Pet Nutrition Portals — <em>From Super-Premium &amp; 20kg Bulk to Custom Human-Grade ODM</em>", "Empat Portal Khusus Nutrisi Hewan Korea — <em>Dari Super-Premium &amp; Bulk 20kg hingga Turnkey ODM</em>") + '</h2>' +
          '<p class="corp-sec-desc">' + tx("Enter any live portal below to inspect nutritional specs, Concept Design A/B packaging previews, 3-Zone Chain-Vey cleanroom QC, and custom ODM manufacturing by sisPet Inc.", "Masuk ke masing-masing portal resmi di bawah untuk meninjau spesifikasi nutrisi, pratinjau konsep kemasan, fasilitas ruang bersih Chain-Vey Korea, serta layanan produksi ODM sisPet Inc.") + '</p>' +
        '</div>' +
        buildDualLivePortalsSpotlight(true) +
      '</div></section>' +

      /* 9 BRANDS WITH REAL PHOTOS + FLOATING EMBLEMS + DEEP LINKS */
      '<section class="corp-section"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("OUR BRANDS • SISTAR MULTI-BRAND PORTFOLIO", "PORTOFOLIO 9 BRAND UTAMA SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("Nine Signature Brands Built for <em>Every Pet Healthcare Channel</em>", "Sembilan Brand Spesialis untuk <em>Setiap Kanal Kesehatan Hewan</em>") + '</h2>' +
        '<p class="corp-sec-desc">' + tx("Featuring 4 live Korean portals (Scarlett the Cat, Forever-Young Dog, DAZZLE &amp; CA KOREA) alongside N.B.S., Clinical, Botanical, Ayurvedic, and IruKa.", "Menghadirkan 4 portal aktif Korea (Scarlett the Cat, Forever-Young Dog, DAZZLE &amp; CA KOREA) bersama lini N.B.S., Clinical, Botanical, Ayurvedic, dan IruKa.") + '</p></div>' +
        '<div class="corp-filter-bar">' +
          '<button class="corp-filter-btn' + (bFilter==="all"?" is-active":"") + '" data-bf="all">' + tx("All 9 Brands", "Semua 9 Brand") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="nutrition"?" is-active":"") + '" data-bf="nutrition">' + tx("4 Live Nutrition Portals", "4 Portal Nutrisi Aktif") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="clinical"?" is-active":"") + '" data-bf="clinical">' + tx("Clinical & N.B.S. (2)", "Klinis & Sains (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="wellness"?" is-active":"") + '" data-bf="wellness">' + tx("Botanical & Ayurvedic (2)", "Botani & Spa (2)") + '</button>' +
          '<button class="corp-filter-btn' + (bFilter==="ecosystem"?" is-active":"") + '" data-bf="ecosystem">' + tx("IruKa Ecosystem (1)", "Ekosistem IruKa (1)") + '</button>' +
        '</div>' +
        '<div class="corp-grid-4">' + bGrid + '</div>' +
      '</div></section>' +

      buildVisualLookbookSection() +

      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker">' + tx("PRODUCTS & SOLUTIONS • 9 SUPPLY PILLARS", "9 KATEGORI PRODUK & SOLUSI AI") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("From <em>Vaccines &amp; Diagnostics</em> to Korean Human-Grade Petfood, Litters &amp; AI", "Dari <em>Vaksin &amp; Diagnostik</em> hingga Petfood Human-Grade Korea, Pasir &amp; AI") + '</h2></div>' +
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

      '<section class="corp-section is-white"><div class="corp-container">' +
        buildFair3CardSection(true) +
      '</div></section>' +

      '<section class="corp-section is-dark corp-dark-surface"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker-dark">KEY FEATURES • 6 COMPETITIVE PILLARS</span>' +
        '<h2 class="corp-sec-title" style="color:#FFF !important;">' + tx("AI, Pet-Tech, Volume Trading &amp; <em>Turnkey Korean ODM Infrastructure</em>", "AI, Pet-Tech, Transaksi Volume &amp; <em>Infrastruktur Turnkey ODM Korea</em>") + '</h2></div>' +
        '<div class="corp-grid-3">' + kfs + '</div>' +
      '</div></section>' +

      '<section class="corp-section is-alt"><div class="corp-container">' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("20-YEAR MILESTONE & CONNECTED PORTAL ECOSYSTEM", "MILESTONE 20 TAHUN & EKOSISTEM PORTAL SISTAR") + '</span>' +
        '<h2 class="corp-sec-title">' + tx("20 Years Dedicated to Pet Healthcare — <em>Connected Across All Live Portals</em>", "20 Tahun Dedikasi Kesehatan Hewan — <em>Terhubung di Seluruh Portal Resmi</em>") + '</h2></div>' +
        '<div class="corp-timeline" style="margin-bottom:32px;">' + miles + '</div>' +
        '<div class="corp-grid-4">' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="' + D.livePortals.scarlett.photo + '" alt="Scarlett the Cat" loading="lazy"><span class="card-photo-pill">6 CAT SKUS + ODM</span></div><h3>Scarlett (/scarlettthecat)</h3><p>' + tx("6 Korean human-grade dry cat food SKUs (Salmon & Blueberry, Hairball, No-Stress) + Custom ODM by sisPet Inc.", "6 SKU pakan kucing human-grade Korea + layanan produksi merek sendiri (ODM) oleh sisPet Inc.") + '</p></div><div class="corp-card-footer"><a href="./scarlettthecat/index.html">Open Scarlett ↗</a><a href="./scarlettthecat/b2b-odm.html">ODM →</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="' + D.livePortals.foreverYoung.photo + '" alt="Forever-Young Dog" loading="lazy"><span class="card-photo-pill">12 DOG SKUS + ODM</span></div><h3>Forever-Young (/foreveryoungdog)</h3><p>' + tx("12 Korean human-grade dry dog food SKUs (~8mm & ~13mm Large Bite, Joint, Ginseng, 7+) + Custom ODM.", "12 SKU pakan anjing human-grade Korea (~8mm & ~13mm Large Bite) + produksi ODM sisPet Inc.") + '</p></div><div class="corp-card-footer"><a href="./foreveryoungdog/index.html">Open Forever-Young ↗</a><a href="./foreveryoungdog/b2b-odm.html">ODM →</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-dazzle-photo.jpg" alt="DAZZLE Korea" loading="lazy"><span class="card-photo-pill">SUPER-PREMIUM PORTAL</span></div><h3>DAZZLE (/dazzle)</h3><p>' + tx("Korean Super-Premium Pet Nutrition (SAJO HACCP, Small Breed 5mm, FLUTD & Soft Gen-2).", "Portal resmi DAZZLE Super-Premium Korea (SAJO HACCP, Small Breed 5mm, FLUTD & Soft Gen-2).") + '</p></div><div class="corp-card-footer"><a href="./dazzle/index.html">Open /dazzle ↗</a></div></div>' +
          '<div class="corp-card"><div><div class="card-photo-banner"><img src="./storage/photos/brand-cakorea-photo.jpg" alt="CA KOREA" loading="lazy"><span class="card-photo-pill">28 KOREAN SKUS PORTAL</span></div><h3>CA KOREA (/ca-korea)</h3><p>' + tx("28 Korean Dog, Cat & Treat SKUs: Newell Grain-Free, New Blue Cat (7–20kg), Friend & Pro Kennel.", "28 SKU Nutrisi Anjing, Kucing & Camilan Korea: Newell Grain-Free, New Blue Cat & Pro Kennel.") + '</p></div><div class="corp-card-footer"><a href="./ca-korea/index.html">Open /ca-korea ↗</a></div></div>' +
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
        { en: "CA KOREA 15–20kg Bulk ↗", id: "Bulk 15–20kg CA KOREA ↗", href: "./ca-korea/b2b-partnership.html" },
        { en: "Forever-Young 8.5kg & 13mm ↗", id: "Forever-Young 8.5kg ↗", href: "./foreveryoungdog/b2b-odm.html", odm: true }
      ],
      [
        { en: "DAZZLE 5mm & 70g×150 ↗", id: "DAZZLE 5mm & Sampel 70g ↗", href: "./dazzle/shop.html", warm: true },
        { en: "Scarlett (6) & Forever-Young (12) ↗", id: "Scarlett & Forever-Young ↗", href: "./scarlettthecat/shop.html", odm: true }
      ],
      [
        { en: "Scarlett Salmon Coat ↗", id: "Scarlett Kilau Bulu ↗", href: "./scarlettthecat/product__radiant-skin-coat.html", odm: true },
        { en: "Forever-Young Bright Eye ↗", id: "Forever-Young Mata ↗", href: "./foreveryoungdog/product__bright-eye-tear-care.html", odm: true }
      ],
      [
        { en: "Scarlett & Celeb ODM Packs ↗", id: "Paket ODM Seleb/Mall ↗", href: "./scarlettthecat/b2b-odm.html", odm: true },
        { en: "DAZZLE & CA KOREA Retail ↗", id: "Ritel DAZZLE & CA KOREA ↗", href: "./dazzle/index.html", warm: true }
      ],
      [
        { en: "50g/70g Trial Conversion ↗", id: "Sampel Trial 50g/70g ↗", href: "./dazzle/b2b-partnership.html", warm: true },
        { en: "CA KOREA High-Turnover ↗", id: "SKU Cepat Laku CA KOREA ↗", href: "./ca-korea/category-cat.html" }
      ],
      [
        { en: "🏭 Scarlett Cat ODM (6 Bases) ↗", id: "🏭 ODM Kucing (6 Basis) ↗", href: "./scarlettthecat/b2b-odm.html", odm: true },
        { en: "🏭 Forever-Young ODM (12 Bases) ↗", id: "🏭 ODM Anjing (12 Basis) ↗", href: "./foreveryoungdog/b2b-odm.html", odm: true },
        { en: "3-Zone Chain-Vey Facility ↗", id: "Pabrik Ruang Bersih Korea ↗", href: "./foreveryoungdog/manufacturing-facility.html" }
      ]
    ];

    var audienceOffers = [
      ["OFFER SHEET A • VOLUME & PROVINCIAL", "Volume-Wise Provincial Wholesaler Proposal", "Proposal Grosir Provinsi & Volume Kontainer", "Container / pallet volume discounts, territorial exclusivity, online order routing, and 30-day credit track across CA KOREA, DAZZLE, Scarlett & Forever-Young.", "Struktur diskon volume kontainer/palet, hak eksklusif wilayah, limpahan order online & jalur kredit 30 hari lintas 4 portal Korea kami."],
      ["OFFER SHEET B • RETAIL & VET CLINIC", "SISTAR Fair Pet Shop & Vet Clinic Booster", "Paket Booster Pet Shop & Klinik Hewan", "Stacked base + Fair promo discount + high-SRP Free Goods (~50%+ value), 50g/70g trial sachets, human-grade & clinical lines + 6-mo exchange.", "Diskon berlapis + produk gratis (~50%+ nilai efektif), sampel 50g/70g, lini human-grade & klinis + perlindungan tukar stok 6 bulan."],
      ["OFFER SHEET C • SALON & ACADEMY", "Zero-Cost Double Income Salon & School", "Zero-Cost Double Income Salon & Sekolah", "Salon/school franchise upgrade paired with Ayurvedic spa bottles, Scarlett Coat, Forever-Young Bright Eye, DAZZLE Soft & IruKa licensing.", "Upgrade salon/akademi dengan botol Ayurveda, Scarlett Coat, Forever-Young Bright Eye, DAZZLE Soft & sertifikasi IruKa."],
      ["OFFER SHEET D • SOD NON-INVENTORY", "SISTAR SOD (No-Stock) & Influencer Mall", "SISTAR SOD (Tanpa Stok) & Live Mall", "Build online pet revenue without upfront warehouse stock via sisPet.id dropship, affiliate links, and mall.sisTV.id celebrity ODM editions.", "Raih bagi hasil penjualan online tanpa beban stok melalui dropship sisPet.id, afiliasi, dan edisi ODM selebritas mall.sisTV.id."],
      ["OFFER SHEET E • LAUNCH & WIN-BACK", "New Account 1st/2nd Order & Win-Back Pack", "Paket Akuisisi Akun Baru & Re-Aktivasi", "1st & 2nd order entry incentives, product exchange offsetting, and field SPG sell-out support for rapid shelf rotation.", "Insentif pesanan ke-1 & ke-2, opsi tukar produk (product exchange), serta dukungan tim SPG lapangan."],
      ["OFFER SHEET F • TURNKEY KOREAN ODM", "Custom Private-Label ODM by sisPet Inc.", "Proposal Turnkey ODM Korea oleh sisPet Inc.", "Commission your own cat or dog brand using our Scarlett (6-SKU) & Forever-Young (12-SKU) Korean human-grade cleanroom lines (50g to 8.5kg).", "Produksi merek pakan kucing/anjing Anda sendiri memakai lini ruang bersih human-grade Korea Scarlett (6 SKU) & Forever-Young (12 SKU)."]
    ].map(function (of, i) {
      var title = tx(of[1], of[2]);
      var pills = (offerCtxLinks[i] || []).map(function (cl) {
        var cls = cl.odm ? " is-odm" : (cl.warm ? " is-warm" : "");
        return '<a class="ctx-pill-link' + cls + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      return (
        '<article class="corp-card">' +
          '<div><div class="card-photo-banner"><img src="' + offerPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + of[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(of[3], of[4]) + '</p>' +
          '<div class="ctx-links-box"><span class="ctx-links-lbl">' + tx("Matched Portals:", "Portal Terkait:") + '</span><div class="ctx-links-row">' + pills + '</div></div>' +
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
          '<span class="corp-kicker-dark">🔥 OFFICIAL B2B PROPOSALS, TURNKEY ODM &amp; PARTNER MOTIVATION</span>' +
          '<h1>' + tx("Special <em>Win-Win Proposals</em> — High Margins, Stock Exchange &amp; Turnkey Korean ODM", "Proposal <em>Win-Win</em> — Margin Optimal, Tukar Stok 6 Bulan &amp; Turnkey ODM Korea") + '</h1>' +
          '<p>' + tx("Applicable across all 4 live Korean portals: Scarlett the Cat (/scarlettthecat), Forever-Young Dog (/foreveryoungdog), DAZZLE (/dazzle), and CA KOREA (/ca-korea).", "Berlaku di ke-4 portal aktif Korea kami: Scarlett the Cat (/scarlettthecat), Forever-Young Dog (/foreveryoungdog), DAZZLE (/dazzle), dan CA KOREA (/ca-korea).") + '</p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="' + P.fair3CardUrl + '" target="_blank" rel="noopener">🔥 ' + tx("SISTAR Fair #fair-3-card ↗", "Portal SISTAR Fair ↗") + '</a>' +
            '<a class="corp-btn corp-btn-glass" href="./scarlettthecat/b2b-odm.html">Scarlett ODM ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./foreveryoungdog/b2b-odm.html">Forever-Young ODM ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-b2b-partnership.jpg" alt="B2B Partnership Consultation"><span class="hero-img-caption">4 KOREAN PORTALS • B2B DEALERSHIP &amp; TURNKEY ODM</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildFair3CardSection(false) + '</div></section>' +
      '<section class="corp-section is-white"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("PARTNER TIER SIMULATOR", "SIMULATOR LEVEL MITRA") + '</span><h2 class="corp-sec-title">' + tx("Compare Partner Tiers &amp; <em>Unlock Progressive Perks</em>", "Bandingkan Level Kemitraan &amp; <em>Keuntungan Berjenjang</em>") + '</h2></div><div id="b2b-sim-mount">' + buildSimulatorInner() + '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker">' + tx("8 MOTIVATION & ODM GEARS", "8 RODA INSENTIF & TURNKEY ODM") + '</span><h2 class="corp-sec-title">' + tx("Financial Upside Paired with <em>6-Month Exchange &amp; ODM Manufacturing</em>", "Insentif Finansial dengan <em>Tukar Stok 6 Bulan &amp; Manufaktur ODM</em>") + '</h2></div><div class="corp-grid-4">' + buildMotivationGearsGrid() + '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container"><div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("TAILORED OFFER SHEETS", "DAFTAR OFFER SHEET RESMI") + '</span><h2 class="corp-sec-title">' + tx("Select Your <em>Official SISTAR Offer Sheet</em>", "Pilih Paket <em>Offer Sheet Resmi SISTAR</em>") + '</h2></div><div class="corp-grid-3">' + audienceOffers + '</div></div></section>';

    bindSimulatorEvents(el);
  }

  /* 3. BRANDS PAGE */
  function renderBrandsPage(el) {
    var portalLabels = {
      "dazzle":        { dom: "sispet.sistarcompany.com/dazzle",          btnEn: "Open Live DAZZLE Portal ↗",        btnId: "Buka Portal DAZZLE ↗" },
      "ca-korea":      { dom: "sispet.sistarcompany.com/ca-korea",        btnEn: "Open Live CA KOREA Portal ↗",      btnId: "Buka Portal CA KOREA ↗" },
      "scarlett":      { dom: "sispet.sistarcompany.com/scarlettthecat",   btnEn: "Open Live Scarlett Portal ↗",      btnId: "Buka Portal Scarlett ↗" },
      "forever-young": { dom: "sispet.sistarcompany.com/foreveryoungdog", btnEn: "Open Live Forever-Young Portal ↗", btnId: "Buka Portal Forever-Young ↗" }
    };

    var rows = D.brands.map(function (b) {
      var feats = (lang === "id" ? b.featId : b.featEn).map(function (f) { return '<li>' + f + '</li>'; }).join("");
      var chans = b.channels.map(function (c) { return '<span class="corp-chip" style="margin-right:5px;margin-bottom:5px;">' + c + '</span>'; }).join("");
      var pl = portalLabels[b.id];

      var extra = pl
        ? '<a class="corp-btn corp-btn-navy" href="' + b.href + '">' + tx(pl.btnEn, pl.btnId) + '</a>'
        : '<a class="corp-btn corp-btn-outline" href="./proposals.html">' + tx("View Fair 3-Card Perks →", "Lihat Promo SISTAR Fair →") + '</a>';

      var odmBtn = b.odmHref
        ? '<a class="corp-btn corp-btn-outline" style="border-color:#F59E0B;color:#92400E;" href="' + b.odmHref + '">🏭 ' + tx("Custom ODM by sisPet Inc. ↗", "Produksi ODM sisPet Inc. ↗") + '</a>'
        : '';

      var deepBox = "";
      if (Array.isArray(b.quickLinks) && b.quickLinks.length > 0) {
        var pills = b.quickLinks.map(function (ql) {
          var cls = ql.odm ? " is-odm" : (b.id === "dazzle" ? " is-warm" : "");
          return '<a class="ctx-pill-link' + cls + '" href="' + ql.href + '">' + tx(ql.en, ql.id) + '</a>';
        }).join("");
        var domTxt = pl ? pl.dom : "sispet.sistarcompany.com";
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
            '<div class="corp-btn-row" style="margin-top:16px;"><a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("Brand Offer Sheet / ODM: " + b.name) + '">' + tx("Request Offer Sheet →", "Minta Offer Sheet →") + '</a>' + extra + odmBtn + '<a class="corp-btn corp-btn-wa" href="' + wa("Hello sisPet Inc., I would like B2B / ODM details for brand: " + b.name) + '" target="_blank">💬 WhatsApp</a></div>' +
          '</div></article>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ SISTAR MULTI-BRAND PORTFOLIO (9 BRANDS • 4 LIVE KOREAN PORTALS)</span>' +
        '<h1>' + tx("Nine Specialized Pet Healthcare Brands — <em>4 Live Korean Portals &amp; Turnkey ODM</em>", "Sembilan Brand Kesehatan Hewan — <em>4 Portal Aktif Korea &amp; Turnkey ODM</em>") + '</h1>' +
        '<p>' + tx("Explore our 4 live Korean nutrition portals—Scarlett the Cat (/scarlettthecat), Forever-Young Dog (/foreveryoungdog), DAZZLE (/dazzle), and CA KOREA (/ca-korea)—plus our N.B.S., Clinical, Botanical, Ayurvedic, and IruKa ecosystems.", "Jelajahi 4 portal aktif nutrisi Korea kami—Scarlett the Cat (/scarlettthecat), Forever-Young Dog (/foreveryoungdog), DAZZLE (/dazzle), dan CA KOREA (/ca-korea)—bersama lini N.B.S., Clinical, Botanical, Ayurvedic, dan IruKa.") + '</p>' +
        '<div class="corp-btn-row">' +
          '<a class="corp-btn corp-btn-primary" href="./scarlettthecat/index.html">🐾 Scarlett Cat (6 + ODM) ↗</a>' +
          '<a class="corp-btn corp-btn-primary" style="background:#134636;" href="./foreveryoungdog/index.html">🐾 Forever-Young (12 + ODM) ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./dazzle/index.html">🇰🇷 DAZZLE ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./ca-korea/index.html">🇰🇷 CA KOREA (28) ↗</a>' +
        '</div></div>' +
        '<div class="subhero-photo-frame"><img src="' + D.livePortals.scarlett.photo + '" alt="SISTAR Brand Portfolio"><span class="hero-img-caption">9 SIGNATURE BRANDS • 4 LIVE KOREAN B2B &amp; ODM PORTALS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section is-alt"><div class="corp-container">' + buildDualLivePortalsSpotlight(false) + '</div></section>' +
      '<section class="corp-section"><div class="corp-container">' + rows + '</div></section>';
  }

  /* 4. SOLUTIONS PAGE */
  function renderSolutionsPage(el) {
    var cards = D.categories.map(catCardHtml).join("");
    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ 9 PRODUCT CATEGORIES, TURNKEY KOREAN ODM &amp; AI VOLUME TRADING</span>' +
        '<h1>' + tx("One-Stop Supply — From <em>Vaccines &amp; Diagnostics</em> to 4 Korean Nutrition Portals &amp; AI", "Pusat Suplai One-Stop — Dari <em>Vaksin &amp; Diagnostik</em> hingga 4 Portal Nutrisi Korea &amp; AI") + '</h1>' +
        '<p>' + tx("Consolidate procurement across clinical biologicals, Scarlett the Cat (/scarlettthecat), Forever-Young Dog (/foreveryoungdog), DAZZLE (/dazzle), CA KOREA (/ca-korea), litters, salon tools, and custom Korean ODM.", "Pusatkan pengadaan Vaksin, Diagnostik, Scarlett (/scarlettthecat), Forever-Young (/foreveryoungdog), DAZZLE (/dazzle), CA KOREA (/ca-korea), Pasir Kucing, Salon, hingga produksi ODM Korea.") + '</p>' +
        '<div class="corp-btn-row">' +
          '<a class="corp-btn corp-btn-primary" href="./scarlettthecat/shop.html">Scarlett 6 SKUs ↗</a>' +
          '<a class="corp-btn corp-btn-primary" style="background:#134636;" href="./foreveryoungdog/shop.html">Forever-Young 12 SKUs ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./dazzle/shop.html">DAZZLE ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./ca-korea/shop.html">CA KOREA (28) ↗</a>' +
        '</div></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/cat-02-diagnostics.jpg" alt="Diagnostics and Solutions"><span class="hero-img-caption">9 COMPREHENSIVE CLINICAL, NUTRITIONAL, ODM &amp; AI PILLARS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + cards + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container">' +
        '<div class="corp-sec-header">' +
          '<span class="corp-kicker is-orange">' + tx("4 LIVE KOREAN PETFOOD & ODM CATALOGS", "4 KATALOG AKTIF PAKAN & TURNKEY ODM KOREA") + '</span>' +
          '<h2 class="corp-sec-title">' + tx("Channel &amp; ODM Matching Across <em>All 4 Live Korean Portals</em>", "Pemetaan Produk, Kanal &amp; ODM di <em>Ke-4 Portal Aktif Korea</em>") + '</h2>' +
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
        { en: "CA KOREA 15–20kg Volume B2B ↗", id: "Grosir CA KOREA ↗", href: "./ca-korea/b2b-partnership.html" },
        { en: "DAZZLE Regional B2B ↗", id: "B2B DAZZLE ↗", href: "./dazzle/b2b-partnership.html", warm: true },
        { en: "Forever-Young 8.5kg Kennel ↗", id: "Forever-Young 8.5kg ↗", href: "./foreveryoungdog/b2b-odm.html", odm: true }
      ],
      [
        { en: "Scarlett Cat (6 SKUs) ↗", id: "Scarlett (6 SKU) ↗", href: "./scarlettthecat/shop.html", odm: true },
        { en: "Forever-Young (12 SKUs) ↗", id: "Forever-Young (12 SKU) ↗", href: "./foreveryoungdog/shop.html", odm: true },
        { en: "DAZZLE 70g×150 Trials ↗", id: "Sampel DAZZLE 70g ↗", href: "./dazzle/index.html", warm: true }
      ],
      [
        { en: "Forever-Young Bright Eye ↗", id: "Forever-Young Mata ↗", href: "./foreveryoungdog/product__bright-eye-tear-care.html", odm: true },
        { en: "Scarlett Salmon Coat ↗", id: "Scarlett Kilau Bulu ↗", href: "./scarlettthecat/product__radiant-skin-coat.html", odm: true },
        { en: "Newell Grooming Snacks ↗", id: "Camilan Newell ↗", href: "./ca-korea/category-treats.html" }
      ],
      [
        { en: "🏭 Scarlett Cat ODM (6 Bases) ↗", id: "🏭 ODM Kucing (6 Formula) ↗", href: "./scarlettthecat/b2b-odm.html", odm: true },
        { en: "🏭 Forever-Young ODM (12 Bases) ↗", id: "🏭 ODM Anjing (12 Formula) ↗", href: "./foreveryoungdog/b2b-odm.html", odm: true },
        { en: "3-Zone Chain-Vey Facility QC ↗", id: "Pabrik Ruang Bersih Korea ↗", href: "./foreveryoungdog/manufacturing-facility.html" }
      ],
      [
        { en: "SISTAR Fair 3-Card Rewards →", id: "Insentif 3-Kartu SISTAR Fair →", href: "./proposals.html", warm: true }
      ],
      [
        { en: "Scarlett Contact Desk ↗", id: "Meja Kontak Scarlett ↗", href: "./scarlettthecat/contact-us.html", odm: true },
        { en: "Forever-Young Contact Desk ↗", id: "Meja Kontak Forever-Young ↗", href: "./foreveryoungdog/contact-us.html", odm: true }
      ]
    ];

    var tracks = [
      ["TRACK 01 • VOLUME & TERRITORY", "Regional Exclusive Distributor & Volume Deal", "Distributor Eksklusif Wilayah & Volume Deal", "Container/pallet volume tiers across CA KOREA (7kg–20kg), DAZZLE (1.5kg/15kg), Scarlett & Forever-Young (1kg–8.5kg), territorial exclusivity & O2O routing.", "Skema kontainer/palet lintas 4 portal nutrisi Korea kami (1kg–20kg), hak eksklusif wilayah & limpahan order online."],
      ["TRACK 02 • TRI-CHANNEL RETAIL", "Pet Shop • Vet Clinic • Pet Salon Accounts", "Kemitraan Pet Shop • Klinik Hewan • Salon", "Stacked Fair discount + Free Goods, 6-month exchange protection, 50g/70g trial sachets, cold-chain vaccines & sisCart map booking.", "Diskon berlapis Fair + Barang Gratis, tukar stok 6 bulan, sampel 50g/70g, vaksin klinik & booking peta sisCart."],
      ["TRACK 03 • ZERO-COST 2X INCOME", "Salon / School Upgrade & SOD Non-Inventory", "Zero-Cost Double Income & Bisnis Tanpa Stok", "Salon/school franchise upgrade with IruKa/EduSis licensing, coat/eye checkout diets, or non-inventory dropship & mall.sisTV.id celebrity malls.", "Upgrade waralaba salon/sekolah dengan sertifikasi IruKa, nutrisi kasir salon, atau reseller tanpa stok (SISTAR SOD) & live mall."],
      ["TRACK 04 • TURNKEY KOREAN ODM", "Private-Label ODM by sisPet Inc. (18 Proven Bases)", "Manufaktur Turnkey ODM oleh sisPet Inc. (18 Basis)", "Launch your own cat or dog brand using our Scarlett (6 feline SKUs) & Forever-Young (12 canine SKUs) Korean human-grade cleanroom lines—complete with Chain-Vey, HACCP/ISO 9001 & Team RA.", "Luncurkan merek pakan kucing/anjing Anda sendiri di lini ruang bersih human-grade Korea Scarlett (6 SKU) & Forever-Young (12 SKU) lengkap HACCP/ISO 9001 & izin Team RA."],
      ["TRACK 05 • MILEAGE & VIP CLUB", "VIP sisMarket Dealer & Korea/Bali Rewards", "Dealer VIP sisMarket & Reward Korea/Bali", "Membership Tiers I/II/III accumulating Purchase-Mileage for business support funds, cashback, Korean factory tours & Bali trips.", "Program Membership I/II/III dengan poin mileage untuk dana promosi, cashback, tur pabrik Korea, dan wisata luar negeri."],
      ["TRACK 06 • TECH & GLOBAL", "AI / IT Co-Development & Global Principals", "Kolaborasi AI / IT & Prinsipal Global", "Co-develop IoT/SaaS with our IT company, or launch your overseas brand in Indonesia with dedicated B2B sub-portals like our 4 live brand hubs.", "Kolaborasi teknologi AI/IoT atau luncurkan brand global Anda di Indonesia lengkap sub-portal B2B khusus seperti ke-4 portal aktif kami."]
    ].map(function (t, i) {
      var title = tx(t[1], t[2]);
      var pills = (trackLinks[i] || []).map(function (cl) {
        var cls = cl.odm ? " is-odm" : (cl.warm ? " is-warm" : "");
        return '<a class="ctx-pill-link' + cls + '" href="' + cl.href + '">' + tx(cl.en, cl.id) + '</a>';
      }).join("");
      return (
        '<div class="corp-card"><div>' +
          '<div class="card-photo-banner"><img src="' + trackPhotos[i] + '" alt="' + title + '" loading="lazy"><span class="card-photo-pill">' + t[0] + '</span></div>' +
          '<h3>' + title + '</h3><p>' + tx(t[3], t[4]) + '</p>' +
          '<div class="ctx-links-box"><span class="ctx-links-lbl">' + tx("Live Reference Portals:", "Portal Referensi Aktif:") + '</span><div class="ctx-links-row">' + pills + '</div></div>' +
          '</div>' +
          '<div class="corp-card-footer"><a href="./contact.html?offer=' + encodeURIComponent(title) + '">' + tx("Request Proposal →", "Minta Proposal →") + '</a><a href="' + wa("Hello sisPet Inc., I would like to discuss: " + title) + '" target="_blank">💬 WhatsApp</a></div></div>'
      );
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div><span class="corp-kicker-dark">✦ PARTNERSHIP, DISTRIBUTION &amp; TURNKEY KOREAN ODM</span>' +
        '<h1>' + tx("Six Win-Win Pathways Backed by <em>4 Korean Portals, 3-Zone Cleanroom ODM &amp; Exchange Safety</em>", "Enam Jalur Kemitraan dengan <em>4 Portal Korea, Pabrik Ruang Bersih ODM &amp; Tukar Stok</em>") + '</h1>' +
        '<p>' + tx("Inspect our live Korean brand &amp; ODM platforms (/scarlettthecat, /foreveryoungdog, /dazzle &amp; /ca-korea) and select your commercial or private-label track.", "Tinjau platform brand &amp; ODM Korea kami (/scarlettthecat, /foreveryoungdog, /dazzle &amp; /ca-korea) dan pilih jalur distribusi atau merek sendiri yang tepat.") + '</p>' +
        '<div class="corp-btn-row">' +
          '<a class="corp-btn corp-btn-primary" href="./scarlettthecat/b2b-odm.html">🏭 Scarlett Cat ODM ↗</a>' +
          '<a class="corp-btn corp-btn-primary" style="background:#134636;" href="./foreveryoungdog/b2b-odm.html">🏭 Forever-Young Dog ODM ↗</a>' +
          '<a class="corp-btn corp-btn-glass" href="./foreveryoungdog/manufacturing-facility.html">Korean 3-Zone Facility QC ↗</a>' +
        '</div></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-rnd-lab.jpg" alt="ODM and R&D Center"><span class="hero-img-caption">SISLAB R&amp;D • 3-ZONE CHAIN-VEY ODM • SAJO HACCP • CA KOREA</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-grid-3">' + tracks + '</div></div></section>' +
      '<section class="corp-section is-white"><div class="corp-container">' + buildDualLivePortalsSpotlight(false) + '</div></section>';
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
        '<h1>' + tx("Our 20-Year Milestone &amp; <em>4-Portal Korean Brand &amp; ODM Ecosystem</em>", "20 Tahun Milestone Kesehatan Hewan &amp; <em>Ekosistem 4 Portal Brand &amp; ODM Korea</em>") + '</h1>' +
        '<p>' + tx("From 20 years of nationwide distribution and ODM manufacturing to our dedicated IT company (3 years ago), AI PetTech &amp; R&amp;D Center (2 years ago), and 4 live Korean portals (/scarlettthecat, /foreveryoungdog, /dazzle &amp; /ca-korea).", "Perjalanan 20 tahun distribusi nasional dan manufaktur ODM—diperkuat perusahaan IT (3 tahun lalu), Pusat R&amp;D &amp; AI PetTech (2 tahun lalu), serta 4 portal aktif Korea (/scarlettthecat, /foreveryoungdog, /dazzle &amp; /ca-korea).") + '</p></div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/mile-01-heritage.jpg" alt="20 Years Beloved in Pet Healthcare"><span class="hero-img-caption">20+ YEARS DEDICATED TO COMPANION ANIMAL WELLNESS</span></div>' +
      '</div></div></section>' +
      '<section class="corp-section"><div class="corp-container"><div class="corp-timeline" style="margin-bottom:44px;">' + miles + '</div>' +
        '<div class="corp-sec-header"><span class="corp-kicker is-orange">' + tx("4 LIVE KOREAN BRAND & ODM PORTALS", "4 PORTAL RESMI B2B & ODM KOREA") + '</span><h2 class="corp-sec-title">' + tx("20 Years of Korean Sourcing &amp; R&amp;D Mastery — <em>Live Online Today</em>", "20 Tahun Keahlian R&amp;D &amp; Rantai Pasok Korea — <em>Hadir di 4 Portal</em>") + '</h2></div>' +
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
      "Custom Private-Label Korean ODM — Scarlett Cat (6 SKUs) / Forever-Young Dog (12 SKUs)",
      "Scarlett the Cat & Forever-Young Dog B2B Wholesale Offer Sheet (50g–8.5kg)",
      "SISTAR Fair Card 01 — Max Margin & Free-Goods Offer (~50%+ Value)",
      "SISTAR Fair Card 02 — Volume-Wise & RPF Monthly Cashback (5%–10%)",
      "SISTAR Fair Card 03 — 6-Mo Buy-Back & Zero-Cost Double Income",
      "DAZZLE Korean Super-Premium B2B Offer Sheet (/dazzle)",
      "CA KOREA 28-SKU Wholesale & 7–20kg Bulk Offer Sheet (/ca-korea)",
      "Territorial Exclusivity + Online Order Routing / SISTAR SOD"
    ];
    if (preOffer && offerOptions.indexOf(preOffer) === -1) offerOptions.unshift(preOffer);
    var offerOptsHtml = offerOptions.map(function (o) {
      return '<option value="' + o + '"' + (preOffer && o === preOffer ? ' selected' : '') + '>' + o + '</option>';
    }).join("");

    var motChecks = [
      "Turnkey Custom Private-Label ODM (sisPet Inc.)",
      "Stacked Fair Discount + Free Goods",
      "5%–10% Monthly RPF Cashback",
      "6-Month Buy-Back / Stock Exchange",
      "Free Scheduled Zone / Day Delivery",
      "Territorial Exclusivity & O2O Orders",
      "Korea Factory Tour / Bali Mileage",
      "50g/70g Trial Sachets, POP & SPG Support"
    ].map(function (mc, i) {
      return '<label class="smart-chk"><input type="checkbox" class="cb-mot" value="' + mc + '"' + (i < 4 ? ' checked' : '') + '><span>' + mc + '</span></label>';
    }).join("");

    var portalLinkMap = {
      "scarlett":      ' <a href="./scarlettthecat/shop.html" target="_blank" style="font-size:11px;color:#7A1622;">(6 SKUs + ODM ↗)</a>',
      "forever-young": ' <a href="./foreveryoungdog/shop.html" target="_blank" style="font-size:11px;color:#134636;">(12 SKUs + ODM ↗)</a>',
      "dazzle":        ' <a href="./dazzle/shop.html" target="_blank" style="font-size:11px;color:var(--corp-orange-dark);">(/dazzle ↗)</a>',
      "ca-korea":      ' <a href="./ca-korea/shop.html" target="_blank" style="font-size:11px;color:var(--corp-azure);">(/ca-korea 28 ↗)</a>'
    };

    var bChks = D.brands.map(function (b) {
      var defChk = Boolean(portalLinkMap[b.id]);
      var badge = portalLinkMap[b.id] || '';
      return '<label class="smart-chk"><input type="checkbox" class="cb-br" value="' + b.name + '"' + (defChk ? ' checked' : '') + '><span>' + b.name + badge + '</span></label>';
    }).join("");

    var cChks = D.categories.map(function (c, i) {
      var nm = tx(c.en, c.id);
      return '<label class="smart-chk"><input type="checkbox" class="cb-cat" value="' + nm + '"' + (i === 2 || i === 3 || i === 8 ? ' checked' : '') + '><span>' + c.icon + ' ' + nm + '</span></label>';
    }).join("");

    el.innerHTML =
      '<section class="corp-hero corp-dark-surface"><div class="corp-container"><div class="corp-hero-grid">' +
        '<div>' +
          '<span class="corp-kicker-dark">✦ DIRECT CONTACT • B2B DISTRIBUTION &amp; TURNKEY KOREAN ODM</span>' +
          '<h1>' + tx("Connect Directly with <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>", "Hubungi Langsung <em>sisPet Inc.</em> &amp; <em>PT. SISTAR Indonesia</em>") + '</h1>' +
          '<p>WhatsApp: <strong>' + m.whatsappDisplay + '</strong> &nbsp;|&nbsp; Email: <strong>' + m.email + '</strong></p>' +
          '<div class="corp-btn-row">' +
            '<a class="corp-btn corp-btn-primary" href="./scarlettthecat/contact-us.html">Scarlett ODM/B2B Desk ↗</a>' +
            '<a class="corp-btn corp-btn-primary" style="background:#134636;" href="./foreveryoungdog/contact-us.html">Forever-Young ODM/B2B Desk ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./dazzle/contact-us.html">DAZZLE Desk ↗</a>' +
            '<a class="corp-btn corp-btn-glass" href="./ca-korea/contact-us.html">CA KOREA Desk ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="subhero-photo-frame"><img src="./storage/photos/hero-b2b-warehouse.jpg" alt="Warehouse and Global Supply"><span class="hero-img-caption">NATIONWIDE INDONESIA B2B &amp; KOREAN CLEANROOM ODM DESK</span></div>' +
      '</div></div></section>' +

      '<section class="corp-section"><div class="corp-container"><div class="smart-layout">' +
        '<aside class="smart-panel">' +
          '<img src="./storage/photos/hero-vet-dog.jpg" alt="sisPet Healthcare" style="width:100%;height:170px;object-fit:cover;border-radius:12px;margin-bottom:16px;display:block;" loading="lazy">' +
          '<h3 style="margin-top:0;color:var(--corp-navy);">Corporate &amp; ODM Registry</h3>' +
          '<p><strong>' + m.topIdentity + '</strong><br>' + m.indonesiaEntity + '</p>' +
          '<p>📱 WhatsApp: <a href="' + wa("Hello sisPet Inc. / PT. SISTAR Indonesia") + '" target="_blank" style="color:var(--corp-wa);font-weight:800;">' + m.whatsappDisplay + '</a><br>' +
          '✉ Email: <a href="mailto:' + m.email + '" style="color:var(--corp-azure);font-weight:800;">' + m.email + '</a></p>' +
          '<div style="padding:13px;border-radius:12px;background:var(--corp-azure-soft);border:1px solid rgba(20,93,160,0.25);margin:14px 0;line-height:1.8;">' +
            '<strong style="display:block;font-size:12px;color:var(--corp-navy);margin-bottom:4px;">🌐 ' + tx("4 Live Korean Brand & ODM Portals", "4 Portal Aktif Brand & ODM Korea") + '</strong>' +
            '<a href="./scarlettthecat/index.html" style="font-size:12.4px;font-weight:800;color:#7A1622;display:block;">• /scarlettthecat (6 Cat + ODM) ↗</a>' +
            '<a href="./foreveryoungdog/index.html" style="font-size:12.4px;font-weight:800;color:#134636;display:block;">• /foreveryoungdog (12 Dog + ODM) ↗</a>' +
            '<a href="./dazzle/index.html" style="font-size:12.4px;font-weight:800;color:var(--corp-orange-dark);display:block;">• /dazzle (Super-Premium) ↗</a>' +
            '<a href="./ca-korea/index.html" style="font-size:12.4px;font-weight:800;color:var(--corp-azure);display:block;">• /ca-korea (28 SKUs Bulk/Retail) ↗</a>' +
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
          '<span class="corp-kicker is-orange">SMART PROPOSAL, B2B &amp; TURNKEY ODM BUILDER</span>' +
          '<h3 style="margin:4px 0 16px;font-size:23px;color:var(--corp-navy);">' + tx("Configure Your B2B Deal, Brands &amp; Custom Korean ODM Inquiry", "Susun Paket Distribusi B2B, Pilihan Brand &amp; Proyek ODM Anda") + '</h3>' +
          '<div class="smart-field"><label class="lbl">' + tx("1. Select Offer Sheet / ODM Package", "1. Pilih Paket Offer Sheet / Produksi ODM") + '</label><select id="f-offer">' + offerOptsHtml + '</select></div>' +
          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("2. Partner Business Type &amp; Scale", "2. Tipe Bisnis &amp; Skala") + '</label><select id="f-scale"><option>Custom Private-Label Korean ODM Brand Launch</option><option>Priority Fair Reseller Slot (Starter + Free Goods)</option><option>Monthly Rolling Forecast (RPF 5%–10% Cashback)</option><option>Provincial Wholesaler / Container-Pallet Volume</option><option>Vet Clinic / Therapeutic Grooming Salon / School</option></select></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("3. Preferred Commercial Track", "3. Skema Pembayaran / Kontrak") + '</label><select id="f-pay"><option>Advance / COD (Extra Margin Bonus)</option><option>Initial Advance + 30-Day Credit on Repeat RPF</option><option>Turnkey Korean ODM Production Contract (FOB / CIF / ID)</option><option>Zero-Cost Double Income / SOD Profit-Share</option></select></div>' +
          '</div>' +
          '<div class="corp-grid-2">' +
            '<div class="smart-field"><label class="lbl">' + tx("4. Company / Store / Brand Name &amp; PIC", "4. Nama Perusahaan / Toko / Brand &amp; PIC") + '</label><input type="text" id="f-comp" placeholder="PT. ... / Clinic / Private Label"></div>' +
            '<div class="smart-field"><label class="lbl">' + tx("5. City / Country &amp; Your Contact", "5. Kota / Negara &amp; Kontak WA/Email") + '</label><input type="text" id="f-loc" placeholder="Jakarta / Surabaya / +62..."></div>' +
          '</div>' +
          '<div class="smart-field"><label class="lbl">' + tx("6. Motivation, ODM &amp; Stock-Protection Perks", "6. Program Insentif, ODM &amp; Perlindungan Stok") + '</label><div class="smart-chk-grid">' + motChecks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("7. Target SISTAR Brands (Click Links to Preview Live SKUs)", "7. Pilihan Brand SISTAR (Klik Tautan untuk Cek SKU Aktif)") + '</label><div class="smart-chk-grid">' + bChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("8. Target Product &amp; AI Pillars", "8. Pilihan Kategori Produk &amp; AI") + '</label><div class="smart-chk-grid">' + cChks + '</div></div>' +
          '<div class="smart-field"><label class="lbl">' + tx("9. Notes (ODM Pack Sizes 50g–8.5kg, Volumes, Timeline)", "9. Catatan (Ukuran Kemasan ODM 50g–8.5kg, Volume, Jadwal)") + '</label><textarea id="f-note"></textarea></div>' +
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
        "[sisPet Inc. | PT. SISTAR Indonesia — B2B & Turnkey ODM Request]\n" +
        "• Offer / ODM Package: " + document.getElementById("f-offer").value + "\n" +
        "• Partner Scale: " + document.getElementById("f-scale").value + "\n" +
        "• Commercial Track: " + document.getElementById("f-pay").value + "\n" +
        "• Partner / PIC: " + (document.getElementById("f-comp").value || "(To be provided)") + "\n" +
        "• City & Contact: " + (document.getElementById("f-loc").value || "-") + "\n" +
        "• Perks / Scope: " + (mots.join(" | ") || "Standard") + "\n" +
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
      window.location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("[sisPet Inc. B2B / ODM Request] " + comp) + "&body=" + encodeURIComponent(buildMsg());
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

/* === SISPET PURE TYPO WORDMARK === */
(function () {
  "use strict";
  var WM_HTML =
    '<span class="sp-nav-wm-top"><span class="sp-wm-sis">sis</span><span class="sp-wm-pet">Pet</span></span>' +
    '<span class="sp-nav-wm-sub">pet healthcare</span>';

  function applyMainNavigatorWordmark() {
    var hdr = document.querySelector("header");
    if (!hdr) return;
    var nav = hdr.querySelector("nav");
    var navbar = hdr.querySelector(".corp-navbar") || (nav ? nav.parentElement : null);
    if (navbar && !navbar.querySelector("[data-sp-wm-ready='1']")) {
      var slot = navbar.querySelector(".corp-logo-wrap, .corp-brand, .corp-logo") || navbar.firstElementChild;
      if (slot && slot !== nav) {
        if (slot.tagName === "A") {
          slot.className = "sp-nav-wordmark";
          slot.setAttribute("href", "./index.html");
          slot.setAttribute("aria-label", "sisPet pet healthcare");
          slot.setAttribute("data-sp-wm-ready", "1");
          slot.innerHTML = WM_HTML;
        } else {
          slot.className = "sp-nav-wordmark-wrap";
          slot.setAttribute("data-sp-wm-ready", "1");
          slot.innerHTML = '<a href="./index.html" class="sp-nav-wordmark" aria-label="sisPet pet healthcare">' + WM_HTML + '</a>';
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyMainNavigatorWordmark);
  } else {
    applyMainNavigatorWordmark();
  }

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var hdr = document.querySelector("header");
      if (hdr && !hdr.querySelector("[data-sp-wm-ready='1']")) {
        applyMainNavigatorWordmark();
      }
    });
    if (document.body) {
      obs.observe(document.body, { childList: true });
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        obs.observe(document.body, { childList: true });
      });
    }
  }
})();
/* === END SISPET PURE TYPO WORDMARK === */
