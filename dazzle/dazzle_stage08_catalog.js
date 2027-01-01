/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 8/20 — Product Hub (shop.html), All 7 Category Pages & Brochure
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-5 sisPet visuals (rebuilt_s05/s5-01..s5-10),
     all 5 product visuals, AND preserved original shop/category storage images
   ========================================================================== */
(function () {
  "use strict";

  var SHOP_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0065.png", "./storage/img_0066.png", "./storage/img_0067.png", "./storage/img_0068.png", "./storage/img_0069.png", "./storage/img_0017.png"];

  var PRODUCTS = [
    {
      id: "dog-small-5mm",
      species: "dog",
      texture: "dry",
      href: "./product__dazzle-small-breed-dog-food.html",
      img: "./storage/rebuilt_s06/s6-01-small-breed-5mm-hero-editorial.jpg",
      macroImg: "./storage/rebuilt_s05/s5-02-5mm-micro-kibble-caliper-macro.jpg",
      badgeId: "FORMULA 01 • KIBBLE KERING ANJING RAS KECIL",
      badgeEn: "FORMULA 01 • SMALL & TOY BREED DRY KIBBLE",
      titleId: "DAZZLE Dog Small Breed — Lamb & Rice (Kibble Mikro 5,0 mm)",
      titleEn: "DAZZLE Dog Small Breed — Lamb & Rice (5.0 mm Micro-Kibble)",
      breedsId: "Maltese • Toy Poodle • Pomeranian • Bichon Frise • Shih Tzu • Yorkshire • Chihuahua (<10 kg)",
      breedsEn: "Maltese • Toy Poodle • Pomeranian • Bichon Frise • Shih Tzu • Yorkshire • Chihuahua (<10 kg)",
      descId: "Diformulasikan khusus untuk ukuran rahang mungil dan laju metabolisme basal tinggi pada anjing ras kecil. Butiran mikro 5,0 mm menghasilkan rasio luas-permukaan-terhadap-volume sekitar 40% lebih tinggi dibanding kibble 7 mm untuk penetrasi enzim lambung yang cepat, dipadukan domba Australia Bebas Babi, 99,15% infusi minyak hewani DAZZLE PREMIX, dukungan sendi lutut patella Boswellia AKBA + MSM, Sinbiotik 3 Galur, serta Yucca 60%.",
      descEn: "Precision-engineered for petite toy-breed jaws and rapid basal metabolic rates. The 5.0 mm micro-sphere provides a roughly 40% higher surface-to-volume ratio than 7 mm kibbles for rapid gastric enzyme penetration, uniting Pork-Free Australian lamb, 99.15% DAZZLE PREMIX animal-oil infusion, Boswellia AKBA + MSM medial-patella joint support, 3-Strain Synbiotics, and 60% Yucca odor control.",
      cp: "≥ 28.0% (31.1% DM)",
      fat: "≥ 15.0% (16.7% DM)",
      cap: "1.25 : 1 (Ca≥1.0 / P≥0.8)",
      me: 3445,
      defFactor: 1.6,
      packs: ["70g Trial Sachet", "1.50 Kg Top-Zipper", "15.00 Kg Air-Valve"]
    },
    {
      id: "dog-all-7mm",
      species: "dog",
      texture: "dry",
      href: "./product__dazzle-lamb-rice-dog-food.html",
      img: "./storage/rebuilt_s07/s7-01-allstage-7mm-hero-multidog.jpg",
      macroImg: "./storage/rebuilt_s05/s5-03-7mm-dental-shear-porosity-macro.jpg",
      badgeId: "FORMULA 02 • KIBBLE KERING ANJING SEMUA USIA",
      badgeEn: "FORMULA 02 • ALL-STAGE & MULTI-DOG DENTAL KIBBLE",
      titleId: "DAZZLE Dog All-Stage — Lamb & Rice (Dental 7,0 mm & Propolis)",
      titleEn: "DAZZLE Dog All-Stage — Lamb & Rice (7.0 mm Dental Shear & Propolis)",
      breedsId: "Welsh Corgi • Beagle • Shiba Inu • Border Collie • Golden/Labrador Retriever • Rumah Multi-Anjing",
      breedsEn: "Welsh Corgi • Beagle • Shiba Inu • Border Collie • Golden/Labrador Retriever • Multi-Dog Homes",
      descId: "Nutrisi harian komprehensif dari fase pertumbuhan puppy hingga anjing dewasa aktif dan senior. Struktur kibble berpori 7,0 mm mendorong gigitan geraham pemotong (carnassial) untuk menyapu plak lunak secara mekanis bersama flavonoid Propolis lebah, didukung L-Karnitin pengubah lemak menjadi energi otot, rasio mineral rangka Ca:P 1,10:1, serta dukungan sendi panggul/lutut Boswellia AKBA + MSM.",
      descEn: "Comprehensive daily nutrition spanning puppy growth, active adulthood, and multi-dog households. The aerated 7.0 mm honeycomb matrix encourages carnassial molar biting to wipe soft plaque mechanically alongside natural Bee Propolis flavonoids, fortified with L-Carnitine mitochondrial fat oxidation, balanced 1.10:1 Ca:P skeletal mineralization, and Boswellia AKBA + MSM hip/stifle support.",
      cp: "≥ 28.0% (31.1% DM)",
      fat: "≥ 14.0% (15.6% DM)",
      cap: "1.10 : 1 (Ca≥1.1 / P≥1.0)",
      me: 3360,
      defFactor: 1.5,
      packs: ["70g Trial Sachet", "1.50 Kg Top-Zipper", "15.00 Kg Air-Valve"]
    },
    {
      id: "cat-flutd-32cp",
      species: "cat",
      texture: "dry",
      href: "./product__dry-food-cat-dazzle-all-life-stages.html",
      img: "./storage/rebuilt_s08/s8-01-cat-chicken-salmon-hero-duo.jpg",
      macroImg: "./storage/rebuilt_s05/s5-04-feline-triangle-kibble-pickup.jpg",
      badgeId: "FORMULA 03 • KIBBLE KUCING SEMUA USIA (FLUTD CARE)",
      badgeEn: "FORMULA 03 • ALL-STAGE FELINE FLUTD & HAIRBALL",
      titleId: "DAZZLE Cat All-Stage — Chicken & Salmon (32% CP • Target pH 6,2–6,4)",
      titleEn: "DAZZLE Cat All-Stage — Chicken & Salmon (32% CP • Target pH 6.2–6.4)",
      breedsId: "Persian • British Shorthair • Scottish Fold • Domestic Indoor • Maine Coon • Kitten & Kucing Steril",
      breedsEn: "Persian • British Shorthair • Scottish Fold • Domestic Indoor • Maine Coon • Kittens & Sterilized Cats",
      descId: "Dirancang khusus sesuai biokimia karnivora sejati dengan 32,0% protein (35,6% Bahan Kering) dari ayam murni Korea & salmon Atlantik Bebas Babi. Geometri kibble segitiga 3-sisi memudahkan pengambilan lidah (sublingual) kucing berwajah datar, mendukung rentang target pH urin sedikit asam (6,2–6,4) + PAC Cranberry untuk perawatan kemih FLUTD, Taurin esensial retina-jantung, serat selulosa pendorong hairball, dan Yucca 60%.",
      descEn: "Formulated for obligate carnivores with 32.0% protein (35.6% Dry Matter) from Pork-Free Korean poultry & Atlantic salmon. Features a 3-lobe sublingual triangle for easy pickup by flat-faced and shorthair cats, supporting a target slightly acidic urinary pH window (6.2–6.4) + Cranberry Type-A PACs for FLUTD care, essential Taurine, insoluble hairball cellulose, and 60% Yucca litter-box odor control.",
      cp: "≥ 32.0% (35.6% DM)",
      fat: "≥ 14.0% (15.6% DM)",
      cap: "1.22 : 1 (Ca≥1.1 / P≥0.9)",
      me: 3378,
      defFactor: 1.2,
      packs: ["70g Trial Sachet", "1.50 Kg Top-Zipper", "15.00 Kg Cattery Valve"]
    },
    {
      id: "soft-tear-stains",
      species: "dog",
      texture: "soft",
      href: "./product__soft-dog-food-dazzle-tear-stain.html",
      img: "./storage/rebuilt_s09/s9-01-soft-dual-white-toy-dogs-hero.jpg",
      macroImg: "./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg",
      badgeId: "FORMULA 04 • SOFT HAND-COOK GEN-2 (KELEMBAPAN ≤18%)",
      badgeEn: "FORMULA 04 • 2ND-GEN FUNCTIONAL SOFT (≤18% MOISTURE)",
      titleId: "DAZZLE Soft Hand-Cook — Tear Stains (Dandelion & Peptida Rendah IgE)",
      titleEn: "DAZZLE Soft Hand-Cook — Tear Stains (Dandelion & Low-kDa Peptides)",
      breedsId: "Anjing Bulu Putih (Maltese, Bichon, Poodle, Pomeranian) • Anjing Senior Gigi Sensitif • Topper 50:50",
      breedsEn: "White-Coated Breeds (Maltese, Bichon, Poodle, Pomeranian) • Fragile-Teeth Seniors • 50:50 Topper",
      descId: "Kubus lembut generasi ke-2 yang dipanggang perlahan pada suhu rendah (kelembapan ≤18% dengan gliserin nabati pangan, tanpa gula tambahan) menggunakan peptida terhidrolisis molekul rendah untuk membantu menekan reaksi alergi IgE pemicu mata berair. Diperkaya ekstrak Dandelion Barat (taraxasterol), Asam Hialuronat, L-Lysine, dan Omega-3 guna merawat noda air mata porfirin dari dalam. Dikemas 4×200g pouch kedap dalam boks 800g.",
      descEn: "2nd-generation slow-baked tender cubes (≤18% moisture locked with food-grade vegetable glycerin, no added sugar) crafted from low-molecular hydrolyzed peptides to help lower IgE allergy triggers behind reflex tearing. Enriched with Western Dandelion taraxasterol, Hyaluronic Acid, L-Lysine, and Omega-3 for internal porphyrin tear-stain care. Packed as 4 individually sealed 200g inner pouches per 800g box.",
      cp: "≥ 22.0% (26.8% DM)",
      fat: "≥ 10.0% (12.2% DM)",
      cap: "1.29 : 1 (Ca≥0.9 / P≥0.7)",
      me: 2950,
      defFactor: 1.5,
      packs: ["40g Soft Trial Pack", "800g Box (200g × 4 Sealed Inner Pouches)"]
    },
    {
      id: "soft-bronchi",
      species: "dog",
      texture: "soft",
      href: "./product__soft-dog-food-lamb-rice-all-life-stages.html",
      img: "./storage/rebuilt_s09/s9-04-bronchi-korean-pear-cabbage-bright.jpg",
      macroImg: "./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg",
      badgeId: "FORMULA 05 • SOFT HAND-COOK GEN-2 (KELEMBAPAN ≤18%)",
      badgeEn: "FORMULA 05 • 2ND-GEN FUNCTIONAL SOFT (≤18% MOISTURE)",
      titleId: "DAZZLE Soft Hand-Cook — Bronchi (Luteolin Pir Korea & Vit-U Kubis)",
      titleEn: "DAZZLE Soft Hand-Cook — Bronchi (Korean Pear Luteolin & Cabbage Vit-U)",
      breedsId: "Pomeranian • Yorkshire Terrier • Chihuahua • Pug • Shih Tzu • Anjing Senior Sensitif Trakea/Napas",
      breedsEn: "Pomeranian • Yorkshire Terrier • Chihuahua • Pug • Shih Tzu • Trachea-Sensitive Toy & Senior Dogs",
      descId: "Dirancang khusus bagi anjing ras kecil dan senior yang sensitif terhadap iritasi trakea maupun udara kering AC. Tekstur kubus lembut ≤18% meminimalkan debu remah pakan kering, memadukan ekstrak Buah Pir Korea (kaya flavon Luteolin penenang mukosa saluran napas), Kubis segar (Vitamin U / S-methylmethionine), domba terhidrolisis rendah IgE, serta Boswellia AKBA + MSM.",
      descEn: "Specifically developed for toy breeds and aging dogs predisposed to tracheal irritation or dry-air coughs. The pillowy ≤18%-moisture texture minimizes airborne dry-kibble dust, combining Korean Pear extract (rich in airway-soothing flavone Luteolin), fresh Cabbage (Vitamin U / S-methylmethionine), low-kDa hydrolyzed lamb peptides, and Boswellia AKBA + MSM.",
      cp: "≥ 22.0% (26.8% DM)",
      fat: "≥ 10.0% (12.2% DM)",
      cap: "1.29 : 1 (Ca≥0.9 / P≥0.7)",
      me: 2950,
      defFactor: 1.5,
      packs: ["40g Soft Trial Pack", "800g Box (200g × 4 Sealed Inner Pouches)"]
    }
  ];

  var activeFilter = (window.__DZR_INIT_FILTER || "all");
  var isBrochure   = (window.__DZR_IS_BROCHURE === true);
  var calcSkuIdx   = 2;
  var calcWeight   = 4.0;
  var calcPetCount = 1;

  function matchesFilter(p, fKey) {
    if (fKey === "all")  return true;
    if (fKey === "dog")  return p.species === "dog";
    if (fKey === "cat")  return p.species === "cat";
    if (fKey === "dry")  return p.texture === "dry";
    if (fKey === "soft") return p.texture === "soft";
    return true;
  }

  function renderSkuList() {
    var box = document.getElementById("dzr-sku-list-mount");
    if (!box || !window.DZR) return;
    var tx = DZR.tx;

    var list = PRODUCTS.filter(function (p) { return matchesFilter(p, activeFilter); });

    box.innerHTML = list.map(function (p) {
      var packBadges = p.packs.map(function (pk) { return '<span class="dzr-sku-packbadge">' + pk + '</span>'; }).join("");
      return (
        '<article class="dzr-sku-dossier">' +
          '<div class="dzr-sku-media">' +
            '<img class="dzr-sku-mainimg" src="' + p.img + '" data-dzr-zoom="' + p.img + '" alt="' + tx(p.titleId, p.titleEn) + '" loading="lazy">' +
            '<div>' +
              '<div style="font-family:var(--dzr-font-mono);font-size:10.5px;font-weight:700;color:var(--dzr-ink-muted);margin-top:14px;">' +
                tx("FORMAT KEMASAN RESMI:", "OFFICIAL PACK SIZES:") +
              '</div>' +
              '<div class="dzr-sku-packstrip">' + packBadges + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-sku-info">' +
            '<div>' +
              '<span class="dzr-eyebrow' + (p.texture === "soft" ? " is-orange" : "") + '" style="margin-bottom:10px;">' + tx(p.badgeId, p.badgeEn) + '</span>' +
              '<h3 class="dzr-h3" style="font-size:clamp(21px,2.3vw,26px);margin-bottom:6px;">' + tx(p.titleId, p.titleEn) + '</h3>' +
              '<div style="font-size:13px;font-weight:700;color:var(--dzr-pet-sky-dk);margin-bottom:12px;">🐾 ' + tx("Rekomendasi Ras &amp; Usia: ", "Ideal Breeds &amp; Stages: ") + tx(p.breedsId, p.breedsEn) + '</div>' +
              '<p class="dzr-prose" style="font-size:14.6px;margin-bottom:0;">' + tx(p.descId, p.descEn) + '</p>' +

              '<div class="dzr-sku-ga-grid">' +
                '<div class="dzr-sku-ga-cell"><small>' + tx("Protein Kasar", "Crude Protein") + '</small><strong>' + p.cp + '</strong></div>' +
                '<div class="dzr-sku-ga-cell"><small>' + tx("Lemak Kasar", "Crude Fat") + '</small><strong>' + p.fat + '</strong></div>' +
                '<div class="dzr-sku-ga-cell"><small>Ca : P</small><strong>' + p.cap + '</strong></div>' +
                '<div class="dzr-sku-ga-cell"><small>' + tx("Est. Energi", "Modeled ME") + '</small><strong>~' + p.me + ' kcal/kg</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-actions dzr-no-print" style="margin-top:6px;">' +
              '<a class="dzr-btn dzr-btn-primary" href="' + p.href + '">' + tx("Buka Halaman Teknis &amp; Kalkulator Produk →", "Open Full Technical Datasheet &amp; Calculator →") + '</a>' +
              '<a class="dzr-btn dzr-btn-outline" href="' + DZR.waLink(tx("Halo Tim Nutrisi DAZZLE Indonesia, saya ingin menanyakan produk " + p.titleId + " beserta kemasan trialnya.", "Hello DAZZLE Indonesia Nutrition Team, I would like information on " + p.titleEn + " and trial packs.")) + '" target="_blank" rel="noopener">💬 ' + tx("Tanya Produk via WA", "Ask via WhatsApp") + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    document.querySelectorAll("[data-dzr-catfilter]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-catfilter") === activeFilter);
    });
    var cntLabel = document.getElementById("dzr-cat-count-lbl");
    if (cntLabel) {
      cntLabel.textContent = tx("Menampilkan " + list.length + " dari 5 Formula Fungsional", "Showing " + list.length + " of 5 Functional Formulas");
    }
    DZR.bindZoom(box);
  }

  function updateTransitionCalc() {
    var outBox = document.getElementById("dzr-cat-calc-out");
    var trBox  = document.getElementById("dzr-cat-trans-out");
    if (!outBox || !trBox || !window.DZR) return;
    var tx  = DZR.tx;
    var sku = PRODUCTS[calcSkuIdx] || PRODUCTS[2];
    var res = DZR.calcRation(calcWeight, sku.defFactor, sku.me, calcPetCount);

    var gTot = res.gramsTotal;
    var d25  = Math.round(gTot * 0.25);
    var d50  = Math.round(gTot * 0.50);
    var d75  = Math.round(gTot * 0.75);

    var durText = (sku.texture === "soft")
      ? ("200g: ~" + res.days200g + tx(" hr", " d") + " • 800g: ~" + res.days800g + tx(" hr", " d"))
      : ("1.5Kg: ~" + res.days1500g + tx(" hr", " d") + " • 15Kg: ~" + res.days15kg + tx(" hr", " d"));

    outBox.innerHTML =
      '<div class="dzr-calc-stat"><small>' + tx("Estimasi per Ekor / Hari", "Est. Per Pet / Day") + '</small><strong>~' + res.gramsPerPet + ' g</strong></div>' +
      '<div class="dzr-calc-stat"><small>' + tx("Total Rumah (" + calcPetCount + " Ekor)", "Household Total (" + calcPetCount + ")") + '</small><strong>~' + gTot + tx(" g/hari", " g/day") + '</strong></div>' +
      '<div class="dzr-calc-stat" style="grid-column:1 / -1;"><small>' + tx("Estimasi Habis Kemasan", "Estimated Pack Duration") + '</small><strong style="font-size:16px;">' + durText + '</strong></div>';

    trBox.innerHTML =
      '<div class="dzr-trans-step"><small>' + tx("HARI 1 – 2", "DAYS 1 – 2") + '</small><strong>25% DAZZLE</strong><span>~' + d25 + ' g DAZZLE</span></div>' +
      '<div class="dzr-trans-step"><small>' + tx("HARI 3 – 4", "DAYS 3 – 4") + '</small><strong>50% DAZZLE</strong><span>~' + d50 + ' g DAZZLE</span></div>' +
      '<div class="dzr-trans-step"><small>' + tx("HARI 5 – 6", "DAYS 5 – 6") + '</small><strong>75% DAZZLE</strong><span>~' + d75 + ' g DAZZLE</span></div>' +
      '<div class="dzr-trans-step" style="border-color:var(--dzr-border-sky);background:var(--dzr-bg-sky);"><small>' + tx("HARI 7+", "DAY 7+") + '</small><strong>100% DAZZLE</strong><span>~' + gTot + ' g DAZZLE</span></div>';
  }

  function renderCatalogHub() {
    var root = document.getElementById("dzr-catalog-mount");
    if (!root || !window.DZR) return;
    var tx = DZR.tx;

    var heroImg = isBrochure
      ? "./storage/rebuilt_s05/s5-09-executive-print-brochure-desk.jpg"
      : "./storage/rebuilt_s05/s5-01-catalog-lineup-editorial-hero.jpg";

    var heroEyebrow = isBrochure
      ? tx("KOMPENDIUM &amp; BROSUR TEKNIS DIGITAL SIAP CETAK", "PRINTABLE DIGITAL NUTRITIONAL COMPENDIUM &amp; BROCHURE")
      : tx("KATALOG LENGKAP 5 FORMULA FUNGSIONAL DAZZLE INDONESIA", "COMPLETE 5-FORMULA FUNCTIONAL CATALOG • DAZZLE INDONESIA");

    var heroTitle = isBrochure
      ? tx("Kompendium Spesifikasi Nutrisi, Ukuran Kibble &amp; Panduan Porsi DAZZLE", "DAZZLE Technical Nutrition Compendium, Kibble Scale &amp; Feeding Guide")
      : tx("Pilih Nutrisi Presisi Berdasarkan Spesies, Ukuran Rahang &amp; Target Kesehatan Organ", "Choose Precision Nutrition by Species, Jaw Ergonomics &amp; Target Organ Care");

    var origGalleryHtml = SHOP_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-shop-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Official Package &amp; Catalog Visual ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var skuOptionsHtml = PRODUCTS.map(function (p, i) {
      return '<option value="' + i + '"' + (i === calcSkuIdx ? ' selected' : '') + '>' + tx(p.titleId, p.titleEn) + '</option>';
    }).join("");

    root.innerHTML =
      /* QUICK JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("KATALOG &amp; TEKNIS:", "CATALOG &amp; SPECS:") + '</span>' +
        '<a href="#cat-lineup">' + tx("01. Filter 5 Formula DAZZLE", "01. Filter 5 DAZZLE Formulas") + '</a>' +
        '<a href="#cat-kibble-lab">' + tx("02. Lab Geometri 4 Kibble (5mm • 7mm • Segitiga • Soft 18%)", "02. 4-Kibble Geometry Lab") + '</a>' +
        '<a href="#cat-packs-calc">' + tx("03. Panduan 3 Ukuran Kemasan &amp; Kalkulator Transisi 7 Hari", "03. 3-Tier Pack Guide &amp; 7-Day Calc") + '</a>' +
        '<a href="#cat-archive">' + tx("04. Galeri Kemasan Asli &amp; Brosur", "04. Original Pack Gallery &amp; Brochure") + '</a>' +
      '</div></div>' +

      /* HERO: CATALOG OR PRINTABLE DIGITAL COMPENDIUM (s5-01 or s5-09) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + heroEyebrow + '</span>' +
              '<h1 class="dzr-h1">' + heroTitle + '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Seluruh 5 lini DAZZLE—3 kibble ekstrusi presisi dan 2 kubus lembut Soft Hand-Cook generasi ke-2—dirancang tanpa kandungan babi, distabilkan dengan tokoferol alami, serta dikemas dalam pelindung kedap NO AIR-HOLE. Nilai Bahan Kering (DM) dan estimasi energi (ME) dihitung dari target analisis terjamin melalui model Modified Atwater.",
                  "All 5 DAZZLE lines—3 precision-extruded dry formulas and 2 slow-baked 2nd-Generation Soft Hand-Cook recipes—are formulated without porcine ingredients, stabilized with natural tocopherols, and sealed inside NO AIR-HOLE tropical barrier pouches. Dry Matter (DM) and Metabolizable Energy (ME) figures are modeled via Modified Atwater from target guaranteed-analysis specs."
                ) +
              '</p>' +
              '<div class="dzr-actions dzr-no-print">' +
                (isBrochure
                  ? '<button type="button" class="dzr-btn dzr-btn-primary" onclick="window.print()">🖨️ ' + tx("Cetak / Simpan PDF Kompendium Ini", "Print / Save Compendium as PDF") + '</button>' +
                    '<a class="dzr-btn dzr-btn-outline" href="./shop.html">' + tx("Kembali ke Katalog Interaktif →", "Back to Interactive Product Hub →") + '</a>'
                  : '<a class="dzr-btn dzr-btn-primary" href="#cat-lineup">' + tx("Jelajahi 5 Produk di Bawah ↓", "Browse 5 Formulas Below ↓") + '</a>' +
                    '<a class="dzr-btn dzr-btn-outline" href="./brochure.html">📄 ' + tx("Buka Versi Brosur Siap Cetak →", "Open Printable Brochure View →") + '</a>') +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="' + heroImg + '" data-dzr-zoom="' + heroImg + '" alt="DAZZLE Complete 5-Formula Lineup &amp; Technical Compendium">' +
              '<div class="dzr-visual-caption">' +
                '<strong>5 CLINICAL &amp; FUNCTIONAL FORMULAS</strong>' +
                '<span>' + tx("Anjing Ras Kecil • Anjing Semua Usia • Kucing FLUTD • 2 Soft Fungsional", "Small Breed 5mm • All-Stage 7mm • Cat FLUTD • 2 Functional Soft Lines") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: INSTANT MULTI-FILTER & 5 DETAILED PRODUCT DOSSIER CARDS */
      '<section id="cat-lineup" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-cat-filterbar dzr-no-print">' +
            '<div class="dzr-cat-pills" role="tablist">' +
              '<button type="button" class="dzr-cat-pill" data-dzr-catfilter="all">' + tx("Semua Produk (5)", "All Formulas (5)") + '</button>' +
              '<button type="button" class="dzr-cat-pill" data-dzr-catfilter="dog">🐶 ' + tx("Untuk Anjing (4)", "For Dogs (4)") + '</button>' +
              '<button type="button" class="dzr-cat-pill" data-dzr-catfilter="cat">🐱 ' + tx("Untuk Kucing (1)", "For Cats (1)") + '</button>' +
              '<button type="button" class="dzr-cat-pill" data-dzr-catfilter="dry">' + tx("Kibble Kering Ekstrusi (3)", "Dry Extruded Kibble (3)") + '</button>' +
              '<button type="button" class="dzr-cat-pill" data-dzr-catfilter="soft">✨ ' + tx("Soft Hand-Cook Gen-2 ≤18% (2)", "2nd-Gen Soft ≤18% Moist (2)") + '</button>' +
            '</div>' +
            '<span id="dzr-cat-count-lbl" style="font-family:var(--dzr-font-mono);font-size:12px;font-weight:700;color:var(--dzr-ink-muted);"></span>' +
          '</div>' +

          '<div class="dzr-sku-list" id="dzr-sku-list-mount"></div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: 4-KIBBLE GEOMETRY CALIPER & POROSITY LAB (s5-02, s5-03, s5-04, s5-05) */
      '<section id="cat-kibble-lab" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("FISIKA &amp; BIOMEKANIKA BUTIRAN PAKAN", "PARTICLE GEOMETRY &amp; ORAL BIOMECHANICS LAB") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Perbandingan 4 Geometri Kibble DAZZLE (Klik Foto Makro untuk Memperbesar)", "Side-by-Side Macro Inspection of DAZZLE's 4 Engineered Kibble Geometries") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Ukuran dan porositas butiran memengaruhi kecepatan penetrasi enzim lambung, kontak mekanis gigi, serta kenyamanan menelan. Nilai volume dan rasio permukaan di bawah merupakan pendekatan geometri sferis/prisma.",
              "Particle diameter and cellular porosity influence gastric enzyme penetration speed, dental contact, and swallowing comfort. Volume and surface ratios below are spherical/prismatic geometric approximations."
            ) +
          '</p>' +

          '<div class="dzr-grid-4">' +
            '<article class="dzr-kibble-card">' +
              '<img src="./storage/rebuilt_s05/s5-02-5mm-micro-kibble-caliper-macro.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-02-5mm-micro-kibble-caliper-macro.jpg" alt="5.0 mm Micro-Kibble Caliper Macro" loading="lazy">' +
              '<div class="dzr-kibble-body">' +
                '<span class="dzr-eyebrow" style="margin-bottom:8px;">5.0 MM MICRO-SPHERE</span>' +
                '<h3 class="dzr-h3" style="font-size:17.5px;">Dog Small Breed</h3>' +
                '<p style="font-size:13.4px;color:var(--dzr-ink-body);margin:0;line-height:1.68;">' +
                  tx("Volume ~65,4 mm³ dengan rasio luas-permukaan/volume ~1,20 mm⁻¹ (~40% lebih tinggi dari 7 mm). Mudah dikunyah rahang toy &amp; cepat melunak dengan air hangat untuk puppy.",
                     "~65.4 mm³ volume with a ~1.20 mm⁻¹ surface-to-volume ratio (~40% higher than 7 mm). Fits toy-breed jaws and rehydrates smoothly in warm water for puppies.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-kibble-card">' +
              '<img src="./storage/rebuilt_s05/s5-03-7mm-dental-shear-porosity-macro.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-03-7mm-dental-shear-porosity-macro.jpg" alt="7.0 mm Aerated Dental Shear Kibble Macro" loading="lazy">' +
              '<div class="dzr-kibble-body">' +
                '<span class="dzr-eyebrow" style="margin-bottom:8px;">7.0 MM DENTAL CRUNCH</span>' +
                '<h3 class="dzr-h3" style="font-size:17.5px;">Dog All-Stage</h3>' +
                '<p style="font-size:13.4px;color:var(--dzr-ink-body);margin:0;line-height:1.68;">' +
                  tx("Volume ~179,6 mm³ (~2,74× butir 5 mm) dengan bidang kontak gigitan ~1,96× lebih lebar. Matriks seluler berpori mendorong gigitan geraham pengikis plak lunak bersama Propolis.",
                     "~179.6 mm³ volume (~2.74× a 5 mm sphere) with a ~1.96× wider bite plane. Aerated honeycomb lattice encourages molar chewing to wipe soft plaque alongside Bee Propolis.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-kibble-card">' +
              '<img src="./storage/rebuilt_s05/s5-04-feline-triangle-kibble-pickup.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-04-feline-triangle-kibble-pickup.jpg" alt="Feline 3-Lobe Sublingual Triangle Kibble Macro" loading="lazy">' +
              '<div class="dzr-kibble-body">' +
                '<span class="dzr-eyebrow" style="margin-bottom:8px;">3-LOBE CAT TRIANGLE</span>' +
                '<h3 class="dzr-h3" style="font-size:17.5px;">Cat Chicken &amp; Salmon</h3>' +
                '<p style="font-size:13.4px;color:var(--dzr-ink-body);margin:0;line-height:1.68;">' +
                  tx("Tiga sudut taktil mengurangi butiran menggelinding di mangkuk—memudahkan pengambilan bawah lidah (sublingual) kucing Persia berwajah datar maupun kucing domestik.",
                     "Three tactile lobes reduce rolling in shallow dishes—assisting sublingual and dorsal tongue prehension in flat-faced Persians and shorthair cats alike.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-kibble-card">' +
              '<img src="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-05-soft-18pct-moisture-cube-macro.jpg" alt="≤18% Moisture Slow-Baked Tender Soft Cube Macro" loading="lazy">' +
              '<div class="dzr-kibble-body">' +
                '<span class="dzr-eyebrow is-orange" style="margin-bottom:8px;">≤18% MOIST SOFT CUBE</span>' +
                '<h3 class="dzr-h3" style="font-size:17.5px;">Soft Tear &amp; Bronchi</h3>' +
                '<p style="font-size:13.4px;color:var(--dzr-ink-body);margin:0;line-height:1.68;">' +
                  tx("Kubus empuk panggang lambat tanpa gula tambahan dan minim serbuk debu. Nyaman bagi gigi anjing senior, ramah trakea sensitif, atau sebagai topper fungsional 50:50.",
                     "Slow-baked pillowy cubes without added sugar and minimal airborne dust. Gentle on senior teeth and sensitive airways, or ideal as a 50:50 functional topper.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: 3-TIER HOUSEHOLD PACKAGING GUIDE & 7-DAY TRANSITION / PORTION CALCULATOR (s5-07 & s5-06) */
      '<section id="cat-packs-calc" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:76px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s05/s5-07-three-tier-sku-architecture.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-07-three-tier-sku-architecture.jpg" alt="3-Tier DAZZLE Packaging Architecture: Trial Sachet, Household Zipper, Multi-Pet Air-Valve" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>3-TIER NO AIR-HOLE PACKAGING SYSTEM</strong>' +
                '<span>' + tx("70g/40g Uji Coba • 1,50Kg/800g Rumah Tangga • 15,00Kg Multi-Hewan", "70g/40g Trial • 1.50Kg/800g Household • 15.00Kg Multi-Pet Valve") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("PANDUAN MEMILIH UKURAN KEMASAN UNTUK PEMILIK HEWAN", "HOW TO CHOOSE THE RIGHT PACK SIZE FOR YOUR HOME") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx("Mulai dari Sachet Uji Coba 1 Hari hingga Kemasan Hemat Rumah Multi-Hewan", "Start with a Single-Day Trial Sachet or Stock Up for Multi-Pet Homes") +
              '</h2>' +
              '<ul class="dzr-spec-list">' +
                '<li><strong>01 • Sachet Uji Coba (70g Dry / 40g Soft):</strong> ' + tx("Ukuran pas untuk 1–2 kali makan pengenalan di rumah atau bepergian. Uji kelezatan dan respons pencernaan sebelum membeli kemasan besar.", "Sized for 1–2 introductory meals or travel. Check appetite and 48-hour stool quality before opening a larger bag.") + '</li>' +
                '<li><strong>02 • Kemasan Rumah Tangga (1,50 Kg Zipper / 800g [200g×4] Soft):</strong> ' + tx("Ideal untuk 1–2 ekor kucing atau anjing kecil (umumnya habis segar dalam ~2–3 minggu). Dilengkapi top-zipper kedap atau 4 pouch dalam @200g tersegel terpisah.", "Suited for 1–2 indoor cats or small dogs (typically ~2–3 week turnover), protected by a resealable top zipper or 4 individually sealed 200g inner soft pouches.") + '</li>' +
                '<li><strong>03 • Sak Multi-Hewan &amp; Cattery/Kennel (15,00 Kg Air-Valve):</strong> ' + tx("Pilihan ekonomis untuk pemilik 3+ kucing, anjing ras sedang-besar (15–40 kg), atau breeder—dilengkapi katup udara satu arah penahan lembap tropis.", "Economical format for 3+ cat homes, medium-to-large dogs (15–40 kg), or catteries/kennels—equipped with a one-way valve guarding against tropical humidity.") + '</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KALKULATOR TAKARAN HARIAN &amp; JADWAL TRANSISI 7 HARI", "HOUSEHOLD PORTION &amp; 7-DAY TRANSITION CALCULATOR") + '</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Gram Harian, Durasi Kemasan &amp; Takaran Campur 7 Hari", "Modeled Daily Grams, Pack Duration &amp; 7-Day Blending Schedule") + '</h3>' +

              '<div class="dzr-field" style="margin-bottom:12px;">' +
                '<label for="cat-calc-sku">' + tx("Pilih Produk DAZZLE", "Select DAZZLE Formula") + '</label>' +
                '<select id="cat-calc-sku">' + skuOptionsHtml + '</select>' +
              '</div>' +

              '<div class="dzr-grid-2" style="gap:12px;">' +
                '<div class="dzr-field">' +
                  '<label for="cat-calc-wt">' + tx("Berat Rata-Rata / Ekor (Kg)", "Avg Weight per Pet (Kg)") + '</label>' +
                  '<input type="number" id="cat-calc-wt" min="0.5" max="65" step="0.5" value="4.0">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="cat-calc-cnt">' + tx("Jumlah Hewan di Rumah", "Number of Pets") + '</label>' +
                  '<input type="number" id="cat-calc-cnt" min="1" max="30" step="1" value="1">' +
                '</div>' +
              '</div>' +

              '<div class="dzr-calc-results" id="dzr-cat-calc-out"></div>' +

              '<div style="margin-top:18px;">' +
                '<div style="font-family:var(--dzr-font-mono);font-size:11px;font-weight:700;color:var(--dzr-ink-muted);">' +
                  tx("JADWAL CAMPUR BERTAHAP 7 HARI (ADAPTASI MIKROBIOMA USUS):", "7-DAY GRADUAL BLENDING SCHEDULE (MICROBIOME ADAPTATION):") +
                '</div>' +
                '<div class="dzr-trans-grid" id="dzr-cat-trans-out"></div>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s05/s5-06-metabolic-rer-feeding-scale.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-06-metabolic-rer-feeding-scale.jpg" alt="Precision Digital Gram Scale Measuring Daily Pet Food Portion" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>PRECISION METABOLIC GRAM PORTIONING</strong>' +
                '<span>' + tx("Menimbang dengan Timbangan Dapur Digital Membantu Menjaga Berat Ideal (BCS 4–5/9)", "Weighing Meals on a Kitchen Scale Helps Maintain Ideal Body Condition (BCS 4–5/9)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: COMPLETE ORIGINAL SHOP ARCHIVE + SHELF PLANOGRAM PANORAMA (s5-10) */
      '<section id="cat-archive" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-visual-card" style="margin-bottom:48px;">' +
            '<img src="./storage/rebuilt_s05/s5-10-b2b-shelf-planogram-panorama.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-10-b2b-shelf-planogram-panorama.jpg" alt="DAZZLE Clean Boutique Pet Shop &amp; Clinic Display Panorama" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>CLEAN CLINICAL &amp; BOUTIQUE DISPLAY ARCHITECTURE</strong>' +
              '<span>' + tx("Tersedia di Ekosistem Resmi sisPet.id serta Klinik Hewan &amp; Pet Shop Mitra PT. SISTAR Indonesia", "Available via sisPet.id Official Digital Channels &amp; PT. SISTAR Indonesia Partner Clinics/Boutiques") + '</span>' +
            '</div>' +
          '</div>' +

          (SHOP_ORIGINAL_IMAGES.length > 0
            ? '<div>' +
                '<span class="dzr-eyebrow">' + tx("ARSIP VISUAL KEMASAN &amp; PRODUK ASLI DAZZLE", "COMPLETE ORIGINAL PACKAGE &amp; CATALOG VISUAL ARCHIVE") + '</span>' +
                '<h2 class="dzr-h2">' + tx("Galeri Lengkap Foto Kemasan &amp; Katalog Asli (Klik Gambar untuk Memperbesar)", "Preserved Original Packaging &amp; Product Photos (Click Any Image to Zoom)") + '</h2>' +
                '<div class="dzr-shop-gallery" style="margin-top:22px;margin-bottom:40px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          '<div class="dzr-actions dzr-no-print">' +
            '<a class="dzr-btn dzr-btn-primary" href="./product__dazzle-small-breed-dog-food.html">' + tx("Mulai dari Produk 01: Dog Small Breed 5mm →", "Start with Formula 01: Dog Small Breed 5mm →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="./product__dry-food-cat-dazzle-all-life-stages.html">' + tx("Buka Produk Kucing: Cat FLUTD 32% CP →", "Open Feline Formula: Cat FLUTD 32% CP →") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./b2b-partnership.html">🤝 Partnership</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-catfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-dzr-catfilter") || "all";
        renderSkuList();
      });
    });

    var skuSel = document.getElementById("cat-calc-sku");
    var wtIn   = document.getElementById("cat-calc-wt");
    var cntIn  = document.getElementById("cat-calc-cnt");

    if (skuSel) {
      skuSel.value = String(calcSkuIdx);
      skuSel.addEventListener("change", function () {
        calcSkuIdx = parseInt(skuSel.value, 10) || 0;
        updateTransitionCalc();
      });
    }
    if (wtIn) {
      wtIn.value = calcWeight;
      wtIn.addEventListener("input", function () {
        var v = parseFloat(wtIn.value);
        if (!isNaN(v) && v >= 0.4) {
          calcWeight = v;
          updateTransitionCalc();
        }
      });
    }
    if (cntIn) {
      cntIn.value = calcPetCount;
      cntIn.addEventListener("input", function () {
        var c = parseInt(cntIn.value, 10);
        if (!isNaN(c) && c >= 1) {
          calcPetCount = c;
          updateTransitionCalc();
        }
      });
    }

    renderSkuList();
    updateTransitionCalc();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderCatalogHub();
      if (window.DZR) DZR.onLangChange(renderCatalogHub);
    });
  } else {
    renderCatalogHub();
    if (window.DZR) DZR.onLangChange(renderCatalogHub);
  }
})();