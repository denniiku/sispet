/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 2/20 — Bahasa Indonesia (ID) Default + Instant EN Toggle Core Engine
   - No window.location auto-redirects on page load
   - Reactive bilingual helper DZR.tx(idText, enText) & DOM [data-dzr-id/en] sync
   - Universal Lightbox Zoom, YouTube Embed Helper, Metabolic RER Calculator,
     and Broken-Image Fallback Shield
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "dzr_lang_pref";
  var listeners   = [];

  var CONFIG = {
    defaultLang: "id",
    brandName: "DAZZLE",
    division: "sisPet Inc., *sc- sistar company",
    importerId: "PT. SISTAR Indonesia",
    addressId: "No. 3 Jl. Setrasari Kulon 1, Bandung, Indonesia",
    email: "sispet@sistarcompany.com",
    waMain: { display: "081 394 411 002", intl: "6281394411002" },
    waSub:  { display: "0857-2218-1825", intl: "6285722181825" },
    domains: {
      sistar: "https://sistarcompany.com",
      ptSistar: "https://sistarcompany.com/pt-sistar-indonesia/",
      sispet: "https://sispet.sistarcompany.com",
      medix: "https://sistar-medix.sistarcompany.com",
      sistarFair: "https://proposal.sistarcompany.com/sistar-fair/",
      sisPetId: "https://sispet.id",
      sisMarketId: "https://sismarket.id",
      sisMallId: "https://sismall.id",
      sisTvId: "https://mall.sistv.id"
    },
    videos: {
      brandMainEmbed: "https://www.youtube.com/embed/wC9QEFcQPN8",
      brandShortsEmbed: "https://www.youtube.com/embed/D8mCKuIfeig",
      krTop10CompareEmbed: "https://www.youtube.com/embed/PETSk3cTBBE"
    }
  };

  /* Initial Language Priority: URL ?lang= -> localStorage -> Bahasa Indonesia ("id") */
  function detectInitialLang() {
    try {
      var sp = new URLSearchParams(window.location.search || "");
      var qLang = (sp.get("lang") || "").toLowerCase();
      if (qLang === "id" || qLang === "en") {
        try { localStorage.setItem(STORAGE_KEY, qLang); } catch (e1) {}
        return qLang;
      }
    } catch (e2) {}

    try {
      var saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "id" || saved === "en") return saved;
    } catch (e3) {}

    return "id";
  }

  var currentLang = detectInitialLang();

  /* Primary Bilingual Selector: ID first, EN second */
  function tx(idText, enText) {
    if (currentLang === "en") {
      return (typeof enText === "string" && enText.length > 0) ? enText : idText;
    }
    return (typeof idText === "string" && idText.length > 0) ? idText : enText;
  }

  function applyDomTranslations(rootEl) {
    var scope = rootEl || document;
    document.documentElement.setAttribute("lang", currentLang);

    scope.querySelectorAll("[data-dzr-id]").forEach(function (el) {
      var idVal = el.getAttribute("data-dzr-id") || "";
      var enVal = el.getAttribute("data-dzr-en") || idVal;
      var chosen = (currentLang === "en") ? enVal : idVal;
      if (el.getAttribute("data-dzr-html") === "1") {
        el.innerHTML = chosen;
      } else {
        el.textContent = chosen;
      }
    });

    scope.querySelectorAll("[data-dzr-ph-id]").forEach(function (inp) {
      var idPh = inp.getAttribute("data-dzr-ph-id") || "";
      var enPh = inp.getAttribute("data-dzr-ph-en") || idPh;
      inp.setAttribute("placeholder", (currentLang === "en") ? enPh : idPh);
    });

    document.querySelectorAll("[data-dzr-lang-btn]").forEach(function (btn) {
      var bLang = btn.getAttribute("data-dzr-lang-btn");
      btn.classList.toggle("is-active", bLang === currentLang);
      btn.setAttribute("aria-pressed", bLang === currentLang ? "true" : "false");
    });
  }

  function setLang(nextLang) {
    var norm = (nextLang === "en") ? "en" : "id";
    if (norm === currentLang) {
      applyDomTranslations(document);
      return;
    }
    currentLang = norm;
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}

    applyDomTranslations(document);
    listeners.forEach(function (fn) {
      try { fn(currentLang); } catch (err) { console.error("DZR listener error:", err); }
    });
    bindZoomImages(document);
  }

  function onLangChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  function waLink(message, useSecondary) {
    var num = useSecondary ? CONFIG.waSub.intl : CONFIG.waMain.intl;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message || "");
  }

  /* Modeled Metabolic Ration Estimator: RER = 70 * (BW_kg ^ 0.75) */
  function calcMetabolicRation(weightKg, factor, meKcalPerKg, count) {
    var bw  = Math.max(0.4, parseFloat(weightKg) || 4.0);
    var fac = Math.max(0.7, parseFloat(factor) || 1.4);
    var me  = Math.max(2000, parseFloat(meKcalPerKg) || 3380);
    var cnt = Math.max(1, parseInt(count, 10) || 1);

    var rer      = 70.0 * Math.pow(bw, 0.75);
    var der      = rer * fac;
    var gramsOne = Math.max(15, Math.round(der / (me / 1000.0)));
    var gramsTot = gramsOne * cnt;

    return {
      rerKcal: Math.round(rer),
      derKcal: Math.round(der),
      gramsPerPet: gramsOne,
      gramsTotal: gramsTot,
      days70g:   (70.0 / gramsTot).toFixed(1),
      days200g:  (200.0 / gramsTot).toFixed(1),
      days800g:  (800.0 / gramsTot).toFixed(1),
      days1500g: (1500.0 / gramsTot).toFixed(1),
      days15kg:  (15000.0 / gramsTot).toFixed(1)
    };
  }

  function ensureLightbox() {
    var lb = document.getElementById("dzr-lightbox");
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = "dzr-lightbox";
    lb.innerHTML =
      '<img id="dzr-lightbox-img" src="" alt="Zoomed Visual">' +
      '<div id="dzr-lightbox-cap"></div>';
    lb.addEventListener("click", function () {
      lb.classList.remove("is-open");
    });
    document.body.appendChild(lb);
    return lb;
  }

  function openLightbox(src, caption) {
    if (!src) return;
    var lb = ensureLightbox();
    document.getElementById("dzr-lightbox-img").src = src;
    document.getElementById("dzr-lightbox-cap").textContent = caption || "";
    lb.classList.add("is-open");
  }

  function bindZoomImages(rootEl) {
    var scope = rootEl || document;
    scope.querySelectorAll("[data-dzr-zoom]").forEach(function (img) {
      if (img.getAttribute("data-dzr-zoom-bound") === "1") return;
      img.setAttribute("data-dzr-zoom-bound", "1");
      img.addEventListener("click", function () {
        var src = img.getAttribute("data-dzr-zoom") || img.getAttribute("src");
        var cap = img.getAttribute("alt") || "";
        openLightbox(src, cap);
      });
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-dzr-lang-btn]") : null;
    if (btn) {
      ev.preventDefault();
      setLang(btn.getAttribute("data-dzr-lang-btn"));
    }
  });

  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && !t.getAttribute("data-dzr-shielded")) {
      t.setAttribute("data-dzr-shielded", "1");
      t.src = "./storage/rebuilt_s01/s1-01-hero-clinical-duo.jpg";
    }
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("dzr-body");
    applyDomTranslations(document);
    bindZoomImages(document);
  });

  window.DZR = {
    config: CONFIG,
    getLang: function () { return currentLang; },
    setLang: setLang,
    tx: tx,
    applyDom: applyDomTranslations,
    onLangChange: onLangChange,
    waLink: waLink,
    calcRation: calcMetabolicRation,
    openLightbox: openLightbox,
    bindZoom: bindZoomImages
  };
})();