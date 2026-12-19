/* ==========================================================================
   sisPet Inc. Main Corporate Hub — 18-SKU Real Package & US ODM Gallery
   - Showcases all 6 Scarlett the Cat & 12 Forever-Young Dog studio packages
   - Click-to-Zoom Lightbox + Direct Deep-Links to Technical Datasheets & ODM
   - Auto-syncs with EN <-> ID language state & DOM re-renders
   ========================================================================== */
(function () {
  "use strict";

  var SKUS_18 = [
    /* Scarlett the Cat — 6 Feline SKUs */
    { code:"STC-01", sp:"cat", kb:"8.5mm", spec:"33% CP • Natural Fiber", en:"Worriless Hairball Care", id:"Kontrol Hairball & Cerna", img:"./scarlettthecat/storage/packages/stc-01.png", href:"./scarlettthecat/product__hairball-care.html", odm:"./scarlettthecat/manufacturing-facility.html" },
    { code:"STC-02", sp:"cat", kb:"8.0mm", spec:"34% CP • Salmon & Berry", en:"Radiant Skin & Coat", id:"Kilau Kulit & Bulu (Salmon)", img:"./scarlettthecat/storage/packages/stc-02.png", href:"./scarlettthecat/product__radiant-skin-coat.html", odm:"./scarlettthecat/manufacturing-facility.html" },
    { code:"STC-03", sp:"cat", kb:"8.0mm", spec:"33% CP • L-Theanine • pH", en:"No-Stress & Urinary Care", id:"Anti-Stres & Kemih pH", img:"./scarlettthecat/storage/packages/stc-03.png", href:"./scarlettthecat/product__no-stress-calming.html", odm:"./scarlettthecat/manufacturing-facility.html" },
    { code:"STC-04", sp:"cat", kb:"8.5mm", spec:"34% CP • 10% Low Fat", en:"Optimal Weight & Sterilized", id:"Berat Ideal & Kucing Steril", img:"./scarlettthecat/storage/packages/stc-04.png", href:"./scarlettthecat/product__indoor-healthy-weight.html", odm:"./scarlettthecat/manufacturing-facility.html" },
    { code:"STC-05", sp:"cat", kb:"6.0mm", spec:"36% CP • 18% Fat • DHA", en:"Solid Growth Kitten & Queen", id:"Pertumbuhan Kitten (6mm)", img:"./scarlettthecat/storage/packages/stc-05.png", href:"./scarlettthecat/product__kitten-solid-growth.html", odm:"./scarlettthecat/manufacturing-facility.html" },
    { code:"STC-06", sp:"cat", kb:"7.5mm", spec:"32% CP • 0.65% Low Phos", en:"Active Senior 7+ Vitality", id:"Vitalitas Kucing Senior 7+", img:"./scarlettthecat/storage/packages/stc-06.png", href:"./scarlettthecat/product__active-senior-longevity.html", odm:"./scarlettthecat/manufacturing-facility.html" },

    /* Forever-Young Dog — 12 Canine SKUs */
    { code:"FYD-01", sp:"dog", kb:"8.0mm", spec:"24% CP • Green Mussel", en:"Strong Joint & Patella Care", id:"Sendi & Patella Ras Kecil", img:"./foreveryoungdog/storage/packages/fyd-01.png", href:"./foreveryoungdog/product__strong-joint-care.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-02", sp:"dog", kb:"13mm",  spec:"24% CP • Large Jaw Joint", en:"Strong Joint — Large Bite", id:"Sendi Ras Besar (13mm)", img:"./foreveryoungdog/storage/packages/fyd-02.png", href:"./foreveryoungdog/product__strong-joint-large-bite.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-03", sp:"dog", kb:"8.0mm", spec:"24% CP • Salmon & Omega", en:"Radiant Skin & Coat", id:"Kulit & Bulu (Sea Buckthorn)", img:"./foreveryoungdog/storage/packages/fyd-03.png", href:"./foreveryoungdog/product__radiant-skin-coat.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-04", sp:"dog", kb:"8.0mm", spec:"24% CP • 3rd-Gen Synbiotic", en:"Healthy Gut & Microbiome", id:"Pencernaan & Sinbiotik", img:"./foreveryoungdog/storage/packages/fyd-04.png", href:"./foreveryoungdog/product__healthy-gut-microbiome.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-05", sp:"dog", kb:"8.0mm", spec:"23% CP • 7% Low Fat", en:"Optimal Weight & Metabolic", id:"Kontrol Berat (7% Lemak)", img:"./foreveryoungdog/storage/packages/fyd-05.png", href:"./foreveryoungdog/product__optimal-weight-fit.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-06", sp:"dog", kb:"8.0mm", spec:"23% CP • CoQ10 & Low Phos", en:"Active Aging 7+ Vitality", id:"Vitalitas Anjing Senior 7+", img:"./foreveryoungdog/storage/packages/fyd-06.png", href:"./foreveryoungdog/product__active-aging-senior.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-07", sp:"dog", kb:"8.0mm", spec:"24% CP • Korean Red Ginseng", en:"Robust Immune Defense", id:"Imun Ginseng Merah Korea", img:"./foreveryoungdog/storage/packages/fyd-07.png", href:"./foreveryoungdog/product__immune-defense-complex.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-08", sp:"dog", kb:"6.5mm", spec:"27% CP • Colostrum & DHA", en:"Solid Growth Puppy", id:"Pertumbuhan Puppy (6.5mm)", img:"./foreveryoungdog/storage/packages/fyd-08.png", href:"./foreveryoungdog/product__puppy-solid-growth.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-09", sp:"dog", kb:"7.5mm", spec:"24% CP • Lutein & Bilberry", en:"Sparkling Eye & Tear Care", id:"Mata Jernih & Noda Mata", img:"./foreveryoungdog/storage/packages/fyd-09.png", href:"./foreveryoungdog/product__bright-eye-tear-care.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-10", sp:"dog", kb:"8.0mm", spec:"23% CP • 6-in-1 Balance", en:"Total Wellbeing 6-in-1", id:"Total Wellbeing Harian", img:"./foreveryoungdog/storage/packages/fyd-10.png", href:"./foreveryoungdog/product__total-wellbeing-daily.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-11", sp:"dog", kb:"13mm",  spec:"23% CP • 6-in-1 Large Bite", en:"Total Wellbeing — Large Bite", id:"Total Wellbeing (13mm)", img:"./foreveryoungdog/storage/packages/fyd-11.png", href:"./foreveryoungdog/product__total-wellbeing-large-bite.html", odm:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"FYD-12", sp:"dog", kb:"8.5mm", spec:"25% CP • BCAA & Curcumin", en:"Active Mobility & Muscle+", id:"Mobilitas & Penguat Otot", img:"./foreveryoungdog/storage/packages/fyd-12.png", href:"./foreveryoungdog/product__active-mobility-plus.html", odm:"./foreveryoungdog/manufacturing-facility.html" }
  ];

  var ARCHETYPES_4 = [
    { code:"ARCHETYPE A", bench:"US Clinical Grid Benchmark", en:"Veterinary Clinical White", id:"Putih Klinis Veteriner", descEn:"Matte clinical white pouch with Swiss grid hierarchy, breed portrait, and condition color band—trusted by veterinary hospitals & Vet Corners.", descId:"Pouch putih matte bergaya klinis dengan tata letak presisi dan pita warna fungsional untuk klinik dokter hewan.", img:"./foreveryoungdog/storage/packages/fyd-01.png", href:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"ARCHETYPE B", bench:"US Clean-Label Pantry Benchmark", en:"Human-Grade Linen-Stone", id:"Linen-Stone Human-Grade", descEn:"Warm oatmeal-stone barrier bag showcasing whole fresh salmon, poultry, berries, and upfront '0% Meat-Meal' clean-label honesty.", descId:"Nuansa warna linen-stone hangat yang menonjolkan kesegaran bahan asli tanpa tepung meat-meal.", img:"./scarlettthecat/storage/packages/stc-02.png", href:"./scarlettthecat/manufacturing-facility.html" },
    { code:"ARCHETYPE C", bench:"US Architectural Label Benchmark", en:"Matte Dark & White Spec Label", id:"Matte Gelap & Label Putih", descEn:"Crisp white apothecary specification label centered on a deep matte charcoal pouch—highlighting Red Ginseng, CoQ10, and longevity metrics.", descId:"Label spesifikasi putih tegas di atas kemasan gelap matte untuk wibawa nutrisi kelas atas.", img:"./foreveryoungdog/storage/packages/fyd-07.png", href:"./foreveryoungdog/manufacturing-facility.html" },
    { code:"ARCHETYPE D", bench:"US Pro Specialist Benchmark", en:"Pro Slate-Navy & Kibble Gauge", id:"Pro Navy & Ukuran Kibble", descEn:"Authoritative slate-navy bag with brushed silver rules and actual-size kibble badges (6.0mm Micro Bite to 13.0mm Large Bite).", descId:"Kemasan slate-navy profesional dengan indikator ukuran kibble nyata (6.0mm hingga 13.0mm Large Bite).", img:"./foreveryoungdog/storage/packages/fyd-11.png", href:"./foreveryoungdog/manufacturing-facility.html" }
  ];

  var curTab = "all";
  var mounting = false;

  function curLang() {
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }
  function tx(en, id) { return curLang() === "id" ? (id || en) : en; }

  function ensureModal() {
    var m = document.getElementById("corp-pkg-lightbox");
    if (!m) {
      m = document.createElement("div");
      m.id = "corp-pkg-lightbox";
      m.innerHTML = '<img id="corp-lb-img" src="" alt="Package High-Res Zoom"><div class="lb-meta" id="corp-lb-meta"></div>';
      document.body.appendChild(m);
      m.addEventListener("click", function () { m.classList.remove("is-open"); });
    }
    return m;
  }

  function renderInnerHtml() {
    var tabs = [
      { id:"all",  en:"All 18 Packaged SKUs",          idTxt:"Semua 18 Kemasan SKU" },
      { id:"cat",  en:"Scarlett the Cat (6 Feline)",   idTxt:"Scarlett the Cat (6 Kucing)" },
      { id:"dog",  en:"Forever-Young Dog (12 Canine)", idTxt:"Forever-Young Dog (12 Anjing)" },
      { id:"size", en:"13mm Large & 6mm Micro Bites",  idTxt:"Kibble 13mm Besar & 6mm Mikro" },
      { id:"arch", en:"4 US ODM Packaging Systems",    idTxt:"4 Sistem Desain Kemasan ODM" }
    ].map(function (t) {
      return '<button type="button" class="c18-tab' + (curTab === t.id ? ' is-active' : '') + '" data-c18-tab="' + t.id + '">' + tx(t.en, t.idTxt) + '</button>';
    }).join("");

    var gridHtml = "";
    if (curTab === "arch") {
      var archCards = ARCHETYPES_4.map(function (a) {
        var title = tx(a.en, a.id);
        return (
          '<article class="c18-card">' +
            '<div>' +
              '<div class="c18-img-stage" data-c18-zoom="' + a.img + '" data-c18-cap="' + a.code + ' — ' + title + '">' +
                '<span class="c18-code-pill">' + a.code + '</span>' +
                '<img src="' + a.img + '" alt="' + title + '" loading="lazy">' +
                '<span class="c18-zoom-pill">🔍 Zoom</span>' +
              '</div>' +
              '<div class="c18-body">' +
                '<div>' +
                  '<div class="c18-spec" style="color:var(--corp-orange-dark);">' + a.bench + '</div>' +
                  '<a class="c18-title" style="font-size:16px;" href="' + a.href + '">' + title + '</a>' +
                  '<p style="font-size:12.6px;color:var(--corp-muted);line-height:1.55;margin:6px 0 10px;">' + tx(a.descEn, a.descId) + '</p>' +
                '</div>' +
                '<div class="c18-foot">' +
                  '<a href="' + a.href + '">🏭 ' + tx("Korean ODM Whitepaper →", "Panduan Pabrik ODM →") + '</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
      gridHtml = '<div class="c18-grid is-arch-4">' + archCards + '</div>';
    } else {
      var list = SKUS_18.filter(function (s) {
        if (curTab === "cat")  return s.sp === "cat";
        if (curTab === "dog")  return s.sp === "dog";
        if (curTab === "size") return (s.kb === "13mm" || s.kb === "6.0mm" || s.kb === "6.5mm" || s.kb === "7.5mm");
        return true;
      });
      var cards = list.map(function (s) {
        var title = tx(s.en, s.id);
        var bName = s.sp === "cat" ? "Scarlett the Cat" : "Forever-Young Dog";
        return (
          '<article class="c18-card">' +
            '<div>' +
              '<div class="c18-img-stage" data-c18-zoom="' + s.img + '" data-c18-cap="' + s.code + ' (' + bName + ') — ' + title + '">' +
                '<span class="c18-code-pill ' + (s.sp === "cat" ? "is-cat" : "is-dog") + '">' + s.code + '</span>' +
                '<span class="c18-kibble-pill">' + s.kb + '</span>' +
                '<img src="' + s.img + '" alt="' + s.code + ' ' + title + '" loading="lazy">' +
                '<span class="c18-zoom-pill">🔍</span>' +
              '</div>' +
              '<div class="c18-body">' +
                '<div>' +
                  '<a class="c18-title" href="' + s.href + '">' + title + '</a>' +
                  '<div class="c18-spec">' + s.spec + '</div>' +
                '</div>' +
                '<div class="c18-foot">' +
                  '<a href="' + s.href + '">' + tx("Datasheet →", "Spesifikasi →") + '</a>' +
                  '<a href="' + s.odm + '" style="color:#B45309;">ODM ↗</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("");
      gridHtml = '<div class="c18-grid">' + cards + '</div>';
    }

    return (
      '<div class="corp-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">' +
          '<div style="max-width:820px;">' +
            '<span class="corp-kicker is-orange">✦ 18 US-BENCHMARK STUDIO PACKAGES • KOREAN FMIS HUMAN-GRADE &amp; TURNKEY ODM</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px;">' +
              tx("Inspect All 18 Packaged Formulas — <em>Scarlett the Cat (6) &amp; Forever-Young Dog (12)</em>", "Tinjau 18 Kemasan Produk — <em>Scarlett the Cat (6) &amp; Forever-Young Dog (12)</em>") +
            '</h2>' +
            '<p class="corp-sec-desc">' +
              tx("Click any standing pouch to zoom full typography and specifications, open its veterinary datasheet, or commission your own private-label brand on this Korean HACCP &amp; ISO 9001 FMIS fresh-meat line via sisPet Inc.", "Klik kemasan mana pun untuk memperbesar detail cetak, membuka lembar teknis nutrisi, atau memproduksi merek eksklusif Anda sendiri (ODM) di pabrik daging segar FMIS Korea melalui sisPet Inc.") +
            '</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a class="corp-btn corp-btn-outline" href="./scarlettthecat/manufacturing-facility.html">🏭 ' + tx("Korean ODM Whitepaper ↗", "Panduan Pabrik ODM ↗") + '</a>' +
            '<a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("Custom Private-Label Korean ODM (18 Human-Grade Bases)") + '">' + tx("Start ODM / B2B Brief →", "Mulai Proyek ODM / B2B →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="c18-tabs">' + tabs + '</div>' +
        gridHtml +
      '</div>'
    );
  }

  function bindEvents(sec) {
    var modal = ensureModal();
    sec.querySelectorAll("[data-c18-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        curTab = btn.getAttribute("data-c18-tab") || "all";
        sec.innerHTML = renderInnerHtml();
        bindEvents(sec);
      });
    });
    sec.querySelectorAll("[data-c18-zoom]").forEach(function (el) {
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        document.getElementById("corp-lb-img").src = el.getAttribute("data-c18-zoom");
        document.getElementById("corp-lb-meta").textContent = (el.getAttribute("data-c18-cap") || "") + "  •  Click anywhere to close";
        modal.classList.add("is-open");
      });
    });
  }

  function mountIfNeeded() {
    if (mounting) return;
    var pg = document.body.getAttribute("data-corp-page") || "home";
    if (pg !== "home" && pg !== "brands" && pg !== "partnership" && pg !== "solutions") return;
    var app = document.getElementById("corp-app");
    if (!app || app.children.length === 0) return;
    if (document.getElementById("corp-18sku-showcase")) return;

    mounting = true;
    var sec = document.createElement("section");
    sec.id = "corp-18sku-showcase";
    sec.innerHTML = renderInnerHtml();

    var anchor = document.getElementById("live-korean-portals");
    if (anchor) {
      anchor.insertAdjacentElement("afterend", sec);
    } else if (app.children.length >= 2) {
      app.children[1].insertAdjacentElement("afterend", sec);
    } else {
      app.appendChild(sec);
    }
    bindEvents(sec);
    mounting = false;
  }

  function initObserver() {
    mountIfNeeded();
    var app = document.getElementById("corp-app");
    if (app && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (!mounting && !document.getElementById("corp-18sku-showcase")) {
          setTimeout(mountIfNeeded, 20);
        }
      });
      obs.observe(app, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initObserver);
  } else {
    initObserver();
  }
})();