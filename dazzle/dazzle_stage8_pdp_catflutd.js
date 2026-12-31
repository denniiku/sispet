/* ==========================================================================
   DAZZLE Stage 8 — Clinical Product Dossier #3: Cat All-Stage Chicken & Salmon
   Target Pages: product__dry-food-cat-dazzle-all-life-stages.html (EN),
                 id__product__dry-food-cat-dazzle-all-life-stages.html (ID),
                 and any product__*cat*.html aliases.
   - Non-destructively prepends 6 feline urological & nutritional sections
     using 10 sisPet-stamped visuals in storage/stage08/
   - Interactive Multi-Cat / Cattery Daily Gram & 1.50 Kg / 15.00 Kg Calculator
   - Preserves all existing <main> content & existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var pathName = (window.location.pathname.split("/").pop() || "product__dry-food-cat-dazzle-all-life-stages.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waLink(msg) { return "https://wa.me/" + WA_MAIN_INTL + "?text=" + encodeURIComponent(msg); }

  var ME_KCAL_KG = 3378.0;
  var selectedSkuTier = "1.50 Kg Retail Zipper Pouch (10 bags/box • 360 bags/pallet) + 70g × 150 Trial Carton";

  function renderStage8CatFlutd() {
    if (document.getElementById("dz-stage8-pdp-catflutd")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage8-pdp-catflutd";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK FELINE CLINICAL SECTION ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("FORMULA 03 DOSSIER:", "DOSSIER FORMULA 03:") + '</span>' +
        '<a href="#s8-triangle-flutd">' + tx("01. 3-Lobe Triangle &amp; FLUTD pH 6.2–6.4", "01. Kibble Segitiga &amp; pH Kemih 6,2–6,4") + '</a>' +
        '<a href="#s8-carnivore-taurine">' + tx("02. 35.6% DM Carnivore Protein &amp; Taurine", "02. Protein 35,6% DM &amp; Taurin") + '</a>' +
        '<a href="#s8-cranberry-hairball">' + tx("03. Cranberry PACs &amp; Hairball Fiber", "03. PAC Cranberry &amp; Kontrol Hairball") + '</a>' +
        '<a href="#s8-cattery-calc">' + tx("04. Litter-Box Yucca &amp; Multi-Cat Calculator", "04. Yucca Kotak Pasir &amp; Kalkulator") + '</a>' +
        '<a href="#s8-b2b-skus">' + tx("05. 2–7 Kg Chart &amp; B2B Pallet SKUs", "05. Tabel Porsi 2–7 Kg &amp; SKU B2B") + '</a>' +
      '</div></div>' +

      /* HERO: FORMULA SWITCHER + FELINE FLUTD CLINICAL OVERVIEW (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<nav class="dz-pdp-switcher" aria-label="5 Clinical Formulas Switcher">' +
            '<a href="' + route("product__dazzle-small-breed-dog-food.html") + '">01 • Dog Small Breed 5mm</a>' +
            '<a href="' + route("product__dazzle-lamb-rice-dog-food.html") + '">02 • Dog All-Stage 7mm</a>' +
            '<a href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '" class="is-current">03 • Cat FLUTD 32% CP</a>' +
            '<a href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">04 • Soft Tear Stains</a>' +
            '<a href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("FELINE CLINICAL FORMULA 03 • 32% CP (35.6% DM) • FLUTD URINARY CARE", "FORMULA KLINIS KUCING 03 • 32% CP (35,6% DM) • PROTEKSI KEMIH FLUTD") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "DAZZLE Cat All-Stage — Chicken &amp; Salmon (FLUTD Urinary pH 6.2–6.4, Taurine &amp; Hairball Care)",
                  "DAZZLE Kucing Semua Usia — Ayam &amp; Salmon (Proteksi FLUTD pH 6,2–6,4, Taurin &amp; Hairball)"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead" style="margin-bottom:14px;">' +
                tx(
                  "Indonesia's #1 B2B volume driver—crafted at SAJO DONGAONE's Dangjin HACCP plant for kittens, indoor sterilized adults, flat-faced breeds, and multi-cat catteries. Pairs 100% Pork-Free poultry &amp; Atlantic salmon (32.0% As-Fed / 35.6% Dry Matter protein) with essential myocardial/retinal Taurine, target slightly acidic urinary pH (6.2–6.4) + Cranberry PACs for FLUTD care, structured hairball cellulose, 3rd-gen synbiotics, and 60% Yucca litter-box odor control.",
                  "Penggerak volume B2B utama di pasar Indonesia—diproduksi di pabrik HACCP SAJO DONGAONE Dangjin untuk kitten, kucing dewasa rumahan/steril, ras berwajah datar, dan cattery. Memadukan ayam murni &amp; salmon Atlantik 100% Bebas Babi (32,0% protein / 35,6% Bahan Kering) dengan Taurin esensial jantung-retina, kontrol pH urin sedikit asam (target 6,2–6,4) + PAC Cranberry pencegah FLUTD, serat selulosa pendorong hairball, sinbiotik 3 galur, serta kontrol bau kotak pasir Yucca 60%."
                ) +
              '</p>' +

              '<div class="dz-pdp-breed-chips">' +
                '<span class="dz-pdp-breed-chip">Persian &amp; Exotic</span>' +
                '<span class="dz-pdp-breed-chip">British &amp; Scottish Fold</span>' +
                '<span class="dz-pdp-breed-chip">Domestic &amp; Kampung Indoor</span>' +
                '<span class="dz-pdp-breed-chip">Maine Coon &amp; Ragdoll</span>' +
                '<span class="dz-pdp-breed-chip">Sterilized Adult Cats</span>' +
                '<span class="dz-pdp-breed-chip">Kittens &amp; Multi-Cat Catteries</span>' +
              '</div>' +

              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s8-b2b-skus">' + tx("Configure Cat B2B &amp; 70g Trial Inquiry ↓", "Susun Permintaan B2B Kucing &amp; Sampel 70g ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="#s8-cattery-calc">' + tx("Multi-Cat &amp; Cattery Calculator ↓", "Kalkulator Multi-Kucing &amp; Cattery ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-01-cat-chicken-salmon-hero-duo.png" alt="DAZZLE Cat Chicken and Salmon British Shorthair and White Persian Cats">' +
              '<div class="dz-s1-caption">' +
                '<strong>3-LOBE FELINE TRIANGLE • ANNEX A HERO SKU</strong>' +
                '<span>' + tx("70g × 150 Trial • 1.50 Kg Zipper • 15.00 Kg Cattery Valve", "Sampel 70g × 150 • Zipper 1,50 Kg • Katup Cattery 15,00 Kg") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* INDONESIA CAT-LED B2B MARKET BENCHMARK RIBBON */
          '<div class="dz-s8-mkt-ribbon">' +
            '<div class="dz-s8-mkt-cell"><small>' + tx("INDONESIA CAT DOMINANCE", "DOMINASI PAKAN KUCING RI") + '</small><strong>74.6% Share</strong><span>' + tx("47% households • 85% dry kibble", "47% rumah tangga • 85% pakan kering") + '</span></div>' +
            '<div class="dz-s8-mkt-cell"><small>' + tx("20FT FCL SELL-OUT DRIVER", "PENGGERAK UTAMA KONTAINER 20FT") + '</small><strong>42 / 68 Bags/d</strong><span>' + tx("61.8% of daily B2B container velocity", "61,8% laju penjualan harian nasional") + '</span></div>' +
            '<div class="dz-s8-mkt-cell"><small>' + tx("TARGET URINARY WINDOW", "TARGET RENTANG pH KEMIH") + '</small><strong>pH 6.2 – 6.4</strong><span>' + tx("Struvite crystal undersaturation zone", "Zona aman pencegah kristal struvite") + '</span></div>' +
            '<div class="dz-s8-mkt-cell"><small>' + tx("CARNIVORE PROTEIN (DM)", "PROTEIN BAHAN KERING (DM)") + '</small><strong>35.6% DM</strong><span>' + tx("+9.6%p above AAFCO Adult minimum", "+9,6%p di atas batas dewasa AAFCO") + '</span></div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER STRIP */
          '<div class="dz-pdp-ga-strip">' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Protein", "Protein Kasar") + '</small><strong>≥ 32.0%</strong><span>35.6% Dry Matter</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Fat", "Lemak Kasar") + '</small><strong>≥ 14.0%</strong><span>15.6% DM + Salmon Oil</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Fiber / Ash", "Serat / Abu") + '</small><strong>≤ 4.0 / 9.5%</strong><span>Hairball Cellulose</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Calcium : Phos", "Kalsium : Fosfor") + '</small><strong>1.22 : 1</strong><span>Ca ≥1.1% • P ≥0.9%</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Modeled ME", "Estimasi Energi") + '</small><strong>~3,378</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Feline Actives", "Aktif Kucing") + '</small><strong>FLUTD + Tau</strong><span>Taurine &amp; Cranberry</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: FELINE SUBLINGUAL 3-LOBE TRIANGLE & FLUTD STRUVITE UNDERSATURATION (IMAGES 02 & 03) */
      '<section id="s8-triangle-flutd" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-02-feline-sublingual-3lobe-triangle.png" alt="Feline Skull Jaw Model and 3-Lobe Triangular Dry Cat Kibbles" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>SUBLINGUAL &amp; DORSAL TONGUE PICKUP</strong>' +
                '<span>' + tx("Precision 3-Lobe Triangle • Easy Prehension for Persian &amp; Shorthair Jaws", "Kibble Segitiga 3-Sisi • Mudah Diambil Lidah Kucing Persia &amp; Domestik") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("FELINE ORAL BIOMECHANICS 01 • BRACHYCEPHALIC &amp; MESOCEPHALIC PREHENSION", "BIOMEKANIKA MULUT KUCING 01 • KEMUDAHAN PENGAMBILAN LIDAH") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "3-Lobe Triangular Kibble Geometry — Reducing Bowl Spillage &amp; Jaw Fatigue in Flat-Faced Cats",
                  "Geometri Kibble Segitiga 3-Sisi — Memudahkan Lidah Kucing Mengangkat Pakan Tanpa Mudah Tumpah"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Unlike dogs that scoop food with wide jaws, cats prehend dry kibble using either the keratinized papillae on the upper tongue or by curling the sublingual (underside) surface of the tongue—a motion especially challenging for brachycephalic breeds popular in Indonesia (Persian, Exotic Shorthair, British Shorthair, Scottish Fold). Smooth round pellets roll away on dish surfaces; DAZZLE's three-lobed triangular profile provides three tactile edges for clean tongue pickup and crisp carnassial cracking.",
                  "Berbeda dari anjing, kucing mengangkat pakan kering menggunakan papila lidah atas atau melengkungkan bagian bawah lidah (sublingual)—gerakan yang cukup menantang bagi ras berwajah datar yang populer di Indonesia seperti Persia, Exotic, British Shorthair, dan Scottish Fold. Butiran bulat licin sering menggelinding keluar mangkuk; profil segitiga 3-sisi DAZZLE menyediakan sudut tumpuan agar mudah diangkat lidah dan renyah dikunyah."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("UROLOGICAL CHEMISTRY 02 • FLUTD &amp; STRUVITE UNDERSATURATION", "KIMIA SALURAN KEMIH 02 • PENCEGAHAN KRISTAL STRUVITE (FLUTD)") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Target Slightly Acidic Urinary pH (6.2–6.4) &amp; Controlled Magnesium Against Struvite Crystalluria",
                  "Target pH Urin Sedikit Asam (6,2–6,4) &amp; Kontrol Mineral untuk Mencegah Pengendapan Struvite"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Descended from desert felids, domestic cats concentrate urine heavily—making Feline Lower Urinary Tract Disease (FLUTD) and struvite urolithiasis (magnesium ammonium phosphate, MgNH4PO4·6H2O) a leading emergency in tropical climates. Struvite precipitates rapidly when urine turns alkaline (pH above 6.8–7.0). DAZZLE balances sulfur-bearing animal amino acids with controlled dietary Magnesium and Phosphorus to support a target slightly acidic urinary pH window of 6.2–6.4, while 99.15% animal-oil umami encourages voluntary water drinking.",
                  "Sebagai keturunan kucing gurun, kucing rumahan menghasilkan urin pekat sehingga rentan mengalami gangguan saluran kemih bawah (FLUTD) dan pembentukan kristal struvite (MgNH4PO4·6H2O), terutama di iklim tropis. Kristal struvite cepat mengendap saat urin bersifat basa (pH di atas 6,8–7,0). DAZZLE menyeimbangkan asam amino sulfur hewani serta mengontrol kadar Magnesium dan Fosfor guna menjaga target pH urin sedikit asam (6,2–6,4) agar mineral tetap terlarut, didukung infusi minyak hewani 99,15% yang merangsang kucing rajin minum."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Target Urinary pH 6.2–6.4</span>' +
                '<span class="dz-s2-chip">Controlled Mg &amp; Phosphorus</span>' +
                '<span class="dz-s2-chip">Low-Sodium Voluntary Hydration</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-03-flutd-struvite-ph62-undersaturation.png" alt="3D Urological Struvite Crystal Dissolution in Slightly Acidic Fluid" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>STRUVITE UNDERSATURATION ZONE (pH 6.2–6.4)</strong>' +
                '<span>' + tx("Daily Preventive Urinary Balance for Indoor Male &amp; Female Cats", "Keseimbangan Mineral Kemih Harian bagi Kucing Jantan &amp; Betina") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: OBLIGATE CARNIVORE 35.6% DM PROTEIN & ESSENTIAL TAURINE PHYSIOLOGY (IMAGES 04 & 05) */
      '<section id="s8-carnivore-taurine" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("OBLIGATE CARNIVORE BIOCHEMISTRY • POULTRY, SALMON &amp; TAURINE", "BIOKIMIA KARNIVORA OBLIGAT • AYAM, SALMON &amp; TAURIN ESENSIAL") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Engineered for True Obligate Carnivores: 35.6% Dry-Matter Protein, Marine EPA/DHA &amp; Essential Taurine",
              "Dirancang Sesuai Fisiologi Karnivora Sejati: 35,6% Protein Bahan Kering, EPA/DHA Salmon &amp; Taurin"
            ) +
          '</h2>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage08/s8-04-salmon-poultry-porkfree-carnivore.png" alt="Pork-Free Fresh Atlantic Salmon Chicken Tenderloins Omega Oil and Rice" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">CARNIVORE METABOLISM • 100% PORK-FREE CHICKEN &amp; SALMON</span>' +
                  '<h3>' + tx("32.0% As-Fed (35.6% DM) Clean Protein + Marine EPA/DHA Coat Gloss", "32,0% Protein (35,6% DM) Bebas Babi + Kilau Bulu EPA/DHA Salmon") + '</h3>' +
                  '<p>' +
                    tx(
                      "Cats cannot down-regulate hepatic nitrogen-catabolizing transaminases and require continuous dietary animal amino acids for gluconeogenesis. DAZZLE delivers 32.0% As-Fed protein (35.6% Dry Matter — surpassing AAFCO adult maintenance 26.0% DM by +9.6%p and kitten growth 30.0% DM by +5.6%p) from Pork-Free Korean poultry, Atlantic salmon, and Daesang PROTAM fermented L-amino acids, supplying direct preformed EPA/DHA and arachidonic lipids.",
                      "Kucing tidak dapat menurunkan aktivitas enzim pemecah protein di hati sehingga wajib memperoleh asam amino hewani setiap hari. DAZZLE menghadirkan 32,0% protein (35,6% Bahan Kering — melampaui standar dewasa AAFCO 26,0% DM sebesar +9,6%p serta kitten 30,0% DM sebesar +5,6%p) dari unggas murni Korea Bebas Babi, salmon Atlantik, dan L-asam amino fermentasi Daesang PROTAM kaya EPA/DHA."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Caloric Architecture:", "Distribusi Kalori:") + '</strong> ' + tx("33.2% Protein ME • 35.2% Lipid ME • 31.6% Gelatinized NFE (~3,378 kcal/kg)", "33,2% Kalori Protein • 35,2% Kalori Lemak • 31,6% Karbohidrat Matang") + '</li>' +
                  '<li><strong>' + tx("100% Pork-Free:", "100% Bebas Babi:") + '</strong> ' + tx("Zero porcine meals, fats, or digests — trusted by Indonesian cat families", "Tanpa bahan turunan maupun minyak babi — tenang bagi keluarga Indonesia") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage08/s8-05-taurine-retinal-myocardial-science.png" alt="Essential Taurine Molecules Streaming to Feline Retina and Myocardium" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">ESSENTIAL SULFONIC AMINO ACID • RETINA, HEART &amp; BILE</span>' +
                  '<h3>' + tx("Fortified Essential Taurine for Sharp Night Vision &amp; Myocardial Contractility", "Diperkaya Taurin Esensial untuk Ketajaman Retina Mata &amp; Kontraksi Jantung") + '</h3>' +
                  '<p>' +
                    tx(
                      "Cats exhibit minimal hepatic cysteine sulfinic acid decarboxylase activity while obligately conjugating bile salts solely with taurine (taurocholic acid), creating rapid daily depletion if under-supplemented. DAZZLE fortifies bio-available Taurine well above extruded AAFCO minimums to protect photoreceptor outer segments against Feline Central Retinal Degeneration (FCRD) and sustain sarcoplasmic calcium handling in cardiac muscle.",
                      "Kucing memiliki aktivitas enzim pembentuk taurin yang sangat rendah namun wajib memakai taurin untuk konjugasi asam empedu pencerna lemak setiap hari. DAZZLE memperkaya Taurin berdaya serap tinggi untuk melindungi sel fotoreseptor mata dari degenerasi retina sentral kucing (FCRD) sekaligus menjaga ritme pemompaan kalsium pada otot jantung."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Ocular &amp; Cardiac Guard:", "Jantung &amp; Penglihatan:") + '</strong> ' + tx("Supports tapetum/photoreceptor acuity &amp; healthy left-ventricular tone", "Menjaga ketajaman mata malam &amp; kekuatan otot bilik jantung") + '</li>' +
                  '<li><strong>' + tx("Lipid Emulsification:", "Emulsifikasi Lemak:") + '</strong> ' + tx("Maintains taurocholic bile-acid pool for Omega-3 &amp; fat-soluble vitamin uptake", "Mendukung produksi empedu taurokolat penyerap Omega-3 &amp; vitamin A-D-E") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: CRANBERRY TYPE-A PACS PHYTO-UROLOGY & CELLULOSE HAIRBALL PERISTALSIS (IMAGES 06 & 07) */
      '<section id="s8-cranberry-hairball" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-06-cranberry-berry-phyto-urology.png" alt="Fresh Cranberries Blueberries Red Beet and Cherry Tomatoes" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CRANBERRY TYPE-A PACs + VITAMINS A–E</strong>' +
                '<span>' + tx("Cranberry • Blueberry • Red Beet • Tomato Phytonutrient Complex", "Kompleks Fitonutrien Cranberry • Blueberry • Bit Merah • Tomat") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PHYTO-UROLOGY &amp; ANTIOXIDANTS • UROTHELIAL MUCOSAL SHIELD", "FITO-UROLOGI &amp; ANTIOKSIDAN • PERLINDUNGAN DINDING KANDUNG KEMIH") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Cranberry Proanthocyanidins (PACs) &amp; Whole Superfood Antioxidants (Vitamins A–E)",
                  "Proantosianidin Cranberry (PAC) &amp; Antioksidan Superfood Utuh (Vitamin A–E)"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Beyond mineral pH control, DAZZLE incorporates North American Cranberry supplying Type-A proanthocyanidins (PACs) studied for hindering P-fimbriated bacterial adhesion along bladder urothelial walls, complemented by Blueberry anthocyanins, Tomato lycopene, and Red-Beet betalains providing natural antioxidant Vitamins A, C, and E.",
                  "Selain pengendalian pH mineral, DAZZLE memadukan ekstrak Cranberry yang menyuplai proantosianidin Tipe-A (PAC) guna menjaga kebersihan mukosa dinding kandung kemih dari perlekatan bakteri, diperkuat antosianin Blueberry, likopen Tomat, serta betalain Bit Merah sebagai sumber antioksidan alami Vitamin A, C, dan E."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("GASTROINTESTINAL MOTILITY • TRICHOBEZOAR (HAIRBALL) SWEEP", "MOTILITAS PENCERNAAN • PENGELUARAN HAIRBALL SECARA ALAMI") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Structured Plant Cellulose Matrix — Guiding Swallowed Grooming Hair Gently Through Stool",
                  "Matriks Serat Selulosa Terstruktur — Mendorong Bulu Tertelan Keluar Lewat Feses Tanpa Muntah"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Indoor cats spend up to 30% of waking hours self-grooming; barbed lingual papillae pull loose hairs into the stomach where keratin strands mat into irritating hairballs (trichobezoars). Calibrated dietary fiber (≤4.0%) featuring insoluble plant cellulose and beet pulp creates a gentle fibrous lattice that entrains ingested coat strands along normal intestinal peristalsis into the litter box.",
                  "Kucing rumahan menghabiskan hingga 30% waktu terjaganya untuk menjilati bulu; kait mikro pada lidah membuat bulu rontok tertelan dan menggumpal di lambung menjadi hairball pemicu muntah. Serat terukur (≤4,0%) dari selulosa nabati membentuk jalinan lembut yang mengikat helaian bulu agar keluar secara alami bersama feses."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Cranberry Type-A PACs</span>' +
                '<span class="dz-s2-chip">Insoluble Hairball Cellulose</span>' +
                '<span class="dz-s2-chip">Persian &amp; Longhair Friendly</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-07-cellulose-hairball-peristalsis.png" alt="Plant Cellulose Fibers Guiding Hair Strands Along Digestive Lumen" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>NATURAL PERISTALTIC HAIRBALL TRANSIT</strong>' +
                '<span>' + tx("Reduces Hairball Regurgitation &amp; Supports Smooth GI Motility", "Mengurangi Muntah Bulu &amp; Menjaga Kelancaran Gerak Peristaltik Usus") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: INDOOR LITTER-BOX ODOR CONTROL & MULTI-CAT / CATTERY CALCULATOR (IMAGES 08 & 09) */
      '<section id="s8-cattery-calc" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-08-indoor-litterbox-yucca-synbiotic.png" alt="Scottish Fold Cat Beside Clean Covered Litter Box and Indoor Yucca Plant" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>INDOOR LITTER-BOX AMMONIA &amp; STOOL CARE</strong>' +
                '<span>' + tx("Triple Synbiotics (L. paracasei • B. bifidum • B. longum) + 60% Yucca", "Sinbiotik 3 Galur (Feses Padat Mudah Diserok) + Saponin Yucca 60%") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("URBAN MULTI-CAT HYGIENE • LITTER-BOX ODOR CHEMISTRY", "HIGIENITAS RUMAH MULTI-KUCING • KONTROL BAU KOTAK PASIR") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Scoopable Firm Stools &amp; Dramatically Fresher Indoor Litter Boxes via Synbiotics + 60% Yucca",
                  "Feses Padat Mudah Diserok &amp; Kotak Pasir Jauh Lebih Segar dengan Sinbiotik + Yucca 60%"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "High-protein carnivore diets normally intensify litter-box ammonia odor unless nitrogen absorption and hindgut urease are actively managed. DAZZLE's >85% digestibility target leaves minimal undigested protein residue, 3rd-gen triple synbiotics maintain firm clumping-friendly stool scores, and 60% North American Yucca schidigera steroidal saponins bind volatile ammonia (NH3) and sulfur compounds directly in the gut.",
                  "Pakan kucing tinggi protein sering menimbulkan bau amonia tajam di kotak pasir bila penyerapan usus kurang optimal. Standar daya cerna tinggi DAZZLE meminimalkan sisa protein tak tercerna, sinbiotik generasi ke-3 menjaga kepadatan feses agar mudah diserok, sementara saponin Yucca Amerika Utara 60% mengikat gas amonia (NH3) langsung sejak di saluran cerna."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div class="dz-s5-calc-panel">' +
              '<span class="dz-s1-eyebrow">' + tx("HOUSEHOLD &amp; CATTERY PORTION ESTIMATOR (1.5 – 10.0 KG)", "ESTIMATOR PORSI HARIAN RUMAH &amp; CATTERY (1,5 – 10,0 KG)") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
                tx("Modeled Feline Daily Gram, 1.50 Kg Zipper &amp; 15.00 Kg Cattery Sack Calculator", "Kalkulator Gram Harian Kucing &amp; Durasi Habis 1,50 Kg / 15,00 Kg") +
              '</h3>' +
              '<p style="font-size:13.6px;color:var(--dz-muted);margin:0 0 18px;line-height:1.68;">' +
                tx("Modeled at ~3,378 kcal/kg (3.378 kcal/g). Set cat count (1 to 25 cats) to estimate daily household or cattery ration and bag turnover.", "Dihitung pada ~3.378 kkal/kg (3,378 kkal/g). Atur jumlah kucing (1–25 ekor) untuk mengestimasi kebutuhan harian rumah maupun cattery.") +
              '</p>' +

              '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s8-bw">' + tx("Avg Cat Wt (Kg)", "Berat / Ekor (Kg)") + '</label>' +
                  '<input type="number" id="dz-s8-bw" min="1.0" max="12.0" step="0.5" value="4.0">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s8-cnt">' + tx("Number of Cats", "Jumlah Kucing") + '</label>' +
                  '<input type="number" id="dz-s8-cnt" min="1" max="40" step="1" value="2">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s8-stage">' + tx("Feline Profile", "Profil Kucing") + '</label>' +
                  '<select id="dz-s8-stage">' +
                    '<option value="1.2" selected>' + tx("Indoor Sterilized (1.2×)", "Indoor Steril (1,2×)") + '</option>' +
                    '<option value="1.4">' + tx("Active Intact Adult (1.4×)", "Dewasa Aktif (1,4×)") + '</option>' +
                    '<option value="2.2">' + tx("Kitten / Nursing Queen (2.2×)", "Kitten / Induk Menyusui (2,2×)") + '</option>' +
                    '<option value="1.0">' + tx("Weight-Fit / Senior (1.0×)", "Jaga Berat / Senior (1,0×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Per Cat Daily Ration", "Porsi per Kucing / Hari") + '</small><strong id="dz-s8-percat">~70 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Total Multi-Cat / Day", "Total Konsumsi / Hari") + '</small><strong id="dz-s8-totalg">~140 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("1.50 Kg Zipper Duration", "Durasi Pouch 1,50 Kg") + '</small><strong id="dz-s8-d15">~10.7 days</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("15.00 Kg Cattery Valve", "Durasi Sak 15,00 Kg") + '</small><strong id="dz-s8-d150">~107.1 days</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage08/s8-09-cattery-15kg-airvalve-1500g-pouch.png" alt="1.50 Kg Zipper Pouch and 15.00 Kg One-Way Air-Valve Cattery Sack" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>NO AIR-HOLE BARRIER • 1.50 KG &amp; 15.00 KG</strong>' +
                '<span>' + tx("Preserves Crispy Salmon-Chicken Aroma Against Tropical Humidity", "Menjaga Kerenyahan &amp; Aroma Salmon-Ayam dari Lembap Tropis") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5: 2–7 KG FELINE FEEDING MATRIX & B2B 3-TIER SKU QUOTE CONFIGURATOR (IMAGE 10) */
      '<section id="s8-b2b-skus" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("FELINE FEEDING CHART (2–7 KG) &amp; INDONESIA #1 B2B CAT LINEUP", "TABEL PORSI KUCING (2–7 KG) &amp; LINI B2B UTAMA INDONESIA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Modeled All-Stage Feline Feeding Matrix &amp; High-Velocity B2B Packaging Trio",
              "Panduan Porsi Harian Kucing Semua Usia &amp; Trio Kemasan B2B Perputaran Cepat"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Reference portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,378 kcal/kg; divide into 2–4 meals or controlled free-choice portions with clean drinking water always available.",
              "Acuan porsi di bawah dihitung dari rumus NRC (70 × BB^0,75) pada ~3.378 kkal/kg; sajikan dalam 2–4 waktu makan disertai air minum bersih setiap saat untuk mendukung hidrasi saluran kemih."
            ) +
          '</p>' +

          '<div class="dz-s2-table-wrap" style="margin-bottom:48px;">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + tx("Cat Body Weight", "Berat Badan Kucing") + '</th>' +
                  '<th>' + tx("Resting RER", "RER Dasar") + '</th>' +
                  '<th>' + tx("Kitten / Queen (2.2×)", "Kitten / Induk (2,2×)") + '</th>' +
                  '<th>' + tx("Indoor Sterilized (1.2×)", "Indoor Steril (1,2×)") + '</th>' +
                  '<th>' + tx("Active Adult (1.4×)", "Dewasa Aktif (1,4×)") + '</th>' +
                  '<th>' + tx("Weight-Fit / Senior (1.0×)", "Fit / Senior (1,0×)") + '</th>' +
                  '<th>' + tx("Pack Duration (at 1.2×)", "Durasi Kemasan (1,2×)") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td><strong>2.0 Kg</strong> (Growing / Petite)</td><td>~118 kcal</td><td class="dz-s2-mono">~77 g/day</td><td class="dz-s2-mono">~42 g/day</td><td>~49 g/day</td><td>~35 g/day</td><td>1.5Kg: ~35.7d • 15Kg (4 cats): ~89.3d</td></tr>' +
                '<tr><td><strong>3.0 Kg</strong> (Female Domestic / Persian)</td><td>~160 kcal</td><td class="dz-s2-mono">~104 g/day</td><td class="dz-s2-mono">~57 g/day</td><td>~66 g/day</td><td>~47 g/day</td><td>1.5Kg: ~26.3d • 15Kg (4 cats): ~65.8d</td></tr>' +
                '<tr><td><strong>4.0 Kg</strong> (Standard Indoor Adult)</td><td>~198 kcal</td><td class="dz-s2-mono">~129 g/day</td><td class="dz-s2-mono">~70 g/day</td><td>~82 g/day</td><td>~59 g/day</td><td>1.5Kg: ~21.4d • 15Kg (4 cats): ~53.6d</td></tr>' +
                '<tr><td><strong>5.0 Kg</strong> (British Shorthair / Fold)</td><td>~234 kcal</td><td class="dz-s2-mono">~152 g/day</td><td class="dz-s2-mono">~83 g/day</td><td>~97 g/day</td><td>~69 g/day</td><td>1.5Kg: ~18.1d • 15Kg (4 cats): ~45.2d</td></tr>' +
                '<tr><td><strong>6.0 Kg</strong> (Large Male / Ragdoll)</td><td>~268 kcal</td><td class="dz-s2-mono">~175 g/day</td><td class="dz-s2-mono">~95 g/day</td><td>~111 g/day</td><td>~79 g/day</td><td>1.5Kg: ~15.8d • 15Kg (4 cats): ~39.5d</td></tr>' +
                '<tr><td><strong>7.0 Kg</strong> (Maine Coon / Giant Frame)</td><td>~301 kcal</td><td class="dz-s2-mono">~196 g/day</td><td class="dz-s2-mono">~107 g/day</td><td>~125 g/day</td><td>~89 g/day</td><td>1.5Kg: ~14.0d • 15Kg (4 cats): ~35.0d</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:28px;">' +
            '<img src="./storage/stage08/s8-10-feline-cattery-b2b-sku-trio-pano.png" alt="DAZZLE Cat Chicken and Salmon Indonesia B2B Packaging Trio" loading="lazy">' +
          '</div>' +

          '<h3 style="font-size:22px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
            tx("Select Target B2B Format to Request Confidential Feline Partner Terms", "Pilih Format Kemasan B2B Kucing untuk Meminta Penawaran Resmi Mitra") +
          '</h3>' +
          '<p style="font-size:14px;color:var(--dz-muted);margin:0;">' +
            tx("Zero Public Price policy enforced by PT. SISTAR Indonesia. In a standard 20ft FCL (2,040 bags + 5,400 trial packs), feline SKUs drive ~61.8% (42 of 68 bags/day) of nationwide sell-out.", "Kebijakan Tanpa Harga Publik oleh PT. SISTAR Indonesia. Dalam simulasi kontainer 20 kaki (2.040 sak + 5.400 sampel), lini kucing menyumbang ~61,8% (42 dari 68 sak/hari) penjualan nasional.") +
          '</p>' +

          '<div class="dz-pdp-sku-selector" id="dz-s8-sku-cards">' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="70g × 150 Pcs Cat Trial Master Carton (10.50 Kg/box • 5,400 pcs/pallet)">' +
              '<small>TIER 01 • 1-DAY FULL CAT TRIAL</small>' +
              '<strong>70g × 150 Trial Carton</strong>' +
              '<span>' + tx("10.50 Kg master box • 1 sachet (~70g) equals a full day's meals for a 4.0 kg indoor cat • Fastest pet-shop conversion tool", "Karton 10,50 Kg • 1 sachet (70g) pas untuk porsi makan 1 hari penuh kucing 4,0 kg • Konversi tercepat di meja kasir") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt is-selected" data-sku-label="1.50 Kg Retail Zipper Pouch (10 bags/box • 360 bags/pallet) + 70g × 150 Trial Carton">' +
              '<small>TIER 02 • INDONESIA #1 RETAIL HERO</small>' +
              '<strong>1.50 Kg Resealable Zipper</strong>' +
              '<span>' + tx("10 bags/box (15.0 Kg) • 36 boxes (360 bags = 540 Kg) per pallet • ~3-week supply per indoor cat with NO AIR-HOLE zipper", "10 sak/boks (15,0 Kg) • 36 boks (360 sak) per palet • Pasokan ~3 minggu per kucing rumahan dengan zipper kedap udara") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="15.00 Kg Cattery & Multi-Cat One-Way Air-Valve Sack (60 sacks/pallet)">' +
              '<small>TIER 03 • CATTERY, HOTEL &amp; PET SHOP</small>' +
              '<strong>15.00 Kg Cattery Air-Valve</strong>' +
              '<span>' + tx("60 heavy-duty sacks (900 Kg) per pallet • ~53-day supply for a 4-cat home • Precision one-way valve blocking humidity", "60 sak besar (900 Kg) per palet • Pasokan ~53 hari untuk rumah 4 kucing • Katup satu arah penangkal lembap tropis") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" id="dz-s8-wa-cta" href="#" target="_blank" rel="noopener">💬 ' + tx("Request Cat FLUTD 32% CP B2B Offer via WhatsApp →", "Minta Penawaran B2B Kucing FLUTD 32% CP via WhatsApp →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '?sku=CAT-FLUTD-32CP">' + tx("Add to Multi-SKU Smart Inquiry Form →", "Masukkan ke Formulir Multi-SKU →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">' + tx("Next Formula: 2nd-Gen Soft Tear Stains →", "Formula Berikutnya: Soft Gen-2 Tear Stains →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* OFFICIAL INDONESIA PRINCIPAL CLARIFICATION BANNER + NON-DESTRUCTIVE ARCHIVE DIVIDER */
      '<div style="padding:0 24px;">' +
        '<div class="dz-reg-clarify-box">' +
          '<strong>' + tx("Official Indonesia Import &amp; B2B Distribution Notice:", "Pemberitahuan Resmi Impor &amp; Distribusi B2B Indonesia:") + '</strong> ' +
          tx(
            "Within the Republic of Indonesia, DAZZLE® Cat Chicken &amp; Salmon (manufactured by SAJO DONGAONE, Dangjin Plant, South Korea) is officially imported and distributed through PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company, Bandung) under active Indonesian import permits.",
            "Di wilayah Republik Indonesia, DAZZLE® Cat Chicken &amp; Salmon (diproduksi oleh SAJO DONGAONE, Pabrik Dangjin, Korea Selatan) diimpor dan didistribusikan secara resmi melalui PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company, Bandung) berdasarkan izin kuota impor resmi."
          ) +
        '</div>' +
      '</div>' +

      '<div class="dz-s1-heritage-divider" style="margin-top:24px;">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL PRODUCT SPECIFICATION ARCHIVE (EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP SPESIFIKASI PRODUK ASLI (TEKS &amp; GAMBAR ASLI TETAP DIPERTAHANKAN DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Bind Multi-Cat / Cattery Portion Calculator */
    var bwInput  = document.getElementById("dz-s8-bw");
    var cntInput = document.getElementById("dz-s8-cnt");
    var stSelect = document.getElementById("dz-s8-stage");

    function updateCatteryCalc() {
      var bw = parseFloat(bwInput.value);
      if (isNaN(bw) || bw < 0.8) bw = 0.8;
      if (bw > 15.0) bw = 15.0;
      var cnt = parseInt(cntInput.value, 10);
      if (isNaN(cnt) || cnt < 1) cnt = 1;
      if (cnt > 60) cnt = 60;
      var mult = parseFloat(stSelect.value) || 1.2;

      var rer = 70.0 * Math.pow(bw, 0.75);
      var der = rer * mult;
      var perCatG = Math.max(20, Math.round(der / (ME_KCAL_KG / 1000.0)));
      var totalG  = perCatG * cnt;
      var d15     = (1500.0 / totalG).toFixed(1);
      var d150    = (15000.0 / totalG).toFixed(1);

      document.getElementById("dz-s8-percat").textContent = "~" + perCatG + (isId ? " g / hari" : " g / day");
      document.getElementById("dz-s8-totalg").textContent = totalG >= 1000
        ? ("~" + (totalG / 1000.0).toFixed(2) + (isId ? " kg / hari" : " kg / day"))
        : ("~" + totalG + (isId ? " g / hari" : " g / day"));
      document.getElementById("dz-s8-d15").textContent  = "~" + d15 + (isId ? " hari" : " days");
      document.getElementById("dz-s8-d150").textContent = "~" + d150 + (isId ? " hari" : " days");
    }
    if (bwInput && cntInput && stSelect) {
      bwInput.addEventListener("input", updateCatteryCalc);
      cntInput.addEventListener("input", updateCatteryCalc);
      stSelect.addEventListener("change", updateCatteryCalc);
      updateCatteryCalc();
    }

    /* Bind 3-Tier B2B SKU Selector & WhatsApp CTA */
    var waBtn = document.getElementById("dz-s8-wa-cta");
    function syncWaHref() {
      if (!waBtn) return;
      var msg = tx(
        "Hello PT. SISTAR Indonesia (sisPet B2B Desk), please share confidential B2B wholesale / RPF terms for DAZZLE Cat All-Stage Chicken & Salmon (32% CP FLUTD) — Preferred Format: " + selectedSkuTier,
        "Halo PT. SISTAR Indonesia (sisPet B2B Desk), mohon informasi harga mitra B2B / RPF untuk DAZZLE Cat All-Stage Chicken & Salmon (32% CP FLUTD) — Format Pilihan: " + selectedSkuTier
      );
      waBtn.setAttribute("href", waLink(msg));
    }
    wrap.querySelectorAll(".dz-pdp-sku-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll(".dz-pdp-sku-opt").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        selectedSkuTier = btn.getAttribute("data-sku-label") || selectedSkuTier;
        syncWaHref();
      });
    });
    syncWaHref();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage8CatFlutd);
  } else {
    renderStage8CatFlutd();
  }
})();