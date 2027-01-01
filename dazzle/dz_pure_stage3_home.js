/* ==========================================================================
   DAZZLE Pet Food — Stage 3 Pure Homepage Interactive Controller
   Category Filter (All / Dog Dry / Cat Dry / Dog Soft Hand Cook) & Lightbox
   ========================================================================== */
(function () {
  "use strict";

  function initHomeInteractions() {
    var filterBtns = document.querySelectorAll("[data-dzh-filter]");
    var skuCards   = document.querySelectorAll("[data-dzh-cat]");

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-dzh-filter") || "all";
        filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");

        skuCards.forEach(function (card) {
          var cat = card.getAttribute("data-dzh-cat") || "";
          if (target === "all" || cat === target) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });

    if (window.DZ_PURE && typeof window.DZ_PURE.bindZoom === "function") {
      window.DZ_PURE.bindZoom(document);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHomeInteractions);
  } else {
    initHomeInteractions();
  }
})();