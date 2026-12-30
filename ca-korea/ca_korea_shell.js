/* ==========================================================================
   sisPet Inc. (*sc- sistar company) x CA KOREA — Unified B2B Sub-Portal Shell
   - 2-Tier Top Navigators aligned with sispet.sistarcompany.com & /dazzle/
   - Instant EN <-> ID Translation (Preserving Korean Hangul Product Names)
   - Unified 4-Col Enterprise Footer + Dual WhatsApp (081 394 411 002 & 0857-2218-1825)
   - SISTAR Fair 3-Card B2B Proposal Motivation Integration
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "sispet_corp_lang";
  var WA_MAIN  = { display: "081 394 411 002", intl: "6281394411002" };
  var WA_SUB   = { display: "0857-2218-1825",  intl: "6285722181825" };
  var EMAIL    = "sispet@sistarcompany.com";
  var FAIR_URL = "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card";

  var lang = "en";
  try {
    var qLang = new URLSearchParams(window.location.search).get("lang");
    if (qLang === "id" || qLang === "en") {
      lang = qLang;
      localStorage.setItem(LANG_KEY, qLang);
    } else if (localStorage.getItem(LANG_KEY) === "id") {
      lang = "id";
    }
  } catch (e) {}

  function tx(enText, idText) {
    return lang === "id" ? (idText || enText) : enText;
  }

  function waUrl(intl, msg) {
    return "https://wa.me/" + intl + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  function currentFile() {
    var p = (window.location.pathname || "").replace(/\/+$/, "");
    var f = p.split("/").pop() || "index.html";
    if (f === "" || f.toLowerCase() === "ca-korea") return "index.html";
    if (f.indexOf(".") === -1) return f + ".html";
    return f;
  }

  function activeGroup() {
    var f = currentFile();
    if (f === "index.html") return "home";
    if (f === "introduction.html" || f === "manufacturing-quality.html") return "brand";
    if (f === "b2b-partnership.html") return "b2b";
    if (f === "contact-us.html") return "contact";
    return "products";
  }

  /* ------------------------------------------------------------------------
     1. RENDER 2-TIER HEADER, ENTERPRISE FOOTER, DUAL WA & FAIR 3-CARD BLOCK
     ------------------------------------------------------------------------ */
  function renderUnifiedChrome() {
    document.documentElement.setAttribute("lang", lang);
    var grp = activeGroup();
    var file = currentFile();

    ["ca-unified-header", "ca-mobile-drawer", "ca-fair-mount", "ca-unified-footer", "ca-wa-widget"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    /* 2-Tier Unified Header */
    var hdr = document.createElement("header");
    hdr.id = "ca-unified-header";
    hdr.innerHTML =
      /* NAVIGATOR 1: Top Corporate Group Bar */
      '<div class="spu-topbar">' +
        '<div class="spu-topbar-inner">' +
          '<div class="spu-top-id">' +
            '<span class="spu-top-badge">' + tx("20+ YRS PET HEALTHCARE", "20+ THN KESEHATAN HEWAN") + '</span>' +
            '<span class="spu-top-entity"><a class="spu-top-home-link" href="../index.html" title="https://sispet.sistarcompany.com">sisPet Inc., *sc- sistar company</a> &nbsp;|&nbsp; <a class="spu-top-pt-link" href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a></span>' +
          '</div>' +
          '<div class="spu-top-links">' +
            '<a href="' + FAIR_URL + '" target="_blank" rel="noopener" style="color:#FDE68A;font-weight:700;">★ SISTAR Fair 3-Card ↗</a>' +
            '<a href="../index.html">sisPet Main Hub ↗</a>' +
            '<a href="https://sistarcompany.com" target="_blank" rel="noopener">sistarcompany.com</a>' +
            '<a href="https://sistar-medix.sistarcompany.com" target="_blank" rel="noopener">sistar-medix</a>' +
            '<a href="../dazzle/index.html" style="color:#86EFAC;font-weight:700;">DAZZLE ↗</a><a href="../scarlettthecat/index.html" style="color:#FCA5A5;font-weight:700;">Scarlett Cat ↗</a><a href="../foreveryoungdog/index.html" style="color:#A7F3D0;font-weight:700;">Forever-Young ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* NAVIGATOR 2: Main Brand Sticky GNB */
      '<div class="spu-navbar">' +
        '<div class="spu-logo-link">' +
          '<a href="./index.html" style="display:flex;align-items:center;"><img class="spu-ca-logo" src="./storage/img_0006.png" alt="CA KOREA"></a>' +
          '<div class="spu-logo-text">' +
            '<span class="spu-logo-row"><a href="./index.html" style="color:inherit;text-decoration:none;">CA KOREA <span class="c-sis">× sis</span>Pet</a><a href="../index.html" class="spu-sc-pill" style="text-decoration:none;" title="sispet.sistarcompany.com">*sc- sistar company</a></span>' +
            '<span class="spu-logo-sub"><a class="corp-sub-pt-link" href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener">PT. SISTAR Indonesia</a> • ' + tx("100% Korean Pet Nutrition (28 SKUs)", "100% Nutrisi Hewan Korea (28 SKU)") + '</span>' +
          '</div>' +
        '</div>' +

        '<nav class="spu-nav" aria-label="CA KOREA Navigation">' +
          '<div class="spu-nav-item"><a href="./index.html" class="spu-nav-link' + (grp === "home" ? " is-active" : "") + '">' + tx("Home", "Beranda") + '</a></div>' +
          '<div class="spu-nav-item">' +
            '<a href="./introduction.html" class="spu-nav-link' + (grp === "brand" ? " is-active" : "") + '">' + tx("Brand & Quality ▾", "Brand & Kualitas ▾") + '</a>' +
            '<div class="spu-dropdown">' +
              '<a href="./introduction.html"><span>' + tx("About CA KOREA", "Tentang CA KOREA") + '</span><span>→</span></a>' +
              '<a href="./manufacturing-quality.html"><span>' + tx("Korean Mfg & QC Standards", "Standar Pabrik & QC Korea") + '</span><span>→</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="spu-nav-item">' +
            '<a href="./shop.html" class="spu-nav-link' + (grp === "products" ? " is-active" : "") + '">' + tx("Products (28) ▾", "Produk (28) ▾") + '</a>' +
            '<div class="spu-dropdown">' +
              '<a href="./shop.html"><span>' + tx("Full Master Catalog", "Katalog Lengkap B2B") + '</span><span class="spu-cnt">28 SKUs</span></a>' +
              '<a href="./category-dog.html"><span>' + tx("For Dogs (Newell · Pro · Friend)", "Nutrisi Anjing") + '</span><span class="spu-cnt">20</span></a>' +
              '<a href="./category-cat.html"><span>' + tx("For Cats (Newell · New Blue Cat)", "Nutrisi Kucing") + '</span><span class="spu-cnt">7</span></a>' +
              '<a href="./category-treats.html"><span>' + tx("Newell Pet Snacks", "Camilan Newell") + '</span><span class="spu-cnt">10-in-1</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="spu-nav-item"><a href="./b2b-partnership.html" class="spu-nav-link' + (grp === "b2b" ? " is-active" : "") + '">' + tx("B2B Partnership", "Kemitraan B2B") + '</a></div>' +
          '<div class="spu-nav-item"><a href="./contact-us.html" class="spu-nav-link' + (grp === "contact" ? " is-active" : "") + '">' + tx("Contact", "Kontak") + '</a></div>' +
        '</nav>' +

        '<div class="spu-hdr-actions">' +
          '<div class="spu-lang-toggle" role="group" aria-label="Language Switcher">' +
            '<button type="button" class="spu-lang-btn' + (lang === "en" ? " is-active" : "") + '" data-set-lang="en">EN</button>' +
            '<button type="button" class="spu-lang-btn' + (lang === "id" ? " is-active" : "") + '" data-set-lang="id">ID</button>' +
          '</div>' +
          '<a class="spu-hdr-cta" href="../proposals.html">' + tx("B2B Proposals →", "Proposal B2B →") + '</a>' +
          '<button type="button" class="spu-mob-btn" id="ca-mob-btn" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(hdr, document.body.firstChild);

    /* Mobile Drawer */
    var drw = document.createElement("div");
    drw.id = "ca-mobile-drawer";
    drw.innerHTML =
      '<nav class="spu-mob-nav">' +
        '<a href="./index.html"><span>' + tx("Home", "Beranda") + '</span><span>→</span></a>' +
        '<a href="./introduction.html"><span>' + tx("About CA KOREA", "Tentang CA KOREA") + '</span><span>→</span></a>' +
        '<a href="./manufacturing-quality.html"><span>' + tx("Korean Mfg & Quality", "Standar Pabrik Korea") + '</span><span>→</span></a>' +
        '<a href="./shop.html"><span>' + tx("All 28 Korean SKUs", "Semua 28 SKU Korea") + '</span><span>→</span></a>' +
        '<a href="./category-dog.html"><span>' + tx("Dog Nutrition (20 SKUs)", "Nutrisi Anjing (20 SKU)") + '</span><span>→</span></a>' +
        '<a href="./category-cat.html"><span>' + tx("Cat Nutrition (7 SKUs)", "Nutrisi Kucing (7 SKU)") + '</span><span>→</span></a>' +
        '<a href="./category-treats.html"><span>' + tx("Newell Pet Snacks (10-in-1)", "Camilan Newell (10 Varian)") + '</span><span>→</span></a>' +
        '<a href="./b2b-partnership.html"><span>' + tx("CA KOREA B2B Partnership", "Kemitraan B2B CA KOREA") + '</span><span>→</span></a>' +
        '<a href="./contact-us.html"><span>' + tx("Contact & SKU Offer Sheet", "Kontak & Offer Sheet") + '</span><span>→</span></a>' +
        '<a href="../proposals.html" style="color:var(--sp-orange-dark);"><span>🔥 ' + tx("B2B Proposals (SISTAR Fair)", "Proposal B2B (SISTAR Fair)") + '</span><span>→</span></a>' +
        '<a href="../scarlettthecat/index.html" style="color:#7A1622;"><span>🐾 Scarlett the Cat (6 SKUs &amp; ODM)</span><span>↗</span></a><a href="../foreveryoungdog/index.html" style="color:#134636;"><span>🐾 Forever-Young Dog (12 SKUs &amp; ODM)</span><span>↗</span></a><a href="../index.html" style="color:var(--sp-azure);"><span>← ' + tx("sisPet Main Corporate Hub", "Portal Utama sisPet Inc.") + '</span><span>↗</span></a>' +
      '</nav>' +
      '<div class="spu-mob-card">' +
        '<strong style="color:#FDE68A;">sisPet Inc., *sc- sistar company</strong><br>PT. SISTAR Indonesia × CA KOREA<br><br>' +
        'WhatsApp (Main): <a href="' + waUrl(WA_MAIN.intl, "Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to inquire about CA KOREA B2B distribution.") + '" target="_blank">' + WA_MAIN.display + '</a><br>' +
        'WhatsApp (Sub): <a href="' + waUrl(WA_SUB.intl, "Hello PT. SISTAR Indonesia, I would like to inquire about CA KOREA Pet Food.") + '" target="_blank">' + WA_SUB.display + '</a><br>' +
        'Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>' +
      '</div>';
    hdr.insertAdjacentElement("afterend", drw);

    /* Inject SISTAR Fair 3-Card Motivation Block on Home & B2B Partnership pages */
    var mainEl = document.getElementById("ca-main") || document.querySelector("main");
    if (mainEl && (file === "index.html" || file === "b2b-partnership.html")) {
      var fairSec = document.createElement("section");
      fairSec.id = "ca-fair-mount";
      fairSec.className = "spu-fair-sec";
      fairSec.setAttribute("data-no-i18n-walk", "1");
      fairSec.innerHTML =
        '<div style="padding:0 20px;">' +
          '<div class="spu-fair-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">' +
              '<div style="max-width:740px;">' +
                '<span style="display:inline-block;font-family:var(--sp-font-mono);font-size:11px;font-weight:700;color:#FDE68A;background:rgba(253,230,138,0.14);border:1px solid rgba(253,230,138,0.38);padding:4px 12px;border-radius:999px;margin-bottom:10px;">🔥 SISTAR FAIR 3-CARD WIN-WIN B2B PROPOSALS</span>' +
                '<h2 style="margin:0 0 8px;font-size:clamp(22px,2.5vw,32px);font-weight:800;color:#FFFFFF;">' +
                  tx("Unlock Maximum Wholesale Profit on CA KOREA Container, Pallet &amp; Retail Deals", "Maksimalkan Margin Grosir Anda untuk Pengadaan Kontainer, Palet &amp; Ritel CA KOREA") +
                '</h2>' +
                '<p style="margin:0;color:#E2E8F0;font-size:14.2px;line-height:1.65;">' +
                  tx("Combine Newell Grain-Free, New Blue Cat (7kg/15kg/20kg), Friend, Tom &amp; Pro Kennel SKUs under PT. SISTAR Indonesia's official B2B Motivation Proposals.", "Gabungkan lini Newell Grain-Free, New Blue Cat (7kg/15kg/20kg), Friend, Tom &amp; Pro Kennel dalam paket Proposal Win-Win resmi PT. SISTAR Indonesia.") +
                '</p>' +
              '</div>' +
              '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
                '<a href="../proposals.html" style="display:inline-flex;align-items:center;padding:11px 18px;border-radius:10px;background:#E85D2A;color:#FFF;font-weight:700;font-size:13.5px;text-decoration:none;">' + tx("Open B2B Proposals Hub →", "Buka Hub Proposal B2B →") + '</a>' +
                '<a href="' + FAIR_URL + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;padding:11px 16px;border-radius:10px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);color:#FFF;font-weight:700;font-size:13px;text-decoration:none;">SISTAR Fair #fair-3-card ↗</a>' +
              '</div>' +
            '</div>' +
            '<div class="spu-fair-grid">' +
              '<div class="spu-fair-card is-featured"><div><div style="font-family:var(--sp-font-mono);font-size:10.5px;color:#FDE68A;font-weight:700;">CARD 01 • MARGIN BOOST</div><div style="font-family:var(--sp-font-mono);font-size:26px;font-weight:800;color:#86EFAC;margin:4px 0;">Up to 50%+</div><h3>' + tx("Stacked Fair Value &amp; Free Goods", "Diskon Berlapis &amp; Bonus Produk") + '</h3><p>' + tx("Base reseller margin + Special Fair discount + high-SRP bonus goods for priority partner slots.", "Diskon dasar reseller + diskon ekstra Fair + produk gratis bernilai SRP tinggi bagi slot mitra prioritas.") + '</p></div><a href="../proposals.html" style="color:#FDE68A;font-size:13px;font-weight:800;text-decoration:none;">' + tx("Claim Card 01 →", "Klaim Kartu 01 →") + '</a></div>' +
              '<div class="spu-fair-card"><div><div style="font-family:var(--sp-font-mono);font-size:10.5px;color:#7DD3FC;font-weight:700;">CARD 02 • VOLUME &amp; RPF</div><div style="font-family:var(--sp-font-mono);font-size:26px;font-weight:800;color:#FFFFFF;margin:4px 0;">5% – 10%</div><h3>' + tx("Monthly RPF Cashback &amp; Free Delivery", "Cashback Bulanan RPF &amp; Kirim Gratis") + '</h3><p>' + tx("Scheduled Rolling Purchasing Forecast unlocks monthly rebates, free zone delivery &amp; Korea/Bali mileage.", "Komitmen Rolling Forecast membuka cashback bulanan, gratis kirim terjadwal &amp; poin mileage Korea/Bali.") + '</p></div><a href="../proposals.html" style="color:#7DD3FC;font-size:13px;font-weight:800;text-decoration:none;">' + tx("Claim Card 02 →", "Klaim Kartu 02 →") + '</a></div>' +
              '<div class="spu-fair-card"><div><div style="font-family:var(--sp-font-mono);font-size:10.5px;color:#86EFAC;font-weight:700;">CARD 03 • ZERO DEAD-STOCK</div><div style="font-family:var(--sp-font-mono);font-size:26px;font-weight:800;color:#FFFFFF;margin:4px 0;">6-Mo Shield</div><h3>' + tx("Buy-Back / Product Exchange Guarantee", "Garansi Buy-Back &amp; Tukar Stok 6 Bulan") + '</h3><p>' + tx("Zero public SRP dumping + 6-month slow-stock exchange security so your capital always turns fast.", "Tanpa perang harga publik + jaminan tukar stok 6 bulan agar perputaran modal toko Anda selalu aman.") + '</p></div><a href="./contact-us.html" style="color:#86EFAC;font-size:13px;font-weight:800;text-decoration:none;">' + tx("Request CA KOREA Offer Sheet →", "Minta Offer Sheet CA KOREA →") + '</a></div>' +
            '</div>' +
          '</div>' +
        '</div>';
      mainEl.insertAdjacentElement("afterend", fairSec);
    }

    /* Unified 4-Column Enterprise Footer */
    var ftr = document.createElement("footer");
    ftr.id = "ca-unified-footer";
    ftr.innerHTML =
      '<div class="spu-ftr-container">' +
        '<div class="spu-ftr-grid">' +
          '<div class="spu-ftr-col">' +
            '<div class="spu-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
            '<div class="spu-ftr-sub">PT. SISTAR Indonesia × CA KOREA Co., Ltd.</div>' +
            '<p style="font-size:13.5px;color:#94A3B8;line-height:1.65;margin:0 0 12px;">' +
              tx("Official Indonesian B2B Import &amp; Distribution Showcase for CA KOREA (28 Korean Dog, Cat &amp; Treat SKUs) — operated by 20-year beloved pet healthcare leader PT. SISTAR Indonesia.", "Portal Resmi Impor &amp; Distribusi B2B Indonesia untuk CA KOREA (28 SKU Anjing, Kucing &amp; Camilan Asli Korea) — dikelola oleh PT. SISTAR Indonesia.") +
            '</p>' +
            '<p style="font-size:12.5px;color:#FDE68A;font-weight:700;margin:0 0 10px;">✓ ' + tx("Strict Zero Public Price Policy — Protecting Partner Margins", "Kebijakan Tanpa Harga Publik — Melindungi Margin Mitra B2B") + '</p>' +
            '<div style="font-size:12.5px;"><a href="' + FAIR_URL + '" target="_blank" style="color:#FDBA74;text-decoration:none;font-weight:800;">★ proposal.sistarcompany.com/sistar-fair ↗</a><br><a href="https://sistarcompany.com" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="https://sistar-medix.sistarcompany.com" target="_blank" style="color:#7DD3FC;text-decoration:none;font-weight:700;">sistar-medix ↗</a></div>' +
          '</div>' +

          '<div class="spu-ftr-col">' +
            '<h4>' + tx("CA KOREA Portfolio (28)", "Portofolio CA KOREA (28)") + '</h4>' +
            '<ul class="spu-ftr-links">' +
              '<li><a href="./shop.html">' + tx("Full Master Catalog (28 SKUs)", "Katalog Lengkap (28 SKU)") + '</a></li>' +
              '<li><a href="./product__newell-grainfree-dog-2kg.html">Newell Grain-Free Dog (2kg / Pro)</a></li>' +
              '<li><a href="./product__newell-grainfree-cat.html">Newell Grain-Free Cat (6kg)</a></li>' +
              '<li><a href="./category-cat.html">New Blue Cat (7kg · 15kg · 20kg)</a></li>' +
              '<li><a href="./category-dog.html">Friend · Tom · Pro Kennel Series</a></li>' +
              '<li><a href="./category-treats.html">Newell Pet Snack (10 Varieties)</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="spu-ftr-col">' +
            '<h4>' + tx("SISTAR Ecosystem &amp; B2B", "Ekosistem SISTAR &amp; B2B") + '</h4>' +
            '<ul class="spu-ftr-links">' +
              '<li><a href="../proposals.html" style="color:#FDE68A;font-weight:700;">🔥 ' + tx("SISTAR Fair &amp; B2B Proposals", "Proposal B2B &amp; SISTAR Fair") + '</a></li>' +
              '<li><a href="./b2b-partnership.html">' + tx("CA KOREA B2B Distribution", "Program Distribusi CA KOREA") + '</a></li>' +
              '<li><a href="./introduction.html">' + tx("About CA KOREA &amp; Mfg QC", "Tentang CA KOREA &amp; Pabrik") + '</a></li>' +
              '<li><a href="../index.html">' + tx("sisPet Main Corporate Hub ↗", "Portal Utama sisPet Inc. ↗") + '</a></li>' +
              '<li><a href="../brands.html">' + tx("SISTAR 9 Core Brands ↗", "9 Brand Utama SISTAR ↗") + '</a></li>' +
              '<li><a href="../dazzle/index.html" style="color:#86EFAC;font-weight:700;">🇰🇷 DAZZLE Super-Premium Portal ↗</a></li><li><a href="../scarlettthecat/index.html" style="color:#FCA5A5;font-weight:700;">🐾 Scarlett the Cat (6 SKUs &amp; ODM) ↗</a></li><li><a href="../foreveryoungdog/index.html" style="color:#A7F3D0;font-weight:700;">🐾 Forever-Young Dog (12 SKUs &amp; ODM) ↗</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="spu-ftr-col">' +
            '<h4>' + tx("Official B2B Contact", "Kontak Resmi B2B") + '</h4>' +
            '<p style="font-size:13.5px;color:#FFFFFF;margin:0 0 10px;"><strong><a href="../index.html" style="color:#FFFFFF;text-decoration:none;">sisPet Inc., *sc- sistar company</a></strong><br><a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener" class="pt-inline-link">PT. SISTAR Indonesia ↗</a></p>' +
            '<p style="font-size:13.5px;margin:0 0 6px;"><a href="' + waUrl(WA_MAIN.intl, "Hello sisPet Inc. (PT. SISTAR Indonesia), I would like to request the CA KOREA B2B Offer Sheet.") + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:800;">💬 WhatsApp (Main): ' + WA_MAIN.display + '</a></p>' +
            '<p style="font-size:13px;margin:0 0 8px;"><a href="' + waUrl(WA_SUB.intl, "Hello PT. SISTAR Indonesia, I am inquiring regarding CA KOREA Pet Food B2B supply.") + '" target="_blank" style="color:#BBF7D0;text-decoration:none;font-weight:700;">💬 WhatsApp (Line 2): ' + WA_SUB.display + '</a></p>' +
            '<p style="font-size:13.5px;margin:0 0 8px;"><a href="mailto:' + EMAIL + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + EMAIL + '</a></p>' +
            '<p style="font-size:12.5px;margin:0;"><a href="./contact-us.html" style="color:#93C5FD;text-decoration:none;font-weight:700;">' + tx("Open Smart SKU Inquiry Desk →", "Buka Formulir Permintaan SKU →") + '</a></p>' +
          '</div>' +
        '</div>' +
        '<div class="spu-ftr-bottom">' +
          '<span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span>' +
          '<span>CA KOREA® &amp; NEWELL® — Officially Imported &amp; Distributed by PT. SISTAR Indonesia.</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ftr);

    /* Floating Dual-WhatsApp Concierge Widget */
    var waWidget = document.createElement("div");
    waWidget.id = "ca-wa-widget";
    waWidget.innerHTML =
      '<div class="spu-wa-pop">' +
        '<div class="spu-wa-hdr">' +
          '<strong>CA KOREA × sisPet B2B Desk</strong>' +
          '<span>Main: ' + WA_MAIN.display + ' • Sub: ' + WA_SUB.display + '</span>' +
        '</div>' +
        '<div class="spu-wa-body">' +
          '<a class="spu-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + waUrl(WA_MAIN.intl, "Hello sisPet Inc. (PT. SISTAR Indonesia), I want to claim the SISTAR Fair 3-Card Deal & Offer Sheet for CA KOREA Pet Food.") + '" target="_blank">' +
            '<div>🔥 ' + tx("SISTAR Fair &amp; Volume Deal (Main)", "Promo SISTAR Fair &amp; Volume (Utama)") + '<small style="color:#C2410C;">WA Main: ' + WA_MAIN.display + ' • Up to 50%+ Value</small></div><span>→</span>' +
          '</a>' +
          '<a class="spu-wa-opt" href="' + waUrl(WA_MAIN.intl, "Hello sisPet Inc., please share the CA KOREA 28-SKU Wholesale Price List & Offer Sheet (Newell / New Blue Cat / Pro Bulk).") + '" target="_blank">' +
            '<div>' + tx("Request 28-SKU B2B Offer Sheet", "Minta Offer Sheet Grosir 28 SKU") + '<small>WA Main: ' + WA_MAIN.display + ' • Zero Public SRP</small></div><span>→</span>' +
          '</a>' +
          '<a class="spu-wa-opt" href="' + waUrl(WA_SUB.intl, "Hello PT. SISTAR Indonesia (sisPet), I would like to inquire about CA KOREA Pet Food partnership.") + '" target="_blank">' +
            '<div>' + tx("B2B Support Desk (Secondary WA)", "Layanan Mitra B2B (WA Kedua)") + '<small>WA Line 2: ' + WA_SUB.display + '</small></div><span>→</span>' +
          '</a>' +
          '<a class="spu-wa-opt" style="background:#EEF2F7;border-color:#CBD5E1;color:#0B1F3A;" href="./contact-us.html">' +
            '<div>' + tx("Configure SKU Inquiry Online", "Formulir Permintaan SKU Online") + '<small style="color:#145DA0;">' + EMAIL + '</small></div><span>→</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="spu-wa-fab" id="ca-wa-fab-btn">💬 ' + tx("WhatsApp Inquiry", "WhatsApp Kami") + '</button>';
    document.body.appendChild(waWidget);

    /* Event Bindings for Header & WA */
    hdr.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-set-lang");
        if (next === "en" || next === "id") {
          lang = next;
          try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
          renderUnifiedChrome();
          linkifyCaPtSistar();
          applyPageTranslation();
        }
      });
    });

    var mobBtn = document.getElementById("ca-mob-btn");
    if (mobBtn) {
      mobBtn.addEventListener("click", function () {
        var open = drw.classList.toggle("is-open");
        mobBtn.textContent = open ? "✕" : "☰";
      });
    }

    var fabBtn = document.getElementById("ca-wa-fab-btn");
    if (fabBtn) {
      fabBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        waWidget.classList.toggle("is-open");
      });
    }
    document.addEventListener("click", function (e) {
      if (!waWidget.contains(e.target)) waWidget.classList.remove("is-open");
    });
  }

  /* ------------------------------------------------------------------------
     2. REVERSIBLE DOM TRANSLATOR FOR ALL 37 PAGES (PRESERVES KOREAN HANGUL!)
     ------------------------------------------------------------------------ */
  var trackedNodes = [];
  var trackedAttrs = [];
  var snapshotDone = false;

  function buildDynamicLookup() {
    var dict = {};
    var I = window.CA_KOREA_I18N;
    if (!I) return dict;
    Object.keys(I.exactMap).forEach(function (k) {
      dict[k.trim()] = I.exactMap[k];
    });
    if (Array.isArray(window.CA_KOREA_PRODUCTS)) {
      window.CA_KOREA_PRODUCTS.forEach(function (p) {
        if (p.summary && I.skuSummariesId[p.slug]) {
          dict[p.summary.trim()] = I.skuSummariesId[p.slug];
        }
      });
    }
    return dict;
  }

  function translateSingleString(enStr, dict) {
    var I = window.CA_KOREA_I18N;
    if (!enStr || !I) return enStr;
    var trimmed = enStr.replace(/\s+/g, " ").trim();
    if (!trimmed) return enStr;

    /* Rule A: If string contains Korean Hangul (e.g. '뉴웰 그레인프리 독 올라이프 2kg · All Life Stages')
       STRICTLY PRESERVE the Korean Hangul portion untouched! */
    if (/[가-힣]/.test(trimmed)) {
      if (trimmed.indexOf("·") !== -1) {
        var parts = trimmed.split("·");
        var krPart = parts[0].trim();
        var restPart = parts.slice(1).join("·").trim();
        if (!/[가-힣]/.test(restPart)) {
          return krPart + " · " + translateSingleString(restPart, dict);
        }
      }
      return enStr;
    }

    /* Rule B: Exact dictionary match */
    if (dict[trimmed]) return dict[trimmed];

    /* Rule C: Phrase-level replacement rules */
    var out = enStr;
    I.phraseRules.forEach(function (rule) {
      out = out.replace(rule[0], rule[1]);
    });
    return out;
  }

  function snapshotMainDomOnce() {
    if (snapshotDone) return;
    snapshotDone = true;
    var main = document.getElementById("ca-main") || document.querySelector("main");
    if (!main) return;

    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      var tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") continue;
      if (parent.closest("[data-no-i18n-walk]")) continue;
      if ((node.nodeValue || "").trim().length > 1) {
        trackedNodes.push({ node: node, orig: node.nodeValue });
      }
    }

    main.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (el) {
      trackedAttrs.push({ el: el, attr: "placeholder", orig: el.getAttribute("placeholder") });
    });
  }

  function applyPageTranslation() {
    snapshotMainDomOnce();
    var dict = buildDynamicLookup();

    trackedNodes.forEach(function (item) {
      if (lang === "en") {
        item.node.nodeValue = item.orig;
      } else {
        item.node.nodeValue = translateSingleString(item.orig, dict);
      }
    });

    trackedAttrs.forEach(function (item) {
      if (lang === "en") {
        item.el.setAttribute(item.attr, item.orig);
      } else {
        item.el.setAttribute(item.attr, translateSingleString(item.orig, dict));
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. HERO SLIDER, CATALOG FILTER & DUAL-WHATSAPP B2B FORM HANDLERS
     ------------------------------------------------------------------------ */
  function bindPageWidgets() {
    /* Hero Slider */
    var slides = document.querySelectorAll("[data-ca-slide]");
    var dots = document.querySelectorAll("[data-ca-dot]");
    if (slides.length > 1) {
      var cur = 0;
      var showSlide = function (idx) {
        cur = (idx + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.classList.toggle("is-active", i === cur); });
        dots.forEach(function (d, i) { d.classList.toggle("is-active", i === cur); });
      };
      dots.forEach(function (d, i) {
        d.addEventListener("click", function () { showSlide(i); });
      });
      setInterval(function () { showSlide(cur + 1); }, 5500);
    }

    /* Interactive Product Filter & Search */
    var filterBtns = document.querySelectorAll("[data-ca-filter]");
    var searchInput = document.querySelector("[data-ca-search]");
    var cards = document.querySelectorAll("[data-ca-card]");
    var countEl = document.querySelector("[data-ca-count]");

    if (cards.length > 0 && (filterBtns.length > 0 || searchInput)) {
      var activeFilter = "all";
      var applyFilter = function () {
        var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
        var shown = 0;
        cards.forEach(function (card) {
          var cat = card.getAttribute("data-cat") || "";
          var tier = card.getAttribute("data-tier") || "";
          var hay = (card.textContent || "").toLowerCase();
          var matchTab = activeFilter === "all" || cat === activeFilter || tier === activeFilter;
          var matchSearch = !q || hay.indexOf(q) !== -1;
          var ok = matchTab && matchSearch;
          card.style.display = ok ? "flex" : "none";
          if (ok) shown++;
        });
        if (countEl) countEl.textContent = shown;
      };
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-ca-filter") || "all";
          filterBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          applyFilter();
        });
      });
      if (searchInput) searchInput.addEventListener("input", applyFilter);
    }

    /* Smart B2B Inquiry Form -> Routes to Main WA (081 394 411 002) + Adds Secondary WA & Email Buttons */
    var b2bForm = document.querySelector("[data-ca-b2b-form]");
    if (b2bForm) {
      var buildFormMsg = function () {
        var company = ((b2bForm.querySelector('[name="company"]') || {}).value || "").trim();
        var partnerType = ((b2bForm.querySelector('[name="partnerType"]') || {}).value || "-");
        var city = ((b2bForm.querySelector('[name="city"]') || {}).value || "").trim();
        var line = ((b2bForm.querySelector('[name="productLine"]') || {}).value || "-");
        var notes = ((b2bForm.querySelector('[name="notes"]') || {}).value || "").trim();
        return (
          "[sisPet Inc. | PT. SISTAR Indonesia — CA KOREA B2B Inquiry]\n" +
          "• Company / Store: " + (company || "N/A") + "\n" +
          "• Business Type: " + partnerType + "\n" +
          "• Region / City: " + (city || "Indonesia") + "\n" +
          "• Interested Lineup: " + line + "\n" +
          (notes ? "• Inquiry Details: " + notes : "")
        );
      };

      b2bForm.addEventListener("submit", function (e) {
        e.preventDefault();
        window.open(waUrl(WA_MAIN.intl, buildFormMsg()), "_blank");
      });

      if (!document.getElementById("ca-dual-wa-helper")) {
        var helper = document.createElement("div");
        helper.id = "ca-dual-wa-helper";
        helper.setAttribute("data-no-i18n-walk", "1");
        helper.style.cssText = "margin-top:12px;padding:12px 14px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:12.8px;color:#0F172A;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;";
        helper.innerHTML =
          '<span><strong>Main WA:</strong> ' + WA_MAIN.display + ' &nbsp;|&nbsp; <strong>Sub WA:</strong> ' + WA_SUB.display + '</span>' +
          '<span style="display:flex;gap:10px;">' +
            '<a href="#" id="ca-send-subwa" style="color:#15803D;font-weight:800;text-decoration:none;">💬 Send to Sub WA (' + WA_SUB.display + ')</a>' +
            '<a href="#" id="ca-send-email" style="color:#145DA0;font-weight:800;text-decoration:none;">✉ Email</a>' +
          '</span>';
        b2bForm.appendChild(helper);

        document.getElementById("ca-send-subwa").addEventListener("click", function (ev) {
          ev.preventDefault();
          window.open(waUrl(WA_SUB.intl, buildFormMsg()), "_blank");
        });
        document.getElementById("ca-send-email").addEventListener("click", function (ev) {
          ev.preventDefault();
          window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("[CA KOREA × sisPet B2B Inquiry]") + "&body=" + encodeURIComponent(buildFormMsg());
        });
      }
    }
  }

  function linkifyCaPtSistar() {
    var PT_URL = "https://sistarcompany.com/pt-sistar-indonesia/";
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p) continue;
      if (p.closest("a, button, option, select, textarea, pre, script, style, title")) continue;
      if (n.nodeValue && n.nodeValue.indexOf("PT. SISTAR Indonesia") !== -1) nodes.push(n);
    }
    nodes.forEach(function (tn) {
      var parts = tn.nodeValue.split("PT. SISTAR Indonesia");
      var frag = document.createDocumentFragment();
      parts.forEach(function (pt, idx) {
        if (pt) frag.appendChild(document.createTextNode(pt));
        if (idx < parts.length - 1) {
          var a = document.createElement("a");
          a.href = PT_URL;
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "pt-inline-link";
          a.setAttribute("data-no-i18n-walk", "1");
          a.textContent = "PT. SISTAR Indonesia";
          frag.appendChild(a);
        }
      });
      if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    linkifyCaPtSistar();
    renderUnifiedChrome();
    applyPageTranslation();
    bindPageWidgets();
  });
})();
;
/* === SC_PT_RUNTIME_LINK_START === */
(function() {
  var PT_URL = "https://sistarcompany.com/pt-sistar-indonesia/";
  var PT_RE = /\bPT\.?\s+(?:SISTAR|Sistar)\s+Indonesia\b/g;
  function linkifyPtNodes() {
    if (!document.body || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var list = [], n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || n.nodeValue.indexOf("Indonesia") === -1) continue;
      PT_RE.lastIndex = 0;
      if (!PT_RE.test(n.nodeValue)) continue;
      var p = n.parentElement;
      if (!p || p.closest("script, style, button, option, textarea, svg, title, .sc-pt-sublink")) continue;
      var anc = p.closest("a");
      if (anc && (anc.getAttribute("href") || "").indexOf("pt-sistar-indonesia") !== -1) continue;
      list.push({ node: n, inAnchor: !!anc });
    }
    list.forEach(function(item) {
      var tn = item.node, par = tn.parentElement;
      if (!par) return;
      var wrap = document.createElement("span");
      var safe = tn.nodeValue.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
      wrap.innerHTML = item.inAnchor
        ? safe.replace(PT_RE, '<span class="sc-pt-sublink notranslate" role="link" tabindex="0" style="cursor:pointer;text-decoration:underline;text-underline-offset:3px;" onclick="event.preventDefault();event.stopPropagation();window.open(\'' + PT_URL + '\',\'_blank\',\'noopener,noreferrer\');">$&</span>')
        : safe.replace(PT_RE, '<a href="' + PT_URL + '" target="_blank" rel="noopener noreferrer" class="sc-pt-link notranslate" style="color:inherit;text-decoration:underline;text-underline-offset:3px;">$&</a>');
      while (wrap.firstChild) par.insertBefore(wrap.firstChild, tn);
      par.removeChild(tn);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { setTimeout(linkifyPtNodes, 80); setTimeout(linkifyPtNodes, 400); });
  } else {
    setTimeout(linkifyPtNodes, 80);
  }
  document.addEventListener("click", function() { setTimeout(linkifyPtNodes, 100); });
})();
/* === SC_PT_RUNTIME_LINK_END === */

/* === SISPET PURE TYPO WORDMARK === */
(function () {
  function syncCaSispetMark() {
    var hdr = document.querySelector("header");
    if (!hdr || hdr.getAttribute("data-ca-wm") === "1") return;
    hdr.querySelectorAll("a, span, strong, div").forEach(function (el) {
      if (el.children.length === 0 && (el.textContent || "").trim() === "sisPet") {
        el.innerHTML = '<span style="color:#FF7A00;font-weight:800;">sis</span><span style="color:#0EA5E9;font-weight:800;">Pet</span>';
      }
    });
    hdr.setAttribute("data-ca-wm", "1");
  }
  window.addEventListener("DOMContentLoaded", syncCaSispetMark);
  setTimeout(syncCaSispetMark, 120);
})();
/* === END SISPET PURE TYPO WORDMARK === */
