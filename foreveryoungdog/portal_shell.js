/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — Dignified 4-Menu Unified Portal Shell
   - Zero 'S'/'F' initial boxes: Pure refined typographic wordmark
   - 4 High-Density Menus: Overview | Formulas (6/12) | Korean ODM & Facility | B2B & ODM Inquiry
   - Global Broken-Image Self-Healing Runtime Guard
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

  /* Global Image Error Fallback Guard — prevents broken image icons anywhere */
  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && !t.getAttribute("data-fallback-applied")) {
      t.setAttribute("data-fallback-applied", "1");
      var fallbackPkg = B.theme === "cat" ? "./storage/packages/stc-01.png" : "./storage/packages/fyd-06.png";
      t.src = fallbackPkg;
    }
  }, true);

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

  function resolveActiveTab() {
    var raw = document.body.getAttribute("data-ob-page") || "home";
    if (raw === "home") return "overview";
    if (raw === "shop" || raw === "story") return "formulas";
    if (raw === "facility" || raw === "odm") return "odm-facility";
    if (raw === "contact") return "inquiry";
    return "overview";
  }

  function renderChrome() {
    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("data-brand-theme", B.theme);
    var tab = resolveActiveTab();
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
          '<span class="ob-top-badge">' + tx("US-BENCHMARK • KOREAN HUMAN-GRADE ODM", "STANDAR AS • HUMAN-GRADE KOREA & ODM") + '</span>' +
          '<span><a class="ob-top-home" href="../index.html">sisPet Inc., *sc- sistar company</a> &nbsp;|&nbsp; <a class="ob-top-pt" href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a></span>' +
        '</div>' +
        '<div class="ob-top-right">' +
          '<a href="' + B.sisterHref + '" style="color:#FDE68A;font-weight:700;">' + B.sisterName + ' ↗</a>' +
          '<a href="../dazzle/index.html">DAZZLE ↗</a>' +
          '<a href="../ca-korea/index.html">CA KOREA ↗</a>' +
          '<a class="ob-odm-top-pill" href="./manufacturing-facility.html">🏭 ' + tx("Korean ODM by sisPet Inc. ↗", "Produksi ODM sisPet Inc. ↗") + '</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="ob-navbar">' +
        /* CLEAN DIGNIFIED WORDMARK — ZERO 'S' OR 'F' BOXES */
        '<div class="ob-logo-wrap">' +
          '<div class="ob-logo-txt">' +
            '<div class="ob-logo-row">' +
              '<a class="ob-wordmark-main" href="./index.html">' + B.brandName + '</a>' +
              '<a class="ob-sc-pill" href="../index.html">*sc- sistar company</a>' +
            '</div>' +
            '<div class="ob-logo-sub"><a href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia</a> • ' + tx("Preventative Nutrition (" + skuCount + " SKUs) &amp; Turnkey Korean ODM", "Nutrisi Preventif (" + skuCount + " SKU) &amp; Turnkey ODM Korea") + '</div>' +
          '</div>' +
        '</div>' +

        /* 4 HIGH-DENSITY CONSOLIDATED MENUS (Zero Duplication) */
        '<nav class="ob-nav" aria-label="Primary Navigation">' +
          '<a href="./index.html"' + (tab === "overview" ? ' class="is-active"' : '') + '>' + tx("Overview", "Ikhtisar") + '</a>' +
          '<a href="./shop.html"' + (tab === "formulas" ? ' class="is-active"' : '') + '>' + tx("Formulas (" + skuCount + ")", "Formula (" + skuCount + ")") + '</a>' +
          '<a href="./manufacturing-facility.html"' + (tab === "odm-facility" ? ' class="is-active"' : '') + '>' + tx("Korean ODM &amp; Facility", "Pabrik &amp; ODM Korea") + '</a>' +
          '<a href="./contact-us.html"' + (tab === "inquiry" ? ' class="is-active"' : '') + '>' + tx("B2B &amp; ODM Inquiry", "Konsultasi B2B &amp; ODM") + '</a>' +
        '</nav>' +

        '<div class="ob-hdr-actions">' +
          '<a class="ob-odm-hdr-badge" href="./manufacturing-facility.html#odm-turnkey" title="sisPet Inc. Turnkey Private-Label / ODM">' +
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
      '<nav class="ob-mob-nav">' +
        '<a href="./index.html"><span>' + tx("1. Overview &amp; Packaging Concepts", "1. Ikhtisar &amp; Konsep Kemasan") + '</span><span>→</span></a>' +
        '<a href="./shop.html"><span>' + tx("2. Formulas &amp; N.B.S. Science (" + skuCount + " SKUs)", "2. Katalog Formula &amp; Sains N.B.S. (" + skuCount + " SKU)") + '</span><span>→</span></a>' +
        '<a href="./manufacturing-facility.html"><span>' + tx("3. Korean ODM Engineering &amp; Facility QC", "3. Rekayasa ODM &amp; Pabrik Korea") + '</span><span>→</span></a>' +
        '<a href="./contact-us.html"><span>' + tx("4. B2B Offer Sheet &amp; ODM Inquiry Desk", "4. Meja Offer Sheet B2B &amp; ODM") + '</span><span>→</span></a>' +
        '<a href="' + B.sisterHref + '" style="color:var(--ob-brand);"><span>🐾 ' + tx("Sister Brand: ", "Brand Saudara: ") + B.sisterName + '</span><span>↗</span></a>' +
        '<a href="../proposals.html" style="color:var(--ob-orange-dark);"><span>🔥 ' + tx("B2B Proposals (SISTAR Fair)", "Proposal B2B (SISTAR Fair)") + '</span><span>↗</span></a>' +
        '<a href="../index.html"><span>← sisPet Main Corporate Hub</span><span>↗</span></a>' +
      '</nav>';
    hdr.insertAdjacentElement("afterend", drw);

    var ftr = document.createElement("footer");
    ftr.id = "ob-unified-footer";
    var topSkuLinks = B.skus.slice(0, 6).map(function (s) {
      return '<li><a href="./product__' + s.slug + '.html">' + s.code + ' — ' + tx(s.nameEn, s.nameId) + '</a></li>';
    }).join("");

    ftr.innerHTML =
      '<div class="ob-container"><div class="ob-ftr-grid">' +
        '<div class="ob-ftr-col">' +
          '<div class="ob-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
          '<div class="ob-ftr-sub">' + B.brandName + ' • PT. SISTAR Indonesia • Turnkey Korean ODM</div>' +
          '<p style="font-size:13.4px;color:#94A3B8;line-height:1.65;margin:0 0 10px;">' + tx(B.philosophyEn, B.philosophyId) + '</p>' +
          '<p style="font-size:12.5px;color:#FDE68A;font-weight:700;margin:0;">🏭 ' + tx("FMIS Fresh-Meat Extrusion • Vacuum Coating • HACCP &amp; ISO 9001", "Ekstrusi Daging Segar FMIS • Vacuum Coating • HACCP &amp; ISO 9001") + '</p>' +
        '</div>' +
        '<div class="ob-ftr-col"><h4>' + B.brandName + ' (' + skuCount + ')</h4><ul class="ob-ftr-links">' + topSkuLinks + '</ul></div>' +
        '<div class="ob-ftr-col"><h4>' + tx("Navigation &amp; Ecosystem", "Navigasi &amp; Ekosistem") + '</h4><ul class="ob-ftr-links">' +
          '<li><a href="./index.html">' + tx("Overview &amp; 4 US Package Archetypes", "Ikhtisar &amp; 4 Konsep Kemasan AS") + '</a></li>' +
          '<li><a href="./shop.html">' + tx("All " + skuCount + " Formulas &amp; N.B.S. Matrix", "Semua " + skuCount + " Formula &amp; Matriks N.B.S.") + '</a></li>' +
          '<li><a href="./manufacturing-facility.html">' + tx("Korean ODM Whitepaper &amp; Facility", "Panduan ODM &amp; Pabrik Korea") + '</a></li>' +
          '<li><a href="' + B.sisterHref + '" style="color:#FDE68A;font-weight:700;">🐾 ' + B.sisterName + ' Portal ↗</a></li>' +
          '<li><a href="../dazzle/index.html" style="color:#86EFAC;">🇰🇷 DAZZLE Super-Premium ↗</a></li>' +
          '<li><a href="../ca-korea/index.html" style="color:#7DD3FC;">🇰🇷 CA KOREA (28 SKUs) ↗</a></li>' +
        '</ul></div>' +
        '<div class="ob-ftr-col"><h4>' + tx("B2B &amp; ODM Desk", "Kontak B2B &amp; ODM") + '</h4>' +
          '<p style="font-size:13.5px;color:#FFF;margin:0 0 10px;"><strong><a href="../index.html" style="color:#FFF;text-decoration:none;">sisPet Inc., *sc- sistar company</a></strong><br><a href="' + PT_URL + '" target="_blank" style="color:#93C5FD;">PT. SISTAR Indonesia ↗</a></p>' +
          '<p style="font-size:13.5px;margin:0 0 6px;"><a href="' + wa(WA_MAIN.intl, odmWaMsg) + '" target="_blank" style="color:#86EFAC;text-decoration:none;font-weight:800;">💬 WhatsApp (Main): ' + WA_MAIN.display + '</a></p>' +
          '<p style="font-size:13px;margin:0 0 8px;"><a href="' + wa(WA_SUB.intl, odmWaMsg) + '" target="_blank" style="color:#BBF7D0;text-decoration:none;font-weight:700;">💬 WhatsApp (Line 2): ' + WA_SUB.display + '</a></p>' +
          '<p style="font-size:13.5px;margin:0;"><a href="mailto:' + EMAIL + '" style="color:#FDE68A;text-decoration:none;font-weight:700;">✉ ' + EMAIL + '</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="ob-ftr-bottom"><span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia. All Rights Reserved.</span><span>' + B.brandName + ' • US-Benchmark Dignified Packaging &amp; Korean Human-Grade ODM</span></div></div>';
    document.body.appendChild(ftr);

    var w = document.createElement("div");
    w.id = "ob-wa-widget";
    w.innerHTML =
      '<div class="ob-wa-pop"><div class="ob-wa-hdr"><strong>' + B.brandName + ' × sisPet ODM Desk</strong><span>Main: ' + WA_MAIN.display + ' • Sub: ' + WA_SUB.display + '</span></div>' +
      '<div class="ob-wa-body">' +
        '<a class="ob-wa-opt" style="background:#FFF7ED;border-color:#FDBA74;color:#9A3412;" href="' + wa(WA_MAIN.intl, odmWaMsg) + '" target="_blank"><div>🏭 ' + tx("Custom Korean ODM Inquiry", "Konsultasi Produksi ODM Korea") + '<small style="color:#C2410C;">FMIS Fresh Meat • Custom Pouch • Team RA</small></div><span>→</span></a>' +
        '<a class="ob-wa-opt" href="' + wa(WA_MAIN.intl, "Hello sisPet Inc., please share B2B Wholesale terms for " + B.brandName + " (" + skuCount + " SKUs).") + '" target="_blank"><div>' + tx("B2B Distribution Offer Sheet", "Offer Sheet Distribusi B2B") + '<small>WA Main: ' + WA_MAIN.display + ' • 50g to 8.5kg</small></div><span>→</span></a>' +
        '<a class="ob-wa-opt" href="' + wa(WA_SUB.intl, "Hello PT. SISTAR Indonesia, I would like to inquire about " + B.brandName + ".") + '" target="_blank"><div>' + tx("Secondary Support Line", "Layanan Mitra WA Kedua") + '<small>WA Line 2: ' + WA_SUB.display + '</small></div><span>→</span></a>' +
      '</div></div>' +
      '<button type="button" class="ob-wa-fab" id="ob-wa-btn">💬 ' + tx("B2B &amp; ODM WhatsApp", "WA B2B &amp; ODM") + '</button>';
    document.body.appendChild(w);

    hdr.querySelectorAll("[data-ob-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lang = btn.getAttribute("data-ob-lang");
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        renderChrome();
        listeners.forEach(function (fn) { fn(lang); });
      });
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

  document.addEventListener("DOMContentLoaded", renderChrome);
})();