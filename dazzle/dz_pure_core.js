/* ==========================================================================
   DAZZLE Pet Food — Pure Brand Shell, Bilingual Router & Brand Sanitizer
   Stage 2 / 10 : Zero Non-DAZZLE Brands • Original DAZZLE Logo • White Lightbox
   ========================================================================== */
(function () {
  "use strict";

  var ASSETS = window.DZ_PURE_ASSETS || {};
  var FORBIDDEN_BRAND_RX = /\b(scarlett|scarlettthecat|foreveryoung|forever-young|forever\s+young|n\.b\.s|iruka|ayurvedic|botanical\s+edition|clinical\s+edition|ca-korea|companapet|sismall|sismii|edusis|sistv|sistar-medix|pettech|dazzle-beauty)\b/i;

  function currentFileName() {
    var seg = (window.location.pathname || "").replace(/\/+$/, "").split("/").pop();
    if (!seg || seg === "dazzle") return "index.html";
    if (seg.indexOf(".html") === -1) return seg + ".html";
    return seg;
  }

  function isIdRoute() {
    var fn = currentFileName().toLowerCase();
    if (fn.indexOf("id__") === 0) return true;
    var q = (window.location.search || "").toLowerCase();
    if (q.indexOf("lang=id") !== -1) return true;
    return false;
  }

  function baseRouteName() {
    var fn = currentFileName();
    return fn.replace(/^id__/i, "");
  }

  function routeHref(targetBaseFile, forceLang) {
    var lang = forceLang || (isIdRoute() ? "id" : "en");
    var clean = targetBaseFile.replace(/^\.\//, "").replace(/^id__/i, "");
    return "./" + (lang === "id" ? "id__" + clean : clean);
  }

  function tx(enText, idText) {
    return isIdRoute() ? (idText || enText) : enText;
  }

  function buildHeader() {
    if (document.getElementById("dzp-header")) return;

    var base = baseRouteName().toLowerCase();
    var logoHdr = ASSETS.logoHeader || "./storage/img_0001.png";
    var enHref = routeHref(baseRouteName(), "en");
    var idHref = routeHref(baseRouteName(), "id");
    var idMode = isIdRoute();

    var isAbout   = base === "introduction.html" || base === "ceo-message.html";
    var isMfg     = base === "manufacturing-ingredients.html";
    var isProduct = base === "pet-food.html" || base.indexOf("product__") === 0;
    var isBroch   = base === "brochure.html";
    var isContact = base === "contact-us.html" || base === "b2b-partnership.html";
    var isHome    = base === "index.html";

    var hdr = document.createElement("header");
    hdr.id = "dzp-header";
    hdr.innerHTML =
      '<div class="dzp-topbar">' +
        '<div class="dzp-topbar-inner">' +
          '<div class="dzp-promise-pills">' +
            '<span>' + tx("Premium Pet Food from Korea", "Makanan Hewan Premium dari Korea") + '</span>' +
            '<span>100% Pork-Free</span>' +
            '<span>' + tx("3rd-Gen Probiotics &amp; Boswellia + MSM", "Probiotik Generasi ke-3 &amp; Boswellia + MSM") + '</span>' +
          '</div>' +
          '<div>' + tx("Three Promises for Every Pet Meal", "Tiga Janji DAZZLE untuk Setiap Hidangan") + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="dzp-hdr-inner">' +
        '<a class="dzp-brand-link" href="' + routeHref("index.html") + '" aria-label="DAZZLE Home">' +
          '<img class="dzp-brand-logo" src="' + logoHdr + '" alt="DAZZLE Pet Food">' +
        '</a>' +
        '<nav class="dzp-nav" aria-label="DAZZLE Main Navigation">' +
          '<div class="dzp-nav-item"><a class="dzp-nav-link' + (isHome ? ' is-active' : '') + '" href="' + routeHref("index.html") + '">' + tx("Home", "Beranda") + '</a></div>' +
          '<div class="dzp-nav-item">' +
            '<a class="dzp-nav-link' + (isAbout ? ' is-active' : '') + '" href="' + routeHref("introduction.html") + '">' + tx("About DAZZLE", "Tentang DAZZLE") + ' ▾</a>' +
            '<div class="dzp-dropdown"><div class="dzp-dropdown-card">' +
              '<a href="' + routeHref("introduction.html") + '">' + tx("Brand Story &amp; Core Values", "Kisah Brand &amp; Nilai Inti") + '</a>' +
              '<a href="' + routeHref("ceo-message.html") + '">' + tx("CEO Message", "Pesan CEO") + '</a>' +
            '</div></div>' +
          '</div>' +
          '<div class="dzp-nav-item"><a class="dzp-nav-link' + (isMfg ? ' is-active' : '') + '" href="' + routeHref("manufacturing-ingredients.html") + '">' + tx("Manufacturing &amp; Ingredients", "Manufaktur &amp; Bahan Baku") + '</a></div>' +
          '<div class="dzp-nav-item">' +
            '<a class="dzp-nav-link' + (isProduct ? ' is-active' : '') + '" href="' + routeHref("pet-food.html") + '">' + tx("Pet Food", "Produk Pakan") + ' ▾</a>' +
            '<div class="dzp-dropdown"><div class="dzp-dropdown-card">' +
              '<a href="' + routeHref("pet-food.html") + '"><strong>' + tx("All DAZZLE Formulas", "Semua Formula DAZZLE") + '</strong></a>' +
              '<div class="dzp-dropdown-group">' + tx("Dry Pet Food", "Pakan Kering (Dry Food)") + '</div>' +
              '<a href="' + routeHref("product__dazzle-small-breed-dog-food.html") + '">' + tx("DAZZLE Dog Lamb &amp; Rice — Small Breed (5mm)", "DAZZLE Dog Lamb &amp; Rice — Ras Kecil (5mm)") + '</a>' +
              '<a href="' + routeHref("product__dazzle-lamb-rice-dog-food.html") + '">' + tx("DAZZLE Dog Lamb &amp; Rice — All Life Stages (7mm)", "DAZZLE Dog Lamb &amp; Rice — Semua Usia (7mm)") + '</a>' +
              '<a href="' + routeHref("product__dazzle-cat-chicken-salmon.html") + '">' + tx("DAZZLE Cat Chicken &amp; Salmon — All Life Stages", "DAZZLE Cat Chicken &amp; Salmon — Semua Usia") + '</a>' +
              '<div class="dzp-dropdown-group">' + tx("Soft Hand Cook Food", "Pakan Lembut (Soft Hand Cook)") + '</div>' +
              '<a href="' + routeHref("product__soft-dog-food-dazzle-tear-stain.html") + '">' + tx("DAZZLE Dog Soft Hand Cook — Tear Stains", "DAZZLE Dog Soft Hand Cook — Tear Stains") + '</a>' +
              '<a href="' + routeHref("product__soft-dog-food-dazzle-bronchi.html") + '">' + tx("DAZZLE Dog Soft Hand Cook — Bronchi", "DAZZLE Dog Soft Hand Cook — Bronchi") + '</a>' +
            '</div></div>' +
          '</div>' +
          '<div class="dzp-nav-item"><a class="dzp-nav-link' + (isBroch ? ' is-active' : '') + '" href="' + routeHref("brochure.html") + '">' + tx("Brochure", "Brosur") + '</a></div>' +
          '<div class="dzp-nav-item"><a class="dzp-nav-link' + (isContact ? ' is-active' : '') + '" href="' + routeHref("contact-us.html") + '">' + tx("Contact", "Kontak") + '</a></div>' +
        '</nav>' +
        '<div class="dzp-hdr-tools">' +
          '<div class="dzp-lang-switch" role="group" aria-label="Language">' +
            '<a class="dzp-lang-btn' + (!idMode ? ' is-active' : '') + '" href="' + enHref + '">EN</a>' +
            '<a class="dzp-lang-btn' + (idMode ? ' is-active' : '') + '" href="' + idHref + '">ID</a>' +
          '</div>' +
          '<button type="button" class="dzp-mob-toggle" id="dzp-mob-btn" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>' +
      '<div id="dzp-mob-drawer">' +
        '<a href="' + routeHref("index.html") + '">' + tx("Home", "Beranda") + '</a>' +
        '<a href="' + routeHref("introduction.html") + '">' + tx("About DAZZLE", "Tentang DAZZLE") + '</a>' +
        '<a href="' + routeHref("ceo-message.html") + '">' + tx("CEO Message", "Pesan CEO") + '</a>' +
        '<a href="' + routeHref("manufacturing-ingredients.html") + '">' + tx("Manufacturing &amp; Ingredients", "Manufaktur &amp; Bahan Baku") + '</a>' +
        '<a href="' + routeHref("pet-food.html") + '">' + tx("Pet Food Lineup", "Lini Produk DAZZLE") + '</a>' +
        '<a href="' + routeHref("brochure.html") + '">' + tx("Brochure &amp; Catalogue", "Brosur &amp; Katalog") + '</a>' +
        '<a href="' + routeHref("contact-us.html") + '">' + tx("Contact Us", "Hubungi Kami") + '</a>' +
      '</div>';

    document.body.insertAdjacentElement("afterbegin", hdr);

    var mobBtn = document.getElementById("dzp-mob-btn");
    var mobDrw = document.getElementById("dzp-mob-drawer");
    if (mobBtn && mobDrw) {
      mobBtn.addEventListener("click", function () {
        mobDrw.classList.toggle("is-open");
      });
    }
  }

  function buildFooter() {
    if (document.getElementById("dzp-footer")) return;
    var logoFtr = ASSETS.logoFooter || ASSETS.logoHeader || "./storage/img_0001.png";

    var ftr = document.createElement("footer");
    ftr.id = "dzp-footer";
    ftr.innerHTML =
      '<div class="dzp-ftr-inner">' +
        '<div>' +
          '<img class="dzp-ftr-logo" src="' + logoFtr + '" alt="DAZZLE Pet Food">' +
          '<p class="dzp-ftr-desc">' +
            tx(
              "Supplying healthier and safer products for the dazzling future of pets. Holistic &amp; functional pet nutrition formulated in Korea with naturally balanced nutrition, expert standards, and 3rd-generation probiotics.",
              "Menghadirkan nutrisi yang lebih sehat dan aman untuk masa depan hewan kesayangan yang gemilang. Nutrisi holistik &amp; fungsional dari Korea dengan gizi seimbang alami, standar ahli, dan probiotik generasi ke-3."
            ) +
          '</p>' +
          '<div class="dzp-ftr-badges">' +
            '<span class="dzp-ftr-badge">100% PORK FREE</span>' +
            '<span class="dzp-ftr-badge">NO ADDED SUGAR</span>' +
            '<span class="dzp-ftr-badge">3RD-GEN PROBIOTICS</span>' +
            '<span class="dzp-ftr-badge">BOSWELLIA + MSM</span>' +
          '</div>' +
        '</div>' +
        '<div class="dzp-ftr-col">' +
          '<h4>' + tx("Brand", "Tentang Brand") + '</h4>' +
          '<ul>' +
            '<li><a href="' + routeHref("index.html") + '">' + tx("Home", "Beranda") + '</a></li>' +
            '<li><a href="' + routeHref("introduction.html") + '">' + tx("About DAZZLE", "Tentang DAZZLE") + '</a></li>' +
            '<li><a href="' + routeHref("ceo-message.html") + '">' + tx("CEO Message", "Pesan CEO") + '</a></li>' +
            '<li><a href="' + routeHref("manufacturing-ingredients.html") + '">' + tx("Manufacturing &amp; Ingredients", "Manufaktur &amp; Bahan Baku") + '</a></li>' +
            '<li><a href="' + routeHref("brochure.html") + '">' + tx("Official Brochure", "Brosur Resmi") + '</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="dzp-ftr-col">' +
          '<h4>' + tx("DAZZLE Pet Food", "Produk DAZZLE") + '</h4>' +
          '<ul>' +
            '<li><a href="' + routeHref("product__dazzle-small-breed-dog-food.html") + '">' + tx("Dog Lamb &amp; Rice Small Breed (5mm)", "Dog Lamb &amp; Rice Ras Kecil (5mm)") + '</a></li>' +
            '<li><a href="' + routeHref("product__dazzle-lamb-rice-dog-food.html") + '">' + tx("Dog Lamb &amp; Rice All Stages (7mm)", "Dog Lamb &amp; Rice Semua Usia (7mm)") + '</a></li>' +
            '<li><a href="' + routeHref("product__dazzle-cat-chicken-salmon.html") + '">' + tx("Cat Chicken &amp; Salmon All Stages", "Cat Chicken &amp; Salmon Semua Usia") + '</a></li>' +
            '<li><a href="' + routeHref("product__soft-dog-food-dazzle-tear-stain.html") + '">' + tx("Soft Hand Cook — Tear Stains", "Soft Hand Cook — Tear Stains") + '</a></li>' +
            '<li><a href="' + routeHref("product__soft-dog-food-dazzle-bronchi.html") + '">' + tx("Soft Hand Cook — Bronchi", "Soft Hand Cook — Bronchi") + '</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="dzp-ftr-col">' +
          '<h4>' + tx("Inquiries", "Informasi &amp; Kontak") + '</h4>' +
          '<ul>' +
            '<li><a href="' + routeHref("contact-us.html") + '">' + tx("Customer &amp; Product Inquiry", "Pertanyaan Produk &amp; Kontak") + '</a></li>' +
            '<li><a href="' + routeHref("b2b-partnership.html") + '">' + tx("Distribution &amp; Partnership", "Distribusi &amp; Kemitraan") + '</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="dzp-ftr-bottom">' +
        '<span>© DAZZLE Pet Food. All Rights Reserved.</span>' +
        '<span>' + tx("Beyond science, it’s just DAZZLE.", "Beyond science, it’s just DAZZLE.") + '</span>' +
      '</div>';

    document.body.appendChild(ftr);
  }

  function ensureLightbox() {
    if (document.getElementById("dzp-lightbox")) return;
    var lb = document.createElement("div");
    lb.id = "dzp-lightbox";
    lb.innerHTML = '<img id="dzp-lightbox-img" src="" alt="DAZZLE Visual">';
    document.body.appendChild(lb);
    lb.addEventListener("click", function () {
      lb.classList.remove("is-open");
    });
  }

  function bindZoom(rootEl) {
    ensureLightbox();
    var scope = rootEl || document;
    var lb = document.getElementById("dzp-lightbox");
    var lbImg = document.getElementById("dzp-lightbox-img");
    scope.querySelectorAll("[data-dzp-zoom], [data-dzr-zoom], [data-dzk-zoom]").forEach(function (el) {
      if (el.getAttribute("data-dzp-bound") === "1") return;
      el.setAttribute("data-dzp-bound", "1");
      el.style.cursor = "zoom-in";
      el.addEventListener("click", function (ev) {
        var src = el.getAttribute("data-dzp-zoom") || el.getAttribute("data-dzr-zoom") || el.getAttribute("data-dzk-zoom") || el.getAttribute("src");
        if (src && lb && lbImg) {
          ev.preventDefault();
          lbImg.src = src;
          lb.classList.add("is-open");
        }
      });
    });
  }

  /* Runtime safeguard: removes any anchor or card pointing to non-DAZZLE brands */
  function scrubNonDazzleDom() {
    var badHrefRx = /(scarlett|foreveryoung|ca-korea|sistar-brands|pettech-solutions|dazzle-beauty|sismall\.id|sismii\.id|sistv\.id|sismarket\.id|edusis|sistar-medix|proposal\.sistarcompany)/i;
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.closest("#dzp-header") || a.closest("#dzp-footer")) return;
      var h = a.getAttribute("href") || "";
      if (badHrefRx.test(h)) {
        var card = a.closest("article, li, .dzr-brand-card, .dz-brand-card");
        if (card && !card.querySelector("#dzp-header")) {
          card.remove();
        } else {
          a.remove();
        }
      }
    });

    document.querySelectorAll("article, .card, .dz-card, li").forEach(function (node) {
      if (node.closest("#dzp-header") || node.closest("#dzp-footer")) return;
      var txt = (node.textContent || "").trim();
      if (txt.length > 0 && txt.length < 700 && FORBIDDEN_BRAND_RX.test(txt) && !/\bdazzle\b/i.test(txt)) {
        node.remove();
      }
    });
  }

  function initPureShell() {
    buildHeader();
    buildFooter();
    scrubNonDazzleDom();
    bindZoom(document);
    setTimeout(scrubNonDazzleDom, 250);
  }

  window.DZ_PURE = {
    assets: ASSETS,
    isId: isIdRoute,
    tx: tx,
    routeHref: routeHref,
    bindZoom: bindZoom,
    scrubNonDazzleDom: scrubNonDazzleDom
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPureShell);
  } else {
    initPureShell();
  }
})();