/* ==========================================================================
   DAZZLE Pet Food — Stage 5 Brand Story Renderer (brand-story.html)
   - Consumes ONLY slots.brandStory images (1 image = 1 slot, zero duplicates)
   - Full-size original visuals inline (zero thumbnails, zero click modals)
   - Summarizes all attached brand/research slides in warm consumer tone
   ========================================================================== */
(function () {
  "use strict";

  var ASSETS = window.DAZZLE_STAGE_ASSETS || { slots: {}, videos: [] };
  var BANK   = window.DAZZLE_NUTRITION_BANK || { brandPromises: [], categories: [] };
  var SHELL  = window.DZ_SHELL;

  if (!SHELL) return;

  function renderStoryMain() {
    var tx = SHELL.tx;
    var storyImgs = (ASSETS.slots && ASSETS.slots.brandStory) ? ASSETS.slots.brandStory : [];
    var videos    = ASSETS.videos || [];
    var cursor    = 0;

    function takeImg() {
      if (cursor < storyImgs.length) {
        var it = storyImgs[cursor];
        cursor++;
        return it && it.rel ? it.rel : "";
      }
      return "";
    }

    var imgHero     = takeImg();
    var imgValues   = takeImg();
    var imgPalat    = takeImg();
    var imgBaking   = takeImg();
    var imgQuality  = takeImg();
    var imgRoadmap  = takeImg();

    /* 1. HERO: ABOUT DAZZLE & KOREAN TRUST */
    var heroHtml =
      '<section class="dz-hero">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">BRAND STORY • BEYOND SCIENCE, IT’S JUST DAZZLE</span>' +
          '<h1 class="dz-h1">' +
            tx(
              "Menghadirkan Nutrisi <span>Lebih Sehat &amp; Aman</span> untuk Masa Depan Gemilang Hewan Kesayangan",
              "Supplying <span>Healthier and Safer</span> Products for the Dazzling Future of Pets"
            ) +
          '</h1>' +
          '<p class="dz-lead">' +
            tx(
              "DAZZLE lahir di Korea Selatan dari satu keyakinan sederhana: setiap mangkuk harian harus membawa kesehatan nyata—bahkan bagi hewan yang sensitif atau sedang dalam masa pemulihan. Dirancang bersama para ahli nutrisi hewan di Korea, DAZZLE telah dipercaya dan didistribusikan ke rumah sakit hewan, sekolah pelatihan anjing, dan pet spa di seluruh Korea.",
              "Born in South Korea from one clear conviction: every daily bowl should build genuine health—even for sensitive pets or companions recovering from illness. Formulated by pet-nutrition specialists in Korea, DAZZLE is trusted across veterinary hospitals, dog training schools, and pet spas."
            ) +
          '</p>' +
          '<div class="dz-chips">' +
            '<span class="dz-chip">Made in Korea</span>' +
            '<span class="dz-chip">100% Pork-Free</span>' +
            '<span class="dz-chip">HACCP &amp; SGS Certified</span>' +
            '<span class="dz-chip">USDA Organic Ingredients</span>' +
          '</div>' +
          (imgHero ? SHELL.renderFullImage(imgHero, "DAZZLE Brand Story", "") : "") +
        '</div>' +
      '</section>';

    /* 2. SIX CORE VALUES (SLIDE SUMMARY) */
    var coreValues = [
      {
        tId: "1. Organic 70% Bersertifikat USDA",
        tEn: "1. 70% USDA-Certified Organic Concept",
        dId: "Pada lini organik spesialisasi, DAZZLE memakai bahan organik bersertifikat resmi USDA tanpa GMO, tanpa hormon tambahan, dan tanpa antibiotik untuk meminimalkan alergi pakan.",
        dEn: "Our specialty organic line uses officially USDA-certified organic ingredients—free from GMOs, added hormones, and antibiotics to help ease dietary sensitivities."
      },
      {
        tId: "2. Protein Hewani & Laut Murni (100% Pork-Free)",
        tEn: "2. Clean Animal & Ocean Proteins (100% Pork-Free)",
        dId: "Mengutamakan daging domba segar Australia, daging ayam segar tanpa produk sampingan (no by-products), dan salmon kaya Omega-3—tanpa kandungan babi sedikit pun.",
        dEn: "Leads with Australian lamb, by-product-free fresh chicken, and Omega-3 rich salmon—strictly Pork-Free across every recipe."
      },
      {
        tId: "3. Kelezatan Alami DAZZLE Premix",
        tEn: "3. Natural Umami Palatability (DAZZLE Premix)",
        dId: "Tidak sekadar memakai perisa standar yang membosankan, DAZZLE Premix memperkuat sinyal rasa gurih glutamat alami agar hewan pemilih makan dengan lahap tanpa tinggi garam.",
        dEn: "Instead of relying on generic flavorings, DAZZLE Premix amplifies natural glutamate umami depth so picky pets eat eagerly without excess sodium."
      },
      {
        tId: "4. Diet Holistik Berstandar Human-Grade",
        tEn: "4. Holistic Human-Grade Ingredient Standards",
        dId: "Menolak pengisi kosong (empty fillers) yang hanya memberi rasa kenyang sesaat. Setiap ukuran kibble (5mm, 7mm, segitiga, dan hand-cut soft) disesuaikan dengan rahang hewan.",
        dEn: "Rejects empty fillers that offer fullness without nourishment. Every kibble shape (5mm, 7mm, triangular, and hand-cut soft) fits your pet’s chewing comfort."
      },
      {
        tId: "5. Asam Amino Lengkap & Lemak Hewani Murni 99,15%",
        tEn: "5. Complete Amino Balance & 99.15% Pure Animal Lipid",
        dId: "Bukan lomba angka protein kasar tinggi yang membebani ginjal, melainkan kualitas asam amino daging asli, lemak segar murni, serta vitamin A–E dari 9 sayur & buah.",
        dEn: "Focuses on true meat amino acids and 99.15% pure fresh animal fat rather than inflated crude numbers, complemented by Vitamins A–E from 9 vegetables and fruits."
      },
      {
        tId: "6. Probiotik Gen-3, Boswellia+MSM & Yucca Amerika Utara",
        tEn: "6. 3rd-Gen Probiotics, Boswellia+MSM & North American Yucca",
        dId: "Merawat pencernaan dengan daya cerna hingga 85%, menjaga kelenturan sendi & kulit secara ganda, sekaligus mengurangi bau feses di dalam rumah secara efektif.",
        dEn: "Supports up to 85% digestibility, dual-action joint and skin comfort, and noticeably fresher indoor stools."
      }
    ];

    var valuesHtml =
      '<section class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("ENAM NILAI INTI DAZZLE", "DAZZLE SIX CORE VALUES") + '</span>' +
          '<h2 class="dz-h2">' + tx("Apa yang Membuat DAZZLE Berbeda di Setiap Mangkuk?", "What Sets DAZZLE Apart in Every Bowl?") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Enam prinsip utama yang selalu dijaga DAZZLE—dari pemilihan daging segar hingga kemasan yang mengunci aroma.",
              "Six foundational principles upheld across every DAZZLE recipe—from raw-meat selection to freshness-lock packaging."
            ) +
          '</p>' +
          '<div class="dz-values-grid">' +
            coreValues.map(function (v) {
              return '<article class="dz-value-box"><h3>' + tx(v.tId, v.tEn) + '</h3><p>' + tx(v.dId, v.dEn) + '</p></article>';
            }).join("") +
          '</div>' +
          (imgValues ? SHELL.renderFullImage(imgValues, "DAZZLE Core Values", "") : "") +
        '</div>' +
      '</section>';

    /* 3. WHY PICKY PETS LOVE DAZZLE & KOREAN CONSUMER FEEDBACK */
    var reviews = [
      {
        tId: "“Anjing pemilih saya akhirnya cocok!”",
        tEn: "“My picky eater finally settled!”",
        bId: "Biasanya menolak pakan kering, tetapi begitu kemasan DAZZLE dibuka langsung habis seketika. Kelezatannya benar-benar terasa berbeda.",
        bEn: "Normally refuses dry kibble, yet finished DAZZLE right after we opened the bag. The palatability difference is unmistakable."
      },
      {
        tId: "“Kucing senior pun makan tanpa ragu”",
        tEn: "“Even our senior cat eats eagerly”",
        bId: "Sudah mencoba banyak merek premium, tetapi DAZZLE yang paling konsisten disukai setiap hari hingga mangkuk bersih.",
        bEn: "We tried many premium brands, and DAZZLE is the first one our senior cat enjoys consistently every single day."
      },
      {
        tId: "“Kulit sensitif tetap tenang tanpa alergi”",
        tEn: "“Sensitive skin stayed calm with zero trouble”",
        bId: "Sempat khawatir dengan alergi makanan, namun tidak ada reaksi gatal pada kulit dan nafsu makannya justru meningkat.",
        bEn: "We were cautious about food allergies, yet skin remained completely calm while mealtime enthusiasm went up."
      },
      {
        tId: "“Bentuk feses jauh lebih sehat & minim bau”",
        tEn: "“Noticeably healthier stools & less odor”",
        bId: "Setelah beralih ke DAZZLE, kualitas feses menjadi padat dan bau kotoran di dalam rumah berkurang drastis.",
        bEn: "After switching to DAZZLE, stool shape became firm and indoor odor dropped noticeably."
      }
    ];

    var palatHtml =
      '<section class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("BUKTI KELEZATAN &amp; KEPUASAN DI KOREA", "PROVEN PALATABILITY &amp; KOREAN PET-PARENT LOVE") + '</span>' +
          '<h2 class="dz-h2">' + tx("Mengatasi Kebosanan Rasa Pakan Kering yang Seragam", "Breaking Free from Generic Dry-Food Flavors") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Saat 71,4% merek pakan di pasaran menggunakan bahan perisa generik yang sama, DAZZLE meracik teknologi penguat rasa umami eksklusif (DAZZLE Premix) dan mengujinya dalam uji silang 40 anjing serta 40 kucing—menghasilkan respon luar biasa sejak peluncuran di Korea.",
              "While 71.4% of analyzed pet food brands rely on the exact same generic palatant, DAZZLE developed its own natural umami-amplifying premix—validated in 40-dog and 40-cat preference trials with standout satisfaction in Korea."
            ) +
          '</p>' +
          '<div class="dz-story-metrics">' +
            '<div class="dz-story-metric"><strong>4.9 / 5</strong><span>' + tx("Skor Kepuasan Konsumen Korea", "Korean Customer Satisfaction") + '</span></div>' +
            '<div class="dz-story-metric"><strong>92%</strong><span>' + tx("Tingkat Pembelian Ulang", "Reported Repurchase Rate") + '</span></div>' +
            '<div class="dz-story-metric"><strong>85%</strong><span>' + tx("Target Daya Cerna Nutrisi", "Target Nutrient Digestibility") + '</span></div>' +
          '</div>' +
          '<div class="dz-review-list">' +
            reviews.map(function (r) {
              return '<article class="dz-review-card"><div class="dz-review-stars">★★★★★</div><h4>' + tx(r.tId, r.tEn) + '</h4><p>' + tx(r.bId, r.bEn) + '</p></article>';
            }).join("") +
          '</div>' +
          (imgPalat ? SHELL.renderFullImage(imgPalat, "DAZZLE Palatability & Reviews", "") : "") +
        '</div>' +
      '</section>';

    /* 4. GENERATION-2 SLOW BAKING, MOISTURE CONTROL & SUGAR-FREE */
    var bakingHtml =
      '<section class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("TEKNOLOGI SOFT HAND COOK GENERASI KE-2", "GENERATION-2 SOFT HAND COOK TECHNOLOGY") + '</span>' +
          '<h2 class="dz-h2">' + tx("Dipanggang Perlahan di Suhu Rendah, Empuk Bebas Debu &amp; Tanpa Gula", "Slow-Baked at Low Heat, Tender, Dust-Free &amp; Sugar-Free") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Untuk anjing kecil, anjing senior, atau sahabat yang membutuhkan perawatan pernapasan (Bronchi) dan noda air mata (Tear Stains), DAZZLE menghadirkan teknologi pemanggangan lembut dengan kontrol kelembapan presisi.",
              "For small breeds, senior dogs, or companions needing targeted airway (Bronchi) or tear-stain care, DAZZLE pairs gentle slow baking with precision moisture stability."
            ) +
          '</p>' +
          '<div class="dz-compare-pair">' +
            '<div class="dz-compare-col">' +
              '<h3>' + tx("Proses Panas Tinggi Umum", "Conventional High-Heat Extrusion") + '</h3>' +
              '<ul>' +
                '<li>' + tx("Suhu dan tekanan tinggi berulang dapat mengubah struktur alami protein daging.", "Repeated high heat and pressure can denature delicate meat proteins.") + '</li>' +
                '<li>' + tx("Tekstur kering berpori lebih mudah rapuh dan menghasilkan serbuk remah debu.", "Porous dry structure is more prone to crumbling and fine kibble dust.") + '</li>' +
                '<li>' + tx("Pakan semi-lembap biasa sering menambahkan gula yang memicu lonjakan gula darah.", "Conventional semi-moist meals often add sugar that triggers blood-sugar spikes.") + '</li>' +
              '</ul>' +
            '</div>' +
            '<div class="dz-compare-col is-dazzle">' +
              '<h3>' + tx("DAZZLE Low-Temp Slow Baking", "DAZZLE Low-Temp Slow Baking") + '</h3>' +
              '<ul>' +
                '<li>' + tx("Dipanggang perlahan di suhu rendah agar protein daging ayam segar, vitamin, dan aroma alaminya tetap terjaga.", "Slow-baked at low temperatures so fresh chicken proteins, vitamins, and natural aroma stay intact.") + '</li>' +
                '<li>' + tx("Pelapisan gliserin menjaga kelembapan ~18% dan aktivitas air (aw) 0,65—empuk, segar lebih lama, dan bebas debu remah.", "Glycerin coating holds moisture at ~18% and water activity (aw) at 0.65—tender, fresh, and dust-free.") + '</li>' +
                '<li>' + tx("100% Tanpa Tambahan Gula (Sugar-Free) untuk menjaga kestabilan energi harian dan kesehatan pankreas.", "Strictly No Added Sugar to keep daily energy steady and lighten strain on the pancreas.") + '</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          (imgBaking ? SHELL.renderFullImage(imgBaking, "DAZZLE Slow Baking Technology", "") : "") +
        '</div>' +
      '</section>';

    /* 5. QUALITY STANDARDS, FRESHNESS PACKAGING & ROADMAP */
    var qualityHtml =
      '<section class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("STANDAR KUALITAS KOREA &amp; KEMASAN SEGAR", "KOREAN QUALITY STANDARDS &amp; FRESHNESS PACKAGING") + '</span>' +
          '<h2 class="dz-h2">' + tx("Tersertifikasi HACCP &amp; SGS dengan Kemasan Pengunci Kesegaran", "HACCP &amp; SGS Certified with Freshness-Lock Packaging") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Kesegaran lemak hewani dan probiotik sangat menentukan rasa serta manfaat gizi. DAZZLE merancang kemasan kedap dari porsi uji coba hingga karung besar.",
              "Protecting fresh animal lipids and probiotics preserves both aroma and nutrition. DAZZLE engineers freshness-lock packaging from trial pouches to bulk sacks."
            ) +
          '</p>' +
          '<div class="dz-roadmap-grid">' +
            '<article class="dz-roadmap-step">' +
              '<span class="dz-kicker">STEP 01 • TRIAL &amp; DAILY</span>' +
              '<h3>' + tx("Pouch 70g &amp; Zipper Bag 1,5 kg", "70g Pouch &amp; 1.5 kg Zipper Bag") + '</h3>' +
              '<p>' + tx("Ideal untuk uji kelezatan porsi pertama (70g) serta penyimpanan harian kedap udara dengan kunci zipper praktis (1,5 kg).", "Ideal for first-bowl palatability trials (70g) and practical airtight daily storage with resealable zipper bags (1.5 kg).") + '</p>' +
            '</article>' +
            '<article class="dz-roadmap-step">' +
              '<span class="dz-kicker">STEP 02 • INNER FRESH PACKS</span>' +
              '<h3>' + tx("Kemasan Dalam 200g (800g &amp; 1,6 kg)", "200g Individual Inner Packs (800g &amp; 1.6 kg)") + '</h3>' +
              '<p>' + tx("Porsi terpisah 200g menjaga bagian yang belum dibuka tetap renyah, lembut, dan harum seperti baru diproduksi.", "Hygienic 200g inner packs keep every unopened portion crisp, tender, and aromatic right up to mealtime.") + '</p>' +
            '</article>' +
            '<article class="dz-roadmap-step">' +
              '<span class="dz-kicker">STEP 03 • BULK &amp; EXPANSION</span>' +
              '<h3>' + tx("15 kg No Air-Hole &amp; Pengembangan Lini", "15 kg No Air-Hole &amp; Future Expansion") + '</h3>' +
              '<p>' + tx("Kemasan besar 15 kg tanpa lubang udara menahan kelembapan tropis, diikuti roadmap pengembangan Noble Protein, Dual Food, dan pakan basah (Chur-type).", "15 kg no-air-hole sacks block tropical humidity, alongside DAZZLE’s roadmap covering Noble Protein, Dual Food, and wet chur-type recipes.") + '</p>' +
            '</article>' +
          '</div>' +
          (imgQuality ? SHELL.renderFullImage(imgQuality, "DAZZLE Packaging & Quality", "") : "") +
          (imgRoadmap ? SHELL.renderFullImage(imgRoadmap, "DAZZLE Brand Roadmap", "") : "") +
        '</div>' +
      '</section>';

    /* 6. MEALTIME VIDEO + ANY REMAINING UNIQUE brandStory IMAGES (INLINE FULL-SIZE) */
    var mediaHtml = "";
    var remImgs = [];
    while (cursor < storyImgs.length) {
      var nextUrl = takeImg();
      if (nextUrl) remImgs.push(nextUrl);
    }

    if (videos.length > 0 || remImgs.length > 0) {
      var vidBlock = videos.length > 0
        ? '<div class="dz-video-wrap">' +
            '<div><video src="' + videos[0].rel + '" controls playsinline preload="metadata"></video></div>' +
            '<div>' +
              '<span class="dz-kicker">' + tx("VIDEO NYATA DAZZLE", "REAL DAZZLE VIDEO") + '</span>' +
              '<h2 class="dz-h2">' + tx("Kebahagiaan di Setiap Waktu Makan", "Joy at Every Mealtime") + '</h2>' +
              '<p class="dz-copy">' + tx("Lihat sendiri antusiasme sahabat kesayangan saat hidangan DAZZLE disiapkan.", "Watch how eagerly companions look forward to their DAZZLE bowl.") + '</p>' +
            '</div>' +
          '</div>'
        : '';

      var extraFigures = remImgs.map(function (u, i) {
        return SHELL.renderFullImage(u, "DAZZLE Brand Story Visual " + (i + 1), "");
      }).join("");

      mediaHtml =
        '<section class="dz-sec">' +
          '<div class="dz-wrap">' +
            vidBlock +
            extraFigures +
          '</div>' +
        '</section>';
    }

    /* 7. NEXT-STEP CTA TO DOG & CAT LINEUPS */
    var ctaHtml =
      '<section class="dz-sec is-soft">' +
        '<div class="dz-wrap" style="text-align:center;">' +
          '<span class="dz-kicker">' + tx("SIAP MEMILIH FORMULA?", "READY TO CHOOSE A FORMULA?") + '</span>' +
          '<h2 class="dz-h2">' + tx("Jelajahi Rangkaian Lengkap Dazzle Dog &amp; Dazzle Cat", "Explore the Complete Dazzle Dog &amp; Dazzle Cat Lineups") + '</h2>' +
          '<p class="dz-lead" style="margin:0 auto 30px;">' +
            tx("Temukan pakan kering, Soft Hand Cook, serta seri spesialisasi 1,6 kg yang sesuai dengan usia dan kebutuhan hewan Anda.", "Discover dry kibbles, Soft Hand Cook meals, and 1.6 kg specialty series tailored to your pet’s life stage.") +
          '</p>' +
          '<div class="dz-btn-row" style="justify-content:center;">' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-dog.html">' + tx("Lihat Dazzle Dog →", "Explore Dazzle Dog →") + '</a>' +
            '<a class="dz-btn dz-btn-primary" href="./dazzle-cat.html">' + tx("Lihat Dazzle Cat →", "Explore Dazzle Cat →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    return heroHtml + valuesHtml + palatHtml + bakingHtml + qualityHtml + mediaHtml + ctaHtml;
  }

  SHELL.mount(renderStoryMain);
})();