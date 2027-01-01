/* ==========================================================================
   DAZZLE Pet Food — Stage 9 Pure Inquiry Builder, Print & Gallery Filter JS
   ========================================================================== */
(function () {
  "use strict";

  function initStage9Pages() {
    /* 1. Print Brochure Trigger */
    var printBtns = document.querySelectorAll("[data-dz9-print]");
    printBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { window.print(); });
    });

    /* 2. Gallery Category Filter */
    var gTabs  = document.querySelectorAll("[data-dz9-gtab]");
    var gItems = document.querySelectorAll("[data-dz9-ggrp]");
    gTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var grp = tab.getAttribute("data-dz9-gtab") || "all";
        gTabs.forEach(function (b) { b.classList.remove("is-active"); });
        tab.classList.add("is-active");
        gItems.forEach(function (it) {
          var ig = it.getAttribute("data-dz9-ggrp") || "";
          it.style.display = (grp === "all" || ig === grp) ? "" : "none";
        });
      });
    });

    /* 3. Pure DAZZLE Inquiry Brief Builder (contact-us.html) */
    var formEl   = document.getElementById("dz9-inquiry-form");
    var preview  = document.getElementById("dz9-brief-out");
    var mailBtn  = document.getElementById("dz9-mailto-btn");
    var copyBtn  = document.getElementById("dz9-copy-btn");

    function buildBriefText() {
      if (!formEl || !preview) return "";
      var name  = (document.getElementById("dz9-f-name")  || {}).value || "-";
      var org   = (document.getElementById("dz9-f-org")   || {}).value || "-";
      var email = (document.getElementById("dz9-f-email") || {}).value || "-";
      var type  = (document.getElementById("dz9-f-type")  || {}).value || "General Product Inquiry";
      var note  = (document.getElementById("dz9-f-note")  || {}).value || "";

      var skus = [];
      formEl.querySelectorAll("input[name='dz9_sku']:checked").forEach(function (c) {
        skus.push(c.value);
      });

      var lines = [
        "[DAZZLE Pet Food Official Inquiry]",
        "Inquiry Type : " + type,
        "Name / Contact : " + name + " (" + email + ")",
        "Organization / Country : " + org,
        "Selected DAZZLE Formulas : " + (skus.length ? skus.join(", ") : "All DAZZLE Lineup"),
        "Message : " + (note || "-")
      ];
      var text = lines.join("\n");
      preview.textContent = text;

      if (mailBtn) {
        var targetEmail = mailBtn.getAttribute("data-email") || "Dazzlepetfood.vn@gmail.com";
        var subj = encodeURIComponent("[DAZZLE Pet Food Inquiry] " + type + " - " + name);
        var body = encodeURIComponent(text);
        mailBtn.setAttribute("href", "mailto:" + targetEmail + "?subject=" + subj + "&body=" + body);
      }
      return text;
    }

    if (formEl) {
      formEl.addEventListener("input", buildBriefText);
      formEl.addEventListener("change", buildBriefText);
      buildBriefText();
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var txt = buildBriefText();
        if (navigator.clipboard && txt) {
          navigator.clipboard.writeText(txt).then(function () {
            var old = copyBtn.textContent;
            copyBtn.textContent = "✓ Copied";
            setTimeout(function () { copyBtn.textContent = old; }, 1800);
          });
        }
      });
    }

    if (window.DZ_PURE && typeof window.DZ_PURE.bindZoom === "function") {
      window.DZ_PURE.bindZoom(document);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStage9Pages);
  } else {
    initStage9Pages();
  }
})();