/* ==========================================================================
   sisPet Animal healthCare (*SC- sistarcompany) — Unified Single Shell JS
   Single Source of Truth (SSOT) for Header, Footer, Contact, EN/ID & CTAs
   ========================================================================== */
(function () {
  "use strict";

  var SISPET_CONFIG = {
    company: "PT. SISTAR Indonesia",
    division: "sisPet Animal healthCare",
    parentGroup: "*SC- sistarcompany",
    email: "sispet@sistarcompany.com",
    whatsapp1: { display: "0857-2218-1825", intl: "6285722181825" },
    whatsapp2: { display: "081 394 411 002", intl: "6281394411002" },
    idPrefix: "id__",
    urls: {
      dazzle: "https://sispet.sistarcompany.com/dazzle",
      sispet: "https://sispet.sistarcompany.com",
      sistar: "https://sistarcompany.com"
    },
    socials: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
      tiktok: "#"
    },
    pages: {
      home: "index.html",
      intro: "introduction.html",
      vision: "vision-mission.html",
      ingredients: "manufacturing-ingredients.html",
      petfood: "pet-food.html",
      shop: "shop.html",
      dogDry: "product-category__dry-food__for-dogs.html",
      catDry: "product-category__dry-food__for-cats.html",
      softDog: "product-category__soft-food-gen-2.html",
      brochure: "brochure.html",
      contact: "contact-us.html"
    },
    existingIdFiles: ["id__auto-draft.html","id__contact-us.html","id__dazzle-beauty.html","id__index.html","id__introduction.html","id__manufacturing-ingredients.html","id__pet-food.html","id__product__dazzle-lamb-rice-dog-food.html","id__product__dazzle-small-breed-dog-food.html","id__product__dry-food-cat-dazzle-all-life-stages.html","id__product__soft-dog-food-dazzle-tear-stain.html","id__product__soft-dog-food-lamb-rice-all-life-stages.html","id__product-category__dry-food.html","id__product-category__dry-food__for-cats.html","id__product-category__dry-food__for-dogs.html","id__product-category__for-cats.html","id__product-category__for-dogs.html","id__product-category__soft-food-gen-2.html","id__product-category__soft-food-gen-2__for-dogs-soft-food-gen-2.html","id__shop.html","id__vision-mission.html"]
  };

  window.SISPET_CONFIG = SISPET_CONFIG;

  var I18N = {
    en: {
      subBrand: "Animal healthCare | PT. SISTAR Indonesia",
      navHome: "Home",
      navAbout: "About Dazzle",
      navIntro: "Brand Story & PREMIX",
      navVision: "Vision & Mission",
      navIngred: "Ingredients & HACCP",
      navProducts: "Pet Food",
      navAllProducts: "All Imported Pet Food",
      navDogDry: "Dry Food — For Dogs",
      navCatDry: "Dry Food — For Cats",
      navSoftDog: "Soft Food (2nd-Gen)",
      navBrochure: "Brochure",
      navContact: "Contact",
      btnB2B: "B2B / Partner Inquiry",
      stripBadge: "Indonesia Official Importer",
      stripText: "DAZZLE 100% Korean Premium Pet Food — Officially Imported & Distributed by PT. SISTAR Indonesia (sisPet Animal healthCare)",
      stripBtnCatalog: "View Full Lineup",
      stripBtnBrochure: "Digital Brochure",
      stripBtnWa: "B2B WhatsApp Desk",
      pdpEyebrow: "Official Indonesia Distribution • PT. SISTAR Indonesia",
      pdpTitle: "Interested in Stocking or Purchasing This Product?",
      pdpDesc: "We supply veterinary clinics, pet shops, grooming salons, and regional resellers across Indonesia. Pet owners may also inquire for authorized retail availability.",
      pdpWaBtn: "WhatsApp Inquiry (B2B / Product Info)",
      pdpBrochureBtn: "View Dazzle Brochure",
      pdpMailBtn: "Email sisPet Desk",
      consultEyebrow: "PT. SISTAR Indonesia • sisPet Animal healthCare",
      consultTitle: "B2B Partnership & Product Consultation Desk",
      consultDesc: "Connect directly with our Indonesia Pet Healthcare team via WhatsApp or Email for wholesale pricing, reseller onboarding, clinic supply, and product specifications.",
      ftrDesc: "Official Importer & B2B Distribution Hub for DAZZLE Korean Premium Pet Nutrition in Indonesia. Dedicated to veterinary clinics, pet shops, salons, and pet lovers nationwide.",
      ftrColProducts: "Dazzle Pet Food",
      ftrColEcosystem: "*SC Web Ecosystem",
      ftrColContact: "Contact Indonesia Desk",
      ftrLegal: "© 2026 PT. SISTAR Indonesia | sisPet Animal healthCare (*SC- sistarcompany). All Rights Reserved.",
      ftrTrademark: "DAZZLE® Pet Food — Officially Imported & Distributed in Indonesia by PT. SISTAR Indonesia.",
      waFab: "WhatsApp sisPet",
      waPopTitle: "sisPet Indonesia Desk",
      waPopSub: "PT. SISTAR Indonesia (B2B & Product Info)",
      waLine1Sub: "B2B Partnership & Wholesale",
      waLine2Sub: "Distribution & Customer Care",
      waPreMsg: "Hello PT. SISTAR Indonesia (sisPet), I would like to inquire about DAZZLE Pet Food in Indonesia."
    },
    id: {
      subBrand: "Animal healthCare | PT. SISTAR Indonesia",
      navHome: "Beranda",
      navAbout: "Tentang Dazzle",
      navIntro: "Kisah Brand & PREMIX",
      navVision: "Visi & Misi",
      navIngred: "Bahan Baku & HACCP",
      navProducts: "Produk Pakan",
      navAllProducts: "Semua Produk Pet Food",
      navDogDry: "Dry Food — Anjing",
      navCatDry: "Dry Food — Kucing",
      navSoftDog: "Soft Food (Generasi ke-2)",
      navBrochure: "Brosur",
      navContact: "Kontak",
      btnB2B: "Kemitraan B2B",
      stripBadge: "Importir Resmi Indonesia",
      stripText: "DAZZLE 100% Pakan Hewan Premium Korea — Diimpor & Didistribusikan secara Resmi oleh PT. SISTAR Indonesia (sisPet Animal healthCare)",
      stripBtnCatalog: "Lihat Katalog",
      stripBtnBrochure: "Brosur Digital",
      stripBtnWa: "WhatsApp B2B",
      pdpEyebrow: "Distribusi Resmi Indonesia • PT. SISTAR Indonesia",
      pdpTitle: "Tertarik Menjadi Mitra Reseller atau Membeli Produk Ini?",
      pdpDesc: "Kami melayani klinik hewan, pet shop, salon grooming, dan distributor di seluruh Indonesia. Pemilik hewan peliharaan juga dapat menghubungi kami untuk informasi produk.",
      pdpWaBtn: "Tanya via WhatsApp (B2B / Info Produk)",
      pdpBrochureBtn: "Buka Brosur Dazzle",
      pdpMailBtn: "Email Tim sisPet",
      consultEyebrow: "PT. SISTAR Indonesia • sisPet Animal healthCare",
      consultTitle: "Layanan Kemitraan B2B & Konsultasi Produk",
      consultDesc: "Hubungi langsung tim sisPet Animal healthCare kami melalui WhatsApp atau Email untuk penawaran grosir/reseller, suplai klinik, dan informasi nutrisi produk.",
      ftrDesc: "Importir Resmi & Pusat Distribusi B2B Nutrisi Hewan Premium Korea DAZZLE di Indonesia. Melayani klinik hewan, pet shop, salon grooming, dan pecinta hewan di seluruh Indonesia.",
      ftrColProducts: "Produk Dazzle",
      ftrColEcosystem: "Ekosistem *SC",
      ftrColContact: "Kontak Resmi Indonesia",
      ftrLegal: "© 2026 PT. SISTAR Indonesia | sisPet Animal healthCare (*SC- sistarcompany). Hak Cipta Dilindungi.",
      ftrTrademark: "DAZZLE® Pet Food — Diimpor & Didistribusikan secara Resmi di Indonesia oleh PT. SISTAR Indonesia.",
      waFab: "WhatsApp sisPet",
      waPopTitle: "Layanan sisPet Indonesia",
      waPopSub: "PT. SISTAR Indonesia (B2B & Info Produk)",
      waLine1Sub: "Kemitraan B2B & Grosir",
      waLine2Sub: "Distribusi & Layanan Pelanggan",
      waPreMsg: "Halo PT. SISTAR Indonesia (sisPet), saya ingin bertanya mengenai produk DAZZLE Pet Food di Indonesia."
    }
  };

  var idPrefix = SISPET_CONFIG.idPrefix;
  var pathname = window.location.pathname || "";
  var inDazzleFolder = pathname.indexOf("/dazzle") !== -1;
  var basePrefix = inDazzleFolder ? "./" : "/dazzle/";
  var currentFile = pathname.split("/").pop() || "index.html";
  if (currentFile === "" || currentFile === "dazzle") currentFile = "index.html";

  var urlParams = new URLSearchParams(window.location.search);
  var isId = currentFile.indexOf(idPrefix) === 0 || urlParams.get("lang") === "id";
  var lang = isId ? "id" : "en";
  var t = I18N[lang];

  function hasIdFile(enFile) {
    var candidate = idPrefix + enFile;
    return SISPET_CONFIG.existingIdFiles.indexOf(candidate) !== -1;
  }

  function pageHref(enFile) {
    if (isId) {
      if (hasIdFile(enFile)) return basePrefix + idPrefix + enFile;
      return basePrefix + enFile + "?lang=id";
    }
    return basePrefix + enFile;
  }

  function getBaseEnFile(file) {
    if (file.indexOf(idPrefix) === 0) return file.substring(idPrefix.length);
    return file;
  }

  function switchLanguage(targetLang) {
    if (!inDazzleFolder) {
      window.location.href = targetLang === "id" ? "/dazzle/" + idPrefix + "index.html" : "/dazzle/index.html";
      return;
    }
    var baseEn = getBaseEnFile(currentFile);
    if (targetLang === "id") {
      if (hasIdFile(baseEn)) {
        window.location.href = "./" + idPrefix + baseEn;
      } else {
        window.location.href = "./" + baseEn + "?lang=id";
      }
    } else {
      window.location.href = "./" + baseEn;
    }
  }

  function waUrl(intlNum, customText) {
    var msg = encodeURIComponent(customText || t.waPreMsg);
    return "https://wa.me/" + intlNum + "?text=" + msg;
  }

  function removeLegacyShells() {
    var oldIds = ["sispet-topbar", "sispet-shell-bar", "sispet-header", "sispet-footer"];
    oldIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
    document.querySelectorAll(".sispet-shell, .sispet-topbar").forEach(function (el) {
      el.remove();
    });
  }

  function renderHeader() {
    if (document.getElementById("sispet-unified-header")) return;
    var baseEn = getBaseEnFile(currentFile);
    var p = SISPET_CONFIG.pages;

    var isHome = baseEn === "index.html";
    var isAbout = [p.intro, p.vision, p.ingredients, p.petfood].indexOf(baseEn) !== -1;
    var isProd = baseEn === p.shop || baseEn.indexOf("product") === 0;
    var isBrochure = baseEn === p.brochure;
    var isContact = baseEn === p.contact;

    var header = document.createElement("div");
    header.id = "sispet-unified-header";
    header.innerHTML =
      '<div class="sp-hdr-inner">' +
        '<div class="sp-brand-group">' +
          '<a class="sp-brand-main" href="' + pageHref(p.home) + '">' +
            '<span class="sp-brand-title">' +
              '<span><span class="sp-sis">sis</span>Pet</span>' +
              '<span class="sp-divider">/</span>' +
              '<span class="sp-dazzle-tag">DAZZLE</span>' +
            '</span>' +
            '<span class="sp-brand-sub">' + t.subBrand + '</span>' +
          '</a>' +
          '<a class="sp-parent-chip" href="' + SISPET_CONFIG.urls.sistar + '" target="_blank" rel="noopener">*SC- sistarcompany</a>' +
        '</div>' +

        '<nav class="sp-nav" aria-label="Main Navigation">' +
          '<div class="sp-nav-item">' +
            '<a class="sp-nav-link' + (isHome ? " is-active" : "") + '" href="' + pageHref(p.home) + '">' + t.navHome + '</a>' +
          '</div>' +
          '<div class="sp-nav-item">' +
            '<a class="sp-nav-link' + (isAbout ? " is-active" : "") + '" href="' + pageHref(p.intro) + '">' + t.navAbout + ' <span class="sp-caret">▾</span></a>' +
            '<div class="sp-dropdown">' +
              '<a href="' + pageHref(p.intro) + '">' + t.navIntro + '</a>' +
              '<a href="' + pageHref(p.vision) + '">' + t.navVision + '</a>' +
              '<a href="' + pageHref(p.ingredients) + '">' + t.navIngred + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="sp-nav-item">' +
            '<a class="sp-nav-link' + (isProd ? " is-active" : "") + '" href="' + pageHref(p.shop) + '">' + t.navProducts + ' <span class="sp-caret">▾</span></a>' +
            '<div class="sp-dropdown">' +
              '<a href="' + pageHref(p.shop) + '">' + t.navAllProducts + '</a>' +
              '<a href="' + pageHref(p.dogDry) + '">' + t.navDogDry + '</a>' +
              '<a href="' + pageHref(p.catDry) + '">' + t.navCatDry + '</a>' +
              '<a href="' + pageHref(p.softDog) + '">' + t.navSoftDog + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="sp-nav-item">' +
            '<a class="sp-nav-link' + (isBrochure ? " is-active" : "") + '" href="' + pageHref(p.brochure) + '">' + t.navBrochure + '</a>' +
          '</div>' +
          '<div class="sp-nav-item">' +
            '<a class="sp-nav-link' + (isContact ? " is-active" : "") + '" href="' + pageHref(p.contact) + '">' + t.navContact + '</a>' +
          '</div>' +
        '</nav>' +

        '<div class="sp-actions">' +
          '<a class="sp-btn-b2b" href="' + pageHref(p.contact) + '">' + t.btnB2B + '</a>' +
          '<div class="sp-lang-switch" role="group" aria-label="Language Switch">' +
            '<button type="button" class="sp-lang-btn' + (!isId ? " is-active" : "") + '" data-lang="en">EN</button>' +
            '<button type="button" class="sp-lang-btn' + (isId ? " is-active" : "") + '" data-lang="id">ID</button>' +
          '</div>' +
          '<button type="button" class="sp-mobile-toggle" id="sp-mob-btn" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(header, document.body.firstChild);

    var drawer = document.createElement("div");
    drawer.id = "sispet-mobile-drawer";
    drawer.innerHTML =
      '<div class="sp-mob-links">' +
        '<a href="' + pageHref(p.home) + '">' + t.navHome + '</a>' +
        '<a href="' + pageHref(p.intro) + '">' + t.navAbout + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.intro) + '">• ' + t.navIntro + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.vision) + '">• ' + t.navVision + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.ingredients) + '">• ' + t.navIngred + '</a>' +
        '<a href="' + pageHref(p.shop) + '">' + t.navAllProducts + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.dogDry) + '">• ' + t.navDogDry + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.catDry) + '">• ' + t.navCatDry + '</a>' +
        '<a class="sp-mob-sub" href="' + pageHref(p.softDog) + '">• ' + t.navSoftDog + '</a>' +
        '<a href="' + pageHref(p.brochure) + '">' + t.navBrochure + '</a>' +
        '<a href="' + pageHref(p.contact) + '">' + t.navContact + ' (' + t.btnB2B + ')</a>' +
      '</div>' +
      '<div class="sp-mob-meta">' +
        '<strong>' + SISPET_CONFIG.company + '</strong><br>' +
        SISPET_CONFIG.division + ', ' + SISPET_CONFIG.parentGroup + '<br><br>' +
        'WhatsApp 1: <a href="' + waUrl(SISPET_CONFIG.whatsapp1.intl) + '" style="color:#86efac;" target="_blank" rel="noopener">' + SISPET_CONFIG.whatsapp1.display + '</a><br>' +
        'WhatsApp 2: <a href="' + waUrl(SISPET_CONFIG.whatsapp2.intl) + '" style="color:#86efac;" target="_blank" rel="noopener">' + SISPET_CONFIG.whatsapp2.display + '</a><br>' +
        'Email: <a href="mailto:' + SISPET_CONFIG.email + '" style="color:#fdba74;">' + SISPET_CONFIG.email + '</a><br><br>' +
        '<a href="' + SISPET_CONFIG.urls.sispet + '" style="color:#93c5fd;">sispet.sistarcompany.com</a> &nbsp;|&nbsp; ' +
        '<a href="' + SISPET_CONFIG.urls.sistar + '" style="color:#93c5fd;" target="_blank" rel="noopener">sistarcompany.com</a>' +
      '</div>';

    header.insertAdjacentElement("afterend", drawer);

    header.querySelectorAll(".sp-lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-lang");
        if ((target === "id" && !isId) || (target === "en" && isId)) {
          switchLanguage(target);
        }
      });
    });

    var mobBtn = document.getElementById("sp-mob-btn");
    if (mobBtn) {
      mobBtn.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        mobBtn.textContent = open ? "✕" : "☰";
      });
    }
  }

  function renderHomeStrip() {
    var baseEn = getBaseEnFile(currentFile);
    if (!inDazzleFolder || baseEn !== "index.html") return;
    if (document.getElementById("sispet-b2b-hero-strip")) return;

    var p = SISPET_CONFIG.pages;
    var strip = document.createElement("div");
    strip.id = "sispet-b2b-hero-strip";
    strip.innerHTML =
      '<div class="sp-strip-inner">' +
        '<div class="sp-strip-text">' +
          '<span class="sp-strip-badge">' + t.stripBadge + '</span>' +
          '<span>' + t.stripText + '</span>' +
        '</div>' +
        '<div class="sp-strip-ctas">' +
          '<a class="sp-strip-btn-primary" href="' + pageHref(p.shop) + '">' + t.stripBtnCatalog + '</a>' +
          '<a class="sp-strip-btn-primary" href="' + pageHref(p.brochure) + '">' + t.stripBtnBrochure + '</a>' +
          '<a class="sp-strip-btn-wa" href="' + waUrl(SISPET_CONFIG.whatsapp1.intl) + '" target="_blank" rel="noopener">' + t.stripBtnWa + '</a>' +
        '</div>' +
      '</div>';

    var mainEl = document.getElementById("wrapper") || document.getElementById("main") || document.body;
    if (mainEl === document.body) {
      var drawer = document.getElementById("sispet-mobile-drawer");
      if (drawer) drawer.insertAdjacentElement("afterend", strip);
    } else {
      mainEl.insertBefore(strip, mainEl.firstChild);
    }
  }

  function repairInternalLinks() {
    var p = SISPET_CONFIG.pages;
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.closest("#sispet-unified-header") || a.closest("#sispet-unified-footer") || a.closest("#sispet-wa-widget")) {
        return;
      }
      var href = a.getAttribute("href") || "";
      var lower = href.toLowerCase();

      if (lower.indexOf("dazzle-beauty") !== -1 || lower.indexOf("auto-draft") !== -1) {
        a.setAttribute("href", pageHref(p.shop));
        return;
      }

      if (lower.indexOf("dazzlepetfood.com") !== -1) {
        if (lower.indexOf("contact") !== -1) a.setAttribute("href", pageHref(p.contact));
        else if (lower.indexOf("manufacturing") !== -1 || lower.indexOf("ingredient") !== -1) a.setAttribute("href", pageHref(p.ingredients));
        else if (lower.indexOf("vision") !== -1) a.setAttribute("href", pageHref(p.vision));
        else if (lower.indexOf("intro") !== -1 || lower.indexOf("about") !== -1) a.setAttribute("href", pageHref(p.intro));
        else if (lower.indexOf("soft-food") !== -1) a.setAttribute("href", pageHref(p.softDog));
        else if (lower.indexOf("for-cats") !== -1) a.setAttribute("href", pageHref(p.catDry));
        else if (lower.indexOf("for-dogs") !== -1) a.setAttribute("href", pageHref(p.dogDry));
        else a.setAttribute("href", pageHref(p.shop));
      }
    });
  }

  function enhanceProductAndForms() {
    var p = SISPET_CONFIG.pages;
    var baseEn = getBaseEnFile(currentFile);

    document.querySelectorAll(".wpcf7").forEach(function (wpcf7) {
      var card = document.createElement("div");
      card.className = "sispet-consult-card";
      card.innerHTML =
        '<div class="sp-card-eyebrow">' + t.consultEyebrow + '</div>' +
        '<h3 class="sp-card-title">' + t.consultTitle + '</h3>' +
        '<p class="sp-card-desc">' + t.consultDesc + '</p>' +
        '<div class="sp-card-btns">' +
          '<a class="sp-cta-wa" href="' + waUrl(SISPET_CONFIG.whatsapp1.intl) + '" target="_blank" rel="noopener">WhatsApp 1: ' + SISPET_CONFIG.whatsapp1.display + '</a>' +
          '<a class="sp-cta-wa" href="' + waUrl(SISPET_CONFIG.whatsapp2.intl) + '" target="_blank" rel="noopener">WhatsApp 2: ' + SISPET_CONFIG.whatsapp2.display + '</a>' +
          '<a class="sp-cta-sec" href="' + pageHref(p.contact) + '">' + t.btnB2B + '</a>' +
          '<a class="sp-cta-mail" href="mailto:' + SISPET_CONFIG.email + '">' + SISPET_CONFIG.email + '</a>' +
        '</div>';
      wpcf7.replaceWith(card);
    });

    if ((baseEn.indexOf("product_") === 0 || baseEn.indexOf("product__") === 0) && !document.querySelector(".sispet-pdp-cta-box")) {
      var prodSummary = document.querySelector(".product-info.summary, .summary.entry-summary, .product-main .product-info");
      if (prodSummary) {
        var h1 = document.querySelector("h1.product-title, h1.entry-title, h1");
        var prodName = h1 ? h1.textContent.trim() : "DAZZLE Pet Food";
        var prodMsg = (isId
          ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan info B2B / produk untuk: "
          : "Hello PT. SISTAR Indonesia (sisPet), I would like B2B / product information regarding: ") + prodName;

        var box = document.createElement("div");
        box.className = "sispet-pdp-cta-box";
        box.innerHTML =
          '<div class="sp-card-eyebrow">' + t.pdpEyebrow + '</div>' +
          '<h3 class="sp-card-title">' + t.pdpTitle + '</h3>' +
          '<p class="sp-card-desc">' + t.pdpDesc + '</p>' +
          '<div class="sp-card-btns">' +
            '<a class="sp-cta-wa" href="' + waUrl(SISPET_CONFIG.whatsapp1.intl, prodMsg) + '" target="_blank" rel="noopener">' + t.pdpWaBtn + '</a>' +
            '<a class="sp-cta-sec" href="' + pageHref(p.brochure) + '">' + t.pdpBrochureBtn + '</a>' +
            '<a class="sp-cta-mail" href="mailto:' + SISPET_CONFIG.email + '?subject=' + encodeURIComponent("DAZZLE Inquiry: " + prodName) + '">' + t.pdpMailBtn + '</a>' +
          '</div>';
        prodSummary.appendChild(box);
      }
    }
  }

  function renderFooter() {
    if (document.getElementById("sispet-unified-footer")) return;
    var p = SISPET_CONFIG.pages;
    var s = SISPET_CONFIG.socials;

    var footer = document.createElement("footer");
    footer.id = "sispet-unified-footer";
    footer.innerHTML =
      '<div class="sp-ftr-grid">' +
        '<div class="sp-ftr-col">' +
          '<div class="sp-ftr-brand"><span>sis</span>Pet Animal healthCare</div>' +
          '<div class="sp-ftr-entity">' + SISPET_CONFIG.company + ' &nbsp;|&nbsp; ' + SISPET_CONFIG.parentGroup + '</div>' +
          '<p class="sp-ftr-desc">' + t.ftrDesc + '</p>' +
          '<div class="sp-ftr-socials">' +
            '<a href="' + s.instagram + '" target="_blank" rel="noopener" title="Instagram">IG</a>' +
            '<a href="' + s.facebook + '" target="_blank" rel="noopener" title="Facebook">FB</a>' +
            '<a href="' + s.youtube + '" target="_blank" rel="noopener" title="YouTube">YT</a>' +
            '<a href="' + s.tiktok + '" target="_blank" rel="noopener" title="TikTok">TT</a>' +
          '</div>' +
        '</div>' +

        '<div class="sp-ftr-col">' +
          '<h4>' + t.ftrColProducts + '</h4>' +
          '<ul class="sp-ftr-list">' +
            '<li><a href="' + pageHref(p.shop) + '">' + t.navAllProducts + '</a></li>' +
            '<li><a href="' + pageHref(p.dogDry) + '">' + t.navDogDry + '</a></li>' +
            '<li><a href="' + pageHref(p.catDry) + '">' + t.navCatDry + '</a></li>' +
            '<li><a href="' + pageHref(p.softDog) + '">' + t.navSoftDog + '</a></li>' +
            '<li><a href="' + pageHref(p.ingredients) + '">' + t.navIngred + '</a></li>' +
            '<li><a href="' + pageHref(p.brochure) + '">' + t.navBrochure + '</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="sp-ftr-col">' +
          '<h4>' + t.ftrColEcosystem + '</h4>' +
          '<ul class="sp-ftr-list">' +
            '<li><a href="' + SISPET_CONFIG.urls.dazzle + '">sispet.sistarcompany.com/dazzle</a></li>' +
            '<li><a href="' + SISPET_CONFIG.urls.sispet + '">sispet.sistarcompany.com</a></li>' +
            '<li><a href="' + SISPET_CONFIG.urls.sistar + '" target="_blank" rel="noopener">sistarcompany.com (*SC)</a></li>' +
            '<li><a href="' + pageHref(p.contact) + '">' + t.btnB2B + '</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="sp-ftr-col">' +
          '<h4>' + t.ftrColContact + '</h4>' +
          '<div class="sp-ftr-contact-item">' +
            '<strong>Official Entity</strong>' +
            SISPET_CONFIG.company + '<br>' + SISPET_CONFIG.division + ', ' + SISPET_CONFIG.parentGroup +
          '</div>' +
          '<div class="sp-ftr-contact-item">' +
            '<strong>WhatsApp Business</strong>' +
            '<a href="' + waUrl(SISPET_CONFIG.whatsapp1.intl) + '" target="_blank" rel="noopener">' + SISPET_CONFIG.whatsapp1.display + '</a><br>' +
            '<a href="' + waUrl(SISPET_CONFIG.whatsapp2.intl) + '" target="_blank" rel="noopener">' + SISPET_CONFIG.whatsapp2.display + '</a>' +
          '</div>' +
          '<div class="sp-ftr-contact-item">' +
            '<strong>Email</strong>' +
            '<a href="mailto:' + SISPET_CONFIG.email + '">' + SISPET_CONFIG.email + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sp-ftr-bottom">' +
        '<span>' + t.ftrLegal + '</span>' +
        '<span>' + t.ftrTrademark + '</span>' +
      '</div>';

    document.body.appendChild(footer);
  }

  function renderWaWidget() {
    if (document.getElementById("sispet-wa-widget")) return;
    var w = document.createElement("div");
    w.id = "sispet-wa-widget";
    w.innerHTML =
      '<div class="sp-wa-popover">' +
        '<div class="sp-wa-pop-hdr">' +
          '<strong>' + t.waPopTitle + '</strong>' +
          '<span>' + t.waPopSub + '</span>' +
        '</div>' +
        '<div class="sp-wa-pop-body">' +
          '<a class="sp-wa-line" href="' + waUrl(SISPET_CONFIG.whatsapp1.intl) + '" target="_blank" rel="noopener">' +
            '<div>' + SISPET_CONFIG.whatsapp1.display + '<small>' + t.waLine1Sub + '</small></div>' +
            '<span>Chat →</span>' +
          '</a>' +
          '<a class="sp-wa-line" href="' + waUrl(SISPET_CONFIG.whatsapp2.intl) + '" target="_blank" rel="noopener">' +
            '<div>' + SISPET_CONFIG.whatsapp2.display + '<small>' + t.waLine2Sub + '</small></div>' +
            '<span>Chat →</span>' +
          '</a>' +
          '<a class="sp-wa-mail-line" href="mailto:' + SISPET_CONFIG.email + '">✉ ' + SISPET_CONFIG.email + '</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="sp-wa-fab" id="sp-wa-fab-btn" aria-label="WhatsApp">' +
        '<span>💬</span><span class="sp-wa-text">' + t.waFab + '</span>' +
      '</button>';

    document.body.appendChild(w);

    var fab = document.getElementById("sp-wa-fab-btn");
    if (fab) {
      fab.addEventListener("click", function (e) {
        e.stopPropagation();
        w.classList.toggle("is-open");
      });
    }
    document.addEventListener("click", function (e) {
      if (!w.contains(e.target)) w.classList.remove("is-open");
    });
  }

  function applyIndonesianDictionaryIfNeeded() {
    if (!isId) return;
    function runDict(dict) {
      if (!dict || typeof dict !== "object") return;
      var root = document.getElementById("main") || document.getElementById("wrapper");
      if (!root) return;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      var node;
      while ((node = walker.nextNode())) {
        var raw = node.nodeValue;
        if (!raw) continue;
        var trimmed = raw.trim();
        if (trimmed.length > 1 && dict[trimmed]) {
          node.nodeValue = raw.replace(trimmed, dict[trimmed]);
        }
      }
    }

    var existingDict = window.__SISPET_ID_DICT__ || window.TRANSLATIONS_ID || window.translations_id;
    if (existingDict) {
      runDict(existingDict);
    } else if (!document.querySelector('script[src*="translations_id.js"]')) {
      var s = document.createElement("script");
      s.src = "/translations_id.js";
      s.onload = function () {
        runDict(window.__SISPET_ID_DICT__ || window.TRANSLATIONS_ID || window.translations_id);
      };
      document.head.appendChild(s);
    }
  }

  function init() {
    removeLegacyShells();
    renderHeader();
    renderHomeStrip();
    repairInternalLinks();
    enhanceProductAndForms();
    renderFooter();
    renderWaWidget();
    applyIndonesianDictionaryIfNeeded();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();