/* ==========================================================================
   DAZZLE × sisPet Inc. (*sc- sistar company) — Stabilized Single Header & Footer
   - ZERO auto-redirects (never changes window.location on page load)
   - Restores Flatsome lazy-load (data-src / data-bg) & data-animate hidden images
   - Runtime broken-image fallback shield so no broken icon ever renders
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_DISP = "081 394 411 002";
  var WA_MAIN_INTL = "6281394411002";
  var WA_SUB_DISP  = "0857-2218-1825";
  var WA_SUB_INTL  = "6285722181825";
  var EMAIL        = "sispet@sistarcompany.com";
  var PT_URL       = "https://sistarcompany.com/pt-sistar-indonesia/";
  var FAIR_URL     = "https://proposal.sistarcompany.com/sistar-fair/";

  /* Runtime Image Error Fallback Shield */
  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && !t.getAttribute("data-dz-fallback")) {
      t.setAttribute("data-dz-fallback", "1");
      t.src = "./storage/stage01/s1-01-hero-clinical-duo.jpg";
    }
  }, true);

  var rawSeg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html");
  if (rawSeg === "dazzle" || rawSeg === "") rawSeg = "index.html";
  if (rawSeg.indexOf(".html") === -1) rawSeg = rawSeg + ".html";

  var isId = (rawSeg.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  var baseFile = isId ? rawSeg.replace(/^id__/, "") : rawSeg;
  if (!baseFile || baseFile === "dazzle.html") baseFile = "index.html";

  function tx(en, id) { return isId ? id : en; }
  function route(file) { return isId ? ("./id__" + file) : ("./" + file); }
  function waUrl(intl, msg) { return "https://wa.me/" + intl + "?text=" + encodeURIComponent(msg); }

  function detectActiveTab() {
    if (baseFile === "index.html") return "overview";
    if (baseFile.indexOf("vision") !== -1 || baseFile.indexOf("about") !== -1 || baseFile.indexOf("ceo-message") !== -1 || baseFile.indexOf("introduction") !== -1 || baseFile.indexOf("auto-draft") !== -1) return "vision";
    if (baseFile.indexOf("pet-food") !== -1) return "science";
    if (baseFile.indexOf("manufacturing") !== -1) return "facility";
    if (baseFile.indexOf("shop") !== -1 || baseFile.indexOf("product") === 0 || baseFile.indexOf("brochure") !== -1) return "formulas";
    if (baseFile.indexOf("b2b") !== -1 || baseFile.indexOf("contact") !== -1) return "b2b";
    return "overview";
  }

  function restoreOriginalImagesAndLinks() {
    document.body.classList.add("dz-clinical-upgraded");

    var mainEl = document.querySelector("main") || document.getElementById("main") || document.body;

    /* 1. Un-lazyload all original Flatsome images & background banners inside <main> */
    mainEl.querySelectorAll("img").forEach(function (img) {
      var realSrc = img.getAttribute("data-src") || img.getAttribute("data-lazy-src");
      if (realSrc && (img.src.indexOf("data:image") === 0 || !img.getAttribute("src"))) {
        img.setAttribute("src", realSrc);
      }
      var realSet = img.getAttribute("data-srcset") || img.getAttribute("data-lazy-srcset");
      if (realSet && !img.getAttribute("srcset")) {
        img.setAttribute("srcset", realSet);
      }
      img.classList.remove("lazy-load");
      img.style.opacity = "1";
    });

    mainEl.querySelectorAll("[data-bg]").forEach(function (bgEl) {
      var bgUrl = bgEl.getAttribute("data-bg");
      if (bgUrl) bgEl.style.backgroundImage = "url('" + bgUrl + "')";
      bgEl.classList.remove("lazy-load");
    });

    /* 2. Repair legacy external dazzlepetfood.com / auto-draft / beauty links non-destructively */
    mainEl.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (h.indexOf("auto-draft") !== -1) {
        a.setAttribute("href", route("ceo-message.html"));
      } else if (h.indexOf("beauty") !== -1) {
        a.setAttribute("href", route("shop.html"));
      } else if (h.indexOf("?add-to-cart=") !== -1 || h === "#cart") {
        a.setAttribute("href", route("contact-us.html"));
      } else if (h.indexOf("https://dazzlepetfood.com") === 0) {
        a.setAttribute("href", route("shop.html"));
      }
    });
  }

  function mountShell() {
    restoreOriginalImagesAndLinks();
    var active = detectActiveTab();
    var enHref = "./" + baseFile;
    var idHref = "./id__" + baseFile;
    var b2bMsg = tx(
      "Hello PT. SISTAR Indonesia (sisPet B2B Desk), we would like to request the DAZZLE B2B Distribution & 70g Trial Box Offer Sheet.",
      "Halo PT. SISTAR Indonesia (sisPet B2B Desk), kami ingin meminta informasi kemitraan B2B & paket sampel 70g DAZZLE."
    );

    ["dz-clean-header", "dz-clean-drawer", "dz-clean-footer", "dz-wa-float"].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var hdr = document.createElement("header");
    hdr.id = "dz-clean-header";
    hdr.innerHTML =
      '<div class="dz-corp-strip"><div class="dz-corp-inner">' +
        '<div class="dz-corp-left">' +
          '<span class="dz-corp-pill">' + tx("SAJO DONGAONE KOREA × INDONESIA B2B", "SAJO DONGAONE KOREA × B2B INDONESIA") + '</span>' +
          '<a href="../index.html">sisPet Inc., *sc- sistar company</a>' +
          '<span style="opacity:0.4;">|</span>' +
          '<a href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a>' +
        '</div>' +
        '<div class="dz-corp-right">' +
          '<a href="../scarlettthecat/index.html">Scarlett the Cat ↗</a>' +
          '<a href="../foreveryoungdog/index.html">Forever-Young Dog ↗</a>' +
          '<a href="../ca-korea/index.html">CA KOREA ↗</a>' +
          '<a href="' + FAIR_URL + '" target="_blank" rel="noopener" style="color:#F3DCAA;">★ SISTAR Fair ↗</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="dz-nav-bar">' +
        '<div class="dz-brand-id">' +
          '<div class="dz-brand-row">' +
            '<a class="dz-brand-word" href="' + route("index.html") + '">DAZZLE</a>' +
            '<a class="dz-brand-tag" href="../index.html">sisPet B2B</a>' +
          '</div>' +
          '<div class="dz-brand-sub">' +
            tx("Official Importer: ", "Importir Resmi: ") +
            '<a href="' + PT_URL + '" target="_blank" rel="noopener">PT. SISTAR Indonesia</a> • 100% Pork-Free' +
          '</div>' +
        '</div>' +

        '<nav class="dz-primary-nav" aria-label="Primary Navigation">' +
          '<a href="' + route("index.html") + '"' + (active === "overview" ? ' class="is-active"' : '') + '>' + tx("Overview", "Ikhtisar") + '</a>' +
          '<a href="' + route("vision-mission.html") + '"' + (active === "vision" ? ' class="is-active"' : '') + '>' + tx("Brand & Vision", "Visi Merek") + '</a>' +
          '<a href="' + route("pet-food.html") + '"' + (active === "science" ? ' class="is-active"' : '') + '>' + tx("Nutrition Science", "Sains Nutrisi") + '</a>' +
          '<a href="' + route("manufacturing-ingredients.html") + '"' + (active === "facility" ? ' class="is-active"' : '') + '>' + tx("SAJO Facility", "Fasilitas SAJO") + '</a>' +
          '<a href="' + route("shop.html") + '"' + (active === "formulas" ? ' class="is-active"' : '') + '>' + tx("Formulas (5)", "Formula (5)") + '</a>' +
          '<a href="' + route("b2b-partnership.html") + '"' + (active === "b2b" ? ' class="is-active"' : '') + '>' + tx("B2B & RPF", "Kemitraan B2B") + '</a>' +
        '</nav>' +

        '<div class="dz-hdr-tools">' +
          '<div class="dz-lang-switch">' +
            '<a href="' + enHref + '"' + (!isId ? ' class="is-active"' : '') + '>EN</a>' +
            '<a href="' + idHref + '"' + (isId ? ' class="is-active"' : '') + '>ID</a>' +
          '</div>' +
          '<a class="dz-cta-inquiry" href="' + route("contact-us.html") + '">' + tx("Inquiry Desk →", "Meja B2B →") + '</a>' +
          '<button type="button" class="dz-mob-toggle" id="dz-mob-btn" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("nav");
    drw.id = "dz-clean-drawer";
    drw.innerHTML =
      '<a href="' + route("index.html") + '"><span>' + tx("Overview", "Ikhtisar") + '</span><span>→</span></a>' +
      '<a href="' + route("vision-mission.html") + '"><span>' + tx("Brand & Vision", "Visi Merek") + '</span><span>→</span></a>' +
      '<a href="' + route("pet-food.html") + '"><span>' + tx("Nutrition Science", "Sains Nutrisi") + '</span><span>→</span></a>' +
      '<a href="' + route("manufacturing-ingredients.html") + '"><span>' + tx("SAJO Facility & QC", "Fasilitas SAJO & QC") + '</span><span>→</span></a>' +
      '<a href="' + route("shop.html") + '"><span>' + tx("Formulas (5 Lines)", "5 Lini Formula") + '</span><span>→</span></a>' +
      '<a href="' + route("b2b-partnership.html") + '"><span>' + tx("B2B Partnership & RPF", "Kemitraan B2B & RPF") + '</span><span>→</span></a>' +
      '<a href="' + route("contact-us.html") + '" style="color:var(--dz-accent);"><span>' + tx("Smart SKU Inquiry Desk", "Formulir Permintaan SKU B2B") + '</span><span>→</span></a>';
    hdr.insertAdjacentElement("afterend", drw);

    document.getElementById("dz-mob-btn").addEventListener("click", function () {
      var open = drw.classList.toggle("is-open");
      this.textContent = open ? "✕" : "☰";
    });

    var ftr = document.createElement("footer");
    ftr.id = "dz-clean-footer";
    ftr.innerHTML =
      '<div class="dz-ftr-grid">' +
        '<div>' +
          '<div class="dz-ftr-title">DAZZLE × sisPet Inc.</div>' +
          '<div class="dz-ftr-sub">*sc- sistar company • PT. SISTAR Indonesia</div>' +
          '<p style="font-size:13.8px;line-height:1.78;color:#B8C7BF;margin:0 0 14px;">' +
            tx(
              "Korean functional pet nutrition manufactured at SAJO DONGAONE Dangjin Plant (100% Pork-Free, 3rd-Gen Synbiotics, Boswellia + MSM, NO AIR-HOLE barrier packaging). Officially imported & distributed in Indonesia by PT. SISTAR Indonesia under a Zero Public Price B2B policy.",
              "Nutrisi fungsional hewan peliharaan Korea dari pabrik SAJO DONGAONE Dangjin (100% Bebas Babi, Sinbiotik Generasi ke-3, Boswellia + MSM, kemasan NO AIR-HOLE). Diimpor & didistribusikan secara resmi di Indonesia oleh PT. SISTAR Indonesia dengan kebijakan harga khusus mitra B2B."
            ) +
          '</p>' +
        '</div>' +
        '<div>' +
          '<h4>' + tx("5 Core Formulas", "5 Formula Utama") + '</h4>' +
          '<ul class="dz-ftr-links">' +
            '<li><a href="' + route("product__dazzle-small-breed-dog-food.html") + '">Dog Small Breed Lamb &amp; Rice (5mm)</a></li>' +
            '<li><a href="' + route("product__dazzle-lamb-rice-dog-food.html") + '">Dog All-Stage Lamb &amp; Rice (7mm)</a></li>' +
            '<li><a href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">Cat Chicken &amp; Salmon (32% CP FLUTD)</a></li>' +
            '<li><a href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">2nd-Gen Soft — Tear Stains (18% Moist)</a></li>' +
            '<li><a href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '">2nd-Gen Soft — Bronchi (Korean Pear)</a></li>' +
            '<li><a href="' + route("brochure.html") + '">' + tx("Technical Digital Brochure", "Brosur Teknis Digital") + '</a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>' + tx("Navigation", "Navigasi") + '</h4>' +
          '<ul class="dz-ftr-links">' +
            '<li><a href="' + route("index.html") + '">' + tx("Overview", "Ikhtisar") + '</a></li>' +
            '<li><a href="' + route("vision-mission.html") + '">' + tx("Brand & Vision", "Visi & Misi") + '</a></li>' +
            '<li><a href="' + route("pet-food.html") + '">' + tx("Nutrition Science", "Sains Nutrisi") + '</a></li>' +
            '<li><a href="' + route("manufacturing-ingredients.html") + '">' + tx("SAJO Facility & COA", "Fasilitas SAJO & COA") + '</a></li>' +
            '<li><a href="' + route("b2b-partnership.html") + '">' + tx("B2B & Fresh-Batch RPF", "Kemitraan B2B & RPF") + '</a></li>' +
            '<li><a href="' + FAIR_URL + '" target="_blank" rel="noopener" style="color:#F3DCAA;">★ SISTAR Fair B2B Program ↗</a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>' + tx("Indonesia Official B2B Desk", "Meja Resmi B2B Indonesia") + '</h4>' +
          '<p style="font-size:13.8px;color:#FFFFFF;margin:0 0 10px;"><strong>PT. SISTAR Indonesia</strong><br><span style="color:#B8C7BF;font-size:13px;">No. 3 Jl. Setrasari Kulon 1, Bandung, Indonesia</span></p>' +
          '<p style="margin:0 0 8px;font-size:13.8px;"><a href="' + waUrl(WA_MAIN_INTL, b2bMsg) + '" target="_blank" rel="noopener" style="color:#86EFAC;font-weight:800;text-decoration:none;">💬 WhatsApp B2B Desk: ' + WA_MAIN_DISP + '</a></p>' +
          '<p style="margin:0 0 8px;font-size:13.2px;"><a href="' + waUrl(WA_SUB_INTL, b2bMsg) + '" target="_blank" rel="noopener" style="color:#BBF7D0;text-decoration:none;">💬 WhatsApp Support 2: ' + WA_SUB_DISP + '</a></p>' +
          '<p style="margin:0;font-size:13.8px;"><a href="mailto:' + EMAIL + '" style="color:#F3DCAA;font-weight:700;text-decoration:none;">✉ ' + EMAIL + '</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="dz-ftr-bottom">' +
        '<span>DAZZLE® is manufactured by SAJO DONGAONE (Korea). Officially Imported &amp; Distributed in Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company).</span>' +
        '<span>© 2026 sisPet Inc. &amp; PT. SISTAR Indonesia. Zero Public Price B2B Portal.</span>' +
      '</div>';
    document.body.appendChild(ftr);

    var waFloat = document.createElement("div");
    waFloat.id = "dz-wa-float";
    waFloat.innerHTML = '<a class="dz-wa-fab" href="' + waUrl(WA_MAIN_INTL, b2bMsg) + '" target="_blank" rel="noopener">💬 ' + tx("WhatsApp B2B Desk", "Meja B2B WhatsApp") + '</a>';
    document.body.appendChild(waFloat);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountShell);
  } else {
    mountShell();
  }
})();