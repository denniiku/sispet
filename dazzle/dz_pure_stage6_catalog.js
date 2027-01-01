/* ==========================================================================
   DAZZLE Pet Food — Stage 6 Catalog Filter, Instant Search & Feeding Guide
   ========================================================================== */
(function () {
  "use strict";

  function estimateGrams(formula, weightKg) {
    var w = parseFloat(weightKg);
    if (isNaN(w) || w <= 0.3) w = 4.0;
    if (w > 65) w = 65;

    var low = 0, high = 0, packKg = 1.5;
    if (formula === "cat") {
      /* Cat Chicken & Salmon guideline approximation */
      low  = Math.round(18 * Math.pow(w, 0.72));
      high = Math.round(24 * Math.pow(w, 0.72));
      packKg = 1.5;
    } else if (formula === "soft") {
      /* Soft Hand Cook (~18% moisture, slightly higher gram portion than dry) */
      low  = Math.round(30 * Math.pow(w, 0.75));
      high = Math.round(38 * Math.pow(w, 0.75));
      packKg = 0.8;
    } else {
      /* Dog Dry Lamb & Rice (5mm / 7mm) */
      low  = Math.round(25 * Math.pow(w, 0.75));
      high = Math.round(33 * Math.pow(w, 0.75));
      packKg = 1.5;
    }

    var avg = Math.max(15, Math.round((low + high) / 2));
    var days = Math.max(1, Math.round((packKg * 1000) / avg));
    return { low: low, high: high, avg: avg, days: days, packLabel: (packKg === 0.8 ? "800g" : "1.5kg") };
  }

  function initCatalogPage() {
    var tabs   = document.querySelectorAll("[data-dzc-tab]");
    var search = document.getElementById("dzc-search-input");
    var cards  = document.querySelectorAll("[data-dzc-sku]");
    var activeCat = "all";

    function applyFilter() {
      var q = search ? (search.value || "").toLowerCase().trim() : "";
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-dzc-sku") || "";
        var txt = (card.textContent || "").toLowerCase();
        var catOk = (activeCat === "all" || cat === activeCat);
        var qOk   = (!q || txt.indexOf(q) !== -1);
        card.style.display = (catOk && qOk) ? "" : "none";
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        activeCat = t.getAttribute("data-dzc-tab") || "all";
        tabs.forEach(function (b) { b.classList.remove("is-active"); });
        t.classList.add("is-active");
        applyFilter();
      });
    });

    if (search) {
      search.addEventListener("input", applyFilter);
    }

    /* Feeding Calculator */
    var selFormula = document.getElementById("dzc-calc-formula");
    var inpWeight  = document.getElementById("dzc-calc-weight");
    var outGrams   = document.getElementById("dzc-out-grams");
    var outDays    = document.getElementById("dzc-out-days");
    var outDaysCap = document.getElementById("dzc-out-days-cap");

    function updateCalc() {
      if (!selFormula || !inpWeight || !outGrams || !outDays) return;
      var res = estimateGrams(selFormula.value, inpWeight.value);
      outGrams.textContent = res.low + "g – " + res.high + "g";
      outDays.textContent  = "~" + res.days + " " + (outDays.getAttribute("data-unit") || "days");
      if (outDaysCap) {
        var tpl = outDaysCap.getAttribute("data-tpl") || "Estimated duration per {pack} bag";
        outDaysCap.textContent = tpl.replace("{pack}", res.packLabel);
      }
    }

    if (selFormula && inpWeight) {
      selFormula.addEventListener("change", updateCalc);
      inpWeight.addEventListener("input", updateCalc);
      updateCalc();
    }

    if (window.DZ_PURE && typeof window.DZ_PURE.bindZoom === "function") {
      window.DZ_PURE.bindZoom(document);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCatalogPage);
  } else {
    initCatalogPage();
  }
})();