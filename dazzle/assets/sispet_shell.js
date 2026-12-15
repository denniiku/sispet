(function() {
  var UI_TEXT = {
    en: {
      sub: ": petfood & general care",
      brochure: "Brochures : Dazzle",
      ftDesc: "Companion animal nutrition & general pet care imported and supplied across Indonesia under PT. SISTAR Indonesia.",
      ftHubTitle: "Indonesian Operating Hub",
      ftContactTitle: "Partner & Distribution Inquiry",
      waChat: "Chat on WhatsApp \u2197",
      chBadge: "OFFICIAL SISPET & DAZZLE PETFOOD DISTRIBUTION DESK",
      chTitle: "SISPet \u2014 PT. SISTAR Indonesia (Bandung, Indonesia)",
      chDesc: "For Dazzle Petfood distribution, retail/partner inquiries, and regional supply across Indonesia."
    },
    id: {
      sub: ": nutrisi & perawatan umum hewan peliharaan",
      brochure: "Brochures : Dazzle",
      ftDesc: "Nutrisi & perawatan umum hewan kesayangan yang diimpor dan didistribusikan di Indonesia oleh PT. SISTAR Indonesia.",
      ftHubTitle: "Pusat Operasional Indonesia",
      ftContactTitle: "Kontak Kemitraan & Distribusi",
      waChat: "Hubungi via WhatsApp \u2197",
      chBadge: "PUSAT DISTRIBUSI RESMI SISPET & DAZZLE PETFOOD",
      chTitle: "SISPet \u2014 PT. SISTAR Indonesia (Bandung, Indonesia)",
      chDesc: "Untuk distribusi Dazzle Petfood, kemitraan usaha, dan suplai regional di seluruh Indonesia."
    }
  };

  function getLang() {
    try { return localStorage.getItem("sp_lang") === "id" ? "id" : "en"; } catch(e) { return "en"; }
  }

  function normLine(s) { return String(s || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim(); }
  function canonKey(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9\uac00-\ud7af]+/g, ""); }

  var exactMap = null;
  var canonMap = null;
  var domTargets = null;

  function ensureMaps() {
    if (exactMap && canonMap) return;
    var raw = window.SP_TRANSLATIONS_ID || {};
    exactMap = {};
    canonMap = {};
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var val = raw[k];
      if (!val) continue;
      exactMap[normLine(k)] = val;
      var ck = canonKey(k);
      if (ck.length >= 3) canonMap[ck] = val;
    }
  }

  function lookupId(str) {
    ensureMaps();
    var nk = normLine(str);
    if (exactMap[nk]) return exactMap[nk];
    var ck = canonKey(nk);
    if (ck.length >= 3 && canonMap[ck]) return canonMap[ck];
    return null;
  }

  var SKIP_TAGS = { SCRIPT:1, STYLE:1, NOSCRIPT:1, SVG:1, PATH:1, META:1, LINK:1, HEAD:1, TITLE:1, IFRAME:1, TEXTAREA:1, INPUT:1, SELECT:1, IMG:1, BR:1, HR:1 };

  function getTargets() {
    if (domTargets) return domTargets;
    var list = [];
    function walk(node) {
      if (!node || node.nodeType !== 1) return;
      if (SKIP_TAGS[node.tagName]) return;
      if (node.id === "sp-topbar" || node.id === "sp-footer" || node.id === "dzbApp") return;
      if (node.classList && node.classList.contains("notranslate")) return;
      for (var i = 0; i < node.childNodes.length; i++) {
        var c = node.childNodes[i];
        if (c.nodeType === 1) walk(c);
        else if (c.nodeType === 3) {
          var v = c.nodeValue || "";
          var nk = normLine(v);
          if (nk.length >= 2 && /[a-zA-Z]{2,}|[\uAC00-\uD7AF]{2,}/.test(nk)) {
            var lead = (v.match(/^\s*/) || [""])[0];
            var trail = (v.match(/\s*$/) || [""])[0];
            list.push({ node: c, orig: v, key: nk, lead: lead, trail: trail });
          }
        }
      }
    }
    if (document.body) walk(document.body);
    domTargets = list;
    return list;
  }

  function applyDomTranslation(lang) {
    var isId = (lang === "id");
    document.documentElement.setAttribute("lang", isId ? "id" : "en");
    var targets = getTargets();
    for (var i = 0; i < targets.length; i++) {
      var item = targets[i];
      if (!isId) {
        if (item.node.nodeValue !== item.orig) item.node.nodeValue = item.orig;
      } else {
        var tr = lookupId(item.key);
        if (tr) item.node.nodeValue = item.lead + tr + item.trail;
      }
    }
  }

  function ensureTopSlot() {
    if (!document.body || document.body.classList.contains("sp-standalone-page")) return null;
    var spacer = document.getElementById("sp-header-spacer");
    if (!spacer) {
      spacer = document.createElement("div");
      spacer.id = "sp-header-spacer";
      spacer.className = "notranslate";
    }
    var slot = document.getElementById("sp-page-top-slot");
    if (!slot) {
      slot = document.createElement("div");
      slot.id = "sp-page-top-slot";
      slot.className = "notranslate";
    }
    var ref = document.body.firstChild;
    var tb = document.getElementById("sp-topbar");
    if (tb && tb.parentNode === document.body) ref = tb.nextSibling;
    if (spacer.parentNode !== document.body) document.body.insertBefore(spacer, ref);
    if (slot.parentNode !== document.body || spacer.nextSibling !== slot) document.body.insertBefore(slot, spacer.nextSibling);
    return slot;
  }
  window.spGetPageTopSlot = ensureTopSlot;

  function syncTopbarHeight() {
    var bar = document.getElementById("sp-topbar");
    var topH = bar ? Math.ceil(bar.getBoundingClientRect().height || bar.offsetHeight || 44) : 44;
    document.documentElement.style.setProperty("--sp-bar-h", topH + "px");
    document.documentElement.style.setProperty("--sp-total-top", topH + "px");
    ensureTopSlot();
  }

  function mountShell() {
    if (!document.body) return;
    var lang = getLang();
    var t = UI_TEXT[lang];

    if (!document.getElementById("sp-topbar")) {
      var topbar = document.createElement("div");
      topbar.id = "sp-topbar";
      topbar.className = "notranslate";
      topbar.innerHTML =
        '<div class="sp-tb-left">' +
          '<a class="sp-corp-link" href="https://sistarcompany.com" target="_blank" rel="noopener noreferrer">*SC - SISTAR COMPANY</a>' +
          '<span class="sp-divider">|</span>' +
          '<span class="sp-sub-brand"><a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener noreferrer">sispet</a> <span id="sp-i18n-sub">' + t.sub + '</span></span>' +
        '</div>' +
        '<div class="sp-tb-right">' +
          '<a class="sp-brochure-btn" id="sp-i18n-brochure" href="./brochure.html">' + t.brochure + '</a>' +
          '<div class="sp-lang-group" role="group" aria-label="Language Switcher">' +
            '<button type="button" class="sp-lang-btn' + (lang === "en" ? " active" : "") + '" data-sp-lang="en">EN</button>' +
            '<button type="button" class="sp-lang-btn' + (lang === "id" ? " active" : "") + '" data-sp-lang="id">ID</button>' +
          '</div>' +
        '</div>';
      document.body.insertBefore(topbar, document.body.firstChild);
    }

    var slot = ensureTopSlot();
    if (/contact/i.test(location.pathname) && slot && !document.getElementById("sp-contact-hub")) {
      var wrap = document.createElement("div");
      wrap.className = "sp-contact-hub-wrap notranslate";
      wrap.innerHTML =
        '<section id="sp-contact-hub" class="sp-contact-hub">' +
          '<div>' +
            '<span class="sp-ch-badge" id="sp-i18n-chbadge">' + t.chBadge + '</span>' +
            '<h3 id="sp-i18n-chtitle">' + t.chTitle + '</h3>' +
            '<p id="sp-i18n-chdesc">' + t.chDesc + '</p>' +
          '</div>' +
          '<div class="sp-ch-actions">' +
            '<a class="sp-wa-btn" href="https://wa.me/6281394411002" target="_blank" rel="noopener noreferrer">Tel / WhatsApp: +62(0) 81 394 411 002</a>' +
            '<a class="sp-mail-btn" href="mailto:sispet@sistarcompany.com">sispet@sistarcompany.com</a>' +
          '</div>' +
        '</section>';
      slot.appendChild(wrap);
    }

    if (!document.getElementById("sp-footer")) {
      var ft = document.createElement("footer");
      ft.id = "sp-footer";
      ft.className = "notranslate";
      ft.innerHTML =
        '<div class="sp-ft-inner">' +
          '<div>' +
            '<h4 class="sp-ft-title"><span>SISPet</span> : petfood &amp; general care</h4>' +
            '<p class="sp-ft-text" id="sp-i18n-ftdesc">' + t.ftDesc + '</p>' +
            '<p class="sp-ft-text"><a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener noreferrer" style="color:#facc15 !important;text-decoration:none;font-weight:700;font-size:15px !important;">sispet.sistarcompany.com &#8599;</a></p>' +
          '</div>' +
          '<div>' +
            '<h4 class="sp-ft-title" id="sp-i18n-fthub">' + t.ftHubTitle + '</h4>' +
            '<ul class="sp-ft-list">' +
              '<li><strong>PT. SISTAR Indonesia</strong></li>' +
              '<li>Bandung, Indonesia</li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4 class="sp-ft-title" id="sp-i18n-ftcontact">' + t.ftContactTitle + '</h4>' +
            '<ul class="sp-ft-list">' +
              '<li>Tel / WhatsApp: <a href="https://wa.me/6281394411002" target="_blank" rel="noopener noreferrer">+62(0) 81 394 411 002</a></li>' +
              '<li>Email: <a href="mailto:sispet@sistarcompany.com">sispet@sistarcompany.com</a></li>' +
            '</ul>' +
            '<a class="sp-ft-wa-pill" id="sp-i18n-wachat" href="https://wa.me/6281394411002" target="_blank" rel="noopener noreferrer">' + t.waChat + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="sp-ft-bottom">' +
          '<span><strong>*sc - sistar company</strong> &bull; <a href="https://sistarcompany.com" target="_blank" rel="noopener noreferrer">sistarcompany.com</a></span>' +
          '<span>SISPet &times; Dazzle Petfood Official Portal</span>' +
        '</div>';
      document.body.appendChild(ft);
    }

    syncTopbarHeight();
    applyDomTranslation(lang);
    if (typeof window.spApplyPageTranslation === "function") window.spApplyPageTranslation(lang);
  }

  window.spSetLanguage = function(code) {
    var lang = code === "id" ? "id" : "en";
    try { localStorage.setItem("sp_lang", lang); } catch(e) {}
    var btns = document.querySelectorAll("[data-sp-lang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-sp-lang") === lang);
    }
    var t = UI_TEXT[lang];
    var map = {
      "sp-i18n-sub": t.sub, "sp-i18n-brochure": t.brochure, "sp-i18n-ftdesc": t.ftDesc,
      "sp-i18n-fthub": t.ftHubTitle, "sp-i18n-ftcontact": t.ftContactTitle, "sp-i18n-wachat": t.waChat,
      "sp-i18n-chbadge": t.chBadge, "sp-i18n-chtitle": t.chTitle, "sp-i18n-chdesc": t.chDesc
    };
    for (var id in map) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    }
    applyDomTranslation(lang);
    if (typeof window.spApplyPageTranslation === "function") window.spApplyPageTranslation(lang);
    syncTopbarHeight();
  };

  document.addEventListener("click", function(e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-sp-lang]") : null;
    if (btn) {
      e.preventDefault();
      window.spSetLanguage(btn.getAttribute("data-sp-lang"));
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountShell);
  else mountShell();
  window.addEventListener("resize", syncTopbarHeight);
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
