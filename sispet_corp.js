/* ==========================================================================
   sisPet Inc., *sc- sistar company — Unified Corporate Shell & Bilingual Engine
   Renders Header, Mobile Drawer, Footer, WhatsApp B2B Desk & Instant EN/ID Sync
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SISPET_CORP_DATA;
  if (!DATA) return;

  var STORAGE_KEY = "sispet_corp_lang";
  var subscribers = [];

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var qLang = (params.get("lang") || "").toLowerCase();
    if (qLang === "id" || qLang === "en") {
      try { localStorage.setItem(STORAGE_KEY, qLang); } catch (e) {}
      return qLang;
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  var currentLang = detectInitialLang();

  function t(bilingualObj) {
    if (!bilingualObj) return "";
    if (typeof bilingualObj === "string") return bilingualObj;
    return bilingualObj[currentLang] || bilingualObj.en || "";
  }

  function waLink(message) {
    var base = "https://wa.me/" + DATA.meta.whatsappIntl;
    return message ? (base + "?text=" + encodeURIComponent(message)) : base;
  }

  function setLang(nextLang) {
    if (nextLang !== "en" && nextLang !== "id") return;
    currentLang = nextLang;
    try { localStorage.setItem(STORAGE_KEY, nextLang); } catch (e) {}
    document.documentElement.setAttribute("lang", nextLang);
    renderShell();
    applyDeclarativeI18n();
    subscribers.forEach(function (fn) {
      try { fn(currentLang); } catch (e) {}
    });
  }

  function onLangChange(fn) {
    if (typeof fn === "function") subscribers.push(fn);
  }

  // data-en / data-id 속성이 붙은 정적 HTML 요소도 자동 번역
  function applyDeclarativeI18n() {
    document.querySelectorAll("[data-i18n-en]").forEach(function (el) {
      var val = currentLang === "id"
        ? (el.getAttribute("data-i18n-id") || el.getAttribute("data-i18n-en"))
        : el.getAttribute("data-i18n-en");
      if (val !== null) el.innerHTML = val;
    });
    document.querySelectorAll("[data-ph-en]").forEach(function (el) {
      var ph = currentLang === "id"
        ? (el.getAttribute("data-ph-id") || el.getAttribute("data-ph-en"))
        : el.getAttribute("data-ph-en");
      if (ph !== null) el.setAttribute("placeholder", ph);
    });
  }

  function getActivePage() {
    var clean = (window.location.pathname || "").replace(/\/+$/, "");
    var file = clean.split("/").pop() || "index.html";
    if (file === "" || file.toLowerCase() === "sispet") return "index.html";
    if (file.indexOf(".") === -1) return file + ".html";
    return file;
  }

  function renderHeader() {
    var ui = DATA.ui[currentLang];
    var m = DATA.meta;
    var active = getActivePage();

    var navItems = [
      { file: "index.html",       label: ui.navHome },
      { file: "brands.html",      label: ui.navBrands },
      { file: "solutions.html",   label: ui.navSolutions },
      { file: "partnership.html", label: ui.navPartnership },
      { file: "about.html",       label: ui.navAbout },
      { file: "contact.html",     label: ui.navContact }
    ];

    var navHtml = navItems.map(function (item) {
      var cls = (active === item.file) ? ' class="is-active"' : '';
      return '<a href="./' + item.file + '"' + cls + '>' + item.label + '</a>';
    }).join("");

    var mobNavHtml = navItems.map(function (item) {
      return '<a href="./' + item.file + '"><span>' + item.label + '</span><span>→</span></a>';
    }).join("");

    var oldHdr = document.getElementById("corp-unified-header");
    if (oldHdr) oldHdr.remove();
    var oldDrawer = document.getElementById("corp-mobile-drawer");
    if (oldDrawer) oldDrawer.remove();

    var hdr = document.createElement("header");
    hdr.id = "corp-unified-header";
    hdr.innerHTML =
      '<div class="corp-topbar">' +
        '<div class="corp-topbar-inner">' +
          '<div class="corp-top-id">' +
            '<span class="corp-top-badge">' + ui.topBadge + '</span>' +
            '<span class="corp-top-entity">' + m.topIdentity + ' &nbsp;|&nbsp; <span>' + m.indonesiaEntity + '</span></span>' +
          '</div>' +
          '<div class="corp-top-links">' +
            '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a>' +
            '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix</a>' +
            '<a href="' + m.domains.dazzle + '">DAZZLE Portal ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="corp-navbar">' +
        '<a class="corp-logo-link" href="./index.html">' +
          '<span class="corp-logo-main">' +
            '<span><span class="c-sis">sis</span>Pet Inc.</span>' +
            '<span class="c-sc-pill">*sc- sistar company</span>' +
          '</span>' +
          '<span class="corp-logo-sub">' + m.indonesiaEntity + ' • Global Pet Healthcare &amp; AI Pet-Tech</span>' +
        '</a>' +
        '<nav class="corp-nav" aria-label="Corporate Navigation">' + navHtml + '</nav>' +
        '<div class="corp-hdr-actions">' +
          '<div class="corp-lang-toggle" role="group" aria-label="Language Switcher">' +
            '<button type="button" class="corp-lang-btn' + (currentLang === "en" ? " is-active" : "") + '" data-set-lang="en">EN</button>' +
            '<button type="button" class="corp-lang-btn' + (currentLang === "id" ? " is-active" : "") + '" data-set-lang="id">ID</button>' +
          '</div>' +
          '<a class="corp-hdr-cta" href="./contact.html">' + ui.hdrCta + ' →</a>' +
          '<button type="button" class="corp-mob-btn" id="corp-mob-toggle" aria-label="Open Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(hdr, document.body.firstChild);

    var drawer = document.createElement("div");
    drawer.id = "corp-mobile-drawer";
    drawer.innerHTML =
      '<nav class="corp-mob-nav">' + mobNavHtml + '</nav>' +
      '<div class="corp-mob-card">' +
        '<strong>' + m.topIdentity + '</strong><br>' +
        m.indonesiaEntity + '<br><br>' +
        'WhatsApp: <a href="' + waLink("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to discuss a B2B partnership.") + '" target="_blank" rel="noopener">' + m.whatsappDisplay + '</a><br>' +
        'Email: <a href="mailto:' + m.email + '">' + m.email + '</a><br><br>' +
        '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a> &nbsp;•&nbsp; ' +
        '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix</a> &nbsp;•&nbsp; ' +
        '<a href="' + m.domains.dazzle + '">DAZZLE</a>' +
      '</div>';

    hdr.insertAdjacentElement("afterend", drawer);

    hdr.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-set-lang"));
      });
    });

    var mobBtn = document.getElementById("corp-mob-toggle");
    if (mobBtn) {
      mobBtn.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        mobBtn.textContent = open ? "✕" : "☰";
      });
    }
  }

  function renderFooter() {
    var ui = DATA.ui[currentLang];
    var m = DATA.meta;

    var oldFtr = document.getElementById("corp-unified-footer");
    if (oldFtr) oldFtr.remove();

    var brandLinks = DATA.brands.map(function (b) {
      return '<li><a href="' + b.href + '">' + b.name + '</a></li>';
    }).join("");

    var ftr = document.createElement("footer");
    ftr.id = "corp-unified-footer";
    ftr.innerHTML =
      '<div class="corp-container">' +
        '<div class="corp-ftr-grid">' +
          '<div class="corp-ftr-col">' +
            '<div class="corp-ftr-title"><span>sis</span>Pet Inc., *sc- sistar company</div>' +
            '<div class="corp-ftr-sub">' + m.indonesiaEntity + ' • 20+ Years Pet Healthcare</div>' +
            '<p class="corp-ftr-desc">' + ui.ftrAbout + '</p>' +
            '<div class="corp-ftr-meta">' +
              '<small>Corporate Family Ecosystem</small>' +
              '<a href="' + m.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a> &nbsp;•&nbsp; ' +
              '<a href="' + m.domains.medix + '" target="_blank" rel="noopener">sistar-medix.sistarcompany.com</a>' +
            '</div>' +
          '</div>' +

          '<div class="corp-ftr-col">' +
            '<h4>' + ui.ftrColBrands + '</h4>' +
            '<ul class="corp-ftr-links">' + brandLinks + '</ul>' +
          '</div>' +

          '<div class="corp-ftr-col">' +
            '<h4>' + ui.ftrColSolutions + '</h4>' +
            '<ul class="corp-ftr-links">' +
              '<li><a href="./solutions.html#medical">Vaccines &amp; Diagnostics</a></li>' +
              '<li><a href="./solutions.html#nutrition">Petfood &amp; Nutrients</a></li>' +
              '<li><a href="./solutions.html#care">Hygienic Items &amp; Litters</a></li>' +
              '<li><a href="./solutions.html#general">Grooming &amp; Pet Living</a></li>' +
              '<li><a href="./solutions.html#tech">Pet-Tech &amp; AI Volume Trading</a></li>' +
              '<li><a href="./partnership.html">ODM Manufacturing &amp; R&amp;D</a></li>' +
              '<li><a href="./about.html">20-Year Milestone</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="corp-ftr-col">' +
            '<h4>' + ui.ftrColContact + '</h4>' +
            '<div class="corp-ftr-meta">' +
              '<small>Primary Corporate Host</small>' +
              '<strong style="color:#FFFFFF;">' + m.topIdentity + '</strong><br>' + m.indonesiaEntity +
            '</div>' +
            '<div class="corp-ftr-meta">' +
              '<small>WhatsApp B2B &amp; Development</small>' +
              '<a href="' + waLink("Hello sisPet Inc. (" + m.indonesiaEntity + "), I would like to inquire about a B2B / Development partnership.") + '" target="_blank" rel="noopener">💬 ' + m.whatsappDisplay + '</a>' +
            '</div>' +
            '<div class="corp-ftr-meta">' +
              '<small>Official Email</small>' +
              '<a href="mailto:' + m.email + '">✉ ' + m.email + '</a>' +
            '</div>' +
            '<div class="corp-ftr-meta">' +
              '<small>Portal Domains</small>' +
              '<a href="' + m.domains.sispet + '">sispet.sistarcompany.com</a><br>' +
              '<a href="' + m.domains.ptSistar + '" target="_blank" rel="noopener">PT. SISTAR Indonesia Profile ↗</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="corp-ftr-bottom">' +
          '<span>' + ui.ftrCopyright + '</span>' +
          '<span>AI • Pet Tech • Volume-Wise AI Trading • ODM Manufacturing • Pet Shop / Clinic / Salon</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ftr);
  }

  function renderWhatsAppWidget() {
    var ui = DATA.ui[currentLang];
    var m = DATA.meta;

    var oldWa = document.getElementById("corp-wa-widget");
    if (oldWa) oldWa.remove();

    var msg1 = currentLang === "id"
      ? "Halo sisPet Inc. / PT. SISTAR Indonesia, saya ingin mendiskusikan Distribusi B2B / Pengadaan Volume Deal."
      : "Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to discuss B2B Distribution, Procurement, or Volume-Wise Deals.";
    var msg2 = currentLang === "id"
      ? "Halo sisPet Inc. / PT. SISTAR Indonesia, saya tertarik dengan kerja sama Manufaktur ODM / Pengembangan Brand."
      : "Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to inquire about ODM Manufacturing & Co-Brand Product Development.";
    var msg3 = currentLang === "id"
      ? "Halo sisPet Inc. / PT. SISTAR Indonesia, saya tertarik mendiskusikan kemitraan pengembangan AI / Pet-Tech & Platform."
      : "Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to explore an AI, Pet-Tech, or Platform Development Partnership.";

    var wa = document.createElement("div");
    wa.id = "corp-wa-widget";
    wa.innerHTML =
      '<div class="corp-wa-pop">' +
        '<div class="corp-wa-hdr">' +
          '<strong>' + ui.waHdrTitle + '</strong>' +
          '<span>' + ui.waHdrSub + ' • ' + m.whatsappDisplay + '</span>' +
        '</div>' +
        '<div class="corp-wa-body">' +
          '<a class="corp-wa-opt" href="' + waLink(msg1) + '" target="_blank" rel="noopener">' +
            '<div>' + ui.waOpt1Title + '<small>' + ui.waOpt1Sub + '</small></div><span>→</span>' +
          '</a>' +
          '<a class="corp-wa-opt" href="' + waLink(msg2) + '" target="_blank" rel="noopener">' +
            '<div>' + ui.waOpt2Title + '<small>' + ui.waOpt2Sub + '</small></div><span>→</span>' +
          '</a>' +
          '<a class="corp-wa-opt" href="' + waLink(msg3) + '" target="_blank" rel="noopener">' +
            '<div>' + ui.waOpt3Title + '<small>' + ui.waOpt3Sub + '</small></div><span>→</span>' +
          '</a>' +
          '<a class="corp-wa-opt" href="./contact.html" style="background:#EEF2F7;border-color:#CBD5E1;color:#0B1F3A;">' +
            '<div>' + (currentLang === "id" ? "Buka Formulir B2B & ODM Lengkap" : "Open Full B2B & ODM Inquiry Form") + '<small>' + m.email + '</small></div><span>→</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="corp-wa-fab" id="corp-wa-btn" aria-label="WhatsApp B2B Desk">' +
        '<span>💬</span><span class="c-wa-lbl">' + ui.waBtnLabel + '</span>' +
      '</button>';

    document.body.appendChild(wa);

    var btn = document.getElementById("corp-wa-btn");
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        wa.classList.toggle("is-open");
      });
    }
    document.addEventListener("click", function (e) {
      if (!wa.contains(e.target)) wa.classList.remove("is-open");
    });
  }

  function renderShell() {
    document.body.classList.add("sispet-corp-body");
    document.documentElement.setAttribute("lang", currentLang);
    renderHeader();
    renderFooter();
    renderWhatsAppWidget();
  }

  window.SISPET_CORP = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    t: t,
    waLink: waLink,
    onLangChange: onLangChange,
    applyDeclarativeI18n: applyDeclarativeI18n
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderShell();
      applyDeclarativeI18n();
    });
  } else {
    renderShell();
    applyDeclarativeI18n();
  }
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
