(function () {
  "use strict";
  var A = window.DAZZLE_ASSETS || { packages: {}, videos: [], scraped: {}, slides: {}, extra: {} };
  var KEY = "dazzle_lang_v6";

  function initLang() {
    try {
      var q = new URLSearchParams(location.search || "").get("lang");
      if (q === "en" || q === "id") return q;
      var s = localStorage.getItem(KEY);
      if (s === "en" || s === "id") return s;
    } catch (_) {}
    return "id";
  }
  var lang = initLang();
  function tx(idText, enText) { return lang === "en" ? (enText || idText) : idText; }
  function setLang(l) {
    lang = (l === "en") ? "en" : "id";
    try { localStorage.setItem(KEY, lang); } catch (_) {}
    document.documentElement.setAttribute("lang", lang);
    render();
  }
  function page() { return document.body.getAttribute("data-dz-page") || "home"; }

  function uniq(arr) {
    var out = [], seen = {};
    (arr || []).forEach(function (u) {
      if (u && typeof u === "string" && !seen[u]) { seen[u] = 1; out.push(u); }
    });
    return out;
  }

  function renderHeader() {
    var p = page();
    var logo = A.logo
      ? '<img class="dz-logo-img" src="' + A.logo + '" alt="DAZZLE Pet Food">'
      : '<span class="dz-logo-text">DAZZLE</span>';

    return (
      '<header class="dz-header">' +
        '<div class="dz-util">' +
          '<div class="dz-util-inner">' +
            '<div class="dz-util-left">' +
              '<a href="https://sistarcompany.com" target="_blank" rel="noopener">*sc - sistarcompany</a>' +
              '<span class="dot">|</span>' +
              '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sispet.sistarcompany.com</a>' +
            '</div>' +
            '<div class="dz-lang">' +
              '<button type="button" class="' + (lang === "id" ? "is-active" : "") + '" data-lang="id">Ind</button>' +
              '<span style="color:#86EFAC;">|</span>' +
              '<button type="button" class="' + (lang === "en" ? "is-active" : "") + '" data-lang="en">En</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dz-nav-inner">' +
          '<a class="dz-logo-link" href="./index.html">' + logo + '</a>' +
          '<nav class="dz-nav">' +
            '<a class="' + (p === "brand-story" ? "is-active" : "") + '" href="./brand-story.html">Brand Story</a>' +
            '<a class="' + (p === "dazzle-dog" ? "is-active" : "") + '" href="./dazzle-dog.html">Dazzle Dog</a>' +
            '<a class="' + (p === "dazzle-cat" ? "is-active" : "") + '" href="./dazzle-cat.html">Dazzle Cat</a>' +
            '<a href="https://sispet.sistarcompany.com" target="_blank" rel="noopener">sisPet Inc.</a>' +
            '<a class="is-kr" href="https://dazzlepetfood.com/ko/home/" target="_blank" rel="noopener">Dazzle Korea</a>' +
          '</nav>' +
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
          '<div class="dz-footer-mail">' +
            '<a href="mailto:sispet@sistarcompany.com">sispet@sistarcompany.com</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function stageBox(imgs, id, alt) {
    var list = uniq(imgs);
    var lead = list[0] || A.logo || "";
    var thumbs = list.length > 1
      ? '<div class="dz-thumbs">' + list.slice(0, 12).map(function (u, i) {
          return '<button type="button" class="' + (i === 0 ? "is-active" : "") + '" data-stage="' + id + '" data-src="' + u + '"><img src="' + u + '" alt="' + alt + ' ' + (i + 1) + '"></button>';
        }).join("") + '</div>'
      : "";
    return '<div class="dz-stage-main"><img id="' + id + '" src="' + lead + '" data-zoom="' + lead + '" alt="' + alt + '">' + thumbs + '</div>';
  }

  function videoSection() {
    var vids = A.videos || [];
    if (!vids.length) return "";
    return vids.map(function (v) {
      var player = v.kind === "youtube"
        ? '<iframe src="' + v.url + '" allowfullscreen loading="lazy"></iframe>'
        : '<video src="' + v.url + '" controls playsinline preload="metadata"></video>';
      return (
        '<div class="dz-video-box">' +
          '<div>' + player + '</div>' +
          '<div>' +
            '<span class="dz-kicker">' + tx("MOMEN WAKTU MAKAN DAZZLE", "DAZZLE MEALTIME MOMENT") + '</span>' +
            '<h3 class="dz-h3">' + tx("Menanti dengan Penuh Antusias Saat DAZZLE Disajikan", "Eagerly Waiting for Every DAZZLE Bowl") + '</h3>' +
            '<p style="font-size:17.5px;line-height:1.85;color:#334155;margin:0;">' +
              tx("Aroma daging asli dan DAZZLE Premix membuat anjing maupun kucing menanti setiap mangkuk dengan gembira—nyaman di pencernaan dan penuh energi.",
                 "Real meat aroma and DAZZLE Premix make dogs and cats look forward to every serving—gentle on digestion and full of vitality.") +
            '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function slideAlbum(urls, prefix) {
    var list = uniq(urls);
    if (!list.length) return "";
    return '<div class="dz-slide-album">' + list.map(function (u, i) {
      return '<div class="dz-slide-tile"><img src="' + u + '" data-zoom="' + u + '" alt="' + prefix + ' ' + (i + 1) + '" loading="lazy"><small>' + prefix + ' ' + (i + 1) + '</small></div>';
    }).join("") + '</div>';
  }

  function renderHome() {
    var p = A.packages || {};
    var sc = A.scraped || {};
    var ex = A.extra || {};
    var heroImgs = uniq((ex.customHome || []).concat([p.familyLineup7]).concat(sc.home || []).concat(ex.stage01 || []));
    var album = uniq((ex.customHome || []).concat(sc.home || []).concat(ex.stage01 || []).concat(ex.cleanV2 || []).concat(ex.allUnique || []));

    return (
      '<section class="dz-hero"><div class="dz-wrap"><div class="dz-hero-grid">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("PAKAN HEWAN PREMIUM DARI KOREA", "PREMIUM PET FOOD FROM KOREA") + '</span>' +
          '<h1 class="dz-h1">' + tx("Nutrisi <span>Sehat &amp; Lezat</span> untuk Masa Depan Gemilang Hewan Kesayangan", "<span>Healthy &amp; Delicious</span> Nutrition for the Dazzling Future of Pets") + '</h1>' +
          '<p class="dz-lead">' + tx("DAZZLE menghadirkan pakan anjing dan kucing yang diracik dari bahan pilihan, daging asli Bebas Babi, probiotik generasi ke-3, serta kelezatan yang disukai hewan setiap hari.", "DAZZLE brings dogs and cats wholesome recipes crafted with real Pork-Free meats, 3rd-generation probiotics, and everyday palatability.") + '</p>' +
          '<div class="dz-btns">' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">Dazzle Dog →</a>' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">Dazzle Cat →</a>' +
            '<a class="dz-btn dz-btn-outline" href="./brand-story.html">Brand Story →</a>' +
          '</div>' +
        '</div>' +
        stageBox(heroImgs, "dz-home-hero", "DAZZLE Lineup") +
      '</div></div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<h2 class="dz-h2">' + tx("Dunia DAZZLE untuk Anjing &amp; Kucing", "The World of DAZZLE for Dogs &amp; Cats") + '</h2>' +
        '<p class="dz-sub">' + tx("Pilih kategori produk atau telusuri kisah brand DAZZLE dengan tampilan yang lapang dan ramah dibaca.", "Explore our dog and cat collections or dive into the DAZZLE brand story.") + '</p>' +
        '<div class="dz-grid-3">' +
          '<div class="dz-brand-card"><img src="' + p.dogLambBlend16 + '" data-zoom="' + p.dogLambBlend16 + '" alt="Dazzle Dog"><h3 class="dz-h3">Dazzle Dog</h3><p>' + tx("Pakan kering Lamb &amp; Rice (5mm &amp; 7mm), Soft Hand Cook (Bronchi &amp; Tear Stains), serta lini 1,6kg Organic 70% &amp; Blend.", "Dry Lamb &amp; Rice (5mm &amp; 7mm), Soft Hand Cook (Bronchi &amp; Tear Stains), and 1.6kg Organic 70% &amp; Blend lines.") + '</p><a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">Dazzle Dog →</a></div>' +
          '<div class="dz-brand-card"><img src="' + p.catBlend16 + '" data-zoom="' + p.catBlend16 + '" alt="Dazzle Cat"><h3 class="dz-h3">Dazzle Cat</h3><p>' + tx("Pakan kering Chicken &amp; Salmon kibble segitiga serta lini Gluten-Free 1,6kg (Ocean 70%, Animal 80%, Blend).", "Triangular Chicken &amp; Salmon dry food and Gluten-Free 1.6kg lines (Ocean 70%, Animal 80%, Blend).") + '</p><a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">Dazzle Cat →</a></div>' +
          '<div class="dz-brand-card"><img src="' + p.familyLineup7 + '" data-zoom="' + p.familyLineup7 + '" alt="Brand Story"><h3 class="dz-h3">Brand Story</h3><p>' + tx("Tiga janji DAZZLE, keunggulan rasa, perawatan sendi &amp; pencernaan, kemasan segar, serta seluruh slide katalog.", "Three DAZZLE promises, palatability, joint &amp; gut care, freshness packaging, and full catalogue slides.") + '</p><a class="dz-btn dz-btn-outline" href="./brand-story.html">Brand Story →</a></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-soft"><div class="dz-wrap">' +
        videoSection() +
        '<h2 class="dz-h2">' + tx("Galeri Kemasan &amp; Visual DAZZLE", "DAZZLE Packaging &amp; Visual Gallery") + '</h2>' +
        '<p class="dz-sub">' + tx("Klik gambar mana pun untuk melihat dalam ukuran penuh.", "Click any image to view in full size.") + '</p>' +
        slideAlbum(album, "DAZZLE Visual") +
      '</div></section>'
    );
  }

  function renderBrandStory() {
    var p = A.packages || {};
    var sc = A.scraped || {};
    var sl = A.slides || {};
    var ex = A.extra || {};

    var bands = [
      {
        img: p.familyLineup7, rev: false,
        k: tx("TIGA JANJI DAZZLE", "THREE PROMISES"),
        t: tx("Nutrisi Seimbang, Standar Ahli &amp; Probiotik Gen-3", "Balanced Nutrition, Expert Standards &amp; 3rd-Gen Probiotics"),
        b: tx("Dikembangkan di Korea Selatan untuk mendukung kesehatan harian hingga masa pemulihan hewan kesayangan—dipercaya klinik hewan, sekolah pelatihan, dan spa hewan.", "Developed in South Korea to support daily vitality and recovery—trusted across veterinary clinics, training schools, and pet spas.")
      },
      {
        img: p.dogLambOrg70, rev: true,
        k: "ORGANIC 70% &amp; PORK FREE",
        t: tx("Bahan Pilihan Bersih Tanpa Kompromi", "Clean Ingredients Without Compromise"),
        b: tx("Mengutamakan daging domba, ayam segar, dan salmon Bebas Babi serta tanpa pengisi kosong—diperkaya vitamin dari 9 sayur &amp; buah alami.", "Prioritizing Pork-Free lamb, fresh chicken, and salmon with zero empty fillers—enriched with vitamins from 9 fruits and vegetables.")
      },
      {
        img: p.softTearStains, rev: false,
        k: "SLOW BAKING • ~18% MOISTURE / 0.65 aw",
        t: tx("Lembut, Bebas Debu &amp; Tanpa Tambahan Gula", "Tender, Dust-Free &amp; No Added Sugar"),
        b: tx("Pemanggangan lambat suhu rendah menjaga keutuhan protein ayam, tekstur potongan tangan yang empuk, serta energi harian yang stabil.", "Low-temperature slow baking preserves chicken protein integrity, tender hand-cut texture, and steady daily energy.")
      },
      {
        img: p.dogSalmonOrg70, rev: true,
        k: "PALATABILITY &amp; CARE",
        t: tx("Kelezatan Nyata, Sendi Nyaman &amp; Feses Lebih Bersih", "Real Palatability, Joint Comfort &amp; Fresher Stools"),
        b: tx("DAZZLE Premix memperkaya rasa gurih alami, Boswellia + MSM merawat sendi &amp; kulit, sinbiotik generasi ke-3 mendukung pencernaan, dan ekstrak Yucca Amerika Utara mengurangi bau.", "DAZZLE Premix deepens savory flavor, Boswellia + MSM care for joints &amp; skin, 3rd-gen synbiotics aid digestion, and North American Yucca reduces odor.")
      }
    ];

    var allSlides = uniq((sl.cataloguePdf || []).concat(sl.pptxDecks || []).concat(sl.pptxMedia || []));
    var allMedia  = uniq((ex.customStory || []).concat(sc.introduction || []).concat(sc.petFood || []).concat(ex.stage01 || []).concat(ex.allUnique || []));

    return (
      '<section class="dz-hero"><div class="dz-wrap"><div class="dz-hero-grid">' +
        '<div>' +
          '<span class="dz-kicker">BRAND STORY</span>' +
          '<h1 class="dz-h1">' + tx("Kisah <span>DAZZLE</span> — Beyond Science, It’s Just DAZZLE", "<span>DAZZLE</span> Story — Beyond Science, It’s Just DAZZLE") + '</h1>' +
          '<p class="dz-lead">' + tx("Mengenal filosofi, kelezatan, perawatan fungsional, kemasan pelindung kesegaran, serta seluruh slide katalog &amp; presentasi resmi DAZZLE.", "Discover DAZZLE’s philosophy, palatability, functional care, freshness packaging, and complete official slides.") + '</p>' +
        '</div>' +
        stageBox(uniq((ex.customStory || []).concat(sc.introduction || []).concat([p.familyLineup7])), "dz-bs-hero", "DAZZLE Brand Story") +
      '</div></div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        bands.map(function (bd) {
          return '<div class="dz-story-band' + (bd.rev ? " is-reverse" : "") + '"><div class="dz-story-copy"><span class="dz-kicker">' + bd.k + '</span><h2 class="dz-h2">' + bd.t + '</h2><p>' + bd.b + '</p></div><div class="dz-story-media"><img src="' + bd.img + '" data-zoom="' + bd.img + '" alt="' + bd.t + '" loading="lazy"></div></div>';
        }).join("") +
      '</div></section>' +

      '<section class="dz-sec is-soft"><div class="dz-wrap">' +
        videoSection() +
        (allSlides.length ? '<h2 class="dz-h2">' + tx("Slide Katalog &amp; Presentasi Resmi DAZZLE", "Official DAZZLE Catalogue &amp; Presentation Slides") + '</h2><p class="dz-sub">' + tx("Seluruh halaman slide ditampilkan agar tidak ada materi yang terlewat. Klik untuk memperbesar.", "Every slide is displayed so nothing is missed. Click any slide to zoom.") + '</p>' + slideAlbum(allSlides, "Slide") + '<div style="height:68px;"></div>' : '') +
        '<h2 class="dz-h2">' + tx("Arsip Visual Brand &amp; Kemasan", "Brand &amp; Packaging Visual Archive") + '</h2>' +
        slideAlbum(allMedia, "DAZZLE Archive") +
      '</div></section>'
    );
  }

  function productCard(opts) {
    var ing = lang === "en" ? opts.ingEn : opts.ingId;
    return (
      '<article class="dz-product-feature"><div class="dz-product-grid">' +
        stageBox(opts.imgs, opts.id, opts.title) +
        '<div>' +
          '<span class="dz-kicker">' + opts.kicker + '</span>' +
          '<h3 class="dz-h3">' + opts.title + '</h3>' +
          '<div class="dz-chips">' + opts.chips.map(function (c) { return '<span class="dz-chip">' + c + '</span>'; }).join("") + '</div>' +
          '<ul class="dz-points">' + opts.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join("") + '</ul>' +
          '<details class="dz-ing"><summary>' + tx("Komposisi Bahan Utama", "Main Ingredients") + '</summary><p>' + ing + '</p></details>' +
        '</div>' +
      '</div></article>'
    );
  }

  function renderDog() {
    var p = A.packages || {};
    var sc = A.scraped || {};
    var ex = A.extra || {};
    var dogIngId = "Tepung Daging Domba Terdehidrasi, Tepung Daging Ayam Terdehidrasi, Beras, Jagung, Tepung Terigu, Bungkil Kedelai, Minyak Ayam, Dedak Gandum, MCP, Perisa Alami, Keju, Kolin Klorida, DL-Metionin, L-Triptofan, Boswellia, MSM, Ragi Bir, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Lesitin, Batu Kapur, Natrium Klorida, Kalium Klorida, Premiks Vitamin (A, B, C, D, E), Premiks Mineral, Bentonit, Antioksidan, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), Bubur Bit.";
    var dogIngEn = "Dehydrated Lamb Meal, Dehydrated Chicken Meal, Rice, Corn, Wheat Flour, Soybean Meal, Chicken Oil, Wheat Bran, MCP, Natural Flavour, Cheese, Choline Chloride, DL-Methionine, L-Tryptophan, Boswellia, MSM, Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Lecithin, Limestone, Sodium Chloride, Potassium Chloride, Vitamin Premix (A, B, C, D, E), Mineral Premix, Bentonite, Antioxidant, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), Beet Pulp.";
    var softBronchiId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, FOS, Selulosa, Protein Terhidrolisis, Wortel, Kubis, Labu Manis, Konsentrat Pir, Dandelion Eropa, L-Karnitin, Boswellia, MSM, Zeolit, Probiotik Gen-3.";
    var softBronchiEn = "Fresh Chicken Meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, FOS, Cellulose, Hydrolyzed Protein, Carrots, Cabbage, Sweet Pumpkin, Pear Concentrate, European Dandelion, L-Carnitine, Boswellia, MSM, Zeolite, 3rd-Gen Probiotics.";
    var softTearId = "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, FOS, Selulosa, Protein Terhidrolisis, Wortel, Kubis, Labu Manis, Omega-3, Biji Rami, Beta-Glukan, Ekstrak Rosemary, Boswellia, MSM, Zeolit, Probiotik Gen-3.";
    var softTearEn = "Fresh Chicken Meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, FOS, Cellulose, Hydrolyzed Protein, Carrots, Cabbage, Sweet Pumpkin, Omega-3, Flaxseed, Beta-Glucan, Rosemary Extract, Boswellia, MSM, Zeolite, 3rd-Gen Probiotics.";

    var dogGal = uniq((ex.customDog || []).concat(sc.dogSmallBreed || []).concat(sc.dogLambRice || []).concat(ex.stage01 || []).concat(ex.krDetail || []));

    return (
      '<section class="dz-hero"><div class="dz-wrap">' +
        '<span class="dz-kicker">DAZZLE DOG</span>' +
        '<h1 class="dz-h1">' + tx("Produk <span>Dazzle Dog</span> — Kering, Soft Hand Cook &amp; 1,6 kg", "<span>Dazzle Dog</span> — Dry, Soft Hand Cook &amp; 1.6 kg Series") + '</h1>' +
        '<p class="dz-lead">' + tx("Seluruh rangkaian pakan anjing DAZZLE dalam tampilan lega: Dry Lamb &amp; Rice (5mm &amp; 7mm), Soft Hand Cook (Bronchi &amp; Tear Stains), serta Lini Spesialisasi 1,6 kg.", "Full DAZZLE Dog collection in a spacious layout: Dry Lamb &amp; Rice (5mm &amp; 7mm), Soft Hand Cook (Bronchi &amp; Tear Stains), and 1.6 kg Specialty lines.") + '</p>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        productCard({
          id: "dz-d5", kicker: "DOG DRY • 5MM", title: "DAZZLE Dog Lamb & Rice — Small Breed",
          imgs: uniq((sc.dogSmallBreed || []).concat([p.dogLambBlend16, p.familyLineup7])),
          chips: ["Protein 28%", "Lemak 15%", "5 mm", "70g · 1.5kg · 15kg", "Pork-Free"],
          points: [
            tx("Kibble kecil 5mm yang mudah dikunyah &amp; ditelan anak anjing serta ras kecil.", "Small 5mm kibble easy to chew and swallow for puppies and small breeds."),
            tx("DAZZLE Premix umami alami, Boswellia + MSM, probiotik generasi ke-3 &amp; Yucca Amerika Utara.", "DAZZLE Premix umami, Boswellia + MSM, 3rd-gen probiotics &amp; North American Yucca.")
          ],
          ingId: dogIngId, ingEn: dogIngEn
        }) +

        productCard({
          id: "dz-d7", kicker: "DOG DRY • 7MM", title: "DAZZLE Dog Lamb & Rice — All Life Stages",
          imgs: uniq((sc.dogLambRice || []).concat([p.dogLambBlend16, p.familyLineup7])),
          chips: ["Protein 28%", "Lemak 15%", "7 mm", "70g · 1.5kg · 15kg", "Pork-Free"],
          points: [
            tx("Kibble 7mm membantu membersihkan plak &amp; karang gigi untuk semua tahap usia.", "7mm kibble helps clean plaque and limit tartar across all life stages."),
            tx("Daging domba &amp; ayam pilihan, 99,15% lemak hewani murni &amp; dukungan sendi harian.", "Selected lamb &amp; chicken, 99.15% pure animal fat &amp; daily joint care.")
          ],
          ingId: dogIngId, ingEn: dogIngEn
        }) +

        productCard({
          id: "dz-sb", kicker: "SOFT HAND COOK", title: "DAZZLE Dog Soft Hand Cook — Bronchi",
          imgs: uniq([p.softBronchi, p.familyLineup7]),
          chips: ["Protein 23%", "Lemak 13%", "~18% / 0.65 aw", "200g · 800g", "No Added Sugar"],
          points: [
            tx("Konsentrat pir (luteolin), dandelion Eropa &amp; ekstrak kubis rendah natrium untuk pernapasan.", "Pear concentrate (luteolin), European dandelion &amp; low-sodium cabbage for airway comfort."),
            tx("Potongan tangan lembut bebas debu remah dengan ayam segar.", "Dust-free slow-baked hand-cut soft bites made with fresh chicken.")
          ],
          ingId: softBronchiId, ingEn: softBronchiEn
        }) +

        productCard({
          id: "dz-st", kicker: "SOFT HAND COOK", title: "DAZZLE Dog Soft Hand Cook — Tear Stains",
          imgs: uniq([p.softTearStains, p.familyLineup7]),
          chips: ["Protein 23%", "Lemak 13%", "~18% / 0.65 aw", "200g · 800g", "No Added Sugar"],
          points: [
            tx("Zeolit berpori, beta-glukan &amp; omega-3/6 untuk perawatan area mata dan kulit.", "Porous zeolite, beta-glucan &amp; omega-3/6 for eye-area and skin barrier care."),
            tx("Tanpa tambahan gula dengan Boswellia + MSM &amp; probiotik generasi ke-3.", "No added sugar with Boswellia + MSM &amp; 3rd-generation probiotics.")
          ],
          ingId: softTearId, ingEn: softTearEn
        }) +

        '<h2 class="dz-h2" style="margin-top:68px;">' + tx("Lini Spesialisasi 1,6 kg (200g × 8EA)", "Specialty 1.6 kg Series (200g × 8EA)") + '</h2>' +
        '<p class="dz-sub">' + tx("Dipisahkan dari lini utama dengan tampilan kemasan besar dan kandungan protein tertinggi pada masing-masing seri.", "Separated from the primary line with large packaging views and highest protein specs per series.") + '</p>' +
        '<div class="dz-grid-3">' +
          '<div class="dz-brand-card"><img src="' + p.dogLambOrg70 + '" data-zoom="' + p.dogLambOrg70 + '" alt="Organic 70% Lamb"><h3 class="dz-h3">Organic 70% Lamb</h3><div class="dz-chips"><span class="dz-chip">CP 26% · CF 11%</span><span class="dz-chip">1.6 kg</span></div><p>' + tx("Domba segar Australia, Non-GMO &amp; Pork-Free.", "Australian fresh lamb, Non-GMO &amp; Pork-Free.") + '</p></div>' +
          '<div class="dz-brand-card"><img src="' + p.dogSalmonOrg70 + '" data-zoom="' + p.dogSalmonOrg70 + '" alt="Organic 70% Salmon"><h3 class="dz-h3">Organic 70% Salmon</h3><div class="dz-chips"><span class="dz-chip">CP 26% · CF 11%</span><span class="dz-chip">1.6 kg</span></div><p>' + tx("Salmon segar kaya asam lemak tak jenuh untuk kulit &amp; bulu.", "Fresh salmon rich in unsaturated fatty acids for skin &amp; coat.") + '</p></div>' +
          '<div class="dz-brand-card"><img src="' + p.dogLambBlend16 + '" data-zoom="' + p.dogLambBlend16 + '" alt="All-Stage Blend"><h3 class="dz-h3">All-Stage Blend Lamb &amp; Rice</h3><div class="dz-chips"><span class="dz-chip">CP 27% · CF 13%</span><span class="dz-chip">1.6 kg / 15 kg</span></div><p>' + tx("Keseimbangan nutrisi lintas usia dengan rasio Ca:P 1:1.", "All-stage nutritional balance with 1:1 Ca:P ratio.") + '</p></div>' +
        '</div>' +

        '<div style="height:68px;"></div>' +
        videoSection() +
        '<h2 class="dz-h2">' + tx("Galeri Visual Dazzle Dog", "Dazzle Dog Visual Gallery") + '</h2>' +
        slideAlbum(dogGal, "Dazzle Dog") +
      '</div></section>'
    );
  }

  function renderCat() {
    var p = A.packages || {};
    var sc = A.scraped || {};
    var ex = A.extra || {};
    var catIngId = "Tepung Daging Ayam Terdehidrasi, Tepung Salmon Terdehidrasi, Jagung, Bungkil Kedelai, Tepung Terigu, Dedak Gandum, Minyak Ayam, Bubur Bit, Tepung Gluten Jagung, Cranberry, Blueberry, Perisa Alami, Tepung Ikan, Natrium Klorida, Batu Kapur, Minyak Ikan, MCP, Bubuk Pisang, Bubuk Telur, Boswellia, MSM, Ragi Bir, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Serat Vitacell, Kolin Klorida, Taurin, Oligosakarida, Lesitin, Premiks Vitamin, Premiks Mineral, Ekstrak Yucca Schidigera, Campuran Sayur & Buah, DL-Metionin, Propolis, Glukosamin, L-Lisin.";
    var catIngEn = "Dehydrated Chicken Meal, Dehydrated Salmon Meal, Corn, Soybean Meal, Wheat Flour, Wheat Bran, Chicken Oil, Beet Pulp, Corn Gluten Meal, Cranberry, Blueberry, Natural Flavor, Fish Meal, Sodium Chloride, Limestone, Fish Oil, MCP, Banana Powder, Egg Powder, Boswellia, MSM, Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Vitacell, Choline Chloride, Taurine, Oligosaccharide, Lecithin, Vitamin Premix, Mineral Premix, Yucca Schidigera Extracts, Vegetable Mix, DL-Methionine, Propolis, Glucosamine, L-Lysine.";
    var catGal = uniq((ex.customCat || []).concat(sc.catChickenSalmon || []).concat(ex.stage01 || []).concat(ex.krDetail || []));

    return (
      '<section class="dz-hero"><div class="dz-wrap">' +
        '<span class="dz-kicker">DAZZLE CAT</span>' +
        '<h1 class="dz-h1">' + tx("Produk <span>Dazzle Cat</span> — Kering &amp; Gluten-Free 1,6 kg", "<span>Dazzle Cat</span> — Dry &amp; Gluten-Free 1.6 kg Series") + '</h1>' +
        '<p class="dz-lead">' + tx("Nutrisi kucing dengan kibble segitiga, dukungan pH urin (FLUTD), serat hairball, serta seri Gluten-Free 1,6 kg.", "Feline nutrition with triangular kibbles, urinary pH (FLUTD) care, hairball fiber, and Gluten-Free 1.6 kg lines.") + '</p>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        productCard({
          id: "dz-cat", kicker: "CAT DRY • TRIANGULAR", title: "DAZZLE Cat Chicken & Salmon — All Life Stages",
          imgs: uniq((sc.catChickenSalmon || []).concat([p.catBlend16, p.familyLineup7])),
          chips: ["Protein 32%", "Lemak 12%", "4,150 Kcal/kg", "70g · 1.5kg · 15kg", "FLUTD Care"],
          points: [
            tx("Kibble segitiga membantu membersihkan plak gigi serta menjaga pH urin sedikit asam.", "Triangular kibble helps clean plaque and maintain a slightly acidic urinary pH."),
            tx("Serat Vitacell hairball, taurin, propolis &amp; Boswellia + MSM.", "Vitacell hairball fiber, taurine, propolis &amp; Boswellia + MSM.")
          ],
          ingId: catIngId, ingEn: catIngEn
        }) +

        '<h2 class="dz-h2" style="margin-top:68px;">' + tx("Lini Spesialisasi Gluten-Free 1,6 kg (200g × 8EA)", "Gluten-Free Specialty 1.6 kg Series (200g × 8EA)") + '</h2>' +
        '<p class="dz-sub">' + tx("Dipisahkan dari lini utama dengan tampilan kemasan besar dan kandungan protein tertinggi pada masing-masing seri.", "Separated from the primary line with large packaging views and highest protein specs per series.") + '</p>' +
        '<div class="dz-grid-3">' +
          '<div class="dz-brand-card"><img src="' + p.catOcean70 + '" data-zoom="' + p.catOcean70 + '" alt="Ocean Protein 70%"><h3 class="dz-h3">Ocean Protein 70%</h3><div class="dz-chips"><span class="dz-chip">CP 34% · CF 12.5%</span><span class="dz-chip">Gluten-Free</span></div><p>' + tx("Protein ikan laut kaya DHA, EPA &amp; Omega-3/6.", "Ocean fish protein rich in DHA, EPA &amp; Omega-3/6.") + '</p></div>' +
          '<div class="dz-brand-card"><img src="' + p.catChicken80 + '" data-zoom="' + p.catChicken80 + '" alt="Animal Protein 80%"><h3 class="dz-h3">Animal Protein 80%</h3><div class="dz-chips"><span class="dz-chip">CP 34% · CF 13%</span><span class="dz-chip">Gluten-Free</span></div><p>' + tx("80% protein hewani dengan dukungan FLUTD &amp; jantung.", "80% animal protein with FLUTD &amp; cardiac support.") + '</p></div>' +
          '<div class="dz-brand-card"><img src="' + p.catBlend16 + '" data-zoom="' + p.catBlend16 + '" alt="Blend Chicken & Salmon"><h3 class="dz-h3">Blend Chicken &amp; Salmon</h3><div class="dz-chips"><span class="dz-chip">CP 31% · CF 11%</span><span class="dz-chip">1.6 kg / 15 kg</span></div><p>' + tx("Keseimbangan pH urin, serat hairball &amp; ekstrak Yucca.", "Urinary pH balance, hairball fiber &amp; Yucca extract.") + '</p></div>' +
        '</div>' +

        '<div style="height:68px;"></div>' +
        '<h2 class="dz-h2">' + tx("Galeri Visual Dazzle Cat", "Dazzle Cat Visual Gallery") + '</h2>' +
        slideAlbum(catGal, "Dazzle Cat") +
      '</div></section>'
    );
  }

  function ensureLb() {
    var lb = document.getElementById("dz-lb");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dz-lb";
      lb.innerHTML = '<img id="dz-lb-img" src="" alt="DAZZLE">';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    return lb;
  }

  function bind() {
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    document.querySelectorAll("[data-stage]").forEach(function (tb) {
      tb.addEventListener("click", function () {
        var el = document.getElementById(tb.getAttribute("data-stage"));
        var src = tb.getAttribute("data-src");
        if (el && src) {
          el.src = src; el.setAttribute("data-zoom", src);
          if (tb.parentElement) tb.parentElement.querySelectorAll("button").forEach(function (x) { x.classList.remove("is-active"); });
          tb.classList.add("is-active");
        }
      });
    });
    var lb = ensureLb(), img = document.getElementById("dz-lb-img");
    document.querySelectorAll("[data-zoom]").forEach(function (el) {
      el.addEventListener("click", function () {
        var s = el.getAttribute("data-zoom") || el.getAttribute("src");
        if (s && img) { img.src = s; lb.classList.add("is-open"); }
      });
    });
  }

  function render() {
    var app = document.getElementById("dz-app");
    if (!app) return;
    var p = page();
    var body = p === "brand-story" ? renderBrandStory()
             : p === "dazzle-dog"  ? renderDog()
             : p === "dazzle-cat"  ? renderCat()
             : renderHome();
    app.innerHTML = renderHeader() + "<main>" + body + "</main>" + renderFooter();
    bind();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();