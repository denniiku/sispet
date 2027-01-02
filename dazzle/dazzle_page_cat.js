/* ==========================================================================
   DAZZLE Pet Food — Stage 8 Dazzle Cat Page Renderer (dazzle-cat.html)
   - Consumes ONLY slots.dazzleCat images (1 image = 1 slot, zero duplicates)
   - Primary Cat Chicken & Salmon (CP 32% / CF 12% / 4,150 kcal/kg / Triangle)
   - Separated Gluten-Free 1.6 kg Series (Higher Protein: CP 34% / CP 34% / CP 31%)
   - Full-size original images inline (zero thumbnail galleries, zero click modals)
   ========================================================================== */
(function () {
  "use strict";

  var ASSETS = window.DAZZLE_STAGE_ASSETS || { slots: {} };
  var BANK   = window.DAZZLE_NUTRITION_BANK || { categories: [] };
  var SHELL  = window.DZ_SHELL;

  if (!SHELL) return;

  var CAT_ING_ID =
    "Tepung Daging Ayam Terdehidrasi, Tepung Salmon Terdehidrasi, Jagung, Bungkil Kedelai, Tepung Terigu, Dedak Gandum, Minyak Ayam, Bubur Bit, Tepung Gluten Jagung, Cranberry, Blueberry, Perisa Alami, Tepung Ikan, Natrium Klorida, Batu Kapur, Minyak Ikan, MCP, Bubuk Pisang, Bubuk Telur, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir (Brewers Yeast), Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Serat Vitacell, Kolin Klorida, Taurin, Oligosakarida, Lesitin, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), DL-Metionin, Propolis, Glukosamin, L-Lisin.";

  var CAT_ING_EN =
    "Dehydrated Chicken Meal, Dehydrated Salmon Meal, Corn, Soybean Meal, Wheat Flour, Wheat Bran, Chicken Oil, Beet Pulp, Corn Gluten Meal, Cranberry, Blueberry, Natural Flavor, Fish Meal, Sodium Chloride, Limestone, Fish Oil, MCP, Banana Powder, Egg Powder, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Vitacell, Choline Chloride, Taurine, Oligosaccharide, Lecithin, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), DL-Methionine, Propolis, Glucosamine, L-Lysine.";

  function renderCatMain() {
    var tx = SHELL.tx;
    var allCat = (ASSETS.slots && ASSETS.slots.dazzleCat) ? ASSETS.slots.dazzleCat : [];

    var usedRels = {};
    function markUsed(item) {
      if (item && item.rel) usedRels[item.rel] = true;
    }

    var mainCatImgs = allCat.filter(function (x) { return x.subSlot === "cat_dry_main"; });
    var spec16Pool  = allCat.filter(function (x) { return x.subSlot === "cat_specialty_16kg"; });

    function takeSpecMatch(rx) {
      for (var i = 0; i < spec16Pool.length; i++) {
        var it = spec16Pool[i];
        if (!usedRels[it.rel] && rx.test(it.name || "")) {
          markUsed(it);
          return it.rel;
        }
      }
      for (var j = 0; j < allCat.length; j++) {
        var it2 = allCat[j];
        if (!usedRels[it2.rel] && rx.test(it2.name || "")) {
          markUsed(it2);
          return it2.rel;
        }
      }
      return "";
    }

    /* Reserve exact specialty package images first so they never duplicate in mainCatImgs */
    var imgOcean70  = takeSpecMatch(/(7764|ocean)/i);
    var imgAnimal80 = takeSpecMatch(/(7761|chicken.*cat|80)/i);
    var imgBlend16  = takeSpecMatch(/(7763|blend|1\.6|16kg)/i);

    var filteredMainImgs = mainCatImgs.filter(function (x) { return !usedRels[x.rel]; });
    filteredMainImgs.forEach(markUsed);

    var leftoverCatImgs = allCat.filter(function (x) { return !usedRels[x.rel]; });
    leftoverCatImgs.forEach(markUsed);

    function renderFigures(list, altBase) {
      if (!list || !list.length) return "";
      return list.map(function (it, idx) {
        return SHELL.renderFullImage(it.rel, altBase + " " + (idx + 1), "");
      }).join("");
    }

    var catNutriCat = (BANK.categories || []).filter(function (c) {
      return c.id === "cat-urinary-hairball-dental";
    })[0];

    /* Also surface Taurine (Point 03) & Yucca/Synbiotics (Points 06–07) as Feline Essentials */
    var felineExtras = [];
    (BANK.categories || []).forEach(function (c) {
      (c.pillars || []).forEach(function (pl) {
        if (pl.no === "03" || pl.no === "06" || pl.no === "07" || pl.no === "11") {
          felineExtras.push(pl);
        }
      });
    });

    /* 1. SUB-JUMP BAR */
    var jumpHtml =
      '<div class="dz-cat-jump"><div class="dz-cat-jump-inner">' +
        '<a class="dz-cat-jpill" href="#cat-main">' + tx("Chicken &amp; Salmon (CP 32%)", "Chicken &amp; Salmon (CP 32%)") + '</a>' +
        '<a class="dz-cat-jpill" href="#cat-nutrition">' + tx("Nutrisi FLUTD, Hairball &amp; Taurin", "FLUTD, Hairball &amp; Taurine") + '</a>' +
        '<a class="dz-cat-jpill" href="#cat-specialty">' + tx("Seri Gluten-Free 1,6 kg (CP 34% / 31%)", "Gluten-Free 1.6 kg (CP 34% / 31%)") + '</a>' +
        '<a class="dz-cat-jpill" href="#cat-feeding">' + tx("Analisis, Takaran &amp; FAQ", "Analysis, Feeding &amp; FAQ") + '</a>' +
      '</div></div>';

    /* 2. HERO SECTION */
    var heroHtml =
      '<section class="dz-hero">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">DAZZLE CAT • SCIENTIFIC FELINE NUTRITION FROM KOREA</span>' +
          '<h1 class="dz-h1">' +
            tx(
              "Nutrisi Ilmiah <span>Dazzle Cat</span> — Saluran Kemih Sehat, Bebas Hairball &amp; Bulu Berkilau",
              "Scientific <span>Dazzle Cat</span> Nutrition — Urinary Comfort, Hairball Care &amp; Radiant Coat"
            ) +
          '</h1>' +
          '<p class="dz-lead">' +
            tx(
              "Diracik di Korea khusus bagi kucing sebagai karnivora sejati: menjaga pH urin tetap sedikit asam (pencegahan FLUTD), membersihkan plak gigi lewat kibble segitiga, mengelola hairball dengan serat Vitacell, merawat rongga mulut bersama Propolis, serta menjaga kelincahan sendi dengan Boswellia + MSM.",
              "Formulated in Korea for obligate carnivores: helping maintain a slightly acidic urinary pH (FLUTD prevention), cleaning dental plaque via triangular kibbles, easing hairballs with Vitacell fiber, supporting oral hygiene with Propolis, and protecting agile joints with Boswellia + MSM."
            ) +
          '</p>' +
          '<div class="dz-chips">' +
            '<span class="dz-chip">100% Pork-Free</span>' +
            '<span class="dz-chip">FLUTD Urinary pH Care</span>' +
            '<span class="dz-chip">Triangular Dental Kibble</span>' +
            '<span class="dz-chip">Vitacell Hairball Fiber</span>' +
            '<span class="dz-chip">Taurine &amp; Propolis</span>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* 3. PRIMARY DRY CAT FOOD: CHICKEN & SALMON (CP 32%) */
    var primaryHtml =
      '<section id="cat-main" class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("LINI UTAMA PAKAN KERING KUCING • ALL LIFE STAGES", "PRIMARY DRY CAT FOOD • ALL LIFE STAGES") + '</span>' +
          '<h2 class="dz-h2">' + tx("Satu Formula Lengkap dari Anak Kucing hingga Kucing Senior", "One Complete Formula from Kittenhood to Senior Years") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Tersedia dalam kemasan Pouch 70g untuk uji rasa pertama, Zipper Bag 1,5 kg untuk kesegaran harian, dan kemasan besar 15 kg dengan masa simpan 18 bulan.",
              "Available in 70g first-bowl trial pouches, 1.5 kg resealable zipper bags for daily freshness, and 15 kg bulk bags with an 18-month shelf life."
            ) +
          '</p>' +

          '<article class="dz-cat-showcase">' +
            '<div style="max-width:860px;margin-bottom:26px;">' +
              '<span class="dz-kicker">CAT DRY FOOD • TRIANGULAR KIBBLE • ME 4,150 KCAL/KG</span>' +
              '<h3 class="dz-h2" style="margin-bottom:12px;">DAZZLE Cat Chicken &amp; Salmon — All Life Stages</h3>' +
              '<p class="dz-copy" style="margin-bottom:0;">' +
                tx(
                  "Diformulasikan bagi anak kucing (kittens), kucing dewasa, hingga kucing senior dari semua ras. Kibble berbentuk segitiga memudahkan kucing menggigit sambil membantu mengangkat plak gigi.",
                  "Designed for kittens, adult cats, and seniors of all breeds. Its crisp triangular kibble makes pickup effortless while helping brush away dental plaque."
                ) +
              '</p>' +
            '</div>' +

            '<div class="dz-cat-specs">' +
              '<div class="dz-cat-spec"><small>' + tx("Protein Kasar (Min)", "Crude Protein (Min)") + '</small><strong>32%</strong></div>' +
              '<div class="dz-cat-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>12%</strong></div>' +
              '<div class="dz-cat-spec"><small>' + tx("Energi Metabolisme", "Energy (ME)") + '</small><strong>4,150 kcal/kg</strong></div>' +
              '<div class="dz-cat-spec"><small>' + tx("Ukuran Kemasan", "Pack Sizes") + '</small><strong>70g · 1.5kg · 15kg</strong></div>' +
            '</div>' +

            renderFigures(filteredMainImgs, "DAZZLE Cat Chicken & Salmon All Life Stages") +

            '<ul class="dz-cat-points">' +
              '<li>' + tx("Kibble Berbentuk Segitiga: nyaman dikunyah oleh kucing segala ukuran rahang sekaligus membantu membersihkan plak pada gigi.", "Triangular-Shaped Kibble: easy to chew and swallow for all cat sizes while helping remove dental plaque.") + '</li>' +
              '<li>' + tx("Perlindungan Saluran Kemih (FLUTD): protein ayam &amp; salmon berkualitas bersama DL-Metionin, Cranberry, dan Blueberry menjaga pH urin tetap sedikit asam.", "Urinary Tract Protection (FLUTD): chicken &amp; salmon proteins with DL-Methionine, Cranberry, and Blueberry help maintain a slightly acidic urinary pH.") + '</li>' +
              '<li>' + tx("Kontrol Hairball &amp; Kilau Bulu: serat alami Vitacell dan oligosakarida membantu pengeluaran gumpalan bulu secara lancar, diperkaya minyak ikan Omega-3, Taurin, dan L-Lisin.", "Hairball &amp; Coat Care: Vitacell fiber and oligosaccharides support smooth hairball passage alongside fish-oil Omega-3, Taurine, and L-Lysine.") + '</li>' +
              '<li>' + tx("Sendi, Mulut &amp; Berat Badan Ideal: Boswellia + MSM + Glukosamin menopang sendi kucing yang aktif melompat, Propolis merawat rongga mulut, dan L-Karnitin menjaga bobot kucing rumahan.", "Joint, Oral &amp; Indoor Weight Care: Boswellia + MSM + Glucosamine cushion jumping joints, Propolis supports oral hygiene, and L-Carnitine aids indoor weight balance.") + '</li>' +
              '<li>' + tx("Pencernaan Nyaman &amp; Kotak Pasir Minim Bau: sinbiotik generasi ke-3 mencegah sembelit, sementara ekstrak Yucca Amerika Utara menekan bau feses • 100% Pork-Free.", "Gentle Gut &amp; Fresher Litter Box: 3rd-gen synbiotics help prevent constipation while North American Yucca reduces litter odor • 100% Pork-Free.") + '</li>' +
            '</ul>' +

            '<details class="dz-cat-ing" open>' +
              '<summary>' + tx("Komposisi Bahan Lengkap — Cat Chicken &amp; Salmon", "Full Main Ingredients — Cat Chicken &amp; Salmon") + '</summary>' +
              '<p>' + tx(CAT_ING_ID, CAT_ING_EN) + '</p>' +
            '</details>' +
          '</article>' +
        '</div>' +
      '</section>';

    /* 4. FELINE NUTRITION STORYTELLING (CATEGORY 05 + KEY FELINE ESSENTIALS) */
    var catNutriHtml =
      '<section id="cat-nutrition" class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          (catNutriCat
            ? '<span class="dz-kicker">' + tx(catNutriCat.badgeId, catNutriCat.badgeEn) + '</span>' +
              '<h2 class="dz-h2">' + tx(catNutriCat.titleId, catNutriCat.titleEn) + '</h2>' +
              '<p class="dz-lead">' + tx(catNutriCat.leadId, catNutriCat.leadEn) + '</p>' +
              '<div class="dz-nutri-grid">' +
                catNutriCat.pillars.map(function (pl) {
                  return (
                    '<article class="dz-nutri-card">' +
                      '<span class="dz-nutri-num">POINT ' + pl.no + '</span>' +
                      '<h3>' + tx(pl.nameId, pl.nameEn) + '</h3>' +
                      '<p>' + tx(pl.concernId, pl.concernEn) + '</p>' +
                      '<p>→ ' + tx(pl.solutionId, pl.solutionEn) + '</p>' +
                    '</article>'
                  );
                }).join("") +
              '</div>'
            : '') +

          (felineExtras.length
            ? '<div style="margin-top:64px;">' +
                '<span class="dz-kicker">' + tx("DUKUNGAN ESENSIAL KUCING RUMAHAN", "INDOOR FELINE ESSENTIALS") + '</span>' +
                '<h2 class="dz-h2">' + tx("Taurin, Sendi Lentur, Usus Sehat &amp; Kotak Pasir Bebas Bau", "Taurine, Agile Joints, Gut Balance &amp; Odor-Controlled Litter") + '</h2>' +
                '<div class="dz-nutri-grid">' +
                  felineExtras.map(function (pl) {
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
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    /* 5. SEPARATED SPECIALTY GLUTEN-FREE 1.6 KG (200G x 8EA) CAT SERIES (HIGHER PROTEIN!) */
    var spec16Cards = [
      {
        tierClass: "is-gold",
        tier: "PREMIUM LINE (GOLD) • GLUTEN-FREE • 70% OCEAN PROTEIN",
        name: "DAZZLE Cat Ocean Protein 70% (Ocean Fish)",
        protein: "CP 34% · CF 12.5%",
        pack: "1.6 kg (200g × 8EA)",
        img: imgOcean70,
        flip: false,
        points: [
          tx("70% protein ikan laut berkualitas tinggi yang dioptimalkan untuk keseimbangan nutrisi harian kucing.", "70% high-quality ocean fish protein optimized for overall feline nutritional balance."),
          tx("Kaya DHA (kesehatan otak) &amp; EPA (menurunkan kolesterol darah) serta asam lemak Omega-3 &amp; 6 untuk kulit dan bulu.", "High in DHA (brain health), EPA (cardiovascular balance), and Omega-3 &amp; 6 fatty acids for skin and coat."),
          tx("Membantu mencegah FLUTD dan penyakit jantung, dilengkapi perawatan Hairball &amp; Lactobacillus • Bebas Gluten, Bebas Hormon, Bebas Antibiotik.", "Helps prevent FLUTD and cardiac stress with Hairball care &amp; Lactobacillus • No Gluten, No Hormones, No Antibiotics.")
        ]
      },
      {
        tierClass: "is-gold",
        tier: "PREMIUM LINE (GOLD) • GLUTEN-FREE • 80% ANIMAL PROTEIN",
        name: "DAZZLE Cat Animal Protein 80% (Chicken Cat)",
        protein: "CP 34% · CF 13%",
        pack: "1.6 kg (200g × 8EA)",
        img: imgAnimal80,
        flip: true,
        points: [
          tx("80% protein daging hewani yang dirancang khusus bagi kebutuhan biologis kucing sebagai karnivora sejati.", "Made with 80% animal meat protein tailored to the biological needs of obligate carnivores."),
          tx("Membantu mencegah FLUTD melalui pH urin sedikit asam serta mendukung kesehatan jantung dan pencegahan obesitas.", "Helps prevent FLUTD via slightly acidic urinary pH while supporting cardiac wellness and obesity prevention."),
          tx("Dilengkapi Hairball Care, Lactobacillus anti-sembelit &amp; kelezatan luar biasa • Bebas Gluten, Bebas Hormon, Bebas Antibiotik.", "Features Hairball care, anti-constipation Lactobacillus &amp; extreme palatability • No Gluten, No Hormones, No Antibiotics.")
        ]
      },
      {
        tierClass: "",
        tier: "BASIC LINE (SILVER) • GLUTEN-FREE HOLISTIC BLEND",
        name: "DAZZLE Cat All-Stage (Blend Chicken & Salmon)",
        protein: "CP 31% · CF 11%",
        pack: "1.6 kg (200g × 8EA) / 15 kg (No Air-Hole)",
        img: imgBlend16,
        flip: false,
        points: [
          tx("Membantu mencegah FLUTD melalui tingkat keasaman urin ringan yang sehat dengan desain rendah natrium dan nilai biologis (BV) tinggi.", "Helps prevent FLUTD by maintaining slightly acidic urine alongside a low-sodium, high-biological-value (BV) recipe."),
          tx("Serat berkualitas tinggi untuk Hairball Care, anti-sembelit, dan kelezatan tinggi bagi kucing pemilih.", "High-quality fiber for Hairball care, anti-constipation support, and standout palatability for picky cats."),
          tx("Ekstrak Yucca pengurang bau feses dalam kemasan 1,6 kg (200g × 8EA) &amp; 15 kg No Air-Hole • Bebas Gluten, Bebas Hormon, Bebas Antibiotik.", "Top-quality Yucca odor control in 1.6 kg (200g × 8 inner packs) &amp; 15 kg No Air-Hole bags • No Gluten, No Hormones, No Antibiotics.")
        ]
      }
    ];

    var specialtyHtml =
      '<section id="cat-specialty" class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("LINI SPESIALISASI TERPISAH • GLUTEN-FREE • 1,6 KG (200G × 8EA)", "SEPARATED SPECIALTY SERIES • GLUTEN-FREE • 1.6 KG (200G × 8EA)") + '</span>' +
          '<h2 class="dz-h2">' + tx("Seri Spesialisasi Gluten-Free Dazzle Cat — Protein Tinggi 70% &amp; 80%", "Dazzle Cat Gluten-Free Specialty Series — High Protein 70% &amp; 80%") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Dipisahkan dari lini utama agar spesifikasi kemasan 1,6 kg (8 kantong dalam higienis @200g) serta kandungan protein tertingginya (CP 34% / 31%) mudah dibandingkan.",
              "Separated from the primary line so its 1.6 kg (8 × 200g hygienic inner packs) format and highest-protein specifications (CP 34% / 31%) stay completely clear."
            ) +
          '</p>' +

          '<div class="dz-cat16-stack">' +
            spec16Cards.map(function (sc) {
              var mediaHtml = sc.img
                ? '<div class="dz-cat16-media"><img src="' + sc.img + '" alt="' + sc.name + '" loading="lazy"></div>'
                : '';
              var bandStyle = sc.img ? '' : ' style="grid-template-columns:1fr;"';
              return (
                '<article class="dz-cat16-band' + (sc.flip && sc.img ? ' is-flip' : '') + '"' + bandStyle + '>' +
                  mediaHtml +
                  '<div>' +
                    '<span class="dz-cat16-tier ' + sc.tierClass + '">' + sc.tier + '</span>' +
                    '<h3 class="dz-h3" style="margin-bottom:8px;">' + sc.name + '</h3>' +
                    '<div class="dz-cat16-pills">' +
                      '<span class="dz-cat16-pill">' + sc.protein + '</span>' +
                      '<span class="dz-cat16-pill">' + sc.pack + '</span>' +
                    '</div>' +
                    '<ul class="dz-cat-points" style="margin:0;">' +
                      sc.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join("") +
                    '</ul>' +
                  '</div>' +
                '</article>'
              );
            }).join("") +
          '</div>' +

          renderFigures(leftoverCatImgs, "DAZZLE Cat Package Specification") +
        '</div>' +
      '</section>';

    /* 6. GUARANTEED ANALYSIS, DAILY FEEDING GUIDE, 7-DAY SWITCH & CAT FAQs */
    var feedingHtml =
      '<section id="cat-feeding" class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("ANALISIS TERJAMIN &amp; PANDUAN PAKAN HARIAN", "GUARANTEED ANALYSIS &amp; DAILY FEEDING GUIDE") + '</span>' +
          '<h2 class="dz-h2">' + tx("Spesifikasi Nutrisi, Takaran Harian &amp; Transisi 7 Hari Kucing", "Nutritional Profile, Daily Portions &amp; 7-Day Feline Transition") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Gunakan panduan porsi berikut sesuai usia dan berat badan kucing Anda, serta sediakan air minum segar di beberapa titik rumah untuk mendukung kesehatan saluran kemih.",
              "Adjust daily servings to your cat’s age and body weight, and place fresh clean water in multiple spots to support urinary tract wellness."
            ) +
          '</p>' +

          '<div class="dz-cat-tables">' +
            '<div class="dz-cat-tbox">' +
              '<table class="dz-cat-table">' +
                '<thead><tr><th>' + tx("Analisis Terjamin (Dry Cat)", "Guaranteed Analysis (Dry Cat)") + '</th><th>' + tx("Nilai Resmi", "Official Value") + '</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td><strong>' + tx("Protein Kasar (Min)", "Crude Protein (Min)") + '</strong></td><td><strong>32.0%</strong></td></tr>' +
                  '<tr><td><strong>' + tx("Lemak Kasar", "Crude Fat") + '</strong></td><td><strong>12.0%</strong></td></tr>' +
                  '<tr><td>' + tx("Serat Kasar (Maks)", "Crude Fiber (Max)") + '</td><td>4.0%</td></tr>' +
                  '<tr><td>' + tx("Abu Kasar (Maks)", "Crude Ash (Max)") + '</td><td>9.0%</td></tr>' +
                  '<tr><td>' + tx("Kalsium (Min) / Fosfor (Min)", "Calcium (Min) / Phosphorus (Min)") + '</td><td>1.2% / 0.8%</td></tr>' +
                  '<tr><td>' + tx("Kadar Air (Maks)", "Moisture (Max)") + '</td><td>14.0%</td></tr>' +
                  '<tr><td><strong>' + tx("Energi Metabolisme (Min)", "Metabolizable Energy (Min)") + '</strong></td><td><strong>4,150 kcal/kg</strong></td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +

            '<div class="dz-cat-tbox">' +
              '<table class="dz-cat-table">' +
                '<thead><tr><th>' + tx("Tahap Usia", "Life Stage") + '</th><th>' + tx("Berat Badan", "Weight") + '</th><th>' + tx("Takaran / Hari", "Daily Portion") + '</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>' + tx("Anak Kucing (< 4 bln)", "Kitten (< 4 mo)") + '</td><td>0.5 – 1.8 kg</td><td><strong>35 – 65 g</strong></td></tr>' +
                  '<tr><td>' + tx("Anak Kucing (4 – 8 bln)", "Kitten (4 – 8 mo)") + '</td><td>1.8 – 3.2 kg</td><td><strong>60 – 85 g</strong></td></tr>' +
                  '<tr><td>' + tx("Anak Kucing (8 – 12 bln)", "Kitten (8 – 12 mo)") + '</td><td>3.0 – 4.2 kg</td><td><strong>65 – 90 g</strong></td></tr>' +
                  '<tr><td>' + tx("Kucing Dewasa (1+ thn)", "Adult Cat (1+ yr)") + '</td><td>3.0 – 5.0 kg</td><td><strong>50 – 80 g</strong></td></tr>' +
                  '<tr><td>' + tx("Kucing Dewasa Besar", "Large Adult Cat") + '</td><td>5.0 – 7.0 kg</td><td><strong>80 – 105 g</strong></td></tr>' +
                  '<tr><td>' + tx("Kucing Senior (7+ thn)", "Senior Cat (7+ yr)") + '</td><td>3.0 – 5.5 kg</td><td><strong>45 – 75 g</strong></td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +

          '<div class="dz-cat-trans">' +
            '<div class="dz-cat-tstep"><strong>25%</strong><span>' + tx("Hari 1 – 2", "Days 1 – 2") + '</span><small>25% DAZZLE + 75% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-cat-tstep"><strong>50%</strong><span>' + tx("Hari 3 – 4", "Days 3 – 4") + '</span><small>50% DAZZLE + 50% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-cat-tstep"><strong>75%</strong><span>' + tx("Hari 5 – 6", "Days 5 – 6") + '</span><small>75% DAZZLE + 25% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-cat-tstep is-final"><strong>100%</strong><span>' + tx("Hari 7+", "Day 7+") + '</span><small>100% DAZZLE Cat</small></div>' +
          '</div>' +

          '<div class="dz-cat-faqs">' +
            '<article class="dz-cat-faq">' +
              '<h3>' + tx("Bagaimana DAZZLE Cat membantu kesehatan saluran kemih kucing rumahan?", "How does DAZZLE Cat support indoor urinary tract health?") + '</h3>' +
              '<p>' + tx("Keseimbangan protein hewani/salmon, DL-Metionin, Cranberry, dan Blueberry dirancang menjaga pH urin tetap sedikit asam agar risiko pembentukan kristal urin dapat ditekan.", "Balanced poultry/salmon proteins, DL-Methionine, Cranberry, and Blueberry help keep urinary pH slightly acidic to support lower urinary tract comfort.") + '</p>' +
            '</article>' +
            '<article class="dz-cat-faq">' +
              '<h3>' + tx("Apakah aman untuk anak kucing sekaligus kucing dewasa dalam satu rumah?", "Can kittens and adult cats share the All Life Stages formula?") + '</h3>' +
              '<p>' + tx("Ya. Formula All Life Stages menyediakan 32% protein, taurin esensial, dan kibble segitiga yang mudah dikunyah—cukup sesuaikan takaran harian berdasarkan usia dan berat badan masing-masing kucing.", "Yes. The All Life Stages recipe supplies 32% protein, essential taurine, and easy-to-chew triangular kibbles—simply adjust daily portions to each cat’s age and weight.") + '</p>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>';

    return jumpHtml + heroHtml + primaryHtml + catNutriHtml + specialtyHtml + feedingHtml;
  }

  SHELL.mount(renderCatMain);
})();