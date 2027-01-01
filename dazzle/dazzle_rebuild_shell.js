/* ==========================================================================
   DAZZLE Indonesia — Clean Global Header, Navigator (+Partnership) & Footer
   ========================================================================== */
(function () {
  "use strict";

  function detectActiveRoute() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html").toLowerCase();
    seg = seg.replace(/^id__/, "");
    if (!seg || seg === "dazzle") seg = "index.html";

    if (seg.indexOf("index") === 0) return "home";
    if (seg.indexOf("introduction") === 0 || seg.indexOf("manufacturing") === 0 || seg.indexOf("vision") === 0 || seg.indexOf("ceo") === 0 || seg.indexOf("sistar-brands") === 0 || seg.indexOf("pettech") === 0) return "about";
    if (seg.indexOf("pet-food") === 0 || seg.indexOf("dazzle-beauty") === 0) return "science";
    if (seg.indexOf("shop") === 0 || seg.indexOf("product") === 0 || seg.indexOf("brochure") === 0) return "products";
    if (seg.indexOf("reviews") === 0 || seg.indexOf("media-gallery") === 0) return "reviews";
    if (seg.indexOf("b2b") === 0) return "partnership";
    if (seg.indexOf("contact") === 0) return "contact";
    return "home";
  }

  function renderGlobalShell() {
    if (!window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;
    var cur = DZR.getLang();
    var act = detectActiveRoute();
    var ctx = window.DAZZLE_ORIGINAL_CONTEXT || {};
    var logoSrc = ctx.headerLogo || "./storage/dazzle_logo_header.png";

    ["dzr-global-header", "dzr-mobile-drawer", "dzr-global-footer", "dzr-wa-concierge"].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var waConsumer = DZR.waLink(tx(
      "Halo DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin berkonsultasi mengenai produk DAZZLE untuk hewan peliharaan saya.",
      "Hello DAZZLE Indonesia (PT. SISTAR Indonesia), I would like guidance on DAZZLE nutrition for my pet."
    ));
    var waPartner = DZR.waLink(tx(
      "Halo PT. SISTAR Indonesia (Partnership Desk), kami tertarik menjalin kemitraan resmi DAZZLE.",
      "Hello PT. SISTAR Indonesia (Partnership Desk), we would like to inquire about official DAZZLE Partnership."
    ));

    var hdr = document.createElement("header");
    hdr.id = "dzr-global-header";
    hdr.innerHTML =
      '<div class="dzr-topbar"><div class="dzr-topbar-inner">' +
        '<div class="dzr-top-left">' +
          '<a class="dzr-sis-inline" href="' + cfg.domains.sispet + '"><span class="s-or">sis</span><span class="s-bl">Pet</span></a>' +
        '</div>' +
        '<div class="dzr-top-right">' +
          '<a href="' + cfg.domains.ptSistar + '" target="_blank" rel="noopener">PT. SISTAR Indonesia</a>' +
          '<a href="' + cfg.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="dzr-navbar">' +
        '<a class="dzr-logo-link" href="./index.html" aria-label="DAZZLE Home">' +
          '<img class="dzr-logo-img" src="' + logoSrc + '" alt="DAZZLE">' +
        '</a>' +

        '<nav class="dzr-gnb" aria-label="Main Navigation">' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "home" ? " is-active" : "") + '" href="./index.html">' + tx("Beranda", "Home") + '</a></div>' +

          '<div class="dzr-nav-item has-dropdown">' +
            '<a class="dzr-nav-link' + (act === "about" ? " is-active" : "") + '" href="./introduction.html">' + tx("Tentang Kami", "About Us") + '</a>' +
            '<div class="dzr-dropdown" role="menu">' +
              '<a class="dzr-dd-link" href="./introduction.html">' + tx("Cerita &amp; Filosofi DAZZLE", "Brand Introduction") + '</a>' +
              '<a class="dzr-dd-link" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas Bahan", "Facility &amp; Ingredients") + '</a>' +
              '<a class="dzr-dd-link" href="./vision-mission.html">' + tx("Visi, Misi &amp; Ekosistem", "Vision &amp; Ecosystem") + '</a>' +
              '<a class="dzr-dd-link" href="./ceo-message.html">' + tx("Pesan CEO", "CEO Message") + '</a>' +
              '<a class="dzr-dd-link" href="./sistar-brands.html">' + tx("Keluarga Brand sisPet", "sisPet Family Brands") + '</a>' +
              '<a class="dzr-dd-link" href="./pettech-solutions.html">' + tx("Solusi Veteriner &amp; Pet-Tech", "Vet &amp; Pet-Tech Solutions") + '</a>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "science" ? " is-active" : "") + '" href="./pet-food.html">' + tx("Nutrisi", "Pet Food") + '</a></div>' +

          '<div class="dzr-nav-item has-dropdown">' +
            '<a class="dzr-nav-link' + (act === "products" ? " is-active" : "") + '" href="./shop.html">' + tx("Produk", "Products") + '</a>' +
            '<div class="dzr-dropdown" role="menu">' +
              '<a class="dzr-dd-link" href="./shop.html">' + tx("Semua Produk DAZZLE", "All DAZZLE Products") + '</a>' +
              '<a class="dzr-dd-link" href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed — Lamb &amp; Rice</a>' +
              '<a class="dzr-dd-link" href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage — Lamb &amp; Rice</a>' +
              '<a class="dzr-dd-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat All-Stage — Chicken &amp; Salmon</a>' +
              '<a class="dzr-dd-link" href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Dog Food — Tear Stains</a>' +
              '<a class="dzr-dd-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Dog Food — Bronchi</a>' +
              '<a class="dzr-dd-link" href="./brochure.html">' + tx("Brosur Nutrisi", "Digital Brochure") + '</a>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "reviews" ? " is-active" : "") + '" href="./reviews-community.html">' + tx("Ulasan", "Reviews") + '</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "partnership" ? " is-active" : "") + '" href="./b2b-partnership.html">Partnership</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "contact" ? " is-active" : "") + '" href="./contact-us.html">' + tx("Kontak", "Contact") + '</a></div>' +
        '</nav>' +

        '<div class="dzr-hdr-controls">' +
          '<div class="dzr-lang-pill" role="group" aria-label="Language">' +
            '<button type="button" class="dzr-lang-btn' + (cur === "id" ? " is-active" : "") + '" data-dzr-lang-btn="id">ID</button>' +
            '<button type="button" class="dzr-lang-btn' + (cur === "en" ? " is-active" : "") + '" data-dzr-lang-btn="en">EN</button>' +
          '</div>' +
          '<button type="button" class="dzr-mob-btn" id="dzr-mob-toggle" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("nav");
    drw.id = "dzr-mobile-drawer";
    drw.innerHTML =
      '<div class="dzr-mob-list">' +
        '<a href="./index.html">' + tx("Beranda", "Home") + '</a>' +
        '<a href="./introduction.html">' + tx("Tentang Kami", "About Us") + '</a>' +
        '<a class="is-sub" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas Bahan", "Facility &amp; Ingredients") + '</a>' +
        '<a class="is-sub" href="./vision-mission.html">' + tx("Visi, Misi &amp; Ekosistem", "Vision &amp; Ecosystem") + '</a>' +
        '<a class="is-sub" href="./ceo-message.html">' + tx("Pesan CEO", "CEO Message") + '</a>' +
        '<a class="is-sub" href="./sistar-brands.html">' + tx("Keluarga Brand sisPet", "sisPet Family Brands") + '</a>' +
        '<a class="is-sub" href="./pettech-solutions.html">' + tx("Solusi Veteriner &amp; Pet-Tech", "Vet &amp; Pet-Tech Solutions") + '</a>' +
        '<a href="./pet-food.html">' + tx("Nutrisi", "Pet Food") + '</a>' +
        '<a href="./shop.html">' + tx("Produk", "Products") + '</a>' +
        '<a class="is-sub" href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed (5mm)</a>' +
        '<a class="is-sub" href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage (7mm)</a>' +
        '<a class="is-sub" href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat Chicken &amp; Salmon</a>' +
        '<a class="is-sub" href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Tear Stains</a>' +
        '<a class="is-sub" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Bronchi</a>' +
        '<a href="./reviews-community.html">' + tx("Ulasan", "Reviews") + '</a>' +
        '<a href="./b2b-partnership.html">Partnership</a>' +
        '<a href="./contact-us.html">' + tx("Kontak", "Contact") + '</a>' +
      '</div>';
    hdr.insertAdjacentElement("afterend", drw);

    var mobBtn = document.getElementById("dzr-mob-toggle");
    if (mobBtn) {
      mobBtn.addEventListener("click", function () {
        var open = drw.classList.toggle("is-open");
        mobBtn.textContent = open ? "✕" : "☰";
      });
    }

    var ftr = document.createElement("footer");
    ftr.id = "dzr-global-footer";
    ftr.innerHTML =
      '<div class="dzr-ftr-grid">' +
        '<div class="dzr-ftr-col">' +
          '<img src="' + logoSrc + '" alt="DAZZLE" style="height:32px;width:auto;margin-bottom:14px;display:block;">' +
          '<p style="font-size:13.8px;line-height:1.78;color:#4B5563;margin:0;">' +
            tx(
              "Nutrisi fungsional anjing dan kucing dari fasilitas ruang bersih HACCP Korea Selatan. Dikelola dan didistribusikan secara resmi di Indonesia oleh PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company).",
              "Functional dog and cat nutrition crafted in South Korean HACCP cleanroom facilities. Officially imported and stewarded in Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company)."
            ) +
          '</p>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("Produk DAZZLE", "Products") + '</h4>' +
          '<ul class="dzr-ftr-links">' +
            '<li><a href="./shop.html">' + tx("Semua Produk", "All Products") + '</a></li>' +
            '<li><a href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed (5mm)</a></li>' +
            '<li><a href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage (7mm)</a></li>' +
            '<li><a href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat Chicken &amp; Salmon</a></li>' +
            '<li><a href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Dog Food — Tear Stains</a></li>' +
            '<li><a href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Dog Food — Bronchi</a></li>' +
            '<li><a href="./brochure.html">' + tx("Brosur Nutrisi", "Digital Brochure") + '</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("Tentang &amp; Sains", "About &amp; Science") + '</h4>' +
          '<ul class="dzr-ftr-links">' +
            '<li><a href="./introduction.html">' + tx("Cerita DAZZLE", "Brand Introduction") + '</a></li>' +
            '<li><a href="./pet-food.html">' + tx("Nutrisi &amp; Sains", "Pet Food Science") + '</a></li>' +
            '<li><a href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas", "Facility &amp; Quality") + '</a></li>' +
            '<li><a href="./reviews-community.html">' + tx("Ulasan Konsumen", "Customer Reviews") + '</a></li>' +
            '<li><a href="./vision-mission.html">' + tx("Visi &amp; Ekosistem sisPet", "Vision &amp; sisPet Ecosystem") + '</a></li>' +
            '<li><a href="./sistar-brands.html">' + tx("Keluarga Brand sisPet", "sisPet Family Brands") + '</a></li>' +
            '<li><a href="./b2b-partnership.html">Partnership</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("Kontak Resmi", "Official Contact") + '</h4>' +
          '<ul class="dzr-ftr-links">' +
            '<li><strong style="color:#111827;">PT. SISTAR Indonesia</strong></li>' +
            '<li style="font-size:13px;">' + cfg.addressId + '</li>' +
            '<li><a href="' + waConsumer + '" target="_blank" rel="noopener">WhatsApp: ' + cfg.waMain.display + '</a></li>' +
            '<li><a href="mailto:' + cfg.email + '">' + cfg.email + '</a></li>' +
            '<li><a href="./b2b-partnership.html">Partnership</a> · <a href="./contact-us.html">' + tx("Kontak", "Contact") + '</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +

      '<div class="dzr-ftr-bottom">' +
        '<span>© 2026 sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia.</span>' +
        '<span><a href="' + cfg.domains.sispet + '" style="color:#6B7280;text-decoration:none;">sispet.sistarcompany.com</a></span>' +
      '</div>';

    document.body.appendChild(ftr);

    var waBox = document.createElement("div");
    waBox.id = "dzr-wa-concierge";
    waBox.innerHTML =
      '<div class="dzr-wa-pop">' +
        '<div class="dzr-wa-hdr">' +
          '<strong>DAZZLE Indonesia</strong>' +
          '<span>PT. SISTAR Indonesia</span>' +
        '</div>' +
        '<div class="dzr-wa-body">' +
          '<a class="dzr-wa-item" href="' + waConsumer + '" target="_blank" rel="noopener">' +
            '<strong>' + tx("Konsultasi Pemilik Hewan", "Pet Parent Nutrition Care") + '</strong>' +
            '<small>WhatsApp ' + cfg.waMain.display + '</small>' +
          '</a>' +
          '<a class="dzr-wa-item" href="' + waPartner + '" target="_blank" rel="noopener">' +
            '<strong>Partnership</strong>' +
            '<small>' + tx("Pet Shop, Klinik, Salon &amp; Distributor", "Pet Shop, Vet Clinic, Salon &amp; Distributor") + '</small>' +
          '</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="dzr-wa-fab" id="dzr-wa-trigger">WhatsApp</button>';

    document.body.appendChild(waBox);

    var waTrig = document.getElementById("dzr-wa-trigger");
    if (waTrig) {
      waTrig.addEventListener("click", function (ev) {
        ev.stopPropagation();
        waBox.classList.toggle("is-open");
      });
    }
    document.addEventListener("click", function (ev) {
      if (waBox && !waBox.contains(ev.target)) {
        waBox.classList.remove("is-open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderGlobalShell();
      if (window.DZR) DZR.onLangChange(renderGlobalShell);
    });
  } else {
    renderGlobalShell();
    if (window.DZR) DZR.onLangChange(renderGlobalShell);
  }
})();