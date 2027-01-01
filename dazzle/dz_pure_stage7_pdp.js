/* ==========================================================================
   DAZZLE Pet Food — Stage 7 & 8 Pure PDP Interactive Controller
   Thumbnail Gallery Switcher • Specification Tabs • White Lightbox Binding
   ========================================================================== */
(function () {
  "use strict";

  function initPurePdp() {
    var mainImg = document.getElementById("dzpdp-main-img");
    var thumbs  = document.querySelectorAll("[data-dzpdp-thumb]");

    thumbs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-dzpdp-thumb");
        if (src && mainImg) {
          mainImg.src = src;
          mainImg.setAttribute("data-dzp-zoom", src);
          thumbs.forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
        }
      });
    });

    var tabBtns = document.querySelectorAll("[data-dzpdp-tab]");
    var panels  = document.querySelectorAll("[data-dzpdp-panel]");

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-dzpdp-tab");
        tabBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");

        panels.forEach(function (p) {
          if (p.getAttribute("data-dzpdp-panel") === target) {
            p.classList.add("is-active");
          } else {
            p.classList.remove("is-active");
          }
        });
      });
    });

    if (window.DZ_PURE && typeof window.DZ_PURE.bindZoom === "function") {
      window.DZ_PURE.bindZoom(document);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPurePdp);
  } else {
    initPurePdp();
  }
})();