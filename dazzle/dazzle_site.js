/* ==========================================================================
   DAZZLE Pet Food — Complete Brand & Product Showcase Engine (Green v5)
   - Default Indonesian (Ind) + Instant Top-Right Ind | En Toggle
   - Light Yellow-Green Header/Footer + Bright Green Titles + Exact Nav Logo & Favicon
   - Footer strictly: sistar company, sispet inc., pt. sistar indonesia, sispet@sistarcompany.com
   - 100% Content Coverage: 6 scraped pages + 14-page Catalogue PDF + All PPTX Slides + Videos + All DAZZLE Images
   ========================================================================== */
(function () {
  "use strict";

  var A = window.DAZZLE_ASSETS || {};
  var STORAGE_KEY = "dazzle_lang_v5";

  function getInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search || "").get("lang");
      if (q === "en" || q === "id") return q;
      var s = window.localStorage.getItem(STORAGE_KEY);
      if (s === "en" || s === "id") return s;
    } catch (_) {}
    return "id";
  }

  var lang = getInitialLang();
  function tx(idStr, enStr) { return lang === "en" ? (enStr || idStr) : idStr; }
  function setLang(l) {
    lang = (l === "en") ? "en" : "id";
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    document.documentElement.setAttribute("lang", lang);
    renderAll();
  }
  function pageId() { return document.body.getAttribute("data-dz-page") || "home"; }

  function uniq(arr) {
    var out = [], seen = {};
    (arr || []).forEach(function (u) {
      if (u && typeof u === "string" && !seen[u]) { seen[u] = 1; out.push(u); }
    });
    return out;
  }
  function scrapedImgs(k) { return (A.scraped && A.scraped[k] && A.scraped[k].images) ? A.scraped[k].images : []; }
  function scrapedTexts(k) { return (A.scraped && A.scraped[k] && A.scraped[k].texts) ? A.scraped[k].texts : []; }
  function customImgs(k) { return (A.extraPools && A.extraPools.custom && A.extraPools.custom[k]) ? A.extraPools.custom[k] : []; }
  function stage01Urls(filterMode) {
    return (A.stage01 || []).filter(function (it) {
      var n = (it.name || "").toLowerCase();
      var catOnly = /(7761|7763|7764|8275|8287|8288|cat|ocean)/.test(n) && !/kakaotalk/.test(n);
      var dogOnly = /(7762|7765|7766|8274|8289|8291|dog|lamb|bronchi|tear)/.test(n) && !/kakaotalk/.test(n);
      if (filterMode === "dog") return !catOnly;
      if (filterMode === "cat") return !dogOnly;
      return true;
    }).map(function (it) { return it.url; });
  }

  /* ---------------- HEADER & FOOTER ---------------- */
  function renderHeader() {
    var p = pageId();
    var logoHtml = A.logo
      ? '<img class="dz-logo-img" src="' + A.logo + '" alt="DAZZLE Pet Food">'
      : '<span class="dz-logo-fallback">DAZZLE</span>';

    return (
      '<header class="dz-header">' +
        '<div class="dz-utilbar">' +
          '<div class="dz-util-inner">' +
            '<a class="dz-sc-link" href="https://sistarcompany.com" target="_blank" rel="noopener">' +
              '<span>*sc</span> - sistarcompany' +
            '</a>' +
            '<div class="dz-lang-toggle" role="group" aria-label="Language">' +
              '<button type="button" class="dz-lang-btn' + (lang === "id" ? " is-active" : "") + '" data-set-lang="id">Ind</button>' +
              '<span class="dz-lang-sep">|</span>' +
              '<button type="button" class="dz-lang-btn' + (lang === "en" ? " is-active" : "") + '" data-set-lang="en">En</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dz-nav-inner">' +
          '<a class="dz-logo-link" href="./index.html" aria-label="DAZZLE Home">' + logoHtml + '</a>' +
          '<nav class="dz-nav" aria-label="Main Navigation">' +
            '<a class="dz-nav-link' + (p === "brand-story" ? " is-active" : "") + '" href="./brand-story.html">Brand Story</a>' +
            '<a class="dz-nav-link' + (p === "dazzle-dog" ? " is-active" : "") + '" href="./dazzle-dog.html">Dazzle Dog</a>' +
            '<a class="dz-nav-link' + (p === "dazzle-cat" ? " is-active" : "") + '" href="./dazzle-cat.html">Dazzle Cat</a>' +
            '<a class="dz-nav-link is-ext" href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sisPet Inc.</a>' +
          '</nav>' +
          '<button type="button" class="dz-mob-btn" id="dz-mob-toggle" aria-label="Menu">☰</button>' +
        '</div>' +
        '<div class="dz-mob-drawer" id="dz-mob-drawer">' +
          '<a href="./index.html">' + tx("Beranda DAZZLE", "DAZZLE Home") + '</a>' +
          '<a href="./brand-story.html">Brand Story</a>' +
          '<a href="./dazzle-dog.html">Dazzle Dog</a>' +
          '<a href="./dazzle-cat.html">Dazzle Cat</a>' +
          '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sisPet Inc. ↗</a>' +
        '</div>' +
      '</header>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="dz-footer">' +
        '<div class="dz-footer-inner">' +
          '<div class="dz-footer-links">' +
            '<a href="https://sistarcompany.com" target="_blank" rel="noopener">sistar company</a>' +
            '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sispet inc.</a>' +
            '<a href="https://sistarcompany.com/pt-sistar-indonesia" target="_blank" rel="noopener">pt. sistar indonesia</a>' +
          '</div>' +
          '<div class="dz-footer-mails">' +
            '<a href="mailto:sispet@sistarcompany.com">sispet@sistarcompany.com</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  /* ---------------- SHARED MEDIA COMPONENTS ---------------- */
  function buildStageGallery(images, stageId, altText) {
    var list = uniq(images);
    if (!list.length && A.packages && A.packages.familyLineup7) list = [A.packages.familyLineup7];
    var lead = list[0] || "";
    var thumbs = list.length > 1
      ? '<div class="dz-stage-thumbs">' + list.slice(0, 14).map(function (u, i) {
          return '<button type="button" class="dz-stage-tbtn' + (i === 0 ? " is-active" : "") + '" data-stage-target="' + stageId + '" data-stage-src="' + u + '"><img src="' + u + '" alt="' + altText + ' ' + (i + 1) + '" loading="lazy"></button>';
        }).join("") + '</div>'
      : "";
    return '<div class="dz-visual-stage"><img id="' + stageId + '" src="' + lead + '" data-dz-zoom="' + lead + '" alt="' + altText + '">' + thumbs + '</div>';
  }

  function renderVideosBlock() {
    var vids = A.videos || [];
    if (!vids.length) return "";
    return vids.map(function (v, idx) {
      var mediaHtml = v.kind === "youtube"
        ? '<iframe class="dz-yt-frame" src="' + v.url + '" title="DAZZLE Video" allowfullscreen loading="lazy"></iframe>'
        : '<video class="dz-video-player" src="' + v.url + '" controls playsinline preload="metadata"></video>';
      return (
        '<div class="dz-video-card"' + (idx > 0 ? ' style="margin-top:22px;"' : '') + '>' +
          '<div>' + mediaHtml + '</div>' +
          '<div>' +
            '<span class="dz-eyebrow">' + tx("VIDEO WAKTU MAKAN NYATA • KELEZATAN DAZZLE", "REAL MEALTIME VIDEO • DAZZLE PALATABILITY") + '</span>' +
            '<h3 style="font-size:24px;font-weight:800;margin:0 0 12px;color:#189A48;">' +
              tx("Tatapan Penuh Harap Menanti Hidangan DAZZLE Disajikan", "Eager Eyes Waiting Impatiently for DAZZLE Mealtime") +
            '</h3>' +
            '<p style="font-size:14.8px;color:#334155;margin:0 0 16px;line-height:1.74;">' +
              tx(
                "Rekaman nyata anjing kesayangan yang menanti penuh antusias saat kemasan DAZZLE diambil (“I know you love it!”). Berkat teknologi DAZZLE Premix yang memperkuat sinyal asam glutamat alami (rasa gurih umami lebih dalam dibandingkan perisa generik pasar) serta 99,15% lemak hewani segar murni, anjing maupun kucing pemilih langsung makan dengan lahap.",
                "Real footage of an eager companion waiting with pleading eyes as the DAZZLE bag is grabbed (“I know you love it!”). Powered by DAZZLE’s proprietary umami-amplifying premix (enhancing natural glutamic savoriness beyond generic market flavorings) and 99.15% pure fresh animal fat, even picky pets eat enthusiastically from the first bowl."
              ) +
            '</p>' +
            '<div class="dz-pills">' +
              '<span class="dz-pill is-green">4.9 / 5 ' + tx("KEPUASAN KONSUMEN", "CUSTOMER SATISFACTION") + '</span>' +
              '<span class="dz-pill is-green">92% ' + tx("PEMBELIAN ULANG", "REPURCHASE RATE") + '</span>' +
              '<span class="dz-pill">DAZZLE UMAMI AMPLIFIER</span>' +
              '<span class="dz-pill">99.15% ' + tx("LEMAK HEWANI MURNI", "PURE ANIMAL FAT") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function renderSlideDeckViewer(urls, deckLabel) {
    var list = uniq(urls);
    if (!list.length) return "";
    return (
      '<div class="dz-slide-grid">' +
        list.map(function (u, i) {
          return '<div class="dz-slide-card"><img src="' + u + '" data-dz-zoom="' + u + '" alt="' + deckLabel + ' ' + (i + 1) + '" loading="lazy"><div class="dz-slide-cap">' + deckLabel + ' #' + (i + 1) + ' (' + tx("Klik untuk perbesar", "Click to zoom") + ')</div></div>';
        }).join("") +
      '</div>'
    );
  }

  function renderImageGrid(urls, altPrefix) {
    var list = uniq(urls);
    if (!list.length) return "";
    return '<div class="dz-gal-grid">' + list.map(function (u, i) {
      return '<div class="dz-gal-box"><img src="' + u + '" data-dz-zoom="' + u + '" alt="' + altPrefix + ' ' + (i + 1) + '" loading="lazy"></div>';
    }).join("") + '</div>';
  }

  function renderKrInfographics(urls, label) {
    var list = uniq(urls);
    if (!list.length) return "";
    return (
      '<div style="margin-top:34px;">' +
        '<h3 style="font-size:21px;font-weight:800;color:#189A48;margin:0 0 14px;">' + label + '</h3>' +
        '<div class="dz-kr-grid">' +
          list.map(function (u, i) {
            return '<div class="dz-kr-card"><img src="' + u + '" data-dz-zoom="' + u + '" alt="' + label + ' ' + (i + 1) + '" loading="lazy"></div>';
          }).join("") +
        '</div>' +
      '</div>'
    );
  }

  /* ==========================================================================
     PAGE 1: index.html — Main Landing Page (dazzlepetfood.com + Video + All Home Assets)
     ========================================================================== */
  function renderHomePage() {
    var pkg = A.packages || {};
    var heroImgs = uniq(customImgs("home").concat([pkg.familyLineup7]).concat(scrapedImgs("home")));
    var dogPrev = scrapedImgs("dog-lamb-rice")[0] || pkg.dogLambBlend16 || pkg.familyLineup7;
    var catPrev = scrapedImgs("cat-chicken-salmon")[0] || pkg.catBlend16 || pkg.familyLineup7;
    var bsPrev  = scrapedImgs("introduction")[0] || (A.slides && A.slides.cataloguePdf && A.slides.cataloguePdf[0]) || pkg.dogSalmonOrg70;
    var homeArchive = uniq(customImgs("home").concat(scrapedImgs("home")).concat(stage01Urls("all")).concat((A.extraPools && A.extraPools.cleanV2) || []));

    return (
      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<div class="dz-hero-grid">' +
            '<div>' +
              '<span class="dz-eyebrow">' + tx("PAKAN HEWAN HOLISTIK &amp; FUNGSIONAL DARI KOREA SELATAN", "HOLISTIC &amp; FUNCTIONAL PET FOOD FROM SOUTH KOREA") + '</span>' +
              '<h1 class="dz-h1">' +
                tx("DAZZLE Pet Food — <span>Kesehatan &amp; Nutrisi Sejati</span> untuk Masa Depan Gemilang Hewan Kesayangan",
                   "DAZZLE Pet Food — <span>Premium Health &amp; Real Nutrition</span> for the Dazzling Future of Pets") +
              '</h1>' +
              '<div class="dz-quote-bar">“Beyond Science, It’s Just DAZZLE.” — “Supplying healthier and safer products for the dazzling future of pets”</div>' +
              '<p class="dz-lead">' +
                tx("Formula ilmiah DAZZLE menghadirkan kelezatan umami alami yang menggugah nafsu makan sekaligus menjaga kesehatan organ jangka panjang di setiap kemasan. Dikembangkan berdasarkan riset para ahli nutrisi di Korea Selatan—bahkan mendukung hewan pada masa pemulihan pasca-sakit—serta telah didistribusikan ke rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di Korea.",
                   "DAZZLE’s scientific formulas deliver savory natural umami palatability that stimulates appetite while supporting long-term organ health in every bag. Developed by nutrition specialists in South Korea—even supporting pets recovering from illness—and distributed to veterinary hospitals, dog training schools, and pet spas across Korea.") +
              '</p>' +
              '<div class="dz-btn-row">' +
                '<a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">Dazzle Dog →</a>' +
                '<a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">Dazzle Cat →</a>' +
                '<a class="dz-btn dz-btn-outline" href="./brand-story.html">Brand Story →</a>' +
              '</div>' +
              '<div class="dz-pills">' +
                '<span class="dz-pill is-green">PORK FREE</span>' +
                '<span class="dz-pill is-green">' + tx("TANPA TAMBAHAN GULA", "NO ADDED SUGAR") + '</span>' +
                '<span class="dz-pill">HUMAN-GRADE INGREDIENTS</span>' +
                '<span class="dz-pill">3RD-GEN SYNBIOTICS</span>' +
                '<span class="dz-pill">BOSWELLIA + MSM</span>' +
              '</div>' +
            '</div>' +
            buildStageGallery(heroImgs, "dz-home-stage", "DAZZLE Official Lineup") +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Berikan Nutrisi Sejati dengan DAZZLE untuk Kesehatan Nyata", "Give Real Nutrition with DAZZLE Pet Food for Real Health") + '</h2>' +
            '<p class="dz-sub">' + tx("Menggunakan bahan baku pilihan dan daging segar asli untuk menghadirkan protein berbasis hewani serta laut yang menggugah selera makan anjing dan kucing Anda.", "Using carefully selected ingredients and real meat to provide animal- and ocean-based proteins that stimulate your pet’s daily appetite.") + '</p>' +
          '</div>' +
          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + dogPrev + '" data-dz-zoom="' + dogPrev + '" alt="Dazzle Dog"></div><div class="dz-spec16-body"><span class="dz-card-kicker">DAZZLE DOG</span><h3>' + tx("Sajikan Hidangan Lezat untuk Anjing Anda", "Treat Your Dog to a Delicious Meal") + '</h3><p style="margin:0;font-size:14px;color:#334155;">' + tx("Dry Lamb &amp; Rice (Small Breed 5mm &amp; All Stages 7mm, CP 28%), Soft Hand Cook Fungsional (Bronchi &amp; Tear Stains, CP 23%), serta Lini Spesialisasi Organic 70% &amp; Blend 1,6kg (CP 26%–27%).", "Dry Lamb &amp; Rice (Small Breed 5mm &amp; All Stages 7mm, CP 28%), Soft Hand Cook (Bronchi &amp; Tear Stains, CP 23%), plus Specialty Organic 70% &amp; Blend 1.6kg (CP 26%–27%).") + '</p><a class="dz-btn dz-btn-primary" style="margin-top:auto;" href="./dazzle-dog.html">' + tx("Lihat Semua Dazzle Dog →", "Explore Dazzle Dog →") + '</a></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + catPrev + '" data-dz-zoom="' + catPrev + '" alt="Dazzle Cat"></div><div class="dz-spec16-body"><span class="dz-card-kicker">DAZZLE CAT</span><h3>' + tx("Sajikan Hidangan Lezat untuk Kucing Anda", "Treat Your Cat to a Delicious Meal") + '</h3><p style="margin:0;font-size:14px;color:#334155;">' + tx("Dry Cat Chicken &amp; Salmon kibble segitiga (CP 32%, 4.150 Kcal/kg, FLUTD &amp; Hairball) beserta Lini Spesialisasi Gluten-Free Ocean 70%, Animal 80% &amp; Blend 1,6kg (CP 31%–34%).", "Triangular Dry Cat Chicken &amp; Salmon (CP 32%, 4,150 Kcal/kg, FLUTD &amp; Hairball) plus Specialty Gluten-Free Ocean 70%, Animal 80% &amp; Blend 1.6kg (CP 31%–34%).") + '</p><a class="dz-btn dz-btn-primary" style="margin-top:auto;" href="./dazzle-cat.html">' + tx("Lihat Semua Dazzle Cat →", "Explore Dazzle Cat →") + '</a></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + bsPrev + '" data-dz-zoom="' + bsPrev + '" alt="Brand Story"></div><div class="dz-spec16-body"><span class="dz-card-kicker">BRAND STORY</span><h3>' + tx("Kisah Brand, Sains Klinis &amp; Slide Lengkap", "Brand Story, Clinical Science &amp; Full Slides") + '</h3><p style="margin:0;font-size:14px;color:#334155;">' + tx("3 Janji &amp; 6 Nilai Inti, tabel riset 14 perusahaan pakan, uji klinis Boswellia+MSM, Sinbiotik Gen-3, Slow Baking aw 0,65, Bebas Gula, serta seluruh slide katalog &amp; presentasi.", "3 Promises &amp; 6 Core Values, 14-brand flavoring study, Boswellia+MSM trials, 3rd-Gen Synbiotics, Slow Baking 0.65 aw, No Added Sugar, and complete catalogue &amp; presentation slides.") + '</p><a class="dz-btn dz-btn-outline" style="margin-top:auto;" href="./brand-story.html">' + tx("Buka Brand Story →", "Open Brand Story →") + '</a></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Tiga Janji DAZZLE pada Setiap Hidangan Hewan Kesayangan", "Three Promises from DAZZLE for Every Pet Meal") + '</h2>' +
            '<p class="dz-sub">' + tx("Komitmen nutrisi holistik DAZZLE dari seleksi daging segar hingga keseimbangan mikrobioma usus.", "DAZZLE’s foundational holistic promises from clean raw meat selection to gut microbiome resilience.") + '</p>' +
          '</div>' +
          '<div class="dz-grid-3">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">PROMISE 01</span><h3>' + tx("Nutrisi Seimbang Secara Alami", "Naturally Balanced Nutrition") + '</h3><p>' + tx("Menggunakan bahan Human-Grade dan daging asli (domba, ayam segar tanpa by-products, salmon) Bebas Babi tanpa pengisi kosong, diperkaya 99,15% lemak hewani murni serta vitamin A, B, C, D, E dari 9 sayur &amp; buah.", "Crafted with Human-Grade raw materials and Pork-Free real meats (lamb, by-product-free fresh chicken, salmon) with zero empty fillers, 99.15% pure animal lipid, and Vitamins A–E from 9 vegetables &amp; fruits.") + '</p></div></article>' +
            '<article class="dz-card is-vivid"><div><span class="dz-card-kicker">PROMISE 02</span><h3>' + tx("Standar Formulasi Para Ahli", "Expert-Formulated Standards") + '</h3><p>' + tx("Dirancang oleh ahli nutrisi Korea sesuai anatomi &amp; usia: kibble 5mm &amp; 7mm anjing, kibble segitiga kucing penjaga pH urin sedikit asam (FLUTD), serta pakan lembut fungsional Bronchi &amp; Tear Stains.", "Engineered by Korean pet-nutrition specialists for each life stage: 5mm &amp; 7mm dog kibbles, urinary-pH-balanced triangular cat kibbles, and slow-baked functional soft foods for Bronchi &amp; Tear Stains.") + '</p></div></article>' +
            '<article class="dz-card is-orange"><div><span class="dz-card-kicker">PROMISE 03</span><h3>' + tx("Probiotik Generasi Ketiga", "Third-Generation Probiotics") + '</h3><p>' + tx("Sinbiotik generasi ke-3 (Lactobacillus paracasei untuk usus halus + Bifidobacterium bifidum &amp; B. longum untuk usus besar + prebiotik) bertahan di asam lambung guna mendukung daya cerna mencapai 85%.", "3rd-generation synbiotics (small-intestine L. paracasei + large-intestine B. bifidum &amp; B. longum + prebiotics) survive gastric acid to support digestibility reaching up to 85%.") + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      ((A.videos && A.videos.length) ? '<section class="dz-sec"><div class="dz-container">' + renderVideosBlock() + '</div></section>' : '') +

      '<section class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Galeri Visual Produk &amp; Kemasan Resmi DAZZLE", "Official DAZZLE Product &amp; Packaging Gallery") + '</h2>' +
            '<p class="dz-sub">' + tx("Klik gambar mana pun untuk memperbesar dalam tampilan penuh.", "Click any image below to inspect in full resolution.") + '</p>' +
          '</div>' +
          renderImageGrid(homeArchive, "DAZZLE Showcase") +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 2: brand-story.html — 100% of Brand Story, Marketing PPT, Clinical Research & All Slide Decks
     ========================================================================== */
  function renderBrandStoryPage() {
    var pkg = A.packages || {};
    var introImgs = uniq(customImgs("brandStory").concat(scrapedImgs("introduction")).concat(scrapedImgs("pet-food")));
    var pdfSlides = (A.slides && A.slides.cataloguePdf) || [];
    var pptSlides = (A.slides && A.slides.pptxDecks) || [];
    var pptMedia  = (A.slides && A.slides.pptxMedia) || [];
    var legacyPool = (A.extraPools && A.extraPools.storageLegacy) || [];
    var assetsPool = (A.extraPools && A.extraPools.assetsFolder) || [];

    var compRows = [
      ["Domestic R Co.", "Generic S-Palatant", tx("Tidak ada (Komoditisasi)", "None (Commoditized)")],
      ["Domestic D / W / C / P Co. (4 brands)", "Generic S-Palatant", tx("Tidak ada (Komoditisasi)", "None (Commoditized)")],
      ["Foreign C Co.", "Generic S & A Palatants", tx("Tidak ada (Komoditisasi)", "None (Commoditized)")],
      ["Foreign W / WA / F / O Co. (4 brands)", "Generic S-Palatant", tx("Tidak ada (Komoditisasi)", "None (Commoditized)")],
      ["DAZZLE Pet Food", tx("Fusi Pemanis-Perisa Eksklusif (Umami Amplifier) + 99,15% Lemak Segar", "Proprietary Sweetener-Palatant Fusion (Umami Amplifier) + 99.15% Fresh Animal Lipid"), tx("Diferensiasi Rasa Unggul (4,9/5 Kepuasan · 92% Pembelian Ulang)", "Distinct Savory Umami Depth (4.9/5 Satisfaction · 92% Repurchase)")]
    ];

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#bs-core">' + tx("3 Janji &amp; 6 Nilai Inti", "3 Promises &amp; 6 Core Values") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-market">' + tx("Riset 14 Perusahaan &amp; Ulasan Korea", "14-Brand Palatability Audit &amp; KR Reviews") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-clinical">' + tx("Boswellia+MSM, Sinbiotik &amp; Yucca 60%", "Boswellia+MSM, Synbiotics &amp; 60% Yucca") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-baking">' + tx("Slow Baking, aw 0,65 &amp; Bebas Gula", "Slow Baking, 0.65 aw &amp; No Sugar") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-quality">' + tx("HACCP/USDA, Kemasan &amp; Roadmap", "HACCP/USDA, Packaging &amp; Roadmap") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-slides">' + tx("Slide Katalog &amp; Presentasi Lengkap", "Full Catalogue &amp; Presentation Slides") + '</a>' +
      '</div></div>' +

      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<div class="dz-hero-grid">' +
            '<div>' +
              '<span class="dz-eyebrow">BRAND STORY • BEYOND SCIENCE, IT’S JUST DAZZLE</span>' +
              '<h1 class="dz-h1">' + tx("Menghadirkan Produk <span>Lebih Sehat &amp; Aman</span> untuk Masa Depan Gemilang Hewan Kesayangan", "Supplying <span>Healthier and Safer</span> Products for the Dazzling Future of Pets") + '</h1>' +
              '<p class="dz-lead">' +
                tx("DAZZLE mengkhususkan diri pada produk pakan anjing dan kucing premium dari Korea Selatan. Fokus utama DAZZLE adalah meningkatkan kualitas kesehatan hewan—bahkan bagi hewan yang sedang pulih dari sakit—agar hidup lebih sehat dan berumur panjang. Dikembangkan melalui riset ilmiah oleh para spesialis nutrisi di Korea, DAZZLE telah didistribusikan ke rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di seluruh Korea Selatan.",
                   "DAZZLE specializes in premium pet food products for dogs and cats from South Korea. Our formulations focus on improving pet health—even for pets recovering from illness—helping them live healthier and longer lives. Developed through scientific research by experts in Korea, DAZZLE products have been distributed to veterinary hospitals, dog training schools, and pet spas across South Korea.") +
              '</p>' +
              '<div class="dz-pills">' +
                '<span class="dz-pill is-green">MADE IN SOUTH KOREA</span>' +
                '<span class="dz-pill is-green">PORK FREE</span>' +
                '<span class="dz-pill">HACCP &amp; SGS CERTIFIED</span>' +
                '<span class="dz-pill">USDA CERTIFIED ORGANIC INGREDIENTS</span>' +
                '<span class="dz-pill">RCEP CERTIFIED EXPORTER</span>' +
              '</div>' +
            '</div>' +
            buildStageGallery(uniq([introImgs[0], pkg.familyLineup7].concat(introImgs.slice(1, 8))), "dz-bs-hero", "DAZZLE Brand Story") +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 1. 6 CORE VALUES */
      '<section id="bs-core" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Enam Nilai Inti &amp; Filosofi Formulasi DAZZLE", "DAZZLE’s Six Core Values &amp; Formulation Philosophy") + '</h2>' +
            '<p class="dz-sub">' + tx("Nutrisi holistik yang seimbang, formula ilmiah untuk pencegahan penyakit hewan, dan kemasan inovatif pelindung kesegaran.", "Well-balanced holistic pet food, scientifically designed formulas for pet health concerns, and advanced freshness-sealing package materials.") + '</p>' +
          '</div>' +
          '<div class="dz-grid-3">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">VALUE 01 • USDA ORGANIC</span><h3>' + tx("1. Organic 70% Bersertifikat USDA", "1. Organic 70% (USDA Certified)") + '</h3><p>' + tx("Hanya bahan organik yang disertifikasi resmi oleh USDA yang digunakan pada lini organik 70%—bebas GMO, bebas hormon tambahan, dan bebas antibiotik untuk meredakan sensitivitas alergi pakan.", "Only USDA-certified organic ingredients are used in our 70% Organic series—strictly No GMO, No Added Hormones, and No Antibiotics to help relieve dietary allergies.") + '</p></div></article>' +
            '<article class="dz-card is-vivid"><div><span class="dz-card-kicker">VALUE 02 • PORK FREE</span><h3>' + tx("2. Protein Tinggi Hewani/Laut (No Pork)", "2. High Ocean/Animal Protein (No Pork)") + '</h3><p>' + tx("Menggunakan domba segar Australia, daging ayam segar tanpa by-products, dan salmon/ikan laut kaya DHA &amp; EPA—Bebas Babi serta menolak pengisi protein semu seperti bulu atau limbah nabati.", "Built on Australian fresh lamb, by-product-free chicken, and DHA/EPA-rich salmon &amp; ocean fish—strictly Pork-Free and free from artificial hair/fur or cheap plant fillers.") + '</p></div></article>' +
            '<article class="dz-card is-orange"><div><span class="dz-card-kicker">VALUE 03 • UMAMI PREMIX</span><h3>' + tx("3. Kelezatan Terbaik &amp; Gizi Kaya", "3. Best Palatability &amp; Rich Nutrition") + '</h3><p>' + tx("DAZZLE Premix berperan sebagai penguat (Amplifier) sinyal glutamat umami alami—menghasilkan kelezatan jauh di atas kibble standar sekaligus mendorong konsumsi air minum tanpa garam berlebih.", "DAZZLE Premix acts as a natural glutamate umami amplifier—delivering standout palatability for picky pets while encouraging healthy water intake without excess sodium.") + '</p></div></article>' +
            '<article class="dz-card"><div><span class="dz-card-kicker">VALUE 04 • HOLISTIC DIETS</span><h3>' + tx("4. Diet Holistik Human-Grade", "4. Holistic Human-Grade Diets") + '</h3><p>' + tx("Menggunakan bahan berstandar Human-Grade tanpa empty fillers yang hanya memberi rasa kenyang palsu. Ukuran kibble (5mm, 7mm, segitiga, dan hand-cut soft) disesuaikan dengan rahang &amp; usia.", "Formulated with Human-Grade ingredients and zero empty fillers. Kibble geometry (5mm, 7mm, triangular, and hand-cut soft) is tailored to jaw size and life stage.") + '</p></div></article>' +
            '<article class="dz-card is-vivid"><div><span class="dz-card-kicker">VALUE 05 • AMINO &amp; LIPID</span><h3>' + tx("5. Keseimbangan Asam Amino &amp; Lemak >99%", "5. Complete Amino Balance &amp; >99% Pure Lipid") + '</h3><p>' + tx("Bukan sekadar mengejar angka protein kasar (N × 6,25) tinggi yang dapat membebani ginjal, melainkan kelengkapan asam amino daging #1 domba &amp; #2 ayam serta lemak hewani segar berkemurnian 99,15%.", "Rather than chasing kidney-straining crude protein (N × 6.25) numbers with cheap ingredients, DAZZLE prioritizes complete amino acids from #1 lamb &amp; #2 chicken plus 99.15% pure fresh animal fat.") + '</p></div></article>' +
            '<article class="dz-card is-orange"><div><span class="dz-card-kicker">VALUE 06 • GUT, JOINT &amp; YUCCA</span><h3>' + tx("6. Probiotik Gen-3, Boswellia+MSM &amp; Yucca", "6. Top-Quality Probiotics, Boswellia+MSM &amp; Yucca") + '</h3><p>' + tx("Sinbiotik generasi ke-3 menargetkan daya cerna ≥85%, Boswellia + MSM merawat sendi &amp; kulit, sementara Yucca Amerika Utara 60%–90% serta 9 sayur-buah menjaga kualitas feses dan imunitas.", "3rd-gen synbiotics support 85%+ digestibility targets, Boswellia + MSM protect joints &amp; skin, and high-grade North American Yucca + 9-produce antioxidants support stool quality and immunity.") + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. 14-COMPANY PALATANT AUDIT TABLE & KOREAN CONSUMER PROOF (DAZZLE.pptx Slides 1-3) */
      '<section id="bs-market" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<span class="dz-eyebrow">GAME CHANGER 01 • PALATABILITY DIFFERENTIATION &amp; KOREAN REVIEWS</span>' +
            '<h2 class="dz-h2">' + tx("Mengatasi Krisis Komoditisasi Perisa Pasar (71,4%) &amp; Bukti Pasar Korea", "Solving the 71.4% Market Palatant Commoditization Crisis &amp; Korean Market Proof") + '</h2>' +
            '<p class="dz-sub">' + tx("Data riset terhadap 14 perusahaan pakan domestik &amp; global serta uji perbandingan silang 2 hari pada 40 ekor anjing dan 40 ekor kucing.", "Findings from DAZZLE’s 14-company palatant analysis and 2-day cross-comparison trials across 40 dogs and 40 cats (Student t-test significance).") + '</p>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:24px;">' +
            '<div class="dz-table-wrap">' +
              '<table class="dz-table" style="min-width:100%;">' +
                '<thead><tr><th>' + tx("Kelompok Perusahaan (14 Brand)", "Analyzed Companies (14 Brands)") + '</th><th>' + tx("Perisa yang Digunakan", "Palatant Used") + '</th><th>' + tx("Analisis Diferensiasi", "Differentiation Analysis") + '</th></tr></thead>' +
                '<tbody>' +
                  compRows.map(function (r, idx) {
                    var st = idx === 4 ? ' style="background:#EEFBE8;font-weight:700;"' : '';
                    return '<tr' + st + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>';
                  }).join("") +
                '</tbody>' +
              '</table>' +
            '</div>' +

            '<article class="dz-card is-orange">' +
              '<div>' +
                '<span class="dz-card-kicker">KRW 100M IN 3 MONTHS • 4.9/5 RATING • 92% REPURCHASE</span>' +
                '<h3>' + tx("Uji Silang 40 Anjing / 40 Kucing &amp; 5 Ulasan Konsumen Korea", "40-Dog / 40-Cat Trial &amp; Verified Korean Naver Reviews") + '</h3>' +
                '<p style="margin-bottom:10px;">' + tx("Saat 71,4% (10 dari 14 merek) memakai perisa S generik yang sama, DAZZLE menggabungkan pemanis-perisa eksklusif sebagai penguat sinyal umami (peningkatan asupan 2–4× dalam uji silang, menembus penjualan 100 juta KRW dalam 3 bulan peluncuran di Korea):", "While 71.4% (10 of 14 analyzed brands) use the same generic S-palatant, DAZZLE’s proprietary amplifier boosted intake in 40-dog/40-cat cross trials and reached 100M KRW revenue within 3 months of launch:") + '</p>' +
                '<ul class="dz-benefit-list" style="margin-bottom:0;">' +
                  '<li>' + tx("“Anjing pemilih saya akhirnya menetap! Biasanya menolak kibble kering, tapi DAZZLE langsung habis begitu dibuka.”", "“My picky eater finally settled! Normally refuses dry kibble, yet finished DAZZLE right after opening.”") + '</li>' +
                  '<li>' + tx("“Kelezatan terbaik di antara merek premium—kucing senior kami pun makan dengan sangat lahap.”", "“Best palatability among premium brands—even our senior cat eats without hesitation.”") + '</li>' +
                  '<li>' + tx("“Khawatir alergi pakan, namun tidak ada reaksi kulit sama sekali dan sangat disukai.”", "“Worried about dietary allergies, yet zero skin trouble and amazing appetite.”") + '</li>' +
                  '<li>' + tx("“Setelah beralih ke DAZZLE, bentuk dan kondisi feses menjadi sangat bagus dan sehat.”", "“After switching to DAZZLE, stool condition became remarkably healthy and firm.”") + '</li>' +
                  '<li>' + tx("“Kualitas dan kelezatan luar biasa—baru pertama kali melihat anjing menjilati mangkuk sampai bersih.”", "“Incredible value and palatability—first time seeing our dog lick the bowl clean.”") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 3. CLINICAL SCIENCE: BOSWELLIA+MSM, 3RD-GEN DUAL SYNBIOTICS, 60% NORTH AMERICAN YUCCA (DAZZLE.pptx Slides 4-9) */
      '<section id="bs-clinical" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<span class="dz-eyebrow">GAME CHANGER 02 • CLINICAL MOBILITY, MICROBIOME &amp; INGREDIENT INTEGRITY</span>' +
            '<h2 class="dz-h2">' + tx("Sinergi Klinis Boswellia + MSM, Sinbiotik Usus Halus-Besar &amp; Yucca Amerika Utara 60%", "Boswellia + MSM Dual Action, 3rd-Gen Synbiotics &amp; 60% North American Yucca") + '</h2>' +
            '<p class="dz-sub">' + tx("Data ilmiah lengkap dari materi riset produk DAZZLE tanpa pengurangan.", "Complete clinical and raw-material engineering points from DAZZLE’s research presentations.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-card">' +
              '<div>' +
                '<span class="dz-card-kicker">REICHLING 2004 • PAGONIS 2014</span>' +
                '<h3>' + tx("Dual-Action Boswellia + MSM (Sendi &amp; Kulit)", "Boswellia + MSM Dual-Action Joint &amp; Skin Care") + '</h3>' +
                '<p>' + tx("Melampaui kondroitin + glukosamin biasa dengan menggabungkan: (1) Boswellia—herbal Ayurveda pereda nyeri osteoartritis, kekakuan, dan pembengkakan inflamasi (uji klinis 6 minggu pada anjing radang sendi/tulang belakang menunjukkan perbaikan gejala pada 71% anjing sejak minggu ke-2; Reichling et al., 2004), serta (2) MSM (sulfur organik)—pemicu sintesis kolagen tulang rawan, detoksifikasi permeabilitas sel, dan pemulihan alergi kulit (uji 12 minggu; Pagonis et al., 2014).",
                           "Surpasses conventional chondroitin + glucosamine by pairing: (1) Boswellia resin—relieving osteoarthritis pain, stiffness, and inflammatory swelling (6-week canine trial showed clinical symptom relief in 71% of dogs starting week 2; Reichling et al., 2004), and (2) MSM organic sulfur—promoting collagen/cartilage synthesis, cellular detoxification, and skin allergy recovery (12-week trial; Pagonis et al., 2014).") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dz-card is-vivid">' +
              '<div>' +
                '<span class="dz-card-kicker">4× COST INVESTMENT • 8× SYNERGY</span>' +
                '<h3>' + tx("Sinbiotik Generasi ke-3 (6 Manfaat Triple Care)", "3rd-Gen Dual-Probiotics + Prebiotics (6 Benefits)") + '</h3>' +
                '<p>' + tx("Probiotik generasi 1–2 memakai galur manusia sehingga efeknya minim pada hewan. DAZZLE memetakan mikrobioma anjing &amp; kucing (Grzeskowiak et al., 2015) lewat perawatan ganda Usus Halus (Lactobacillus paracasei) + Usus Besar (Bifidobacterium bifidum &amp; B. longum) + Prebiotik untuk 6 fungsi: (1) Kontrol kolesterol &amp; obesitas, (2) Pencegahan alergi/atopi, (3) Pereda inflamasi kronis, (4) Penekan bakteri jahat &amp; kelancaran feses, (5) Penguat 70% sel imun di usus, (6) Pelindung mukosa gut barrier.",
                           "Unlike 1st/2nd-gen human strains, DAZZLE uses canine/feline-mapped synbiotics (Grzeskowiak et al., 2015) pairing Small-Intestine Lactobacillus paracasei + Large-Intestine Bifidobacterium bifidum &amp; B. longum + Prebiotics across 6 targets: (1) Cholesterol &amp; obesity care, (2) Allergy/atopy prevention, (3) Chronic inflammation relief, (4) Healthy bowel regularity, (5) Boosting the 70% of immune cells in the gut, and (6) Gut barrier mucosal protection.") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dz-card is-orange">' +
              '<div>' +
                '<span class="dz-card-kicker">60%–90% NORTH AMERICAN YUCCA &amp; VEGGIE PREMIX</span>' +
                '<h3>' + tx("Daya Cerna ≥85%, Yucca Amerika Utara &amp; Antioksidan", "85%+ Digestibility, North American Yucca &amp; Antioxidants") + '</h3>' +
                '<p>' + tx("Bahan berkualitas rendah (<80% daya cerna) memicu gangguan lambung pada anak anjing, sedangkan protein kasar berlebih membebani ginjal. DAZZLE menggunakan daging #1 domba &amp; #2 ayam (3× lebih bernilai dibanding protein nabati) untuk daya cerna ≥85%, menolak Yucca murah kadar 30–40% pemicu sembelit demi Yucca Amerika Utara 60%–90% (setara merek super-premium Kanada), serta menambahkan premiks antioksidan 9 sayur-buah untuk mendukung daya tahan tubuh jangka panjang.",
                           "Low-grade feeds (<80% digestibility) trigger GI issues in young pets while excessive crude figures burden kidneys. DAZZLE invests in #1 lamb &amp; #2 chicken meats (3× costlier than plant protein) to meet 85%+ digestibility guidelines, uses 60%–90% North American Yucca extract (avoiding low-grade 30–40% extracts linked to constipation, matching top Canadian brands), and adds a 9-produce antioxidant premix supporting long-term immune resilience.") + '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 4. GENERATION-2 SOFT FOOD SCIENCE: SLOW BAKING, MOISTURE (~18% / 0.65 aw), SUGAR-FREE & COMPETITIVE POSITIONING */
      '<section id="bs-baking" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Sains Soft Hand Cook Generasi ke-2: Slow Baking, Kelembapan ~18% (aw 0,65) &amp; Bebas Gula", "Generation-2 Soft Hand Cook Science: Slow Baking, ~18% Moisture (0.65 aw) &amp; No Added Sugar") + '</h2>' +
            '<p class="dz-sub">' + tx("Daging ayam berstandar Human-Grade tanpa by-products yang dipanggang perlahan pada suhu rendah sebagai solusi fungsional lembut eksklusif DAZZLE.", "Human-Grade chicken formulated without by-products, slow-baked at low temperatures for DAZZLE’s exclusive soft functional nutrition.") + '</p>' +
          '</div>' +

          '<div class="dz-table-wrap" style="margin-bottom:24px;">' +
            '<table class="dz-table">' +
              '<thead><tr><th>' + tx("Parameter", "Parameter") + '</th><th>' + tx("Ekstrusi Suhu &amp; Tekanan Tinggi Umum", "Conventional High-Temp Extrusion") + '</th><th>' + tx("DAZZLE Soft Food Low-Temp Slow Baking", "DAZZLE Soft Food Low-Temp Slow Baking") + '</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>' + tx("Struktur Protein &amp; Enzim", "Protein &amp; Enzyme Integrity") + '</strong></td><td>' + tx("Dimasak pada suhu serta tekanan tinggi berulang sehingga protein berisiko mengalami denaturasi panas.", "Cooked at high temperature and pressure across multiple stages where proteins may become heat-denatured.") + '</td><td>' + tx("Dipanggang perlahan pada suhu rendah sehingga struktur alami protein ayam, vitamin, dan enzim tetap terjaga serta ramah pencernaan.", "Slow-baked at low temperatures so chicken protein retains its natural digestible structure, vitamins, and enzymes.") + '</td></tr>' +
                '<tr><td><strong>' + tx("Tekstur &amp; Debu Remah", "Texture &amp; Crumb Dust") + '</strong></td><td>' + tx("Struktur berpori yang rapuh, mudah hancur, dan menimbulkan debu halus.", "Porous structure making kibble fragile and prone to crumbling and dust.") + '</td><td>' + tx("Potongan tangan (hand-cut) dengan pelapisan gliserin (~18% air, aw 0,65) tetap empuk, segar, bebas bakteri, dan tidak berdebu sehingga baik bagi saluran napas.", "Hand-cut pieces with glycerin moisture control (~18% moisture, 0.65 aw) stay soft and fresh, inhibit microbes, and minimize airway-irritating dust.") + '</td></tr>' +
                '<tr><td><strong>' + tx("Indeks Glikemik (Bebas Gula)", "Glycemic Control (Sugar-Free)") + '</strong></td><td>' + tx("Pakan semi-lembap umum kerap memakai tambahan gula pemicu lonjakan &amp; penurunan energi.", "Conventional semi-moist foods often add sugar that can cause post-meal glucose spikes and crashes.") + '</td><td>' + tx("Tanpa Tambahan Gula (No Added Sugar)—mengontrol Indeks Glikemik (GI), menjaga kestabilan energi/mood harian, dan meringankan beban pankreas.", "No Added Sugar—helps control Glycemic Index (GI), keeps daily energy and mood steady, and reduces pancreatic strain.") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 5. KOREAN MANUFACTURING QUALITY, PACKAGING & FULL ROADMAP */
      '<section id="bs-quality" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Sertifikasi HACCP/SGS/USDA Korea, Kemasan Pelindung Kesegaran &amp; Roadmap Lini Produk", "Korean HACCP/SGS/USDA Certifications, Freshness Packaging &amp; Full Brand Roadmap") + '</h2>' +
            '<p class="dz-sub">' + tx("Proses produksi Closed-Loop 5 tahap di Korea Selatan (Sajo Dongone Co., Ltd., RCEP Certified Exporter) dengan ketertelusuran bahan baku penuh.", "5-stage closed-loop Korean production (Sajo Dongone Co., Ltd., RCEP Certified Exporter) with full raw-material traceability.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:26px;">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">5-STAGE CLOSED-LOOP KOREAN PRODUCTION</span><h3>' + tx("HACCP, SGS, USDA Organic &amp; RCEP Exporter", "HACCP, SGS, USDA Organic &amp; RCEP Certified") + '</h3><ul class="dz-benefit-list" style="margin-bottom:0;">' +
              '<li>' + tx("1. Seleksi ketat bahan baku masuk &amp; verifikasi bahan organik USDA", "1. Strict incoming raw-material inspection &amp; USDA organic ingredient verification") + '</li>' +
              '<li>' + tx("2. Formulasi resep nutrisi ilmiah oleh spesialis Korea", "2. Scientifically formulated nutritional recipes by Korean specialists") + '</li>' +
              '<li>' + tx("3. Ekstrusi presisi &amp; pemanggangan lambat suhu rendah pengoptimal daya cerna", "3. Precision extrusion &amp; low-temp slow baking optimizing digestibility") + '</li>' +
              '<li>' + tx("4. Pengeringan modern, pelapisan nutrisi &amp; kontrol kelembapan gliserin", "4. Modern drying, nutrient-coating &amp; glycerin moisture stabilization") + '</li>' +
              '<li>' + tx("5. Pengemasan otomatis higienis bersertifikat HACCP &amp; SGS", "5. Automated hygienic packaging under HACCP &amp; SGS certification") + '</li>' +
            '</ul></div></article>' +

            '<article class="dz-card is-vivid"><div><span class="dz-card-kicker">POUCH 70G • ZIPPER 1.5KG • INNER 200G×8 • 15KG NO AIR-HOLE</span><h3>' + tx("Kemasan Individual, Zipper &amp; No Air-Hole", "Individual Inner-Bag, Zipper &amp; No Air-Hole") + '</h3><ul class="dz-benefit-list" style="margin-bottom:0;">' +
              '<li>' + tx("Pouch 70g (130×150mm / 135×155mm, 4 warna + putih): menjaga kesegaran porsi uji coba pertama", "70g Trial Pouches (130×150mm / 135×155mm barrier pouch): seals aroma for first-bowl sampling") + '</li>' +
              '<li>' + tx("Zipper Bag 1,5kg (600×380mm) &amp; Kemasan Dalam Individual 200g (pada seluruh lini 1,6kg = 200g×8EA &amp; Soft 200g/800g)", "1.5kg Resealable Zipper Bags (600×380mm) &amp; 200g Individual Inner-Bags (across 1.6kg = 200g×8EA &amp; Soft 200g/800g)") + '</li>' +
              '<li>' + tx("Kemasan Besar 15kg Tanpa Lubang Udara (No Air-Hole): mencegah oksidasi lemak dan masuknya kelembapan luar", "15kg No Air-Hole Bulk Bags: prevents lipid oxidation and humid air intrusion") + '</li>' +
            '</ul></div></article>' +
          '</div>' +

          '<div class="dz-table-wrap">' +
            '<table class="dz-table">' +
              '<thead><tr><th>' + tx("Kategori", "Category") + '</th><th>Step 1 — Premium (GOLD)</th><th>Step 1/2 — Basic Blend (SILVER) &amp; Soft</th><th>Step 2 &amp; Expansion Roadmap</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>DAZZLE DOG</strong></td><td>Organic 70% Lamb (CP 26%)<br>Organic 70% Salmon (CP 26%)<br><small>1.6kg (200g × 8EA)</small></td><td>Lamb &amp; Rice Small Breed 5mm (CP 28%)<br>Lamb &amp; Rice All Stages 7mm (CP 28%)<br>All-Stage Blend 1.6kg/15kg (CP 27%)<br>Soft Hand Cook Bronchi &amp; Tear Stains (CP 23%)</td><td>Organic 70% Noble Protein · Dual Food · Allergy Relief · Chur-type (Wet)</td></tr>' +
                '<tr><td><strong>DAZZLE CAT</strong></td><td>[Gluten-Free] Ocean Protein 70% (CP 34%)<br>[Gluten-Free] Animal Protein 80% (CP 34%)<br><small>1.6kg (200g × 8EA)</small></td><td>Chicken &amp; Salmon All Stages Triangle (CP 32%, 70g/1.5kg/15kg)<br>[Gluten-Free] All-Stage Blend 1.6kg/15kg (CP 31%)</td><td>Balanced Weight / Allergy Relief · Chur-type (Wet)</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 6. FULL SLIDE DECKS (CATALOGUE PDF 14 PAGES + PPTX SLIDES + VIDEO + ARCHIVE GALLERY) */
      '<section id="bs-slides" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          ((A.videos && A.videos.length) ? '<div style="margin-bottom:44px;">' + renderVideosBlock() + '</div>' : '') +

          (pdfSlides.length ? (
            '<div style="margin-bottom:44px;">' +
              '<div class="dz-sec-head"><span class="dz-eyebrow">OFFICIAL 14-PAGE PRODUCT CATALOGUE SLIDES</span><h2 class="dz-h2">' + tx("Katalog Resmi DAZZLE — Seluruh Halaman Lengkap", "Official DAZZLE Product Catalogue — Complete Slide Pages") + '</h2><p class="dz-sub">' + tx("Klik halaman katalog mana pun untuk memperbesar dan membaca setiap diagram serta detail bahan baku.", "Click any catalogue page below to zoom in high resolution.") + '</p></div>' +
              renderSlideDeckViewer(pdfSlides, "DAZZLE Catalogue") +
            '</div>'
          ) : '') +

          (pptSlides.length ? (
            '<div style="margin-bottom:44px;">' +
              '<div class="dz-sec-head"><span class="dz-eyebrow">OFFICIAL BRAND &amp; RESEARCH PRESENTATION SLIDES</span><h2 class="dz-h2">' + tx("Slide Presentasi Resmi Brand, Produk &amp; Riset Pasar DAZZLE", "Official DAZZLE Brand, Product &amp; Market Research Presentation Slides") + '</h2></div>' +
              renderSlideDeckViewer(pptSlides, "DAZZLE Presentation Slide") +
            '</div>'
          ) : '') +

          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("Arsip Visual Lengkap Situs Resmi, Ulasan Korea &amp; Aset Brand DAZZLE", "Complete DAZZLE Webpage, Korean Consumer Review &amp; Brand Visual Archive") + '</h2></div>' +
          renderImageGrid(uniq(introImgs.concat(pptMedia).concat(assetsPool).concat(legacyPool)), "DAZZLE Brand Archive") +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 3: dazzle-dog.html — All Dog Products (Dry 5mm/7mm + Soft 2 SKUs + 1.6kg Specialty + KR Details)
     ========================================================================== */
  function renderDazzleDogPage() {
    var pkg = A.packages || {};
    var dog5Imgs = uniq(scrapedImgs("dog-small-breed").concat([pkg.dogPouch70B, pkg.dogPouch70A, pkg.dogBag15Spec]).filter(Boolean));
    var dog7Imgs = uniq(scrapedImgs("dog-lamb-rice").concat([pkg.dogBag15Spec, pkg.dogPouch70B, pkg.dogPouch70A]).filter(Boolean));
    var krDog    = (A.extraPools && A.extraPools.krDetailDog) || [];

    var dryDogIngEn = "Dehydrated Lamb Meal, Dehydrated Chicken Meal, Rice, Corn, Wheat Flour, Soybean Meal, Chicken Oil, Wheat Bran, MCP, Natural Flavour, Cheese, Choline Chloride, DL-Methionine, L-Tryptophan, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Lecithin, Limestone, Sodium Chloride, Potassium Chloride, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Bentonite, Antioxidant, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), Beet Pulp.";
    var dryDogIngId = "Tepung Daging Domba Terdehidrasi, Tepung Daging Ayam Terdehidrasi, Beras, Jagung, Tepung Terigu, Bungkil Kedelai, Minyak Ayam, Dedak Gandum, MCP, Perisa Alami, Keju, Kolin Klorida, DL-Metionin, L-Triptofan, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir (Brewers Yeast), Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Lesitin, Batu Kapur, Natrium Klorida, Kalium Klorida, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Bentonit, Antioksidan, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), Bubur Bit.";

    var bronchiIngEn = "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Flaxseed Powder, Mixed Phosphates, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Pear Concentrate, Common Dandelion Powder, L-Carnitine, Zeolite, Brewer's yeast.";
    var bronchiIngId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM, Kolin Klorida, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Konsentrat Buah Pir, Bubuk Dandelion Eropa, L-Karnitin, Zeolit, Ragi Bir.";

    var tearIngEn = "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Omega-3 fatty acid, Flaxseed Powder, Mixed Phosphates, Beta-Glucan, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Rosemary extract, Zeolite, Brewer's yeast.";
    var tearIngId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM, Kolin Klorida, Asam Lemak Omega-3, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Beta-Glukan, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Ekstrak Rosemary, Zeolit, Ragi Bir.";

    var pdfS = (A.slides && A.slides.cataloguePdf) || [];
    var softBronchiImgs = uniq([pkg.softBronchi, pdfS[8], pdfS[7], pdfS[10], pdfS[11], pkg.familyLineup7].filter(Boolean));
    var softTearImgs    = uniq([pkg.softTearStains, pdfS[9], pdfS[7], pdfS[11], pdfS[12], pkg.familyLineup7].filter(Boolean));
    var dogAllGallery   = uniq(customImgs("dog").concat(scrapedImgs("dog-small-breed")).concat(scrapedImgs("dog-lamb-rice")).concat(stage01Urls("dog")));

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#dog-dry">' + tx("1. Dry Dog Food (5mm &amp; 7mm)", "1. Dry Dog Food (5mm &amp; 7mm)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-soft">' + tx("2. Soft Hand Cook (Bronchi &amp; Tear Stains)", "2. Soft Hand Cook (Bronchi &amp; Tear Stains)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-specialty">' + tx("3. Lini Spesialisasi 1,6kg (CP 26% / 27%)", "3. Specialty 1.6kg Series (CP 26% / 27%)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-guide">' + tx("4. Takaran, Transisi, Infografis &amp; Galeri", "4. Feeding, Transition, Infographics &amp; Gallery") + '</a>' +
      '</div></div>' +

      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<span class="dz-eyebrow">DAZZLE DOG • COMPLETE CANINE NUTRITION PORTFOLIO</span>' +
          '<h1 class="dz-h1">' + tx("Rangkaian Lengkap Produk Anjing <span>DAZZLE Dog</span>", "Complete Canine Nutrition Portfolio — <span>DAZZLE Dog</span>") + '</h1>' +
          '<p class="dz-lead" style="max-width:860px;margin-bottom:18px;">' +
            tx("Diformulasikan di Korea Selatan dengan prinsip Bebas Babi (Pork-Free), daging domba &amp; ayam Human-Grade tanpa by-products, DAZZLE Premix umami alami, 99,15% lemak hewani murni, sinergi sendi Boswellia + MSM, sinbiotik generasi ke-3, dan ekstrak Yucca Amerika Utara.",
               "Formulated in South Korea with Pork-Free assurance, Human-Grade lamb and fresh chicken without by-products, upgraded DAZZLE umami premix, 99.15% pure animal fat, Boswellia + MSM joint care, 3rd-generation synbiotics, and North American Yucca extract.") +
          '</p>' +
          '<div class="dz-pills">' +
            '<span class="dz-pill is-green">PORK FREE</span>' +
            '<span class="dz-pill is-green">NO ADDED SUGAR</span>' +
            '<span class="dz-pill">5MM SMALL BREED &amp; 7MM ALL STAGES</span>' +
            '<span class="dz-pill">SOFT HAND COOK (~18% / 0.65 aw)</span>' +
            '<span class="dz-pill">ORGANIC 70% &amp; BLEND 1.6KG</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 1. PRIMARY DRY DOG FOOD */
      '<section id="dog-dry" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("1. Lini Utama Pakan Kering Anjing (Dog Dry Food — 5mm &amp; 7mm)", "1. Primary Commercial Dog Dry Food (5mm Small Breed &amp; 7mm All Stages)") + '</h2><p class="dz-sub">' + tx("Tersedia dalam kemasan Pouch 70g, Zipper Bag 1,5kg, dan Kemasan Besar 15kg dengan masa simpan 18 bulan.", "Available in 70g trial pouches, 1.5kg zipper bags, and 15kg bulk bags with an 18-month shelf life.") + '</p></div>' +

          '<article class="dz-pdp-block"><div class="dz-pdp-grid">' +
            buildStageGallery(dog5Imgs, "dz-dog5-stage", "DAZZLE Dog Lamb & Rice Small Breed 5mm") +
            '<div>' +
              '<span class="dz-eyebrow">DOG DRY FOOD • SMALL BREED • 5MM KIBBLE</span>' +
              '<h3 class="dz-pdp-title">DAZZLE Dog Lamb &amp; Rice — Small Breed</h3>' +
              '<p style="margin:0 0 12px;color:#334155;font-size:14.5px;">' + tx("Target: Anjing ras kecil &amp; anak anjing yang baru belajar makan (Small breeds &amp; puppies) | Kemasan: 70g · 1,5kg · 15kg | Masa Simpan: 18 Bulan.", "Target Species: Small breeds &amp; weaning puppies | Sizes: 70g · 1.5kg · 15kg | Shelf Life: 18 Months.") + '</p>' +
              '<div class="dz-spec-strip">' +
                '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>28.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>15.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>5 mm</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Daya Cerna", "Digestibility") + '</small><strong>' + tx("Hingga 85%", "Up to 85%") + '</strong></div>' +
              '</div>' +
              '<ul class="dz-benefit-list">' +
                '<li>' + tx("Kibble mikro 5mm yang mudah dikunyah dan ditelan rahang kecil, mengurangi masalah gigi dan beban pencernaan.", "Small 5mm kibble easy to chew and swallow, helping reduce dental and digestive issues in puppies and small breeds.") + '</li>' +
                '<li>' + tx("Bahan Human-Grade daging domba &amp; ayam asli + DAZZLE Premix (glutamat umami alami) + 99,15% lemak hewani murni.", "Human-Grade real lamb &amp; chicken + DAZZLE Premix (natural glutamate umami) + 99.15% pure animal fat.") + '</li>' +
                '<li>' + tx("Boswellia + MSM meredakan inflamasi sendi secara alami, menopang tulang rawan, dan mencegah degenerasi sendi dini.", "Boswellia + MSM support cartilage and joint mobility while helping limit early joint degeneration.") + '</li>' +
                '<li>' + tx("Sinbiotik generasi ke-3 (L. paracasei, B. bifidum, B. longum + prebiotik) melindungi pencernaan sensitif (daya cerna hingga 85%).", "3rd-generation synbiotics (L. paracasei, B. bifidum, B. longum + prebiotics) protect sensitive digestion, reaching up to 85% digestibility.") + '</li>' +
                '<li>' + tx("Bubuk Yucca Amerika Utara secara efektif menekan bau feses • Pork-Free.", "North American Yucca powder effectively reduces stool odor • Pork-Free.") + '</li>' +
              '</ul>' +
              '<details class="dz-ing-details" open><summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary><p>' + tx(dryDogIngId, dryDogIngEn) + '</p></details>' +
            '</div>' +
          '</div></article>' +

          '<article class="dz-pdp-block" style="margin-bottom:0;"><div class="dz-pdp-grid">' +
            buildStageGallery(dog7Imgs, "dz-dog7-stage", "DAZZLE Dog Lamb & Rice All Life Stages 7mm") +
            '<div>' +
              '<span class="dz-eyebrow">DOG DRY FOOD • ALL LIFE STAGES • 7MM KIBBLE</span>' +
              '<h3 class="dz-pdp-title">DAZZLE Dog Lamb &amp; Rice — All Life Stages</h3>' +
              '<p style="margin:0 0 12px;color:#334155;font-size:14.5px;">' + tx("Target: Semua ras — Anak anjing, Dewasa, dan Senior | Kemasan: 70g · 1,5kg · 15kg | Diproduksi di Korea Selatan (Sajo Dongone Co., Ltd.).", "Target Species: All breeds — Puppies, Adults, and Seniors | Sizes: 70g · 1.5kg · 15kg | Manufactured in South Korea (Sajo Dongone Co., Ltd.).") + '</p>' +
              '<div class="dz-spec-strip">' +
                '<div class="dz-spec-box"><small>' + tx("Protein (Min)", "Protein (Min)") + '</small><strong>28.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Lemak (Min)", "Fat (Min)") + '</small><strong>15.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>7 mm</strong></div>' +
                '<div class="dz-spec-box"><small>Ca / P / Air</small><strong>0.9–2.4% / ≤12%</strong></div>' +
              '</div>' +
              '<ul class="dz-benefit-list">' +
                '<li>' + tx("Kibble universal 7mm ideal untuk gigi anjing dewasa/besar guna membersihkan plak, membatasi karang gigi, dan mencegah makanan ditelan tanpa dikunyah.", "7mm kibble cleans dental plaque, helps limit tartar buildup, and prevents larger dogs from bolting food without chewing.") + '</li>' +
                '<li>' + tx("Daging asli domba &amp; ayam berstandar Human-Grade tanpa by-products + beras pilihan ramah lambung.", "Human-Grade real lamb &amp; chicken without by-products paired with rice for gentle daily energy.") + '</li>' +
                '<li>' + tx("99,15% lemak hewani murni &amp; DAZZLE Premix umami alami menciptakan rasa lezat yang menggugah nafsu makan.", "99.15% pure animal fat &amp; upgraded DAZZLE umami premix stimulate strong mealtime appetite.") + '</li>' +
                '<li>' + tx("Boswellia + MSM + L-Karnitin merawat persendian anjing aktif maupun senior serta menjaga kilau kulit &amp; bulu.", "Boswellia + MSM + L-Carnitine protect active and senior joints while supporting healthy skin and coat.") + '</li>' +
                '<li>' + tx("Analisis Terjamin: Protein Min 28,0% · Lemak Min 15,0% · Serat Maks 8,0% · Kalsium 0,9%–2,4% · Fosfor 1,5%–2,5% · Air Maks 12%.", "Guaranteed Analysis: Crude Protein Min 28.0% · Crude Fat Min 15.0% · Crude Fiber Max 8.0% · Calcium 0.9%–2.4% · Phosphorus 1.5%–2.5% · Moisture Max 12%.") + '</li>' +
              '</ul>' +
              '<details class="dz-ing-details"><summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary><p>' + tx(dryDogIngId, dryDogIngEn) + '</p></details>' +
            '</div>' +
          '</div></article>' +
        '</div>' +
      '</section>' +

      /* 2. SOFT HAND COOK DOG FOOD (BRONCHI & TEAR STAINS) */
      '<section id="dog-soft" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("2. Pakan Lembut Fungsional Generasi ke-2 — Dog Soft Hand Cook", "2. Generation-2 Functional Soft Dog Food — Soft Hand Cook") + '</h2><p class="dz-sub">' + tx("Dipanggang perlahan pada suhu rendah dengan pelapisan gliserin (~18% kelembapan, aw 0,65), potongan tangan empuk bebas debu remah, berbahan daging ayam segar Human-Grade, Bebas Babi, dan Tanpa Tambahan Gula.", "Low-temperature slow-baked hand-cut soft kibble (~18% moisture, 0.65 aw) made with fresh Human-Grade chicken without by-products, zero crumb dust, Pork-Free, and No Added Sugar.") + '</p></div>' +

          '<article class="dz-pdp-block"><div class="dz-pdp-grid">' +
            buildStageGallery(softBronchiImgs, "dz-bronchi-stage", "DAZZLE Dog Soft Hand Cook Bronchi") +
            '<div>' +
              '<span class="dz-eyebrow">DOG SOFT HAND COOK • RESPIRATORY &amp; AIRWAY CARE</span>' +
              '<h3 class="dz-pdp-title">DAZZLE Dog Soft Hand Cook — Bronchi</h3>' +
              '<p style="margin:0 0 12px;color:#334155;font-size:14.5px;">' + tx("Target: Anak anjing, dewasa, dan senior (All Life Stages) | Kemasan: 200g · 800g | Masa Simpan: 18 Bulan.", "Target Species: All dog life stages | Available Sizes: 200g · 800g | Shelf Life: 18 Months.") + '</p>' +
              '<div class="dz-spec-strip">' +
                '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Air / aw", "Moisture / aw") + '</small><strong>~18% / 0.65</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Tekstur", "Kibble") + '</small><strong>Hand-Cut Soft</strong></div>' +
              '</div>' +
              '<ul class="dz-benefit-list">' +
                '<li>' + tx("Konsentrat Buah Pir (Luteolin): herbal tradisional kaya luteolin yang membantu meredakan peradangan saluran napas, melembapkan selaput lendir, dan melindungi dari debu halus.", "Pear Concentrate (Luteolin): helps reduce airway inflammation, moisturize respiratory mucous membranes, and guard against fine dust.") + '</li>' +
                '<li>' + tx("Dandelion Eropa (Taraxasterol): membantu menghambat bakteri pemicu radang pernapasan, mendukung detoksifikasi paru-paru, dan meredakan gejala flu/dingin.", "European Dandelion (Taraxasterol): helps inhibit respiratory-inflammation bacteria, supports lung detoxification, and eases cold symptoms.") + '</li>' +
                '<li>' + tx("Ekstrak Kubis Rendah Natrium: mendukung vasodilatasi pembuluh darah serta kesehatan kardiovaskular dan pernapasan sambil membatasi asupan garam berlebih.", "Low-Sodium Cabbage Extract: promotes vasodilation and supports cardiovascular &amp; respiratory wellness while limiting salt intake.") + '</li>' +
                '<li>' + tx("Bebas Gula (kontrol GI stabil) &amp; bebas debu remah + Boswellia, MSM, L-Karnitin, Zeolit &amp; Probiotik Generasi ke-3.", "No Added Sugar (steady GI) &amp; dust-free soft bite + Boswellia, MSM, L-Carnitine, Zeolite &amp; 3rd-gen probiotics.") + '</li>' +
              '</ul>' +
              '<details class="dz-ing-details" open><summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary><p>' + tx(bronchiIngId, bronchiIngEn) + '</p></details>' +
            '</div>' +
          '</div></article>' +

          '<article class="dz-pdp-block" style="margin-bottom:0;"><div class="dz-pdp-grid">' +
            buildStageGallery(softTearImgs, "dz-tear-stage", "DAZZLE Dog Soft Hand Cook Tear Stains") +
            '<div>' +
              '<span class="dz-eyebrow">DOG SOFT HAND COOK • TEAR STAIN &amp; SKIN BARRIER CARE</span>' +
              '<h3 class="dz-pdp-title">DAZZLE Dog Soft Hand Cook — Tear Stains</h3>' +
              '<p style="margin:0 0 12px;color:#334155;font-size:14.5px;">' + tx("Solusi pakan lembut fungsional eksklusif untuk noda air mata anjing semua tahap usia | Kemasan: 200g · 800g | Masa Simpan: 18 Bulan.", "Exclusive soft functional nutritional solution for tear staining across all dog life stages | Sizes: 200g · 800g | Shelf Life: 18 Months.") + '</p>' +
              '<div class="dz-spec-strip">' +
                '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Air / aw", "Moisture / aw") + '</small><strong>~18% / 0.65</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Tekstur", "Kibble") + '</small><strong>Hand-Cut Soft</strong></div>' +
              '</div>' +
              '<ul class="dz-benefit-list">' +
                '<li>' + tx("Zeolit Berpori: struktur mikro berpori yang membantu menyerap dan membuang racun dari dalam tubuh.", "Porous Zeolite: porous mineral structure helping remove metabolic toxins from the body.") + '</li>' +
                '<li>' + tx("Beta-Glukan: meredakan respons inflamasi akibat epifora &amp; porfirin, mengurangi produksi air mata berlebih, meningkatkan imunitas, dan membatasi reaksi alergi.", "Beta-Glucan: helps calm epiphora &amp; porphyrin eye inflammation, decrease excess tear secretion, boost immunity, and limit allergic reactions.") + '</li>' +
                '<li>' + tx("Omega-3 &amp; Rasio Optimal Omega-3:6: menghambat sitokin inflamasi untuk menormalkan sekresi air mata akibat radang hidung sekaligus meregenerasi skin barrier.", "Omega-3 &amp; Optimal Omega-3:6 Ratio: inhibits inflammatory cytokines to normalize nasal-related tear secretion while strengthening skin barrier regeneration.") + '</li>' +
                '<li>' + tx("Posisi nutrisi unggul sebagai suplemen/pakan lembut fungsional tanpa tambahan gula dengan Boswellia + MSM &amp; Probiotik Gen-3.", "Superior soft functional nutritional positioning with zero added sugar, Boswellia + MSM, and 3rd-generation probiotics.") + '</li>' +
              '</ul>' +
              '<details class="dz-ing-details" open><summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary><p>' + tx(tearIngId, tearIngEn) + '</p></details>' +
            '</div>' +
          '</div></article>' +
        '</div>' +
      '</section>' +

      /* 3. SEPARATED 1.6KG SPECIALTY DOG SERIES (HIGHER PROTEIN: CP 26% / CP 27%) */
      '<section id="dog-specialty" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><span class="dz-eyebrow">SEPARATED SPECIALTY SERIES • 1.6 KG (200G × 8 INNER-BAGS)</span><h2 class="dz-h2">' + tx("3. Lini Spesialisasi DAZZLE Dog — Organic 70% &amp; All-Stage Blend (1,6 kg)", "3. DAZZLE Dog Specialty Series — Organic 70% &amp; All-Stage Blend (1.6 kg)") + '</h2><p class="dz-sub">' + tx("Dikemas dalam 8 kantong dalam individual (@200g) untuk menjaga kesegaran—Bebas Babi, Bebas Hormon Tambahan, dan Bebas Antibiotik.", "Sealed in 8 hygienic 200g inner bags (1.6 kg) for lasting freshness—No Pork, No Added Hormones, and No Antibiotics.") + '</p></div>' +
          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.dogLambOrg70 + '" data-dz-zoom="' + pkg.dogLambOrg70 + '" alt="DAZZLE Dog Organic 70% Lamb"></div><div class="dz-spec16-body"><span class="dz-card-kicker">PREMIUM LINE (GOLD) • USDA ORGANIC 70%</span><h3>DAZZLE Dog Organic 70% Lamb</h3><div class="dz-pills"><span class="dz-pill is-green">CP 26% · CF 11%</span><span class="dz-pill">1.6 kg (200g × 8EA)</span><span class="dz-pill">NON-GMO · PORK FREE</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("70% bahan organik bersertifikat USDA (No GMO, No Antibiotics, No Hormones)", "70% USDA-certified organic ingredients (No GMO, No Antibiotics, No Hormones)") + '</li><li>' + tx("Domba segar Australia kaya asam amino &amp; antioksidan alami", "Australian fresh lamb with abundant amino acids &amp; natural antioxidants") + '</li><li>' + tx("Rasio CP/CF pencegah obesitas, probiotik usus &amp; ekstrak Yucca", "Proper CP/CF preventing obesity, intestinal probiotics &amp; Yucca odor care") + '</li></ul></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.dogSalmonOrg70 + '" data-dz-zoom="' + pkg.dogSalmonOrg70 + '" alt="DAZZLE Dog Organic 70% Salmon"></div><div class="dz-spec16-body"><span class="dz-card-kicker">PREMIUM LINE (GOLD) • USDA ORGANIC 70%</span><h3>DAZZLE Dog Organic 70% Salmon</h3><div class="dz-pills"><span class="dz-pill is-green">CP 26% · CF 11%</span><span class="dz-pill">1.6 kg (200g × 8EA)</span><span class="dz-pill">NON-GMO · PORK FREE</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("70% bahan organik bersertifikat USDA pereda sensitivitas alergi pakan", "70% USDA-certified organic recipe helping relieve dietary allergies") + '</li><li>' + tx("Salmon segar kaya asam lemak tak jenuh untuk kesehatan kulit &amp; bulu", "Fresh salmon rich in unsaturated fatty acids for skin &amp; coat health") + '</li><li>' + tx("Kelezatan tinggi, pencegahan obesitas, probiotik &amp; Yucca", "Extreme palatability, obesity-preventing CP/CF, probiotics &amp; Yucca") + '</li></ul></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.dogLambBlend16 + '" data-dz-zoom="' + pkg.dogLambBlend16 + '" alt="DAZZLE Dog All-Stage Blend"></div><div class="dz-spec16-body"><span class="dz-card-kicker">BASIC LINE (SILVER) • HOLISTIC BLEND</span><h3>DAZZLE Dog All-Stage (Blend Lamb &amp; Rice)</h3><div class="dz-pills"><span class="dz-pill is-green">CP 27% · CF 13%</span><span class="dz-pill">1.6 kg (200g×8) / 15 kg</span><span class="dz-pill">PORK FREE · NO AIR-HOLE</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("Keseimbangan nutrisi optimal lintas usia dengan domba segar Australia", "Optimal all-stage balance crafted with fresh Australian lamb") + '</li><li>' + tx("Rasio Kalsium : Fosfor seimbang (1:1) untuk kekuatan tulang &amp; gigi", "Balanced Calcium : Phosphorus (1:1) ratio for strong bones &amp; teeth") + '</li><li>' + tx("1,6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Ekstrak Yucca &amp; Probiotik", "1.6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Top-quality Yucca &amp; Probiotics") + '</li></ul></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 4. FEEDING TABLE, TRANSITION, FAQ, VIDEO, KR INFOGRAPHICS & FULL DOG GALLERY */
      '<section id="dog-guide" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("Panduan Takaran Harian, Transisi 7 Hari, FAQ &amp; Galeri Lengkap Dazzle Dog", "Daily Feeding Guidelines, 7-Day Transition, FAQs &amp; Complete Dazzle Dog Visuals") + '</h2></div>' +
          '<div class="dz-table-wrap" style="margin-bottom:24px;"><table class="dz-table"><thead><tr><th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th><th>' + tx("Pertumbuhan / Sangat Aktif", "Growing / Very Active") + '</th><th>' + tx("Dewasa Aktif", "Active Adult") + '</th><th>' + tx("Normal / Rumahan", "Normal Indoor") + '</th><th>' + tx("Kurang Aktif / Senior", "Less Active / Senior") + '</th></tr></thead><tbody>' +
            '<tr><td><strong>1 – 5 kg</strong></td><td>40 – 140 g</td><td>35 – 120 g</td><td>30 – 105 g</td><td>25 – 90 g</td></tr>' +
            '<tr><td><strong>5 – 10 kg</strong></td><td>140 – 235 g</td><td>120 – 205 g</td><td>105 – 175 g</td><td>90 – 150 g</td></tr>' +
            '<tr><td><strong>10 – 20 kg</strong></td><td>235 – 395 g</td><td>205 – 345 g</td><td>175 – 295 g</td><td>150 – 255 g</td></tr>' +
            '<tr><td><strong>20 – 30 kg</strong></td><td>395 – 535 g</td><td>345 – 465 g</td><td>295 – 400 g</td><td>255 – 345 g</td></tr>' +
            '<tr><td><strong>30 kg +</strong></td><td>535 g +</td><td>465 g +</td><td>400 g +</td><td>345 g +</td></tr>' +
          '</tbody></table></div>' +

          '<div class="dz-grid-2" style="margin-bottom:32px;">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">7-DAY TRANSITION PLAN</span><h3>' + tx("Jadwal Transisi Pakan 7 Hari", "7-Day Gradual Transition Plan") + '</h3><ul class="dz-benefit-list" style="margin-bottom:0;"><li><strong>' + tx("Hari 1–2:", "Days 1–2:") + '</strong> 25% DAZZLE + 75% ' + tx("pakan lama", "previous food") + '</li><li><strong>' + tx("Hari 3–4:", "Days 3–4:") + '</strong> 50% DAZZLE + 50% ' + tx("pakan lama", "previous food") + '</li><li><strong>' + tx("Hari 5–6:", "Days 5–6:") + '</strong> 75% DAZZLE + 25% ' + tx("pakan lama", "previous food") + '</li><li><strong>' + tx("Hari 7+:", "Day 7+:") + '</strong> 100% DAZZLE (' + tx("sediakan air minum bersih", "keep clean drinking water available") + ')</li></ul></div></article>' +
            '<article class="dz-card is-vivid"><div><span class="dz-card-kicker">PRODUCT FAQ</span><h3>' + tx("Pertanyaan Umum DAZZLE Dog", "DAZZLE Dog FAQs") + '</h3><p style="margin-bottom:8px;"><strong>Q1. ' + tx("Apakah cocok untuk anjing senior?", "Can I feed this to my senior dog?") + '</strong><br>' + tx("Ya, sinergi MSM + Boswellia merawat sendi yang menua dan daya cerna tinggi ramah bagi lambung senior.", "Yes—MSM + Boswellia support aging joints while high digestibility is gentle on senior stomachs.") + '</p><p><strong>Q2. ' + tx("Kibble 5mm vs 7mm?", "5mm vs 7mm kibble?") + '</strong><br>' + tx("5mm dikhususkan untuk ras kecil &amp; anak anjing; 7mm adalah ukuran universal pembersih plak yang juga mencegah anjing besar menelan tanpa mengunyah.", "5mm suits toy jaws &amp; puppies; 7mm is a universal plaque-cleaning size preventing larger breeds from bolting food.") + '</p></div></article>' +
          '</div>' +

          ((A.videos && A.videos.length) ? '<div style="margin-bottom:34px;">' + renderVideosBlock() + '</div>' : '') +
          renderImageGrid(dogAllGallery, "DAZZLE Dog Gallery") +
          renderKrInfographics(krDog, tx("Infografis Detail Nutrisi Dazzle Dog", "Dazzle Dog Detailed Nutritional Infographics")) +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 4: dazzle-cat.html — All Cat Products (Primary CP 32% + Specialty CP 34%/31% + KR Details)
     ========================================================================== */
  function renderDazzleCatPage() {
    var pkg = A.packages || {};
    var catMainImgs = uniq(scrapedImgs("cat-chicken-salmon").concat([pkg.catBag15Spec, pkg.catPouch70B, pkg.catPouch70A]).filter(Boolean));
    var krCat       = (A.extraPools && A.extraPools.krDetailCat) || [];
    var catAllGal   = uniq(customImgs("cat").concat(scrapedImgs("cat-chicken-salmon")).concat(stage01Urls("cat")));

    var catIngEn = "Dehydrated Chicken Meal, Dehydrated Salmon Meal, Corn, Soybean Meal, Wheat Flour, Wheat Bran, Chicken Oil, Beet Pulp, Corn Gluten Meal, Cranberry, Blueberry, Natural Flavor, Fish Meal, Sodium Chloride, Limestone, Fish Oil, MCP, Banana Powder, Egg Powder, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Vitacell, Choline Chloride, Taurine, Oligosaccharide, Lecithin, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), DL-Methionine, Propolis, Glucosamine, L-Lysine.";
    var catIngId = "Tepung Daging Ayam Terdehidrasi, Tepung Salmon Terdehidrasi, Jagung, Bungkil Kedelai, Tepung Terigu, Dedak Gandum, Minyak Ayam, Bubur Bit, Tepung Gluten Jagung, Cranberry, Blueberry, Perisa Alami, Tepung Ikan, Natrium Klorida, Batu Kapur, Minyak Ikan, MCP, Bubuk Pisang, Bubuk Telur, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Serat Vitacell, Kolin Klorida, Taurin, Oligosakarida, Lesitin, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), DL-Metionin, Propolis, Glukosamin, L-Lisin.";

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#cat-primary">' + tx("1. Dry Cat Chicken &amp; Salmon (CP 32%)", "1. Dry Cat Chicken &amp; Salmon (CP 32%)") + '</a>' +
        '<a class="dz-jump-chip" href="#cat-specialty">' + tx("2. Lini Spesialisasi Gluten-Free 1,6kg (CP 34% / 31%)", "2. Specialty Gluten-Free 1.6kg (CP 34% / 31%)") + '</a>' +
        '<a class="dz-jump-chip" href="#cat-feeding">' + tx("3. Analisis Terjamin, Takaran, Infografis &amp; Galeri", "3. Analysis, Feeding, Infographics &amp; Gallery") + '</a>' +
      '</div></div>' +

      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<span class="dz-eyebrow">DAZZLE CAT • SCIENTIFIC FELINE NUTRITION FROM SOUTH KOREA</span>' +
          '<h1 class="dz-h1">' + tx("Nutrisi Ilmiah untuk Kucing Sehat — <span>DAZZLE Cat</span>", "Scientifically Formulated Nutrition for Healthy Cats — <span>DAZZLE Cat</span>") + '</h1>' +
          '<p class="dz-lead" style="max-width:860px;margin-bottom:18px;">' +
            tx("Diteliti dan diproduksi di Korea Selatan untuk anak kucing, dewasa, dan senior: menjaga pH urin sedikit asam (pencegahan FLUTD), membersihkan plak melalui kibble segitiga, mengelola hairball dengan serat Vitacell, merawat rongga mulut dengan Propolis, serta melindungi sendi &amp; kulit bersama Boswellia + MSM.",
               "Researched and manufactured in South Korea for kittens, adults, and seniors: maintaining slightly acidic urinary pH (FLUTD care), removing plaque via triangular kibbles, managing hairballs with Vitacell fiber, supporting oral hygiene with Propolis, and protecting joints &amp; coat with Boswellia + MSM.") +
          '</p>' +
          '<div class="dz-pills">' +
            '<span class="dz-pill is-green">PORK FREE</span>' +
            '<span class="dz-pill is-green">PREVENT FLUTD (URINARY pH)</span>' +
            '<span class="dz-pill">TRIANGULAR DENTAL KIBBLE</span>' +
            '<span class="dz-pill">VITACELL HAIRBALL &amp; PROPOLIS</span>' +
            '<span class="dz-pill">GLUTEN-FREE 70% / 80% PROTEIN</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 1. PRIMARY CAT CHICKEN & SALMON */
      '<section id="cat-primary" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("1. Lini Utama Pakan Kering Kucing — Chicken &amp; Salmon (All Life Stages)", "1. Primary Dry Cat Food — Chicken &amp; Salmon (All Life Stages)") + '</h2><p class="dz-sub">' + tx("5 manfaat terbukti secara ilmiah dengan energi metabolisme 4.150 Kcal/kg dalam kemasan 70g, 1,5kg, dan 15kg.", "5 scientifically proven feline wellness benefits delivering 4,150 Kcal/kg metabolizable energy in 70g, 1.5kg, and 15kg packs.") + '</p></div>' +
          '<article class="dz-pdp-block" style="margin-bottom:0;"><div class="dz-pdp-grid">' +
            buildStageGallery(catMainImgs, "dz-cat-stage", "DAZZLE Cat Chicken & Salmon All Life Stages") +
            '<div>' +
              '<span class="dz-eyebrow">CAT DRY FOOD • ALL LIFE STAGES • TRIANGULAR KIBBLE</span>' +
              '<h3 class="dz-pdp-title">DAZZLE Cat Chicken &amp; Salmon — All Life Stages</h3>' +
              '<p style="margin:0 0 12px;color:#334155;font-size:14.5px;">' + tx("Target: Anak kucing, dewasa, dan senior semua ras | Kemasan: 70g · 1,5kg · 15kg | Masa Simpan: 18 Bulan | Buatan Korea Selatan (Sajo Dongone Co., Ltd.).", "Target Species: Kittens, adult cats, and senior cats | Sizes: 70g · 1.5kg · 15kg | Shelf Life: 18 Months | Origin: South Korea (Sajo Dongone Co., Ltd.).") + '</p>' +
              '<div class="dz-spec-strip">' +
                '<div class="dz-spec-box"><small>' + tx("Protein (Min)", "Protein (Min)") + '</small><strong>32.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>12.0%</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Energi (ME)", "Energy (ME)") + '</small><strong>4,150 Kcal/kg</strong></div>' +
                '<div class="dz-spec-box"><small>' + tx("Bentuk Kibble", "Kibble Shape") + '</small><strong>' + tx("Segitiga", "Triangular") + '</strong></div>' +
              '</div>' +
              '<ul class="dz-benefit-list">' +
                '<li>' + tx("Kibble Segitiga Pembersih Plak: mudah dikunyah &amp; ditelan oleh kucing segala ukuran sekaligus membantu mengangkat plak gigi.", "Triangular Kibble: easy to chew and swallow for cats of all sizes while helping remove dental plaque.") + '</li>' +
                '<li>' + tx("Kesehatan Saluran Kemih (FLUTD): protein ayam &amp; salmon bersama Cranberry &amp; Blueberry menjaga pH urin tetap sedikit asam.", "Urinary Tract Wellness (FLUTD): chicken &amp; salmon proteins with Cranberry &amp; Blueberry maintain a slightly acidic urinary pH.") + '</li>' +
                '<li>' + tx("Imunitas, Hairball &amp; Kilau Bulu: serat Vitacell &amp; oligosakarida melancarkan pengeluaran hairball, didukung Taurin, L-Lisin &amp; minyak ikan Omega-3.", "Immunity, Hairball &amp; Coat: Vitacell fiber &amp; oligosaccharides manage hairballs alongside Taurine, L-Lysine &amp; fish-oil Omega-3.") + '</li>' +
                '<li>' + tx("Sendi, Kucing Kurang Aktif &amp; Rongga Mulut: gizi seimbang untuk kucing rumahan, Boswellia + MSM + Glukosamin untuk sendi/kulit, dan Propolis untuk kesehatan mulut.", "Joint, Indoor Weight &amp; Oral Care: balanced calories for less-active indoor cats, Boswellia + MSM + Glucosamine for joints, and Propolis for oral care.") + '</li>' +
                '<li>' + tx("Kontrol Bau &amp; Anti-Sembelit: ekstrak Yucca Amerika Utara menekan bau feses; sinbiotik generasi ke-3 mencegah sembelit.", "Odor &amp; Gut Regularity: premium Yucca reduces litter-box odor while 3rd-gen synbiotics help prevent constipation.") + '</li>' +
              '</ul>' +
              '<details class="dz-ing-details" open><summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary><p>' + tx(catIngId, catIngEn) + '</p></details>' +
            '</div>' +
          '</div></article>' +
        '</div>' +
      '</section>' +

      /* 2. SEPARATED 1.6KG GLUTEN-FREE SPECIALTY CAT SERIES (HIGHER PROTEIN: CP 34% / CP 31%) */
      '<section id="cat-specialty" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><span class="dz-eyebrow">SEPARATED SPECIALTY SERIES • GLUTEN-FREE • 1.6 KG (200G × 8 INNER-BAGS)</span><h2 class="dz-h2">' + tx("2. Lini Spesialisasi Gluten-Free DAZZLE Cat — Ocean 70%, Animal 80% &amp; Blend", "2. DAZZLE Cat Gluten-Free Specialty Series — Ocean 70%, Animal 80% &amp; Blend") + '</h2><p class="dz-sub">' + tx("Bebas Gluten (No Gluten), Bebas Babi, Bebas Hormon Tambahan, dan Bebas Antibiotik dalam 8 kemasan dalam higienis (@200g).", "Strictly Gluten-Free, Pork-Free, Hormone-Free, and Antibiotic-Free—sealed in 8 hygienic 200g inner bags.") + '</p></div>' +
          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.catOcean70 + '" data-dz-zoom="' + pkg.catOcean70 + '" alt="DAZZLE Cat Ocean Protein 70%"></div><div class="dz-spec16-body"><span class="dz-card-kicker">PREMIUM LINE (GOLD) • GLUTEN FREE</span><h3>DAZZLE Cat Ocean Protein 70% (Ocean Fish)</h3><div class="dz-pills"><span class="dz-pill is-green">CP 34% · CF 12.5%</span><span class="dz-pill">1.6 kg (200g × 8EA)</span><span class="dz-pill">70% OCEAN PROTEIN</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("70% protein ikan laut berkualitas tinggi kaya DHA, EPA &amp; Omega-3 &amp; 6", "70% ocean protein rich in DHA, EPA &amp; salmon Omega-3 &amp; 6 fatty acids") + '</li><li>' + tx("Mencegah FLUTD &amp; menjaga kesehatan jantung kucing", "Helps prevent FLUTD and supports feline cardiac health") + '</li><li>' + tx("Hairball Care, Lactobacillus pencernaan &amp; kelezatan tinggi • Gluten-Free", "Hairball care, high-utilization Lactobacillus &amp; extreme palatability • Gluten-Free") + '</li></ul></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.catChicken80 + '" data-dz-zoom="' + pkg.catChicken80 + '" alt="DAZZLE Cat Animal Protein 80%"></div><div class="dz-spec16-body"><span class="dz-card-kicker">PREMIUM LINE (GOLD) • GLUTEN FREE</span><h3>DAZZLE Cat Animal Protein 80% (Chicken Cat)</h3><div class="dz-pills"><span class="dz-pill is-green">CP 34% · CF 13%</span><span class="dz-pill">1.6 kg (200g × 8EA)</span><span class="dz-pill">80% ANIMAL PROTEIN</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("80% protein daging hewani untuk kebutuhan kucing karnivora sejati", "80% animal meat protein tailored for obligate carnivores") + '</li><li>' + tx("Pencegahan FLUTD (pH urin sedikit asam), rendah garam &amp; anti-obesitas", "Prevents FLUTD via slightly acidic urine, low-sodium cardiac &amp; obesity care") + '</li><li>' + tx("Hairball Care &amp; Lactobacillus anti-sembelit • Gluten-Free", "Hairball care &amp; anti-constipation Lactobacillus • Gluten-Free") + '</li></ul></div></article>' +
            '<article class="dz-spec16-card"><div class="dz-spec16-img"><img src="' + pkg.catBlend16 + '" data-dz-zoom="' + pkg.catBlend16 + '" alt="DAZZLE Cat All-Stage Blend"></div><div class="dz-spec16-body"><span class="dz-card-kicker">BASIC LINE (SILVER) • GLUTEN FREE BLEND</span><h3>DAZZLE Cat All-Stage (Blend Chicken &amp; Salmon)</h3><div class="dz-pills"><span class="dz-pill is-green">CP 31% · CF 11%</span><span class="dz-pill">1.6 kg (200g×8) / 15 kg</span><span class="dz-pill">GLUTEN FREE · NO AIR-HOLE</span></div><ul class="dz-benefit-list" style="margin:4px 0 0;"><li>' + tx("Mencegah FLUTD lewat pH urin sedikit asam, rendah natrium &amp; BV tinggi", "Helps prevent FLUTD by slight urine acidity; low-sodium &amp; high BV") + '</li><li>' + tx("Serat Hairball Care, anti-sembelit &amp; ekstrak Yucca pengurang bau", "Hairball fiber care, anti-constipation &amp; top-quality Yucca extract") + '</li><li>' + tx("Kemasan 1,6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Gluten-Free", "1.6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Gluten-Free") + '</li></ul></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 3. GUARANTEED ANALYSIS, FEEDING GUIDE, KR INFOGRAPHICS & FULL CAT GALLERY */
      '<section id="cat-feeding" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head"><h2 class="dz-h2">' + tx("Analisis Terjamin, Panduan Takaran Harian &amp; Galeri Lengkap Dazzle Cat", "Guaranteed Analysis, Daily Feeding Guidelines &amp; Complete Dazzle Cat Visuals") + '</h2></div>' +
          '<div class="dz-grid-2" style="margin-bottom:32px;">' +
            '<div class="dz-table-wrap"><table class="dz-table" style="min-width:100%;"><thead><tr><th>' + tx("Komponen Nutrisi", "Guaranteed Analysis") + '</th><th>' + tx("Nilai Resmi", "Official Value") + '</th></tr></thead><tbody>' +
              '<tr><td><strong>' + tx("Protein Kasar (Min)", "Crude Protein (Min)") + '</strong></td><td><strong>32.0%</strong></td></tr>' +
              '<tr><td><strong>' + tx("Lemak Kasar", "Crude Fat") + '</strong></td><td><strong>12.0%</strong></td></tr>' +
              '<tr><td>' + tx("Serat Kasar (Maks) / Abu Kasar (Maks)", "Crude Fiber (Max) / Crude Ash (Max)") + '</td><td>4.0% / 9.0%</td></tr>' +
              '<tr><td>' + tx("Kalsium (Min) / Fosfor (Min)", "Calcium (Min) / Phosphorus (Min)") + '</td><td>1.2% / 0.8%</td></tr>' +
              '<tr><td>' + tx("Kadar Air (Maks)", "Moisture (Max)") + '</td><td>14.0%</td></tr>' +
              '<tr><td><strong>' + tx("Energi Metabolisme (Min)", "Metabolizable Energy (Min)") + '</strong></td><td><strong>4,150 Kcal/kg</strong></td></tr>' +
            '</tbody></table></div>' +

            '<div class="dz-table-wrap"><table class="dz-table" style="min-width:100%;"><thead><tr><th>' + tx("Tahap Usia Kucing", "Feline Life Stage") + '</th><th>' + tx("Berat Badan", "Body Weight") + '</th><th>' + tx("Takaran / Hari", "Daily Portion") + '</th></tr></thead><tbody>' +
              '<tr><td>' + tx("Anak Kucing (< 4 bulan)", "Kitten (< 4 months)") + '</td><td>0.5 – 1.8 kg</td><td>35 – 65 g</td></tr>' +
              '<tr><td>' + tx("Anak Kucing (4 – 8 bulan)", "Kitten (4 – 8 months)") + '</td><td>1.8 – 3.2 kg</td><td>60 – 85 g</td></tr>' +
              '<tr><td>' + tx("Anak Kucing (8 – 12 bulan)", "Kitten (8 – 12 months)") + '</td><td>3.0 – 4.2 kg</td><td>65 – 90 g</td></tr>' +
              '<tr><td>' + tx("Kucing Dewasa (1+ tahun)", "Adult Cat (1+ years)") + '</td><td>3.0 – 5.0 kg</td><td>50 – 80 g</td></tr>' +
              '<tr><td>' + tx("Kucing Dewasa Besar", "Adult Cat (Large)") + '</td><td>5.0 – 7.0 kg</td><td>80 – 105 g</td></tr>' +
              '<tr><td>' + tx("Kucing Senior (7+ tahun)", "Senior Cat (7+ years)") + '</td><td>3.0 – 5.5 kg</td><td>45 – 75 g</td></tr>' +
            '</tbody></table></div>' +
          '</div>' +

          renderImageGrid(catAllGal, "DAZZLE Cat Gallery") +
          renderKrInfographics(krCat, tx("Infografis Detail Nutrisi Dazzle Cat", "Dazzle Cat Detailed Nutritional Infographics")) +
        '</div>' +
      '</section>'
    );
  }

  /* ---------------- EVENTS & RENDER ---------------- */
  function ensureLightbox() {
    var lb = document.getElementById("dz-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dz-lightbox";
      lb.innerHTML = '<img id="dz-lightbox-img" src="" alt="DAZZLE Visual">';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    return lb;
  }

  function bindEvents() {
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
    });
    var mb = document.getElementById("dz-mob-toggle"), md = document.getElementById("dz-mob-drawer");
    if (mb && md) mb.addEventListener("click", function () { md.classList.toggle("is-open"); });

    document.querySelectorAll("[data-stage-target]").forEach(function (tb) {
      tb.addEventListener("click", function () {
        var tid = tb.getAttribute("data-stage-target"), src = tb.getAttribute("data-stage-src"), el = document.getElementById(tid);
        if (el && src) {
          el.src = src; el.setAttribute("data-dz-zoom", src);
          if (tb.parentElement) tb.parentElement.querySelectorAll(".dz-stage-tbtn").forEach(function (x) { x.classList.remove("is-active"); });
          tb.classList.add("is-active");
        }
      });
    });

    var lb = ensureLightbox(), lbImg = document.getElementById("dz-lightbox-img");
    document.querySelectorAll("[data-dz-zoom]").forEach(function (el) {
      el.addEventListener("click", function () {
        var s = el.getAttribute("data-dz-zoom") || el.getAttribute("src");
        if (s && lbImg) { lbImg.src = s; lb.classList.add("is-open"); }
      });
    });
  }

  function renderAll() {
    var app = document.getElementById("dz-app");
    if (!app) return;
    var p = pageId();
    var body = p === "brand-story" ? renderBrandStoryPage()
             : p === "dazzle-dog"  ? renderDazzleDogPage()
             : p === "dazzle-cat"  ? renderDazzleCatPage()
             : renderHomePage();
    app.innerHTML = renderHeader() + '<main>' + body + '</main>' + renderFooter();
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderAll);
  else renderAll();
})();