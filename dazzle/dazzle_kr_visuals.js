(function () {
  "use strict";
  var MANIFEST = window.DAZZLE_KR_VISUAL_MANIFEST || {};
  var SPECS = {
    "allstage-dog": {
      titleEn: "DAZZLE Dog Lamb & Rice — All Life Stages",
      titleId: "DAZZLE Dog Lamb & Rice — Semua Usia",
      subEn: "Official Korean product detail sheets and functional summary for DAZZLE All-Stage Lamb & Rice.",
      subId: "Lembar detail resmi Korea dan ringkasan fungsi untuk DAZZLE All-Stage Lamb & Rice.",
      cards: [
        ["Digestive Balance", "Probiotics & Rice", "Supports steady digestion and clean stool condition."],
        ["Joint Support", "Mobility Nutrients", "Formulated for active daily movement."],
        ["Palatability", "Lamb Recipe", "Balanced lamb protein for daily feeding."],
        ["Packaging", "Barrier Formats", "Sealed formats for retail and bulk care."]
      ]
    },
    "cat-allstage": {
      titleEn: "DAZZLE Cat Chicken & Salmon — All Life Stages",
      titleId: "DAZZLE Cat Chicken & Salmon — Semua Usia",
      subEn: "Official Korean product detail sheets and functional summary for DAZZLE Cat Chicken & Salmon.",
      subId: "Lembar detail resmi Korea dan ringkasan fungsi untuk DAZZLE Cat Chicken & Salmon.",
      cards: [
        ["Protein", "Chicken & Salmon", "Balanced feline protein profile."],
        ["Urinary", "Mineral Balance", "Designed for indoor cat urinary care."],
        ["Hairball", "Dietary Fiber", "Supports natural hairball passage."],
        ["Coat", "Omega Fatty Acids", "Supports skin and coat condition."]
      ]
    },
    "smallbreed-dog": {
      titleEn: "DAZZLE Dog Lamb & Rice — Small Breed",
      titleId: "DAZZLE Dog Lamb & Rice — Ras Kecil",
      subEn: "Official Korean product detail sheets and functional summary for DAZZLE Small Breed Lamb & Rice.",
      subId: "Lembar detail resmi Korea dan ringkasan fungsi untuk DAZZLE Small Breed Lamb & Rice.",
      cards: [
        ["Kibble Size", "Small-Jaw Fit", "Sized for small and toy breeds."],
        ["Skin & Coat", "Lamb & Rice", "Gentle base for sensitive dogs."],
        ["Joints", "Daily Care", "Supports everyday mobility."],
        ["Quality", "Korean Spec", "Matches official Korean product sheets."]
      ]
    }
  };

  function detectKey() {
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("dazzle-lamb-rice-dog-food") !== -1) return "allstage-dog";
    if (p.indexOf("dry-food-cat-dazzle-all-life-stages") !== -1) return "cat-allstage";
    if (p.indexOf("dazzle-small-breed-dog-food") !== -1) return "smallbreed-dog";
    return "";
  }

  function isId() {
    var f = ((window.location.pathname || "").split("/").pop() || "").toLowerCase();
    return f.indexOf("id__") === 0 || (document.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("id") === 0;
  }

  function mount() {
    var key = detectKey();
    if (!key || !SPECS[key] || document.getElementById("dz-kr-visual-showcase")) return;
    var spec = SPECS[key];
    var imgs = MANIFEST[key] || [];
    var idMode = isId();

    var cardsHtml = spec.cards.map(function (c) {
      return '<div class="dzk-hl-card"><strong>' + c[1] + '</strong><p>' + c[2] + '</p></div>';
    }).join("");

    var imgsHtml = imgs.map(function (src, i) {
      return '<img src="' + src + '" alt="' + spec.titleEn + ' ' + (i + 1) + '" loading="lazy" data-dzk-zoom="' + src + '">';
    }).join("");

    var sec = document.createElement("section");
    sec.id = "dz-kr-visual-showcase";
    sec.innerHTML =
      '<div class="dzk-shell">' +
        '<h2 class="dzk-title">' + (idMode ? spec.titleId : spec.titleEn) + '</h2>' +
        '<p class="dzk-sub">' + (idMode ? spec.subId : spec.subEn) + '</p>' +
        '<div class="dzk-highlights">' + cardsHtml + '</div>' +
        (imgs.length
          ? '<div class="dzk-collapse-wrap' + (imgs.length > 2 ? ' is-collapsed' : '') + '" id="dzk-col">' +
              '<div class="dzk-strip-inner">' + imgsHtml + '</div>' +
            '</div>' +
            (imgs.length > 2 ? '<button type="button" class="dzk-toggle-btn" id="dzk-exp">Expand Full Detail</button>' : '')
          : '') +
      '</div>';

    var target = document.querySelector("main, #main, #content") || document.body;
    target.appendChild(sec);

    var exp = document.getElementById("dzk-exp");
    var col = document.getElementById("dzk-col");
    if (exp && col) {
      exp.addEventListener("click", function () {
        col.classList.remove("is-collapsed");
        exp.remove();
      });
    }

    var lb = document.getElementById("dzk-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dzk-lightbox";
      lb.innerHTML = '<img id="dzk-lb-img" src="" alt="DAZZLE">';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    sec.querySelectorAll("[data-dzk-zoom]").forEach(function (im) {
      im.addEventListener("click", function () {
        document.getElementById("dzk-lb-img").src = im.getAttribute("data-dzk-zoom");
        lb.classList.add("is-open");
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();