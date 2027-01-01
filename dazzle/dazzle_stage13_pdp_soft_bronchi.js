/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 13/20 — Technical Product Dossier #5: Soft Hand-Cook Gen-2 — Bronchi
   Target Pages:
     - product__soft-dog-food-lamb-rice-all-life-stages.html (& id__)
     - product__soft-dog-food-dazzle-bronchi.html (& id__)
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases 10 matched sisPet visuals (s9-04, s9-05, s2-09, s9-07, s2-08,
     s9-06, s9-08, s9-09, s5-05, s9-10) + preserved original product photos
     and Korean detail infographics
   ========================================================================== */
(function () {
  "use strict";

  var PDP5_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0072.png", "./storage/img_0017.png"];
  var PDP5_KR_INFOGRAPHICS = [];

  var ME_SOFT_KG   = 2950;
  var ME_DRY5MM_KG = 3428;
  var ME_DRY7MM_KG = 3360;
  var dogWeightKg  = 3.2;
  var feedMode     = "sole";
  var stageMult    = 1.45;
  var selectedPack = "800g Box (4 × 200g Individually Sealed Inner Pouches)";

  function updateBronchiSoftCalculator() {
    var out = document.getElementById("dzr-pdp5-calc-out");
    if (!out || !window.DZR) return;
    var tx  = DZR.tx;
    var bw  = Math.max(0.5, parseFloat(dogWeightKg) || 3.2);
    var fac = Math.max(0.8, parseFloat(stageMult) || 1.45);

    var rer = 70.0 * Math.pow(bw, 0.75);
    var der = rer * fac;

    if (feedMode === "topper5mm" || feedMode === "topper7mm") {
      var dryMe   = (feedMode === "topper7mm") ? ME_DRY7MM_KG : ME_DRY5MM_KG;
      var dryLbl  = (feedMode === "topper7mm") ? "7mm" : "5mm";
      var softG   = Math.max(8, Math.round((der * 0.50) / (ME_SOFT_KG / 1000.0)));
      var dryG    = Math.max(8, Math.round((der * 0.50) / (dryMe / 1000.0)));
      var d200    = (200.0 / softG).toFixed(1);
      var d800    = (800.0 / softG).toFixed(1);

      out.innerHTML =
        '<div class="dzr-calc-stat"><small>' + tx("Takaran Soft Bronchi / Hari (50%)", "Soft Bronchi / Day (50%)") + '</small><strong>~' + softG + tx(" g Soft", " g Soft") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("+ Kibble Dry " + dryLbl + " / Hari (50%)", "+ Dry " + dryLbl + " Kibble / Day (50%)") + '</small><strong>~' + dryG + tx(" g Dry", " g Dry") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Pouch Dalam (200g)", "One 200g Inner Pouch") + '</small><strong>~' + d200 + tx(" hari", " days") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Boks Penuh (800g)", "Full 800g Box (4×200g)") + '</small><strong>~' + d800 + tx(" hari", " days") + '</strong></div>';
    } else {
      var soleG  = Math.max(15, Math.round(der / (ME_SOFT_KG / 1000.0)));
      var d200s  = (200.0 / soleG).toFixed(1);
      var d800s  = (800.0 / soleG).toFixed(1);

      out.innerHTML =
        '<div class="dzr-calc-stat"><small>' + tx("Porsi Utama Soft / Hari", "Sole Soft Diet / Day") + '</small><strong>~' + soleG + tx(" g / hari", " g / day") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Kalori Harian (DER)", "Modeled Daily DER") + '</small><strong>~' + Math.round(der) + ' kcal</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Pouch Dalam (200g)", "One 200g Inner Pouch") + '</small><strong>~' + d200s + tx(" hari", " days") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Boks Penuh (800g)", "Full 800g Box (4×200g)") + '</small><strong>~' + d800s + tx(" hari", " days") + '</strong></div>';
    }
  }

  function syncPackSelection() {
    if (!window.DZR) return;
    var tx = DZR.tx;
    document.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-dzr-pack") === selectedPack);
    });
    var waConsumer = document.getElementById("dzr-pdp5-wa-buy");
    if (waConsumer) {
      waConsumer.setAttribute("href", DZR.waLink(tx(
        "Halo Layanan Konsumen DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan ketersediaan DAZZLE Soft Hand-Cook Gen-2 — Bronchi (Saluran Napas • Pir Korea & Kubis ≤18% Moist) — Kemasan Pilihan: " + selectedPack,
        "Hello DAZZLE Indonesia Consumer Care (PT. SISTAR Indonesia), I would like to inquire about DAZZLE Soft Hand-Cook Gen-2 — Bronchi (Korean Pear & Cabbage ≤18% Moist) — Selected Pack: " + selectedPack
      )));
    }
  }

  function renderPdp5SoftBronchi() {
    var root = document.getElementById("dzr-pdp5-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var origGalleryHtml = PDP5_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-pdp-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Soft Bronchi Original Product Photo ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var krStripHtml = PDP5_KR_INFOGRAPHICS.map(function (src, idx) {
      return '<img src="' + src + '" alt="DAZZLE Soft Bronchi Korean Official Detail Infographic ' + (idx + 1) + '" loading="lazy">';
    }).join("");

    root.innerHTML =
      /* QUICK TECHNICAL SECTION ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SPESIFIKASI FORMULA 05:", "FORMULA 05 SPECS:") + '</span>' +
        '<a href="#pdp5-trachea-pear">' + tx("01. Sensitivitas Trakea, Luteolin Pir Korea &amp; Vit-U", "01. Tracheal Care, Korean Pear Luteolin &amp; Vit-U") + '</a>' +
        '<a href="#pdp5-dustfree-peptide">' + tx("02. Kubus Minim Serbuk Debu &amp; Domba Terhidrolisis", "02. Low-Dust Soft Cubes &amp; Hydrolyzed Lamb") + '</a>' +
        '<a href="#pdp5-senior-pouches">' + tx("03. Anjing Senior, Topper 50:50 &amp; 4×200g Kedap", "03. Senior Comfort, 50:50 Topper &amp; 4×200g Packs") + '</a>' +
        '<a href="#pdp5-ingredients">' + tx("04. Anatomi 9 Bahan Fungsional", "04. 9-Ingredient Functional Anatomy") + '</a>' +
        '<a href="#pdp5-calc-dual">' + tx("05. Kalkulator Porsi Utama vs Topper 50:50", "05. Sole Meal vs. 50:50 Topper Calculator") + '</a>' +
        '<a href="#pdp5-table-packs">' + tx("06. Tabel 1,5–12 Kg, Kemasan &amp; Galeri Asli", "06. 1.5–12 Kg Chart, Packs &amp; Original Gallery") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + SOFT GEN-2 BRONCHI OVERVIEW (s9-04) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-pdp-switcher" aria-label="5 Formulas Switcher">' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed 5mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage 7mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat FLUTD 32% CP</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Tear Stains</a>' +
            '<a class="dzr-pdp-sw-link is-current" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("FORMULA SOFT HAND-COOK GEN-2 (05) • SALURAN NAPAS &amp; TRAKEA • KELEMBAPAN ≤18% • BEBAS BABI", "2ND-GEN SOFT HAND-COOK FORMULA (05) • AIRWAY &amp; TRACHEAL CARE • ≤18% MOISTURE • PORK-FREE") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Soft Hand-Cook — Bronchi (Luteolin Buah Pir Korea, Vit-U Kubis &amp; Domba Terhidrolisis)",
                  "DAZZLE Soft Hand-Cook — Bronchi (Korean Pear Luteolin, Cabbage Vit-U &amp; Hydrolyzed Lamb)"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Banyak anjing ras toy dan senior (Pomeranian, Yorkshire Terrier, Chihuahua, Pug, Poodle) sering terbatuk seperti 'suara angsa' saat bersemangat, terpapar AC dingin, atau tersedak remah serbuk kibble kering. DAZZLE Soft Gen-2 Bronchi menghadirkan kubus lembut panggang lambat ≤18% yang minim serbuk debu dan tanpa gula tambahan—memadukan sari Buah Pir Korea (kaya flavon Luteolin penenang mukosa saluran napas), ekstrak Kubis segar (Vitamin U), peptida domba terhidrolisis rendah IgE, serta Boswellia AKBA + MSM dalam 4 pouch kedap @200g.",
                  "Many toy breeds and aging dogs (Pomeranians, Yorkshire Terriers, Chihuahuas, Pugs, Toy Poodles) experience honking tracheal coughs when excited, exposed to dry air-conditioned rooms, or inhaling fine crumbs from hard dry kibble. Slow-baked to a pillowy ≤18% moisture bite with minimal crumb dust and no added sugar, DAZZLE Soft Gen-2 Bronchi pairs Korean Pear extract (rich in airway-soothing flavone Luteolin), fresh Cabbage (Vitamin U), low-kDa hydrolyzed lamb peptides, and Boswellia AKBA + MSM across 4 sealed 200g inner pouches."
                ) +
              '</p>' +

              '<div class="dzr-breed-row">' +
                '<span class="dzr-breed-chip">Pomeranian &amp; Spitz</span>' +
                '<span class="dzr-breed-chip">Yorkshire Terrier &amp; Chihuahua</span>' +
                '<span class="dzr-breed-chip">Pug, French Bulldog &amp; Shih Tzu</span>' +
                '<span class="dzr-breed-chip">Toy Poodle &amp; Maltese</span>' +
                '<span class="dzr-breed-chip">' + tx("Anjing Senior Trakea Sensitif &amp; Ruang AC", "Trachea-Sensitive Seniors &amp; AC Indoor Dogs") + '</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#pdp5-calc-dual">' + tx("Hitung Takaran Harian atau Topper 50:50 ↓", "Calculate Daily Meal or 50:50 Topper ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#pdp5-table-packs">' + tx("Pilih Kemasan (40g Trial / 800g [200g×4]) ↓", "Choose Pack (40g Trial / 800g [200g×4]) ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-04-bronchi-korean-pear-cabbage-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-04-bronchi-korean-pear-cabbage-bright.jpg" alt="DAZZLE Soft Hand-Cook Bronchi with Korean Pear Luteolin and Fresh Cabbage Vitamin U">' +
              '<div class="dzr-visual-caption">' +
                '<strong>LOW-DUST AIRWAY &amp; MUCOSAL SOFT NUTRITION</strong>' +
                '<span>' + tx("Sachet Uji 40g • Boks 800g (4 × 200g Pouch Kedap NO AIR-HOLE)", "40g Trial Pack • 800g Box (4 × 200g Sealed NO AIR-HOLE Pouches)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER RIBBON */
          '<div class="dzr-ga-ribbon">' +
            '<div class="dzr-ga-tile"><small>' + tx("Peptida Domba", "Lamb Peptides") + '</small><strong>≥ 22.0%</strong><span>26.8% Dry Matter</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Lemak &amp; Omega-3", "Crude Fat &amp; Omega") + '</small><strong>≥ 10.0%</strong><span>12.2% DM (Balanced)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Tekstur Minim Debu", "Low-Dust Moisture") + '</small><strong>≤ 18.0%</strong><span>Glycerin Lock • No Sugar</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Serat / Abu", "Fiber / Ash") + '</small><strong>≤ 4.0 / 8.0%</strong><span>Ca:P 1.29:1 (0.9/0.7)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Est. Energi (ME)", "Modeled ME") + '</small><strong>~2,950</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Aktif Fitoterapi", "Phyto-Actives") + '</small><strong>Luteolin</strong><span>Korean Pear + Vit-U</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: TRACHEAL SENSITIVITY BIOMECHANICS & KOREAN PEAR LUTEOLIN + CABBAGE VIT-U (s9-05 & s2-09) */
      '<section id="pdp5-trachea-pear" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-05-tracheal-luteolin-airway-calm-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-05-tracheal-luteolin-airway-calm-dark.jpg" alt="Toy-Breed Tracheal Cartilage Ring and Airway Mucosa Soothing via Luteolin" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>TRACHEAL MUCOSA &amp; CARTILAGE RING PHYSIOLOGY</strong>' +
                '<span>' + tx("Mengurangi Pemicu Batuk Tersedak Serbuk Kibble &amp; Udara Kering Ruang AC", "Reducing Dry-Crumb Cough Triggers &amp; Supporting Delicate Airway Mucosa") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FISIOLOGI SALURAN NAPAS RAS KECIL 01 • MENGAPA ANJING KECIL MUDAH TERBATUK", "TOY-BREED AIRWAY PHYSIOLOGY 01 • WHY TOY &amp; SENIOR DOGS COUGH AT THE BOWL") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Cincin Tulang Rawan Trakea yang Lembut &amp; Risiko Tersedak Serbuk Kibble pada Anjing Rumahan",
                  "Delicate C-Shaped Tracheal Cartilage Rings &amp; Dry-Crumb Aspiration at Mealtime"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ras kecil seperti Pomeranian, Yorkshire Terrier, Chihuahua, dan Toy Poodle secara genetik sering memiliki cincin tulang rawan trakea (batang tenggorok) yang lebih lunak, sementara ras berwajah pendek (Pug, Shih Tzu, French Bulldog) memiliki saluran napas atas yang sempit. Di rumah perkotaan Indonesia yang menyalakan AC sepanjang malam serta terpapar debu jalanan atau asap, selaput lendir (mukosa) saluran napas mereka mudah mengering dan reaktif.",
                  "Toy breeds such as Pomeranians, Yorkshire Terriers, Chihuahuas, and Toy Poodles are anatomically predisposed to softer C-shaped tracheal cartilage rings, while brachycephalic companions (Pugs, Shih Tzus, French Bulldogs) navigate narrow upper airways. Combined with overnight air-conditioning and urban dust, their respiratory mucosa easily becomes dry and reactive."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ketika makan terburu-buru, remah halus dari kibble kering keras kerap terhirup ke faring dan memicu refleks batuk beruntun. Kubus kohesif ≤18% DAZZLE Soft Bronchi meminimalkan remah berterbangan sehingga proses menelan jauh lebih tenang.",
                  "During eager eating, fine dry dust and brittle shards from hard pellets can aspirate against the pharynx and trigger bouts of honking coughs. DAZZLE Soft Bronchi's cohesive ≤18%-moisture cubes minimize airborne crumbs for calmer swallowing."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("FITOTERAPI HERBAL KOREA 02 • BUAH PIR KOREA (LUTEOLIN) &amp; KUBIS SEGAR (VIT-U)", "KOREAN HERBAL NUTRITION 02 • KOREAN PEAR LUTEOLIN &amp; FRESH CABBAGE VITAMIN-U") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Kearifan Nutrisi Pernapasan Korea: Flavon Luteolin dari Pir Korea + S-Methylmethionine (Vitamin U) Kubis",
                  "Traditional Korean Respiratory Botanicals: Korean Pear Luteolin + Cabbage S-Methylmethionine (Vit-U)"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Dalam ilmu pangan tradisional dan modern Korea, sari Buah Pir Korea (Pyrus pyrifolia) dikenal kaya polifenol dan flavon Luteolin—fitonutrien antioksidan yang diteliti mendukung ketenangan epitel mukosa bronkus, meredam stres oksidatif saluran napas, serta menjaga kelembapan tenggorokan.",
                  "In both traditional Korean food science and modern phytochemistry, Korean Pear (Pyrus pyrifolia) is prized for its natural polyphenols and the flavone Luteolin—studied for helping calm bronchial mucosal sensitivity, moderating oxidative airway stress, and supporting throat moisture."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Formula ini dipadukan dengan ekstrak Kubis segar yang menyuplai Vitamin U (S-methylmethionine) dan sulforafan—merawat integritas lapisan pelindung mukosa tenggorokan sekaligus menenangkan mukosa lambung pada anjing senior yang sering menelan udara saat terengah-engah.",
                  "Paired with fresh Cabbage extract supplying Vitamin U (S-methylmethionine) and glucosinolate antioxidants—supporting both pharyngeal mucosal integrity and gastric lining comfort in senior or brachycephalic dogs prone to aerophagia (air swallowing) while panting."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-09-korean-pear-dandelion-cabbage-actives.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-09-korean-pear-dandelion-cabbage-actives.jpg" alt="Korean Pear Luteolin and Fresh Cabbage Vitamin U Botanical Actives" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>KOREAN PEAR (LUTEOLIN) + FRESH CABBAGE (VITAMIN U)</strong>' +
                '<span>' + tx("Ketenangan Epitel Saluran Napas • Perlindungan Mukosa Ganda Tenggorok &amp; Lambung", "Airway Epithelial Comfort • Dual Pharyngeal &amp; Gastric Mucosal Care") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: HYDROLYZED LAMB PEPTIDES + CARTILAGE SUPPORT & ZERO-SUGAR SLOW BAKING (s9-07 & s2-08) */
      '<section id="pdp5-dustfree-peptide" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:84px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-07-low-kda-peptide-ige-evasion-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-07-low-kda-peptide-ige-evasion-dark.jpg" alt="Low-Molecular Hydrolyzed Lamb Peptides Minimizing Mucosal Histamine Swelling" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>HYDROLYZED LAMB PEPTIDES + BOSWELLIA AKBA &amp; MSM</strong>' +
                '<span>' + tx("Menekan Edema Histamin Mukosa + Menutrisi Struktur Kolagen Cincin Tulang Rawan", "Lowering Mucosal Histamine Reactivity + Nourishing Cartilage Structural Matrix") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("IMUNOLOGI MUKOSA &amp; STRUKTUR TULANG RAWAN 03", "MUCOSAL IMMUNOLOGY &amp; CARTILAGE MATRIX 03") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Domba Terhidrolisis Rendah IgE + Boswellia AKBA &amp; MSM untuk Jaringan Tulang Rawan",
                  "Low-kDa Hydrolyzed Lamb Peptides + Boswellia AKBA &amp; MSM Cartilage Support"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Reaksi alergi makanan (pelepasan histamin sel mast) tidak hanya membuat kulit gatal, tetapi juga dapat memperparah pembengkakan mukosa saluran napas. Dengan menggunakan basis domba &amp; protein hewani terhidrolisis berberat molekul rendah (Bebas Babi), DAZZLE Soft Bronchi membantu mengurangi beban alergen sekaligus menyuplai asam amino pembangun jaringan.",
                  "Dietary histamine release does not merely affect skin—it can also contribute to mucosal congestion along sensitive airways. By utilizing Pork-Free low-molecular hydrolyzed lamb and animal peptides, DAZZLE Soft Bronchi lowers dietary allergen burden while delivering highly absorbable amino acids."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Selain menjaga sendi lutut patella, kehadiran Boswellia serrata (AKBA) dan sulfur organik MSM juga menyumbangkan blok pembangun glikosaminoglikan (GAG) yang menyusun jaringan tulang rawan di seluruh tubuh anjing senior.",
                  "Beyond cushioning kneecaps and hips, integrated Boswellia serrata (AKBA) and organic sulfur MSM supply glycosaminoglycan (GAG) structural precursors supporting connective cartilage tissues throughout aging toy breeds."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("PEMANGGANGAN LAMBAT GEN-2 (04) • TANPA GULA &amp; MANAJEMEN BERAT IDEAL", "2ND-GEN SLOW BAKING (04) • ZERO ADDED SUGAR &amp; HEALTHY WEIGHT CONTROL") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Kepadatan Kalori Terkendali (~2.950 kkal/kg) &amp; Tanpa Gula Tambahan agar Lemak Dada Tidak Menekan Napas",
                  "Moderate Energy Density (~2,950 kcal/kg) &amp; No Added Sugar to Avoid Thoracic Weight Pressure"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Dokter hewan mengingatkan bahwa kelebihan berat badan di sekitar leher dan rongga dada memperberat kerja napas anjing ras kecil yang memiliki trakea sensitif. DAZZLE Soft Bronchi dipanggang perlahan tanpa sirup gula dengan lemak terukur ≥10,0% (12,2% DM • ~2.950 kkal/kg), membantu menjaga tubuh anjing tetap ramping sekaligus tetap empuk berkat penguncian gliserin nabati pangan.",
                  "Veterinarians note that excess fat around the neck and chest increases breathing effort in trachea-sensitive dogs. Slow-baked with no added sugar and calibrated moderate fat (≥10.0% / 12.2% DM • ~2,950 kcal/kg modeled ME), DAZZLE Soft Bronchi helps maintain lean thoracic condition while staying pillowy soft via food-grade vegetable glycerin."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" alt="Zero-Sugar Low-Temperature Hand-Cut Slow Baking Process" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>MODERATE ~2,950 KCAL/KG • NO ADDED SUGAR</strong>' +
                '<span>' + tx("Menjaga Berat Badan Ramping agar Pernapasan Ringan • Masa Simpan Tersegel 18 Bulan", "Supports Lean Thoracic Weight for Easier Breathing • 18-Month Sealed Shelf-Life Target") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: SENIOR MASTICATION, 50:50 TOPPER & 4x200G HERMETIC POUCHES (s9-06, s9-08, s9-09) */
      '<section id="pdp5-senior-pouches" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("KENYAMANAN MAKAN HARIAN &amp; KEMASAN ANTI-LEMBAP TROPIS", "DAILY FEEDING COMFORT &amp; TROPICAL BARRIER PROTECTION") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Mudah Dikunyah Anjing Senior, Fleksibel sebagai Topper 50:50 &amp; Tetap Segar dalam 4 Pouch @200g", "Effortless for Senior Jaws, Versatile as a 50:50 Topper &amp; Kept Fresh via 4×200g Pouches") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:30px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-06-senior-gentle-bite-18pct-soft-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-06-senior-gentle-bite-18pct-soft-bright.jpg" alt="Senior Toy Dog Comfortably Eating Tender ≤18% Soft Cubes Without Coughing" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">05 • TENANG SAAT MENELAN</span>' +
                '<h3 class="dzr-h3">' + tx("Kunyah Lembut Tanpa Perlu Memecah Butiran Keras", "Calm Mastication Without Hard-Pellet Shattering") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Ideal untuk Pomeranian, Yorkie, atau Pug senior yang mudah terengah-engah saat makan. Tekstur empuk ≤18% mudah dikunyah perlahan dan juga nyaman diberikan sebutir demi sebutir sebagai camilan fungsional harian.",
                     "Suited for senior Pomeranians, Yorkies, or Pugs that pant easily at the bowl. The tender ≤18% bite compresses smoothly and also works nicely piece-by-piece as a functional daily reward.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-08-topper-5050-dry-soft-synergy-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-08-topper-5050-dry-soft-synergy-bright.jpg" alt="50:50 Dual-Texture Feeding Combining Dry Kibble and Soft Bronchi Cubes" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">06 • SINERGI TOPPER 50:50</span>' +
                '<h3 class="dzr-h3">' + tx("Sajikan Penuh atau Campur 50:50 dengan Kibble 5mm / 7mm", "Feed as a Complete Diet or 50:50 Functional Topper") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Dapat disajikan sebagai makanan utama penuh setiap hari, atau dipadukan 50:50 di atas DAZZLE Small Breed 5mm / All-Stage 7mm untuk menambah asupan Luteolin Pir Korea &amp; Vitamin U dengan biaya harian lebih hemat.",
                     "Serve as a complete sole meal or blend 50:50 over DAZZLE Small Breed 5mm / All-Stage 7mm to add daily Korean Pear Luteolin and Cabbage Vitamin-U phytonutrients economically.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-09-four-200g-inner-pouches-aw-lock-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-09-four-200g-inner-pouches-aw-lock-dark.jpg" alt="4 Individually Sealed 200g NO AIR-HOLE Inner Pouches Inside 800g Box" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">07 • 4 × 200G POUCH KEDAP</span>' +
                '<h3 class="dzr-h3">' + tx("3 Pouch Lainnya Tetap Tersegel Segar Saat 1 Pouch Dibuka", "3 Inner Pouches Stay Factory-Sealed While You Feed Pack #1") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Setiap boks 800g berisi 4 pouch aluminium NO AIR-HOLE @200g yang tersegel independen—menjaga kubus tidak mengeras akibat angin AC maupun terpapar kelembapan tropis 75–90% di Indonesia.",
                     "Every 800g box houses four independently heat-sealed 200g NO AIR-HOLE foil pouches—keeping cubes from drying hard in AC air or absorbing Indonesia's 75–90% ambient humidity.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 9-INGREDIENT FUNCTIONAL ANATOMY BREAKDOWN */
      '<section id="pdp5-ingredients" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI KOMPOSISI • ANATOMI FUNGSIONAL 9 KOMPONEN SOFT BRONCHI", "INGREDIENT TRANSPARENCY • 9-COMPONENT AIRWAY &amp; MUCOSAL ANATOMY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peran Biologis Setiap Bahan Inti di Dalam DAZZLE Soft Hand-Cook — Bronchi", "Biological Function of Every Core Ingredient in DAZZLE Soft — Bronchi") +
          '</h2>' +

          '<div class="dzr-ing-grid" style="margin-top:28px;">' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">01 • AIRWAY FLAVONOID</span><h3>' + tx("Ekstrak Buah Pir Korea (Luteolin)", "Korean Pear Extract (Luteolin)") + '</h3><p>' + tx("Kaya flavon Luteolin &amp; polifenol alami untuk merawat ketenangan selaput lendir trakea-bronkus dan kelembapan tenggorokan.", "Supplies natural flavone Luteolin and polyphenols soothing delicate tracheal and bronchial mucosal lining.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">02 • MUCOSAL SHIELD</span><h3>' + tx("Kubis Segar (Vitamin U)", "Fresh Cabbage (Vitamin U)") + '</h3><p>' + tx("Mengandung S-methylmethionine (Vitamin U) yang menopang pertahanan epitel mukosa faring maupun lapisan lambung sensitif.", "Delivers S-methylmethionine (Vitamin U) supporting protective mucosal epithelium across pharynx and stomach.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">03 • LOW-kDA LAMB</span><h3>' + tx("Peptida Domba Terhidrolisis", "Hydrolyzed Lamb &amp; Animal Peptides") + '</h3><p>' + tx("Protein Bebas Babi yang dipecah menjadi peptida molekul rendah guna membantu menekan reaksi alergi IgE &amp; mudah diserap.", "Pork-Free lamb and animal proteins enzymatically cleaved into low-molecular peptides to lower IgE reactivity.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">04 • CARTILAGE MATRIX</span><h3>Boswellia Serrata (AKBA) + MSM</h3><p>' + tx("Modulasi jalur 5-LOX dan pasokan sulfur organik pembentuk glikosaminoglikan tulang rawan sendi serta jaringan ikat.", "5-LOX modulation plus bio-available organic sulfur supporting articular joints and structural cartilage GAGs.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">05 • UMAMI &amp; IMMUNITY</span><h3>' + tx("PROTAM Fermentasi &amp; L-Lysine", "Fermented PROTAM &amp; L-Lysine") + '</h3><p>' + tx("Asam amino bebas hasil fermentasi untuk mendukung ketahanan mukosa pernapasan sekaligus rasa umami alami rendah garam.", "Fermentation-derived free L-amino acids supporting respiratory mucosal defense and low-sodium savory appeal.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">06 • ANTI-INFLAMMATORY LIPID</span><h3>' + tx("Omega-3 Laut (EPA &amp; DHA)", "Marine Omega-3 (EPA &amp; DHA)") + '</h3><p>' + tx("Asam lemak esensial untuk keseimbangan respons peradangan jaringan lunak serta menjaga kelembutan kulit dan bulu.", "Essential marine fatty acids supporting balanced tissue comfort alongside supple skin and coat gloss.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">07 • DUST-FREE TEXTURE</span><h3>' + tx("Gliserin Nabati Pangan (Tanpa Gula)", "Food-Grade Vegetable Glycerin") + '</h3><p>' + tx("Mengunci kelembapan empuk ≤18% tanpa serbuk debu yang mengiritasi tenggorokan dan tanpa tambahan sirup gula.", "Locks in cohesive, low-dust ≤18% tenderness without throat-irritating dry crumbs or added sucrose.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">08 • GUT-LUNG AXIS</span><h3>' + tx("Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics") + '</h3><p>' + tx("L. paracasei, B. bifidum, dan B. longum + prebiotik untuk keseimbangan imun sistemik poros usus-paru (gut-lung axis).", "L. paracasei, B. bifidum, and B. longum plus prebiotics supporting systemic gut-mucosal immune balance.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">09 • INDOOR AIR HYGIENE</span><h3>' + tx("Yucca Schidigera 60% &amp; Tokoferol", "60% Yucca &amp; Natural Tocopherols") + '</h3><p>' + tx("Membantu mengurangi uap gas amonia dari feses di dalam kamar sehingga udara pernapasan anjing di ruangan tetap bersih.", "Helps curb volatile fecal ammonia indoors—keeping ambient room air cleaner for airway-sensitive indoor dogs.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: INTERACTIVE DUAL-MODE CALCULATOR (SOLE SOFT VS 50:50 TOPPER 5MM/7MM) & MACRO CUBE VIEW (s5-05) */
      '<section id="pdp5-calc-dual" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR PORSI HARIAN &amp; TOPPER 50:50 (SOFT BRONCHI)", "BRONCHI PORTION &amp; 50:50 TOPPER CALCULATOR") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Gram Harian &amp; Durasi Pouch 200g / Boks 800g", "Estimate Daily Grams &amp; 200g Inner Pouch / 800g Box Duration") + '</h3>' +
              '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 16px;">' +
                tx("Dimodelkan pada ~2.950 kkal/kg (Soft), ~3.428 kkal/kg (Dry 5mm), dan ~3.360 kkal/kg (Dry 7mm) via rumus NRC (70 × BB^0,75). Gunakan harness dada (bukan kalung leher) saat mengajak jalan anjing sensitif trakea.", "Modeled at ~2,950 kcal/kg (Soft), ~3,428 kcal/kg (Dry 5mm), and ~3,360 kcal/kg (Dry 7mm) via NRC (70 × BW^0.75). Tip: pair airway nutrition with a chest harness instead of a neck collar on walks.") +
              '</p>' +

              '<div class="dzr-grid-3" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="pdp5-wt">' + tx("Berat Anjing (Kg)", "Dog Weight (Kg)") + '</label>' +
                  '<input type="number" id="pdp5-wt" min="0.6" max="30.0" step="0.2" value="3.2">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp5-mode">' + tx("Mode Penyajian", "Feeding Mode") + '</label>' +
                  '<select id="pdp5-mode">' +
                    '<option value="sole" selected>' + tx("Pakan Utama Soft Penuh", "Sole Soft Meal") + '</option>' +
                    '<option value="topper5mm">' + tx("50:50 + Dry Small 5mm", "50:50 + Dry 5mm") + '</option>' +
                    '<option value="topper7mm">' + tx("50:50 + Dry All 7mm", "50:50 + Dry 7mm") + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp5-st">' + tx("Profil Usia", "Life Profile") + '</label>' +
                  '<select id="pdp5-st">' +
                    '<option value="1.45" selected>' + tx("Dewasa Rumahan (1,45×)", "Indoor Adult (1.45×)") + '</option>' +
                    '<option value="1.20">' + tx("Senior 7+ / Jaga Berat (1,20×)", "Senior 7+ / Lean (1.20×)") + '</option>' +
                    '<option value="1.90">' + tx("Puppy Tumbuh (1,90×)", "Growing Puppy (1.90×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-pdp5-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" alt="Macro View of Cohesive Low-Dust ≤18% Moisture Soft Bronchi Cubes" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>COHESIVE LOW-DUST SOFT CUBE (≤18% MOISTURE)</strong>' +
                '<span>' + tx("Minim Remah Terhirup • Lembut di Tenggorokan • Tanpa Pewarna atau Gula", "Minimal Inhaled Crumbs • Gentle on Pharynx • No Artificial Dyes or Added Sugar") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: 1.5–12.0 KG FEEDING TABLE, PACK SELECTOR & ORIGINAL ARCHIVE GALLERY (s9-10) */
      '<section id="pdp5-table-packs" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TABEL ACUAN TAKARAN HARIAN (1,5 – 12,0 KG) &amp; PILIHAN KEMASAN", "DAILY FEEDING CHART (1.5 – 12.0 KG) &amp; OFFICIAL PACK FORMATS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Panduan Porsi Harian Anjing Sensitif Trakea &amp; Format Kemasan Resmi", "Modeled Airway-Care Daily Feeding Guide &amp; Official Packaging") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~2.950 kkal/kg; takaran aktual umumnya disesuaikan sekitar ±15% menurut aktivitas dan kondisi tubuh agar berat badan tetap ideal dan tidak menekan rongga dada.",
              "Portions below are modeled from NRC (70 × BW^0.75) at ~2,950 kcal/kg; typical feeding varies by ±15% according to activity and Body Condition Score to maintain a lean, easy-breathing physique."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin:24px 0 48px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th>' +
                '<th>RER</th>' +
                '<th>' + tx("Pakan Utama Dewasa (1,45×)", "Sole Soft Adult (1.45×)") + '</th>' +
                '<th>' + tx("Senior / Ramping (1,20×)", "Senior / Lean (1.20×)") + '</th>' +
                '<th>' + tx("Mode Topper 50:50 (Soft + Dry 5mm)", "50:50 Mix (Soft + Dry 5mm)") + '</th>' +
                '<th>' + tx("Durasi 1 Pouch 200g (Senior)", "200g Pouch (Senior)") + '</th>' +
                '<th>' + tx("Durasi Boks 800g (Utama / Topper)", "800g Box (Sole / Topper)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1.5 Kg</strong> (Yorkie / Chihuahua Mungil)</td><td>~95 kcal</td><td class="dzr-mono">~47 g/hr</td><td class="dzr-mono">~39 g/hr</td><td>~23g Soft + ~20g Dry</td><td>~5.1 ' + tx("hr", "d") + '</td><td>~17.0 / ~34.8 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>2.5 Kg</strong> (Pomeranian / Toy Poodle)</td><td>~139 kcal</td><td class="dzr-mono">~68 g/hr</td><td class="dzr-mono">~57 g/hr</td><td>~34g Soft + ~29g Dry</td><td>~3.5 ' + tx("hr", "d") + '</td><td>~11.8 / ~23.5 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>3.5 Kg</strong> (Maltese / Pomeranian Dewasa)</td><td>~179 kcal</td><td class="dzr-mono">~88 g/hr</td><td class="dzr-mono">~73 g/hr</td><td>~44g Soft + ~38g Dry</td><td>~2.7 ' + tx("hr", "d") + '</td><td>~9.1 / ~18.2 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>5.0 Kg</strong> (Shih Tzu / Bichon / Mini Poodle)</td><td>~234 kcal</td><td class="dzr-mono">~115 g/hr</td><td class="dzr-mono">~95 g/hr</td><td>~58g Soft + ~50g Dry</td><td>~2.1 ' + tx("hr", "d") + '</td><td>~7.0 / ~13.8 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>7.5 Kg</strong> (Pug / Cavalier / Pekingese)</td><td>~317 kcal</td><td class="dzr-mono">~156 g/hr</td><td class="dzr-mono">~129 g/hr</td><td>~78g Soft + ~67g Dry</td><td>~1.6 ' + tx("hr", "d") + '</td><td>~5.1 / ~10.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>10.0 Kg</strong> (French Bulldog / Spitz)</td><td>~394 kcal</td><td class="dzr-mono">~193 g/hr</td><td class="dzr-mono">~160 g/hr</td><td>~97g Soft + ~83g Dry</td><td>~1.3 ' + tx("hr", "d") + '</td><td>~4.1 / ~8.2 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>12.0 Kg</strong> (Boston Terrier / Beagle Senior)</td><td>~451 kcal</td><td class="dzr-mono">~222 g/hr</td><td class="dzr-mono">~183 g/hr</td><td>~111g Soft + ~95g Dry</td><td>~1.1 ' + tx("hr", "d") + '</td><td>~3.6 / ~7.2 ' + tx("hari", "days") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* PANORAMIC SOFT GEN-2 PACKAGING SHOWCASE (s9-10) */
          '<div class="dzr-visual-card" style="margin-bottom:28px;">' +
            '<img src="./storage/rebuilt_s09/s9-10-soft-40g-800g-4pack-b2b-pano.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-10-soft-40g-800g-4pack-b2b-pano.jpg" alt="DAZZLE 2nd-Gen Soft Bronchi Packaging Lineup: 40g Trial Sachet and 800g Box with 4x200g Inner Pouches" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>OFFICIAL 2ND-GEN SOFT BRONCHI PACKAGING</strong>' +
              '<span>' + tx("Sachet Uji 40g &amp; Boks 800g (4 × 200g Pouch Aluminium Kedap NO AIR-HOLE)", "40g Trial Pack &amp; 800g Box (4 × 200g Sealed NO AIR-HOLE Foil Pouches)") + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-pack-selector">' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="40g Single-Serve Soft Bronchi Trial Pack (Gentle Chew & Swallow Test)">' +
              '<small>FORMAT 01 • UJI KUNYAH &amp; MENELAN</small>' +
              '<strong>40g Soft Trial Sachet</strong>' +
              '<span>' + tx("Uji langsung betapa tenangnya anjing Pomeranian/Yorkie/Senior Anda mengunyah kubus lembut minim serbuk ini.", "Observe how calmly your Pomeranian, Yorkie, Pug, or Senior dog chews these low-dust tender cubes.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice is-selected" data-dzr-pack="800g Box (4 × 200g Individually Sealed Inner Pouches)">' +
              '<small>FORMAT 02 • BOKS UTAMA 4 POUCH KEDAP</small>' +
              '<strong>800g Box (200g × 4 Pouches)</strong>' +
              '<span>' + tx("4 pouch kedap @200g menjaga kelembapan ≤18% tetap segar &amp; tidak mengeras di ruangan ber-AC.", "Four sealed 200g inner packs keep ≤18% softness fresh without hardening in air-conditioned rooms.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="Dual Soft Care Combo (Soft Bronchi 800g + Soft Tear Stains 800g)">' +
              '<small>FORMAT 03 • PAKET PERAWATAN GANDA RAS TOY</small>' +
              '<strong>Combo Bronchi + Tear Stains</strong>' +
              '<span>' + tx("Pilihan populer pemilik Pomeranian, Maltese &amp; Poodle senior untuk rotasi perawatan napas &amp; area mata.", "Popular pairing for toy &amp; senior dogs needing both gentle airway comfort and periocular care.") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-bottom:56px;">' +
            '<a class="dzr-btn dzr-btn-primary" id="dzr-pdp5-wa-buy" href="#" target="_blank" rel="noopener">💬 ' + tx("Tanya Pembelian / Kemasan Ini via WhatsApp →", "Inquire About This Pack via WhatsApp →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">🛒 ' + tx("Cek di Ekosistem sisPet.id ↗", "Check on sisPet.id ↗") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html?sku=SOFT-BRONCHI-800G">🤝 ' + tx("Partnership Klinik / Salon / Toko", "Clinic / Salon / Store Partnership") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./shop.html">' + tx("Kembali ke Katalog 5 Produk →", "Back to All 5 Formulas →") + '</a>' +
          '</div>' +

          (PDP5_ORIGINAL_IMAGES.length > 0
            ? '<div style="border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP FOTO KEMASAN &amp; DETAIL ASLI SOFT BRONCHI", "COMPLETE ORIGINAL PRODUCT PHOTO ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Soft Hand-Cook Bronchi (Klik Gambar untuk Memperbesar)", "Preserved Original Photos for Soft Hand-Cook Bronchi (Click to Zoom)") + '</h3>' +
                '<div class="dzr-pdp-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          (PDP5_KR_INFOGRAPHICS.length > 0
            ? '<div style="margin-top:44px;">' +
                '<span class="dzr-eyebrow is-orange">KOREAN OFFICIAL DETAIL INFOGRAPHICS</span>' +
                '<div class="dzr-kr-strip">' + krStripHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var wtIn    = document.getElementById("pdp5-wt");
    var modeSel = document.getElementById("pdp5-mode");
    var stSel   = document.getElementById("pdp5-st");

    if (wtIn) {
      wtIn.value = dogWeightKg;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.4) { dogWeightKg = v; updateBronchiSoftCalculator(); }
      });
    }
    if (modeSel) {
      modeSel.value = feedMode;
      modeSel.addEventListener("change", function () {
        feedMode = modeSel.value || "sole";
        updateBronchiSoftCalculator();
      });
    }
    if (stSel) {
      stSel.value = String(stageMult);
      stSel.addEventListener("change", function () {
        stageMult = parseFloat(stSel.value) || 1.45;
        updateBronchiSoftCalculator();
      });
    }

    root.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPack = btn.getAttribute("data-dzr-pack") || selectedPack;
        syncPackSelection();
      });
    });

    updateBronchiSoftCalculator();
    syncPackSelection();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPdp5SoftBronchi();
      if (window.DZR) DZR.onLangChange(renderPdp5SoftBronchi);
    });
  } else {
    renderPdp5SoftBronchi();
    if (window.DZR) DZR.onLangChange(renderPdp5SoftBronchi);
  }
})();