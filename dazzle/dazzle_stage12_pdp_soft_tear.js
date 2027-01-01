/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 12/20 — Technical Product Dossier #4: Soft Hand-Cook Gen-2 — Tear Stains
   Target Pages:
     - product__soft-dog-food-dazzle-tear-stain.html
     - id__product__soft-dog-food-dazzle-tear-stain.html
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases Stage-9 Ocular/Soft sisPet visuals (s9-01, s9-02, s9-03, s9-06,
     s9-07, s9-08, s9-09, s9-10) + macro baking visuals (s2-08, s5-05) +
     preserved original product photos and Korean detail infographics
   ========================================================================== */
(function () {
  "use strict";

  var PDP4_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0070.png", "./storage/img_0017.png"];
  var PDP4_KR_INFOGRAPHICS = [];

  var ME_SOFT_KG   = 2950;
  var ME_DRY5MM_KG = 3428;
  var dogWeightKg  = 3.5;
  var feedMode     = "sole";
  var stageMult    = 1.5;
  var selectedPack = "800g Box (4 × 200g Individually Sealed Inner Pouches)";

  function updateTearSoftCalculator() {
    var out = document.getElementById("dzr-pdp4-calc-out");
    if (!out || !window.DZR) return;
    var tx  = DZR.tx;
    var bw  = Math.max(0.5, parseFloat(dogWeightKg) || 3.5);
    var fac = Math.max(0.8, parseFloat(stageMult) || 1.5);

    var rer = 70.0 * Math.pow(bw, 0.75);
    var der = rer * fac;

    if (feedMode === "topper") {
      var softG = Math.max(8, Math.round((der * 0.50) / (ME_SOFT_KG / 1000.0)));
      var dryG  = Math.max(8, Math.round((der * 0.50) / (ME_DRY5MM_KG / 1000.0)));
      var d200  = (200.0 / softG).toFixed(1);
      var d800  = (800.0 / softG).toFixed(1);

      out.innerHTML =
        '<div class="dzr-calc-stat"><small>' + tx("Takaran Soft Tear / Hari (50%)", "Soft Tear Portion / Day (50%)") + '</small><strong>~' + softG + tx(" g Soft", " g Soft") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("+ Kibble Kering 5mm / Hari (50%)", "+ Dry 5mm Kibble / Day (50%)") + '</small><strong>~' + dryG + tx(" g Dry", " g Dry") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Pouch Dalam (200g)", "One 200g Inner Pouch") + '</small><strong>~' + d200 + tx(" hari", " days") + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Durasi 1 Boks Penuh (800g)", "Full 800g Box (4×200g)") + '</small><strong>~' + d800 + tx(" hari", " days") + '</strong></div>';
    } else {
      var soleG  = Math.max(15, Math.round(der / (ME_SOFT_KG / 1000.0)));
      var d200s  = (200.0 / soleG).toFixed(1);
      var d800s  = (800.0 / soleG).toFixed(1);

      out.innerHTML =
        '<div class="dzr-calc-stat"><small>' + tx("Porsi Penuh 100% Soft / Hari", "100% Sole Soft Diet / Day") + '</small><strong>~' + soleG + tx(" g / hari", " g / day") + '</strong></div>' +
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
    var waConsumer = document.getElementById("dzr-pdp4-wa-buy");
    if (waConsumer) {
      waConsumer.setAttribute("href", DZR.waLink(tx(
        "Halo Layanan Konsumen DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan ketersediaan DAZZLE Soft Hand-Cook Gen-2 — Tear Stains (Noda Air Mata ≤18% Moist) — Kemasan Pilihan: " + selectedPack,
        "Hello DAZZLE Indonesia Consumer Care (PT. SISTAR Indonesia), I would like to inquire about DAZZLE Soft Hand-Cook Gen-2 — Tear Stains (≤18% Moist) — Selected Pack: " + selectedPack
      )));
    }
  }

  function renderPdp4SoftTear() {
    var root = document.getElementById("dzr-pdp4-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var origGalleryHtml = PDP4_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-pdp-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Soft Tear Stains Original Product Photo ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var krStripHtml = PDP4_KR_INFOGRAPHICS.map(function (src, idx) {
      return '<img src="' + src + '" alt="DAZZLE Soft Tear Stains Korean Official Detail Infographic ' + (idx + 1) + '" loading="lazy">';
    }).join("");

    root.innerHTML =
      /* QUICK TECHNICAL SECTION ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("SPESIFIKASI FORMULA 04:", "FORMULA 04 SPECS:") + '</span>' +
        '<a href="#pdp4-porphyrin">' + tx("01. Kimia Noda Porfirin &amp; Dandelion + HA", "01. Porphyrin Chemistry &amp; Dandelion + HA") + '</a>' +
        '<a href="#pdp4-peptide-baking">' + tx("02. Peptida Rendah IgE &amp; Panggang Lambat ≤18%", "02. Low-kDa IgE Peptides &amp; ≤18% Slow Baking") + '</a>' +
        '<a href="#pdp4-senior-topper">' + tx("03. Gigi Senior, Topper 50:50 &amp; 4×200g Kedap", "03. Senior Bite, 50:50 Topper &amp; 4×200g Inner Packs") + '</a>' +
        '<a href="#pdp4-ingredients">' + tx("04. Anatomi 9 Bahan Fungsional", "04. 9-Ingredient Functional Anatomy") + '</a>' +
        '<a href="#pdp4-calc-dual">' + tx("05. Kalkulator Porsi 100% vs Topper 50:50", "05. Dual 100% vs. 50:50 Topper Calculator") + '</a>' +
        '<a href="#pdp4-table-packs">' + tx("06. Tabel 1,5–10 Kg, Kemasan &amp; Galeri Asli", "06. 1.5–10 Kg Chart, Packs &amp; Original Gallery") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + SOFT GEN-2 TEAR STAINS OVERVIEW (s9-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-pdp-switcher" aria-label="5 Formulas Switcher">' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed 5mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage 7mm</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat FLUTD 32% CP</a>' +
            '<a class="dzr-pdp-sw-link is-current" href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Tear Stains</a>' +
            '<a class="dzr-pdp-sw-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("FORMULA SOFT HAND-COOK GEN-2 (04) • KELEMBAPAN ≤18% • TANPA GULA • BEBAS BABI", "2ND-GEN SOFT HAND-COOK FORMULA (04) • ≤18% MOISTURE • NO ADDED SUGAR • PORK-FREE") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "DAZZLE Soft Hand-Cook — Tear Stains (Peptida Terhidrolisis, Dandelion Barat &amp; Asam Hialuronat)",
                  "DAZZLE Soft Hand-Cook — Tear Stains (Hydrolyzed Peptides, Western Dandelion &amp; Hyaluronic Acid)"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Mengapa mengelap bulu bawah mata setiap pagi sering belum cukup menghentikan noda cokelat kemerahan pada anjing putih? Karena pemicu utamanya berasal dari dalam: reaktivitas alergi protein utuh (IgE) dan oksidasi zat besi-porfirin di dalam air mata. DAZZLE Soft Gen-2 Tear Stains dipanggang perlahan pada suhu rendah dengan kelembapan empuk ≤18% tanpa gula tambahan—memadukan peptida terhidrolisis molekul rendah, ekstrak Dandelion Barat (taraxasterol), Asam Hialuronat, L-Lysine, dan Omega-3 dalam 4 pouch kedap @200g.",
                  "Why does wiping periocular fur every morning often fall short of stopping reddish-brown tear streaks on white-coated dogs? Because the primary triggers originate internally from intact-protein IgE dietary sensitivity and iron-porphyrin oxidation in tears. Slow-baked at gentle temperatures to a pillowy ≤18% moisture bite without added sugar, DAZZLE Soft Gen-2 Tear Stains unites low-molecular hydrolyzed peptides, Western Dandelion taraxasterol, Hyaluronic Acid, L-Lysine, and Omega-3 across 4 individually sealed 200g inner pouches."
                ) +
              '</p>' +

              '<div class="dzr-breed-row">' +
                '<span class="dzr-breed-chip">Maltese &amp; Bichon Frise</span>' +
                '<span class="dzr-breed-chip">White / Cream Poodle &amp; Maltipoo</span>' +
                '<span class="dzr-breed-chip">White Pomeranian &amp; Spitz</span>' +
                '<span class="dzr-breed-chip">Shih Tzu &amp; Westie</span>' +
                '<span class="dzr-breed-chip">' + tx("Anjing Senior Gigi Sensitif &amp; Topper 50:50", "Fragile-Teeth Seniors &amp; 50:50 Functional Topper") + '</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#pdp4-calc-dual">' + tx("Hitung Porsi 100% Soft atau Campur 50:50 ↓", "Calculate 100% Sole Diet or 50:50 Topper ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#pdp4-table-packs">' + tx("Pilih Kemasan (40g Trial / 800g [200g×4]) ↓", "Choose Pack (40g Trial / 800g [200g×4]) ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-01-soft-dual-white-toy-dogs-hero.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-01-soft-dual-white-toy-dogs-hero.jpg" alt="White Maltese and Bichon Frise with Clean Bright Eyes Eating DAZZLE Soft Tear Stains">' +
              '<div class="dzr-visual-caption">' +
                '<strong>2ND-GEN HUMAN-GRADE STYLE SLOW-BAKED SOFT CUBES</strong>' +
                '<span>' + tx("Sachet Uji 40g • Boks 800g (4 × 200g Pouch Kedap Terpisah)", "40g Trial Pack • 800g Box (4 × 200g Sealed Inner Pouches)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER RIBBON */
          '<div class="dzr-ga-ribbon">' +
            '<div class="dzr-ga-tile"><small>' + tx("Peptida Protein", "Peptide Protein") + '</small><strong>≥ 22.0%</strong><span>26.8% Dry Matter</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Lemak &amp; Omega-3", "Crude Fat &amp; Omega") + '</small><strong>≥ 10.0%</strong><span>12.2% DM (Gentle)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Kadar Air Empuk", "Tender Moisture") + '</small><strong>≤ 18.0%</strong><span>Glycerin Lock • No Sugar</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Serat / Abu", "Fiber / Ash") + '</small><strong>≤ 4.0 / 8.0%</strong><span>Ca:P 1.29:1 (0.9/0.7)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Est. Energi (ME)", "Modeled ME") + '</small><strong>~2,950</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dzr-ga-tile"><small>' + tx("Kemasan Dalam", "Inner Freshness") + '</small><strong>200g × 4</strong><span>4 Hermetic Pouches</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: LACRIMAL PORPHYRIN OXIDATION CHEMISTRY & DANDELION + HYALURONIC ACID (s9-03 & s9-02) */
      '<section id="pdp4-porphyrin" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:88px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-03-porphyrin-lacrimal-oxidation-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-03-porphyrin-lacrimal-oxidation-dark.jpg" alt="Biochemical Mechanism of Iron-Porphyrin Lacrimal Tear Oxidation on White Fur" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>LACRIMAL IRON-PORPHYRIN PHOTO-OXIDATION</strong>' +
                '<span>' + tx("Mengapa Air Mata Berubah Menjadi Noda Merah Karat Saat Terkena Udara &amp; Cahaya", "How Iron-Bearing Porphyrins Oxidize Into Rust-Red Streaks Upon Air &amp; Light Exposure") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("OFTALMOLOGI NUTRISI 01 • MENGENALI AKAR NODA PORFIRIN", "OCULAR NUTRITION SCIENCE 01 • THE PORPHYRIN ROOT CAUSE") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengapa Noda Air Mata Berwarna Merah Karat? Memahami Metabolisme Zat Besi-Porfirin &amp; Epifora",
                  "Why Are Tear Stains Rust-Brown? Understanding Iron-Porphyrin Excretion &amp; Reflex Epiphora"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Noda cokelat kemerahan di sudut mata Maltese, Bichon, dan Poodle putih disebabkan oleh porfirin—molekul pembawa zat besi hasil pemecahan alami sel darah merah. Umumnya sebagian besar porfirin dibuang melalui empedu hati dan feses, namun kelebihannya keluar lewat kelenjar air mata (lakrimal) dan liur.",
                  "Reddish-brown streaks beneath the eyes of white Maltese, Bichons, and Toy Poodles stem primarily from porphyrins—iron-containing ring molecules produced during normal red-blood-cell turnover. While most porphyrins exit via hepatic bile, excess overflow excretes through lacrimal tears and saliva."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ketika sensitivitas pakan atau iritasi memicu produksi air mata berlebih (epifora), cairan kaya zat besi ini membasahi bulu wajah lalu mengalami foto-oksidasi di bawah cahaya menjadi warna karat yang sulit dibersihkan.",
                  "When dietary sensitivity triggers excessive reflex tearing (epiphora), iron-bearing tears saturate facial fur and photo-oxidize under daylight into stubborn rust-colored stains while leaving damp skin folds vulnerable to irritation."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("FITOTERAPI KOREA 02 • DANDELION BARAT, ASAM HIALURONAT &amp; L-LYSINE", "KOREAN PHYTO-THERAPY 02 • WESTERN DANDELION, HYALURONIC ACID &amp; L-LYSINE") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Perawatan Internal 3-Jalur: Ekstrak Dandelion Barat (Taraxasterol), Asam Hialuronat &amp; Omega-3",
                  "3-Pathway Internal Ocular Care: Western Dandelion Taraxasterol, Hyaluronic Acid &amp; Marine Omega-3"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "DAZZLE Soft Tear Stains mendukung kejernihan area mata dari dalam melalui tiga jalur nutrisi sinergis: (1) Ekstrak Dandelion Barat (Taraxacum officinale, kaya fitosterol taraxasterol &amp; asam klorogenat) untuk menopang aliran empedu hati yang sehat agar metabolit porfirin terbuang normal lewat feses, (2) Asam Hialuronat (Hyaluronic Acid) &amp; Omega-3 EPA/DHA untuk merawat stabilitas lapisan air mata (tear film) agar permukaan mata tetap nyaman, serta (3) asam amino esensial L-Lysine untuk ketahanan mukosa konjungtiva.",
                  "DAZZLE Soft Tear Stains supports periocular clarity internally across three synergistic pathways: (1) Western Dandelion extract (Taraxacum officinale, rich in taraxasterol and chlorogenic polyphenols) supporting normal hepatic-biliary clearance of porphyrin metabolites, (2) Hyaluronic Acid plus marine Omega-3 EPA/DHA nourishing tear-film stability to soothe dry-eye reflex tearing, and (3) essential L-Lysine supporting conjunctival mucosal resilience."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-02-tearstain-dandelion-hyaluronic-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-02-tearstain-dandelion-hyaluronic-bright.jpg" alt="Western Dandelion Taraxasterol Hyaluronic Acid and Omega-3 Ocular Nutrition" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>WESTERN DANDELION + HYALURONIC ACID + L-LYSINE</strong>' +
                '<span>' + tx("Klirens Hepatik Porfirin • Kelembapan Lapisan Air Mata • Bulu Wajah Bersih", "Hepatic Porphyrin Support • Tear-Film Hydration • Cleaner Facial Fur") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: LOW-KDA HYDROLYZED PEPTIDES (IGE EVASION) & LOW-TEMP HAND-CUT SLOW BAKING (s9-07 & s2-08) */
      '<section id="pdp4-peptide-baking" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:84px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s09/s9-07-low-kda-peptide-ige-evasion-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-07-low-kda-peptide-ige-evasion-dark.jpg" alt="Low-Molecular Hydrolyzed Peptides Slipping Below Mast-Cell IgE Cross-Linking Threshold" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>LOW-MOLECULAR HYDROLYZED PEPTIDES (IgE SHIELD)</strong>' +
                '<span>' + tx("Membantu Menekan Pelepasan Histamin Pemicu Mata Berair &amp; Garuk Wajah", "Helping Reduce Mast-Cell Histamine Release Linked to Reflex Tearing &amp; Facial Itch") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("IMUNOLOGI ALERGI PAKAN 03 • PEPTIDA TERHIDROLISIS MOLEKUL RENDAH", "DIETARY ALLERGY IMMUNOLOGY 03 • LOW-MOLECULAR HYDROLYZED PEPTIDES") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Menangani Pemicu Alergi di Hulu: Bagaimana Pemecahan Peptida Membantu Mengurangi Reaktivitas IgE",
                  "Addressing Dietary Triggers Upstream: How Enzymatic Peptide Cleavage Lowers IgE Reactivity"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Banyak anjing kecil mengalami mata berair berkepanjangan dan telinga merah karena sistem imun mukosa mengenali molekul protein utuh berukuran besar sebagai alergen—menjembatani dua antibodi IgE pada sel mast dan melepaskan histamin yang mempersempit saluran pembuangan air mata (nasolakrimal).",
                  "Many small dogs experience chronic watery eyes and ear redness when mucosal immune cells treat large intact dietary proteins as allergens—bridging adjacent IgE receptors on mast cells and releasing histamine that narrows the nasolacrimal tear-drainage duct."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "DAZZLE Soft Gen-2 memecah protein hewani Bebas Babi secara enzimatik menjadi fragmen peptida kecil berberat molekul rendah yang membantu meminimalkan ikatan silang IgE sekaligus cepat diserap di usus halus.",
                  "DAZZLE 2nd-Gen Soft enzymatically cleaves Pork-Free animal proteins into low-molecular-weight peptide fragments—helping minimize IgE cross-linking while absorbing smoothly across the small intestine."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("REKAYASA KULINER GEN-2 (04) • PANGGANG LAMBAT SUHU RENDAH TANPA GULA", "2ND-GEN CULINARY ENGINEERING (04) • ZERO-SUGAR LOW-TEMP SLOW BAKING") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Evolusi dari Pakan Semi-Moist Lama: Kelembapan ≤18% dengan Gliserin Nabati &amp; Tanpa Gula Tambahan",
                  "Evolved Beyond 1st-Gen Semi-Moist Foods: ≤18% Pillowy Moisture Locked Without Added Sugar"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Pakan lembut (semi-moist) generasi lama kerap memakai sirup gula/fruktosa dan humektan sintetis untuk menahan air. Proses Generasi ke-2 Korea DAZZLE memanggang adonan secara perlahan pada suhu rendah, dipotong rapi bergaya hand-cut, serta mengunci kelembapan empuk ≤18% menggunakan gliserin nabati kualitas pangan tanpa gula tambahan dengan target masa simpan tersegel 18 bulan.",
                  "Older first-generation semi-moist foods frequently relied on corn syrup, sucrose, or synthetic humectants. DAZZLE's 2nd-Generation Korean process slow-bakes dough gently at low temperatures, cuts tender hand-cook style cubes, and stabilizes ≤18.0% moisture using food-grade vegetable glycerin without added sugar—targeting an 18-month sealed shelf life."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" data-dzr-zoom="./storage/rebuilt_s02/s2-08-hydrolyzed-low-kda-peptide-baking.jpg" alt="Slow Low-Temperature Hand-Cut Baking Locking In ≤18% Moisture Without Sugar" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>SLOW LOW-TEMP HAND-CUT BAKING (≤18% MOISTURE)</strong>' +
                '<span>' + tx("Tanpa Sirup Gula • Tanpa Pewarna Buatan • Gliserin Nabati Pangan", "No Added Sugar • No Artificial Dyes • Food-Grade Vegetable Glycerin") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: SENIOR TEETH COMFORT, 50:50 TOPPER SYNERGY & 4x200G HERMETIC INNER POUCHES (s9-06, s9-08, s9-09) */
      '<section id="pdp4-senior-topper" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("FLEKSIBILITAS PENYAJIAN &amp; PERLINDUNGAN KELEMBAPAN TROPIS", "VERSATILE DAILY FEEDING &amp; TROPICAL MOISTURE PROTECTION") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Nyaman untuk Gigi Anjing Senior, Praktis sebagai Topper 50:50 &amp; Tetap Empuk berkat 4 Pouch Kedap @200g", "Gentle on Senior Teeth, Versatile as a 50:50 Topper &amp; Protected via 4×200g Sealed Pouches") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:30px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-06-senior-gentle-bite-18pct-soft-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-06-senior-gentle-bite-18pct-soft-bright.jpg" alt="Senior and Toy Dog Chewing Pillowy ≤18% Soft Cubes Effortlessly" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">05 • RAMAH GIGI SENIOR &amp; ANAKAN</span>' +
                '<h3 class="dzr-h3">' + tx("Tekstur Empuk Tanpa Perlu Direndam Air Terlebih Dahulu", "Ready-to-Chew Tender Texture for Aging &amp; Post-Dental Dogs") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Anjing usia 7+ tahun atau pasca-perawatan gigi sering kesulitan menggigit kibble keras namun enggan makan pakan kaleng basah. Kubus ≤18% DAZZLE langsung empuk dikunyah begitu dibuka dari pouch.",
                     "Dogs aged 7+ or recovering from dental care often struggle with hard pellets yet dislike messy wet cans. DAZZLE's ≤18% tender cubes compress gently with minimal jaw effort right out of the pouch.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-08-topper-5050-dry-soft-synergy-bright.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-08-topper-5050-dry-soft-synergy-bright.jpg" alt="50:50 Dual-Texture Bowl Mixing Dry 5mm Kibble and Soft Tear-Stain Cubes" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">06 • METODE KOMBINASI TOPPER 50:50</span>' +
                '<h3 class="dzr-h3">' + tx("Sajikan 100% Pakan Utama atau Campur 50:50 di Atas Kibble 5mm", "Serve as a 100% Complete Meal or a 50:50 Functional Topper") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Ingin memadukan kerenyahan kibble dengan nutrisi noda mata &amp; kelezatan ganda? Campurkan 50% kalori Dog Small Breed 5mm + 50% kalori Soft Tear Stains—memperpanjang masa pakai boks 800g hingga ~22 hari untuk anjing 2,5 kg.",
                     "Want both crisp kibble texture and targeted ocular care? Blend 50% calories from Small Breed 5mm with 50% calories from Soft Tear Stains—extending one 800g box to ~22 days for a 2.5 kg toy dog.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s09/s9-09-four-200g-inner-pouches-aw-lock-dark.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-09-four-200g-inner-pouches-aw-lock-dark.jpg" alt="800g Box Containing 4 Individually Sealed 200g NO AIR-HOLE Inner Pouches" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">07 • 4 × 200G INNER FRESHNESS LOCK</span>' +
                '<h3 class="dzr-h3">' + tx("Tetap Empuk &amp; Higienis berkat 4 Pouch Kedap @200g", "Protected Freshness: 4 Individually Sealed 200g Foil Pouches") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14px;">' +
                  tx("Jika pakan lembut 1 kg dibuka sekaligus, sisa bagian bawah mudah mengering di ruang AC atau terpapar udara lembap. Boks 800g DAZZLE membagi isi ke dalam 4 pouch aluminium NO AIR-HOLE @200g (~2–4 hari per pouch) sehingga pouch lainnya tetap tersegel.",
                     "Single-bag 1 kg soft diets can dry out in AC rooms or absorb tropical humidity before finishing. DAZZLE divides each 800g box into four sealed 200g foil pouches (~2–4 days per pouch), keeping unopened portions fresh.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 9-INGREDIENT FUNCTIONAL ANATOMY BREAKDOWN */
      '<section id="pdp4-ingredients" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TRANSPARANSI KOMPOSISI • ANATOMI FUNGSIONAL 9 KOMPONEN SOFT TEAR STAINS", "INGREDIENT TRANSPARENCY • 9-COMPONENT OCULAR &amp; HYPOALLERGENIC ANATOMY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Peran Biologis Setiap Bahan Aktif di Dalam DAZZLE Soft Hand-Cook — Tear Stains", "Biological Role of Every Active Ingredient in DAZZLE Soft — Tear Stains") +
          '</h2>' +

          '<div class="dzr-ing-grid" style="margin-top:28px;">' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">01 • LOW-kDA PEPTIDES</span><h3>' + tx("Peptida Hewani Terhidrolisis", "Hydrolyzed Animal Peptides") + '</h3><p>' + tx("Protein Bebas Babi yang dipecah secara enzimatik menjadi peptida molekul rendah untuk membantu menekan reaksi alergi IgE pemicu mata berair.", "Pork-Free animal proteins enzymatically cleaved into low-molecular peptides to help lower IgE allergy triggers behind reflex tearing.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">02 • PORPHYRIN CLEARANCE</span><h3>' + tx("Ekstrak Dandelion Barat", "Western Dandelion (Taraxasterol)") + '</h3><p>' + tx("Kaya fitosterol taraxasterol &amp; polifenol yang mendukung fungsi hati-empedu normal agar metabolit besi-porfirin tidak berlebih di air mata.", "Supplies taraxasterol and polyphenols supporting normal hepatic-biliary clearance of iron-porphyrin metabolites.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">03 • TEAR-FILM MOISTURE</span><h3>' + tx("Asam Hialuronat (Hyaluronic Acid)", "Bio-Available Hyaluronic Acid") + '</h3><p>' + tx("Glikosaminoglikan pengikat air alami yang membantu menjaga kelembapan lapisan air mata (tear film) dan kenyamanan permukaan mata.", "Hydrophilic glycosaminoglycan helping nourish tear-film stability and soothing dry-eye surface irritation.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">04 • CONJUNCTIVAL DEFENSE</span><h3>' + tx("L-Lysine &amp; Kompleks PROTAM", "L-Lysine &amp; Fermented PROTAM") + '</h3><p>' + tx("Asam amino esensial hasil fermentasi untuk menopang ketahanan mukosa mata serta menghadirkan rasa umami alami.", "Fermentation-derived essential L-Lysine supporting periocular mucosal resilience alongside natural savory palatability.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">05 • PERIOCULAR SKIN</span><h3>' + tx("Omega-3 Laut (EPA &amp; DHA)", "Marine Omega-3 (EPA &amp; DHA)") + '</h3><p>' + tx("Merawat ketenangan kulit lipatan bawah mata serta menjaga kilau bersih bulu putih anjing ras toy.", "Helps calm skin sensitivity along damp facial folds while nourishing bright, lustrous coat quality.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">06 • ZERO-SUGAR MOISTURE</span><h3>' + tx("Gliserin Nabati Kualitas Pangan", "Food-Grade Vegetable Glycerin") + '</h3><p>' + tx("Mengunci tekstur empuk ≤18% dan menjaga aktivitas air (Aw) tetap stabil tanpa tambahan gula sukrosa maupun sirup.", "Maintains pillowy ≤18% tenderness and controlled water activity (Aw) without added sucrose or corn syrup.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">07 • PATELLA &amp; JOINTS</span><h3>Boswellia Serrata (AKBA) + MSM</h3><p>' + tx("Dukungan sendi lutut patella harian yang terintegrasi untuk ras kecil seperti Maltese, Bichon, Poodle, dan Pomeranian.", "Integrated daily 5-LOX modulation and organic sulfur supporting toy-breed kneecap and joint cartilage.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">08 • GUT MICROBIOME</span><h3>' + tx("Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics") + '</h3><p>' + tx("L. paracasei, B. bifidum, dan B. longum + serat prebiotik untuk keseimbangan imun usus (GALT) dan feses padat.", "L. paracasei, B. bifidum, and B. longum plus prebiotics supporting gut-immune balance and well-formed stools.") + '</p></div>' +
            '<div class="dzr-ing-card"><span class="dzr-ing-role">09 • INDOOR ODOR CARE</span><h3>' + tx("Yucca Schidigera 60% &amp; Tokoferol", "60% Yucca &amp; Mixed Tocopherols") + '</h3><p>' + tx("Membantu mengurangi bau amonia feses di dalam rumah serta menstabilkan lemak sehat secara alami tanpa BHA/BHT.", "Helps bind volatile fecal ammonia indoors while stabilizing lipids naturally with Vitamin E tocopherols (no BHA/BHT).") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: INTERACTIVE DUAL-MODE CALCULATOR (100% SOLE DIET VS 50:50 TOPPER) & MACRO CUBE VIEW (s5-05) */
      '<section id="pdp4-calc-dual" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR DUA MODE PENYAJIAN (100% SOFT vs TOPPER 50:50)", "DUAL-MODE PORTION CALCULATOR (100% SOFT vs. 50:50 TOPPER)") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Takaran Gram Harian &amp; Durasi Pouch 200g / Boks 800g", "Estimate Daily Grams &amp; 200g Inner Pouch / 800g Box Duration") + '</h3>' +
              '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 16px;">' +
                tx("Dimodelkan pada ~2.950 kkal/kg (Soft) dan ~3.428 kkal/kg (Dry 5mm) melalui rumus NRC (70 × BB^0,75). Tutup rapat atau simpan di wadah kedap setelah pouch 200g dibuka.", "Modeled at ~2,950 kcal/kg (Soft) and ~3,428 kcal/kg (Dry 5mm) via NRC (70 × BW^0.75). Seal opened 200g inner pouches tightly in a cool dry spot.") +
              '</p>' +

              '<div class="dzr-grid-3" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="pdp4-wt">' + tx("Berat Anjing (Kg)", "Dog Weight (Kg)") + '</label>' +
                  '<input type="number" id="pdp4-wt" min="0.6" max="25.0" step="0.2" value="3.5">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp4-mode">' + tx("Mode Penyajian", "Feeding Mode") + '</label>' +
                  '<select id="pdp4-mode">' +
                    '<option value="sole" selected>' + tx("100% Pakan Utama Soft", "100% Sole Soft Meal") + '</option>' +
                    '<option value="topper">' + tx("50:50 Campur Dry 5mm", "50:50 Mix w/ Dry 5mm") + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="pdp4-st">' + tx("Profil Usia", "Life Profile") + '</label>' +
                  '<select id="pdp4-st">' +
                    '<option value="2.0">' + tx("Puppy Tumbuh (2,0×)", "Growing Puppy (2.0×)") + '</option>' +
                    '<option value="1.5" selected>' + tx("Dewasa Indoor (1,5×)", "Indoor Adult (1.5×)") + '</option>' +
                    '<option value="1.25">' + tx("Senior 7+ / Steril (1,25×)", "Senior 7+ / Fit (1.25×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-pdp4-calc-out"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" alt="Macro Inspection of Hand-Cut ≤18% Moisture Tender Soft Cubes" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>HAND-CUT PILLOWY CUBE MACRO (≤18% MOISTURE)</strong>' +
                '<span>' + tx("Tidak Lengket di Tangan • Minim Serbuk Remah • Praktis juga untuk Reward Latihan", "Clean Non-Sticky Touch • Minimal Crumb Dust • Doubles as Healthy Training Rewards") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: 1.5–10.0 KG FEEDING REFERENCE TABLE, PACK SELECTOR & ORIGINAL ARCHIVE GALLERY (s9-10) */
      '<section id="pdp4-table-packs" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TABEL ACUAN TAKARAN HARIAN (1,5 – 10,0 KG) &amp; PILIHAN KEMASAN", "DAILY FEEDING CHART (1.5 – 10.0 KG) &amp; OFFICIAL PACK FORMATS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Perbandingan Takaran 100% Soft vs Kombinasi 50:50 &amp; Format Kemasan Resmi", "Modeled 100% Sole-Diet vs. 50:50 Topper Chart &amp; Official Packaging") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~2.950 kkal/kg; takaran aktual umumnya disesuaikan sekitar ±15% menurut aktivitas individu. Untuk mendukung kebersihan bulu bawah mata selama 4–6 minggu masa tumbuh bulu baru, batasi camilan sampingan tinggi garam atau pewarna buatan.",
              "Portions below are modeled from NRC (70 × BW^0.75) at ~2,950 kcal/kg; typical portions vary by ±15% depending on individual activity. To support cleaner periocular fur regrowth over 4–6 weeks, limit high-salt or artificially dyed side snacks."
            ) +
          '</p>' +

          '<div class="dzr-table-wrap" style="margin:24px 0 48px;">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Berat Badan Anjing", "Dog Body Weight") + '</th>' +
                '<th>RER</th>' +
                '<th>' + tx("100% Soft Dewasa (1,5×)", "100% Soft Adult (1.5×)") + '</th>' +
                '<th>' + tx("100% Soft Senior (1,25×)", "100% Soft Senior (1.25×)") + '</th>' +
                '<th>' + tx("Mode Topper 50:50 (Soft + Dry 5mm)", "50:50 Mix (Soft + Dry 5mm)") + '</th>' +
                '<th>' + tx("Durasi 1 Pouch 200g (100%)", "200g Pouch (Sole)") + '</th>' +
                '<th>' + tx("Durasi Boks 800g (100% / Topper)", "800g Box (Sole / Topper)") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1.5 Kg</strong> (Teacup Maltese / Yorkie)</td><td>~95 kcal</td><td class="dzr-mono">~48 g/hr</td><td>~40 g/hr</td><td class="dzr-mono">~24g Soft + ~21g Dry</td><td>~4.2 ' + tx("hr", "d") + '</td><td>~16.7 / ~33.3 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>2.5 Kg</strong> (Maltese / Pomeranian)</td><td>~139 kcal</td><td class="dzr-mono">~71 g/hr</td><td>~59 g/hr</td><td class="dzr-mono">~35g Soft + ~30g Dry</td><td>~2.8 ' + tx("hr", "d") + '</td><td>~11.3 / ~22.9 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>3.5 Kg</strong> (Toy Poodle / Maltipoo)</td><td>~179 kcal</td><td class="dzr-mono">~91 g/hr</td><td>~76 g/hr</td><td class="dzr-mono">~46g Soft + ~39g Dry</td><td>~2.2 ' + tx("hr", "d") + '</td><td>~8.8 / ~17.4 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>4.5 Kg</strong> (Bichon Frise / Shih Tzu)</td><td>~216 kcal</td><td class="dzr-mono">~110 g/hr</td><td>~92 g/hr</td><td class="dzr-mono">~55g Soft + ~47g Dry</td><td>~1.8 ' + tx("hr", "d") + '</td><td>~7.3 / ~14.5 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>6.0 Kg</strong> (Mini Poodle / Westie)</td><td>~268 kcal</td><td class="dzr-mono">~136 g/hr</td><td>~114 g/hr</td><td class="dzr-mono">~68g Soft + ~59g Dry</td><td>~1.5 ' + tx("hr", "d") + '</td><td>~5.9 / ~11.8 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>8.0 Kg</strong> (Cavalier / Mini Schnauzer)</td><td>~333 kcal</td><td class="dzr-mono">~169 g/hr</td><td>~141 g/hr</td><td class="dzr-mono">~85g Soft + ~73g Dry</td><td>~1.2 ' + tx("hr", "d") + '</td><td>~4.7 / ~9.4 ' + tx("hari", "days") + '</td></tr>' +
                '<tr><td><strong>10.0 Kg</strong> (Spitz / French Bulldog)</td><td>~394 kcal</td><td class="dzr-mono">~200 g/hr</td><td>~167 g/hr</td><td class="dzr-mono">~100g Soft + ~86g Dry</td><td>~1.0 ' + tx("hr", "d") + '</td><td>~4.0 / ~8.0 ' + tx("hari", "days") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          /* PANORAMIC SOFT GEN-2 PACKAGING SHOWCASE (s9-10) */
          '<div class="dzr-visual-card" style="margin-bottom:28px;">' +
            '<img src="./storage/rebuilt_s09/s9-10-soft-40g-800g-4pack-b2b-pano.jpg" data-dzr-zoom="./storage/rebuilt_s09/s9-10-soft-40g-800g-4pack-b2b-pano.jpg" alt="DAZZLE 2nd-Gen Soft Packaging Lineup: 40g Trial Pack and 800g Box with 4x200g Sealed Inner Pouches" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>OFFICIAL 2ND-GEN SOFT HERMETIC PACKAGING</strong>' +
              '<span>' + tx("Sachet Uji 40g &amp; Boks 800g (Berisi 4 × 200g Pouch Aluminium Kedap NO AIR-HOLE)", "40g Trial Pack &amp; 800g Retail Box (Containing 4 × 200g Hermetic NO AIR-HOLE Foil Pouches)") + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-pack-selector">' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="40g Single-Serve Soft Trial Pack (Tear Stains Taste & Chew Test)">' +
              '<small>FORMAT 01 • UJI TEKSTUR EMPUK</small>' +
              '<strong>40g Soft Trial Sachet</strong>' +
              '<span>' + tx("Uji langsung respons anjing pemilih atau anjing senior mengunyah kubus lembut ≤18% ini di rumah.", "Let picky toy dogs or fragile-toothed seniors test the pillowy ≤18% bite first.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice is-selected" data-dzr-pack="800g Box (4 × 200g Individually Sealed Inner Pouches)">' +
              '<small>FORMAT 02 • BOKS UTAMA 4 POUCH KEDAP</small>' +
              '<strong>800g Box (200g × 4 Pouches)</strong>' +
              '<span>' + tx("4 pouch kedap @200g menjaga setiap takaran tetap empuk &amp; higienis di iklim tropis untuk program harian.", "Four sealed 200g inner packs preserve tenderness in tropical humidity for daily ocular nutrition.") + '</span>' +
            '</button>' +
            '<button type="button" class="dzr-pack-choice" data-dzr-pack="50:50 Functional Bundle (Soft Tear Stains 800g + Small Breed 5mm 1.50 Kg)">' +
              '<small>FORMAT 03 • PAKET SINERGI 50:50</small>' +
              '<strong>Combo 800g Soft + 1,5 Kg Dry 5mm</strong>' +
              '<span>' + tx("Kombinasi favorit pemilik Maltese/Poodle/Bichon: kibble mikro 5mm + topper lembut perawat noda air mata.", "Popular Maltese/Poodle/Bichon pairing: crisp 5 mm micro-kibble topped with ocular soft cubes.") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-bottom:56px;">' +
            '<a class="dzr-btn dzr-btn-primary" id="dzr-pdp4-wa-buy" href="#" target="_blank" rel="noopener">💬 ' + tx("Tanya Pembelian / Kemasan Ini via WhatsApp →", "Inquire About This Pack via WhatsApp →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">🛒 ' + tx("Cek di Ekosistem sisPet.id ↗", "Check on sisPet.id ↗") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html?sku=SOFT-TEAR-800G">🤝 ' + tx("Partnership Salon / Klinik / Toko", "Salon / Clinic / Store Partnership") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">' + tx("Produk Berikutnya: Soft Gen-2 Bronchi (Napas) →", "Next Formula: Soft Gen-2 Bronchi (Airway) →") + '</a>' +
          '</div>' +

          (PDP4_ORIGINAL_IMAGES.length > 0
            ? '<div style="border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP FOTO KEMASAN &amp; DETAIL ASLI SOFT TEAR STAINS", "COMPLETE ORIGINAL PRODUCT PHOTO ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Soft Hand-Cook Tear Stains (Klik Gambar untuk Memperbesar)", "Preserved Original Photos for Soft Hand-Cook Tear Stains (Click to Zoom)") + '</h3>' +
                '<div class="dzr-pdp-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          (PDP4_KR_INFOGRAPHICS.length > 0
            ? '<div style="margin-top:44px;">' +
                '<span class="dzr-eyebrow is-orange">KOREAN OFFICIAL DETAIL INFOGRAPHICS</span>' +
                '<div class="dzr-kr-strip">' + krStripHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var wtIn    = document.getElementById("pdp4-wt");
    var modeSel = document.getElementById("pdp4-mode");
    var stSel   = document.getElementById("pdp4-st");

    if (wtIn) {
      wtIn.value = dogWeightKg;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.4) { dogWeightKg = v; updateTearSoftCalculator(); }
      });
    }
    if (modeSel) {
      modeSel.value = feedMode;
      modeSel.addEventListener("change", function () {
        feedMode = modeSel.value || "sole";
        updateTearSoftCalculator();
      });
    }
    if (stSel) {
      stSel.value = String(stageMult);
      stSel.addEventListener("change", function () {
        stageMult = parseFloat(stSel.value) || 1.5;
        updateTearSoftCalculator();
      });
    }

    root.querySelectorAll("[data-dzr-pack]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPack = btn.getAttribute("data-dzr-pack") || selectedPack;
        syncPackSelection();
      });
    });

    updateTearSoftCalculator();
    syncPackSelection();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPdp4SoftTear();
      if (window.DZR) DZR.onLangChange(renderPdp4SoftTear);
    });
  } else {
    renderPdp4SoftTear();
    if (window.DZR) DZR.onLangChange(renderPdp4SoftTear);
  }
})();