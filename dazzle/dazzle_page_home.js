/* ==========================================================================
   DAZZLE Pet Food — Stage 4 Main Landing Page Renderer (index.html)
   - Consumes ONLY slots.home images (1 image = 1 slot, zero duplicates)
   - Full-size original images inline (zero thumbnails, zero click modals)
   - Warm, spacious brand & shopping-mall style storytelling (Ind default / En)
   ========================================================================== */
(function () {
  "use strict";

  var ASSETS = window.DAZZLE_STAGE_ASSETS || { slots: {}, videos: [] };
  var BANK   = window.DAZZLE_NUTRITION_BANK || { brandPromises: [], categories: [] };
  var SHELL  = window.DZ_SHELL;

  if (!SHELL) return;

  function renderHomeMain() {
    var tx = SHELL.tx;
    var homeImgs = (ASSETS.slots && ASSETS.slots.home) ? ASSETS.slots.home : [];
    var videos   = ASSETS.videos || [];
    var usedCursor = 0;

    function takeNextHomeImg() {
      if (usedCursor < homeImgs.length) {
        var item = homeImgs[usedCursor];
        usedCursor++;
        return item && item.rel ? item.rel : "";
      }
      return "";
    }

    var heroImg    = takeNextHomeImg();
    var promiseImg = takeNextHomeImg();

    /* 1. HERO SECTION */
    var heroHtml =
      '<section class="dz-hero">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("PAKAN HEWAN HOLISTIK &amp; FUNGSIONAL DARI KOREA", "HOLISTIC &amp; FUNCTIONAL PET FOOD FROM KOREA") + '</span>' +
          '<h1 class="dz-h1">' +
            tx(
              "Nutrisi <span>Sehat, Bersih &amp; Lezat</span> untuk Masa Depan Gemilang Hewan Kesayangan",
              "<span>Healthy, Clean &amp; Delicious</span> Nutrition for the Dazzling Future of Pets"
            ) +
          '</h1>' +
          '<div class="dz-home-quote">“Beyond Science, It’s Just DAZZLE.” — ' +
            tx("Menghadirkan pakan yang lebih sehat dan aman di setiap mangkuk harian.", "Supplying healthier and safer products for every daily bowl.") +
          '</div>' +
          '<p class="dz-lead">' +
            tx(
              "DAZZLE diracik bersama para ahli nutrisi hewan di Korea dengan 100% bahan Bebas Babi (Pork-Free), daging asli pilihan, probiotik generasi ke-3, serta rasa umami alami yang membuat anjing dan kucing pemilih makan dengan lahap setiap hari.",
              "Developed with pet-nutrition specialists in Korea using 100% Pork-Free recipes, real meats, 3rd-generation probiotics, and natural umami palatability that keeps even picky dogs and cats excited for every meal."
            ) +
          '</p>' +
          '<div class="dz-chips">' +
            '<span class="dz-chip">100% Pork-Free</span>' +
            '<span class="dz-chip">' + tx("Tanpa Tambahan Gula", "No Added Sugar") + '</span>' +
            '<span class="dz-chip">' + tx("Probiotik Generasi ke-3", "3rd-Gen Probiotics") + '</span>' +
            '<span class="dz-chip">Boswellia + MSM</span>' +
            '<span class="dz-chip">' + tx("Ekstrak Yucca Amerika Utara", "North American Yucca") + '</span>' +
          '</div>' +
          '<div class="dz-btn-row">' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">' + tx("Lihat Produk Dazzle Dog →", "Explore Dazzle Dog →") + '</a>' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">' + tx("Lihat Produk Dazzle Cat →", "Explore Dazzle Cat →") + '</a>' +
            '<a class="dz-btn dz-btn-outline" href="./brand-story.html">' + tx("Baca Brand Story →", "Read Brand Story →") + '</a>' +
          '</div>' +
          (heroImg ? SHELL.renderFullImage(heroImg, "DAZZLE Pet Food Official Lineup", "") : "") +
        '</div>' +
      '</section>';

    /* 2. THREE PROMISES FROM DAZZLE */
    var promisesHtml =
      '<section class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("TIGA JANJI DAZZLE", "THREE PROMISES FROM DAZZLE") + '</span>' +
          '<h2 class="dz-h2">' + tx("Standar Jujur di Balik Setiap Kemasan DAZZLE", "Honest Standards Behind Every DAZZLE Bag") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Dipercaya oleh rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di Korea, setiap resep DAZZLE dirancang untuk menjaga kenyamanan pencernaan hingga vitalitas jangka panjang.",
              "Trusted by veterinary clinics, dog training schools, and pet spas in Korea, every DAZZLE recipe is built for gentle digestion and lifelong vitality."
            ) +
          '</p>' +
          '<div class="dz-promise-grid">' +
            (BANK.brandPromises || []).map(function (pr) {
              return (
                '<article class="dz-promise-card">' +
                  '<span class="dz-promise-num">PROMISE ' + pr.num + '</span>' +
                  '<h3>' + tx(pr.titleId, pr.titleEn) + '</h3>' +
                  '<p>' + tx(pr.descId, pr.descEn) + '</p>' +
                '</article>'
              );
            }).join("") +
          '</div>' +
          (promiseImg ? SHELL.renderFullImage(promiseImg, "DAZZLE Three Promises", "") : "") +
        '</div>' +
      '</section>';

    /* 3. THREE SPACIOUS CATEGORY GATEWAYS */
    var gatewayHtml =
      '<section class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("JELAJAHI RANGKAIAN DAZZLE", "EXPLORE THE DAZZLE COLLECTION") + '</span>' +
          '<h2 class="dz-h2">' + tx("Pilih Nutrisi Terbaik untuk Sahabat Kesayangan Anda", "Choose the Right Nutrition for Your Companion") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Mulai dari kibble kering renyah yang ramah gigi hingga pakan lembut Soft Hand Cook yang dipanggang lambat pada suhu rendah.",
              "From crisp dental-friendly dry kibbles to tender low-temperature slow-baked Soft Hand Cook meals."
            ) +
          '</p>' +
          '<div class="dz-gateway-grid">' +
            '<article class="dz-gateway-card">' +
              '<div>' +
                '<span class="dz-kicker">DAZZLE DOG</span>' +
                '<h3>' + tx("Pakan Kering, Soft Hand Cook &amp; Seri 1,6 kg", "Dry Kibble, Soft Hand Cook &amp; 1.6 kg Series") + '</h3>' +
                '<p>' + tx("Lamb &amp; Rice Small Breed 5mm &amp; All Stages 7mm (CP 28%), Soft Hand Cook Bronchi &amp; Tear Stains bebas gula (CP 23%), serta lini spesialisasi Organic 70% &amp; Blend 1,6 kg.", "Lamb &amp; Rice Small Breed 5mm &amp; All Stages 7mm (CP 28%), sugar-free Soft Hand Cook Bronchi &amp; Tear Stains (CP 23%), plus Organic 70% &amp; Blend 1.6 kg.") + '</p>' +
              '</div>' +
              '<a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">' + tx("Buka Dazzle Dog →", "Open Dazzle Dog →") + '</a>' +
            '</article>' +

            '<article class="dz-gateway-card">' +
              '<div>' +
                '<span class="dz-kicker">DAZZLE CAT</span>' +
                '<h3>' + tx("Perawatan Saluran Kemih (FLUTD), Hairball &amp; Gluten-Free", "Urinary Care (FLUTD), Hairball &amp; Gluten-Free") + '</h3>' +
                '<p>' + tx("Chicken &amp; Salmon kibble segitiga (CP 32%, pH urin sehat, serat Vitacell &amp; Propolis) serta lini Gluten-Free 1,6 kg Ocean 70% &amp; Animal 80% (CP 34%).", "Triangular Chicken &amp; Salmon kibble (CP 32%, balanced urinary pH, Vitacell fiber &amp; Propolis) plus 1.6 kg Gluten-Free Ocean 70% &amp; Animal 80% (CP 34%).") + '</p>' +
              '</div>' +
              '<a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">' + tx("Buka Dazzle Cat →", "Open Dazzle Cat →") + '</a>' +
            '</article>' +

            '<article class="dz-gateway-card">' +
              '<div>' +
                '<span class="dz-kicker">BRAND STORY</span>' +
                '<h3>' + tx("24 Keunggulan Nutrisi, Slow Baking &amp; Standar Korea", "24 Nutritional Benefits, Slow Baking &amp; Korean Quality") + '</h3>' +
                '<p>' + tx("Pelajari mengapa DAZZLE Premix disukai hewan pemilih (kepuasan 4,9/5 &amp; 92% pembelian ulang di Korea), sinergi Boswellia + MSM, dan proses produksi HACCP.", "See why picky pets love DAZZLE Premix (4.9/5 satisfaction &amp; 92% repurchase in Korea), Boswellia + MSM joint care, and HACCP production.") + '</p>' +
              '</div>' +
              '<a class="dz-btn dz-btn-outline" href="./brand-story.html">' + tx("Buka Brand Story →", "Open Brand Story →") + '</a>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* 4. REAL MEALTIME VIDEO (IF AVAILABLE IN stage01) */
    var videoHtml = "";
    if (videos.length > 0) {
      var v0 = videos[0];
      videoHtml =
        '<section class="dz-sec">' +
          '<div class="dz-wrap">' +
            '<div class="dz-video-wrap">' +
              '<div><video src="' + v0.rel + '" controls playsinline preload="metadata"></video></div>' +
              '<div>' +
                '<span class="dz-kicker">' + tx("MOMEN WAKTU MAKAN NYATA", "REAL MEALTIME MOMENT") + '</span>' +
                '<h2 class="dz-h2">' + tx("Selalu Dinanti Penuh Antusias di Setiap Sajian", "Always Awaited with Excitement at Every Meal") + '</h2>' +
                '<p class="dz-copy">' +
                  tx(
                    "Kombinasi daging asli, 99,15% lemak hewani murni, dan DAZZLE Premix menghadirkan aroma gurih alami yang menggugah nafsu makan tanpa bergantung pada garam berlebih.",
                    "Real meat, 99.15% pure animal lipid, and DAZZLE Premix deliver naturally savory aroma that awakens appetite without excessive sodium."
                  ) +
                '</p>' +
                '<div class="dz-chips">' +
                  '<span class="dz-chip">4.9 / 5 ' + tx("Kepuasan", "Satisfaction") + '</span>' +
                  '<span class="dz-chip">92% ' + tx("Pembelian Ulang", "Repurchase") + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    /* 5. CONSUMER-FRIENDLY NUTRITION PREVIEW (FIRST 2 CATEGORIES FROM 24-PILLAR BANK) */
    var featuredCats = (BANK.categories || []).slice(0, 2);
    var nutriBlocksHtml = featuredCats.map(function (cat, idx) {
      var extraImg = takeNextHomeImg();
      return (
        '<section class="dz-sec' + (idx % 2 === 1 ? ' is-soft' : '') + '">' +
          '<div class="dz-wrap">' +
            '<span class="dz-kicker">' + tx(cat.badgeId, cat.badgeEn) + '</span>' +
            '<h2 class="dz-h2">' + tx(cat.titleId, cat.titleEn) + '</h2>' +
            '<p class="dz-lead">' + tx(cat.leadId, cat.leadEn) + '</p>' +
            (extraImg ? SHELL.renderFullImage(extraImg, tx(cat.titleId, cat.titleEn), "") : "") +
            '<div class="dz-nutri-grid">' +
              cat.pillars.map(function (pl) {
                return (
                  '<article class="dz-nutri-card">' +
                    '<span class="dz-nutri-num">POINT ' + pl.no + '</span>' +
                    '<h3>' + tx(pl.nameId, pl.nameEn) + '</h3>' +
                    '<p>' + tx(pl.concernId, pl.concernEn) + '</p>' +
                    '<p>→ ' + tx(pl.solutionId, pl.solutionEn) + '</p>' +
                  '</article>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
        '</section>'
      );
    }).join("");

    /* 6. ANY REMAINING UNIQUE home SLOT IMAGES (INLINE FULL-SIZE, ZERO GALLERY) */
    var remainingHtml = "";
    var remImgs = [];
    while (usedCursor < homeImgs.length) {
      var u = takeNextHomeImg();
      if (u) remImgs.push(u);
    }
    if (remImgs.length > 0) {
      remainingHtml =
        '<section class="dz-sec">' +
          '<div class="dz-wrap">' +
            remImgs.map(function (src, i) {
              return SHELL.renderFullImage(src, "DAZZLE Feature Visual " + (i + 1), "");
            }).join("") +
          '</div>' +
        '</section>';
    }

    /* 7. WARM CLOSING CTA TO BRAND STORY / DOG / CAT */
    var closingHtml =
      '<section class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<div class="dz-home-cta-box">' +
            '<div style="max-width:680px;">' +
              '<span class="dz-kicker">' + tx("LANJUTKAN MENJELAJAH", "CONTINUE EXPLORING") + '</span>' +
              '<h2 class="dz-h2" style="margin-bottom:10px;">' + tx("Lihat Seluruh 24 Keunggulan Nutrisi &amp; Detail Produk", "Discover All 24 Nutritional Benefits &amp; Full Formulas") + '</h2>' +
              '<p class="dz-copy" style="margin-bottom:0;">' + tx("Temukan cerita lengkap DAZZLE di Brand Story, atau langsung pilih formula yang tepat untuk anjing dan kucing Anda.", "Explore the full story on Brand Story, or jump straight to the right formula for your dog or cat.") + '</p>' +
            '</div>' +
            '<div class="dz-btn-row">' +
              '<a class="dz-btn dz-btn-primary" href="./brand-story.html">Brand Story →</a>' +
              '<a class="dz-btn dz-btn-outline" href="./dazzle-dog.html">Dazzle Dog →</a>' +
              '<a class="dz-btn dz-btn-outline" href="./dazzle-cat.html">Dazzle Cat →</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    return heroHtml + promisesHtml + gatewayHtml + videoHtml + nutriBlocksHtml + remainingHtml + closingHtml;
  }

  SHELL.mount(renderHomeMain);
})();