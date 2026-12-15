/* ==========================================================================
   sisPet Animal healthCare x CA KOREA — Unified Portal Runtime (Stage 3)
   Isolated inside /ca-korea/ (Never mutates /dazzle/ or root /sispet_corp.*)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Drawer
    var mobBtn = document.querySelector("[data-ca-mob-toggle]");
    var gnb = document.querySelector("[data-ca-gnb]");
    if (mobBtn && gnb) {
      mobBtn.addEventListener("click", function () {
        gnb.classList.toggle("is-open");
      });
    }

    // 2. Hero Background Slider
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

    // 3. Interactive Product Catalog Filter & Search (shop.html)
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
          var matchTab =
            activeFilter === "all" ||
            cat === activeFilter ||
            tier === activeFilter;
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
      if (searchInput) {
        searchInput.addEventListener("input", applyFilter);
      }
    }

    // 4. Smart B2B WhatsApp Inquiry Generator (contact-us.html / b2b-partnership.html)
    var b2bForm = document.querySelector("[data-ca-b2b-form]");
    if (b2bForm) {
      b2bForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var company = (b2bForm.querySelector('[name="company"]').value || "").trim();
        var partnerType = b2bForm.querySelector('[name="partnerType"]').value;
        var city = (b2bForm.querySelector('[name="city"]').value || "").trim();
        var line = b2bForm.querySelector('[name="productLine"]').value;
        var notes = (b2bForm.querySelector('[name="notes"]').value || "").trim();

        var msg =
          "Hello PT. SISTAR Indonesia (sisPet B2B Desk),\n" +
          "I would like to inquire about CA KOREA Korean Pet Food B2B Partnership.\n\n" +
          "• Company / Store: " + (company || "N/A") + "\n" +
          "• Business Type: " + partnerType + "\n" +
          "• Region / City: " + (city || "Indonesia") + "\n" +
          "• Interested Lineup: " + line + "\n" +
          (notes ? "• Inquiry Details: " + notes : "");

        window.open("https://wa.me/6285722181825?text=" + encodeURIComponent(msg), "_blank");
      });
    }
  });
})();
