/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 4/20 — Flagship Consumer Home Page Renderer (index.html & id__index.html)
   - Default Bahasa Indonesia (ID) + Instant top-right EN toggle
   - Integrates ALL 10 Stage-1 sisPet visuals (rebuilt_s01), Official YouTube
     brand film & Shorts, ALL original index.html visual assets, Interactive
     Pet-Parent Formula Finder & NRC Portion Estimator, 6-Pillar Korean Facility
     & Nutritional Science, Multi-Country Asian Reviews (KR/VN/MY/ID), and
     Consumer Shopping Channels + Clean Partnership Gateway.
   ========================================================================== */
(function () {
  "use strict";

  var HOME_ORIGINAL_IMAGES = ["./storage/img_0001.png", "./storage/img_0002.jpg", "./storage/img_0004.jpg", "./storage/img_0006.jpg", "./storage/img_0007.jpg", "./storage/img_0008.jpg", "./storage/img_0009.jpg", "./storage/img_0010.jpg"];

  var FORMULAS = [
    {
      key: "small5mm",
      species: "dog",
      code: "FORMULA 01 • ANJING RAS KECIL",
      codeEn: "FORMULA 01 • SMALL & TOY BREED DOG",
      nameId: "DAZZLE Dog Small Breed — Lamb & Rice (Kibble Mikro 5mm)",
      nameEn: "DAZZLE Dog Small Breed — Lamb & Rice (5mm Micro-Kibble)",
      href: "./product__dazzle-small-breed-dog-food.html",
      img: "./storage/rebuilt_s06/s6-01-small-breed-5mm-hero-editorial.jpg",
      cp: "≥ 28.0% (31.1% DM)",
      fat: "≥ 15.0% (16.7% DM)",
      me: 3445,
      kibbleId: "Bulat Mikro 5,0 mm (+40% rasio luas permukaan enzim)",
      kibbleEn: "5.0 mm Micro-Sphere (+40% enzyme surface-to-volume ratio)",
      factorDef: 1.6,
      summaryId: "Dirancang khusus untuk rahang mungil & laju metabolisme cepat ras toy/kecil (Maltese, Poodle, Pomeranian, Shih Tzu, Bichon). Memadukan domba Australia Bebas Babi, 99,15% DAZZLE PREMIX, proteksi lutut patella Boswellia AKBA + MSM, Sinbiotik 3 Galur, dan Yucca 60%.",
      summaryEn: "Tailored for petite toy-breed jaws and rapid metabolic rates (Maltese, Toy Poodle, Pomeranian, Shih Tzu, Bichon). Combines Pork-Free Australian lamb, 99.15% DAZZLE PREMIX, Boswellia AKBA + MSM patella joint care, 3-Strain Synbiotics, and 60% Yucca odor control.",
      tags: ["5.0mm Micro", "CP ≥28%", "Patella AKBA+MSM", "70g • 1.5Kg • 15Kg"]
    },
    {
      key: "all7mm",
      species: "dog",
      code: "FORMULA 02 • ANJING SEMUA USIA",
      codeEn: "FORMULA 02 • ALL-STAGE & MULTI-DOG",
      nameId: "DAZZLE Dog All-Stage — Lamb & Rice (Dental 7mm & Propolis)",
      nameEn: "DAZZLE Dog All-Stage — Lamb & Rice (7mm Dental & Propolis)",
      href: "./product__dazzle-lamb-rice-dog-food.html",
      img: "./storage/rebuilt_s07/s7-01-allstage-7mm-hero-multidog.jpg",
      cp: "≥ 28.0% (31.1% DM)",
      fat: "≥ 14.0% (15.6% DM)",
      me: 3360,
      kibbleId: "Berpori 7,0 mm Pengikis Plak + Propolis Lebah",
      kibbleEn: "7.0 mm Aerated Dental Shear + Natural Bee Propolis",
      factorDef: 1.5,
      summaryId: "Solusi lengkap untuk anjing ras sedang-besar, anjing aktif, puppy masa pertumbuhan, dan rumah multi-anjing (Corgi, Beagle, Shiba, Golden Retriever, Collie). Dilengkapi Propolis gusi, L-Karnitin pembakar lemak otot, rasio mineral tulang presisi Ca:P 1,10:1, dan Boswellia + MSM.",
      summaryEn: "Complete nutrition for medium-to-large breeds, active dogs, growing puppies, and multi-dog families (Corgi, Beagle, Shiba, Golden Retriever, Collie). Fortified with oral Bee Propolis, L-Carnitine fat shuttle, balanced 1.10:1 Ca:P bone mineralization, and Boswellia + MSM.",
      tags: ["7.0mm Dental", "Propolis + L-Carnitine", "Ca:P 1.10:1", "70g • 1.5Kg • 15Kg"]
    },
    {
      key: "catflutd",
      species: "cat",
      code: "FORMULA 03 • KUCING SEMUA USIA",
      codeEn: "FORMULA 03 • ALL-STAGE FELINE FLUTD",
      nameId: "DAZZLE Cat All-Stage — Chicken & Salmon (32% CP • FLUTD Care)",
      nameEn: "DAZZLE Cat All-Stage — Chicken & Salmon (32% CP • FLUTD Care)",
      href: "./product__dry-food-cat-dazzle-all-life-stages.html",
      img: "./storage/rebuilt_s08/s8-01-cat-chicken-salmon-hero-duo.jpg",
      cp: "≥ 32.0% (35.6% DM)",
      fat: "≥ 14.0% (15.6% DM)",
      me: 3378,
      kibbleId: "Segitiga 3-Sisi Ramah Lidah Kucing Persia & Domestik",
      kibbleEn: "3-Lobe Sublingual Triangle for Flat-Faced & Shorthair Cats",
      factorDef: 1.2,
      summaryId: "Nutrisi karnivora sejati dari ayam murni Korea & salmon Atlantik Bebas Babi (35,6% protein bahan kering). Mendukung rentang target pH urin sedikit asam (6,2–6,4) + PAC Cranberry untuk perawatan saluran kemih FLUTD, Taurin esensial retina & jantung, serat selulosa pendorong hairball, serta Yucca 60%.",
      summaryEn: "True obligate-carnivore nutrition from Pork-Free Korean poultry & Atlantic salmon (35.6% Dry Matter protein). Supports a target slightly acidic urinary pH window (6.2–6.4) + Cranberry PACs for FLUTD care, essential Taurine, hairball cellulose transit, and 60% Yucca litter-box odor control.",
      tags: ["Target pH 6.2–6.4", "CP ≥32% (35.6% DM)", "Taurine + Hairball", "70g • 1.5Kg • 15Kg"]
    },
    {
      key: "softtear",
      species: "dog",
      code: "FORMULA 04 • SOFT HAND-COOK GEN-2",
      codeEn: "FORMULA 04 • 2ND-GEN FUNCTIONAL SOFT",
      nameId: "DAZZLE Soft Hand-Cook — Tear Stains (Noda Air Mata • Lembut 18%)",
      nameEn: "DAZZLE Soft Hand-Cook — Tear Stains (Ocular Care • 18% Moist)",
      href: "./product__soft-dog-food-dazzle-tear-stain.html",
      img: "./storage/rebuilt_s09/s9-01-soft-dual-white-toy-dogs-hero.jpg",
      cp: "≥ 22.0% (26.8% DM)",
      fat: "≥ 10.0% (12.2% DM)",
      me: 2950,
      kibbleId: "Kubus Panggang Lambat Kelembapan ≤18% (Tanpa Gula Tambahan)",
      kibbleEn: "Slow-Baked Hand-Cut Cubes ≤18% Moisture (No Added Sugar)",
      factorDef: 1.5,
      summaryId: "Pakan lembut generasi ke-2 dengan protein terhidrolisis molekul rendah (membantu meminimalkan pemicu alergi IgE) untuk anjing berbulu putih, senior bergigi sensitif, atau topper 50:50. Diperkaya ekstrak Dandelion Barat (taraxasterol), Asam Hialuronat, L-Lysine, dan Omega-3 untuk merawat noda mata porfirin dari dalam.",
      summaryEn: "2nd-generation slow-baked tender cubes made with low-molecular hydrolyzed peptides (designed to lower IgE dietary allergy triggers) for white-coated dogs, seniors, or 50:50 topper feeding. Enriched with Western Dandelion taraxasterol, Hyaluronic Acid, L-Lysine, and Omega-3 for internal porphyrin tear-stain care.",
      tags: ["≤18% Moist Cube", "Hydrolyzed Peptide", "Dandelion + HA", "40g • 800g (200g×4)"]
    },
    {
      key: "softbronchi",
      species: "dog",
      code: "FORMULA 05 • SOFT HAND-COOK GEN-2",
      codeEn: "FORMULA 05 • 2ND-GEN FUNCTIONAL SOFT",
      nameId: "DAZZLE Soft Hand-Cook — Bronchi (Saluran Napas • Pir Korea)",
      nameEn: "DAZZLE Soft Hand-Cook — Bronchi (Airway Care • Korean Pear)",
      href: "./product__soft-dog-food-lamb-rice-all-life-stages.html",
      img: "./storage/rebuilt_s09/s9-04-bronchi-korean-pear-cabbage-bright.jpg",
      cp: "≥ 22.0% (26.8% DM)",
      fat: "≥ 10.0% (12.2% DM)",
      me: 2950,
      kibbleId: "Kubus Lembut Minim Serbuk Remah (Ramah Trakea Sensitif)",
      kibbleEn: "Low-Dust 18%-Moisture Cubes (Gentle on Sensitive Trachea)",
      factorDef: 1.5,
      summaryId: "Dirancang bagi ras kecil & anjing senior yang sensitif pada trakea/tenggorokan (Pomeranian, Yorkie, Chihuahua, Pug). Tekstur lembut tanpa serbuk pakan kering, memadukan flavonoid Luteolin dari Buah Pir Korea (Pyrus pyrifolia), Vitamin U dari Kubis segar, domba terhidrolisis, serta Boswellia + MSM.",
      summaryEn: "Formulated for toy breeds and senior dogs with sensitive airways or tracheal cough triggers (Pomeranian, Yorkie, Chihuahua, Pug). Dust-free tender cubes pairing Korean Pear flavonoid Luteolin, fresh Cabbage Vitamin U, hydrolyzed lamb peptides, and Boswellia + MSM.",
      tags: ["Dust-Free Soft", "Korean Pear Luteolin", "Cabbage Vit-U", "40g • 800g (200g×4)"]
    }
  ];

  var selectedKey = "catflutd";
  var petWeight   = 4.0;

  function findFormula(k) {
    for (var i = 0; i < FORMULAS.length; i++) {
      if (FORMULAS[i].key === k) return FORMULAS[i];
    }
    return FORMULAS[0];
  }

  function renderFinderResult() {
    var box = document.getElementById("dzr-finder-output");
    if (!box || !window.DZR) return;
    var tx  = DZR.tx;
    var f   = findFormula(selectedKey);
    var res = DZR.calcRation(petWeight, f.factorDef, f.me, 1);

    var packLine = (f.key.indexOf("soft") === 0)
      ? tx("1 Pouch Dalam (200g): ~" + res.days200g + " hari • 1 Boks (800g): ~" + res.days800g + " hari",
           "One 200g Inner Pouch: ~" + res.days200g + " days • Full 800g Box: ~" + res.days800g + " days")
      : tx("1 Sachet Trial (70g): ~" + res.days70g + " hari • Pouch 1,50 Kg: ~" + res.days1500g + " hari",
           "One 70g Trial Sachet: ~" + res.days70g + " days • 1.50 Kg Zipper Pouch: ~" + res.days1500g + " days");

    box.innerHTML =
      '<span class="dzr-eyebrow is-orange" style="margin-bottom:10px;">' + tx(f.code, f.codeEn) + '</span>' +
      '<h3 class="dzr-h3" style="margin-bottom:8px;">' + tx(f.nameId, f.nameEn) + '</h3>' +
      '<p style="font-size:14.2px;line-height:1.72;color:var(--dzr-ink-body);margin:0;">' + tx(f.summaryId, f.summaryEn) + '</p>' +

      '<div class="dzr-rec-specs">' +
        '<div class="dzr-rec-spec"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>' + f.cp + '</strong></div>' +
        '<div class="dzr-rec-spec"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>' + f.fat + '</strong></div>' +
        '<div class="dzr-rec-spec"><small>' + tx("Estimasi Energi", "Modeled ME") + '</small><strong>~' + f.me + ' kcal/kg</strong></div>' +
      '</div>' +

      '<div style="background:#FFFFFF;border:1.5px solid var(--dzr-border-sky);border-radius:14px;padding:16px 18px;margin-bottom:18px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">' +
          '<span style="font-size:13px;font-weight:700;color:var(--dzr-ink-muted);">' +
            tx("Estimasi Porsi Harian (" + petWeight + " Kg • NRC 70×BB^0,75):", "Estimated Daily Portion (" + petWeight + " Kg • NRC 70×BW^0.75):") +
          '</span>' +
          '<strong style="font-family:var(--dzr-font-mono);font-size:22px;color:var(--dzr-pet-sky-dk);">~' + res.gramsPerPet + tx(" gram / hari", " grams / day") + '</strong>' +
        '</div>' +
        '<div style="font-size:12.5px;color:var(--dzr-ink-muted);margin-top:6px;">' +
          '<strong>' + tx("Geometri Kibble:", "Kibble Geometry:") + '</strong> ' + tx(f.kibbleId, f.kibbleEn) + '<br>' +
          '<strong>' + tx("Estimasi Durasi Kemasan:", "Estimated Pack Duration:") + '</strong> ' + packLine +
        '</div>' +
      '</div>' +

      '<div class="dzr-actions" style="margin-top:0;">' +
        '<a class="dzr-btn dzr-btn-primary" href="' + f.href + '">' + tx("Buka Spesifikasi Teknis Lengkap →", "Open Full Technical Datasheet →") + '</a>' +
        '<a class="dzr-btn dzr-btn-outline" href="' + DZR.waLink(tx("Halo Tim Nutrisi DAZZLE Indonesia, saya ingin menanyakan produk " + f.nameId + " untuk hewan saya (" + petWeight + " kg).", "Hello DAZZLE Indonesia Nutrition Team, I would like guidance on " + f.nameEn + " for my " + petWeight + " kg pet.")) + '" target="_blank" rel="noopener">💬 ' + tx("Tanya Tim Nutrisi (WA)", "Ask Nutritionist (WA)") + '</a>' +
      '</div>';
  }

  function renderHomePage() {
    var root = document.getElementById("dzr-home-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var prodCardsHtml = FORMULAS.map(function (f) {
      var tagsHtml = f.tags.map(function (tg) { return '<span class="dzr-prod-tag">' + tg + '</span>'; }).join("");
      return (
        '<article class="dzr-prod-card">' +
          '<div>' +
            '<div class="dzr-prod-thumb">' +
              '<img src="' + f.img + '" data-dzr-zoom="' + f.img + '" alt="' + tx(f.nameId, f.nameEn) + '" loading="lazy">' +
            '</div>' +
            '<div class="dzr-prod-body">' +
              '<div>' +
                '<div class="dzr-prod-meta">' + tx(f.code, f.codeEn) + '</div>' +
                '<h3 class="dzr-h3" style="font-size:19.5px;">' + tx(f.nameId, f.nameEn) + '</h3>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0;">' + tx(f.summaryId, f.summaryEn) + '</p>' +
                '<div class="dzr-prod-tags">' + tagsHtml + '</div>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="' + f.href + '">' + tx("Lihat Analisis Teknis &amp; Porsi →", "View Technical Specs &amp; Feeding →") + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var origGalleryHtml = HOME_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-orig-item">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Official Archive Visual ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK SECTION JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("PANDUAN CEPAT:", "QUICK GUIDE:") + '</span>' +
        '<a href="#dzr-sec-finder">' + tx("01. Pencari Formula &amp; Kalkulator Porsi", "01. Formula Finder &amp; Portion Calc") + '</a>' +
        '<a href="#dzr-sec-lineup">' + tx("02. 5 Formula Teknis", "02. 5 Technical Formulas") + '</a>' +
        '<a href="#dzr-sec-facility">' + tx("03. Fasilitas HACCP Korea &amp; Bahan Murni", "03. Korean HACCP Facility &amp; Purity") + '</a>' +
        '<a href="#dzr-sec-science">' + tx("04. 6 Pilar Biokimia Nutrisi", "04. 6 Nutritional Science Pillars") + '</a>' +
        '<a href="#dzr-sec-video">' + tx("05. Video Resmi &amp; Galeri Asli", "05. Official Videos &amp; Original Gallery") + '</a>' +
        '<a href="#dzr-sec-reviews">' + tx("06. Ulasan Korea • Vietnam • Malaysia", "06. Korea • Vietnam • Malaysia Reviews") + '</a>' +
        '<a href="#dzr-sec-buy">' + tx("07. Cara Beli &amp; Partnership", "07. Where to Buy &amp; Partnership") + '</a>' +
      '</div></div>' +

      /* SECTION 01: SPACIOUS CONSUMER HERO (rebuilt_s01/s1-01) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' +
                tx("NUTRISI FUNGSIONAL KOREA • RESMI DI INDONESIA OLEH PT. SISTAR INDONESIA", "KOREAN FUNCTIONAL PET NUTRITION • OFFICIALLY IN INDONESIA BY PT. SISTAR INDONESIA") +
              '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Nutrisi Bersih Berstandar Ruang Bersih Korea yang Disukai Anjing &amp; Kucing Pemilih",
                  "Clean Korean Cleanroom Pet Nutrition Trusted by Picky Dogs &amp; Cats Across Asia"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Bagian dari 20+ tahun dedikasi kesehatan hewan sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia. DAZZLE menggabungkan kemurnian bahan baku Korea (standar kesegaran target 0% VBN, daya cerna pepsin tinggi, dan formulasi Bebas Babi) dengan 99,15% infusi vakum minyak hewani DAZZLE PREMIX, Sinbiotik Generasi ke-3, dukungan sendi Boswellia + MSM, serta kemasan kedap NO AIR-HOLE untuk iklim tropis Indonesia.",
                  "Backed by 20+ years of pet healthcare stewardship from sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia. DAZZLE unites high-purity Korean raw materials (0% VBN freshness target, high pepsin digestibility, and Pork-Free formulation) with 99.15% vacuum-infused animal-oil DAZZLE PREMIX, 3rd-Generation Synbiotics, Boswellia + MSM joint support, and NO AIR-HOLE tropical barrier packaging."
                ) +
              '</p>' +

              '<div class="dzr-hero-trust-strip">' +
                '<span class="dzr-trust-chip">✓ ' + tx("Formulasi Bebas Babi (Pork-Free)", "Pork-Free Formulation") + '</span>' +
                '<span class="dzr-trust-chip">✓ ' + tx("Fasilitas HACCP Korea &amp; Uji COA Bulanan", "Korean HACCP Facility &amp; Monthly Lab COA") + '</span>' +
                '<span class="dzr-trust-chip">✓ ' + tx("Uji Coba Sachet 70g &amp; 40g Tersedia", "70g &amp; 40g Single-Serve Trial Packs") + '</span>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#dzr-sec-finder">' + tx("Temukan Formula &amp; Hitung Porsi Harian ↓", "Find Your Pet's Formula &amp; Daily Portion ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="./reviews-community.html">' + tx("Baca Ulasan Pemilik Hewan Asia →", "Read Asian Pet-Parent Reviews →") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s01/s1-01-hero-clinical-duo.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-01-hero-clinical-duo.jpg" alt="DAZZLE Korean Functional Nutrition for Healthy Dogs and Cats">' +
              '<div class="dzr-visual-caption">' +
                '<strong>DAZZLE × SISPET PET HEALTHCARE</strong>' +
                '<span>' + tx("3 Kibble Ekstrusi Presisi + 2 Soft Hand-Cook Fungsional", "3 Precision Dry Formulas + 2 Functional Soft Hand-Cook Lines") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 4 KEY SCIENTIFIC BENCHMARK KPIS */
          '<div class="dzr-grid-4" style="margin-top:52px;">' +
            '<div class="dzr-kpi-box"><small>' + tx("DAYA CERNA PROTEIN", "PROTEIN DIGESTIBILITY") + '</small><strong>&gt; 85%</strong><span>' + tx("Target daya cerna pepsin &amp; standar 0% VBN", "Pepsin digestibility target &amp; 0% VBN standard") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>DAZZLE PREMIX UMAMI</small><strong>99.15%</strong><span>' + tx("Infusi minyak hewani &amp; asam glutamat alami", "Vacuum animal-oil &amp; natural glutamic umami") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("MIKROBIOMA &amp; BAU FESES", "GUT &amp; ODOR CONTROL") + '</small><strong>3 Galur + Yucca</strong><span>' + tx("Sinbiotik tahan asam &amp; 60% saponin Yucca", "Acid-tolerant synbiotics &amp; 60% Yucca saponin") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>' + tx("KEMASAN IKLIM TROPIS", "TROPICAL FRESHNESS LOCK") + '</small><strong>NO AIR-HOLE</strong><span>' + tx("Laminasi 4-lapis tanpa lubang jarum (18 bln)", "Zero pin-hole 4-layer barrier (18-mo target)") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: INTERACTIVE PET-PARENT FORMULA FINDER & NRC PORTION CALCULATOR */
      '<section id="dzr-sec-finder" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-finder-wrap">' +
            '<div class="dzr-finder-grid">' +
              '<div>' +
                '<span class="dzr-eyebrow">' + tx("PANDUAN PERSONAL PEMILIK HEWAN", "INTERACTIVE PET-PARENT NUTRITION GUIDE") + '</span>' +
                '<h2 class="dzr-h2" style="font-size:clamp(24px,2.6vw,32px);">' +
                  tx("Pilih Profil Anjing atau Kucing Anda untuk Rekomendasi Teknis Instan", "Select Your Dog or Cat Profile for an Instant Technical Recommendation") +
                '</h2>' +
                '<p class="dzr-prose">' +
                  tx(
                    "Setiap formula DAZZLE dirancang berdasarkan ukuran rahang, fisiologi organ target (saluran kemih kucing, lutut patella ras kecil, noda air mata, atau sensitivitas trakea), serta kepadatan energi metabolik NRC.",
                    "Each DAZZLE recipe is engineered around jaw ergonomics, target organ physiology (feline urinary pH, toy-breed patella joints, ocular tear film, or delicate tracheal mucosa), and NRC metabolic energy density."
                  ) +
                '</p>' +

                '<div class="dzr-field" style="margin-bottom:16px;">' +
                  '<label for="dzr-sel-formula">' + tx("1. Pilih Jenis Hewan &amp; Fokus Kebutuhan", "1. Choose Pet Species &amp; Primary Health Focus") + '</label>' +
                  '<select id="dzr-sel-formula">' +
                    '<option value="catflutd">' + tx("🐱 Kucing (Semua Usia / Indoor / Persia) — Proteksi Kemih FLUTD & Hairball", "🐱 Cat (All Life Stages / Indoor / Persian) — FLUTD Urinary pH & Hairball") + '</option>' +
                    '<option value="small5mm">' + tx("🐶 Anjing Ras Kecil / Toy (<10 kg) — Kibble Mikro 5mm & Sendi Patella", "🐶 Small / Toy Breed Dog (<10 kg) — 5mm Micro-Kibble & Patella Joint Care") + '</option>' +
                    '<option value="all7mm">' + tx("🐕 Anjing Ras Sedang-Besar / Multi-Anjing — Dental 7mm, Propolis & L-Karnitin", "🐕 Medium-Large / Multi-Dog Home — 7mm Dental Shear, Propolis & L-Carnitine") + '</option>' +
                    '<option value="softtear">' + tx("✨ Anjing Bulu Putih / Senior — Soft Lembut 18% Perawatan Noda Air Mata", "✨ White-Coat / Senior Dog — 18% Soft Cubes for Porphyrin Tear-Stain Care") + '</option>' +
                    '<option value="softbronchi">' + tx("🌿 Anjing Batuk Trakea / Saluran Napas — Soft Lembut 18% Pir Korea & Vit-U", "🌿 Sensitive Airway / Senior Dog — 18% Soft Cubes with Korean Pear Luteolin") + '</option>' +
                  '</select>' +
                '</div>' +

                '<div class="dzr-field">' +
                  '<label for="dzr-in-weight">' + tx("2. Masukkan Berat Badan Hewan (Kg)", "2. Enter Your Pet's Body Weight (Kg)") + '</label>' +
                  '<input type="number" id="dzr-in-weight" min="0.5" max="65" step="0.5" value="4.0">' +
                '</div>' +
                '<p style="font-size:12px;color:var(--dzr-ink-muted);margin:10px 0 0;line-height:1.6;">' +
                  tx("*Catatan: Estimasi energi (ME) & gram harian dihitung dari model Modified Atwater dan rumus NRC (70 × BB^0,75); takaran aktual dapat bervariasi sekitar ±15% menurut aktivitas, iklim, dan kondisi tubuh individu.", "*Note: Metabolizable Energy (ME) and daily gram portions are modeled via Modified Atwater and NRC (70 × BW^0.75) equations; actual portions typically vary by ±15% depending on activity, climate, and Body Condition Score.") +
                '</p>' +
              '</div>' +

              '<div class="dzr-finder-rec" id="dzr-finder-output"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: ALL 5 TECHNICAL FORMULAS & COMPLETE COMPARISON MATRIX */
      '<section id="dzr-sec-lineup" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("5 LINI NUTRISI FUNGSIONAL DAZZLE", "COMPLETE 5-FORMULA TECHNICAL LINEUP") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Klik Setiap Produk untuk Membaca Analisis Bahan Baku, Biokimia Organ &amp; Tabel Porsi Lengkap", "Click Any Formula for Deep Ingredient Mechanisms, Organ Biochemistry &amp; Feeding Tables") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Seluruh formula diformulasikan tanpa bahan turunan babi maupun pewarna sintetis, tersedia mulai dari kemasan uji coba satu porsi (70g / 40g) hingga kemasan rumah tangga &amp; profesional. Nilai Bahan Kering (DM) dan estimasi energi (ME) pada tabel di bawah dihitung menggunakan standar Modified Atwater berdasarkan spesifikasi analisis terjamin.",
              "Every formula is crafted without porcine derivatives or artificial dyes, available from single-meal trial packs (70g / 40g) to household zipper pouches and breeder air-valve sacks. Dry Matter (DM) conversions and Metabolizable Energy (ME) figures in the table below are modeled via Modified Atwater from target guaranteed-analysis specifications."
            ) +
          '</p>' +

          '<div class="dzr-prod-grid" style="margin-bottom:44px;">' + prodCardsHtml + '</div>' +

          /* 5-FORMULA MASTER GUARANTEED ANALYSIS & DRY MATTER TABLE */
          '<div class="dzr-table-wrap">' +
            '<table class="dzr-table">' +
              '<thead><tr>' +
                '<th>' + tx("Formula DAZZLE", "DAZZLE Formula") + '</th>' +
                '<th>' + tx("Protein (As-Fed / DM)", "Protein (As-Fed / DM)") + '</th>' +
                '<th>' + tx("Lemak (As-Fed / DM)", "Fat (As-Fed / DM)") + '</th>' +
                '<th>' + tx("Kadar Air &amp; Serat", "Moisture &amp; Fiber") + '</th>' +
                '<th>Ca : P</th>' +
                '<th>' + tx("Est. Energi (ME)", "Modeled ME") + '</th>' +
                '<th>' + tx("Fokus Fungsional Utama", "Primary Functional Target") + '</th>' +
              '</tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>01. Dog Small Breed (5mm)</strong></td><td class="dzr-mono">≥28.0% (31.1%)</td><td class="dzr-mono">≥15.0% (16.7%)</td><td>≤10.0% / ≤4.0%</td><td class="dzr-mono">1.25 : 1</td><td class="dzr-mono">~3,445 kcal/kg</td><td>' + tx("Rahang toy, energi tinggi, lutut Patella (AKBA+MSM)", "Toy jaw 5mm, rapid metabolism, Patella AKBA+MSM") + '</td></tr>' +
                '<tr><td><strong>02. Dog All-Stage (7mm)</strong></td><td class="dzr-mono">≥28.0% (31.1%)</td><td class="dzr-mono">≥14.0% (15.6%)</td><td>≤10.0% / ≤4.5%</td><td class="dzr-mono">1.10 : 1</td><td class="dzr-mono">~3,360 kcal/kg</td><td>' + tx("Pengikis plak 7mm, Propolis gusi, L-Karnitin otot", "7mm plaque shear, Bee Propolis, L-Carnitine &amp; bone") + '</td></tr>' +
                '<tr><td><strong>03. Cat Chicken &amp; Salmon</strong></td><td class="dzr-mono">≥32.0% (35.6%)</td><td class="dzr-mono">≥14.0% (15.6%)</td><td>≤10.0% / ≤4.0%</td><td class="dzr-mono">1.22 : 1</td><td class="dzr-mono">~3,378 kcal/kg</td><td>' + tx("Target pH kemih 6,2–6,4, Taurin, Cranberry &amp; Hairball", "Target pH 6.2–6.4, Taurine, Cranberry PACs &amp; Hairball") + '</td></tr>' +
                '<tr><td><strong>04. Soft Gen-2 Tear Stains</strong></td><td class="dzr-mono">≥22.0% (26.8%)</td><td class="dzr-mono">≥10.0% (12.2%)</td><td>≤18.0% / ≤4.0%</td><td class="dzr-mono">1.29 : 1</td><td class="dzr-mono">~2,950 kcal/kg</td><td>' + tx("Peptida rendah IgE, Dandelion porfirin &amp; Asam Hialuronat", "Low-kDa peptides, Dandelion porphyrin &amp; Hyaluronic Acid") + '</td></tr>' +
                '<tr><td><strong>05. Soft Gen-2 Bronchi</strong></td><td class="dzr-mono">≥22.0% (26.8%)</td><td class="dzr-mono">≥10.0% (12.2%)</td><td>≤18.0% / ≤4.0%</td><td class="dzr-mono">1.29 : 1</td><td class="dzr-mono">~2,950 kcal/kg</td><td>' + tx("Minim serbuk trakea, Luteolin Pir Korea &amp; Vit-U Kubis", "Low-dust tracheal care, Korean Pear Luteolin &amp; Vit-U") + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: KOREAN MANUFACTURING FACILITY CAPABILITIES & RAW PURITY (s1-02 & s1-03) */
      '<section id="dzr-sec-facility" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:84px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s01/s1-02-sajo-dangjin-aerial.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-02-sajo-dangjin-aerial.jpg" alt="70-Year Korean Food-Engineering Infrastructure &amp; Closed-Loop HACCP Facility" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>70+ TAHUN REKAYASA PANGAN KOREA • RUANG BERSIH HACCP</strong>' +
                '<span>' + tx("Sistem Closed-Loop • COA Bulanan • Eksportir Bersertifikat RCEP", "Closed-Loop Sanitation • Monthly Lab COA • RCEP Certified Exporter") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("KAPABILITAS FASILITAS &amp; VERIFIKASI KUALITAS", "FACILITY INFRASTRUCTURE &amp; QUALITY VERIFICATION") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Mengapa Pemilik Hewan Mempercayai Kapabilitas Fasilitas Produksi DAZZLE di Korea",
                  "Why Discerning Pet Parents Trust DAZZLE's Korean Manufacturing Infrastructure"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Keamanan pakan hewan ditentukan oleh disiplin ruang produksi dan kemurnian bahan mentah, bukan sekadar klaim pemasaran. DAZZLE diproduksi di kompleks rekayasa pangan modern Korea berwarisan lebih dari 70 tahun yang mengoperasikan jalur otomatis tertutup (closed-loop HACCP)—memisahkan area penerimaan bahan mentah dari zona ekstrusi termal dan ruang pengemasan bertekanan udara bersih.",
                  "Pet-food reliability comes from cleanroom engineering discipline and raw-ingredient purity rather than marketing slogans. DAZZLE is produced inside an advanced South Korean food-engineering complex backed by over 70 years of milling and nutritional heritage, operating a closed-loop HACCP pipeline that physically isolates raw intake from thermal extrusion and clean barrier packaging."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Secara berkala setiap bulan, sampel batch produksi menjalani pengujian Certificate of Analysis (COA) di lembaga inspeksi resmi yang diakreditasi pemerintah Korea, dilengkapi sertifikat kesehatan hewan ekspor MAFRA serta status Eksportir Bersertifikat RCEP sebelum dikirim resmi ke Indonesia.",
                  "On a monthly testing schedule, production batches undergo Certificate of Analysis (COA) verification through Korean government-accredited inspection laboratories, accompanied by official MAFRA veterinary export quarantine certification and RCEP Certified Exporter traceability."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-outline" href="./manufacturing-ingredients.html">' + tx("Pelajari Proses Ruang Bersih &amp; Uji COA →", "Explore Cleanroom Process &amp; COA Standards →") + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("KEMURNIAN PROTEIN 0% VBN &amp; ASAM AMINO FERMENTASI", "0% VBN PROTEIN PURITY &amp; FERMENTED AMINO ACIDS") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Bahan Baku Unggas Murni Korea, Domba Australia, Salmon Atlantik &amp; Kompleks PROTAM",
                  "High-Purity Korean Poultry, Australian Lamb, Atlantic Salmon &amp; PROTAM Amino Complex"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Banyak pakan konvensional memakai tepung daging campuran berkualitas rendah dengan kadar abu tulang tinggi dan bau amis akibat pembusukan nitrogen (Volatile Basic Nitrogen / VBN). DAZZLE menetapkan spesifikasi bahan unggas premium Korea (protein kasar >63–67%, abu rendah <15%, target kesegaran 0% VBN, dan daya cerna pepsin >85%), domba Australia, serta salmon Atlantik—seluruhnya tanpa kandungan babi.",
                  "Many conventional kibbles rely on oxidized mixed meat meals high in bone ash and Volatile Basic Nitrogen (VBN—a chemical marker of protein putrefaction). DAZZLE specifies high-purity Korean poultry ingredients (>63–67% CP, low ash <15%, 0% VBN freshness standard, and >85% pepsin digestibility), grass-fed Australian lamb, and Atlantic salmon—strictly formulated without porcine ingredients."
                ) +
              '</p>' +
              '<p class="dzr-prose">' +
                tx(
                  "Diperkuat oleh PROTAM—kompleks asam amino hasil fermentasi generasi baru asal Korea (>70% protein murni, >12% L-Lysine, dan >7% Asam Glutamat)—sehingga nutrisi lebih mudah diserap di usus halus anjing dan kucing yang pendek.",
                  "Fortified with PROTAM—a next-generation Korean fermented amino-acid complex (>70% crude protein, >12% L-Lysine, and >7% natural Glutamic Acid)—supporting efficient absorption across your pet's short small intestine."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s01/s1-03-porkfree-raw-proteins.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-03-porkfree-raw-proteins.jpg" alt="Pork-Free Australian Lamb Atlantic Salmon Poultry and White Rice" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>PORK-FREE • 0% VBN TARGET • &gt;85% PEPSIN DIGESTIBILITY</strong>' +
                '<span>' + tx("Domba Australia • Salmon • Unggas Murni • PROTAM Fermentasi", "Australian Lamb • Salmon • Clean Poultry • Fermented PROTAM") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: 6 NUTRITIONAL & PACKAGING SCIENCE PILLARS (s1-04 .. s1-09) */
      '<section id="dzr-sec-science" class="dzr-section is-forest">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ARSITEKTUR BIOKIMIA &amp; FISIKA KIBBLE DAZZLE", "DAZZLE BIOCHEMICAL &amp; KIBBLE ENGINEERING PILLARS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("6 Teknologi Inti di Dalam Setiap Mangkuk DAZZLE", "6 Core Technologies Engineered Inside Every Bowl of DAZZLE") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Dari reseptor rasa umami tanpa garam berlebih hingga perlindungan sendi, usus, bau feses, dan kemasan tahan lembap tropis—klik gambar mana pun untuk memperbesar detail ilmiahnya.",
              "From low-sodium natural umami palatability to microbiome defense, joint cartilage care, odor control, and tropical barrier pouches—click any visual to inspect in high resolution."
            ) +
          '</p>' +

          '<div class="dzr-grid-3">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-04-premix-vacuum-oil-infusion.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-04-premix-vacuum-oil-infusion.jpg" alt="99.15% Animal-Oil DAZZLE PREMIX Vacuum Infusion" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">01 • DAZZLE PREMIX (99.15% OIL)</span>' +
                '<h3 class="dzr-h3">' + tx("3–4× Kelezatan Alami &amp; Hidrasi Tanpa Garam Berlebih", "3–4× Natural Umami Palatability Without Excess Salt") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Menggantikan penyedap generik pasaran dengan infusi vakum 99,15% minyak hewani murni &amp; asam glutamat alami yang mengaktifkan reseptor umami T1R1/T1R3 sekaligus membantu mendorong konsumsi air minum secara sehat.",
                     "Replaces generic surface sprays with 99.15% pure animal-oil rotary vacuum infusion and natural glutamic acid—engaging T1R1/T1R3 umami taste receptors and encouraging healthy water intake without high sodium.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-05-triple-synbiotics-gut-barrier.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-05-triple-synbiotics-gut-barrier.jpg" alt="3rd-Generation Triple Synbiotics Gut Barrier" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">02 • TRIPLE SYNBIOTICS</span>' +
                '<h3 class="dzr-h3">' + tx("3 Galur Probiotik Tahan Asam + Prebiotik (SCFA Butirat)", "3 Acid-Tolerant Probiotics + Prebiotic Fiber") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Sinergi Lactobacillus paracasei, Bifidobacterium bifidum, dan Bifidobacterium longum yang dilapisi setelah pendinginan untuk mendukung produksi asam lemak rantai pendek (butirat), kesehatan mukosa usus &amp; kualitas feses padat.",
                     "Post-cooling application of L. paracasei, B. bifidum, and B. longum paired with prebiotic substrates supports colonic butyrate (SCFA) production, tight-junction gut integrity, and firm stools.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-06-boswellia-msm-joint-matrix.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-06-boswellia-msm-joint-matrix.jpg" alt="Boswellia AKBA and MSM Dual Joint Matrix" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">03 • BOSWELLIA AKBA + MSM</span>' +
                '<h3 class="dzr-h3">' + tx("Nutrisi Harian Bantalan Tulang Rawan &amp; Sendi Lutut", "Daily Articular Cartilage &amp; Patella Mobility Matrix") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Asam boswellat (AKBA) dari getah Boswellia serrata membantu menenangkan jalur enzim radang 5-LOX pada sendi, sedangkan MSM menyuplai ikatan sulfur organik pembentuk kolagen &amp; glikosaminoglikan tulang rawan.",
                     "Boswellia serrata AKBA helps modulate the 5-LOX inflammatory pathway in stressed joints, while bio-available MSM supplies organic sulfur cross-links for resilient cartilage proteoglycans.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-07-yucca-saponin-odor-control.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-07-yucca-saponin-odor-control.jpg" alt="60% North American Yucca Schidigera Odor Control" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">04 • 60% YUCCA SCHIDIGERA</span>' +
                '<h3 class="dzr-h3">' + tx("Reduksi Amonia Feses &amp; Kotak Pasir untuk Rumah Modern", "Indoor Fecal &amp; Litter-Box Ammonia Odor Control") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Ekstrak Yucca Amerika Utara berkonsentrasi saponin 60% membantu menghambat aktivitas enzim urease bakteri di usus belakang dan mengikat molekul amonia volatil (NH3), menjaga udara ruang ber-AC tetap nyaman.",
                     "High-purity 60% North American Yucca schidigera steroidal saponins help inhibit hindgut bacterial urease and bind volatile ammonia (NH3), keeping indoor apartments and litter areas fresher.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-08-four-kibble-geometry-scale.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-08-four-kibble-geometry-scale.jpg" alt="4 Precision Kibble Geometries: 5mm, 7mm, Cat Triangle, 18% Soft Cube" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">05 • 4 GEOMETRI KIBBLE PRESISI</span>' +
                '<h3 class="dzr-h3">' + tx("Mikro 5mm • Dental 7mm • Segitiga Kucing • Kubus Lembut 18%", "5mm Micro • 7mm Dental • Feline Triangle • 18% Soft Cube") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Bukan satu cetakan untuk semua hewan: setiap butiran direkayasa menurut biomekanika rahang anjing toy, geraham pengikis plak anjing dewasa, cara lidah kucing mengangkat pakan, hingga gigi rapuh anjing senior.",
                     "Designed per species and jaw span rather than one generic die: matching toy-dog mandibles, adult molar plaque shear, feline sublingual tongue pickup, and gentle senior mastication.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:20px;"><img src="./storage/rebuilt_s01/s1-09-no-airhole-tropical-barrier.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-09-no-airhole-tropical-barrier.jpg" alt="4-Layer NO AIR-HOLE Tropical Barrier Packaging" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">06 • KEMASAN NO AIR-HOLE</span>' +
                '<h3 class="dzr-h3">' + tx("Perlindungan terhadap Lembap Tropis 75–90% &amp; Oksidasi Lemak", "Tropical Humidity, Mold &amp; Lipid Oxidation Barrier") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Tanpa lubang jarum mikro yang lazim pada karung pakan biasa. Laminasi aluminium 4-lapis dengan top-zipper (1,5 Kg), katup satu arah (15 Kg), dan 4 pouch kedap @200g (Soft 800g) menghadang uap air serta serangga.",
                     "Built without the micro pin-holes used on ordinary feed sacks. Multi-layer aluminum barrier pouches with top-zippers (1.5 Kg), one-way degassing valves (15 Kg), and 4×200g inner soft packs guard against tropical humidity.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-top:38px;">' +
            '<a class="dzr-btn dzr-btn-orange" href="./pet-food.html">' + tx("Buka Halaman Sains &amp; Biokimia Nutrisi Lengkap →", "Open Full Nutritional Biochemistry Hub →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: OFFICIAL VIDEO CINEMA & COMPLETE ORIGINAL INDEX.HTML GALLERY */
      '<section id="dzr-sec-video" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("SINEMA VIDEO RESMI &amp; ARSIP VISUAL ASLI DAZZLE", "OFFICIAL BRAND VIDEOS &amp; COMPLETE ORIGINAL VISUAL GALLERY") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Tonton Video Resmi DAZZLE &amp; Jelajahi Galeri Visual Kemasan Asli", "Watch Official DAZZLE Videos &amp; Inspect Our Complete Original Visual Archive") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Seluruh video resmi kanal @Dazzlepetfood dan seluruh foto kemasan/produk asli dari repositori DAZZLE ditampilkan secara utuh agar Anda dapat memeriksa tekstur kibble, detail kemasan, dan respons hewan secara transparan.",
              "Every official @Dazzlepetfood video clip and preserved original product/packaging image from our archive is showcased here so pet parents can inspect real kibble texture and packaging details transparently."
            ) +
          '</p>' +

          '<div class="dzr-split" style="align-items:stretch;margin-bottom:52px;">' +
            '<div class="dzr-video-card">' +
              '<div class="dzr-video-ratio">' +
                '<iframe src="' + cfg.videos.brandMainEmbed + '" title="DAZZLE Official Brand Video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div class="dzr-visual-caption">' +
                '<strong>OFFICIAL YOUTUBE • @DAZZLEPETFOOD</strong>' +
                '<span>' + tx("Film Resmi Pengenalan Nutrisi &amp; Palatabilitas DAZZLE", "Official DAZZLE Nutrition &amp; Palatability Showcase") + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-card" style="justify-content:center;">' +
              '<span class="dzr-eyebrow is-orange">YOUTUBE SHORTS &amp; KOMPARASI KOREA</span>' +
              '<h3 class="dzr-h3">' + tx("Klip Pendek Tekstur Kibble &amp; Referensi Video Korea", "Official Shorts Clip &amp; Korean Dry-Food Benchmark Video") + '</h3>' +
              '<p class="dzr-prose" style="font-size:14.4px;">' +
                tx(
                  "Selain video utama di samping, Anda juga dapat menonton klip resmi YouTube Shorts DAZZLE serta ulasan komparasi pakan kering anjing di Korea pada halaman Ulasan Asia kami.",
                  "Alongside the main brand film, inspect DAZZLE's official YouTube Shorts clip and independent Korean Top-10 dry dog food comparison coverage."
                ) +
              '</p>' +
              '<div class="dzr-video-ratio" style="border-radius:14px;overflow:hidden;margin-bottom:16px;">' +
                '<iframe src="' + cfg.videos.brandShortsEmbed + '" title="DAZZLE Official Shorts Clip" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div style="font-size:12.5px;color:var(--dzr-ink-muted);">' +
                '▶ <a href="https://www.youtube.com/watch?v=wC9QEFcQPN8" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;">YouTube Watch Link (wC9QEFcQPN8) ↗</a> &nbsp;|&nbsp; ' +
                '▶ <a href="https://www.youtube.com/shorts/D8mCKuIfeig" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;">Official Shorts (D8mCKuIfeig) ↗</a>' +
              '</div>' +
            '</div>' +
          '</div>' +

          (HOME_ORIGINAL_IMAGES.length > 0
            ? '<div>' +
                '<h3 class="dzr-h3" style="margin-bottom:8px;">' + tx("Galeri Visual &amp; Kemasan Asli DAZZLE (Klik Gambar untuk Memperbesar)", "Original DAZZLE Product &amp; Visual Archive (Click Any Image to Zoom)") + '</h3>' +
                '<p style="font-size:14px;color:var(--dzr-ink-muted);margin:0 0 20px;">' +
                  tx("Seluruh gambar visual utama dari halaman DAZZLE asli dipertahankan lengkap dengan fitur perbesaran.", "Visual assets from the original DAZZLE landing page preserved intact with click-to-zoom inspection.") +
                '</p>' +
                '<div class="dzr-orig-gallery">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>' +

      /* SECTION 07: ASIAN CONSUMER REVIEWS PREVIEW (KOREA • VIETNAM • MALAYSIA) */
      '<section id="dzr-sec-reviews" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("BUKTI KEPERCAYAAN KONSUMEN ASIA", "MULTI-COUNTRY ASIAN SOCIAL PROOF") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Respon Pemilik Anjing &amp; Kucing di Korea, Vietnam, dan Malaysia", "How Pet Parents &amp; Specialty Retailers Across Korea, Vietnam &amp; Malaysia Respond to DAZZLE") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Sebelum hadir resmi di Indonesia melalui PT. SISTAR Indonesia, DAZZLE telah diulas oleh pemilik anjing pemilih makan di blog Korea, meraih rating tinggi di e-commerce Vietnam lewat program sampel 70g, serta didistribusikan oleh importir mapan di Malaysia.",
              "Before arriving officially in Indonesia via PT. SISTAR Indonesia, DAZZLE earned positive reviews from picky-dog bloggers in South Korea, high marketplace ratings in Vietnam through its 70g trial-pack program, and established distribution in Malaysia."
            ) +
          '</p>' +

          '<div class="dzr-grid-3">' +
            '<article class="dzr-review-card">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<span class="dzr-eyebrow" style="margin:0;">🇰🇷 KOREA • BLOG &amp; KOMUNITAS</span>' +
                  '<span class="dzr-stars">★★★★★</span>' +
                '</div>' +
                '<h3 class="dzr-h3" style="margin-top:14px;">' + tx("\"Anjing Pemilih Makan Langsung Lahap Seperti Camilan\"", "\"Picky Small Dog Ate the 5mm Kibble Like a Treat\"") + '</h3>' +
                '<div class="dzr-review-quote">' +
                  tx(
                    "Di ulasan blog komunitas hewan Korea (PandaRank &amp; aplikasi MeongNyangBogam), pemilik ras kecil menyoroti ukuran kibble 5mm Small Breed Lamb &amp; Rice yang mungil dengan tagar #AnjingPemilihMakan #UsusSensitif #Sinbiotik #PakanSeenakCamilan, serta kemudahan dilunakkan air hangat untuk anakan Maltipoo &amp; Pomeranian usia 2–3 bulan.",
                    "In Korean pet-parent blog reviews (PandaRank &amp; the MeongNyangBogam community app), toy-breed owners highlight the tiny 5mm Lamb &amp; Rice kibble under tags #PickyDog #SensitiveGut #Synbiotics #TreatLikeKibble, noting how easily it softens in warm water for 2–3 month Maltipoo and Pomeranian puppies."
                  ) +
                '</div>' +
              '</div>' +
              '<div style="font-size:12.5px;color:var(--dzr-ink-muted);border-top:1px solid var(--dzr-border);padding-top:12px;">' +
                '<strong>' + tx("Referensi Publik:", "Public Reference:") + '</strong> PandaRank KR Blog • MeongNyangBogam • FDM Mall Korea' +
              '</div>' +
            '</article>' +

            '<article class="dzr-review-card">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<span class="dzr-eyebrow is-orange" style="margin:0;">🇻🇳 VIETNAM • SHOPEE &amp; TIKTOK</span>' +
                  '<span class="dzr-stars">★ 4.9 – 5.0</span>' +
                '</div>' +
                '<h3 class="dzr-h3" style="margin-top:14px;">' + tx("Rating 4,9–5,0★ &amp; Program Uji Sachet 70g Sebelum Buka Sak 1,5 Kg", "4.9–5.0★ Marketplace Ratings &amp; 70g Trial-First Culture") + '</h3>' +
                '<div class="dzr-review-quote">' +
                  tx(
                    "Di Shopee Vietnam (toko spesialis PETOS KOREA rating 4,9/5,0) dan TikTok Shop Vietnam (rating 5,0/5,0 untuk paket Combo 2×70g Cat Chicken &amp; Salmon serta paket 1,5kg + Free 70g), pembeli menyukai pendekatan transparan: coba dulu sachet 70g gratis sebelum membuka kemasan utama 1,5kg.",
                    "On Shopee Vietnam (4.9/5.0 specialist store ratings) and TikTok Shop Vietnam (5.0/5.0 on 2×70g Cat Chicken &amp; Salmon trials and 1.5kg + Free 70g bundles), pet parents praise the transparent trial model: test the complimentary 70g sachet first before opening the sealed 1.5kg main bag."
                  ) +
                '</div>' +
              '</div>' +
              '<div style="font-size:12.5px;color:var(--dzr-ink-muted);border-top:1px solid var(--dzr-border);padding-top:12px;">' +
                '<strong>' + tx("Referensi Publik:", "Public Reference:") + '</strong> Shopee.vn • TikTok Shop VN • Ho Chi Minh Hub' +
              '</div>' +
            '</article>' +

            '<article class="dzr-review-card">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<span class="dzr-eyebrow" style="margin:0;">🇲🇾 MALAYSIA &amp; 🇮🇩 INDONESIA</span>' +
                  '<span class="dzr-stars">★★★★★</span>' +
                '</div>' +
                '<h3 class="dzr-h3" style="margin-top:14px;">' + tx("Jaringan Distribusi Resmi 5 Negara Asia Beriklim Tropis", "Verified 5-Country Tropical Asian Distribution Footprint") + '</h3>' +
                '<div class="dzr-review-quote">' +
                  tx(
                    "Di Malaysia, DAZZLE ditangani oleh Agritech Enterprise Sdn. Bhd. (berdiri sejak 1979 di Kota Damansara, Selangor, berpengalaman dalam ratusan pengapalan nutrisi hewan Korea), bersama jaringan Thailand (Bangkok) dan kini hadir resmi di Indonesia melalui PT. SISTAR Indonesia (Bandung).",
                    "In Malaysia, DAZZLE is represented by Agritech Enterprise Sdn. Bhd. (established 1979 in Kota Damansara, Selangor, experienced across hundreds of Korean pet-nutrition import shipments), alongside Thailand (Bangkok) and now officially in Indonesia via PT. SISTAR Indonesia (Bandung)."
                  ) +
                '</div>' +
              '</div>' +
              '<div style="font-size:12.5px;color:var(--dzr-ink-muted);border-top:1px solid var(--dzr-border);padding-top:12px;">' +
                '<strong>' + tx("Jaringan Resmi:", "Regional Footprint:") + '</strong> Korea • Vietnam • Malaysia • Thailand • Indonesia' +
              '</div>' +
            '</article>' +
          '</div>' +

          '<div class="dzr-actions" style="margin-top:34px;">' +
            '<a class="dzr-btn dzr-btn-primary" href="./reviews-community.html">' + tx("Baca Seluruh Ulasan, Kutipan Blog &amp; Video Komparasi →", "Explore All Reviews, Blog Excerpts &amp; Comparison Videos →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 08: WHERE TO BUY FOR PET OWNERS + SUBTLE PARTNERSHIP GATEWAY (s1-10) */
      '<section id="dzr-sec-buy" class="dzr-section is-sage">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("CARA MENDAPATKAN DAZZLE ASLI DI INDONESIA", "WHERE TO EXPERIENCE AUTHENTIC DAZZLE IN INDONESIA") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Akses Mudah bagi Pemilik Hewan — Serta Peluang Partnership Resmi",
                  "Convenient Access for Pet Parents — Plus Official Partnership Opportunities"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Untuk menjaga kesegaran batch produksi Korea dan menghindari stok paralel yang tidak terjamin penyimpanannya, PT. SISTAR Indonesia menyalurkan DAZZLE melalui ekosistem digital resmi *SC serta jaringan Pet Shop, Klinik Dokter Hewan, dan Salon Grooming mitra.",
                  "To protect Korean batch freshness and avoid poorly stored parallel stock, PT. SISTAR Indonesia distributes DAZZLE through official *SC digital platforms alongside authorized Pet Shops, Veterinary Clinics, and Grooming Salons."
                ) +
              '</p>' +

              '<div class="dzr-grid-2" style="gap:16px;margin:22px 0;">' +
                '<div class="dzr-buy-card">' +
                  '<strong style="font-size:15px;color:var(--dzr-ink);display:block;margin-bottom:6px;">🛒 ' + tx("Untuk Pemilik Anjing &amp; Kucing", "For Dog &amp; Cat Parents") + '</strong>' +
                  '<p style="font-size:13.4px;color:var(--dzr-ink-muted);margin:0 0 12px;line-height:1.65;">' +
                    tx("Pesan kemasan uji coba 70g/40g atau kemasan rutin 1,50 Kg &amp; 800g melalui kanal resmi ekosistem sisPet dan toko mitra terdekat.", "Order 70g/40g single-meal trials or regular 1.50 Kg &amp; 800g packs via official sisPet digital channels and authorized local stores.") +
                  '</p>' +
                  '<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:12.5px;font-weight:800;">' +
                    '<a href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);text-decoration:none;">sisPet.id ↗</a>' +
                    '<a href="' + cfg.domains.sisMallId + '" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);text-decoration:none;">sisMall.id ↗</a>' +
                    '<a href="' + cfg.domains.sisTvId + '" target="_blank" rel="noopener" style="color:var(--dzr-sis-orange-dk);text-decoration:none;">mall.sisTV.id ↗</a>' +
                  '</div>' +
                '</div>' +

                '<div class="dzr-buy-card" style="background:#F0F7FF;border-color:#BAE6FD;">' +
                  '<strong style="font-size:15px;color:var(--dzr-pet-sky-dk);display:block;margin-bottom:6px;">🤝 ' + tx("Menu Partnership Resmi", "Official Partnership Program") + '</strong>' +
                  '<p style="font-size:13.4px;color:var(--dzr-ink-body);margin:0 0 12px;line-height:1.65;">' +
                    tx("Pemilik Pet Shop, Klinik Hewan, Salon Grooming, Breeder/Cattery, &amp; Distributor dapat mengakses program sampel 70g×150, proteksi margin, dan pasokan RPF batch segar.", "Pet Shops, Vet Clinics, Grooming Salons, Breeders, &amp; Regional Distributors can access 70g×150 trial cartons, protected margins, and Fresh-Batch RPF supply.") +
                  '</p>' +
                  '<a href="./b2b-partnership.html" style="font-size:13px;font-weight:800;color:var(--dzr-pet-sky-dk);text-decoration:none;">' + tx("Buka Halaman Partnership →", "Open Partnership Page →") + '</a>' +
                '</div>' +
              '</div>' +

              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="' + DZR.waLink(tx("Halo DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan pembelian produk / kemasan trial 70g DAZZLE.", "Hello DAZZLE Indonesia (PT. SISTAR Indonesia), I would like to ask about purchasing DAZZLE / 70g trial sachets.")) + '" target="_blank" rel="noopener">💬 ' + tx("Hubungi Layanan Konsumen (WA)", "Chat Consumer Care (WhatsApp)") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html">🤝 Partnership</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s01/s1-10-indonesia-b2b-vet-petshop.jpg" data-dzr-zoom="./storage/rebuilt_s01/s1-10-indonesia-b2b-vet-petshop.jpg" alt="Authorized Veterinary Clinic and Boutique Pet Shop Experience in Indonesia" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>PT. SISTAR INDONESIA • BANDUNG &amp; NATIONWIDE</strong>' +
                '<span>' + tx("Klinik Hewan • Pet Shop • Ekosistem O2O sisPet.id", "Vet Clinics • Pet Boutiques • sisPet.id O2O Ecosystem") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var selEl = document.getElementById("dzr-sel-formula");
    var wtEl  = document.getElementById("dzr-in-weight");
    if (selEl) {
      selEl.value = selectedKey;
      selEl.addEventListener("change", function () {
        selectedKey = selEl.value;
        renderFinderResult();
      });
    }
    if (wtEl) {
      wtEl.value = petWeight;
      wtEl.addEventListener("input", function () {
        var v = parseFloat(wtEl.value);
        if (!isNaN(v) && v >= 0.4) {
          petWeight = v;
          renderFinderResult();
        }
      });
    }

    renderFinderResult();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderHomePage();
      if (window.DZR) DZR.onLangChange(renderHomePage);
    });
  } else {
    renderHomePage();
    if (window.DZR) DZR.onLangChange(renderHomePage);
  }
})();