/* ==========================================================================
   DAZZLE Pet Food — Stage 6 Dazzle Dog Dry Food Renderer (dazzle-dog.html)
   - Consumes ONLY dog_dry_5mm & dog_dry_7mm images (1 image = 1 slot, 0 dupes)
   - Leaves dog_soft_* & dog_specialty_16kg slots untouched for Stage 7 extension
   - Full-size original product photos inline (zero thumbnails, zero modals)
   ========================================================================== */
(function () {
  "use strict";

  var ASSETS = window.DAZZLE_STAGE_ASSETS || { slots: {}, videos: [] };
  var BANK   = window.DAZZLE_NUTRITION_BANK || { categories: [], products: {} };
  var SHELL  = window.DZ_SHELL;

  if (!SHELL) return;

  var DRY_DOG_ING_ID =
    "Tepung Daging Domba Terdehidrasi, Tepung Daging Ayam Terdehidrasi, Beras, Jagung, Tepung Terigu, Bungkil Kedelai, Minyak Ayam, Dedak Gandum, MCP, Perisa Alami, Keju, Kolin Klorida, DL-Metionin, L-Triptofan, Boswellia, MSM (methyl sulfonyl methane), Ragi Bir (Brewers Yeast), Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Karnitin, Lesitin, Batu Kapur, Natrium Klorida, Kalium Klorida, Premiks Vitamin (Vitamin A, B, C, D, E), Premiks Mineral, Bentonit, Antioksidan, Ekstrak Yucca Schidigera, Campuran Sayur & Buah (Tomat, Bit, Pisang, Apel, Jeruk, Brokoli, Peterseli, Mangga, Stroberi), Bubur Bit.";

  var DRY_DOG_ING_EN =
    "Dehydrated Lamb Meal, Dehydrated Chicken Meal, Rice, Corn, Wheat Flour, Soybean Meal, Chicken Oil, Wheat Bran, MCP, Natural Flavour, Cheese, Choline Chloride, DL-Methionine, L-Tryptophan, Boswellia, MSM (methyl sulfonyl methane), Brewers Yeast, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), L-Carnitine, Lecithin, Limestone, Sodium Chloride, Potassium Chloride, Vitamin Premix (Vitamin A, B, C, D, E), Mineral Premix, Bentonite, Antioxidant, Yucca Schidigera Extracts, Vegetable Mix (Tomato, Beet, Banana, Apple, Orange, Broccoli, Parsley, Mango, Strawberry), Beet Pulp.";

  function renderDogMain() {
    var tx = SHELL.tx;
    var allDogSlots = (ASSETS.slots && ASSETS.slots.dazzleDog) ? ASSETS.slots.dazzleDog : [];

    var imgs5mm = allDogSlots.filter(function (x) { return x.subSlot === "dog_dry_5mm"; });
    var imgs7mm = allDogSlots.filter(function (x) { return x.subSlot === "dog_dry_7mm"; });

    function renderSlotImages(arr, labelPrefix) {
      if (!arr || !arr.length) return "";
      return arr.map(function (it, idx) {
        return SHELL.renderFullImage(it.rel, labelPrefix + " " + (idx + 1), "");
      }).join("");
    }

    var dogNutriCats = (BANK.categories || []).filter(function (c) {
      return c.id === "joint-bone-mobility" || c.id === "skin-coat-tear-immune";
    });

    /* 1. SUB-JUMP BAR */
    var jumpHtml =
      '<div class="dz-jumpbar"><div class="dz-jump-inner">' +
        '<a class="dz-jump-pill" href="#dog-5mm">' + tx("Small Breed (5mm)", "Small Breed (5mm)") + '</a>' +
        '<a class="dz-jump-pill" href="#dog-7mm">' + tx("All Life Stages (7mm)", "All Life Stages (7mm)") + '</a>' +
        '<a class="dz-jump-pill" href="#dog-nutrition">' + tx("8 Keunggulan Nutrisi Anjing", "8 Canine Nutrition Benefits") + '</a>' +
        '<a class="dz-jump-pill" href="#dog-feeding">' + tx("Takaran &amp; Transisi 7 Hari", "Feeding &amp; 7-Day Switch") + '</a>' +
        (typeof window.DZ_DOG_STAGE7_RENDERER === "function"
          ? '<a class="dz-jump-pill" href="#dog-soft">' + tx("Soft Hand Cook (2)", "Soft Hand Cook (2)") + '</a>' +
            '<a class="dz-jump-pill" href="#dog-specialty">' + tx("Seri 1,6 kg (3)", "1.6 kg Series (3)") + '</a>'
          : '') +
      '</div></div>';

    /* 2. HERO SECTION */
    var heroHtml =
      '<section class="dz-hero">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">DAZZLE DOG • HOLISTIC &amp; HIGH-FUNCTIONAL CANINE NUTRITION</span>' +
          '<h1 class="dz-h1">' +
            tx(
              "Nutrisi Lengkap <span>Dazzle Dog</span> — Renyah, Lembut &amp; Ramah Pencernaan",
              "Complete <span>Dazzle Dog</span> Nutrition — Crisp, Tender &amp; Gentle on Digestion"
            ) +
          '</h1>' +
          '<p class="dz-lead">' +
            tx(
              "Diracik di Korea dengan jaminan 100% Bebas Babi (Pork-Free), daging domba &amp; ayam Human-Grade, DAZZLE Premix umami alami, 99,15% lemak hewani murni, perlindungan sendi Boswellia + MSM, sinbiotik generasi ke-3, dan ekstrak Yucca Amerika Utara.",
              "Formulated in Korea with 100% Pork-Free assurance, Human-Grade lamb &amp; chicken, natural umami DAZZLE Premix, 99.15% pure animal lipid, Boswellia + MSM joint care, 3rd-generation synbiotics, and North American Yucca extract."
            ) +
          '</p>' +
          '<div class="dz-chips">' +
            '<span class="dz-chip">100% Pork-Free</span>' +
            '<span class="dz-chip">CP 28% · CF 15%</span>' +
            '<span class="dz-chip">5mm &amp; 7mm Kibble</span>' +
            '<span class="dz-chip">Boswellia + MSM</span>' +
            '<span class="dz-chip">3rd-Gen Probiotics</span>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* 3. PRIMARY DRY DOG FOOD SHOWCASE (5MM + 7MM CONTINUOUS VERTICAL SCROLL) */
    var drySectionHtml =
      '<section class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("PAKAN KERING ANJING • DOG DRY FOOD", "DOG DRY FOOD • PRIMARY LINEUP") + '</span>' +
          '<h2 class="dz-h2">' + tx("Pilih Ukuran Kibble yang Tepat untuk Rahang &amp; Usia Anjing Anda", "Choose the Right Kibble Size for Your Dog’s Jaw &amp; Life Stage") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Tersedia dalam dua pilihan ukuran butiran (5mm untuk anak anjing &amp; ras kecil, serta 7mm untuk semua tahap usia) dalam kemasan 70g, 1,5 kg, dan 15 kg.",
              "Available in two tailored kibble diameters (5mm for puppies &amp; small breeds, and 7mm for all life stages) across 70g, 1.5 kg, and 15 kg bags."
            ) +
          '</p>' +

          /* PRODUCT 1: SMALL BREED 5MM */
          '<article id="dog-5mm" class="dz-sku-showcase">' +
            '<div class="dz-sku-header">' +
              '<span class="dz-kicker">DOG DRY FOOD • SMALL BREED • 5MM KIBBLE</span>' +
              '<h3 class="dz-h2" style="margin-bottom:12px;">DAZZLE Dog Lamb &amp; Rice — Small Breed</h3>' +
              '<p class="dz-copy" style="margin-bottom:0;">' +
                tx(
                  "Dirancang khusus bagi anak anjing yang baru belajar makan padat serta anjing ras kecil. Butiran mikro 5mm sangat mudah dikunyah dan ditelan sehingga membantu menjaga kenyamanan gigi sekaligus pencernaan.",
                  "Tailored specifically for weaning puppies and small-breed jaws. The micro 5mm kibble is effortless to chew and swallow, helping ease dental and digestive strain."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dz-sku-specs">' +
              '<div class="dz-sku-spec"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>28%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>15%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>5 mm</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kemasan", "Pack Sizes") + '</small><strong>70g · 1.5kg · 15kg</strong></div>' +
            '</div>' +
            renderSlotImages(imgs5mm, "DAZZLE Dog Lamb & Rice Small Breed 5mm") +
            '<ul class="dz-sku-points">' +
              '<li>' + tx("Kibble mungil 5mm yang nyaman dikunyah rahang ras kecil dan anak anjing tanpa risiko tersedak.", "Small 5mm kibble easy for toy jaws and puppies to chew comfortably without gulping strain.") + '</li>' +
              '<li>' + tx("Daging domba &amp; ayam berstandar Human-Grade dipadukan DAZZLE Premix (glutamat umami alami) dan 99,15% lemak hewani murni agar anjing pemilih makan dengan lahap.", "Human-Grade lamb &amp; chicken paired with DAZZLE Premix (natural umami) and 99.15% pure animal lipid for picky small-breed eaters.") + '</li>' +
              '<li>' + tx("Mengandung Boswellia + MSM yang membantu meredakan peradangan sendi secara alami serta menopang tulang rawan tempurung lutut (patela).", "Contains Boswellia + MSM to naturally soothe joint stress and support patellar cartilage and everyday mobility.") + '</li>' +
              '<li>' + tx("Sinbiotik generasi ke-3 (Lactobacillus paracasei, Bifidobacterium bifidum, B. longum + prebiotik) mendukung daya cerna hingga 85%.", "Upgraded 3rd-generation synbiotics (L. paracasei, B. bifidum, B. longum + prebiotics) support digestibility reaching up to 85%.") + '</li>' +
              '<li>' + tx("Bubuk Yucca Amerika Utara secara efektif mengurangi bau feses di dalam rumah • 100% Pork-Free • Masa simpan 18 bulan.", "North American Yucca powder effectively reduces indoor stool odor • 100% Pork-Free • 18-month shelf life.") + '</li>' +
            '</ul>' +
            '<details class="dz-ing-box" open>' +
              '<summary>' + tx("Komposisi Bahan Lengkap — Small Breed (5mm)", "Full Main Ingredients — Small Breed (5mm)") + '</summary>' +
              '<p>' + tx(DRY_DOG_ING_ID, DRY_DOG_ING_EN) + '</p>' +
            '</details>' +
          '</article>' +

          /* PRODUCT 2: ALL LIFE STAGES 7MM */
          '<article id="dog-7mm" class="dz-sku-showcase">' +
            '<div class="dz-sku-header">' +
              '<span class="dz-kicker">DOG DRY FOOD • ALL LIFE STAGES • 7MM KIBBLE</span>' +
              '<h3 class="dz-h2" style="margin-bottom:12px;">DAZZLE Dog Lamb &amp; Rice — All Life Stages</h3>' +
              '<p class="dz-copy" style="margin-bottom:0;">' +
                tx(
                  "Formula lengkap untuk anak anjing, anjing dewasa, hingga anjing senior dari berbagai ras. Kibble renyah 7mm membantu membersihkan plak gigi secara alami saat mengunyah sekaligus mencegah kebiasaan menelan makanan tanpa dikunyah.",
                  "Complete daily nutrition for puppies, adults, and seniors of all breeds. The crisp 7mm kibble helps brush away dental plaque naturally while preventing eager dogs from bolting food unchewed."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dz-sku-specs">' +
              '<div class="dz-sku-spec"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>28%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>15%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kibble", "Kibble Size") + '</small><strong>7 mm</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kemasan", "Pack Sizes") + '</small><strong>70g · 1.5kg · 15kg</strong></div>' +
            '</div>' +
            renderSlotImages(imgs7mm, "DAZZLE Dog Lamb & Rice All Life Stages 7mm") +
            '<ul class="dz-sku-points">' +
              '<li>' + tx("Diameter kibble 7mm membantu mengikis plak permukaan gigi serta membatasi penumpukan karang gigi secara mekanis.", "7mm kibble diameter encourages proper chewing to help clean surface plaque and limit tartar buildup.") + '</li>' +
              '<li>' + tx("Protein utama daging domba &amp; ayam Human-Grade tanpa produk sampingan (no by-products) bersama beras pilihan yang ramah di lambung.", "Primary Human-Grade lamb &amp; chicken without by-products combined with gentle rice for steady daily energy.") + '</li>' +
              '<li>' + tx("Boswellia + MSM + L-Karnitin merawat kenyamanan sendi pinggul dan lutut anjing aktif maupun senior sekaligus menjaga berat badan ideal.", "Boswellia + MSM + L-Carnitine support hip and knee comfort in active and senior dogs while helping maintain lean weight.") + '</li>' +
              '<li>' + tx("Diperkaya premiks antioksidan 9 sayur &amp; buah alami (tomat, bit, pisang, apel, jeruk, brokoli, peterseli, mangga, stroberi) dan probiotik generasi ke-3.", "Enriched with a 9-produce natural antioxidant mix (tomato, beet, banana, apple, orange, broccoli, parsley, mango, strawberry) and 3rd-generation probiotics.") + '</li>' +
              '<li>' + tx("Ekstrak Yucca Amerika Utara untuk feses padat dan minim bau • 100% Pork-Free • Masa simpan 18 bulan.", "North American Yucca extract for firm, lower-odor stools • 100% Pork-Free • 18-month shelf life.") + '</li>' +
            '</ul>' +
            '<details class="dz-ing-box">' +
              '<summary>' + tx("Komposisi Bahan Lengkap — All Life Stages (7mm)", "Full Main Ingredients — All Life Stages (7mm)") + '</summary>' +
              '<p>' + tx(DRY_DOG_ING_ID, DRY_DOG_ING_EN) + '</p>' +
            '</details>' +
          '</article>' +
        '</div>' +
      '</section>';

    /* 4. DOG-FOCUSED NUTRITION STORIES (CATEGORIES 03 & 04 FROM 24-PILLAR BANK) */
    var dogNutriHtml =
      '<section id="dog-nutrition" class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          dogNutriCats.map(function (cat, idx) {
            return (
              '<div style="' + (idx > 0 ? 'margin-top:64px;' : '') + '">' +
                '<span class="dz-kicker">' + tx(cat.badgeId, cat.badgeEn) + '</span>' +
                '<h2 class="dz-h2">' + tx(cat.titleId, cat.titleEn) + '</h2>' +
                '<p class="dz-lead">' + tx(cat.leadId, cat.leadEn) + '</p>' +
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
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</section>';

    /* 5. STAGE 7 EXTENSION SLOT (SOFT HAND COOK + 1.6KG SPECIALTY + VIDEO) */
    var stage7Html = (typeof window.DZ_DOG_STAGE7_RENDERER === "function")
      ? window.DZ_DOG_STAGE7_RENDERER(tx, ASSETS, BANK, SHELL)
      : "";

    /* 6. DAILY FEEDING GUIDE, 7-DAY TRANSITION & FAQs */
    var feedingHtml =
      '<section id="dog-feeding" class="dz-sec' + (stage7Html ? ' is-soft' : '') + '">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("PANDUAN PEMBERIAN PAKAN HARIAN", "DAILY FEEDING &amp; TRANSITION GUIDE") + '</span>' +
          '<h2 class="dz-h2">' + tx("Takaran Harian &amp; Cara Beralih ke DAZZLE Selama 7 Hari", "Daily Portion Guide &amp; 7-Day Gentle Transition") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Sesuaikan porsi harian dengan berat badan dan tingkat aktivitas anjing kesayangan Anda, serta selalu sediakan air minum bersih di samping mangkuk makan.",
              "Adjust daily portions to your dog’s weight and activity level, and always keep clean fresh drinking water available."
            ) +
          '</p>' +

          '<div class="dz-feed-table-wrap">' +
            '<table class="dz-feed-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan", "Body Weight") + '</th>' +
                '<th>' + tx("Pertumbuhan / Sangat Aktif", "Growing / Very Active") + '</th>' +
                '<th>' + tx("Dewasa Aktif", "Active Adult") + '</th>' +
                '<th>' + tx("Normal / Rumahan", "Normal Indoor") + '</th>' +
                '<th>' + tx("Kurang Aktif / Senior", "Less Active / Senior") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1 – 5 kg</strong></td><td>40 – 140 g</td><td>35 – 120 g</td><td>30 – 105 g</td><td>25 – 90 g</td></tr>' +
                '<tr><td><strong>5 – 10 kg</strong></td><td>140 – 235 g</td><td>120 – 205 g</td><td>105 – 175 g</td><td>90 – 150 g</td></tr>' +
                '<tr><td><strong>10 – 20 kg</strong></td><td>235 – 395 g</td><td>205 – 345 g</td><td>175 – 295 g</td><td>150 – 255 g</td></tr>' +
                '<tr><td><strong>20 – 30 kg</strong></td><td>395 – 535 g</td><td>345 – 465 g</td><td>295 – 400 g</td><td>255 – 345 g</td></tr>' +
                '<tr><td><strong>30 kg +</strong></td><td>535 g +</td><td>465 g +</td><td>400 g +</td><td>345 g +</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-transition-grid">' +
            '<div class="dz-trans-step"><strong>25%</strong><span>' + tx("Hari 1 – 2", "Days 1 – 2") + '</span><small>25% DAZZLE + 75% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-trans-step"><strong>50%</strong><span>' + tx("Hari 3 – 4", "Days 3 – 4") + '</span><small>50% DAZZLE + 50% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-trans-step"><strong>75%</strong><span>' + tx("Hari 5 – 6", "Days 5 – 6") + '</span><small>75% DAZZLE + 25% ' + tx("pakan lama", "old food") + '</small></div>' +
            '<div class="dz-trans-step is-final"><strong>100%</strong><span>' + tx("Hari 7+", "Day 7+") + '</span><small>100% DAZZLE Dog</small></div>' +
          '</div>' +

          '<div class="dz-faq-grid">' +
            '<article class="dz-faq-card">' +
              '<h3>' + tx("Apakah DAZZLE Dog cocok untuk anjing senior?", "Is DAZZLE Dog suitable for senior dogs?") + '</h3>' +
              '<p>' + tx("Ya, sangat cocok. Sinergi Boswellia + MSM membantu menjaga kenyamanan sendi yang menua, sementara daya cerna tinggi dan probiotik generasi ke-3 terasa lembut di lambung anjing senior.", "Yes, very suitable. Boswellia + MSM help support aging joints while high digestibility and 3rd-generation probiotics stay gentle on senior stomachs.") + '</p>' +
            '</article>' +
            '<article class="dz-faq-card">' +
              '<h3>' + tx("Bagaimana memilih antara ukuran 5mm dan 7mm?", "How do I choose between 5mm and 7mm kibble?") + '</h3>' +
              '<p>' + tx("Pilih 5mm (Small Breed) untuk anak anjing dan anjing ras kecil agar mudah dikunyah; pilih 7mm (All Life Stages) untuk anjing dewasa, sedang, atau besar agar membantu membersihkan plak gigi saat mengunyah.", "Choose 5mm (Small Breed) for puppies and toy/small jaws; choose 7mm (All Life Stages) for adult, medium, or larger dogs to encourage chewing and help brush away plaque.") + '</p>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>';

    return jumpHtml + heroHtml + drySectionHtml + dogNutriHtml + stage7Html + feedingHtml;
  }

  SHELL.mount(renderDogMain);
})();