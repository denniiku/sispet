/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — ODM Brand Sub-Portal Unified Shell
   - Powers both /scarletthecat/ (6 SKUs) and /foreveryoungdog/ (12 SKUs)
   - Top-Right ODM Production Callout by sisPet Inc.
   - Unified 2-Tier Header, 4-Col Footer, Dual WhatsApp & Instant EN/ID Toggle
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  if (!B) return;

  var LANG_KEY = "sispet_corp_lang";
  var WA_MAIN  = { display: "081 394 411 002", intl: "6281394411002" };
  var WA_SUB   = { display: "0857-2218-1825",  intl: "6285722181825" };
  var EMAIL    = "sispet@sistarcompany.com";
  var PT_URL   = "https://sistarcompany.com/pt-sistar-indonesia/";
  var FAIR_URL = "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card";

  var lang = "en";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "id" || q === "en") { lang = q; localStorage.setItem(LANG_KEY, q); }
    else if (localStorage.getItem(LANG_KEY) === "id") { lang = "id"; }
  } catch (e) {}

  var listeners = [];
  function tx(en, id) { return lang === "id" ? (id || en) : en; }
  function wa(intl, msg) { return "https://wa.me/" + intl + (msg ? "?text=" + encodeURIComponent(msg) : ""); }

  window.ODM_PORTAL = {
    getLang: function () { return lang; },
    tx: tx,
    waMain: function (m) { return wa(WA_MAIN.intl, m); },
    waSub: function (m) { return wa(WA_SUB.intl, m); },
    email: EMAIL,
    ptUrl: PT_URL,
    fairUrl: FAIR_URL,
    onLangChange: function (fn) { listeners.push(fn); }
  };

  function renderChrome() {
    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("data-brand-theme", B.theme);
    var page = document.body.getAttribute("data-ob-page") || "home";
    var skuCount = B.skus.length;

    ["ob-unified-header", "ob-mobile-drawer", "ob-unified-footer", "ob-wa-widget"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.remove();
    });

    var odmWaMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we are interested in Custom ODM / Private-Label production using the " + B.brandName + " Korean human-grade formula line.";

    var hdr = document.createElement("header");
    hdr.id = "ob-unified-header";
    hdr.innerHTML =
      '<div class="ob-topbar"><div class="ob-topbar-inner">' +
        '<div class="ob-top-left">' +
          '<span class="ob-top-badge">' + tx("KOREAN HUMAN-GRADE & ODM", "HUMAN-GRADE KOREA & ODM") + '</span>' +
          '<span><a class="ob-top-home" href="../index.html">sisPet Inc., *sc- sistar company</a> &nbsp;|&nbsp; <a class="ob-top-pt" href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a></span>' +
        '</div>' +
        '<div class="ob-top-right">' +
          '<a href="' + B.sisterHref + '" style="color:#FDE68A;font-weight:700;">' + B.sisterName + ' ↗</a>' +
          '<a href="../dazzle/index.html">DAZZLE ↗</a>' +
          '<a href="../ca-korea/index.html">CA KOREA ↗</a>' +
          '<a class="ob-odm-top-pill" href="./b2b-odm.html" onclick="if(!window.__hasOdmPage){event.preventDefault();window.open(\'' + wa(WA_MAIN.intl, odmWaMsg) + '\',\'_blank\');}">🏭 ' + tx("Custom ODM by sisPet Inc. ↗", "Produksi ODM oleh sisPet Inc. ↗") + '</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="ob-navbar">' +
        '<div class="ob-logo-wrap">' +
          '<a href="./index.html" style="text-decoration:none;"><div class="ob-logo-emblem">' + B.emblemLetter + '</div></a>' +
          '<div class="ob-logo-txt">' +
            '<div class="ob-logo-row"><a class="b-title" href="./index.html">' + B.brandName + '</a><a class="ob-sc-pill" href="../index.html">*sc- sistar company</a></div>' +
            '<div class="ob-logo-sub"><a href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia</a> • ' + tx("Korean Human-Grade Line (" + skuCount + " SKUs) & ODM", "Lini Human-Grade Korea (" + skuCount + " SKU) & ODM") + '</div>' +
          '</div>' +
        '</div>' +

        '<nav class="ob-nav">' +
          '<a href="./index.html"' + (page === "home" ? ' class="is-active"' : '') + '>' + tx("Home", "Beranda") + '</a>' +
          '<a href="./brand-story.html"' + (page === "story" ? ' class="is-active"' : '') + '>' + tx("Concept & N.B.S.", "Konsep & N.B.S.") + '</a>' +
          '<a href="./shop.html"' + (page === "shop" ? ' class="is-active"' : '') + '>' + tx("Products (" + skuCount + ")", "Produk (" + skuCount + ")") + '</a>' +
          '<a href="./manufacturing-facility.html"' + (page === "facility" ? ' class="is-active"' : '') + '>' + tx("Korean Facility & QC", "Pabrik & QC Korea") + '</a>' +
          '<a href="./b2b-odm.html"' + (page === "odm" ? ' class="is-active"' : '') + '>' + tx("B2B & ODM", "B2B & ODM") + '</a>' +
          '<a href="./contact-us.html"' + (page === "contact" ? ' class="is-active"' : '') + '>' + tx("Contact", "Kontak") + '</a>' +
        '</nav>' +

        '<div class="ob-hdr-actions">' +
          '<a class="ob-odm-hdr-badge" href="' + wa(WA_MAIN.intl, odmWaMsg) + '" target="_blank" rel="noopener" title="sisPet Inc. Turnkey Private-Label / ODM">' +
            '<strong>🏭 ' + tx("ODM Production Available", "Produksi ODM Tersedia") + '</strong>' +
            '<span>' + tx("Your Brand by sisPet Inc. →", "Merek Anda via sisPet Inc. →") + '</span>' +
          '</a>' +
          '<div class="ob-lang-toggle">' +
            '<button type="button" class="ob-lang-btn' + (lang === "en" ? " is-active" : "") + '" data-ob-lang="en">EN</button>' +
            '<button type="button" class="ob-lang-btn' + (lang === "id" ? " is-active" : "") + '" data-ob-lang="id">ID</button>' +
          '</div>' +
          '<a class="ob-hdr-cta" href="../proposals.html">' + tx("B2B Proposals →", "Proposal B2B →") + '</a>' +
          '<button type="button" class="ob-mob-btn" id="ob-mob-btn">☰</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("div");
    drw.id = "ob-mobile-drawer";
    drw.innerHTML =
      '<div style="padding:12px 14px;border-radius:12px;background:var(--ob-brand-soft);border:1.5px solid var(--ob-brand);margin-bottom:14px;">' +
        '<strong style="color:var(--ob-brand);display:block;font-size:13px;">🏭 ' + tx("ODM Production Available by sisPet Inc.", "Produksi ODM Tersedia oleh sisPet Inc.") + '</strong>' +
        '<span style="font-size:12px;color:var(--ob-ink);">' + tx(B.odmNoticeEn, B.odmNoticeId) + '</span>' +
      '</div>' +
      '<nav class="ob-mob-nav">' +
        '<a href="./index.html"><span>' + tx("Home", "Beranda") + '</span><span>→</span></a>' +
        '<a href="./brand-story.html"><span>' + tx("Concept Design & N.B.S. Story", "Desain Konsep & Kisah N.B.S.") + '</span><span>→</span></a>' +
        '<a href="./shop.html"><span>' + tx("All " + skuCount + " Functional SKUs", "Semua " + skuCount + " SKU Fungsional") + '</span><span>→</span></a>' +
        '<a href="./manufacturing-facility.html"><span>' + tx("Korean Facility & 6-Step QC", "Fasilitas Pabrik & QC Korea") + '</span><span>→</span></a>' +
        '<a href="./b2b-odm.html"><span>' + tx("B2B Supply & Custom ODM", "Suplai B2B & Produksi ODM") + '</span><span>→</span></a>' +
        '<a href="./contact-us.html"><span>' + tx("Contact & Offer Desk", "Kontak & Offer Sheet") + '</span><span>→</span></a>' +
        '<a href="' + B.sisterHref + '" style="color:var(--ob-brand);"><span>🐾 ' + tx("Sister Brand: ", "Brand Saudara: ") + B.sisterName + '</span><span>↗</span></a>' +
        '<a href="../proposals.html" style="color:var(--ob-orange-dark);"><span>🔥 ' + tx("B2B Proposals (SISTAR Fair)", "Proposal B2B (SISTAR Fair)") + '</span><span>↗</span></a>' +
        '<a href="../index.html"><span>← sisPet Main Corporate Hub</span><span>↗</span></a>' +
      '</nav>';
    hdr.insertAdjacentElement("afterend", drw);

    var ftr = document.createElement("footer");
    ftr.id = "ob-unified-footer";
    var topSkuLinks = B.skus.slice(0, 6).map(function (s) {
      return '<li><a href="./product__' + s.slug + '.html">' + tx(s.nameEn, s.nameId) + '</a></li>';
    }).join("");

    ftr.innerHTML =
      '<div class="ob-container"><div class="ob-ftr-grid">' +
        '<div class="ob-ftr-col">' +
          '<div class="ob-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
          '<div class="ob-ftr-sub">' + B.brandName + ' • PT. SISTAR Indonesia • Turnkey Korean ODM</div>' +
          '<p style="font-size:13.4px;color:#94A3B8;line-height:1.65;margin:0 0 10px;">' + tx(B.philosophyEn, B.philosophyId) + '</p>' +
          '<p style="font-size:12.5px;color:#FDE68A;font-weight:700;margin:0 0 10px;">🏭 ' + tx("Custom Private-Label / ODM Production Available via sisPet Inc.", "Produksi Private-Label / ODM Tersedia melalui sisPet Inc.") + '</p>' +
          '<div style="font-size:12.5px;"><a href="' + FAIR_URL + '" target="_blank" style="color:#FDBA74;text-decoration:none;font-weight:800;">★ proposal.sistarcompany.com/sistar-fair ↗</a><br><a href="https://sistarcompany.com" target="_blank" style="color:#FDE68A;text-decoration:none;font-weight:700;">sistarcompany.com ↗</a> &nbsp;•&nbsp; <a href="https://sistar-medix.sistarcompany.com" target="_blank" style="color:#7DD3FC;text-decoration:none;font-weight:700;">sistar-medix ↗</a></div>' +
        '</div>' +
        '<div class="ob-ftr-col"><h4>' + B.brandName + ' (' + skuCount + ')</h4><ul class="ob-ftr-links">' + topSkuLinks + '</ul></div>' +
        '<div class="ob-ftr-col"><h4>' + tx("SISTAR Live Portals", "Portal Aktif SISTAR") + '</h4><ul class="ob-ftr-links">' +
          '<li><a href="' + B.sisterHref + '" style="color:#FDE68A;font-weight:700;">🐾 ' + B.sisterName + ' Portal ↗</a></li>' +
          '<li><a href="../dazzle/index.html" style="color:#86EFAC;font-weight:700;">🇰🇷 DAZZLE Super-Premium ↗</a></li>' +
          '<li><a href="../ca-korea/index.html" style="color:#7DD3FC;font-weight:700;">🇰🇷 CA KOREA (28 SKUs) ↗</a></li>' +
          '<li><a href="./manufacturing-facility.html">' + tx("Korean HACCP & ISO 9001 Facility", "Fasilitas Pabrik HACCP & ISO 9001") + '</a></li>' +
          '<li><a href="../proposals.html">' + tx("SISTAR Fair B2B Proposals ↗", "Proposal B2B SISTAR Fair ↗") + '</a></li>' +
          '<li><a href="../index.html">' + tx("sisPet Main Corporate Hub ↗", "Portal Utama sisPet Inc. ↗") + '</a></li>' +
        '</ul></div>' +
        '<div class="ob-ftr-col"><h4>' + tx("B2B & ODM Desk", "Kontak B2B & ODM") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong><a href="../index.html" style="color:#FFF;text-decoration:none;">sisPet Inc., *sc- sistar company</a></strong><br><a href="' + PT_URL + '" target="_blank" style="color:#93C5FD;">PT. SISTAR Indonesia ↗</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 6px;"><a href="' + wa(WA_MAIN.intl, odmWaMsg) + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:800;">💬 WhatsApp (Main): ' + WA_MAIN.display + '</a></p>' +
          '<p style="font-size:13px;margin:0 0 8px;"><a href="' + wa(WA_SUB.intl, odmWaMsg) + '" target="_blank" style="color:#BBF7D0;text-decoration:none;font-weight:700;">💬 WhatsApp (Line 2): ' + WA_SUB.display + '</a></p>' +
          '<p style="font-size:13.5px;margin:0;"><a href="mailto:' + EMAIL + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + EMAIL + '</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="ob-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>' + B.brandName + ' (Concept Design Preview) • Korean Human-Grade B2B &amp; Custom ODM</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "ob-wa-widget";
    w.innerHTML =
      '<div class="ob-wa-pop"><div class="ob-wa-hdr"><strong>' + B.brandName + ' × sisPet ODM Desk</strong><span>Main: ' + WA_MAIN.display + ' • Sub: ' + WA_SUB.display + '</span></div>' +
      '<div class="ob-wa-body">' +
        '<a class="ob-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa(WA_MAIN.intl, odmWaMsg) + '" target="_blank"><div>🏭 ' + tx("Custom ODM / Private-Label Inquiry", "Konsultasi Produksi Merek Sendiri (ODM)") + '<small style="color:#C2410C;">Same Formula Line • Turnkey by sisPet Inc.</small></div><span>→</span></a>' +
        '<a class="ob-wa-opt" href="' + wa(WA_MAIN.intl, "Hello sisPet Inc., please share B2B Wholesale & Pre-Order terms for " + B.brandName + " (" + skuCount + " SKUs).") + '" target="_blank"><div>' + tx("B2B Distribution & Offer Sheet", "Distribusi B2B & Offer Sheet") + '<small>WA Main: ' + WA_MAIN.display + ' • 1kg to 8.5kg</small></div><span>→</span></a>' +
        '<a class="ob-wa-opt" href="' + wa(WA_SUB.intl, "Hello PT. SISTAR Indonesia, I would like to inquire about " + B.brandName + ".") + '" target="_blank"><div>' + tx("Secondary Support Line", "Layanan Mitra WA Kedua") + '<small>WA Line 2: ' + WA_SUB.display + '</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="ob-wa-fab" id="ob-wa-btn">💬 ' + tx("B2B & ODM WhatsApp", "WA B2B & ODM") + '</button>';
    document.body.appendChild(w);

    hdr.querySelectorAll("[data-ob-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lang = btn.getAttribute("data-ob-lang");
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        renderChrome();
        listeners.forEach(function (fn) { fn(lang); });
      });
    });
        hdr.querySelectorAll(".ob-nav a, .ob-mob-nav a").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (window.__FY_BUILT_FILES && h.indexOf("./") === 0) {
        var targetF = h.replace("./", "").split("#")[0];
        if (targetF && window.__FY_BUILT_FILES.indexOf(targetF) === -1) {
          var fallbackHash = "#lineup-showcase";
          if (targetF.indexOf("facility") !== -1) fallbackHash = "#facility-snapshot";
          if (targetF.indexOf("odm") !== -1 || targetF.indexOf("contact") !== -1) fallbackHash = "#odm-customizer";
          a.setAttribute("href", "./index.html" + fallbackHash);
        }
      }
    });
    document.getElementById("ob-mob-btn").addEventListener("click", function () {
      var open = drw.classList.toggle("is-open");
      this.textContent = open ? "✕" : "☰";
    });
    document.getElementById("ob-wa-btn").addEventListener("click", function (e) {
      e.stopPropagation(); w.classList.toggle("is-open");
    });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) w.classList.remove("is-open"); });
  }

  /* Stage-1 Foundation Preview Renderer (Automatically upgraded in Stages 2 & 4) */
  function renderStage1Foundation() {
    var app = document.getElementById("ob-stage1-app");
    if (!app) return;
    var odmMsg = "Hello sisPet Inc., I would like to inquire about Custom ODM production on the " + B.brandName + " Korean human-grade line.";

    var skuCards = B.skus.map(function (s) {
      return (
        '<article class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + s.photo + '" alt="' + s.nameEn + '" loading="lazy"><span class="ob-card-pill">' + s.code + ' • ' + tx(s.badgeEn, s.badgeId) + '</span></div>' +
          '<h3 style="margin:0 0 6px;font-size:17.5px;color:var(--ob-navy);">' + tx(s.nameEn, s.nameId) + '</h3>' +
          '<div style="font-family:var(--ob-font-mono);font-size:11px;color:var(--ob-brand);font-weight:700;margin-bottom:8px;">CP ' + s.protein + ' • Fat ' + s.fat + ' • Ca:P ' + s.caP + '</div>' +
          '<p style="font-size:13.2px;color:var(--ob-muted);margin:0 0 10px;">' + tx(s.descEn, s.descId) + '</p>' +
        '</div>' +
        '<div style="padding-top:10px;border-top:1px dashed var(--ob-border);font-size:11.5px;font-family:var(--ob-font-mono);color:var(--ob-navy);font-weight:700;">50g • 1kg (Concept) • 2kg • 3.4kg • 8.5kg</div></article>'
      );
    }).join("");

    var facCards = B.facilityPillars.map(function (f) {
      return (
        '<div class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + f.photo + '" alt="' + f.en + '" loading="lazy"><span class="ob-card-pill">' + f.code + '</span></div>' +
          '<h3 style="margin:0 0 6px;font-size:17px;color:var(--ob-navy);">' + tx(f.en, f.id) + '</h3>' +
          '<p style="font-size:13.2px;color:var(--ob-muted);margin:0;">' + tx(f.descEn, f.descId) + '</p>' +
        '</div></div>'
      );
    }).join("");

    app.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        /* TOP-RIGHT ODM PRODUCTION CALLOUT ROW */
        '<div class="ob-hero-top-row">' +
          '<span class="ob-kicker">✦ ' + B.brandName.toUpperCase() + ' • KOREAN HUMAN-GRADE FUNCTIONAL NUTRITION</span>' +
          '<div class="ob-odm-spotlight-banner">' +
            '<span class="odm-tag">🏭 ODM READY</span>' +
            '<div class="odm-copy"><strong>' + tx("Custom ODM Production Available by sisPet Inc.", "Produksi ODM Tersedia oleh sisPet Inc.") + '</strong><br>' +
              tx("Want your own brand on this exact formula line? sisPet Inc. develops &amp; manufactures it turnkey.", "Ingin merek sendiri dengan lini formula ini? sisPet Inc. memproduksinya secara turnkey.") +
            '</div>' +
            '<a class="odm-btn" href="' + wa(WA_MAIN.intl, odmMsg) + '" target="_blank" rel="noopener">' + tx("Inquire ODM →", "Konsultasi ODM →") + '</a>' +
          '</div>' +
        '</div>' +

        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + B.brandName + ' — <em>' + tx(B.taglineEn, B.taglineId) + '</em></h1>' +
            '<p>' + tx(B.philosophyEn, B.philosophyId) + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#lineup-preview">' + tx("Explore All " + B.skus.length + " Functional SKUs ↓", "Lihat Semua " + B.skus.length + " SKU Fungsional ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="' + wa(WA_MAIN.intl, odmMsg) + '" target="_blank">🏭 ' + tx("Request Custom ODM by sisPet Inc.", "Pesan Produksi ODM sisPet Inc.") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#facility-preview">' + tx("Korean HACCP &amp; Chain-Vey Facility", "Fasilitas Pabrik HACCP Korea") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="ob-concept-stage">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
              '<span style="font-family:var(--ob-font-mono);font-size:11px;font-weight:700;color:var(--ob-gold);">✦ PACKAGE LINEUP PREVIEW (CONCEPT DESIGN)</span>' +
              '<span style="font-size:11px;color:#CBD5E1;">1kg • 2kg • 3.4kg • 8.5kg</span>' +
            '</div>' +
            '<div class="ob-concept-pair">' +
              '<div class="ob-concept-card"><img src="' + B.conceptA + '" alt="Concept Design A"><small>CONCEPT DESIGN A</small><span>' + tx("Signature Gourmet Pouch", "Desain Konsep Gourmet A") + '</span></div>' +
              '<div class="ob-concept-card"><img src="' + B.conceptB + '" alt="Concept Design B"><small>CONCEPT DESIGN B</small><span>' + tx("N.B.S. Heritage Edition", "Desain Konsep N.B.S. B") + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section id="lineup-preview" class="ob-section"><div class="ob-container">' +
        '<h2 style="font-size:28px;font-weight:800;color:var(--ob-navy);margin:0 0 8px;">' + B.brandName + ' — ' + tx(B.skus.length + " Functional Dry Formulas (B2B &amp; ODM Ready)", B.skus.length + " Formula Kering Fungsional (Siap B2B &amp; ODM)") + '</h2>' +
        '<p style="color:var(--ob-muted);margin:0 0 26px;">' + tx("Available for B2B distribution and custom sisPet Inc. ODM private-label production in 50g trial sachets, 1.0kg concept packs, 2.0kg, 3.4kg, and 8.5kg bulk formats.", "Tersedia untuk distribusi B2B maupun produksi merek sendiri (ODM) oleh sisPet Inc. dalam ukuran 50g sampel, 1.0kg konsep, 2.0kg, 3.4kg, hingga 8.5kg bulk.") + '</p>' +
        '<div class="ob-grid-3">' + skuCards + '</div>' +
      '</div></section>' +

      '<section id="facility-preview" class="ob-section is-white"><div class="ob-container">' +
        '<h2 style="font-size:28px;font-weight:800;color:var(--ob-navy);margin:0 0 8px;">' + tx("Partnered Korean Manufacturing Facility &amp; 6-Pillar QC System", "Fasilitas Manufaktur Korea &amp; 6 Pilar Kontrol Kualitas") + '</h2>' +
        '<p style="color:var(--ob-muted);margin:0 0 26px;">' + tx("For the healthy lives of companion animals, sisPet Inc. conducts strict quality control and transparent nutrient analysis grounded in scientific nutritional design.", "Demi kehidupan hewan kesayangan yang sehat, sisPet Inc. menjalankan kontrol kualitas ketat dan analisis nutrisi transparan berbasis sains nutrisi.") + '</p>' +
        '<div class="ob-grid-3">' + facCards + '</div>' +
      '</div></section>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    renderStage1Foundation();
    listeners.push(function () { renderStage1Foundation(); });
  });
})();