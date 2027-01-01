/* ==========================================================================
   DAZZLE Pet Food — Official Brand & Product Showcase Engine (Final v3)
   - Default Language: Bahasa Indonesia (Ind) + Top-Right Ind | En Toggle
   - Header: *sc - sistarcompany + Brand Story, Dazzle Dog, Dazzle Cat, sisPet Inc.
   - Footer: ONLY sistar company, sispet inc., pt. sistar indonesia + 2 emails
   - Zero Omission: 6 scraped dazzlepetfood.com pages + 100% of attached PDF/PPTs,
     all stage01 images, all stage01 videos, and PPTX embedded visuals
   ========================================================================== */
(function () {
  "use strict";

  var A = window.DAZZLE_ASSETS || { packages: {}, scraped: {}, stage01Images: [], stage01Videos: [], pptxMedia: [] };
  var STORAGE_KEY = "dazzle_lang_v3";

  function getInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search || "").get("lang");
      if (q === "en" || q === "id") return q;
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {}
    return "id"; // Default Bahasa Indonesia ("Ind")
  }

  var currentLang = getInitialLang();

  function tx(idStr, enStr) {
    return currentLang === "en" ? (enStr || idStr) : idStr;
  }

  function setLang(lang) {
    currentLang = (lang === "en") ? "en" : "id";
    try { window.localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    document.documentElement.setAttribute("lang", currentLang);
    renderAll();
  }

  function pageId() {
    return document.body.getAttribute("data-dz-page") || "home";
  }

  function uniqUrls(arr) {
    var out = [];
    var seen = {};
    (arr || []).forEach(function (u) {
      if (u && typeof u === "string" && !seen[u]) {
        seen[u] = true;
        out.push(u);
      }
    });
    return out;
  }

  function scrapedImgs(key) {
    return (A.scraped && A.scraped[key] && A.scraped[key].images) ? A.scraped[key].images : [];
  }

  function allStage01ImgUrls() {
    return (A.stage01Images || []).map(function (item) { return item.url; });
  }

  function stage01FilteredUrls(mode) {
    var list = A.stage01Images || [];
    return list.filter(function (item) {
      var n = (item.name || "").toLowerCase();
      var isCatOnly = /(7761|7763|7764|8275|8287|8288|cat|ocean)/.test(n) && !/kakaotalk/.test(n);
      var isDogOnly = /(7762|7765|7766|8274|8289|8291|dog|lamb|bronchi|tear)/.test(n) && !/kakaotalk/.test(n);
      if (mode === "dog") return !isCatOnly;
      if (mode === "cat") return !isDogOnly;
      return true;
    }).map(function (item) { return item.url; });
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
            '<div class="dz-lang-toggle" role="group" aria-label="Language Switcher">' +
              '<button type="button" class="dz-lang-btn' + (currentLang === "id" ? " is-active" : "") + '" data-set-lang="id">Ind</button>' +
              '<span class="dz-lang-sep">|</span>' +
              '<button type="button" class="dz-lang-btn' + (currentLang === "en" ? " is-active" : "") + '" data-set-lang="en">En</button>' +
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
            '<a href="mailto:sc@sistarcompany.com">sc@sistarcompany.com</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  /* ---------------- MEDIA HELPERS ---------------- */
  function buildStageGallery(images, stageId, altText) {
    var list = uniqUrls(images);
    if (!list.length && A.packages && A.packages.familyLineup7) {
      list = [A.packages.familyLineup7];
    }
    var lead = list[0] || "";
    var thumbs = "";
    if (list.length > 1) {
      thumbs = '<div class="dz-stage-thumbs">' + list.slice(0, 14).map(function (u, i) {
        return '<button type="button" class="dz-stage-tbtn' + (i === 0 ? " is-active" : "") + '" data-stage-target="' + stageId + '" data-stage-src="' + u + '">' +
          '<img src="' + u + '" alt="' + altText + ' ' + (i + 1) + '" loading="lazy"></button>';
      }).join("") + '</div>';
    }
    return (
      '<div class="dz-visual-stage">' +
        '<img id="' + stageId + '" src="' + lead + '" data-dz-zoom="' + lead + '" alt="' + altText + '">' +
        thumbs +
      '</div>'
    );
  }

  /* Renders ALL videos in storage\stage01 (zero video omission) */
  function renderAllVideosSection() {
    var vids = A.stage01Videos || [];
    if (!vids.length) return "";
    return vids.map(function (v, idx) {
      return (
        '<div class="dz-video-card"' + (idx > 0 ? ' style="margin-top:22px;"' : '') + '>' +
          '<div>' +
            '<video class="dz-video-player" src="' + v.url + '" controls playsinline preload="metadata"></video>' +
          '</div>' +
          '<div>' +
            '<span class="dz-eyebrow">' + tx("REAKSI NYATA ANJING • KELEZATAN DAZZLE", "REAL PET EXCITEMENT • DAZZLE PALATABILITY") + '</span>' +
            '<h3 style="font-size:24px;font-weight:800;margin:0 0 12px;color:#0F172A;">' +
              tx("Antusiasme Tak Sabar Menanti Hidangan DAZZLE", "Unmistakable Excitement Waiting for DAZZLE Mealtime") +
            '</h3>' +
            '<p style="font-size:14.8px;color:#334155;margin:0 0 16px;line-height:1.74;">' +
              tx(
                "Momen nyata anjing kesayangan yang menatap penuh harap menanti porsi DAZZLE disajikan. Teknologi penguat rasa DAZZLE Premix (memperkaya sinyal asam glutamat umami alami 3–4 kali lebih tinggi dibandingkan kibble standar) dan 99,15% lemak hewani murni membuat anjing maupun kucing pemilih langsung jatuh cinta sejak sajian pertama.",
                "Real moment of an eager companion waiting impatiently for DAZZLE to be served. Powered by DAZZLE’s proprietary umami-amplifying premix (delivering 3–4× stronger natural glutamic savoriness than generic dry food) and 99.15% pure animal fat, even picky pets fall in love from the very first bowl."
              ) +
            '</p>' +
            '<div class="dz-pills">' +
              '<span class="dz-pill is-green">4.9 / 5 ' + tx("KEPUASAN", "SATISFACTION") + '</span>' +
              '<span class="dz-pill is-green">92% ' + tx("PEMBELIAN ULANG", "REPURCHASE") + '</span>' +
              '<span class="dz-pill">DAZZLE UMAMI PREMIX</span>' +
              '<span class="dz-pill">99.15% ' + tx("LEMAK HEWANI", "ANIMAL FAT") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function renderImageGrid(urls, altPrefix) {
    var list = uniqUrls(urls);
    if (!list.length) return "";
    return (
      '<div class="dz-gal-grid">' +
        list.map(function (u, idx) {
          return '<div class="dz-gal-box"><img src="' + u + '" data-dz-zoom="' + u + '" alt="' + altPrefix + ' ' + (idx + 1) + '" loading="lazy"></div>';
        }).join("") +
      '</div>'
    );
  }

  /* ==========================================================================
     PAGE 1: index.html — Main Landing Page (Mirrors dazzlepetfood.com in Ind/En)
     ========================================================================== */
  function renderHomePage() {
    var pkg = A.packages || {};
    var homeImgs = uniqUrls([pkg.familyLineup7].concat(scrapedImgs("home")));
    var dogPreview = scrapedImgs("dog-lamb-rice")[0] || pkg.dogLambBlend16 || pkg.familyLineup7;
    var catPreview = scrapedImgs("cat-chicken-salmon")[0] || pkg.catBlend16 || pkg.familyLineup7;
    var storyPreview = scrapedImgs("introduction")[0] || scrapedImgs("pet-food")[0] || pkg.dogSalmonOrg70 || pkg.familyLineup7;

    return (
      /* 1. HERO SHOWCASE */
      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<div class="dz-hero-grid">' +
            '<div>' +
              '<span class="dz-eyebrow">' + tx("PAKAN HEWAN PREMIUM DARI KOREA SELATAN", "PREMIUM PET FOOD FROM SOUTH KOREA") + '</span>' +
              '<h1 class="dz-h1">' +
                tx(
                  "DAZZLE Pet Food — <span>Kesehatan &amp; Nutrisi Sejati</span> untuk Masa Depan Gemilang Hewan Kesayangan",
                  "DAZZLE Pet Food — <span>Premium Health &amp; Real Nutrition</span> for the Dazzling Future of Pets"
                ) +
              '</h1>' +
              '<div class="dz-quote-bar">“Beyond Science, It’s Just DAZZLE.” — “Supplying healthier and safer products for the dazzling future of pets”</div>' +
              '<p class="dz-lead">' +
                tx(
                  "Formula unik DAZZLE menciptakan cita rasa lezat yang menggugah selera makan sekaligus menghadirkan kesehatan dan umur panjang di setiap kemasan. Dikembangkan berdasarkan riset ilmiah para ahli di Korea Selatan—bahkan mendukung pemulihan hewan pasca-sakit—serta telah didistribusikan ke rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di seluruh Korea.",
                  "DAZZLE’s unique formula creates an irresistible flavor that stimulates appetite while delivering health and longevity in every bag. Developed through scientific research by specialists in South Korea—even supporting pets newly recovered from illness—and distributed across veterinary hospitals, dog training schools, and pet spas throughout South Korea."
                ) +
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
                '<span class="dz-pill">3RD-GEN PROBIOTICS</span>' +
                '<span class="dz-pill">BOSWELLIA + MSM</span>' +
              '</div>' +
            '</div>' +
            buildStageGallery(homeImgs, "dz-home-stage", "DAZZLE Official Lineup") +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. THREE SIGNATURE GATEWAYS FROM DAZZLEPETFOOD.COM */
      '<section class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Berikan Nutrisi Sejati dengan DAZZLE untuk Kesehatan Nyata", "Give Real Nutrition with DAZZLE Pet Food for Real Health") + '</h2>' +
            '<p class="dz-sub">' + tx("Menggunakan bahan baku pilihan dan daging segar asli untuk menghadirkan 100% protein berbasis hewani/laut yang merangsang nafsu makan anjing dan kucing Anda.", "Using premium ingredients and real fresh meat to provide animal- and ocean-based protein that delivers real nutrition and stimulates your pet’s appetite.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + dogPreview + '" data-dz-zoom="' + dogPreview + '" alt="Dazzle Dog"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">DAZZLE DOG</span>' +
                '<h3 style="margin:0;font-size:20px;font-weight:800;">' + tx("Sajikan Hidangan Lezat untuk Anjing Anda di Sini", "Treat Your Dog to a Delicious Meal Here") + '</h3>' +
                '<p style="margin:0;font-size:14px;color:#334155;">' +
                  tx("Pakan Kering Lamb &amp; Rice (Small Breed 5mm &amp; All Life Stages 7mm, CP 28%), Soft Hand Cook Fungsional (Bronchi &amp; Tear Stains, CP 23%), serta Lini Spesialisasi Organic 70% &amp; Blend 1,6kg (CP 26%–27%).",
                     "Dry Lamb &amp; Rice (Small Breed 5mm &amp; All Life Stages 7mm, CP 28%), Functional Soft Hand Cook (Bronchi &amp; Tear Stains, CP 23%), plus Specialty Organic 70% &amp; Blend 1.6kg series (CP 26%–27%).") +
                '</p>' +
                '<a class="dz-btn dz-btn-primary" style="margin-top:auto;" href="./dazzle-dog.html">' + tx("Lihat Semua Produk Anjing →", "Explore Dazzle Dog →") + '</a>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + catPreview + '" data-dz-zoom="' + catPreview + '" alt="Dazzle Cat"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">DAZZLE CAT</span>' +
                '<h3 style="margin:0;font-size:20px;font-weight:800;">' + tx("Sajikan Hidangan Lezat untuk Kucing Anda di Sini", "Treat Your Cat to a Delicious Meal Here") + '</h3>' +
                '<p style="margin:0;font-size:14px;color:#334155;">' +
                  tx("Kibble segitiga Chicken &amp; Salmon All Life Stages (CP 32%, 4.150 Kcal/kg, pH urin FLUTD &amp; hairball) beserta Lini Spesialisasi Gluten-Free Ocean 70%, Animal 80% &amp; Blend 1,6kg (CP 31%–34%).",
                     "Triangular Chicken &amp; Salmon All Life Stages kibble (CP 32%, 4,150 Kcal/kg, FLUTD urinary pH &amp; hairball care) plus Specialty Gluten-Free Ocean 70%, Animal 80% &amp; Blend 1.6kg (CP 31%–34%).") +
                '</p>' +
                '<a class="dz-btn dz-btn-primary" style="margin-top:auto;" href="./dazzle-cat.html">' + tx("Lihat Semua Produk Kucing →", "Explore Dazzle Cat →") + '</a>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + storyPreview + '" data-dz-zoom="' + storyPreview + '" alt="Brand Story"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">BRAND STORY</span>' +
                '<h3 style="margin:0;font-size:20px;font-weight:800;">' + tx("Sains Nutrisi, DAZZLE Premix &amp; Standar Kualitas Korea", "Nutritional Science, DAZZLE Premix &amp; Korean Quality") + '</h3>' +
                '<p style="margin:0;font-size:14px;color:#334155;">' +
                  tx("3 Janji &amp; 6 Nilai Inti DAZZLE, keunggulan DAZZLE Premix vs 71,4% perisa generik pasar, Slow Baking (~18% air, aw 0,65), Tanpa Tambahan Gula, Sinbiotik Gen-3, Boswellia + MSM, dan standar HACCP Korea.",
                     "DAZZLE’s 3 Promises &amp; 6 Core Values, DAZZLE Premix vs 71.4% generic market flavorings, Slow Baking (~18% moisture, 0.65 aw), No Added Sugar, 3rd-Gen Synbiotics, Boswellia + MSM, and Korean HACCP quality.") +
                '</p>' +
                '<a class="dz-btn dz-btn-outline" style="margin-top:auto;" href="./brand-story.html">' + tx("Pelajari Brand Story →", "Read Brand Story →") + '</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 3. THREE PROMISES + SIX NUTRITIONAL PILLARS FROM DAZZLEPETFOOD.COM */
      '<section class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Tiga Janji &amp; Keunggulan Resep Ilmiah DAZZLE", "Three Promises &amp; Core Recipe Highlights of DAZZLE") + '</h2>' +
            '<p class="dz-sub">' + tx("Dirancang hingga ke kesehatan organ terkecil dengan daya cerna tinggi, keseimbangan pH kemih, perlindungan sendi, dan mikrobioma usus yang kuat.", "Engineered down to the smallest organs with high digestibility, urinary pH balance, joint protection, and resilient gut microbiome support.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">PROMISE 01 • REAL MEAT</span><h3>' + tx("Nutrisi Seimbang Secara Alami", "Naturally Balanced Nutrition") + '</h3><p>' + tx("28% Protein pada pakan kering anjing &amp; 32%–34% Protein pada pakan kucing dari daging asli (domba, ayam, salmon) Bebas Babi—ditambah vitamin A, B, C, D, dan E dari tomat, bit, dan 9 sayur-buah alami tanpa pengisi kosong.", "28% Protein in dry dog meals &amp; 32%–34% Protein in cat recipes from real Pork-Free meat (lamb, chicken, salmon)—plus Vitamins A, B, C, D, and E from tomatoes, beetroot, and 9 natural produce items with zero empty fillers.") + '</p></div></article>' +
            '<article class="dz-card is-sky"><div><span class="dz-card-kicker">PROMISE 02 • EXPERT STANDARDS</span><h3>' + tx("Standar Formulasi Para Ahli Korea", "Expert-Formulated Korean Standards") + '</h3><p>' + tx("Domba mudah dicerna &amp; minim risiko alergi bagi anjing yang sensitif ayam; salmon &amp; ayam menjaga kestabilan pH urin kucing (mencegah gangguan saluran kemih akibat kurang minum); dilengkapi Boswellia + MSM perawat sendi &amp; patela.", "Easily digestible lamb serves dogs sensitive to chicken; salmon &amp; chicken help maintain stable feline urinary pH; optimal ratios of Boswellia + MSM protect aging joints, patellar stability, and skin vitality.") + '</p></div></article>' +
            '<article class="dz-card is-amber"><div><span class="dz-card-kicker">PROMISE 03 • GUT &amp; YUCCA</span><h3>' + tx("Probiotik Generasi ke-3 &amp; Daun Yucca 90%", "3rd-Gen Probiotics &amp; 90% North American Yucca") + '</h3><p>' + tx("Sinbiotik generasi ke-3 bertahan melewati asam lambung untuk daya cerna hingga 85% serta membantu adaptasi pergantian pakan pada lambung sensitif, dipadukan ekstrak Yucca Amerika Utara (konsentrasi 90%) penekan gas bau NH3 &amp; H2S.", "Acid-surviving 3rd-gen synbiotics reach up to 85% digestibility and ease dietary transitions for sensitive stomachs, paired with authentic North American Yucca extract (90% concentration) reducing NH3 &amp; H2S fecal odor gases.") + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 4. REAL FEEDING VIDEO SECTION */
      (A.stage01Videos && A.stage01Videos.length
        ? '<section class="dz-sec"><div class="dz-container">' + renderAllVideosSection() + '</div></section>'
        : '') +

      /* 5. HOME & PACKAGE VISUAL SHOWCASE */
      '<section class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Galeri Visual Resmi DAZZLE", "Official DAZZLE Visual Showcase") + '</h2>' +
            '<p class="dz-sub">' + tx("Klik gambar mana pun untuk melihat detail visual resmi DAZZLE dalam resolusi penuh.", "Click any image below to inspect official DAZZLE visuals in full resolution.") + '</p>' +
          '</div>' +
          renderImageGrid(uniqUrls(scrapedImgs("home").concat([pkg.familyLineup7, pkg.dogBag15Spec, pkg.catBag15Spec, pkg.dogPouch70B, pkg.catPouch70B]).filter(Boolean)), "DAZZLE Home Visual") +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 2: brand-story.html — Brand Story (100% of Intro, Pet-Food, PDF & All 3 PPTXs)
     ========================================================================== */
  function renderBrandStoryPage() {
    var pkg = A.packages || {};
    var introAndPetFoodImgs = uniqUrls(scrapedImgs("introduction").concat(scrapedImgs("pet-food")));
    var pptImgs = uniqUrls((A.pptxMedia || []).map(function (m) { return m.url; }));
    var heroList = uniqUrls([introAndPetFoodImgs[0], pkg.familyLineup7].concat(introAndPetFoodImgs.slice(1, 8)).filter(Boolean));
    var masterArchiveImgs = uniqUrls(introAndPetFoodImgs.concat(pptImgs).concat(allStage01ImgUrls()));

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#bs-promises">' + tx("3 Janji &amp; 6 Nilai Inti", "3 Promises &amp; 6 Core Values") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-palatability">' + tx("DAZZLE Premix &amp; Uji Konsumen Korea", "DAZZLE Premix &amp; Korean Market Proof") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-clinical">' + tx("Sains Klinis Sendi, Usus &amp; Daya Cerna", "Clinical Joint, Gut &amp; Digestibility Science") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-baking">' + tx("Slow Baking, aw 0,65 &amp; Bebas Gula", "Slow Baking, 0.65 aw &amp; Sugar-Free") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-quality">' + tx("Kualitas HACCP, Kemasan &amp; Roadmap", "HACCP Quality, Packaging &amp; Roadmap") + '</a>' +
        '<a class="dz-jump-chip" href="#bs-visuals">' + tx("Video &amp; Arsip Visual Lengkap", "Video &amp; Complete Visual Archive") + '</a>' +
      '</div></div>' +

      /* 1. HERO: ABOUT DAZZLE */
      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<div class="dz-hero-grid">' +
            '<div>' +
              '<span class="dz-eyebrow">BRAND STORY • BEYOND SCIENCE, IT’S JUST DAZZLE</span>' +
              '<h1 class="dz-h1">' +
                tx(
                  "Menghadirkan Produk <span>Lebih Sehat &amp; Aman</span> untuk Masa Depan Gemilang Hewan Kesayangan",
                  "Supplying <span>Healthier and Safer</span> Products for the Dazzling Future of Pets"
                ) +
              '</h1>' +
              '<p class="dz-lead">' +
                tx(
                  "DAZZLE adalah perusahaan spesialis pakan anjing dan kucing premium dari Korea Selatan. Produk DAZZLE berfokus meningkatkan kesehatan hewan peliharaan—bahkan bagi hewan yang baru pulih dari sakit—membantu mereka hidup lebih sehat dan berumur panjang. Dikembangkan melalui riset ilmiah oleh para ahli nutrisi di Korea Selatan, produk DAZZLE telah didistribusikan ke rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di Korea.",
                  "DAZZLE specializes in premium dog and cat food products from South Korea. Our products focus on improving pet health—even for pets newly recovered from illness—helping them live healthier and longer lives. Developed based on scientific research with formulations designed by experts in South Korea, DAZZLE products have been distributed to veterinary hospitals, dog training schools, and pet spas across Korea."
                ) +
              '</p>' +
              '<div class="dz-pills">' +
                '<span class="dz-pill is-green">MADE IN SOUTH KOREA</span>' +
                '<span class="dz-pill is-green">PORK FREE</span>' +
                '<span class="dz-pill">HACCP &amp; SGS CERTIFIED</span>' +
                '<span class="dz-pill">USDA ORGANIC INGREDIENTS</span>' +
                '<span class="dz-pill">RCEP CERTIFIED EXPORTER</span>' +
              '</div>' +
            '</div>' +
            buildStageGallery(heroList, "dz-bs-stage", "DAZZLE Brand Story") +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. THREE PROMISES & SIX CORE VALUES */
      '<section id="bs-promises" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Tiga Janji Utama &amp; Enam Nilai Inti DAZZLE", "DAZZLE’s Three Promises &amp; Six Core Values") + '</h2>' +
            '<p class="dz-sub">' + tx("Nutrisi seimbang alami, standar formulasi ahli untuk pencegahan gangguan kesehatan hewan, probiotik generasi ke-3, serta material kemasan pelindung kesegaran.", "Naturally balanced nutrition, scientifically designed formulas for pet health concerns, 3rd-generation probiotics, and advanced freshness packaging.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">CORE VALUE 01</span><h3>' + tx("1. Organic 70% (Bersertifikat USDA)", "1. Organic 70% (USDA Certified)") + '</h3><p>' + tx("Lini organik DAZZLE menggunakan 70% bahan organik bersertifikat USDA—bebas GMO, bebas pestisida pertanian, bebas hormon tambahan, dan bebas antibiotik untuk membantu meredakan alergi pakan.", "DAZZLE’s organic line uses 70% USDA-certified organic ingredients—free from GMOs, added hormones, and antibiotics to help relieve dietary allergies.") + '</p></div></article>' +
            '<article class="dz-card is-sky"><div><span class="dz-card-kicker">CORE VALUE 02</span><h3>' + tx("2. Protein Tinggi Hewani/Laut &amp; Pork-Free", "2. High Ocean/Animal Protein &amp; No Pork") + '</h3><p>' + tx("Mengutamakan daging domba segar Australia, ayam segar tanpa by-products, dan salmon/ikan laut dengan jaminan 100% Bebas Babi (Pork-Free)—tanpa protein semu dari bulu atau pengisi nabati murah.", "Prioritizes clean Australian lamb, by-product-free fresh chicken, and salmon/ocean fish with strict Pork-Free assurance—never using hair/fur derivatives or cheap plant protein inflation.") + '</p></div></article>' +
            '<article class="dz-card is-amber"><div><span class="dz-card-kicker">CORE VALUE 03</span><h3>' + tx("3. Kelezatan Terbaik (DAZZLE Premix)", "3. Best Palatability &amp; Rich Nutrition") + '</h3><p>' + tx("DAZZLE Premix memperkaya asam glutamat alami untuk menguatkan rasa gurih umami 3–4 kali lipat dibandingkan pakan kering standar sekaligus mendorong hewan minum lebih banyak air tanpa tinggi natrium.", "DAZZLE Premix naturally enhances glutamic acid to intensify savory umami flavor—delivering 3–4× greater palatability than standard dry kibble while encouraging water intake without high sodium.") + '</p></div></article>' +
            '<article class="dz-card is-green"><div><span class="dz-card-kicker">CORE VALUE 04</span><h3>' + tx("4. Diet Holistik Human-Grade &amp; Tanpa Pengisi Kosong", "4. Holistic Human-Grade Diets &amp; Zero Empty Fillers") + '</h3><p>' + tx("Pakan DAZZLE TIDAK mengandung bahan non-Human-Grade dan TIDAK memakai empty fillers (topping tanpa nilai gizi yang hanya memberi rasa kenyang semu). Bentuk, kekerasan, dan ukuran kibble dirancang sesuai usia.", "Our food excludes non-human-grade ingredients and empty fillers that give a false sense of fullness with zero nutrition. Kibble shape, hardness, and size are engineered for each life stage.") + '</p></div></article>' +
            '<article class="dz-card"><div><span class="dz-card-kicker">CORE VALUE 05</span><h3>' + tx("5. Asam Amino Lengkap, 99,15% Lemak Murni &amp; 9 Sayur-Buah", "5. Complete Amino Balance, 99.15% Pure Lipid &amp; 9 Produce") + '</h3><p>' + tx("Keseimbangan asam amino dari daging asli dan lemak hewani murni (kemurnian >99%), diperkaya antioksidan alami serta vitamin A, B, C, D, E dari tomat, bit, pisang, apel, jeruk, brokoli, peterseli, mangga, dan stroberi.", "Balanced amino-acid profile paired with high-purity (99.15%) fresh animal fat and natural antioxidants + Vitamins A, B, C, D, E from tomato, beet, banana, apple, orange, broccoli, parsley, mango, and strawberry.") + '</p></div></article>' +
            '<article class="dz-card is-sky"><div><span class="dz-card-kicker">CORE VALUE 06</span><h3>' + tx("6. Probiotik Gen-3, Boswellia+MSM &amp; Yucca Amerika Utara", "6. Top-Quality Probiotics, Boswellia+MSM &amp; Yucca Extract") + '</h3><p>' + tx("Sinbiotik generasi ke-3 mendukung daya cerna hingga 85%, sinergi Boswellia + MSM merawat sendi &amp; kulit, serta ekstrak Yucca Amerika Utara berkonsentrasi tinggi mengurangi bau amonia (NH3) dan H2S pada feses.", "3rd-generation synbiotics target 85%+ digestibility, Boswellia + MSM protect joints and skin, and high-grade North American Yucca extract suppresses NH3 and H2S stool odor.") + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 3. MARKET PALATABILITY BREAKTHROUGH & KOREAN CONSUMER REVIEWS (DAZZLE.pptx + Product_ENG.pptx) */
      '<section id="bs-palatability" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<span class="dz-eyebrow">GAME CHANGER • PALATABILITY AMPLIFIER &amp; KOREAN MARKET FEEDBACK</span>' +
            '<h2 class="dz-h2">' + tx("Mengatasi Krisis Perisa Generik Pasar &amp; Bukti Kepuasan Konsumen Korea", "Overcoming Generic Market Flavoring Fatigue &amp; Proven Korean Consumer Response") + '</h2>' +
            '<p class="dz-sub">' + tx("Hasil analisis 14 perusahaan pakan utama, uji silang 40 anjing &amp; 40 kucing, serta ulasan nyata pemilik hewan di Korea Selatan.", "Backed by a 14-company market flavoring audit, 40-dog / 40-cat cross-comparison trials, and verified Korean pet-parent feedback.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:24px;">' +
            '<article class="dz-card">' +
              '<div>' +
                '<span class="dz-card-kicker">' + tx("ANALISIS 14 PERUSAHAAN PAKAN (71,4% PERISA SERAGAM)", "14-COMPANY MARKET AUDIT (71.4% GENERIC FLAVORING)") + '</span>' +
                '<h3>' + tx("Teknologi Penguat Rasa (Amplifier) Eksklusif DAZZLE", "DAZZLE Proprietary Flavor-Amplifier Fusion Technology") + '</h3>' +
                '<p>' + tx("Dalam analisis terhadap 14 perusahaan pakan domestik dan global, 71,4% (10 perusahaan) menggunakan bahan perisa generik yang sama sehingga kehilangan diferensiasi rasa. DAZZLE mengembangkan teknologi fusi pemanis-perisa alami eksklusif yang berperan sebagai Amplifier sinyal rasa gurih umami glutamat. Dalam uji perbandingan silang 2 hari pada 40 ekor anjing dan 40 ekor kucing (uji signifikansi Student test), penambahan teknologi penguat rasa DAZZLE terbukti meningkatkan rasio konsumsi secara signifikan.",
                           "Across an analysis of 14 domestic and international pet food brands, 71.4% (10 companies) relied on the exact same generic palatant—erasing taste differentiation. DAZZLE developed a proprietary savory-sweetener fusion technology acting as an umami signal amplifier. In 2-day cross-comparison feeding trials across 40 dogs and 40 cats (Student t-test), DAZZLE’s enhancer demonstrated significantly higher intake preference.") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dz-card is-amber">' +
              '<div>' +
                '<span class="dz-card-kicker">4.9 / 5 SATISFACTION • 92% REPURCHASE RATE</span>' +
                '<h3>' + tx("Suara Nyata Konsumen di Korea Selatan", "Reviews from Korean Pet Parents (4.9/5 · 92% Repurchase)") + '</h3>' +
                '<ul class="dz-benefit-list" style="margin-bottom:0;">' +
                  '<li>' + tx("“Anjing pemilih saya akhirnya cocok! Biasanya menolak pakan kering, tapi DAZZLE langsung habis begitu kemasan dibuka.”", "“My picky eater finally settled! Normally refuses dry kibble, yet finished DAZZLE the moment we opened the bag.”") + '</li>' +
                  '<li>' + tx("“Kelezatan terbaik di kelas premium—bahkan kucing senior kami makan dengan lahap tanpa ragu.”", "“Best palatability among premium brands—even our senior cat eats comfortably without hesitation.”") + '</li>' +
                  '<li>' + tx("“Sempat khawatir alergi makanan, tetapi kulit tetap tenang tanpa masalah dan makannya sangat lahap.”", "“We worried about food allergies, yet there were zero skin flare-ups and mealtime appetite is amazing.”") + '</li>' +
                  '<li>' + tx("“Setelah ganti ke DAZZLE, kualitas dan bentuk feses menjadi sangat bagus dan sehat.”", "“After switching to DAZZLE, stool shape and quality improved noticeably.”") + '</li>' +
                  '<li>' + tx("“Kualitas luar biasa—baru pertama kali melihat anjing saya menjilati mangkuknya sampai bersih.”", "“Unbelievable quality—it’s the first time seeing our dog lick the bowl completely clean.”") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 4. CLINICAL JOINT, DUAL SYNBIOTICS & DIGESTIBILITY SCIENCE */
      '<section id="bs-clinical" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Sains Klinis: Daya Cerna 85%, Dual-Action Sendi &amp; Sinbiotik Usus Halus-Besar", "Clinical Engineering: 85% Digestibility, Dual-Action Joint Care &amp; Dual-Intestine Synbiotics") + '</h2>' +
            '<p class="dz-sub">' + tx("Bukan sekadar angka protein kasar tinggi yang membebani ginjal, melainkan kualitas bahan baku, penyerapan usus, dan perlindungan klinis jangka panjang.", "Prioritizing amino-acid quality, high intestinal absorption, and peer-reviewed functional synergy rather than kidney-straining excess crude numbers.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-card">' +
              '<div>' +
                '<span class="dz-card-kicker">BOSWELLIA + MSM DUAL ACTION</span>' +
                '<h3>' + tx("Perawatan Sendi &amp; Kulit Generasi Baru", "Next-Gen Osteoarthritis, Cartilage &amp; Skin Care") + '</h3>' +
                '<p>' + tx("Mengatasi keterbatasan suplemen tunggal dengan memadukan penenang nyeri/inflamasi alami (Boswellia, tradisi Ayurveda ribuan tahun) dan regenerasi struktur kolagen tulang rawan/detoksifikasi sel (MSM sulfur organik). Studi klinis pemberian Boswellia 6 minggu pada anjing radang sendi menunjukkan perbaikan gejala klinis pada 71% anjing mulai minggu ke-2 (Reichling et al., 2004), sementara studi MSM 12 minggu membuktikan peningkatan fungsi gerak dan pemulihan alergi kulit (Pagonis et al., 2014).",
                           "Combines natural anti-inflammatory pain relief (Boswellia resin) with structural collagen/cartilage synthesis and skin allergy recovery (MSM organic sulfur). Canine clinical research administering Boswellia for 6 weeks showed clinical improvement in 71% of dogs from week 2 (Reichling et al., 2004), while 12-week MSM trials confirmed improved joint mobility and skin comfort (Pagonis et al., 2014).") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dz-card is-sky">' +
              '<div>' +
                '<span class="dz-card-kicker">LACTOBACILLUS + BIFIDOBACTERIUM + PREBIOTICS</span>' +
                '<h3>' + tx("Sistem Triple Care Usus-Imunitas-Metabolisme", "3rd-Gen Dual-Probiotics &amp; Synbiotic Mapping") + '</h3>' +
                '<p>' + tx("Berbeda dari probiotik generasi 1–2 berbasis mikroba manusia, DAZZLE memetakan mikrobioma anjing &amp; kucing (Grzeskowiak et al., 2015) dengan merawat usus halus (Lactobacillus paracasei) dan usus besar (Bifidobacterium bifidum &amp; B. longum) secara bersamaan bersama prebiotik (sinbiotik)—memperkuat 70% sel imun di usus, menjaga lapisan mukosa, menekan kolesterol/obesitas, dan mencegah diare maupun sembelit.",
                           "Unlike 1st/2nd-gen human probiotics with limited pet efficacy, DAZZLE applies canine- and feline-mapped synbiotics (Grzeskowiak et al., 2015)—simultaneously caring for the small intestine (Lactobacillus paracasei) and large intestine (Bifidobacterium bifidum &amp; B. longum) alongside prebiotics to fortify gut barrier immunity (where 70% of immune cells reside), ease inflammation, and support weight care.") + '</p></div>' +
            '</article>' +

            '<article class="dz-card is-green">' +
              '<div>' +
                '<span class="dz-card-kicker">85%+ DIGESTIBILITY &amp; NORTH AMERICAN YUCCA</span>' +
                '<h3>' + tx("Daya Cerna ≥85% &amp; Yucca Amerika Utara", "85%+ Digestibility Target &amp; North American Yucca") + '</h3>' +
                '<p>' + tx("Protein kasar berlebih dari bahan berkualitas rendah (<80% daya cerna) dapat membebani ginjal dan memicu gangguan lambung pada anak anjing. DAZZLE menargetkan standar ahli gizi daya cerna ≥85% memakai bahan pertama domba &amp; kedua ayam berkualitas tinggi, lemak segar murni (>99%), ekstrak Yucca Amerika Utara kelas atas (bukan Yucca murah kadar rendah pemicu sembelit), serta premiks antioksidan sayuran.",
                           "Excessive crude protein from low-grade ingredients (<80% digestibility) can strain kidneys and upset young stomachs. DAZZLE targets nutritionist-recommended 85%+ digestibility using #1 lamb and #2 chicken meats, >99% pure fresh animal fat, premium North American Yucca extract (avoiding low-grade extracts linked to constipation), and natural vegetable antioxidants.") + '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 5. GENERATION-2 SOFT FOOD SCIENCE: SLOW BAKING, MOISTURE (~18% / 0.65 aw) & NO ADDED SUGAR */
      '<section id="bs-baking" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Teknologi Pemanggangan Suhu Rendah (Slow Baking), Kontrol Kelembapan &amp; Bebas Gula", "Low-Temperature Slow Baking, Precision Moisture Control &amp; No Added Sugar") + '</h2>' +
            '<p class="dz-sub">' + tx("Inovasi Generasi ke-2 DAZZLE Soft Hand Cook berbahan daging ayam segar Human-Grade tanpa produk sampingan (formulated without by-products).", "DAZZLE Generation-2 Soft Hand Cook technology built upon Human-Grade chicken formulated without by-products.") + '</p>' +
          '</div>' +

          '<div class="dz-table-wrap" style="margin-bottom:26px;">' +
            '<table class="dz-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + tx("Aspek Pemrosesan", "Processing Parameter") + '</th>' +
                  '<th>' + tx("Ekstrusi Suhu &amp; Tekanan Tinggi Umum", "Conventional High-Heat Extrusion") + '</th>' +
                  '<th>' + tx("DAZZLE Soft Food Low-Temp Slow Baking", "DAZZLE Soft Food Low-Temp Slow Baking") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr>' +
                  '<td><strong>' + tx("Suhu &amp; Struktur Protein", "Temperature &amp; Protein Structure") + '</strong></td>' +
                  '<td>' + tx("Dimasak pada suhu serta tekanan tinggi berulang sehingga protein berisiko mengalami denaturasi akibat panas.", "Cooked at high temperature and pressure across multiple stages where proteins may become denatured by heat.") + '</td>' +
                  '<td>' + tx("Dipanggang perlahan pada suhu rendah sehingga struktur alami protein ayam, vitamin, dan enzim alami tetap terjaga serta lebih mudah dicerna.", "Slow-baked at low temperatures so chicken protein retains its natural structure, vitamins, and enzymes for easier digestion.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Tekstur Kibble &amp; Debu Remah", "Kibble Cohesion &amp; Dust") + '</strong></td>' +
                  '<td>' + tx("Struktur berpori yang rapuh, mudah hancur, dan menimbulkan serbuk debu.", "Porous structure making kibble fragile and prone to crumbling and fine dust.") + '</td>' +
                  '<td>' + tx("Dipanggang lembut dan dipotong tangan (hand-cut), tidak mudah hancur atau berdebu sehingga turut mendukung kesehatan pernapasan anjing.", "Hand-cut soft kibble retains softness and moisture without breaking or creating dust—supporting canine respiratory health.") + '</td>' +
                '</tr>' +
                '<tr>' +
                  '<td><strong>' + tx("Aroma &amp; Kemurnian Sumber Protein", "Aroma &amp; Protein Purity") + '</strong></td>' +
                  '<td>' + tx("Cita rasa alami daging berkurang akibat pemrosesan panas ekstrem.", "Natural meat aroma can fade during intense multi-stage heating.") + '</td>' +
                  '<td>' + tx("Mempertahankan rasa dan aroma daging asli yang alami, bebas dari sumber protein tiruan seperti bulu atau pengisi nabati.", "Slow cooking preserves natural real-meat taste and aroma, completely free from artificial protein sources like hair or plant fillers.") + '</td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-grid-2">' +
            '<article class="dz-card is-green"><div><span class="dz-card-kicker">GLYCERIN COATING + SLOW BAKING</span><h3>' + tx("Kontrol Kelembapan ~18% &amp; Aktivitas Air (aw) 0,65", "Moisture Control (~18%) &amp; Water Activity (aw 0.65)") + '</h3><p>' + tx("Kombinasi pelapisan gliserin dan slow baking menjaga kadar air sekitar 18% serta aktivitas air (aw) pada 0,65—tingkat optimal yang menjaga kelembutan dan kesegaran lebih lama, menghambat pertumbuhan mikroorganisme, meminimalkan patah/remah saat penanganan, dan melindungi saluran napas anjing dari debu pakan.", "Glycerin coating plus low-temperature slow baking stabilizes moisture at ~18% and water activity (aw) at 0.65—retaining softness and freshness longer, inhibiting microbial growth, minimizing handling breakage, and reducing dust.") + '</p></div></article>' +
            '<article class="dz-card is-amber"><div><span class="dz-card-kicker">SUGAR-FREE • GLYCEMIC INDEX (GI) CARE</span><h3>' + tx("Tanpa Tambahan Gula (No Added Sugar)", "No Added Sugar (Steady Energy &amp; Pancreas Care)") + '</h3><p>' + tx("Menghilangkan tambahan gula mengontrol Indeks Glikemik (GI) dan mencegah lonjakan serta penurunan drastis gula darah setelah makan yang memicu fluktuasi energi dan kelelahan—menjaga kestabilan energi serta suasana hati anjing sepanjang hari sekaligus mengurangi beban sistem metabolisme (khususnya pankreas).", "Eliminating added sugar controls the Glycemic Index (GI) and prevents sudden spikes and drops in post-meal blood sugar—maintaining steady daily energy and mood while reducing strain on the metabolic system, especially the pancreas.") + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 6. KOREAN FOOD-SAFETY STANDARDS, FRESHNESS PACKAGING & BRAND ROADMAP */
      '<section id="bs-quality" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Standar Keamanan Pangan Korea, Kemasan Kedap &amp; Peta Jalan Produk", "Korean Food-Safety Certifications, Freshness Packaging &amp; Brand Roadmap") + '</h2>' +
            '<p class="dz-sub">' + tx("Diproduksi di Korea Selatan (Sajo Dongone Co., Ltd.) sesuai standar keamanan pangan internasional HACCP, SGS, USDA Organic, dan RCEP Certified Exporter.", "Manufactured in South Korea (Sajo Dongone Co., Ltd.) under HACCP, SGS, USDA Organic ingredient standards, and Korean government RCEP Certified Exporter approval.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:28px;">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">HACCP • SGS • USDA • RCEP CERTIFIED EXPORTER</span><h3>' + tx("Proses Produksi Closed-Loop 5 Tahap", "5-Stage Closed-Loop Production Process") + '</h3><p style="margin-bottom:10px;">' + tx("Lingkungan produksi bersih dan higienis dengan pengendalian risiko menyeluruh serta ketertelusuran penuh seluruh bahan baku:", "Clean, hygienic manufacturing environment with full raw-material traceability and strict stage-by-stage quality control:") + '</p><ul class="dz-benefit-list" style="margin-bottom:0;">' +
              '<li>' + tx("1. Seleksi bahan baku masuk secara cermat &amp; ketat", "1. Carefully selected and inspected input ingredients") + '</li>' +
              '<li>' + tx("2. Resep nutrisi yang diformulasikan secara ilmiah", "2. Scientifically formulated nutritional recipes") + '</li>' +
              '<li>' + tx("3. Teknologi ekstrusi &amp; slow-baking pengoptimal daya cerna", "3. Advanced extrusion &amp; slow-baking technology optimizing digestibility") + '</li>' +
              '<li>' + tx("4. Sistem pengeringan modern &amp; pelapisan nutrisi (nutrient-coating)", "4. Modern drying and nutrient-coating systems") + '</li>' +
              '<li>' + tx("5. Pengemasan otomatis yang menjamin kebersihan maksimum", "5. Automated packaging ensuring maximum hygiene and consistency") + '</li>' +
            '</ul></div></article>' +

            '<article class="dz-card is-sky"><div><span class="dz-card-kicker">INDIVIDUAL INNER-BAG • ZIPPER • NO AIR-HOLE</span><h3>' + tx("Arsitektur Kemasan Pelindung Kesegaran", "Advanced Freshness-Lock Packaging Materials") + '</h3><p style="margin-bottom:10px;">' + tx("Melindungi kesegaran lemak hewani, aroma umami, dan probiotik dari oksidasi serta kelembapan udara:", "Designed to preserve pure animal lipids, umami aroma, and probiotics from humidity and oxidation:") + '</p><ul class="dz-benefit-list" style="margin-bottom:0;">' +
              '<li>' + tx("Pouch 70g &amp; Zipper Bag 1,5kg: kemudahan uji coba porsi pertama dan penyimpanan harian yang praktis", "70g Trial Pouches &amp; 1.5kg Zipper Bags: convenient first-bowl trial and resealable daily freshness") + '</li>' +
              '<li>' + tx("Kemasan Dalam Individual (200g × 8EA pada lini 1,6kg &amp; 200g/800g Soft): seluruh kantong dalam menjaga kesegaran hingga saat disajikan", "Individual 200g Inner-Bags (used on 1.6kg = 200g×8EA &amp; Soft 200g/800g packs): keeps unopened portions crisp and fresh") + '</li>' +
              '<li>' + tx("Kemasan 15kg Tanpa Lubang Udara (No Air-Hole): mencegah masuknya udara lembap dan menjaga stabilitas mutu kemasan besar", "15kg No Air-Hole Bulk Sacks: eliminates air-hole oxidation and moisture intrusion on large-format bags") + '</li>' +
            '</ul></div></article>' +
          '</div>' +

          '<div class="dz-table-wrap">' +
            '<table class="dz-table">' +
              '<thead><tr><th>' + tx("Lini", "Line") + '</th><th>' + tx("Premium / Specialty (GOLD)", "Premium / Specialty (GOLD)") + '</th><th>' + tx("Basic Blend (SILVER) &amp; Soft", "Basic Blend (SILVER) &amp; Soft") + '</th><th>' + tx("Ekspansi Roadmap (Step 1 → Step 2 → Expansion)", "Brand Roadmap Expansion") + '</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>DAZZLE DOG</strong></td><td>Organic 70% Lamb (CP 26%)<br>Organic 70% Salmon (CP 26%)<br><small>1.6kg (200g × 8EA)</small></td><td>Lamb &amp; Rice Small Breed 5mm (CP 28%)<br>Lamb &amp; Rice All Stages 7mm (CP 28%)<br>All-Stage Blend 1.6kg/15kg (CP 27%)<br>Soft Hand Cook Bronchi &amp; Tear Stains (CP 23%)</td><td>Organic 70% Noble Protein · Dual Food · Allergy Relief · Chur-type (Wet)</td></tr>' +
                '<tr><td><strong>DAZZLE CAT</strong></td><td>[Gluten-Free] Ocean Protein 70% (CP 34%)<br>[Gluten-Free] Animal Protein 80% (CP 34%)<br><small>1.6kg (200g × 8EA)</small></td><td>Chicken &amp; Salmon All Stages Triangle (CP 32%, 70g/1.5kg/15kg)<br>[Gluten-Free] All-Stage Blend 1.6kg/15kg (CP 31%)</td><td>Balanced Weight / Allergy Relief · Chur-type (Wet)</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 7. COMPLETE VIDEO + ALL SCRAPED, PPTX & STAGE01 VISUAL ARCHIVE */
      '<section id="bs-visuals" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Video Waktu Makan, Ulasan Konsumen Korea &amp; Arsip Visual Lengkap DAZZLE", "Mealtime Video, Korean Consumer Review Slides &amp; Complete DAZZLE Visual Archive") + '</h2>' +
            '<p class="dz-sub">' + tx("Menampilkan seluruh video dan gambar resmi dari situs DAZZLE, materi presentasi, serta spesifikasi kemasan. Klik gambar untuk memperbesar.", "Featuring every video and official visual from DAZZLE’s webpages, presentation slides, and package specifications. Click any image to zoom.") + '</p>' +
          '</div>' +
          (A.stage01Videos && A.stage01Videos.length ? '<div style="margin-bottom:36px;">' + renderAllVideosSection() + '</div>' : '') +
          renderImageGrid(masterArchiveImgs, "DAZZLE Official Brand & Presentation Visual") +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 3: dazzle-dog.html — Dazzle Dog (Dry 5mm/7mm + Soft Hand Cook + 1.6kg Specialty)
     ========================================================================== */
  function renderDazzleDogPage() {
    var pkg = A.packages || {};
    var dog5Imgs = uniqUrls(scrapedImgs("dog-small-breed").concat([pkg.dogPouch70B, pkg.dogPouch70A, pkg.dogBag15Spec]).filter(Boolean));
    var dog7Imgs = uniqUrls(scrapedImgs("dog-lamb-rice").concat([pkg.dogBag15Spec, pkg.dogPouch70B, pkg.dogPouch70A]).filter(Boolean));

    var dryDogIngEn = "Dehydrated Lamb Meal, Dehydrated Chicken Meal, Rice, Corn, Wheat Flour, Soybean Meal, Chicken Oil, Wheat Bran, MCP, Natural Flavour, Cheese, Choline Chloride, DL-Methionine, L-Tryptophan, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Lecithin, Limestone, Sodium Chloride, Potassium Chloride, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Bentonite, Antioxidant, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), Beet Pulp.";
    var dryDogIngId = "Tepung Daging Domba Terdehidrasi, Tepung Daging Ayam Terdehidrasi, Beras, Jagung, Tepung Terigu, Bungkil Kedelai, Minyak Ayam, Dedak Gandum, MCP, Perisa Alami, Keju, Kolin Klorida, DL-Metionin, L-Triptofan, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir (Brewers Yeast), Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Lesitin, Batu Kapur, Natrium Klorida, Kalium Klorida, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Bentonit, Antioksidan, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), Bubur Bit.";

    var bronchiIngEn = "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Flaxseed Powder, Mixed Phosphates, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Pear Concentrate, Common Dandelion Powder, L-Carnitine, Zeolite, Brewer's yeast.";
    var bronchiIngId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM, Kolin Klorida, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Konsentrat Buah Pir, Bubuk Dandelion Eropa, L-Karnitin, Zeolit, Ragi Bir.";

    var tearIngEn = "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Omega-3 fatty acid, Flaxseed Powder, Mixed Phosphates, Beta-Glucan, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Rosemary extract, Zeolite, Brewer's yeast.";
    var tearIngId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM, Kolin Klorida, Asam Lemak Omega-3, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Beta-Glukan, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Ekstrak Rosemary, Zeolit, Ragi Bir.";

    var allDogGallery = uniqUrls(
      scrapedImgs("dog-small-breed")
        .concat(scrapedImgs("dog-lamb-rice"))
        .concat(stage01FilteredUrls("dog"))
        .filter(Boolean)
    );

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#dog-dry">' + tx("1. Pakan Kering Anjing (5mm &amp; 7mm)", "1. Dog Dry Food (5mm &amp; 7mm)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-soft">' + tx("2. Soft Hand Cook (Bronchi &amp; Tear Stains)", "2. Soft Hand Cook (Bronchi &amp; Tear Stains)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-specialty">' + tx("3. Lini Spesialisasi 1,6kg (CP 26% / 27%)", "3. Specialty 1.6kg Series (CP 26% / 27%)") + '</a>' +
        '<a class="dz-jump-chip" href="#dog-guide">' + tx("4. Takaran, Transisi 7 Hari, FAQ &amp; Galeri", "4. Feeding, 7-Day Transition, FAQ &amp; Gallery") + '</a>' +
      '</div></div>' +

      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<span class="dz-eyebrow">DAZZLE DOG • HOLISTIC &amp; HIGH-FUNCTIONAL CANINE NUTRITION</span>' +
          '<h1 class="dz-h1">' + tx("Rangkaian Lengkap Nutrisi Anjing <span>DAZZLE Dog</span>", "Complete Canine Nutrition Portfolio — <span>DAZZLE Dog</span>") + '</h1>' +
          '<p class="dz-lead" style="max-width:860px;margin-bottom:18px;">' +
            tx(
              "Dirancang di Korea Selatan dengan jaminan Bebas Babi (Pork-Free), daging domba &amp; ayam berstandar Human-Grade tanpa by-products, DAZZLE Premix umami alami, 99,15% lemak hewani murni, perlindungan sendi Boswellia + MSM, sinbiotik generasi ke-3, dan ekstrak Yucca Amerika Utara.",
              "Formulated in South Korea with Pork-Free assurance, Human-Grade lamb and fresh chicken without by-products, upgraded DAZZLE umami premix, 99.15% pure animal fat, Boswellia + MSM joint support, 3rd-generation synbiotics, and North American Yucca extract."
            ) +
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

      /* SECTION 1: PRIMARY DRY DOG FOOD */
      '<section id="dog-dry" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("1. Lini Utama Pakan Kering Anjing (Dog Dry Food)", "1. Primary Commercial Dog Dry Food Lineup") + '</h2>' +
            '<p class="dz-sub">' + tx("Dua pilihan ukuran kibble (5mm untuk anak anjing/ras kecil dan 7mm untuk semua tahap usia) dalam kemasan 70g, 1,5kg, dan 15kg.", "Two tailored kibble sizes (5mm for puppies/small breeds and 7mm for all life stages) available in 70g, 1.5kg, and 15kg packages.") + '</p>' +
          '</div>' +

          /* SKU 1: Small Breed 5mm */
          '<article class="dz-pdp-block">' +
            '<div class="dz-pdp-grid">' +
              buildStageGallery(dog5Imgs, "dz-dog5-stage", "DAZZLE Dog Lamb & Rice Small Breed 5mm") +
              '<div>' +
                '<span class="dz-eyebrow">DOG DRY FOOD • SMALL BREED • 5MM KIBBLE</span>' +
                '<h3 class="dz-pdp-title">DAZZLE Dog Lamb &amp; Rice — Small Breed</h3>' +
                '<p style="margin:0 0 12px;color:#334155;font-size:14.6px;">' +
                  tx("Target: Anjing ras kecil &amp; anak anjing yang baru mulai makan padat (Small breeds &amp; puppies). Ukuran kemasan: 70g · 1,5kg · 15kg | Masa simpan: 18 Bulan | Buatan Korea Selatan.",
                     "Target Species: Small breeds &amp; puppies just starting solid meals. Available Sizes: 70g · 1.5kg · 15kg | Shelf Life: 18 Months | Origin: South Korea.") +
                '</p>' +
                '<div class="dz-spec-strip">' +
                  '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>28.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>15.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>5 mm</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Daya Cerna", "Digestibility") + '</small><strong>' + tx("Hingga 85%", "Up to 85%") + '</strong></div>' +
                '</div>' +
                '<ul class="dz-benefit-list">' +
                  '<li>' + tx("Kibble kecil 5mm yang lembut dan mudah dikunyah serta ditelan, membantu mengurangi masalah gigi dan beban pencernaan.", "Small 5mm kibble easy to chew and swallow, helping reduce dental and digestive issues in small breeds and puppies.") + '</li>' +
                  '<li>' + tx("Bahan Human-Grade daging domba &amp; ayam asli + DAZZLE Premix (glutamat alami umami) + 99,15% lemak hewani murni.", "Made with Human-Grade real lamb &amp; chicken + DAZZLE Premix (natural glutamate umami) + 99.15% pure animal fat.") + '</li>' +
                  '<li>' + tx("Mengandung Boswellia + MSM untuk meredakan peradangan sendi secara alami, menopang tulang rawan, dan mencegah degenerasi sendi dini.", "Contains Boswellia + MSM to naturally calm joint inflammation, support healthy cartilage, and limit early joint degeneration.") + '</li>' +
                  '<li>' + tx("Sinbiotik generasi ke-3 (Lactobacillus paracasei, Bifidobacterium bifidum, B. longum + prebiotik) melindungi pencernaan sensitif (daya cerna mencapai 85%).", "Upgraded 3rd-generation synbiotics (L. paracasei, B. bifidum, B. longum + prebiotics) protect sensitive digestion, reaching up to 85% digestibility.") + '</li>' +
                  '<li>' + tx("Bubuk Yucca Amerika Utara secara efektif mengurangi bau feses • Pork-Free.", "North American Yucca powder effectively reduces stool odor • Pork-Free.") + '</li>' +
                '</ul>' +
                '<details class="dz-ing-details" open>' +
                  '<summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary>' +
                  '<p>' + tx(dryDogIngId, dryDogIngEn) + '</p>' +
                '</details>' +
              '</div>' +
            '</div>' +
          '</article>' +

          /* SKU 2: All Life Stages 7mm */
          '<article class="dz-pdp-block" style="margin-bottom:0;">' +
            '<div class="dz-pdp-grid">' +
              buildStageGallery(dog7Imgs, "dz-dog7-stage", "DAZZLE Dog Lamb & Rice All Life Stages 7mm") +
              '<div>' +
                '<span class="dz-eyebrow">DOG DRY FOOD • ALL LIFE STAGES • 7MM KIBBLE</span>' +
                '<h3 class="dz-pdp-title">DAZZLE Dog Lamb &amp; Rice — All Life Stages</h3>' +
                '<p style="margin:0 0 12px;color:#334155;font-size:14.6px;">' +
                  tx("Target: Semua ras (Anak anjing, Dewasa, dan Senior). Kemasan: 70g · 1,5kg (dilengkapi konsep kemasan dalam/uji coba 70g) · 15kg | Masa simpan: 18 Bulan | Diproduksi di Korea Selatan (Sajo Dongone Co., Ltd.).",
                     "Target Audience: Suitable for all breeds (Puppies, Adults, and Seniors). Packaging: 70g · 1.5kg bag (with convenient 70g inner/trial pack) · 15kg bulk bag | Shelf Life: 18 Months | Manufactured in South Korea (Sajo Dongone Co., Ltd.).") +
                '</p>' +
                '<div class="dz-spec-strip">' +
                  '<div class="dz-spec-box"><small>' + tx("Protein (Min)", "Protein (Min)") + '</small><strong>28.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Lemak (Min)", "Fat (Min)") + '</small><strong>15.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>7 mm</strong></div>' +
                  '<div class="dz-spec-box"><small>Ca / P / Air</small><strong>0.9–2.4% / ≤12%</strong></div>' +
                '</div>' +
                '<ul class="dz-benefit-list">' +
                  '<li>' + tx("Ukuran kibble universal 7mm ideal untuk membersihkan plak &amp; membantu membatasi karang gigi sekaligus mencegah kebiasaan menelan makanan tanpa dikunyah pada anjing ras besar.", "Universal 7mm kibble cleans dental plaque naturally, limits tartar buildup, and prevents larger breeds from bolting food without chewing.") + '</li>' +
                  '<li>' + tx("100% daging asli domba &amp; ayam berstandar Human-Grade tanpa produk sampingan + beras berkualitas sebagai sumber energi stabil tanpa gangguan lambung.", "Human-Grade real lamb &amp; chicken without by-products combined with quality rice for stable energy without digestive upset.") + '</li>' +
                  '<li>' + tx("99,15% lemak hewani murni &amp; DAZZLE Premix umami alami menciptakan rasa daging yang lezat dan menggugah selera.", "99.15% animal fat and upgraded DAZZLE umami premix deliver rich, savory palatability.") + '</li>' +
                  '<li>' + tx("Boswellia + MSM meredakan radang sendi pada anjing senior maupun aktif serta menjaga kesehatan kulit dan kilau bulu.", "Boswellia + MSM reduce joint inflammation in seniors and active dogs while promoting a healthy, shiny coat.") + '</li>' +
                  '<li>' + tx("Analisis Nutrisi: Protein Kasar Min 28,0% · Lemak Kasar Min 15,0% · Serat Kasar Maks 8,0% · Kalsium 0,9%–2,4% · Fosfor 1,5%–2,5% · Kadar Air Maks 12%.", "Nutritional Analysis: Crude Protein Min 28.0% · Crude Fat Min 15.0% · Crude Fiber Max 8.0% · Calcium 0.9%–2.4% · Phosphorus 1.5%–2.5% · Moisture Max 12%.") + '</li>' +
                '</ul>' +
                '<details class="dz-ing-details">' +
                  '<summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary>' +
                  '<p>' + tx(dryDogIngId, dryDogIngEn) + '</p>' +
                '</details>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: GENERATION-2 SOFT HAND COOK DOG FOOD */
      '<section id="dog-soft" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("2. Pakan Lembut Fungsional Generasi ke-2 — Dog Soft Hand Cook", "2. Generation-2 Functional Soft Dog Food — Soft Hand Cook") + '</h2>' +
            '<p class="dz-sub">' + tx("Dipanggang perlahan pada suhu rendah dengan pelapisan gliserin (~18% kelembapan, aw 0,65), potongan tangan empuk bebas debu remah, berbahan ayam segar Human-Grade, Bebas Babi, dan Tanpa Tambahan Gula.", "Low-temperature slow-baked hand-cut soft kibble (~18% moisture, 0.65 aw) crafted with fresh Human-Grade chicken meat, zero crumb dust, Pork-Free, and No Added Sugar.") + '</p>' +
          '</div>' +

          /* Soft 1: Bronchi */
          '<article class="dz-pdp-block">' +
            '<div class="dz-pdp-grid">' +
              buildStageGallery([pkg.softBronchi, pkg.familyLineup7], "dz-soft-bronchi-stage", "DAZZLE Dog Soft Hand Cook Bronchi") +
              '<div>' +
                '<span class="dz-eyebrow">DOG SOFT HAND COOK • RESPIRATORY &amp; AIRWAY CARE</span>' +
                '<h3 class="dz-pdp-title">DAZZLE Dog Soft Hand Cook — Bronchi</h3>' +
                '<p style="margin:0 0 12px;color:#334155;font-size:14.6px;">' +
                  tx("Nutrisi ilmiah untuk sistem pernapasan yang sehat pada anak anjing, dewasa, dan senior (All Life Stages). Kemasan: 200g · 800g | Masa simpan: 18 Bulan.",
                     "Scientifically formulated soft nutrition for a healthy respiratory system across puppies, adult dogs, and seniors. Available Sizes: 200g · 800g | Shelf Life: 18 Months.") +
                '</p>' +
                '<div class="dz-spec-strip">' +
                  '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Air / aw", "Moisture / aw") + '</small><strong>~18% / 0.65</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Tekstur", "Kibble") + '</small><strong>Hand-Cut Soft</strong></div>' +
                '</div>' +
                '<ul class="dz-benefit-list">' +
                  '<li>' + tx("Konsentrat Sari Buah Pir (Luteolin): bahan herbal tradisional kaya luteolin yang membantu meredakan peradangan saluran napas, melembapkan selaput lendir, dan melindungi dari debu halus.", "Pear Concentrate (Luteolin): traditional herbal ingredient helping reduce airway inflammation, moisturize mucous membranes, and protect against fine dust.") + '</li>' +
                  '<li>' + tx("Bubuk Dandelion Eropa (Taraxasterol): membantu menghambat bakteri pemicu radang pernapasan, mendukung detoksifikasi paru-paru, dan meredakan gejala dingin/pilek.", "European Dandelion (Taraxasterol): helps inhibit bacteria linked to respiratory inflammation, supports lung detoxification, and eases cold symptoms.") + '</li>' +
                  '<li>' + tx("Ekstrak Kubis &amp; Formula Rendah Natrium: mendukung vasodilatasi pembuluh darah serta kesehatan jantung dan paru-paru sambil mengurangi asupan garam berlebih.", "Cabbage Extract &amp; Low-Sodium Formula: promotes vasodilation and protects cardiovascular and respiratory health while limiting excess salt.") + '</li>' +
                  '<li>' + tx("Tekstur lembut bebas serbuk remah + Tanpa Tambahan Gula + Boswellia, MSM, L-Karnitin, Zeolit &amp; Probiotik Generasi ke-3.", "Dust-minimized tender texture + No Added Sugar + Boswellia, MSM, L-Carnitine, Zeolite &amp; 3rd-generation probiotics.") + '</li>' +
                '</ul>' +
                '<details class="dz-ing-details" open>' +
                  '<summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary>' +
                  '<p>' + tx(bronchiIngId, bronchiIngEn) + '</p>' +
                '</details>' +
              '</div>' +
            '</div>' +
          '</article>' +

          /* Soft 2: Tear Stains */
          '<article class="dz-pdp-block" style="margin-bottom:0;">' +
            '<div class="dz-pdp-grid">' +
              buildStageGallery([pkg.softTearStains, pkg.familyLineup7], "dz-soft-tear-stage", "DAZZLE Dog Soft Hand Cook Tear Stains") +
              '<div>' +
                '<span class="dz-eyebrow">DOG SOFT HAND COOK • TEAR STAIN &amp; SKIN BARRIER CARE</span>' +
                '<h3 class="dz-pdp-title">DAZZLE Dog Soft Hand Cook — Tear Stains</h3>' +
                '<p style="margin:0 0 12px;color:#334155;font-size:14.6px;">' +
                  tx("Solusi ilmiah pakan lembut fungsional untuk masalah noda air mata pada anjing semua tahap usia (All Life Stages). Kemasan: 200g · 800g | Masa simpan: 18 Bulan.",
                     "Exclusive functional soft meal offering a scientific nutritional solution for tear-staining issues across all dog life stages. Available Sizes: 200g · 800g | Shelf Life: 18 Months.") +
                '</p>' +
                '<div class="dz-spec-strip">' +
                  '<div class="dz-spec-box"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Air / aw", "Moisture / aw") + '</small><strong>~18% / 0.65</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Tekstur", "Kibble") + '</small><strong>Hand-Cut Soft</strong></div>' +
                '</div>' +
                '<ul class="dz-benefit-list">' +
                  '<li>' + tx("Zeolit Berpori: memiliki struktur mikro berpori yang membantu mengikat dan membuang racun dari dalam tubuh.", "Porous Zeolite: features a porous mineral structure that helps adsorb and remove toxins from the body.") + '</li>' +
                  '<li>' + tx("Beta-Glukan: meredakan respons peradangan akibat epifora dan porfirin penyebab noda air mata, mengurangi produksi air mata berlebih, memperkuat imunitas, dan membatasi reaksi alergi.", "Beta-Glucan: targets epiphora and porphyrin-related eye inflammation—helping reduce tear overproduction, enhance immunity, and limit allergic reactions.") + '</li>' +
                  '<li>' + tx("Asam Lemak Omega-3 &amp; Rasio Optimal Omega-3 : Omega-6: menghambat sitokin inflamasi sehingga sekresi air mata akibat iritasi hidung kembali normal, sekaligus memperkuat regenerasi skin barrier dan mencegah dermatitis.", "Omega-3 &amp; Optimal Omega-3:6 Ratio: inhibits inflammatory cytokines to normalize nasal-triggered tear secretion while strengthening skin regeneration and preventing dermatitis.") + '</li>' +
                  '<li>' + tx("Pakan lembut fungsional eksklusif DAZZLE tanpa tambahan gula (kontrol GI stabil) dengan Boswellia + MSM &amp; Probiotik Generasi ke-3.", "Exclusive DAZZLE sugar-free slow-baked soft functional diet fortified with Boswellia + MSM and 3rd-generation probiotics.") + '</li>' +
                '</ul>' +
                '<details class="dz-ing-details" open>' +
                  '<summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary>' +
                  '<p>' + tx(tearIngId, tearIngEn) + '</p>' +
                '</details>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: SEPARATED SPECIALTY 1.6KG (200G x 8EA) DOG SERIES (HIGHER PROTEIN DISPLAYED: CP 26% / CP 27%) */
      '<section id="dog-specialty" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<span class="dz-eyebrow">SEPARATED SPECIALTY SERIES • 1.6 KG (200G × 8 INNER-BAGS)</span>' +
            '<h2 class="dz-h2">' + tx("3. Lini Spesialisasi DAZZLE Dog — Organic 70% &amp; All-Stage Blend (1,6 kg)", "3. DAZZLE Dog Specialty Series — Organic 70% &amp; All-Stage Blend (1.6 kg)") + '</h2>' +
            '<p class="dz-sub">' + tx("Dikemas dengan 8 kantong dalam individual (@200g) untuk kesegaran maksimal—Bebas Babi, Bebas Hormon Tambahan, dan Bebas Antibiotik.", "Packaged in 8 hygienic 200g individual inner bags (1.6 kg) for lasting freshness—strictly No Pork, No Added Hormones, and No Antibiotics.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.dogLambOrg70 + '" data-dz-zoom="' + pkg.dogLambOrg70 + '" alt="DAZZLE Dog Organic 70% Lamb"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">PREMIUM LINE (GOLD) • USDA ORGANIC 70%</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Dog Organic 70% Lamb</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 26% · CF 11%</span>' +
                  '<span class="dz-pill">1.6 kg (200g × 8EA)</span>' +
                  '<span class="dz-pill">NON-GMO · PORK FREE</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("70% bahan organik bersertifikat USDA (No GMO, No Antibiotics, No Hormones)", "70% USDA-certified organic ingredients (No GMO, No Antibiotics, No Hormones)") + '</li>' +
                  '<li>' + tx("Daging domba segar Australia kaya asam amino seimbang", "Australian fresh lamb delivering abundant balanced amino acids") + '</li>' +
                  '<li>' + tx("Kelezatan tinggi, kaya antioksidan alami &amp; rasio CP/CF pencegah obesitas", "Extreme palatability, abundant natural antioxidants &amp; proper CP/CF preventing obesity") + '</li>' +
                  '<li>' + tx("Probiotik pencernaan sehat &amp; ekstrak Yucca pengurang bau feses", "Probiotics for healthy intestine &amp; top-quality Yucca extract reducing fecal odor") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.dogSalmonOrg70 + '" data-dz-zoom="' + pkg.dogSalmonOrg70 + '" alt="DAZZLE Dog Organic 70% Salmon"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">PREMIUM LINE (GOLD) • USDA ORGANIC 70%</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Dog Organic 70% Salmon</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 26% · CF 11%</span>' +
                  '<span class="dz-pill">1.6 kg (200g × 8EA)</span>' +
                  '<span class="dz-pill">NON-GMO · PORK FREE</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("70% bahan organik bersertifikat USDA membantu meredakan alergi pakan", "70% USDA-certified organic formula relieving dietary allergies") + '</li>' +
                  '<li>' + tx("Salmon segar kaya asam lemak tak jenuh untuk kesehatan kulit &amp; bulu", "Fresh salmon rich in unsaturated fatty acids supporting skin health") + '</li>' +
                  '<li>' + tx("Kelezatan tinggi &amp; profil protein-lemak seimbang pencegah obesitas", "Extreme palatability &amp; proper CP/CF ratio helping prevent obesity") + '</li>' +
                  '<li>' + tx("Probiotik pencegah diare &amp; ekstrak Yucca kelas atas", "Intestinal probiotics &amp; top-quality Yucca extract for stool odor care") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.dogLambBlend16 + '" data-dz-zoom="' + pkg.dogLambBlend16 + '" alt="DAZZLE Dog All-Stage Blend Lamb & Rice"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">BASIC LINE (SILVER) • HOLISTIC BLEND</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Dog All-Stage (Blend Lamb &amp; Rice)</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 27% · CF 13%</span>' +
                  '<span class="dz-pill">1.6 kg (200g×8) / 15 kg</span>' +
                  '<span class="dz-pill">PORK FREE · NO AIR-HOLE</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("Keseimbangan nutrisi optimal untuk seluruh tahap usia anjing", "Optimal nutritional balance across all canine life stages") + '</li>' +
                  '<li>' + tx("Daging domba segar Australia &amp; kelezatan tinggi untuk anjing pemilih", "Fresh Australian lamb meat &amp; extreme palatability for picky dogs") + '</li>' +
                  '<li>' + tx("Rasio seimbang Kalsium : Fosfor (1:1) penopang tulang &amp; gigi", "Balanced Calcium : Phosphorus (1:1) ratio") + '</li>' +
                  '<li>' + tx("Kemasan 1,6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Ekstrak Yucca &amp; Probiotik", "1.6kg (200g × 8EA) &amp; 15kg (No Air-Hole) • Top-quality Yucca &amp; Probiotics") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: FEEDING TABLE, 7-DAY TRANSITION, FAQ, VIDEO & COMPLETE DOG GALLERY */
      '<section id="dog-guide" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Panduan Takaran Harian, Transisi 7 Hari, FAQ &amp; Galeri Lengkap Dazzle Dog", "Daily Feeding Guidelines, 7-Day Transition Plan, FAQs &amp; Complete Dazzle Dog Gallery") + '</h2>' +
            '<p class="dz-sub">' + tx("Sesuaikan porsi harian dengan tingkat aktivitas anjing Anda dan lakukan pergantian pakan bertahap selama 7 hari.", "Adjust daily portions to your dog’s activity level and transition gradually over 7 days.") + '</p>' +
          '</div>' +

          '<div class="dz-table-wrap" style="margin-bottom:26px;">' +
            '<table class="dz-table">' +
              '<thead><tr><th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th><th>' + tx("Pertumbuhan / Sangat Aktif", "Growing / Very Active") + '</th><th>' + tx("Dewasa Aktif", "Active Adult") + '</th><th>' + tx("Normal / Rumahan", "Normal Indoor") + '</th><th>' + tx("Kurang Aktif / Senior", "Less Active / Senior") + '</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1 – 5 kg</strong></td><td>40 – 140 g</td><td>35 – 120 g</td><td>30 – 105 g</td><td>25 – 90 g</td></tr>' +
                '<tr><td><strong>5 – 10 kg</strong></td><td>140 – 235 g</td><td>120 – 205 g</td><td>105 – 175 g</td><td>90 – 150 g</td></tr>' +
                '<tr><td><strong>10 – 20 kg</strong></td><td>235 – 395 g</td><td>205 – 345 g</td><td>175 – 295 g</td><td>150 – 255 g</td></tr>' +
                '<tr><td><strong>20 – 30 kg</strong></td><td>395 – 535 g</td><td>345 – 465 g</td><td>295 – 400 g</td><td>255 – 345 g</td></tr>' +
                '<tr><td><strong>30 kg +</strong></td><td>535 g +</td><td>465 g +</td><td>400 g +</td><td>345 g +</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:32px;">' +
            '<article class="dz-card"><div><span class="dz-card-kicker">7-DAY TRANSITION PLAN</span><h3>' + tx("Jadwal Pergantian Pakan Bertahap", "7-Day Gradual Transition Schedule") + '</h3><ul class="dz-benefit-list" style="margin-bottom:0;">' +
              '<li><strong>' + tx("Hari 1–2:", "Days 1–2:") + '</strong> 25% DAZZLE + 75% ' + tx("pakan lama", "old food") + '</li>' +
              '<li><strong>' + tx("Hari 3–4:", "Days 3–4:") + '</strong> 50% DAZZLE + 50% ' + tx("pakan lama", "old food") + '</li>' +
              '<li><strong>' + tx("Hari 5–6:", "Days 5–6:") + '</strong> 75% DAZZLE + 25% ' + tx("pakan lama", "old food") + '</li>' +
              '<li><strong>' + tx("Hari 7+:", "Day 7+:") + '</strong> 100% DAZZLE Dog Food (' + tx("selalu sediakan air minum bersih", "always keep fresh drinking water available") + ')</li>' +
            '</ul></div></article>' +

            '<article class="dz-card is-sky"><div><span class="dz-card-kicker">FREQUENTLY ASKED QUESTIONS</span><h3>' + tx("Pertanyaan Umum (FAQ) DAZZLE Dog", "DAZZLE Dog Product FAQs") + '</h3>' +
              '<p style="margin-bottom:10px;"><strong>Q1. ' + tx("Apakah pakan ini dapat diberikan untuk anjing senior?", "Can I feed this to my senior dog?") + '</strong><br>' + tx("Tentu saja. Kandungan MSM dan Boswellia merawat persendian yang menua, sementara formula berdaya cerna tinggi sangat lembut untuk lambung anjing senior.", "Absolutely. MSM and Boswellia make this an ideal choice for aging joints, while the highly digestible formula is gentle on senior stomachs.") + '</p>' +
              '<p><strong>Q2. ' + tx("Apakah kibble 7mm cocok untuk anak anjing, dan apa bedanya dengan 5mm?", "Is the 7mm kibble okay for puppies, and how does it compare to 5mm?") + '</strong><br>' + tx("Varian 5mm Small Breed dikhususkan bagi ras mungil dan anak anjing yang baru belajar makan padat; sedangkan 7mm merupakan ukuran standar universal yang tetap mudah dikunyah anak anjing sekaligus mencegah kebiasaan menelan tanpa mengunyah pada anjing ras besar.", "The 5mm Small Breed formula is tailored for toy jaws and weaning puppies, while the universal 7mm kibble is small enough for puppies to crunch easily yet prevents larger breeds from bolting food.") + '</p>' +
            '</div></article>' +
          '</div>' +

          (A.stage01Videos && A.stage01Videos.length ? '<div style="margin-bottom:34px;">' + renderAllVideosSection() + '</div>' : '') +
          renderImageGrid(allDogGallery, "DAZZLE Dog Product & Specification") +
        '</div>' +
      '</section>'
    );
  }

  /* ==========================================================================
     PAGE 4: dazzle-cat.html — Dazzle Cat (Primary CP 32% + Specialty Gluten-Free CP 34%/31%)
     ========================================================================== */
  function renderDazzleCatPage() {
    var pkg = A.packages || {};
    var catMainImgs = uniqUrls(scrapedImgs("cat-chicken-salmon").concat([pkg.catBag15Spec, pkg.catPouch70B, pkg.catPouch70A]).filter(Boolean));

    var catIngEn = "Dehydrated Chicken Meal, Dehydrated Salmon Meal, Corn, Soybean Meal, Wheat Flour, Wheat Bran, Chicken Oil, Beet Pulp, Corn Gluten Meal, Cranberry, Blueberry, Natural Flavor, Fish Meal, Sodium Chloride, Limestone, Fish Oil, MCP, Banana Powder, Egg Powder, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Vitacell, Choline Chloride, Taurine, Oligosaccharide, Lecithin, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), DL-Methionine, Propolis, Glucosamine, L-Lysine.";
    var catIngId = "Tepung Daging Ayam Terdehidrasi, Tepung Salmon Terdehidrasi, Jagung, Bungkil Kedelai, Tepung Terigu, Dedak Gandum, Minyak Ayam, Bubur Bit, Tepung Gluten Jagung, Cranberry, Blueberry, Perisa Alami, Tepung Ikan, Natrium Klorida, Batu Kapur, Minyak Ikan, MCP, Bubuk Pisang, Bubuk Telur, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Serat Vitacell, Kolin Klorida, Taurin, Oligosakarida, Lesitin, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), DL-Metionin, Propolis, Glukosamin, L-Lisin.";

    var allCatGallery = uniqUrls(
      scrapedImgs("cat-chicken-salmon")
        .concat(stage01FilteredUrls("cat"))
        .filter(Boolean)
    );

    return (
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-chip" href="#cat-primary">' + tx("1. Dry Cat Chicken &amp; Salmon (CP 32%)", "1. Dry Cat Chicken &amp; Salmon (CP 32%)") + '</a>' +
        '<a class="dz-jump-chip" href="#cat-specialty">' + tx("2. Lini Spesialisasi Gluten-Free 1,6kg (CP 34% / 31%)", "2. Specialty Gluten-Free 1.6kg (CP 34% / 31%)") + '</a>' +
        '<a class="dz-jump-chip" href="#cat-feeding">' + tx("3. Analisis Terjamin, Takaran Harian &amp; Galeri", "3. Guaranteed Analysis, Daily Feeding &amp; Gallery") + '</a>' +
      '</div></div>' +

      '<section class="dz-hero">' +
        '<div class="dz-container">' +
          '<span class="dz-eyebrow">DAZZLE CAT • SCIENTIFIC FELINE NUTRITION FROM SOUTH KOREA</span>' +
          '<h1 class="dz-h1">' + tx("Nutrisi Ilmiah Kucing Sehat — <span>DAZZLE Cat</span>", "Scientifically Formulated Nutrition for Healthy Cats — <span>DAZZLE Cat</span>") + '</h1>' +
          '<p class="dz-lead" style="max-width:860px;margin-bottom:18px;">' +
            tx(
              "Diteliti dan diproduksi di Korea Selatan untuk anak kucing, kucing dewasa, hingga kucing senior: menjaga pH urin sedikit asam (pencegahan FLUTD), membersihkan plak lewat kibble segitiga, mengelola hairball dengan serat Vitacell, merawat mulut dengan Propolis, serta melindungi sendi &amp; kulit bersama Boswellia + MSM.",
              "Meticulously researched and manufactured in South Korea for kittens, adult cats, and seniors: maintaining a slightly acidic urinary pH (FLUTD prevention), removing plaque via triangular kibbles, managing hairballs with Vitacell fiber, supporting oral care with Propolis, and protecting joints &amp; coat with Boswellia + MSM."
            ) +
          '</p>' +
          '<div class="dz-pills">' +
            '<span class="dz-pill is-green">PORK FREE</span>' +
            '<span class="dz-pill is-green">PREVENT FLUTD (URINARY pH)</span>' +
            '<span class="dz-pill">TRIANGULAR DENTAL KIBBLE</span>' +
            '<span class="dz-pill">HAIRBALL &amp; PROPOLIS ORAL CARE</span>' +
            '<span class="dz-pill">GLUTEN-FREE 70% / 80% PROTEIN LINE</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: PRIMARY DRY CAT FOOD */
      '<section id="cat-primary" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("1. Lini Utama Pakan Kering Kucing — Chicken &amp; Salmon (All Life Stages)", "1. Primary Dry Cat Food — Chicken &amp; Salmon (All Life Stages)") + '</h2>' +
            '<p class="dz-sub">' + tx("Nutrisi harian lengkap berenergi metabolisme 4.150 Kcal/kg untuk kucing segala ras dan ukuran dalam kemasan 70g, 1,5kg, dan 15kg.", "Complete daily feline kibble delivering 4,150 Kcal/kg metabolizable energy across 70g, 1.5kg, and 15kg packaging options.") + '</p>' +
          '</div>' +

          '<article class="dz-pdp-block" style="margin-bottom:0;">' +
            '<div class="dz-pdp-grid">' +
              buildStageGallery(catMainImgs, "dz-cat-main-stage", "DAZZLE Cat Chicken & Salmon All Life Stages") +
              '<div>' +
                '<span class="dz-eyebrow">CAT DRY FOOD • ALL LIFE STAGES • TRIANGULAR KIBBLE</span>' +
                '<h3 class="dz-pdp-title">DAZZLE Cat Chicken &amp; Salmon — All Life Stages</h3>' +
                '<p style="margin:0 0 12px;color:#334155;font-size:14.6px;">' +
                  tx("Target: Anak kucing (kittens), kucing dewasa, dan kucing senior semua ras. Pilihan kemasan: 70g · 1,5kg (dengan konsep sampel 70g) · 15kg | Masa simpan: 18 Bulan | Diproduksi di Korea Selatan (Sajo Dongone Co., Ltd.).",
                     "Suitable For: Kittens, adult cats, and senior cats of all breeds. Packaging Options: 70g · 1.5kg (with 70g sample pack concept) · 15kg | Shelf Life: 18 Months | Manufactured in South Korea (Sajo Dongone Co., Ltd.).") +
                '</p>' +
                '<div class="dz-spec-strip">' +
                  '<div class="dz-spec-box"><small>' + tx("Protein (Min)", "Protein (Min)") + '</small><strong>32.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Lemak", "Crude Fat") + '</small><strong>12.0%</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Energi (ME)", "Energy (ME)") + '</small><strong>4,150 Kcal/kg</strong></div>' +
                  '<div class="dz-spec-box"><small>' + tx("Bentuk Kibble", "Kibble Shape") + '</small><strong>' + tx("Segitiga", "Triangular") + '</strong></div>' +
                '</div>' +
                '<ul class="dz-benefit-list">' +
                  '<li>' + tx("Cocok untuk Semua Ras (Kibble Segitiga): mudah dikunyah dan ditelan oleh kucing segala ukuran serta berat badan sekaligus membantu mengangkat plak gigi.", "Suitable for All Breeds (Triangular Kibble): easy to chew and swallow for cats of any size and weight while helping remove dental plaque.") + '</li>' +
                  '<li>' + tx("Kesehatan Saluran Kemih (FLUTD Care): protein ayam &amp; salmon berkualitas bersama Cranberry &amp; Blueberry menjaga tingkat pH urin sedikit asam.", "Urinary Tract Health (FLUTD Care): high-quality chicken &amp; salmon proteins with Cranberry &amp; Blueberry maintain a slightly acidic urinary pH level.") + '</li>' +
                  '<li>' + tx("Imunitas, Hairball &amp; Kondisi Bulu: mendukung sistem imun serta mengelola hairball dan kilau bulu lewat serat Vitacell, Taurin, L-Lisin, dan Omega-3 minyak ikan.", "Immune, Hairball &amp; Coat Care: supports immune vitality and manages hairball/coat condition with Vitacell fiber, Taurine, L-Lysine, and fish-oil Omega-3.") + '</li>' +
                  '<li>' + tx("Dukungan Otot, Sendi &amp; Perawatan Mulut: nutrisi seimbang bagi kucing rumahan yang kurang aktif, Boswellia + MSM + Glukosamin pereda radang sendi, serta Propolis untuk kesehatan rongga mulut.", "Muscle, Joint &amp; Oral Care: optimal nutritional balance for less-active cats, Boswellia + MSM + Glucosamine for joints/skin, and Propolis improving oral health.") + '</li>' +
                  '<li>' + tx("Kontrol Bau &amp; Kelancaran Pencernaan: ekstrak Yucca premium menekan bau feses; Lactobacillus &amp; Bifidobacterium mendukung kesehatan usus dan mencegah sembelit.", "Odor Control &amp; Regularity: premium Yucca extract reduces fecal odor while Lactobacillus &amp; Bifidobacterium support gut health and prevent constipation.") + '</li>' +
                '</ul>' +
                '<details class="dz-ing-details" open>' +
                  '<summary>' + tx("Komposisi Bahan Utama Lengkap (Main Ingredients)", "Full Main Ingredients Disclosure") + '</summary>' +
                  '<p>' + tx(catIngId, catIngEn) + '</p>' +
                '</details>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: SEPARATED SPECIALTY GLUTEN-FREE 1.6KG CAT SERIES (HIGHER PROTEIN DISPLAYED: CP 34% / CP 31%) */
      '<section id="cat-specialty" class="dz-sec is-soft">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<span class="dz-eyebrow">SEPARATED SPECIALTY SERIES • GLUTEN-FREE • 1.6 KG (200G × 8 INNER-BAGS)</span>' +
            '<h2 class="dz-h2">' + tx("2. Lini Spesialisasi Gluten-Free DAZZLE Cat — Ocean 70%, Animal 80% &amp; Blend", "2. DAZZLE Cat Gluten-Free Specialty Series — Ocean 70%, Animal 80% &amp; Blend") + '</h2>' +
            '<p class="dz-sub">' + tx("Seluruh lini spesialisasi kucing DAZZLE di bawah ini Bebas Gluten (Gluten-Free), Bebas Babi, Bebas Hormon Tambahan, dan Bebas Antibiotik dalam kemasan dalam higienis 200g × 8EA.", "All three specialty feline recipes are strictly Gluten-Free, Pork-Free, Hormone-Free, and Antibiotic-Free—sealed in 200g × 8 individual inner packs.") + '</p>' +
          '</div>' +

          '<div class="dz-grid-3">' +
            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.catOcean70 + '" data-dz-zoom="' + pkg.catOcean70 + '" alt="DAZZLE Cat Ocean Protein 70% Ocean Fish"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">PREMIUM LINE (GOLD) • GLUTEN FREE</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Cat Ocean Protein 70% (Ocean Fish)</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 34% · CF 12.5%</span>' +
                  '<span class="dz-pill">1.6 kg (200g × 8EA)</span>' +
                  '<span class="dz-pill">70% OCEAN PROTEIN</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("70% protein ikan laut berkualitas tinggi untuk keseimbangan gizi kucing", "70% high-quality ocean fish protein optimized for overall cat nutritional balance") + '</li>' +
                  '<li>' + tx("Tinggi DHA (kesehatan otak) &amp; EPA (menurunkan kolesterol darah) serta Omega-3 &amp; 6", "High in DHA &amp; EPA plus rich salmon Omega-3 &amp; 6 fatty acids for skin &amp; coat") + '</li>' +
                  '<li>' + tx("Membantu mencegah FLUTD dan penyakit jantung kucing", "Helps prevent FLUTD and supports feline cardiac wellness") + '</li>' +
                  '<li>' + tx("Hairball Care, Lactobacillus pencernaan &amp; kelezatan luar biasa • Gluten-Free", "Hairball care, high-utilization Lactobacillus &amp; extreme palatability • Gluten-Free") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.catChicken80 + '" data-dz-zoom="' + pkg.catChicken80 + '" alt="DAZZLE Cat Animal Protein 80% Chicken Cat"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">PREMIUM LINE (GOLD) • GLUTEN FREE</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Cat Animal Protein 80% (Chicken Cat)</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 34% · CF 13%</span>' +
                  '<span class="dz-pill">1.6 kg (200g × 8EA)</span>' +
                  '<span class="dz-pill">80% ANIMAL PROTEIN</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("80% protein daging hewani yang ideal bagi kucing sebagai karnivora sejati", "Made with 80% animal meat protein suitable for obligate carnivores") + '</li>' +
                  '<li>' + tx("Mencegah FLUTD lewat pH urin sedikit asam &amp; desain rendah garam/lemak untuk jantung", "Helps prevent FLUTD via slightly acidic urinary pH &amp; low-sodium cardiac care") + '</li>' +
                  '<li>' + tx("Pencegahan obesitas, Hairball Care &amp; kelezatan sangat tinggi", "Supports prevention from obesity, hairball care, and extreme palatability") + '</li>' +
                  '<li>' + tx("Lactobacillus anti-sembelit &amp; pelindung usus • Gluten-Free", "Anti-constipation Lactobacillus intestinal support • Gluten-Free") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-spec16-card">' +
              '<div class="dz-spec16-img"><img src="' + pkg.catBlend16 + '" data-dz-zoom="' + pkg.catBlend16 + '" alt="DAZZLE Cat All-Stage Blend Chicken & Salmon"></div>' +
              '<div class="dz-spec16-body">' +
                '<span class="dz-card-kicker">BASIC LINE (SILVER) • GLUTEN FREE BLEND</span>' +
                '<h3 style="margin:0;font-size:19px;font-weight:800;">DAZZLE Cat All-Stage (Blend Chicken &amp; Salmon)</h3>' +
                '<div class="dz-pills">' +
                  '<span class="dz-pill is-green">CP 31% · CF 11%</span>' +
                  '<span class="dz-pill">1.6 kg (200g×8) / 15 kg</span>' +
                  '<span class="dz-pill">GLUTEN FREE · NO AIR-HOLE</span>' +
                '</div>' +
                '<ul class="dz-benefit-list" style="margin-top:4px;margin-bottom:0;">' +
                  '<li>' + tx("Mencegah FLUTD dengan menjaga pH urin sedikit asam", "Helps prevent FLUTD by maintaining slightly acidic urine") + '</li>' +
                  '<li>' + tx("Rendah natrium &amp; nilai biologis (BV) tinggi untuk kesehatan kardiovaskular", "Low-sodium and high biological value (BV) supporting cardiovascular health") + '</li>' +
                  '<li>' + tx("Serat berkualitas Hairball Care, anti-sembelit &amp; kelezatan bagi kucing pemilih", "High-quality fiber hairball care, anti-constipation &amp; picky-eater palatability") + '</li>' +
                  '<li>' + tx("Ekstrak Yucca pengurang bau feses • Kemasan 1,6kg (200g × 8EA) &amp; 15kg (No Air-Hole)", "Top-quality Yucca extract • 1.6kg (200g × 8EA) &amp; 15kg (No Air-Hole)") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: GUARANTEED ANALYSIS, DAILY FEEDING, 7-DAY SWITCH & COMPLETE CAT GALLERY */
      '<section id="cat-feeding" class="dz-sec">' +
        '<div class="dz-container">' +
          '<div class="dz-sec-head">' +
            '<h2 class="dz-h2">' + tx("Analisis Terjamin, Panduan Takaran Harian &amp; Galeri Lengkap Dazzle Cat", "Guaranteed Analysis, Daily Feeding Guidelines &amp; Complete Dazzle Cat Gallery") + '</h2>' +
            '<p class="dz-sub">' + tx("Data nutrisi resmi DAZZLE Cat Chicken &amp; Salmon All Life Stages beserta panduan takaran harian dan transisi 7 hari (25% → 50% → 75% → 100%).", "Official guaranteed analysis for DAZZLE Cat Chicken &amp; Salmon All Life Stages alongside daily feeding portions and 7-day gradual transition (25% → 50% → 75% → 100%).") + '</p>' +
          '</div>' +

          '<div class="dz-grid-2" style="margin-bottom:32px;">' +
            '<div class="dz-table-wrap">' +
              '<table class="dz-table" style="min-width:100%;">' +
                '<thead><tr><th>' + tx("Komponen Nutrisi", "Guaranteed Analysis") + '</th><th>' + tx("Nilai Resmi", "Official Value") + '</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td><strong>' + tx("Protein Kasar (Min)", "Crude Protein (Min)") + '</strong></td><td><strong>32.0%</strong></td></tr>' +
                  '<tr><td><strong>' + tx("Lemak Kasar", "Crude Fat") + '</strong></td><td><strong>12.0%</strong></td></tr>' +
                  '<tr><td>' + tx("Serat Kasar (Maks)", "Crude Fiber (Max)") + '</td><td>4.0%</td></tr>' +
                  '<tr><td>' + tx("Abu Kasar (Maks)", "Crude Ash (Max)") + '</td><td>9.0%</td></tr>' +
                  '<tr><td>' + tx("Kalsium (Min) / Fosfor (Min)", "Calcium (Min) / Phosphorus (Min)") + '</td><td>1.2% / 0.8%</td></tr>' +
                  '<tr><td>' + tx("Kadar Air (Maks)", "Moisture (Max)") + '</td><td>14.0%</td></tr>' +
                  '<tr><td><strong>' + tx("Energi Metabolisme (Min)", "Metabolizable Energy (Min)") + '</strong></td><td><strong>4,150 Kcal/kg</strong></td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +

            '<div class="dz-table-wrap">' +
              '<table class="dz-table" style="min-width:100%;">' +
                '<thead><tr><th>' + tx("Tahap Usia Kucing", "Feline Life Stage") + '</th><th>' + tx("Berat Badan", "Body Weight") + '</th><th>' + tx("Takaran / Hari", "Daily Portion") + '</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>' + tx("Anak Kucing (< 4 bulan)", "Kitten (Under 4 months)") + '</td><td>0.5 – 1.8 kg</td><td>35 – 65 g</td></tr>' +
                  '<tr><td>' + tx("Anak Kucing (4 – 8 bulan)", "Kitten (4 – 8 months)") + '</td><td>1.8 – 3.2 kg</td><td>60 – 85 g</td></tr>' +
                  '<tr><td>' + tx("Anak Kucing (8 – 12 bulan)", "Kitten (8 – 12 months)") + '</td><td>3.0 – 4.2 kg</td><td>65 – 90 g</td></tr>' +
                  '<tr><td>' + tx("Kucing Dewasa (1+ tahun)", "Adult Cat (1+ years)") + '</td><td>3.0 – 5.0 kg</td><td>50 – 80 g</td></tr>' +
                  '<tr><td>' + tx("Kucing Dewasa Besar", "Adult Cat (Large)") + '</td><td>5.0 – 7.0 kg</td><td>80 – 105 g</td></tr>' +
                  '<tr><td>' + tx("Kucing Senior (7+ tahun)", "Senior Cat (7+ years)") + '</td><td>3.0 – 5.5 kg</td><td>45 – 75 g</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +

          renderImageGrid(allCatGallery, "DAZZLE Cat Product & Specification") +
        '</div>' +
      '</section>'
    );
  }

  /* ---------------- INTERACTIONS & LIGHTBOX ---------------- */
  function ensureLightbox() {
    var lb = document.getElementById("dz-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dz-lightbox";
      lb.innerHTML = '<img id="dz-lightbox-img" src="" alt="DAZZLE Full Visual">';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    return lb;
  }

  function bindEvents() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-set-lang"));
      });
    });

    var mobBtn = document.getElementById("dz-mob-toggle");
    var mobDrw = document.getElementById("dz-mob-drawer");
    if (mobBtn && mobDrw) {
      mobBtn.addEventListener("click", function () {
        mobDrw.classList.toggle("is-open");
      });
    }

    document.querySelectorAll("[data-stage-target]").forEach(function (tbtn) {
      tbtn.addEventListener("click", function () {
        var targetId = tbtn.getAttribute("data-stage-target");
        var newSrc   = tbtn.getAttribute("data-stage-src");
        var imgEl    = document.getElementById(targetId);
        if (imgEl && newSrc) {
          imgEl.src = newSrc;
          imgEl.setAttribute("data-dz-zoom", newSrc);
          var parent = tbtn.parentElement;
          if (parent) {
            parent.querySelectorAll(".dz-stage-tbtn").forEach(function (b) { b.classList.remove("is-active"); });
          }
          tbtn.classList.add("is-active");
        }
      });
    });

    var lb = ensureLightbox();
    var lbImg = document.getElementById("dz-lightbox-img");
    document.querySelectorAll("[data-dz-zoom]").forEach(function (el) {
      el.addEventListener("click", function () {
        var src = el.getAttribute("data-dz-zoom") || el.getAttribute("src");
        if (src && lbImg) {
          lbImg.src = src;
          lb.classList.add("is-open");
        }
      });
    });
  }

  function renderAll() {
    var app = document.getElementById("dz-app");
    if (!app) return;

    var p = pageId();
    var mainBody = "";
    if (p === "brand-story")     mainBody = renderBrandStoryPage();
    else if (p === "dazzle-dog") mainBody = renderDazzleDogPage();
    else if (p === "dazzle-cat") mainBody = renderDazzleCatPage();
    else                         mainBody = renderHomePage();

    app.innerHTML = renderHeader() + '<main>' + mainBody + '</main>' + renderFooter();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
})();