/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 11/20 — Technical Product Dossier #3: Cat All-Stage Chicken & Salmon
   Target Pages:
     - product__dry-food-cat-dazzle-all-life-stages.html (& id__)
     - product__dazzle-cat-chicken-salmon.html (& id__)
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-8 sisPet visuals (rebuilt_s08/s8-01..s8-10),
     preserved original product gallery photos, and Korean detail infographics
   ========================================================================== */
(function () {
  "use strict";

  var PDP3_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0073.png", "./storage/img_0074.jpg", "./storage/img_0075.jpg", "./storage/img_0076.jpg", "./storage/img_0077.jpg", "./storage/img_0083.jpg", "./storage/img_0084.jpg", "./storage/img_0085.jpg", "./storage/img_0086.jpg", "./storage/img_0087.jpg", "./storage/img_0088.jpg", "./storage/img_0089.jpg", "./storage/img_0090.jpg", "./storage/img_0091.jpg", "./storage/img_0092.jpg", "./storage/img_0093.jpg", "./storage/img_0094.jpg", "./storage/img_0095.jpg", "./storage/img_0096.jpg", "./storage/img_0097.jpg", "./storage/img_0098.jpg", "./storage/img_0099.jpg", "./storage/img_0017.png"];
  var PDP3_KR_INFOGRAPHICS = ["./storage/kr-detail/cat-allstage/kr_01.png", "./storage/kr-detail/cat-allstage/kr_02.jpg", "./storage/kr-detail/cat-allstage/kr_03.jpg", "./storage/kr-detail/cat-allstage/kr_04.jpg", "./storage/kr-detail/cat-allstage/kr_05.jpg", "./storage/kr-detail/cat-allstage/kr_06.jpg", "./storage/kr-detail/cat-allstage/kr_07.jpg", "./storage/kr-detail/cat-allstage/kr_08.jpg", "./storage/kr-detail/cat-allstage/kr_09.jpg", "./storage/kr-detail/cat-allstage/kr_10.jpg", "./storage/kr-detail/cat-allstage/kr_11.jpg", "./storage/kr-detail/cat-allstage/kr_12.jpg", "./storage/kr-detail/cat-allstage/kr_13.jpg", "./storage/kr-detail/cat-allstage/kr_14.jpg", "./storage/kr-detail/cat-allstage/kr_15.jpg", "./storage/kr-detail/cat-allstage/kr_16.jpg", "./storage/kr-detail/cat-allstage/kr_17.jpg", "./storage/kr-detail/cat-allstage/kr_18.jpg", "./storage/kr-detail/cat-allstage/kr_19.jpg", "./storage/kr-detail/cat-allstage/kr_20.jpg", "./storage/kr-detail/cat-allstage/kr_21.jpg", "./storage/kr-detail/cat-allstage/kr_22.jpg"];

  var ME_KCAL_KG   = 3378;
  var catWeightKg  = 4.2;
  var stageMult    = 1.2;
  var catCount     = 2;
  var selectedPack = "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch";

  function updateFelineCalculator() {
    var out = document.getElementById("dzr-pdp3-calc-out");
    if (!out || !window.DZR) return;
    var tx  = DZR.tx;
    var res = DZR.calcRation(catWeightKg, stageMult, ME_KCAL_KG, catCount);

    out.innerHTML =
      '<div class="dzr-calc-stat"><small>' + tx("Estimasi Porsi / Kucing", "Est. Ration / Cat") + '</small><strong>~' + res.gramsPerPet + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Total Rumah (" + catCount + " Kucing)", "Multi-Cat Total (" + catCount + ")") + '</small><strong>~' + res.gramsTotal + tx(" g / hari", " g / day") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi Pouch 1,50 Kg", "1.50 Kg Zipper Pouch") + '</small><strong>~' + res.days1500g + tx(" hari", " days") + '</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Durasi Sak Cattery 15 Kg", "15.00 Kg Cattery Valve") + '</small><strong>~' + res.days15kg + tx(" hari", " days") + '</strong></div>';
  }

  function syncPackSelection() {
    if (!window.DZR) return;
    var tx = DZR.tx;
    document.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-dzr-pack") === selectedPack);
    });
    var waConsumer = document.getElementById("dzr-pdp3-wa-buy");
    if (waConsumer) {
      waConsumer.setAttribute("href", DZR.waLink(tx(
        "Halo Layanan Konsumen DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan ketersediaan DAZZLE Cat All-Stage Chicken & Salmon (32% CP • FLUTD Care) — Kemasan Pilihan: " + selectedPack,
        "Hello DAZZLE Indonesia Consumer Care (PT. SISTAR Indonesia), I would like to inquire about DAZZLE Cat All-Stage Chicken & Salmon (32% CP • FLUTD Care) — Selected Pack: " + selectedPack
      )));
    }
  }

  function renderPdp3CatFlutd() {
    var root = document.getElementById("dzr-pdp3-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var origGalleryHtml = PDP3_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-pdp-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Cat Chicken and Salmon Original Product Photo ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var krStripHtml = PDP3_KR_INFOGRAPHICS.map(function (src, idx) {
      return '<img src="' + src + '" alt="DAZZLE Cat Chicken and Salmon Korean Official Detail Infographic ' + (idx + 1) + '" loading="lazy">';
    }).join("");

    root.innerHTML =
      /* QUICK TECHNICAL SECTION ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SPESIFIKASI FORMULA 03:", "FORMULA 03 SPECS:") + '</span>' +
        '<a href="#pdp3-triangle-flutd">' + tx("01. Segitiga 3-Sisi &amp; Kimia Kemih FLUTD pH 6,2–6,4", "01. 3-Lobe Triangle &amp; FLUTD Urinary pH 6.2–6.4") + '</a>' +
        '<a href="#pdp3-carnivore-taurine">' + tx("02. Karnivora 35,6% DM, Taurin &amp; PAC Cranberry", "02. 35.6% DM Carnivore, Taurine &amp; Cranberry PACs") + '</a>' +
        '<a href="#pdp3-hairball-litter">' + tx("03. Selulosa Hairball &amp; Kotak Pasir Yucca 60%", "03. Hairball Cellulose &amp; 60% Yucca Litter Odor") + '</a>' +
        '<a href="#pdp3-ingredients">' + tx("04. Anatomi 9 Bahan Fungsional", "04. 9-Ingredient Functional Anatomy") + '</a>' +
        '<a href="#pdp3-calc-cattery">' + tx("05. Kalkulator Multi-Kucing &amp; Sak Cattery 15 Kg", "05. Multi-Cat Calculator &amp; 15 Kg Cattery Sack") + '</a>' +
        '<a href="#pdp3-table-packs">' + tx("06. Tabel 1,5–8,5 Kg, Kemasan &amp; Galeri Asli", "06. 1.5–8.5 Kg Chart, Packs &amp; Original Gallery") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + CAT CHICKEN & SALMON OVERVIEW (s8-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-pdp-switcher" aria-label="5 Formulas Switcher">' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed 5mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage 7mm</a>' +
            '<a class="dzr-pdp-sw-link is-current" href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat FLUTD 32% CP</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Tear Stains</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("FORMULA KLINIS KUCING 03 • 32% PROTEIN (35,6% DM) • BEBAS BABI • FLUTD CARE", "FELINE CLINICAL FORMULA 03 • 32% PROTEIN (35.6% DM) • PORK-FREE • FLUTD CARE") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Cat All-Stage — Chicken &amp; Salmon (Proteksi Kemih FLUTD, Taurin, Hairball &amp; Bebas Babi)",
                  "DAZZLE Cat All-Stage — Chicken &amp; Salmon (FLUTD Urinary pH, Taurine, Hairball &amp; Pork-Free)"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Dirancang khusus bagi keluarga kucing di Indonesia yang menginginkan nutrisi karnivora sejati dari fasilitas ruang bersih HACCP Korea dengan jaminan formulasi Bebas Babi. Menyediakan ≥32,0% protein kasar (35,6% Bahan Kering) dari ayam murni rendah abu &amp; salmon Atlantik, mendukung rentang target pH urin sedikit asam (6,2–6,4) + Cranberry PAC untuk perlindungan saluran kemih FLUTD, Taurin esensial retina-jantung, serat selulosa pendorong hairball, serta Yucca 60% pereduksi bau kotak pasir.",
                  "Crafted specifically for discerning cat parents seeking true obligate-carnivore nutrition from Korean closed-loop HACCP cleanrooms with a Pork-Free formulation. Delivers ≥32.0% crude protein (35.6% Dry Matter) from low-ash Korean poultry &amp; Atlantic salmon, supporting a target slightly acidic urinary pH window (6.2–6.4) + Cranberry PACs for FLUTD care, essential Taurine for vision &amp; heart health, hairball cellulose transit, and 60% Yucca litter-box odor control."
                ) +
              '</p>' +

              '<div class="dzr-breed-row">' +
                '<span class="dzr-breed-chip">Persian &amp; Exotic Shorthair</span>' +
                '<span class="dzr-breed-chip">British Shorthair &amp; Scottish Fold</span>' +
                '<span class="dzr-breed-chip">Domestic Indoor &amp; Sterilized</span>' +
                '<span class="dzr-breed-chip">Ragdoll &amp; Maine Coon</span>' +
                '<span class="dzr-breed-chip">Kitten, Adult &amp; Multi-Cat Cattery</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#pdp3-calc-cattery">' + tx("Hitung Takaran Multi-Kucing &amp; Durasi 1,5 Kg / 15 Kg ↓", "Calculate Multi-Cat Ration &amp; Pack Duration ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#pdp3-table-packs">' + tx("Pilih Kemasan (70g / 1,5 Kg / 15 Kg) ↓", "Choose Pack Size (70g / 1.5 Kg / 15 Kg) ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s08/s8-01-cat-chicken-salmon-hero-duo.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-01-cat-chicken-salmon-hero-duo.jpg" alt="DAZZLE Cat All-Stage Chicken and Salmon 32% Protein FLUTD Formula">' +
              '<div class="dzr-visual-caption">' +
                '<strong>3-LOBE FELINE TRIANGLE • ALL LIFE STAGES</strong>' +
                '<span>' + tx("Sachet Uji 70g • Pouch Zipper 1,50 Kg • Sak Cattery Katup 15,00 Kg", "70g Trial Sachet • 1.50 Kg Top-Zipper • 15.00 Kg Cattery Air-Valve") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER RIBBON */
          '<div class="dzr-ga-ribbon">' +
            '<div class="dzr-ga-tile"><small>' + tx("Protein Karnivora", "Carnivore Protein") + '</small><strong>≥ 32.0%</strong><span>35.6% Dry Matter</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Lemak &amp; EPA/DHA", "Crude Fat &amp; Omega") + '</small><strong>≥ 14.0%</strong><span>15.6% DM (Coat Gloss)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Serat Hairball / Abu", "Hairball Fiber / Ash") + '</small><strong>≤ 4.0 / 9.5%</strong><span>Cellulose Peristalsis</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Target pH Kemih", "Target Urinary pH") + '</small><strong>6.2 – 6.4</strong><span>Ca:P 1.22:1 • FLUTD</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Est. Energi (ME)", "Modeled ME") + '</small><strong>~3,378</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Geometri Kibble", "Feline Kibble") + '</small><strong>3-Lobe △</strong><span>Sublingual Pickup</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: 3-LOBE SUBLINGUAL TRIANGLE PICKUP & FLUTD STRUVITE UNDERSATURATION (s8-02 & s8-03) */
      '<section id="pdp3-triangle-flutd" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s08/s8-02-feline-sublingual-3lobe-triangle.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-02-feline-sublingual-3lobe-triangle.jpg" alt="Feline Sublingual Tongue Prehension of 3-Lobe Triangle Kibble" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>3-LOBE SUBLINGUAL PREHENSION GEOMETRY</strong>' +
                '<span>' + tx("Mudah Diangkat Lidah Kucing Persia Berwajah Datar &amp; Kucing Domestik", "Effortless Tongue Pickup for Flat-Faced Persians &amp; Shorthairs Alike") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("ERGONOMI CARA MAKAN KUCING 01 • KIBBLE SEGITIGA 3-SISI", "FELINE PREHENSION ERGONOMICS 01 • 3-LOBE TRIANGLE KIBBLE") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengapa Bentuk Segitiga 3-Sisi Lebih Mudah Diangkat Lidah Kucing dibanding Butiran Bulat Licin",
                  "Why a 3-Lobe Triangle Assists Feline Tongue Pickup Better Than Rolling Round Pellets"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Berbeda dari anjing yang meraup makanan dengan rahang, kucing—terutama ras brachycephalic berwajah datar yang populer di Indonesia seperti Persia, Exotic Shorthair, dan British Shorthair—mengambil kibble menggunakan sisi bawah atau punggung lidah (sublingual/dorsal prehension). Butiran bulat licin sering menggelinding menjauh di dasar mangkuk sehingga banyak pakan terbuang.",
                  "Unlike dogs that scoop food with their jaws, cats—especially flat-faced brachycephalic breeds popular across Indonesia such as Persians, Exotic Shorthairs, and British Shorthairs—pick up dry food using the underside or dorsal surface of the tongue. Smooth round pellets easily roll away across shallow dishes, causing frustration and messy bowl spillage."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Geometri segitiga 3-sisi DAZZLE memberikan titik sangkut taktil bagi papila lidah kucing sekaligus memicu gigitan pemecah yang membantu membersihkan permukaan gigi.",
                  "DAZZLE's 3-lobe triangle provides stable tactile edges for feline tongue papillae to grip cleanly while encouraging crisp molar cracking rather than whole-pellet swallowing."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("UROLOGI KUCING 02 • FISIKA KIMIA SALURAN KEMIH BAWAH (FLUTD)", "FELINE UROLOGY 02 • FLUTD URINARY pH &amp; MINERAL BALANCE") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Menjaga Ion Magnesium-Amonium-Fosfat Tetap Terlarut pada Rentang Target pH Urin 6,2–6,4",
                  "Supporting Struvite Mineral Solubility Within a Target Urinary pH 6.2–6.4 Window"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Kucing mewarisi naluri hewan gurun dengan refleks haus rendah sehingga urinnya pekat secara alami. Pakan ekonomis yang sarat tepung nabati pembentuk basa serta kadar abu mineral tinggi mudah mendorong pH urin naik di atas 6,8—memicu pengendapan kristal struvite (Magnesium Ammonium Phosphate) yang menyumbat uretra kucing jantan maupun betina.",
                  "Domestic cats retain desert water-conservation physiology with a naturally muted thirst drive and concentrated urine. Budget plant-heavy diets high in alkalinizing ash frequently push feline urine above pH 6.8—promoting precipitation of painful struvite (magnesium-ammonium-phosphate) crystals associated with FLUTD."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "DAZZLE Cat All-Stage mengandalkan asam amino sulfur alami (metionin &amp; sistein) dari 32% protein hewani bersih, pengendalian kadar abu &amp; fosfor (P ≥0,9%, Ca:P 1,22:1), serta rasa umami rendah garam DAZZLE PREMIX yang mendorong minum air putih—mendukung target pH urin sedikit asam 6,2–6,4 yang sehat.",
                  "DAZZLE Cat All-Stage leverages natural sulfur-containing amino acids (methionine and cysteine) from 32% animal-rich protein, controlled mineral ash (P ≥0.9%, Ca:P 1.22:1), and low-sodium DAZZLE PREMIX umami that encourages voluntary water drinking—supporting a healthy slightly acidic target urinary pH window of 6.2–6.4."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s08/s8-03-flutd-struvite-ph62-undersaturation.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-03-flutd-struvite-ph62-undersaturation.jpg" alt="Feline FLUTD Struvite Crystal Undersaturation at Target Urinary pH 6.2 to 6.4" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>TARGET URINARY pH 6.2–6.4 • LOW-ASH MINERAL CONTROL</strong>' +
                '<span>' + tx("Asam Amino Sulfur Karnivora + Hidrasi Sukarela Rendah Natrium", "Carnivore Sulfur-Amino Acidification + Low-Sodium Voluntary Hydration") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: PORK-FREE 35.6% DM CARNIVORE PROTEINS, ESSENTIAL TAURINE & CRANBERRY PACS (s8-04, s8-05, s8-06) */
      '<section id="pdp3-carnivore-taurine" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("BIOKIMIA KARNIVORA OBLIGAT • JANTUNG, RETINA &amp; UROTELIUM", "OBLIGATE CARNIVORE BIOCHEMISTRY • HEART, RETINA &amp; BLADDER DEFENSE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("3 Pilar Esensial bagi Umur Panjang Kucing Rumahan: Ayam-Salmon Bebas Babi, Taurin &amp; Cranberry", "3 Essential Pillars for Indoor Feline Longevity: Pork-Free Poultry-Salmon, Taurine &amp; Cranberry") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:32px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s08/s8-04-salmon-poultry-porkfree-carnivore.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-04-salmon-poultry-porkfree-carnivore.jpg" alt="Pork-Free Korean Poultry and Atlantic Salmon Carnivore Protein Matrix" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">03 • 35.6% DM PORK-FREE PROTEIN</span>' +
                '<h3 class="dzr-h3">' + tx("Unggas Murni Korea &amp; Salmon Atlantik (Formulasi Bebas Babi)", "Clean Korean Poultry &amp; Atlantic Salmon (Pork-Free)") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Memberikan rasa tenang penuh bagi keluarga di Indonesia: banyak pakan kucing impor menggunakan lemak babi (lard) atau porcine digest sebagai penyedap. DAZZLE diformulasikan tanpa babi, mencapai 35,6% protein DM (+9,6%p di atas minimum AAFCO dewasa 26% DM) lengkap dengan EPA/DHA salmon.",
                     "Peace of mind for Indonesian households: whereas many imported cat kibbles coat pellets with porcine digest or lard, DAZZLE is formulated without porcine ingredients—delivering 35.6% Dry-Matter protein (+9.6%p above the 26% DM AAFCO adult minimum) rich in marine EPA/DHA.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s08/s8-05-taurine-retinal-myocardial-science.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-05-taurine-retinal-myocardial-science.jpg" alt="Essential Feline Taurine for Retinal Photoreceptors and Cardiac Muscle" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">04 • ESSENTIAL FELINE TAURINE</span>' +
                '<h3 class="dzr-h3">' + tx("Taurin Esensial untuk Ketajaman Retina Mata &amp; Otot Jantung", "Essential Taurine Protecting Retinal Vision &amp; Myocardium") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Kucing tidak mampu mensintesis asam amino sulfonat Taurin dalam jumlah cukup di dalam hatinya. Asupan Taurin terukur setiap hari menjaga sel fotoreseptor retina dari degenerasi, menopang kontraktilitas otot jantung, serta mendukung konjugasi garam empedu pencerna lemak.",
                     "Cats cannot synthesize adequate Taurine endogenously due to low hepatic CSD enzyme activity. Fortified bio-available Taurine safeguards retinal photoreceptor integrity, supports healthy myocardial contractility, and enables bile-salt lipid digestion.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s08/s8-06-cranberry-berry-phyto-urology.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-06-cranberry-berry-phyto-urology.jpg" alt="Cranberry Type-A Proanthocyanidins Urothelial Bladder Shield" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">05 • CRANBERRY PAC PHYTO-UROLOGY</span>' +
                '<h3 class="dzr-h3">' + tx("Proantosianidin Tipe-A (PAC) Cranberry Pelindung Kandung Kemih", "Cranberry Type-A PACs Supporting Bladder Mucosal Hygiene") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Diperkaya buah Cranberry &amp; beri superfood yang mengandung Proantosianidin Tipe-A (PAC)—fitonutrien yang dikenal membantu menghambat penempelan fimbria bakteri pada dinding mukosa saluran kemih (urotelium) kucing.",
                     "Enriched with whole Cranberry and antioxidant berries supplying Type-A Proanthocyanidins (PACs)—phytonutrients recognized for helping discourage bacterial adhesion along the feline bladder urothelial lining.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: CELLULOSE HAIRBALL TRANSIT & INDOOR LITTER-BOX ODOR HYGIENE (s8-07 & s8-08) */
      '<section id="pdp3-hairball-litter" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<div class="dzr-grid-2">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s08/s8-07-cellulose-hairball-peristalsis.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-07-cellulose-hairball-peristalsis.jpg" alt="Insoluble Dietary Cellulose Guiding Swallowed Hairballs Through Feline GI Tract" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">06 • MANAJEMEN HAIRBALL BULU PANJANG</span>' +
                '<h3 class="dzr-h3">' + tx("Serat Selulosa Tak Larut: Mengurangi Muntah Gumpalan Bulu (Hairball) melalui Jalur Feses Alami", "Insoluble Cellulose Matrix: Guiding Swallowed Coat Hair Gently Out via Stool") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Kucing menghabiskan sebagian besar waktu terjaganya untuk menjilati bulu—menelan helai rambut yang mudah menggumpal (trichobezoar) di lambung kucing Persia, Ragdoll, maupun Shorthair saat musim rontok. Serat selulosa murni (≤4,0%) bekerja seperti sapu lembut yang mengikat helai rambut dan mendorongnya keluar bersama gerak peristaltik usus.",
                     "Indoor cats spend much of their waking hours grooming—swallowing loose fur that mats into gastric hairballs (trichobezoars), particularly in Persians and Ragdolls. Purified insoluble cellulose fiber (≤4.0%) acts as a gentle peristaltic brush guiding ingested hair smoothly out through normal stools.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s08/s8-08-indoor-litterbox-yucca-synbiotic.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-08-indoor-litterbox-yucca-synbiotic.jpg" alt="Clean Indoor Apartment Litter Box Supported by 60% Yucca and Triple Synbiotics" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">07 • KENYAMANAN KOTAK PASIR RUANG AC</span>' +
                '<h3 class="dzr-h3">' + tx("60% Yucca Schidigera + Sinbiotik 3 Galur: Kotak Pasir Kucing Lebih Segar", "60% Yucca Schidigera + Triple Synbiotics: Fresher Indoor Litter Boxes") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.3px;">' +
                  tx("Keluhan utama pemilik kucing apartemen dan kamar ber-AC adalah bau amonia tajam dari kotak pasir (litter box). Daya cerna pepsin tinggi meninggalkan lebih sedikit sisa protein tak tercerna, sementara Sinbiotik 3 Galur memadatkan feses dan saponin Yucca 60% membantu mengikat molekul amonia volatil.",
                     "A frequent daily concern in indoor cat homes is pungent litter-box odor. High protein digestibility leaves minimal putrefactive residue, while 3-Strain Synbiotics firm up stool logs and 60% North American Yucca saponins help bind volatile ammonia molecules.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 9-INGREDIENT FUNCTIONAL ANATOMY BREAKDOWN */
      '<section id="pdp3-ingredients" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI KOMPOSISI • ANATOMI FUNGSIONAL 9 KOMPONEN KUCING", "INGREDIENT TRANSPARENCY • 9-COMPONENT FELINE FUNCTIONAL ANATOMY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peran Biologis Setiap Bahan Inti di Dalam DAZZLE Cat All-Stage Chicken &amp; Salmon", "Biological Function of Every Core Ingredient in DAZZLE Cat Chicken &amp; Salmon") +
          '</h2>' +

          '<div class="dzr-ing-grid" style="margin-top:28px;">' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">01 • LOW-ASH POULTRY</span><h3>' + tx("Unggas Murni Korea (Pork-Free)", "Korean Low-Ash Poultry Meal") + '</h3><p>' + tx("Target spesifikasi CP >63–67%, abu tulang rendah <15%, kesegaran 0% VBN, dan daya cerna pepsin >85% yang ramah mineral ginjal &amp; kemih.", "Targeted at >63–67% CP, controlled bone-ash <15%, 0% VBN freshness standard, and >85% pepsin digestibility.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">02 • MARINE OMEGA-3</span><h3>' + tx("Salmon Atlantik &amp; Minyak Ikan", "Atlantic Salmon &amp; Marine Lipids") + '</h3><p>' + tx("Sumber asam lemak EPA &amp; DHA alami untuk menutrisi kelembutan bulu panjang Persia/Ragdoll serta merawat lapisan kulit.", "Rich in marine EPA and DHA fatty acids to nourish silky longhair coats and healthy skin barriers.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">03 • RETINA &amp; HEART</span><h3>' + tx("Taurin Esensial Terukur", "Essential Feline Taurine") + '</h3><p>' + tx("Asam amino esensial bagi kucing untuk menjaga ketajaman penglihatan malam, fungsi otot jantung sehat, dan konjugasi empedu.", "Indispensable feline sulfonic amino acid safeguarding night vision, cardiac muscle function, and bile conjugation.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">04 • FLUTD PHYTO-CARE</span><h3>' + tx("Cranberry &amp; Beri Antioksidan", "Whole Cranberry (Type-A PACs)") + '</h3><p>' + tx("Mendukung kebersihan dinding mukosa kandung kemih bersinergi dengan pengendalian target pH urin 6,2–6,4.", "Supports bladder urothelial hygiene in synergy with controlled magnesium/phosphorus and target urinary pH 6.2–6.4.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">05 • HAIRBALL FIBER</span><h3>' + tx("Serat Selulosa Pembersih Bulu", "Purified Hairball Cellulose") + '</h3><p>' + tx("Serat tak larut yang membantu menyapu bulu tertelan melewati saluran cerna secara alami untuk mengurangi muntah hairball.", "Insoluble fiber matrix gently sweeping ingested grooming fur through intestinal peristalsis.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">06 • UMAMI HYDRATION</span><h3>' + tx("99,15% Minyak Hewani &amp; PROTAM", "99.15% PREMIX &amp; Fermented PROTAM") + '</h3><p>' + tx("Infusi vakum umami asam glutamat alami yang disukai kucing pemilih sekaligus mendorong minum air tanpa garam tinggi.", "Vacuum-infused natural glutamic umami appealing to finicky cats while encouraging healthy water drinking.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">07 • FELINE AGILITY</span><h3>Boswellia Serrata (AKBA) + MSM</h3><p>' + tx("Merawat bantalan tulang rawan sendi kucing aktif maupun kucing senior yang sering melompat dari cat-tree tinggi.", "Supports agile joint cartilage in cats leaping from perches as well as aging senior companions.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">08 • GUT MICROBIOME</span><h3>' + tx("Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics") + '</h3><p>' + tx("L. paracasei, B. bifidum, dan B. longum pasca-pendinginan + prebiotik untuk pencernaan stabil saat pergantian pakan.", "Post-cooling L. paracasei, B. bifidum, and B. longum plus prebiotics supporting firm stools and mucosal immunity.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">09 • LITTER-BOX ODOR</span><h3>' + tx("Yucca Schidigera 60% Saponin", "60% North American Yucca") + '</h3><p>' + tx("Membantu mengikat amonia feses &amp; menekan enzim urease sehingga kotak pasir di dalam rumah lebih segar.", "Helps moderate hindgut urease and bind volatile ammonia for fresher indoor litter boxes.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: MULTI-CAT & CATTERY PORTION CALCULATOR (s8-09) */
      '<section id="pdp3-calc-cattery" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR RUMAH MULTI-KUCING &amp; CATTERY (1 – 40 EKOR)", "MULTI-CAT &amp; CATTERY PORTION CALCULATOR (1 – 40 CATS)") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Gram Harian &amp; Durasi Pouch 1,50 Kg vs Sak Cattery 15,00 Kg", "Estimate Daily Grams &amp; 1.50 Kg Pouch vs. 15.00 Kg Cattery Sack Duration") + '</h3>' +
              '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 16px;">' +
                tx("Dimodelkan pada ~3.378 kkal/kg (3,378 kkal/g) dengan rumus NRC (70 × BB^0,75). Selalu sediakan mangkuk air bersih segar untuk mendukung kesehatan kemih FLUTD.", "Modeled at ~3,378 kcal/kg (3.378 kcal/g) via NRC (70 × BW^0.75). Always keep fresh clean water bowls or fountains available for FLUTD urinary hydration.") +
              '</p>' +

              '<div class="dzr-grid-3" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="pdp3-wt">' + tx("Berat Rata-Rata (Kg)", "Avg Cat Weight (Kg)") + '</label>' +
                  '<input type="number" id="pdp3-wt" min="0.6" max="14.0" step="0.2" value="4.2">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp3-cnt">' + tx("Jumlah Kucing", "Number of Cats") + '</label>' +
                  '<input type="number" id="pdp3-cnt" min="1" max="40" step="1" value="2">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp3-st">' + tx("Profil Kucing", "Feline Profile") + '</label>' +
                  '<select id="pdp3-st">' +
                    '<option value="2.2">' + tx("Kitten Tumbuh (2,2×)", "Growing Kitten (2.2×)") + '</option>' +
                    '<option value="1.2" selected>' + tx("Dewasa Indoor / Steril (1,2×)", "Indoor Sterilized (1.2×)") + '</option>' +
                    '<option value="1.4">' + tx("Dewasa Aktif / Tidak Steril (1,4×)", "Active Intact Adult (1.4×)") + '</option>' +
                    '<option value="1.0">' + tx("Senior / Jaga Berat (1,0×)", "Senior / Weight-Fit (1.0×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-pdp3-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s08/s8-09-cattery-15kg-airvalve-1500g-pouch.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-09-cattery-15kg-airvalve-1500g-pouch.jpg" alt="15.00 Kg Cattery One-Way Air-Valve Sack and 1.50 Kg NO AIR-HOLE Top-Zipper Pouch" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>1.50 KG TOP-ZIPPER &amp; 15.00 KG CATTERY AIR-VALVE</strong>' +
                '<span>' + tx("Aroma Salmon &amp; PREMIX Tetap Segar di Iklim Tropis", "Locks In Fresh Salmon &amp; PREMIX Aroma Against Tropical Humidity") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: 1.5–8.5 KG FELINE FEEDING TABLE, 3-PACK SELECTOR & ORIGINAL ARCHIVE GALLERY (s8-10) */
      '<section id="pdp3-table-packs" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TABEL ACUAN TAKARAN HARIAN KUCING (1,5 – 8,5 KG) &amp; PILIHAN KEMASAN", "FELINE DAILY FEEDING CHART (1.5 – 8.5 KG) &amp; PACK FORMATS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Panduan Porsi Harian Kucing &amp; Format Kemasan Resmi DAZZLE", "Modeled Feline Daily Feeding Guide &amp; Official Packaging Trio") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~3.378 kkal/kg; takaran aktual umumnya disesuaikan sekitar ±15% menurut aktivitas, status sterilisasi, dan kondisi tubuh masing-masing kucing.",
              "Portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,378 kcal/kg; typical feeding varies by ±15% according to activity, spay/neuter status, and individual Body Condition Score."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin:24px 0 48px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan Kucing", "Cat Body Weight") + '</th>' +
                '<th>RER</th>' +
                '<th>' + tx("Kitten Tumbuh (2,2×)", "Growing Kitten (2.2×)") + '</th>' +
                '<th>' + tx("Indoor Steril (1,2×)", "Indoor Sterilized (1.2×)") + '</th>' +
                '<th>' + tx("Dewasa Aktif (1,4×)", "Active Adult (1.4×)") + '</th>' +
                '<th>' + tx("Jaga Berat / Senior (1,0×)", "Weight-Fit / Senior (1.0×)") + '</th>' +
                '<th>' + tx("Durasi 1,50 Kg (1 Ekor 1,2×)", "1.50 Kg Duration (1 Cat 1.2×)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1.5 Kg</strong> (Kitten 3–5 Bln)</td><td>~95 kcal</td><td class="dzr-mono">~62 g/hr</td><td>~34 g/hr</td><td>~39 g/hr</td><td>~28 g/hr</td><td>~44.1 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>2.5 Kg</strong> (Kucing Mungil / Remaja)</td><td>~139 kcal</td><td class="dzr-mono">~91 g/hr</td><td class="dzr-mono">~49 g/hr</td><td>~58 g/hr</td><td>~41 g/hr</td><td>~30.6 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>3.5 Kg</strong> (Domestik / Persia Betina)</td><td>~179 kcal</td><td>~117 g/hr</td><td class="dzr-mono">~64 g/hr</td><td>~74 g/hr</td><td>~53 g/hr</td><td>~23.4 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>4.5 Kg</strong> (Persia / Scottish Fold)</td><td>~216 kcal</td><td>~141 g/hr</td><td class="dzr-mono">~77 g/hr</td><td>~90 g/hr</td><td>~64 g/hr</td><td>~19.5 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>5.5 Kg</strong> (British Shorthair)</td><td>~251 kcal</td><td>~164 g/hr</td><td class="dzr-mono">~89 g/hr</td><td>~104 g/hr</td><td>~74 g/hr</td><td>~16.9 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>7.0 Kg</strong> (Ragdoll / Kucing Besar)</td><td>~301 kcal</td><td>~196 g/hr</td><td class="dzr-mono">~107 g/hr</td><td>~125 g/hr</td><td>~89 g/hr</td><td>~14.0 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>8.5 Kg</strong> (Maine Coon Dewasa)</td><td>~348 kcal</td><td>~227 g/hr</td><td class="dzr-mono">~124 g/hr</td><td>~144 g/hr</td><td>~103 g/hr</td><td>~12.1 ' + tx("hari", "days") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* PANORAMIC 3-TIER FELINE PACKAGING SHOWCASE (s8-10) */
          '<div class="dzr-visual-card" style="margin-bottom:28px;">' +
            '<img src="./storage/rebuilt_s08/s8-10-feline-cattery-b2b-sku-trio-pano.jpg" data-dzr-zoom="./storage/rebuilt_s08/s8-10-feline-cattery-b2b-sku-trio-pano.jpg" alt="DAZZLE Cat Chicken and Salmon Packaging Trio: 70g Trial Sachet, 1.50 Kg Zipper, 15.00 Kg Cattery Valve" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>3 OFFICIAL NO AIR-HOLE FELINE FORMATS</strong>' +
              '<span>' + tx("Klik ukuran kemasan untuk konsultasi pembelian pemilik kucing atau Partnership pet shop/cattery", "Select your preferred pack format below for Cat-Parent purchase help or Cattery/Store Partnership") + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-pack-selector">' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="70g Single-Serve Feline Trial Sachet (Finicky-Cat Proof)">' +
              '<small>FORMAT 01 • UJI KUCING PEMILIH</small>' +
              '<strong>70g Sachet Uji Coba</strong>' +
              '<span>' + tx("Sekitar ~1 hari makan penuh kucing 4 kg. Uji respons lahap kucing pemilih sebelum beli 1,50 Kg.", "Roughly 1 full day of meals for a 4 kg cat. Test picky-cat appetite response before buying a full bag.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice is-selected" data-dzr-pack="1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch">' +
              '<small>FORMAT 02 • FAVORIT KUCING INDOOR</small>' +
              '<strong>1,50 Kg Top-Zipper Pouch</strong>' +
              '<span>' + tx("Cukup ~20–24 hari untuk 1 kucing dewasa. Segel ritsleting atas NO AIR-HOLE mengunci aroma salmon tetap segar.", "Lasts ~20–24 days for 1 indoor cat. NO AIR-HOLE top zipper keeps salmon &amp; PREMIX aroma fresh.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="15.00 Kg Multi-Cat / Cattery One-Way Air-Valve Sack">' +
              '<small>FORMAT 03 • RUMAH MULTI-KUCING &amp; CATTERY</small>' +
              '<strong>15,00 Kg Cattery Valve Sack</strong>' +
              '<span>' + tx("Hemat untuk keluarga pemilik 3–8 ekor kucing, cattery, &amp; cat hotel—katup satu arah menahan udara lembap.", "High-value format for 3–8 cat families, catteries &amp; cat hotels—equipped with a humidity-blocking one-way valve.") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-bottom:56px;">' +
            '<a class="dzr-btn dzr-btn-primary" id="dzr-pdp3-wa-buy" href="#" target="_blank" rel="noopener">💬 ' + tx("Tanya Pembelian / Kemasan Ini via WhatsApp →", "Inquire About This Pack via WhatsApp →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">🛒 ' + tx("Cek di Ekosistem sisPet.id ↗", "Check on sisPet.id ↗") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html?sku=CAT-FLUTD-32CP">🤝 ' + tx("Partnership Pet Shop / Cattery", "Store / Cattery Partnership") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./product__soft-dog-food-dazzle-tear-stain.html">' + tx("Produk Berikutnya: Soft Gen-2 Tear Stains →", "Next Formula: Soft Gen-2 Tear Stains →") + '</a>' +
          '</div>' +

          (PDP3_ORIGINAL_IMAGES.length > 0
            ? '<div style="border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP FOTO KEMASAN &amp; DETAIL ASLI PRODUK KUCING", "COMPLETE ORIGINAL FELINE PRODUCT PHOTO ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Cat Chicken &amp; Salmon (Klik Gambar untuk Memperbesar)", "Preserved Original Photos for Cat Chicken &amp; Salmon (Click to Zoom)") + '</h3>' +
                '<div class="dzr-pdp-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          (PDP3_KR_INFOGRAPHICS.length > 0
            ? '<div style="margin-top:44px;">' +
                '<span class="dzr-eyebrow is-orange">KOREAN OFFICIAL DETAIL INFOGRAPHICS</span>' +
                '<div class="dzr-kr-strip">' + krStripHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var wtIn  = document.getElementById("pdp3-wt");
    var cntIn = document.getElementById("pdp3-cnt");
    var stSel = document.getElementById("pdp3-st");

    if (wtIn) {
      wtIn.value = catWeightKg;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.4) { catWeightKg = v; updateFelineCalculator(); }
      });
    }
    if (cntIn) {
      cntIn.value = catCount;
      cntIn.addEventListener("input", function () {
        var c = parseInt(cntIn.value, 10);
        if (!isNaN(c) && c >= 1) { catCount = c; updateFelineCalculator(); }
      });
    }
    if (stSel) {
      stSel.value = String(stageMult);
      stSel.addEventListener("change", function () {
        stageMult = parseFloat(stSel.value) || 1.2;
        updateFelineCalculator();
      });
    }

    root.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPack = btn.getAttribute("data-dzr-pack") || selectedPack;
        syncPackSelection();
      });
    });

    updateFelineCalculator();
    syncPackSelection();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPdp3CatFlutd();
      if (window.DZR) DZR.onLangChange(renderPdp3CatFlutd);
    });
  } else {
    renderPdp3CatFlutd();
    if (window.DZR) DZR.onLangChange(renderPdp3CatFlutd);
  }
})();