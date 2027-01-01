/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 9/20 — Technical Product Dossier #1: Dog Small Breed Lamb & Rice (5mm)
   Target Pages: product__dazzle-small-breed-dog-food.html & id__ counterpart
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-6 sisPet visuals (rebuilt_s06/s6-01..s6-10),
     preserved original product gallery photos, and Korean detail infographics
   ========================================================================== */
(function () {
  "use strict";

  var PDP1_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0125.png", "./storage/img_0126.jpg", "./storage/img_0127.jpg", "./storage/img_0128.jpg", "./storage/img_0077.jpg", "./storage/img_0133.png", "./storage/img_0134.png", "./storage/img_0135.png", "./storage/img_0136.png", "./storage/img_0137.jpg", "./storage/img_0138.png", "./storage/img_0139.png", "./storage/img_0140.png", "./storage/img_0141.jpg", "./storage/img_0142.png", "./storage/img_0143.png", "./storage/img_0144.jpg", "./storage/img_0145.png", "./storage/img_0146.jpg", "./storage/img_0147.png", "./storage/img_0148.png", "./storage/img_0149.jpg", "./storage/img_0017.png"];
  var PDP1_KR_INFOGRAPHICS = ["./storage/kr-detail/smallbreed-dog/kr_01.png", "./storage/kr-detail/smallbreed-dog/kr_02.jpg", "./storage/kr-detail/smallbreed-dog/kr_03.jpg", "./storage/kr-detail/smallbreed-dog/kr_04.jpg", "./storage/kr-detail/smallbreed-dog/kr_05.jpg", "./storage/kr-detail/smallbreed-dog/kr_06.png", "./storage/kr-detail/smallbreed-dog/kr_07.png", "./storage/kr-detail/smallbreed-dog/kr_08.png", "./storage/kr-detail/smallbreed-dog/kr_09.png", "./storage/kr-detail/smallbreed-dog/kr_10.jpg", "./storage/kr-detail/smallbreed-dog/kr_11.png", "./storage/kr-detail/smallbreed-dog/kr_12.png", "./storage/kr-detail/smallbreed-dog/kr_13.png", "./storage/kr-detail/smallbreed-dog/kr_14.jpg", "./storage/kr-detail/smallbreed-dog/kr_15.png", "./storage/kr-detail/smallbreed-dog/kr_16.png", "./storage/kr-detail/smallbreed-dog/kr_17.jpg", "./storage/kr-detail/smallbreed-dog/kr_18.png", "./storage/kr-detail/smallbreed-dog/kr_19.jpg", "./storage/kr-detail/smallbreed-dog/kr_20.png", "./storage/kr-detail/smallbreed-dog/kr_21.png", "./storage/kr-detail/smallbreed-dog/kr_22.jpg"];

  var ME_KCAL_KG   = 3428;
  var petWeightKg  = 3.2;
  var stageMult    = 1.6;
  var petCount     = 1;
  var selectedPack = "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch";

  function updateToyCalculator() {
    var out = document.getElementById("dzr-pdp1-calc-out");
    if (!out || !window.DZR) return;
    var tx  = DZR.tx;
    var res = DZR.calcRation(petWeightKg, stageMult, ME_KCAL_KG, petCount);

    out.innerHTML =
      '<div class="dzr-calc-stat"><small>' + tx("Estimasi Porsi / Ekor", "Est. Daily Ration / Dog") + '</small><strong>~' + res.gramsPerPet + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Kalori Harian (DER)", "Modeled Daily DER") + '</small><strong>~' + res.derKcal + ' kcal</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Sachet 70g", "One 70g Trial Sachet") + '</small><strong>~' + res.days70g + tx(" hari", " days") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi Pouch 1,50 Kg", "1.50 Kg Zipper Pouch") + '</small><strong>~' + res.days1500g + tx(" hari", " days") + '</strong></div>';
  }

  function syncPackSelection() {
    if (!window.DZR) return;
    var tx = DZR.tx;
    document.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-dzr-pack") === selectedPack);
    });
    var waConsumer = document.getElementById("dzr-pdp1-wa-buy");
    if (waConsumer) {
      waConsumer.setAttribute("href", DZR.waLink(tx(
        "Halo Layanan Konsumen DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan ketersediaan DAZZLE Dog Small Breed Lamb & Rice (5mm) — Kemasan Pilihan: " + selectedPack,
        "Hello DAZZLE Indonesia Consumer Care (PT. SISTAR Indonesia), I would like to inquire about DAZZLE Dog Small Breed Lamb & Rice (5mm) — Selected Pack: " + selectedPack
      )));
    }
  }

  function renderPdp1SmallBreed() {
    var root = document.getElementById("dzr-pdp1-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var origGalleryHtml = PDP1_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-pdp-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Small Breed 5mm Original Product Photo ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var krStripHtml = PDP1_KR_INFOGRAPHICS.map(function (src, idx) {
      return '<img src="' + src + '" alt="DAZZLE Small Breed Korean Official Detail Infographic ' + (idx + 1) + '" loading="lazy">';
    }).join("");

    root.innerHTML =
      /* QUICK TECHNICAL SECTION ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SPESIFIKASI FORMULA 01:", "FORMULA 01 SPECS:") + '</span>' +
        '<a href="#pdp1-mandible">' + tx("01. Ergonomi Rahang 5mm &amp; +39,5% Enzim", "01. 5mm Jaw Ergonomics &amp; +39.5% Enzyme Ratio") + '</a>' +
        '<a href="#pdp1-lamb-patella">' + tx("02. Domba Australia &amp; Sendi Patella (MPL)", "02. Australian Lamb &amp; Patella (MPL) Care") + '</a>' +
        '<a href="#pdp1-premix-energy">' + tx("03. PREMIX 99,15% &amp; Energi Alometrik", "03. 99.15% PREMIX &amp; Allometric Energy") + '</a>' +
        '<a href="#pdp1-ingredients">' + tx("04. Anatomi 9 Bahan Fungsional", "04. 9-Ingredient Functional Anatomy") + '</a>' +
        '<a href="#pdp1-hygiene-calc">' + tx("05. Kalkulator Porsi &amp; Metode Pha Nước", "05. Portion Calc &amp; Warm-Water Puppy Guide") + '</a>' +
        '<a href="#pdp1-table-packs">' + tx("06. Tabel 1–9 Kg, Kemasan &amp; Galeri Asli", "06. 1–9 Kg Chart, Packs &amp; Original Gallery") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + SMALL BREED 5MM TECHNICAL OVERVIEW (s6-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-pdp-switcher" aria-label="5 Formulas Switcher">' +
            '<a class="dzr-pdp-sw-link is-current" href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed 5mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage 7mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat FLUTD 32% CP</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Tear Stains</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FORMULA KLINIS ANJING 01 • KIBBLE MIKRO 5,0 MM • BEBAS BABI", "CANINE CLINICAL FORMULA 01 • 5.0 MM MICRO-KIBBLE • PORK-FREE") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Dog Small Breed — Lamb &amp; Rice (Kibble Mikro 5,0 mm, Sendi Patella &amp; DAZZLE PREMIX)",
                  "DAZZLE Dog Small Breed — Lamb &amp; Rice (5.0 mm Micro-Kibble, Patella Care &amp; DAZZLE PREMIX)"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Dirancang khusus di fasilitas ruang bersih HACCP Korea untuk fisiologi unik anjing ras kecil &amp; toy (<10 kg). Memadukan butiran mikro berpori 5,0 mm (rasio permukaan penetrasi enzim lambung sekitar 39,5% lebih tinggi dibanding kibble 7 mm), domba Australia Bebas Babi &amp; kompleks asam amino fermentasi PROTAM (28,0% protein / 31,1% DM), kepadatan energi ~3.428 kkal/kg, dukungan sendi lutut patella Boswellia AKBA + MSM, Sinbiotik 3 Galur, serta Yucca 60%.",
                  "Precision-crafted in Korean closed-loop HACCP cleanrooms for the distinct physiology of toy and small-breed dogs (<10 kg). Unites an aerated 5.0 mm micro-sphere (roughly 39.5% higher gastric-enzyme surface-to-volume ratio than 7 mm kibbles), Pork-Free Australian lamb &amp; fermented PROTAM amino acids (28.0% CP / 31.1% DM), ~3,428 kcal/kg modeled energy density, Boswellia AKBA + MSM medial-patella joint support, 3-Strain Synbiotics, and 60% Yucca odor control."
                ) +
              '</p>' +

              '<div class="dzr-breed-row">' +
                '<span class="dzr-breed-chip">Maltese &amp; Maltipoo</span>' +
                '<span class="dzr-breed-chip">Toy &amp; Mini Poodle</span>' +
                '<span class="dzr-breed-chip">Pomeranian</span>' +
                '<span class="dzr-breed-chip">Bichon Frise</span>' +
                '<span class="dzr-breed-chip">Shih Tzu &amp; Pug</span>' +
                '<span class="dzr-breed-chip">Yorkshire &amp; Chihuahua</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#pdp1-hygiene-calc">' + tx("Hitung Takaran Harian Anjing Anda ↓", "Calculate Your Toy Dog's Daily Ration ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#pdp1-table-packs">' + tx("Pilih Kemasan (70g / 1,5 Kg / 15 Kg) ↓", "Choose Pack Size (70g / 1.5 Kg / 15 Kg) ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-01-small-breed-5mm-hero-editorial.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-01-small-breed-5mm-hero-editorial.jpg" alt="DAZZLE Dog Small Breed Lamb and Rice 5mm Micro-Kibble">' +
              '<div class="dzr-visual-caption">' +
                '<strong>5.0 MM AERATED MICRO-SPHERE • ALL LIFE STAGES</strong>' +
                '<span>' + tx("Sachet Uji 70g • Pouch Zipper 1,50 Kg • Sak Katup 15,00 Kg", "70g Trial Sachet • 1.50 Kg Top-Zipper • 15.00 Kg Air-Valve") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER RIBBON */
          '<div class="dzr-ga-ribbon">' +
            '<div class="dzr-ga-tile"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>≥ 28.0%</strong><span>31.1% Dry Matter</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>≥ 15.0%</strong><span>16.7% DM (Toy Energy)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Serat / Abu", "Fiber / Ash") + '</small><strong>≤ 4.0 / 9.5%</strong><span>Low-Ash Clean Digest</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Kalsium : Fosfor", "Calcium : Phos") + '</small><strong>1.25 : 1</strong><span>Ca ≥1.0% • P ≥0.8%</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Est. Energi (ME)", "Modeled ME") + '</small><strong>~3,428</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Ukuran Kibble", "Kibble Diameter") + '</small><strong>5.0 mm</strong><span>SA/V = 1.20 mm⁻¹</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: 5.0 MM MANDIBLE ERGONOMICS & +39.5% GASTRIC ENZYME SURFACE RATIO (s6-02 & s6-03) */
      '<section id="pdp1-mandible" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-02-toy-jaw-5mm-micro-ergonomics.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-02-toy-jaw-5mm-micro-ergonomics.jpg" alt="Toy Breed Mandible Dental Ergonomics and 5.0 mm Micro-Kibble" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>TOY-BREED MANDIBLE &amp; PREMOLAR FIT (5.0 MM)</strong>' +
                '<span>' + tx("Volume ~65,4 mm³ (vs ~179,6 mm³ pada Kibble Standar 7 mm)", "~65.4 mm³ Spherical Volume (vs ~179.6 mm³ in Standard 7 mm)") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("BIOMEKANIKA MULUT RAS TOY 01 • MENGAPA 5,0 MM PENTING", "TOY-BREED ORAL BIOMECHANICS 01 • WHY 5.0 MM MATTERS") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengurangi Kebiasaan Menelan Utuh Tanpa Mengunyah pada Rahang Anjing Mungil",
                  "Reducing Unchewed Gulping &amp; Post-Meal Regurgitation in Petite Toy-Breed Jaws"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Anjing seberat 1,8 hingga 5,0 kg (seperti Pomeranian, Maltese, Chihuahua, dan Toy Poodle) memiliki lengkung rahang bawah yang sempit serta gigi premolar rapat. Ketika diberi kibble standar 8–10 mm, banyak anjing kecil enggan memecah butiran keras sehingga menelannya bulat-bulat—memicu ketidaknyamanan menelan atau regurgitasi pasca-makan.",
                  "Dogs weighing 1.8 to 5.0 kg (such as Pomeranians, Maltese, Chihuahuas, and Toy Poodles) have narrow mandibular arches and crowded premolars. Faced with standard 8–10 mm pellets, many toy dogs either abandon the bowl or swallow pellets whole—leading to gulping discomfort and post-meal regurgitation."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Dengan diameter mikro 5,0 mm (volume sferis sekitar 65,4 mm³—kira-kira sepertiga volume kibble 7 mm), setiap butir pas di antara puncak gigi geraham kecil untuk dikunyah renyah secara alami.",
                  "Engineered to a 5.0 mm micro-diameter (~65.4 mm³ modeled spherical volume—roughly one-third the bulk of a 7 mm kibble), each piece seats comfortably between miniature premolar cusps for natural crunching."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("FISIKA PENCERNAAN 02 • RASIO PERMUKAAN ENZIM +39,5%", "DIGESTIVE PHYSICS 02 • +39.5% ENZYME CONTACT SURFACE RATIO") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Hukum Luas Permukaan terhadap Volume (SA/V = 3/r): Penetrasi Asam Lambung &amp; Pepsin Lebih Cepat",
                  "Surface-Area-to-Volume Physics (SA/V = 3/r): Faster Gastric Pepsin &amp; Lipase Penetration"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Dalam pendekatan geometri partikel sferis, rasio luas permukaan terhadap volume berbanding terbalik dengan jari-jari (SA/V = 3/r). Butiran 5,0 mm (r = 2,5 mm) memiliki rasio ~1,20 mm⁻¹ dibanding ~0,86 mm⁻¹ pada butiran 7,0 mm (r = 3,5 mm)—memberikan bidang kontak sekitar 39,5% (~40%) lebih luas per gram pakan bagi penetrasi enzim pepsin lambung dan amilase/lipase pankreas di saluran cerna ras kecil yang pendek.",
                  "In spherical particle geometry, surface-area-to-volume ratio scales inversely with radius (SA/V = 3/r). A 5.0 mm micro-kibble (r = 2.5 mm) achieves ~1.20 mm⁻¹ compared with ~0.86 mm⁻¹ in a 7.0 mm kibble (r = 3.5 mm)—exposing ~39.5% (~40%) more outer surface area per gram of food to gastric HCl, pepsin, and pancreatic enzymes inside a toy dog's short GI tract."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-03-gastric-enzyme-sav40-penetration.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-03-gastric-enzyme-sav40-penetration.jpg" alt="Gastric Enzyme Penetration Across 5mm Micro-Kibble Surface Area" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>+39.5% (~40%) HIGHER SURFACE-TO-VOLUME RATIO</strong>' +
                '<span>' + tx("1,20 mm⁻¹ (5 mm) vs 0,86 mm⁻¹ (7 mm) • Cerna Cepat Minim Kembung", "1.20 mm⁻¹ (5 mm) vs 0.86 mm⁻¹ (7 mm) • Rapid Gentle Digestion") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: PORK-FREE AUSTRALIAN LAMB & MEDIAL PATELLAR LUXATION (MPL) JOINT CARE (s6-04 & s6-05) */
      '<section id="pdp1-lamb-patella" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:84px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-04-australian-lamb-rice-hypoallergenic.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-04-australian-lamb-rice-hypoallergenic.jpg" alt="Pork-Free Australian Lamb Gelatinized White Rice and Fermented Amino Acids" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>AUSTRALIAN LAMB + PROTAM + WHITE RICE</strong>' +
                '<span>' + tx("Formulasi Bebas Babi • Target 0% VBN • Cerna Pepsin Tinggi", "Pork-Free Formulation • 0% VBN Freshness Target • High Pepsin Digestibility") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("DERMATOLOGI &amp; PROTEIN BERSIH 03 • RAMAH KULIT RAS KECIL", "CLEAN PROTEIN &amp; DERMAL CARE 03 • TOY-BREED SKIN COMFORT") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Domba Australia Bebas Babi, Unggas Rendah Abu &amp; Beras Putih Matang untuk Kulit dan Bulu Bersih",
                  "Pork-Free Australian Lamb, Low-Ash Poultry &amp; Gelatinized White Rice for Sensitive Skin"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ras anjing berbulu putih dan panjang di iklim tropis (Maltese, Bichon, Shih Tzu, Poodle) sering mengalami kemerahan sela jari kaki atau telinga bila terpapar tepung daging campuran berabu tinggi. DAZZLE memadukan domba Australia, unggas murni Korea (target kesegaran 0% VBN), kompleks asam amino fermentasi PROTAM (>12% L-Lysine), serta beras putih tergelatinisasi HTST dengan Omega-3/6 seimbang.",
                  "White- and long-coated toy breeds living in tropical climates (Maltese, Bichon, Shih Tzu, Toy Poodle) often experience paw-licking or ear redness on oxidized mixed meat meals. DAZZLE combines Australian lamb, low-ash Korean poultry (0% VBN freshness standard), fermented PROTAM free amino acids (>12% L-Lysine), and HTST-gelatinized white rice with balanced Omega-3/6 lipids."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("ORTOPEDI RAS KECIL 04 • DUKUNGAN LUTUT PATELLA (MPL)", "TOY-BREED ORTHOPEDICS 04 • MEDIAL PATELLAR LUXATION (MPL) SUPPORT") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Nutrisi Harian untuk Sendi Lutut (Patella) Anjing Toy yang Aktif Melompat Sofa &amp; Lantai Keramik",
                  "Daily Articular Cartilage Support for Toy-Breed Knees Jumping Off Sofas &amp; Tiles"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Luksasi Patella Medial (MPL — kerentanan pergeseran tempurung lutut pada alur troklea) sering dijumpai pada Pomeranian, Poodle, Maltese, dan Chihuahua, terutama di rumah berlantai licin. Setiap takaran DAZZLE Small Breed menyuplai Boswellia serrata AKBA (modulasi jalur enzim 5-LOX) serta MSM organik penyokong ligamen dan tulang rawan sendi tanpa perlu pil terpisah.",
                  "Medial Patellar Luxation (MPL—kneecap instability along the femoral trochlear groove) is a common orthopedic concern in Pomeranians, Toy Poodles, Maltese, and Yorkshire Terriers, compounded by jumping onto indoor tile floors. Every bowl of DAZZLE Small Breed integrates Boswellia serrata AKBA (5-LOX pathway modulation) plus bio-available MSM sulfur to nourish articular cartilage daily."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-05-patella-akba-msm-trochlear-care.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-05-patella-akba-msm-trochlear-care.jpg" alt="Toy-Breed Stifle Patella Trochlear Groove Cushioned by Boswellia AKBA and MSM" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>BOSWELLIA AKBA + MSM PATELLA MATRIX</strong>' +
                '<span>' + tx("Dukungan Tulang Rawan Lutut Langsung di Dalam Porsi Makan Harian", "Built-In Daily Stifle &amp; Cartilage Nutrition Inside Every Bowl") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: PICKY TOY-DOG 99.15% PREMIX PALATABILITY & ALLOMETRIC METABOLIC ENERGY (s6-06 & s6-07) */
      '<section id="pdp1-premix-energy" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<div class="dzr-grid-2">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s06/s6-06-picky-toy-dog-premix-palatability.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-06-picky-toy-dog-premix-palatability.jpg" alt="Picky Toy Dog Enjoying 99.15% Animal-Oil DAZZLE PREMIX 5mm Kibbles" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">05 • SOLUSI ANJING KECIL PEMILIH MAKAN</span>' +
                '<h3 class="dzr-h3">' + tx("99,15% Minyak Hewani DAZZLE PREMIX: Mengapa Dijuluki 'Pakan Seenak Camilan' di Blog Korea", "99.15% Animal-Oil DAZZLE PREMIX: Why Korean Bloggers Call It 'Treat-Like Kibble'") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Anjing ras kecil kerap pemilih terhadap pakan kering biasa. Melalui infusi vakum berputar 99,15% lemak hewani murni &amp; asam glutamat alami PROTAM ke inti kibble 5mm, DAZZLE menghadirkan palatabilitas umami 3–4× lebih kaya tanpa mengandalkan garam tinggi maupun gula.",
                     "Toy breeds are often selective with dry kibble. By vacuum-infusing 99.15% pure animal lipids and natural PROTAM glutamic umami deep into the 5 mm porous core, DAZZLE achieves 3–4× richer savory appeal without relying on high sodium or added sugars.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s06/s6-07-allometric-energy-density-lipid.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-07-allometric-energy-density-lipid.jpg" alt="Allometric Metabolic Rate Energy Density ~3,428 kcal/kg for Small Breeds" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">06 • SKALA METABOLISME ALOMETRIK (BB^0,75)</span>' +
                '<h3 class="dzr-h3">' + tx("Kepadatan Energi Tinggi (~3.428 kkal/kg) untuk Kapasitas Lambung Mungil", "Calibrated High Energy Density (~3,428 kcal/kg) for Petite Stomachs") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Berdasarkan skala metabolik Kleiber (70 × BB^0,75), anjing 2,5 kg membakar sekitar ~56 kkal per kg berat badannya (RER), sedangkan anjing 30 kg hanya membakar ~30 kkal/kg. Karena kapasitas lambung ras toy kecil namun pembakaran kalorinya hampir 2× lebih cepat per kg, DAZZLE mengatur lemak bersih pada ≥15,0% (16,7% DM) agar energi tercukupi dalam porsi ringkas.",
                     "Under Kleiber's allometric metabolic scaling (70 × BW^0.75), a 2.5 kg toy dog expends ~56 kcal/kg in resting energy compared with ~30 kcal/kg in a 30 kg dog—nearly double the per-kilogram burn rate inside a tiny stomach. DAZZLE calibrates clean animal fat to ≥15.0% (16.7% DM • ~3,428 kcal/kg modeled ME) so compact meals deliver sufficient daily energy.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 9-INGREDIENT FUNCTIONAL ANATOMY BREAKDOWN */
      '<section id="pdp1-ingredients" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI KOMPOSISI • ANATOMI FUNGSIONAL BAHAN BAKU", "INGREDIENT TRANSPARENCY • 9-COMPONENT FUNCTIONAL ANATOMY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peran Biologis Setiap Bahan Inti di Dalam DAZZLE Dog Small Breed 5mm", "The Biological Role of Every Core Ingredient in DAZZLE Small Breed 5mm") +
          '</h2>' +

          '<div class="dzr-ing-grid" style="margin-top:28px;">' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">01 • PRIMARY PROTEIN</span><h3>' + tx("Domba Australia (Pork-Free)", "Australian Grass-Fed Lamb") + '</h3><p>' + tx("Sumber asam amino esensial dan zat besi heme berdaya cerna tinggi yang ramah bagi anjing kecil berkulit sensitif.", "Clean, gentle animal protein rich in essential amino acids and heme iron for skin-sensitive toy breeds.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">02 • LOW-ASH PROTEIN</span><h3>' + tx("Tepung Unggas Murni Korea", "Korean Low-Ash Poultry Meal") + '</h3><p>' + tx("Target spesifikasi CP >63–67%, abu rendah <15%, kesegaran 0% VBN, dan daya cerna pepsin >85% untuk kepadatan otot.", "Targeted at >63–67% CP, <15% ash, 0% VBN freshness standard, and >85% pepsin digestibility benchmark.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">03 • FERMENTED AMINO</span><h3>' + tx("Kompleks PROTAM Fermentasi", "PROTAM Fermented Amino Complex") + '</h3><p>' + tx("Menyuplai >12% L-Lysine &amp; >7% Asam Glutamat bebas untuk penyerapan transporter PEPT1 di usus halus.", "Supplies >12% L-Lysine and >7% natural Glutamic Acid for efficient brush-border PEPT1 absorption.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">04 • GENTLE CARBOHYDRATE</span><h3>' + tx("Beras Putih Matang (HTST)", "HTST-Gelatinized White Rice") + '</h3><p>' + tx("Sumber energi bebas gluten yang diproses matang agar lembut di lambung mungil dan mendukung feses padat.", "Gluten-free energy source cooked rapidly under twin-screw HTST extrusion for smooth starch digestibility.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">05 • UMAMI &amp; COAT LIPID</span><h3>' + tx("99,15% Minyak Hewani &amp; Omega 3/6", "99.15% Animal Lipid &amp; Marine Omega") + '</h3><p>' + tx("Diinfus secara vakum bersama DAZZLE PREMIX untuk kelezatan 3–4× lipat serta merawat kelembapan kulit dan kilau bulu.", "Vacuum-infused into kibble pores for 3–4× natural palatability while nourishing epidermal lipid barriers.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">06 • PATELLA &amp; CARTILAGE</span><h3>Boswellia Serrata (AKBA) + MSM</h3><p>' + tx("Kombinasi modulasi jalur 5-LOX dan sulfur organik pembentuk matriks tulang rawan sendi lutut patella.", "Dual 5-LOX modulation and organic sulfur cross-linking supporting toy-breed kneecap and joint comfort.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">07 • GUT MICROBIOME</span><h3>' + tx("Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics") + '</h3><p>' + tx("L. paracasei, B. bifidum, dan B. longum pasca-pendinginan + prebiotik untuk memproduksi butirat pelindung mukosa usus.", "Post-cooling L. paracasei, B. bifidum, and B. longum plus prebiotics supporting colonic butyrate production.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">08 • INDOOR ODOR CARE</span><h3>' + tx("Yucca Schidigera 60% Saponin", "60% North American Yucca") + '</h3><p>' + tx("Membantu menekan enzim urease usus belakang dan mengikat gas amonia feses—ideal bagi anjing rumahan pengguna pee-pad.", "Helps moderate fecal urease and bind volatile ammonia—suited for indoor apartment dogs using potty pads.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">09 • NATURAL ANTIOXIDANTS</span><h3>' + tx("Superfood &amp; Tokoferol Alami", "Whole Berries &amp; Mixed Tocopherols") + '</h3><p>' + tx("Vitamin A–E, mineral kelat, tokoferol alami, dan ekstrak rosemary—tanpa pengawet sintetis BHA atau BHT.", "Vitamins A–E, chelated trace minerals, natural Vitamin E tocopherols, and rosemary—free from BHA/BHT.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: INDOOR PEE-PAD HYGIENE, WARM-WATER 'PHA NUOC' GUIDE & INTERACTIVE TOY CALCULATOR (s6-08 & s6-09) */
      '<section id="pdp1-hygiene-calc" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:76px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-08-indoor-pad-synbiotic-yucca-hygiene.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-08-indoor-pad-synbiotic-yucca-hygiene.jpg" alt="Clean Indoor Apartment Living with Toy Breed Dog Synbiotics and Yucca Odor Care" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>APARTMENT &amp; INDOOR PEE-PAD HYGIENE</strong>' +
                '<span>' + tx("Feses Padat Grade 2,0–2,5 • Udara Ruang AC Lebih Segar dengan Yucca 60%", "Firm Grade 2.0–2.5 Stools • Fresher Air-Conditioned Rooms via 60% Yucca") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("KENYAMANAN HIDUP DI DALAM RUMAH &amp; PANDUAN ANAKAN", "INDOOR LIVING HYGIENE &amp; WEANING PUPPY PROTOCOL") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx("Feses Padat Minim Bau di Pee-Pad + Metode Air Hangat ('Pha Nước') untuk Puppy 2–4 Bulan", "Clean Indoor Potty Pads + Warm-Water Rehydration ('Pha Nước') for 2–4 Month Puppies") +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Mayoritas anjing ras kecil di Jakarta, Bandung, Surabaya, dan Medan tinggal di dalam rumah ber-AC menggunakan pee-pad. Daya cerna tinggi + Sinbiotik 3 Galur + Yucca 60% membantu menjaga feses tetap padat tidak lengket dan mengurangi bau amonia di ruang keluarga.",
                  "Many toy dogs in Indonesian cities live indoors in air-conditioned rooms using potty pads. High protein digestibility paired with 3-Strain Synbiotics and 60% Yucca saponins helps keep stools compact and curb indoor ammonia odor."
                ) +
              '</p>' +

              '<div class="dzr-tip-banner">' +
                '<strong style="display:block;font-size:15.5px;color:#92400E;margin-bottom:6px;">🥣 ' + tx("Tips Populer Korea &amp; Vietnam untuk Puppy Sapih / Senior (Metode Air Hangat 40–45°C):", "Popular Korean &amp; Vietnamese Tip for Weaning Puppies / Seniors (40–45°C Warm-Water Method):") + '</strong>' +
                '<p style="margin:0;font-size:13.8px;line-height:1.72;color:#78350F;">' +
                  tx("Untuk anak anjing usia 2–4 bulan yang giginya baru tumbuh, tuangkan air hangat suam-suam kuku (40–45°C — hindari air mendidih >60°C agar probiotik tetap terlindungi) dengan rasio 1 bagian air : 2 bagian kibble 5mm selama 3–5 menit. Pori-pori mikro kibble menyerap air menjadi tekstur lembut beraroma kaldu gurih alami.",
                     "For 2–4 month weaning puppies or fragile-toothed seniors, add lukewarm water (40–45°C—avoid boiling water >60°C to protect post-cooling probiotics) at a 1:2 water-to-kibble ratio for 3–5 minutes. The aerated 5 mm pores soften evenly while releasing a savory natural broth.") +
                '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* INTERACTIVE TOY-BREED DAILY PORTION CALCULATOR (s6-09) */
          '<div class="dzr-split is-reverse">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR PRESISI ANJING RAS KECIL (0,8 – 12,0 KG)", "TOY &amp; SMALL-BREED PORTION CALCULATOR (0.8 – 12.0 KG)") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Takaran Gram Harian &amp; Durasi Kemasan 70g / 1,50 Kg", "Modeled Daily Grams &amp; 70g / 1.50 Kg Pack Duration") + '</h3>' +
              '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 16px;">' +
                tx("Dimodelkan pada ~3.428 kkal/kg (3,428 kkal/g) menggunakan rumus NRC (70 × BB^0,75). Bagi porsi harian menjadi 2–3 waktu makan.", "Modeled at ~3,428 kcal/kg (3.428 kcal/g) using NRC (70 × BW^0.75). Divide daily grams across 2–3 meals.") +
              '</p>' +

              '<div class="dzr-grid-3" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="pdp1-wt">' + tx("Berat Anjing (Kg)", "Dog Weight (Kg)") + '</label>' +
                  '<input type="number" id="pdp1-wt" min="0.6" max="15.0" step="0.2" value="3.2">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp1-cnt">' + tx("Jumlah Anjing", "Dog Count") + '</label>' +
                  '<input type="number" id="pdp1-cnt" min="1" max="15" step="1" value="1">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp1-st">' + tx("Profil Usia", "Life Profile") + '</label>' +
                  '<select id="pdp1-st">' +
                    '<option value="2.2">' + tx("Puppy Tumbuh (2,2×)", "Toy Puppy (2.2×)") + '</option>' +
                    '<option value="1.6" selected>' + tx("Dewasa Indoor / Steril (1,6×)", "Indoor / Neutered (1.6×)") + '</option>' +
                    '<option value="1.9">' + tx("Dewasa Sangat Aktif (1,9×)", "High-Energy Adult (1.9×)") + '</option>' +
                    '<option value="1.3">' + tx("Senior 7+ / Jaga Berat (1,3×)", "Senior 7+ / Weight-Fit (1.3×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-pdp1-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s06/s6-09-precision-toy-portion-1500g-zipper.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-09-precision-toy-portion-1500g-zipper.jpg" alt="1.50 Kg NO AIR-HOLE Resealable Top-Zipper Pouch and Measured 5mm Portion" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>1.50 KG NO AIR-HOLE TOP-ZIPPER FRESHNESS</strong>' +
                '<span>' + tx("Pasokan Segar ~16–27 Hari untuk 1 Anjing Toy (2–4 Kg)", "~16–27 Days of Crisp Turnover for One 2–4 Kg Toy Dog") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: 1.0–9.0 KG FEEDING REFERENCE TABLE, 3-PACK SELECTOR & ORIGINAL ARCHIVE GALLERY (s6-10) */
      '<section id="pdp1-table-packs" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TABEL ACUAN TAKARAN HARIAN (1,0 – 9,0 KG) &amp; PILIHAN KEMASAN", "DAILY FEEDING CHART (1.0 – 9.0 KG) &amp; PACK FORMATS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Panduan Porsi Harian Ras Kecil &amp; Format Kemasan Resmi DAZZLE", "Modeled Toy-Breed Daily Feeding Guide &amp; Official Packaging Trio") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~3.428 kkal/kg; takaran aktual umumnya disesuaikan sekitar ±15% menurut tingkat aktivitas, suhu ruangan, dan skor kondisi tubuh (BCS).",
              "Portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,428 kcal/kg; actual feeding typically varies by ±15% depending on individual exercise, climate, and Body Condition Score."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin:24px 0 48px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th>' +
                '<th>RER</th>' +
                '<th>' + tx("Puppy Tumbuh (2,2×)", "Growing Puppy (2.2×)") + '</th>' +
                '<th>' + tx("Dewasa Indoor / Steril (1,6×)", "Indoor / Neutered (1.6×)") + '</th>' +
                '<th>' + tx("Dewasa Aktif (1,9×)", "Active Adult (1.9×)") + '</th>' +
                '<th>' + tx("Senior / Fit (1,3×)", "Senior / Fit (1.3×)") + '</th>' +
                '<th>' + tx("Durasi 1,50 Kg (1,6×)", "1.50 Kg Duration (1.6×)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1.0 Kg</strong> (Teacup / Puppy)</td><td>~70 kcal</td><td class="dzr-mono">~45 g/hr</td><td class="dzr-mono">~33 g/hr</td><td>~39 g/hr</td><td>~27 g/hr</td><td>~45.5 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>2.0 Kg</strong> (Chihuahua / Yorkie)</td><td>~118 kcal</td><td class="dzr-mono">~76 g/hr</td><td class="dzr-mono">~55 g/hr</td><td>~65 g/hr</td><td>~45 g/hr</td><td>~27.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>3.0 Kg</strong> (Maltese / Pomeranian)</td><td>~160 kcal</td><td class="dzr-mono">~102 g/hr</td><td class="dzr-mono">~74 g/hr</td><td>~88 g/hr</td><td>~61 g/hr</td><td>~20.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>4.0 Kg</strong> (Toy Poodle / Maltipoo)</td><td>~198 kcal</td><td class="dzr-mono">~127 g/hr</td><td class="dzr-mono">~92 g/hr</td><td>~110 g/hr</td><td>~75 g/hr</td><td>~16.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>5.0 Kg</strong> (Bichon / Shih Tzu)</td><td>~234 kcal</td><td class="dzr-mono">~150 g/hr</td><td class="dzr-mono">~109 g/hr</td><td>~130 g/hr</td><td>~89 g/hr</td><td>~13.8 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>7.0 Kg</strong> (Mini Schnauzer / Pug)</td><td>~301 kcal</td><td class="dzr-mono">~193 g/hr</td><td class="dzr-mono">~141 g/hr</td><td>~167 g/hr</td><td>~114 g/hr</td><td>~10.6 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>9.0 Kg</strong> (Cavalier / Frenchie)</td><td>~364 kcal</td><td class="dzr-mono">~233 g/hr</td><td class="dzr-mono">~170 g/hr</td><td>~202 g/hr</td><td>~138 g/hr</td><td>~8.8 ' + tx("hari", "days") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* PANORAMIC 3-TIER PACKAGING SHOWCASE (s6-10) */
          '<div class="dzr-visual-card" style="margin-bottom:28px;">' +
            '<img src="./storage/rebuilt_s06/s6-10-small-breed-b2b-sku-trio-pano.jpg" data-dzr-zoom="./storage/rebuilt_s06/s6-10-small-breed-b2b-sku-trio-pano.jpg" alt="DAZZLE Small Breed 5mm Packaging Trio: 70g Trial Sachet, 1.50 Kg Zipper, 15.00 Kg Air-Valve" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>3 OFFICIAL NO AIR-HOLE FORMATS</strong>' +
              '<span>' + tx("Klik ukuran kemasan di bawah untuk menanyakan pembelian konsumen atau program Partnership toko/klinik", "Select your preferred format below for Pet-Parent purchase help or Partnership inquiries") + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-pack-selector">' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="70g Single-Serve Trial Sachet (Picky-Dog Taste Proof)">' +
              '<small>FORMAT 01 • UJI COBA PERTAMA</small>' +
              '<strong>70g Sachet Uji Coba</strong>' +
              '<span>' + tx("Sekitar ~1 hari makan anjing 3 kg. Uji kelezatan 5mm &amp; kualitas feses sebelum beli kemasan besar.", "Covers ~1 day of meals for a 3 kg dog. Test 5 mm palatability &amp; 48-hr stool quality first.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice is-selected" data-dzr-pack="1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch">' +
              '<small>FORMAT 02 • FAVORIT RUMAH TANGGA</small>' +
              '<strong>1,50 Kg Top-Zipper Pouch</strong>' +
              '<span>' + tx("Kemasan utama pemilik 1–2 anjing kecil (~2–4 minggu). Laminasi kedap NO AIR-HOLE dengan ritsleting atas.", "Ideal everyday pouch for 1–2 toy dogs (~2–4 weeks) with resealable NO AIR-HOLE top zipper.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="15.00 Kg Multi-Dog / Breeder One-Way Air-Valve Sack">' +
              '<small>FORMAT 03 • MULTI-ANJING &amp; BREEDER</small>' +
              '<strong>15,00 Kg Air-Valve Sack</strong>' +
              '<span>' + tx("Hemat untuk rumah multi-anjing toy, kennel, salon &amp; hotel anjing—dilengkapi katup satu arah anti-lembap.", "High-value sack for multi-dog homes, toy breeders &amp; boarding hotels with humidity-blocking valve.") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-bottom:56px;">' +
            '<a class="dzr-btn dzr-btn-primary" id="dzr-pdp1-wa-buy" href="#" target="_blank" rel="noopener">💬 ' + tx("Tanya Pembelian / Kemasan Ini via WhatsApp →", "Inquire About This Pack via WhatsApp →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">🛒 ' + tx("Cek di Ekosistem sisPet.id ↗", "Check on sisPet.id ↗") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html?sku=DOG-SMALL-5MM">🤝 ' + tx("Partnership Toko / Klinik", "Store / Clinic Partnership") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./product__dazzle-lamb-rice-dog-food.html">' + tx("Produk Berikutnya: Dog All-Stage 7mm →", "Next Formula: Dog All-Stage 7mm →") + '</a>' +
          '</div>' +

          (PDP1_ORIGINAL_IMAGES.length > 0
            ? '<div style="border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP FOTO KEMASAN &amp; DETAIL ASLI PRODUK INI", "COMPLETE ORIGINAL PRODUCT PHOTO ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Dog Small Breed 5mm (Klik Gambar untuk Memperbesar)", "Preserved Original Photos for Dog Small Breed 5mm (Click to Zoom)") + '</h3>' +
                '<div class="dzr-pdp-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          (PDP1_KR_INFOGRAPHICS.length > 0
            ? '<div style="margin-top:44px;">' +
                '<span class="dzr-eyebrow is-orange">KOREAN OFFICIAL DETAIL INFOGRAPHICS</span>' +
                '<div class="dzr-kr-strip">' + krStripHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var wtIn  = document.getElementById("pdp1-wt");
    var cntIn = document.getElementById("pdp1-cnt");
    var stSel = document.getElementById("pdp1-st");

    if (wtIn) {
      wtIn.value = petWeightKg;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.4) { petWeightKg = v; updateToyCalculator(); }
      });
    }
    if (cntIn) {
      cntIn.value = petCount;
      cntIn.addEventListener("input", function () {
        var c = parseInt(cntIn.value, 10);
        if (!isNaN(c) && c >= 1) { petCount = c; updateToyCalculator(); }
      });
    }
    if (stSel) {
      stSel.value = String(stageMult);
      stSel.addEventListener("change", function () {
        stageMult = parseFloat(stSel.value) || 1.6;
        updateToyCalculator();
      });
    }

    root.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPack = btn.getAttribute("data-dzr-pack") || selectedPack;
        syncPackSelection();
      });
    });

    updateToyCalculator();
    syncPackSelection();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPdp1SmallBreed();
      if (window.DZR) DZR.onLangChange(renderPdp1SmallBreed);
    });
  } else {
    renderPdp1SmallBreed();
    if (window.DZR) DZR.onLangChange(renderPdp1SmallBreed);
  }
})();