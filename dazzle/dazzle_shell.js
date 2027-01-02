/* ==========================================================================
   DAZZLE Pet Food — Stage 3 Unified Shell & Ind | En Language Engine
   - Top Bar: *sc - sistarcompany | sispet.sistarcompany.com + Ind | En (default Ind)
   - White Nav: DAZZLE Logo + Brand Story, Dazzle Dog, Dazzle Cat, sisPet Inc.
   - Footer: sistar company, sispet inc., pt. sistar indonesia, [accent] dazzle korea
             + sispet@sistarcompany.com ONLY
   - Helper: Full-size original image rendering (zero thumbnails, zero click modals)
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "dazzle_lang_stage3";
  var listeners = [];
  var currentLang = "id";

  try {
    var q = new URLSearchParams(window.location.search || "").get("lang");
    if (q === "en" || q === "id") {
      currentLang = q;
      window.localStorage.setItem(LANG_KEY, q);
    } else {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "id") currentLang = saved;
    }
  } catch (_) {}

  function tx(idText, enText) {
    return currentLang === "en" ? (enText || idText) : idText;
  }

  function getLogoUrl() {
    var a = window.DAZZLE_STAGE_ASSETS || {};
    return a.logo || "./storage/brand/dazzle_nav_logo.png";
  }

  function pageKey() {
    return document.body.getAttribute("data-dz-page") || "home";
  }

  function renderHeader() {
    var p = pageKey();
    var logoUrl = getLogoUrl();
    var logoHtml = logoUrl
      ? '<img class="dz-logo-img" src="' + logoUrl + '" alt="DAZZLE Pet Food" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline\';">' +
        '<span class="dz-logo-fallback" style="display:none;">DAZZLE</span>'
      : '<span class="dz-logo-fallback">DAZZLE</span>';

    return (
      '<header class="dz-header">' +
        '<div class="dz-util">' +
          '<div class="dz-util-inner">' +
            '<div class="dz-util-links">' +
              '<a href="https://sistarcompany.com" target="_blank" rel="noopener">*sc - sistarcompany</a>' +
              '<span class="dz-util-sep">|</span>' +
              '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sispet.sistarcompany.com</a>' +
            '</div>' +
            '<div class="dz-lang-box" role="group" aria-label="Language">' +
              '<button type="button" class="dz-lang-btn' + (currentLang === "id" ? " is-active" : "") + '" data-dz-lang="id">Ind</button>' +
              '<span class="dz-lang-div">|</span>' +
              '<button type="button" class="dz-lang-btn' + (currentLang === "en" ? " is-active" : "") + '" data-dz-lang="en">En</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dz-nav-inner">' +
          '<a class="dz-logo-link" href="./index.html" aria-label="DAZZLE Home">' + logoHtml + '</a>' +
          '<nav class="dz-nav" aria-label="Primary Navigation">' +
            '<a class="' + (p === "brand-story" ? "is-active" : "") + '" href="./brand-story.html">Brand Story</a>' +
            '<a class="' + (p === "dazzle-dog" ? "is-active" : "") + '" href="./dazzle-dog.html">Dazzle Dog</a>' +
            '<a class="' + (p === "dazzle-cat" ? "is-active" : "") + '" href="./dazzle-cat.html">Dazzle Cat</a>' +
            '<a class="is-ext" href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sisPet Inc.</a>' +
          '</nav>' +
          '<button type="button" class="dz-mob-btn" id="dz-mob-btn" aria-label="Menu">☰</button>' +
        '</div>' +
        '<div class="dz-mob-drawer" id="dz-mob-drawer">' +
          '<a href="./index.html">' + tx("Beranda DAZZLE", "DAZZLE Home") + '</a>' +
          '<a href="./brand-story.html">Brand Story</a>' +
          '<a href="./dazzle-dog.html">Dazzle Dog</a>' +
          '<a href="./dazzle-cat.html">Dazzle Cat</a>' +
          '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sisPet Inc. ↗</a>' +
        '</div>' +
      '</header>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="dz-footer">' +
        '<div class="dz-footer-inner">' +
          '<div class="dz-footer-links">' +
            '<a href="https://sistarcompany.com" target="_blank" rel="noopener">sistar company</a>' +
            '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sispet inc.</a>' +
            '<a href="https://sistarcompany.com/pt-sistar-indonesia" target="_blank" rel="noopener">pt. sistar indonesia</a>' +
            '<a class="dz-ftr-korea" href="https://dazzlepetfood.com/ko/home/" target="_blank" rel="noopener">dazzle korea ↗</a>' +
          '</div>' +
          '<div class="dz-footer-mail">' +
            '<a href="mailto:sispet@sistarcompany.com">sispet@sistarcompany.com</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function renderFullImage(src, alt, caption) {
    if (!src) return "";
    var capHtml = caption ? '<figcaption>' + caption + '</figcaption>' : '';
    return '<figure class="dz-full-figure"><img src="' + src + '" alt="' + (alt || "DAZZLE Pet Food") + '" loading="lazy">' + capHtml + '</figure>';
  }

  var activeMainRenderer = null;

  function renderPage() {
    document.documentElement.setAttribute("lang", currentLang);
    var app = document.getElementById("dz-app");
    if (!app) return;

    var mainHtml = typeof activeMainRenderer === "function" ? activeMainRenderer() : "";
    app.innerHTML = renderHeader() + "<main>" + mainHtml + "</main>" + renderFooter();

    app.querySelectorAll("[data-dz-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-dz-lang");
        if (next === "id" || next === "en") {
          currentLang = next;
          try { window.localStorage.setItem(LANG_KEY, next); } catch (_) {}
          renderPage();
          listeners.forEach(function (fn) { try { fn(currentLang); } catch (_) {} });
        }
      });
    });

    var mobBtn = document.getElementById("dz-mob-btn");
    var mobDrw = document.getElementById("dz-mob-drawer");
    if (mobBtn && mobDrw) {
      mobBtn.addEventListener("click", function () {
        mobDrw.classList.toggle("is-open");
      });
    }
  }

  window.DZ_SHELL = {
    getLang: function () { return currentLang; },
    tx: tx,
    renderFullImage: renderFullImage,
    onLangChange: function (fn) { listeners.push(fn); },
    mount: function (mainRendererFn) {
      activeMainRenderer = mainRendererFn;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderPage);
      } else {
        renderPage();
      }
    }
  };
})();