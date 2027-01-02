/* ==========================================================================
   DAZZLE Pet Food — Stage 7 Extension for Dazzle Dog (dazzle-dog.html)
   - Soft Hand Cook 2 SKUs (Bronchi & Tear Stains) + Slow-Baking Science (Cat 06)
   - Separated 1.6 kg Specialty Series (Organic 70% Lamb/Salmon CP 26%, Blend CP 27%)
   - Consumes ONLY remaining unused dog slots (1 image = 1 slot, zero duplicates)
   - Full-size original images inline (zero thumbnail galleries, zero click modals)
   ========================================================================== */
(function () {
  "use strict";

  var BRONCHI_ING_ID =
    "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (Vitamin A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Kolin Klorida, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Konsentrat Buah Pir, Bubuk Dandelion Eropa, L-Karnitin, Zeolit, Ragi Bir.";

  var BRONCHI_ING_EN =
    "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Flaxseed Powder, Mixed Phosphates, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Pear Concentrate, Common Dandelion Powder, L-Carnitine, Zeolite, Brewer's yeast.";

  var TEAR_ING_ID =
    "Daging Ayam Segar, Isolat Protein Kedelai, Gliserin, Tepung Beras, Tepung Daging Ayam Terdehidrasi, Pati Kentang, Hati Ayam, Minyak Kedelai, Pati Tapioka, Fruktooligosakarida (FOS), Selulosa Bubuk, Protein Terhidrolisis, Wortel Parut, Kubis, Labu Manis, Kalium Sitrat, Kalium Sorbat, Premiks Vitamin (Vitamin A, C, D3, E, B1, B2, B6, B12, Asam DL-Pantotenat, Asam Folat, Niasin) & Campuran Mineral (Fe, Zn, Mn, Cu, I, Se), Dikalsium Fosfat, Probiotik (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Kolin Klorida, Asam Lemak Omega-3, Bubuk Biji Rami (Flaxseed), Campuran Fosfat, Beta-Glukan, Magnesium, Maltodekstrin, Kalsium Karbonat, Asam Sitrat, Ekstrak Rosemary, Zeolit, Ragi Bir.";

  var TEAR_ING_EN =
    "Fresh Chicken meat, Isolated Soy Protein, Glycerin, Rice Flour, Dehydrated Chicken Meal, Potato Starch, Chicken Liver, Soybean Oil, Tapioca Starch, Fructooligosaccharide, Powdered Cellulose, Hydrolyzed Protein, Shredded Carrots, Cabbage, Sweet Pumpkin, Potassium Citrate, Potassium Sorbate, Vitamin Premix (Vitamin A, C, D3, E, B1, B2, B6, B12, DL-Pantothenic Acid, Folic Acid, Niacin) and Mineral Mix (Fe, Zn, Mn, Cu, I, Se), Dicalcium Phosphate, Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia, MSM (Methyl sulfonyl methane), Choline Chloride, Omega-3 fatty acid, Flaxseed Powder, Mixed Phosphates, Beta-Glucan, Magnesium, Maltodextrin, Calcium Carbonate, Citric Acid, Rosemary extract, Zeolite, Brewer's yeast.";

  window.DZ_DOG_STAGE7_RENDERER = function (tx, ASSETS, BANK, SHELL) {
    var allDog = (ASSETS.slots && ASSETS.slots.dazzleDog) ? ASSETS.slots.dazzleDog : [];
    var videos = ASSETS.videos || [];

    var usedRels = {};
    function markUsed(item) {
      if (item && item.rel) usedRels[item.rel] = true;
    }

    var bronchiImgs = allDog.filter(function (x) { return x.subSlot === "dog_soft_bronchi"; });
    var tearImgs    = allDog.filter(function (x) { return x.subSlot === "dog_soft_tear"; });
    var softTech    = allDog.filter(function (x) { return x.subSlot === "dog_soft_tech"; });
    var spec16Pool  = allDog.filter(function (x) { return x.subSlot === "dog_specialty_16kg"; });

    bronchiImgs.forEach(markUsed);
    tearImgs.forEach(markUsed);
    softTech.forEach(markUsed);

    function renderFigures(list, altBase) {
      if (!list || !list.length) return "";
      return list.map(function (it, i) {
        return SHELL.renderFullImage(it.rel, altBase + " " + (i + 1), "");
      }).join("");
    }

    function takeSpecMatch(rx) {
      for (var i = 0; i < spec16Pool.length; i++) {
        var it = spec16Pool[i];
        if (!usedRels[it.rel] && rx.test(it.name || "")) {
          markUsed(it);
          return it.rel;
        }
      }
      return "";
    }

    var imgOrgLamb   = takeSpecMatch(/(7766|organic.*lamb|lamb.*dog)/i);
    var imgOrgSalmon = takeSpecMatch(/(7765|salmon)/i);
    var imgBlend16   = takeSpecMatch(/(7762|blend|lamb.*rice)/i);

    /* Any leftover specialty or uncategorized dog images (excluding Stage 6 dry slots) */
    var leftoverDogImgs = allDog.filter(function (x) {
      return x.subSlot !== "dog_dry_5mm" && x.subSlot !== "dog_dry_7mm" && !usedRels[x.rel];
    });
    leftoverDogImgs.forEach(markUsed);

    var cat06 = (BANK.categories || []).filter(function (c) {
      return c.id === "respiratory-baking-palatability";
    })[0];

    /* ------------------------------------------------------------------------
       PART A: GENERATION-2 SOFT HAND COOK (BRONCHI & TEAR STAINS)
       ------------------------------------------------------------------------ */
    var softHtml =
      '<section id="dog-soft" class="dz-sec">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("PAKAN LEMBUT FUNGSIONAL GENERASI KE-2 • SOFT HAND COOK", "GENERATION-2 FUNCTIONAL SOFT DOG FOOD • SOFT HAND COOK") + '</span>' +
          '<h2 class="dz-h2">' + tx("Pakan Lembut Panggang Suhu Rendah — Empuk, Bebas Debu &amp; Tanpa Tambahan Gula", "Slow-Baked Hand-Cut Soft Meals — Tender, Dust-Free &amp; Sugar-Free") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Dibuat dari daging ayam segar berstandar Human-Grade tanpa by-products, dipanggang perlahan pada suhu rendah dengan kontrol kelembapan gliserin (~18% kadar air, aw 0,65). Sangat cocok untuk anjing kecil, anjing pemilih, maupun anjing senior dengan gigi sensitif.",
              "Crafted from Human-Grade fresh chicken meat without by-products and slow-baked at low temperatures with glycerin moisture stabilization (~18% moisture, 0.65 aw)—ideal for small breeds, picky eaters, and senior dogs."
            ) +
          '</p>' +

          '<div class="dz-soft-metrics">' +
            '<div class="dz-soft-metric"><strong>~18%</strong><span>' + tx("Kadar Kelembapan Lembut", "Tender Moisture Level") + '</span></div>' +
            '<div class="dz-soft-metric"><strong>0.65 aw</strong><span>' + tx("Aktivitas Air Stabil &amp; Higienis", "Stable Microbial Water Activity") + '</span></div>' +
            '<div class="dz-soft-metric"><strong>0%</strong><span>' + tx("Tambahan Gula &amp; Babi", "Added Sugar &amp; Pork") + '</span></div>' +
          '</div>' +

          /* SOFT SKU 1: BRONCHI */
          '<article id="dog-bronchi" class="dz-sku-showcase">' +
            '<div class="dz-sku-header">' +
              '<span class="dz-kicker">SOFT HAND COOK • RESPIRATORY &amp; AIRWAY CARE</span>' +
              '<h3 class="dz-h2" style="margin-bottom:12px;">DAZZLE Dog Soft Hand Cook — Bronchi</h3>' +
              '<p class="dz-copy" style="margin-bottom:0;">' +
                tx(
                  "Nutrisi lembut fungsional untuk membantu kenyamanan saluran pernapasan dan paru-paru anjing di semua tahap usia, dengan tekstur potongan tangan yang tidak menimbulkan debu remah saat makan.",
                  "Functional soft nutrition formulated for respiratory and airway comfort across all dog life stages, with hand-cut tender bites that minimize fine kibble dust."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dz-sku-specs">' +
              '<div class="dz-sku-spec"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Tekstur", "Texture") + '</small><strong>Hand-Cut Soft</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kemasan", "Pack Sizes") + '</small><strong>200g · 800g</strong></div>' +
            '</div>' +
            renderFigures(bronchiImgs, "DAZZLE Dog Soft Hand Cook Bronchi") +
            '<ul class="dz-sku-points">' +
              '<li>' + tx("Konsentrat Buah Pir (Luteolin): bahan herbal tradisional yang membantu meredakan peradangan saluran napas, melembapkan selaput lendir, dan melindungi dari paparan debu halus.", "Pear Concentrate (Luteolin): traditional herbal ingredient helping soothe airway inflammation, moisturize mucous membranes, and protect against fine dust.") + '</li>' +
              '<li>' + tx("Bubuk Dandelion Eropa (Taraxasterol): membantu menghambat bakteri pemicu radang pernapasan, mendukung detoksifikasi paru-paru, dan meredakan gejala flu ringan.", "European Dandelion (Taraxasterol): helps inhibit bacteria linked to respiratory irritation, supports lung detoxification, and eases cold symptoms.") + '</li>' +
              '<li>' + tx("Ekstrak Kubis &amp; Formula Rendah Natrium: mendukung vasodilatasi pembuluh darah serta menjaga kesehatan jantung dan paru-paru tanpa beban garam berlebih.", "Low-Sodium Cabbage Extract: supports healthy vasodilation and cardiovascular-respiratory wellness while limiting excess salt.") + '</li>' +
              '<li>' + tx("Diperkaya Boswellia + MSM, L-Karnitin, Zeolit, dan 3 galur probiotik generasi ke-3 • 100% Pork-Free &amp; Tanpa Tambahan Gula • Masa simpan 18 bulan.", "Fortified with Boswellia + MSM, L-Carnitine, Zeolite, and 3rd-generation probiotics • 100% Pork-Free &amp; No Added Sugar • 18-month shelf life.") + '</li>' +
            '</ul>' +
            '<details class="dz-ing-box" open>' +
              '<summary>' + tx("Komposisi Bahan Lengkap — Soft Hand Cook Bronchi", "Full Main Ingredients — Soft Hand Cook Bronchi") + '</summary>' +
              '<p>' + tx(BRONCHI_ING_ID, BRONCHI_ING_EN) + '</p>' +
            '</details>' +
          '</article>' +

          /* SOFT SKU 2: TEAR STAINS */
          '<article id="dog-tear" class="dz-sku-showcase">' +
            '<div class="dz-sku-header">' +
              '<span class="dz-kicker">SOFT HAND COOK • TEAR STAIN &amp; SKIN BARRIER CARE</span>' +
              '<h3 class="dz-h2" style="margin-bottom:12px;">DAZZLE Dog Soft Hand Cook — Tear Stains</h3>' +
              '<p class="dz-copy" style="margin-bottom:0;">' +
                tx(
                  "Solusi nutrisi lembut fungsional untuk membantu merawat area mata yang mudah berair/bernoda (tear stains) sekaligus memperkuat lapisan pelindung kulit (skin barrier) pada anjing segala usia.",
                  "Functional soft meal designed to address tear-staining triggers while supporting skin regeneration and barrier strength across all dog life stages."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dz-sku-specs">' +
              '<div class="dz-sku-spec"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>23%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>13%</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Tekstur", "Texture") + '</small><strong>Hand-Cut Soft</strong></div>' +
              '<div class="dz-sku-spec"><small>' + tx("Ukuran Kemasan", "Pack Sizes") + '</small><strong>200g · 800g</strong></div>' +
            '</div>' +
            renderFigures(tearImgs, "DAZZLE Dog Soft Hand Cook Tear Stains") +
            '<ul class="dz-sku-points">' +
              '<li>' + tx("Zeolit Berpori: mineral alami berstruktur pori mikro yang membantu mengikat dan membuang zat sisa/racun metabolisme dari tubuh.", "Porous Zeolite: natural porous mineral structure that helps bind and clear unwanted toxins from the body.") + '</li>' +
              '<li>' + tx("Beta-Glukan: noda air mata dipicu oleh epifora dan porfirin; Beta-Glukan membantu menenangkan respons inflamasi, mengurangi produksi air mata berlebih, meningkatkan imunitas, dan membatasi reaksi alergi.", "Beta-Glucan: addresses epiphora and porphyrin-linked irritation by calming inflammatory responses, moderating excess tear production, boosting immunity, and limiting allergic triggers.") + '</li>' +
              '<li>' + tx("Asam Lemak Omega-3 &amp; Rasio Optimal Omega-3 : Omega-6: menghambat sitokin inflamasi agar sekresi air mata kembali normal sekaligus memperkuat regenerasi kulit dan membantu mencegah dermatitis.", "Omega-3 &amp; Optimal Omega-3:6 Balance: inhibits inflammatory cytokines to normalize tear secretion while supporting skin barrier regeneration and preventing dermatitis.") + '</li>' +
              '<li>' + tx("Daging ayam segar tanpa by-products, ekstrak Rosemary, Boswellia + MSM, dan probiotik generasi ke-3 • 100% Pork-Free &amp; Tanpa Tambahan Gula • Masa simpan 18 bulan.", "Fresh chicken without by-products, Rosemary extract, Boswellia + MSM, and 3rd-gen probiotics • 100% Pork-Free &amp; No Added Sugar • 18-month shelf life.") + '</li>' +
            '</ul>' +
            '<details class="dz-ing-box" open>' +
              '<summary>' + tx("Komposisi Bahan Lengkap — Soft Hand Cook Tear Stains", "Full Main Ingredients — Soft Hand Cook Tear Stains") + '</summary>' +
              '<p>' + tx(TEAR_ING_ID, TEAR_ING_EN) + '</p>' +
            '</details>' +
          '</article>' +

          /* SOFT BAKING & RESPIRATORY 4-PILLAR STORY (CATEGORY 06 FROM 24-PILLAR BANK) */
          (cat06
            ? '<div style="margin-top:64px;">' +
                '<span class="dz-kicker">' + tx(cat06.badgeId, cat06.badgeEn) + '</span>' +
                '<h3 class="dz-h2">' + tx(cat06.titleId, cat06.titleEn) + '</h3>' +
                '<p class="dz-lead">' + tx(cat06.leadId, cat06.leadEn) + '</p>' +
                renderFigures(softTech, "DAZZLE Soft Hand Cook Baking Technology") +
                '<div class="dz-nutri-grid">' +
                  cat06.pillars.map(function (pl) {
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
            : renderFigures(softTech, "DAZZLE Soft Hand Cook Baking Technology")) +
        '</div>' +
      '</section>';

    /* ------------------------------------------------------------------------
       PART B: SEPARATED SPECIALTY 1.6 KG (200G x 8EA) DOG SERIES (HIGHER PROTEIN)
       ------------------------------------------------------------------------ */
    var specCards = [
      {
        tierClass: "is-gold",
        tier: "PREMIUM LINE (GOLD) • USDA ORGANIC 70%",
        name: "DAZZLE Dog Organic 70% Lamb",
        protein: "CP 26% · CF 11%",
        pack: "1.6 kg (200g × 8EA)",
        img: imgOrgLamb,
        flip: false,
        points: [
          tx("Menggunakan 70% bahan organik bersertifikat USDA (No GMO, No Pork, No Added Hormones, No Antibiotics).", "Made with 70% USDA-certified organic ingredients (No GMO, No Pork, No Added Hormones, No Antibiotics)."),
          tx("Daging domba segar Australia dengan profil asam amino lengkap dan antioksidan alami melimpah.", "Clean Australian fresh lamb supplying balanced amino acids and abundant natural antioxidants."),
          tx("Rasio protein &amp; lemak seimbang membantu pencegahan obesitas, dilengkapi probiotik usus dan ekstrak Yucca Amerika Utara.", "Balanced CP/CF profile supports healthy weight management alongside intestinal probiotics and top-quality Yucca extract.")
        ]
      },
      {
        tierClass: "is-gold",
        tier: "PREMIUM LINE (GOLD) • USDA ORGANIC 70%",
        name: "DAZZLE Dog Organic 70% Salmon",
        protein: "CP 26% · CF 11%",
        pack: "1.6 kg (200g × 8EA)",
        img: imgOrgSalmon,
        flip: true,
        points: [
          tx("70% bahan organik bersertifikat USDA yang dirancang membantu meredakan sensitivitas alergi pakan.", "70% USDA-certified organic recipe designed to help relieve dietary allergies."),
          tx("Salmon segar kaya asam lemak tak jenuh untuk menjaga kesehatan kulit dan kilau bulu anjing.", "Fresh salmon rich in unsaturated fatty acids supporting calm skin and glossy coat."),
          tx("Kelezatan tinggi, profil CP/CF pencegah obesitas, probiotik pencernaan, dan ekstrak Yucca pengurang bau feses.", "High palatability, obesity-preventing CP/CF ratio, probiotics, and Yucca stool-odor care.")
        ]
      },
      {
        tierClass: "",
        tier: "BASIC LINE (SILVER) • HOLISTIC BLEND",
        name: "DAZZLE Dog All-Stage (Blend Lamb & Rice)",
        protein: "CP 27% · CF 13%",
        pack: "1.6 kg (200g × 8EA) / 15 kg (No Air-Hole)",
        img: imgBlend16,
        flip: false,
        points: [
          tx("Keseimbangan nutrisi optimal untuk seluruh tahap usia anjing dengan daging domba segar Australia.", "Optimal nutritional balance across all canine life stages crafted with fresh Australian lamb."),
          tx("Rasio Kalsium : Fosfor seimbang (1:1) untuk mendukung pertumbuhan tulang dan kekuatan gigi.", "Balanced Calcium : Phosphorus (1:1) ratio supporting healthy bones and teeth."),
          tx("Dikemas dalam 8 kantong dalam 200g (1,6 kg) serta karung 15 kg No Air-Hole • Bebas Babi, Bebas Hormon, Bebas Antibiotik.", "Available in 1.6 kg (200g × 8 inner packs) and 15 kg No Air-Hole sacks • No Pork, No Hormones, No Antibiotics.")
        ]
      }
    ];

    var specialtyHtml =
      '<section id="dog-specialty" class="dz-sec is-soft">' +
        '<div class="dz-wrap">' +
          '<span class="dz-kicker">' + tx("LINI SPESIALISASI TERPISAH • 1,6 KG (200G × 8 KEMASAN DALAM)", "SEPARATED SPECIALTY SERIES • 1.6 KG (200G × 8 INNER PACKS)") + '</span>' +
          '<h2 class="dz-h2">' + tx("Seri Spesialisasi Dazzle Dog — Organic 70% &amp; All-Stage Blend", "Dazzle Dog Specialty Series — Organic 70% &amp; All-Stage Blend") + '</h2>' +
          '<p class="dz-lead">' +
            tx(
              "Dipisahkan dari lini komersial utama agar spesifikasi berat (1,6 kg dengan 8 kemasan dalam higienis @200g) dan kandungan protein tertingginya mudah dibandingkan.",
              "Separated from our primary commercial line so its 1.6 kg (8 × 200g hygienic inner packs) format and highest-protein specifications remain crystal clear."
            ) +
          '</p>' +
          '<div class="dz-spec16-stack">' +
            specCards.map(function (sc) {
              var mediaHtml = sc.img
                ? '<div class="dz-spec16-media"><img src="' + sc.img + '" alt="' + sc.name + '" loading="lazy"></div>'
                : '';
              var bandStyle = sc.img ? '' : ' style="grid-template-columns:1fr;"';
              return (
                '<article class="dz-spec16-band' + (sc.flip && sc.img ? ' is-flip' : '') + '"' + bandStyle + '>' +
                  mediaHtml +
                  '<div>' +
                    '<span class="dz-spec16-tier ' + sc.tierClass + '">' + sc.tier + '</span>' +
                    '<h3 class="dz-h3" style="margin-bottom:8px;">' + sc.name + '</h3>' +
                    '<div class="dz-spec16-protein">' +
                      '<span class="dz-spec16-pill">' + sc.protein + '</span>' +
                      '<span class="dz-spec16-pill">' + sc.pack + '</span>' +
                    '</div>' +
                    '<ul class="dz-sku-points" style="margin:0;">' +
                      sc.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join("") +
                    '</ul>' +
                  '</div>' +
                '</article>'
              );
            }).join("") +
          '</div>' +
          renderFigures(leftoverDogImgs, "DAZZLE Dog Package Specification") +
        '</div>' +
      '</section>';

    /* ------------------------------------------------------------------------
       PART C: REAL MEALTIME VIDEO (IF PRESENT IN stage01)
       ------------------------------------------------------------------------ */
    var videoHtml = "";
    if (videos.length > 0) {
      videoHtml =
        '<section class="dz-sec">' +
          '<div class="dz-wrap">' +
            '<div class="dz-video-wrap" style="margin:0;">' +
              '<div><video src="' + videos[0].rel + '" controls playsinline preload="metadata"></video></div>' +
              '<div>' +
                '<span class="dz-kicker">' + tx("VIDEO WAKTU MAKAN DAZZLE DOG", "DAZZLE DOG MEALTIME VIDEO") + '</span>' +
                '<h2 class="dz-h2">' + tx("Antusiasme Nyata Menanti Mangkuk DAZZLE", "Real Excitement Waiting for Every DAZZLE Bowl") + '</h2>' +
                '<p class="dz-copy">' + tx("Aroma daging asli dan DAZZLE Premix membuat anjing peliharaan selalu bersemangat saat jam makan tiba.", "Real meat aroma and DAZZLE Premix keep dogs genuinely excited every time mealtime arrives.") + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    return softHtml + specialtyHtml + videoHtml;
  };
})();