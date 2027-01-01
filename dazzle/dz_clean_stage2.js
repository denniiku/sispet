/* ==========================================================================
   DAZZLE Indonesia — Reproduction Stage 2/3 Renderer (9 Core Pages)
   ========================================================================== */
(function () {
  "use strict";

  var FORMULAS = [
    {
      key: "small5mm",
      slot: "home_prod1",
      href: "./product__dazzle-small-breed-dog-food.html",
      subId: "Anjing Ras Kecil & Toy",
      subEn: "Small & Toy Breed Dog",
      nameId: "DAZZLE Dog Small Breed — Lamb & Rice (5mm)",
      nameEn: "DAZZLE Dog Small Breed — Lamb & Rice (5mm)",
      cp: "≥ 28.0% (31.1% DM)", fat: "≥ 15.0% (16.7% DM)", me: 3428, fac: 1.6,
      descId: "Butiran mikro 5,0 mm dengan bidang kontak enzim sekitar 40% lebih luas dibanding kibble 7 mm untuk rahang mungil dan metabolisme cepat ras kecil. Memadukan domba Australia Bebas Babi, infusi 99,15% minyak hewani DAZZLE PREMIX, dukungan sendi lutut patella Boswellia + MSM, Sinbiotik 3 Galur, dan Yucca 60%.",
      descEn: "Precision 5.0 mm micro-kibble exposing roughly 40% greater enzyme surface ratio than 7 mm pellets for petite toy-breed jaws and rapid metabolisms. Combines Pork-Free Australian lamb, 99.15% animal-oil DAZZLE PREMIX, Boswellia + MSM patella joint care, 3-Strain Synbiotics, and 60% Yucca."
    },
    {
      key: "all7mm",
      slot: "home_prod2",
      href: "./product__dazzle-lamb-rice-dog-food.html",
      subId: "Anjing Semua Usia & Multi-Anjing",
      subEn: "All Life Stages & Multi-Dog",
      nameId: "DAZZLE Dog All-Stage — Lamb & Rice (7mm)",
      nameEn: "DAZZLE Dog All-Stage — Lamb & Rice (7mm)",
      cp: "≥ 28.0% (31.1% DM)", fat: "≥ 14.0% (15.6% DM)", me: 3360, fac: 1.5,
      descId: "Matriks berpori 7,0 mm penyapu plak lunak bersama bioflavonoid Propolis lebah alami untuk puppy masa pertumbuhan hingga anjing dewasa aktif. Dilengkapi L-Karnitin pembakar lemak otot, rasio mineral rangka Ca:P 1,10:1, serta perlindungan sendi panggul/lutut Boswellia + MSM.",
      descEn: "Aerated 7.0 mm dental-crunch matrix paired with natural Bee Propolis flavonoids for growing puppies through active adults. Fortified with L-Carnitine lean-muscle fat metabolism, balanced 1.10:1 Ca:P skeletal mineralization, and Boswellia + MSM joint support."
    },
    {
      key: "catflutd",
      slot: "home_prod3",
      href: "./product__dry-food-cat-dazzle-all-life-stages.html",
      subId: "Kucing Semua Usia (FLUTD Care)",
      subEn: "All-Stage Feline FLUTD & Hairball",
      nameId: "DAZZLE Cat All-Stage — Chicken & Salmon",
      nameEn: "DAZZLE Cat All-Stage — Chicken & Salmon",
      cp: "≥ 32.0% (35.6% DM)", fat: "≥ 14.0% (15.6% DM)", me: 3378, fac: 1.2,
      descId: "Nutrisi karnivora obligat Bebas Babi dari unggas murni rendah abu & salmon Atlantik. Bentuk segitiga 3-sisi memudahkan pengambilan lidah kucing, mendukung rentang target pH urin sedikit asam (6,2–6,4) + Cranberry untuk kemih FLUTD, Taurin esensial, serat selulosa hairball, dan Yucca 60%.",
      descEn: "Pork-Free obligate-carnivore nutrition from low-ash poultry and Atlantic salmon. Engineered in an easy-pickup 3-lobe triangle supporting a target slightly acidic urinary pH range (6.2–6.4) + Cranberry for FLUTD care, essential Taurine, hairball cellulose transit, and 60% Yucca."
    },
    {
      key: "softtear",
      slot: "home_prod4",
      href: "./product__soft-dog-food-dazzle-tear-stain.html",
      subId: "Soft Hand-Cook Generasi ke-2",
      subEn: "2nd-Gen Functional Soft Cubes",
      nameId: "DAZZLE Soft Dog Food — Tear Stains",
      nameEn: "DAZZLE Soft Dog Food — Tear Stains",
      cp: "≥ 22.0% (26.8% DM)", fat: "≥ 10.0% (12.2% DM)", me: 2950, fac: 1.5,
      descId: "Kubus lembut panggang lambat (kelembapan ≤18% tanpa gula tambahan) berbahan peptida terhidrolisis molekul rendah guna membantu menekan reaktivitas alergi IgE pemicu mata berair. Diperkaya Dandelion Barat, Asam Hialuronat, L-Lysine, dan Omega-3 dalam 4 pouch kedap @200g.",
      descEn: "Slow-baked tender cubes (≤18% moisture with no added sugar) crafted from low-molecular hydrolyzed peptides to help minimize IgE dietary triggers behind reflex tearing. Enriched with Western Dandelion, Hyaluronic Acid, L-Lysine, and Omega-3 in 4×200g sealed inner pouches."
    },
    {
      key: "softbronchi",
      slot: "home_prod5",
      href: "./product__soft-dog-food-lamb-rice-all-life-stages.html",
      subId: "Soft Hand-Cook Generasi ke-2",
      subEn: "2nd-Gen Functional Soft Cubes",
      nameId: "DAZZLE Soft Dog Food — Bronchi",
      nameEn: "DAZZLE Soft Dog Food — Bronchi",
      cp: "≥ 22.0% (26.8% DM)", fat: "≥ 10.0% (12.2% DM)", me: 2950, fac: 1.45,
      descId: "Tekstur lembut kohesif ≤18% yang meminimalkan serbuk remah pakan kering bagi ras toy dan anjing senior bersaluran napas sensitif. Memadukan flavon Luteolin dari Buah Pir Korea, Vitamin U dari Kubis segar, peptida domba terhidrolisis, serta Boswellia + MSM.",
      descEn: "Cohesive low-dust ≤18%-moisture cubes gentle on toy breeds and seniors with delicate airways. Pairs Korean Pear flavone Luteolin, fresh Cabbage Vitamin U, hydrolyzed lamb peptides, and Boswellia + MSM across 4×200g sealed inner pouches."
    }
  ];

  var state = {
    homeSku: "catflutd",
    homeWt: 4.0,
    packTab: "retail",
    sciCat: "cat",
    sciWt: 4.2,
    sciFac: 1.2,
    fecalKey: "g2",
    revFilter: "all",
    simCartons: 2,
    simConv: 35,
    simPallets: 2,
    formMode: "parent",
    formTopic: "",
    formName: "",
    formOrg: "",
    formCity: "",
    formReply: "",
    formNotes: ""
  };

  function origParagraphsHtml(pageKey, maxCount) {
    var D = window.DZC;
    if (!D || !D.orig || !D.orig[pageKey]) return "";
    var arr = (D.getLang() === "en" ? D.orig[pageKey].en : D.orig[pageKey].id) || [];
    if (!arr.length) arr = D.orig[pageKey].en || [];
    return arr.slice(0, maxCount || 4).map(function (p) {
      return '<p class="dz-p">' + p + '</p>';
    }).join("");
  }

  function renderHome(mount) {
    var D = window.DZC, tx = D.tx;
    var cardsHtml = FORMULAS.map(function (f) {
      var imgTag = D.assets[f.slot] ? '<div class="dz-card-media"><img src="' + D.assets[f.slot] + '" data-dz-zoom="' + D.assets[f.slot] + '" alt="' + tx(f.nameId, f.nameEn) + '" loading="lazy"></div>' : '';
      return (
        '<article class="dz-card">' +
          '<div>' +
            imgTag +
            '<span class="dz-kicker">' + tx(f.subId, f.subEn) + '</span>' +
            '<h3 class="dz-h3">' + tx(f.nameId, f.nameEn) + '</h3>' +
            '<p class="dz-p" style="font-size:14.8px;">' + tx(f.descId, f.descEn) + '</p>' +
          '</div>' +
          '<div class="dz-btns" style="margin-top:20px;">' +
            '<a class="dz-btn dz-btn-line" style="width:100%;" href="' + f.href + '">' + tx("Lihat Detail &amp; Takaran", "View Details &amp; Feeding") + '</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var origHomeCopy = origParagraphsHtml("index.html", 3);

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Nutrisi Fungsional Korea · Resmi di Indonesia", "Korean Functional Pet Nutrition · Official in Indonesia") + '</span>' +
          '<h1 class="dz-h1">' + tx("Makanan Sehat Berstandar Ruang Bersih Korea yang Disukai Anjing &amp; Kucing Pemilih", "Cleanroom Korean Pet Nutrition Crafted for Visible Health &amp; Picky Appetites") + '</h1>' +
          '<p class="dz-lead">' + tx("DAZZLE menyatukan kemurnian bahan baku Korea (formulasi Bebas Babi, standar target 0% VBN, dan daya cerna pepsin tinggi) dengan 99,15% infusi vakum minyak hewani DAZZLE PREMIX, Sinbiotik Generasi ke-3, nutrisi sendi Boswellia + MSM, serta kemasan kedap NO AIR-HOLE untuk iklim tropis Indonesia.", "DAZZLE unites high-purity South Korean raw ingredients (Pork-Free formulation, 0% VBN freshness standard, and high pepsin digestibility) with 99.15% vacuum-infused animal-oil DAZZLE PREMIX, 3rd-Generation Synbiotics, Boswellia + MSM joint care, and NO AIR-HOLE tropical barrier packaging.") + '</p>' +
          '<div class="dz-btns">' +
            '<a class="dz-btn dz-btn-dark" href="#home-finder">' + tx("Rekomendasi &amp; Kalkulator Porsi", "Formula Finder &amp; Portion Guide") + '</a>' +
            '<a class="dz-btn dz-btn-line" href="./shop.html">' + tx("Jelajahi 5 Produk DAZZLE", "Explore All 5 Products") + '</a>' +
          '</div>' +
        '</div>' +
        D.fig("home_hero", "DAZZLE Functional Pet Nutrition") +
      '</div>' +
      '<div class="dz-grid-4" style="margin-top:56px;">' +
        '<div class="dz-stat-card"><small>' + tx("Kemurnian Protein", "Protein Purity") + '</small><strong>Pork-Free</strong><span>' + tx("Target 0% VBN &amp; bahan rendah abu", "0% VBN freshness target &amp; low ash") + '</span></div>' +
        '<div class="dz-stat-card"><small>DAZZLE PREMIX</small><strong>99.15%</strong><span>' + tx("Infusi vakum minyak hewani alami", "Rotary vacuum animal-lipid infusion") + '</span></div>' +
        '<div class="dz-stat-card"><small>' + tx("Pencernaan &amp; Bau", "Gut &amp; Odor Care") + '</small><strong>3 Synbiotics</strong><span>' + tx("Bakteri baik + 60% saponin Yucca", "3 probiotic strains + 60% Yucca") + '</span></div>' +
        '<div class="dz-stat-card"><small>' + tx("Perlindungan Tropis", "Tropical Freshness") + '</small><strong>NO AIR-HOLE</strong><span>' + tx("Segel 4-lapis tanpa lubang jarum", "4-layer barrier without pin-holes") + '</span></div>' +
      '</div></div></section>' +

      (origHomeCopy ? (
        '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
          D.fig("home_orig1", "DAZZLE Heritage Story") +
          '<div>' +
            '<span class="dz-kicker">' + tx("Filosofi DAZZLE", "The DAZZLE Philosophy") + '</span>' +
            '<h2 class="dz-h2">' + tx("Nutrisi Harian yang Dirancang untuk Umur Panjang Bersama Keluarga Anda", "Daily Nutrition Designed Around Long, Healthy Years Together") + '</h2>' +
            origHomeCopy +
          '</div>' +
        '</div></div></section>'
      ) : '') +

      '<section id="home-finder" class="dz-sec"><div class="dz-wrap">' +
        '<div class="dz-panel"><div class="dz-split" style="gap:48px;">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Panduan Nutrisi Personal", "Interactive Pet-Parent Guide") + '</span>' +
            '<h2 class="dz-h2">' + tx("Pilih Profil Hewan Kesayangan Anda untuk Estimasi Porsi Harian", "Select Your Dog or Cat Profile for an Instant Daily Portion Guide") + '</h2>' +
            '<p class="dz-p">' + tx("Setiap resep DAZZLE disesuaikan menurut ukuran rahang, fisiologi organ target, dan kepadatan energi metabolik NRC (70 × BB^0,75). Takaran aktual umumnya disesuaikan sekitar ±15% berdasarkan aktivitas dan kondisi tubuh individu.", "Each DAZZLE recipe is calibrated to jaw ergonomics, target organ physiology, and modeled NRC metabolic energy (70 × BW^0.75); actual portions typically vary by ±15% with individual activity and body condition.") + '</p>' +
            '<div class="dz-field">' +
              '<label for="hm-sku">' + tx("Jenis Hewan &amp; Kebutuhan Utama", "Pet Species &amp; Primary Focus") + '</label>' +
              '<select id="hm-sku">' +
                '<option value="catflutd">' + tx("Kucing (Semua Usia / Indoor) — Kesehatan Kemih FLUTD &amp; Hairball", "Cat (All Life Stages / Indoor) — FLUTD Urinary pH &amp; Hairball") + '</option>' +
                '<option value="small5mm">' + tx("Anjing Ras Kecil (&lt;10 kg) — Kibble Mikro 5mm &amp; Sendi Patella", "Small / Toy Breed Dog (&lt;10 kg) — 5mm Micro-Kibble &amp; Patella Care") + '</option>' +
                '<option value="all7mm">' + tx("Anjing Sedang-Besar / Multi-Anjing — Dental 7mm &amp; Propolis", "Medium-Large / Multi-Dog — 7mm Dental Crunch &amp; Propolis") + '</option>' +
                '<option value="softtear">' + tx("Anjing Bulu Putih / Senior — Soft Lembut ≤18% Noda Air Mata", "White-Coat / Senior Dog — ≤18% Soft Cubes for Tear Stains") + '</option>' +
                '<option value="softbronchi">' + tx("Anjing Trakea Sensitif / Senior — Soft Lembut ≤18% Pir Korea", "Sensitive Airway / Senior Dog — ≤18% Soft Cubes with Korean Pear") + '</option>' +
              '</select>' +
            '</div>' +
            '<div class="dz-field">' +
              '<label for="hm-wt">' + tx("Berat Badan Hewan (Kg)", "Body Weight (Kg)") + '</label>' +
              '<input type="number" id="hm-wt" min="0.5" max="65" step="0.5" value="' + state.homeWt + '">' +
            '</div>' +
          '</div>' +
          '<div id="hm-finder-out" style="background:#FAFAFA;border:1px solid #E5E7EB;border-radius:16px;padding:30px 28px;"></div>' +
        '</div></div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Lini Produk Resmi DAZZLE", "Complete 5-Formula Lineup") + '</span>' +
        '<h2 class="dz-h2">' + tx("Lima Resep Fungsional Presisi untuk Anjing dan Kucing", "Five Targeted Functional Recipes for Dogs and Cats") + '</h2>' +
        '<p class="dz-lead">' + tx("Tersedia mulai dari kemasan uji coba satu porsi (70g / 40g) hingga kemasan rumah tangga (1,50 Kg / 800g) dan sak multi-hewan (15,00 Kg). Nilai Bahan Kering (DM) dan energi (ME) di bawah dimodelkan menggunakan standar Modified Atwater.", "Available from single-meal trial packs (70g / 40g) to household pouches (1.50 Kg / 800g) and multi-pet valve sacks (15.00 Kg). Dry Matter (DM) and Metabolizable Energy (ME) figures below are modeled via Modified Atwater.") + '</p>' +
        '<div class="dz-grid-3" style="margin-bottom:44px;">' + cardsHtml + '</div>' +
        '<div class="dz-table-box"><table class="dz-table">' +
          '<thead><tr><th>Formula</th><th>' + tx("Protein (As-Fed / DM)", "Protein (As-Fed / DM)") + '</th><th>' + tx("Lemak (As-Fed / DM)", "Fat (As-Fed / DM)") + '</th><th>Ca : P</th><th>' + tx("Est. Energi (ME)", "Modeled ME") + '</th><th>' + tx("Fokus Utama", "Primary Care Focus") + '</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>Dog Small Breed (5mm)</strong></td><td class="dz-num">≥28.0% (31.1%)</td><td class="dz-num">≥15.0% (16.7%)</td><td class="dz-num">1.25 : 1</td><td class="dz-num">~3,428 kcal/kg</td><td>' + tx("Rahang ras kecil, sendi lutut patella, energi padat", "Toy-breed jaw 5mm, patella joints, high metabolism") + '</td></tr>' +
            '<tr><td><strong>Dog All-Stage (7mm)</strong></td><td class="dz-num">≥28.0% (31.1%)</td><td class="dz-num">≥14.0% (15.6%)</td><td class="dz-num">1.10 : 1</td><td class="dz-num">~3,360 kcal/kg</td><td>' + tx("Kebersihan gigi 7mm, Propolis lebah, L-Karnitin otot", "7mm plaque wiping, Bee Propolis, L-Carnitine &amp; bone") + '</td></tr>' +
            '<tr><td><strong>Cat Chicken &amp; Salmon</strong></td><td class="dz-num">≥32.0% (35.6%)</td><td class="dz-num">≥14.0% (15.6%)</td><td class="dz-num">1.22 : 1</td><td class="dz-num">~3,378 kcal/kg</td><td>' + tx("Target pH kemih 6,2–6,4 FLUTD, Taurin &amp; Hairball", "Target pH 6.2–6.4 FLUTD, Taurine &amp; Hairball transit") + '</td></tr>' +
            '<tr><td><strong>Soft Dog — Tear Stains</strong></td><td class="dz-num">≥22.0% (26.8%)</td><td class="dz-num">≥10.0% (12.2%)</td><td class="dz-num">1.29 : 1</td><td class="dz-num">~2,950 kcal/kg</td><td>' + tx("Peptida rendah IgE, Dandelion porfirin &amp; Asam Hialuronat", "Low-kDa peptides, Dandelion porphyrin &amp; Hyaluronic Acid") + '</td></tr>' +
            '<tr><td><strong>Soft Dog — Bronchi</strong></td><td class="dz-num">≥22.0% (26.8%)</td><td class="dz-num">≥10.0% (12.2%)</td><td class="dz-num">1.29 : 1</td><td class="dz-num">~2,950 kcal/kg</td><td>' + tx("Kubus lembut minim debu, Luteolin Pir Korea &amp; Vit-U", "Low-dust tender cubes, Korean Pear Luteolin &amp; Vit-U") + '</td></tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<div class="dz-split" style="margin-bottom:88px;">' +
          D.fig("home_facility", "Korean Cleanroom HACCP Facility") +
          '<div>' +
            '<span class="dz-kicker">' + tx("Infrastruktur Ruang Bersih Korea", "Korean Cleanroom Infrastructure") + '</span>' +
            '<h2 class="dz-h2">' + tx("Disiplin Rekayasa Pangan 70+ Tahun &amp; Pengujian COA Laboratorium Bulanan", "Backed by 70+ Years of Korean Food-Engineering Heritage &amp; Monthly Lab COAs") + '</h2>' +
            '<p class="dz-p">' + tx("DAZZLE diproduksi di kompleks manufaktur nutrisi modern Korea Selatan dengan jalur higienis tertutup (closed-loop HACCP) yang memisahkan zona bahan mentah dari ruang pengemasan bertekanan udara bersih. Setiap siklus produksi diverifikasi melalui uji Certificate of Analysis (COA) bulanan di laboratorium terakreditasi pemerintah Korea serta sertifikasi karantina ekspor MAFRA.", "DAZZLE is crafted inside a modern South Korean nutritional complex operating closed-loop HACCP lines that isolate raw intake from positive-pressure clean packaging suites. Production cycles undergo monthly Certificate of Analysis (COA) verification through Korean government-accredited laboratories alongside official MAFRA veterinary quarantine certification.") + '</p>' +
            '<div class="dz-btns"><a class="dz-btn dz-btn-line" href="./manufacturing-ingredients.html">' + tx("Pelajari Standar Fasilitas &amp; Bahan Baku", "Inspect Facility &amp; Raw-Material Standards") + '</a></div>' +
          '</div>' +
        '</div>' +
        '<div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Kemurnian Bahan Baku &amp; Kelezatan Alami", "Raw Purity &amp; Natural Palatability") + '</span>' +
            '<h2 class="dz-h2">' + tx("Unggas Rendah Abu, Domba Australia, Salmon Atlantik &amp; Infusi Vakum 99,15% DAZZLE PREMIX", "Low-Ash Poultry, Australian Lamb, Atlantic Salmon &amp; 99.15% Vacuum-Infused PREMIX") + '</h2>' +
            '<p class="dz-p">' + tx("Tanpa bahan turunan babi maupun pewarna sintetis. Kami memadukan protein hewani bersih dengan kompleks asam amino fermentasi PROTAM serta proses infusi vakum minyak hewani 99,15% hingga ke inti pori kibble—menghasilkan kelezatan umami alami tanpa mengandalkan garam tinggi.", "Formulated without porcine derivatives or artificial dyes. Clean animal proteins are paired with fermented PROTAM amino acids and rotary vacuum infusion of 99.15% animal lipids deep into kibble pores—delivering rich natural umami taste without excessive sodium.") + '</p>' +
            '<div class="dz-btns"><a class="dz-btn dz-btn-line" href="./pet-food.html">' + tx("Pelajari Sains Biokimia Nutrisi", "Explore Nutritional Biochemistry") + '</a></div>' +
          '</div>' +
          D.fig("home_purity", "Pork-Free Raw Ingredients and Premix") +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Teknologi Nutrisi Harian", "Core Daily Wellness Technologies") + '</span>' +
        '<h2 class="dz-h2">' + tx("Empat Perlindungan Fungsional di Dalam Setiap Mangkuk", "Four Functional Protections Built Into Every Bowl") + '</h2>' +
        '<div class="dz-grid-2" style="margin-top:32px;">' +
          '<div class="dz-card"><div>' + (D.assets.home_premix ? '<div class="dz-card-media"><img src="' + D.assets.home_premix + '" data-dz-zoom="' + D.assets.home_premix + '" alt="DAZZLE PREMIX" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("Infusi Vakum 99,15% DAZZLE PREMIX", "99.15% Animal-Lipid Vacuum Infusion") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Meresapkan minyak hewani murni &amp; asam glutamat alami ke pori internal kibble agar tidak lengket di permukaan namun tetap lezat hingga suapan terakhir.", "Draws savory animal lipids and natural glutamic umami deep inside kibble pores for dry-touch handling and consistent bowl enthusiasm.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.home_synbiotic ? '<div class="dz-card-media"><img src="' + D.assets.home_synbiotic + '" data-dz-zoom="' + D.assets.home_synbiotic + '" alt="Triple Synbiotics" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("Sinbiotik 3 Galur &amp; Reduksi Bau Yucca 60%", "3-Strain Synbiotics &amp; 60% Yucca Odor Care") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("L. paracasei, B. bifidum, dan B. longum pasca-pendinginan mendukung kualitas feses padat, sementara saponin Yucca mengikat amonia di ruang indoor.", "Post-cooling probiotics support firm stool quality while 60% North American Yucca saponins help curb indoor fecal and litter-box ammonia odor.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.home_joint ? '<div class="dz-card-media"><img src="' + D.assets.home_joint + '" data-dz-zoom="' + D.assets.home_joint + '" alt="Boswellia and MSM" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("Perlindungan Sendi Boswellia AKBA + MSM", "Boswellia AKBA + MSM Cartilage Support") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Menutrisi bantalan tulang rawan lutut patella anjing ras kecil maupun sendi panggul anjing aktif dan kucing rumahan secara berkelanjutan.", "Nourishes articular cartilage and connective ligaments daily across toy-breed patellas, active canine hips, and agile indoor cats.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.home_barrier ? '<div class="dz-card-media"><img src="' + D.assets.home_barrier + '" data-dz-zoom="' + D.assets.home_barrier + '" alt="NO AIR-HOLE Barrier" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("Kemasan Kedap Iklim Tropis NO AIR-HOLE", "Tropical NO AIR-HOLE Barrier Pouches") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Laminasi aluminium 4-lapis tanpa lubang jarum mikro menjaga kesegaran kibble dari kelembapan 75–90%, ketengikan, dan serangga.", "Multi-layer aluminum barrier bags built without micro pin-holes guard freshness against Indonesia's 75–90% ambient humidity and pests.") + '</p></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Video Resmi &amp; Bukti Konsumen Asia", "Official Videos &amp; Asian Consumer Proof") + '</span>' +
            '<h2 class="dz-h2">' + tx("Diulas Pemilik Hewan di Korea, Rating 5,0 di Shopee Vietnam &amp; Hadir Resmi di Indonesia", "Reviewed by Korean Pet Parents, Rated 5.0 on Shopee Vietnam &amp; Officially Supported in Indonesia") + '</h2>' +
            '<p class="dz-p">' + tx("Tonton film pengenalan resmi DAZZLE serta baca rangkuman pengalaman nyata pemilik anjing dan kucing pemilih di Korea Selatan, Vietnam, dan Malaysia—termasuk kemudahan mencoba kemasan sachet 70g dan 40g di rumah.", "Watch DAZZLE's official brand film and explore documented experiences from picky-pet households across South Korea, Vietnam, and Malaysia—including our transparent 70g and 40g home-trial culture.") + '</p>' +
            '<div class="dz-btns">' +
              '<a class="dz-btn dz-btn-dark" href="./reviews-community.html">' + tx("Baca Ulasan &amp; Tonton Semua Video", "Read Reviews &amp; Watch All Videos") + '</a>' +
              '<a class="dz-btn dz-btn-line" href="./b2b-partnership.html">Partnership</a>' +
            '</div>' +
          '</div>' +
          '<div class="dz-video"><div class="dz-video-16x9"><iframe src="' + D.cfg.vidMain + '" title="DAZZLE Official Video" loading="lazy" allowfullscreen></iframe></div></div>' +
        '</div>' +
      '</div></section>';

    function updateFinder() {
      var f = FORMULAS[0];
      for (var i = 0; i < FORMULAS.length; i++) { if (FORMULAS[i].key === state.homeSku) f = FORMULAS[i]; }
      var r = D.calc(state.homeWt, f.fac, f.me, 1);
      var dur = (f.key.indexOf("soft") === 0)
        ? tx("Pouch 200g: ~" + r.d200 + " hari · Boks 800g: ~" + r.d800 + " hari", "200g Inner Pouch: ~" + r.d200 + " days · 800g Box: ~" + r.d800 + " days")
        : tx("Sachet 70g: ~" + r.d70 + " hari · Pouch 1,50 Kg: ~" + r.d1500 + " hari", "70g Trial Sachet: ~" + r.d70 + " days · 1.50 Kg Pouch: ~" + r.d1500 + " days");

      var box = document.getElementById("hm-finder-out");
      if (!box) return;
      box.innerHTML =
        '<span class="dz-kicker">' + tx(f.subId, f.subEn) + '</span>' +
        '<h3 class="dz-h3">' + tx(f.nameId, f.nameEn) + '</h3>' +
        '<p class="dz-p" style="font-size:14.5px;">' + tx(f.descId, f.descEn) + '</p>' +
        '<div class="dz-res-grid">' +
          '<div class="dz-res-item"><small>' + tx("Estimasi Porsi Harian", "Modeled Daily Portion") + '</small><strong>~' + r.gramsOne + ' g / ' + tx("hari", "day") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Kebutuhan Kalori", "Modeled Daily DER") + '</small><strong>~' + r.der + ' kcal</strong></div>' +
        '</div>' +
        '<p style="font-size:13.5px;color:#6B7280;margin:14px 0 20px;"><strong>' + tx("Estimasi Durasi Kemasan:", "Estimated Pack Duration:") + '</strong> ' + dur + '</p>' +
        '<div class="dz-btns" style="margin-top:0;">' +
          '<a class="dz-btn dz-btn-dark" href="' + f.href + '">' + tx("Buka Spesifikasi Produk", "Open Product Details") + '</a>' +
          '<a class="dz-btn dz-btn-line" href="' + D.waUrl(tx("Halo DAZZLE Indonesia, saya ingin berkonsultasi mengenai " + f.nameId + " untuk hewan saya (" + state.homeWt + " kg).", "Hello DAZZLE Indonesia, I would like guidance on " + f.nameEn + " for my " + state.homeWt + " kg pet.")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
        '</div>';
    }

    var sel = document.getElementById("hm-sku");
    var wt  = document.getElementById("hm-wt");
    if (sel) {
      sel.value = state.homeSku;
      sel.addEventListener("change", function () { state.homeSku = sel.value; updateFinder(); });
    }
    if (wt) {
      wt.addEventListener("input", function () {
        var v = parseFloat(wt.value);
        if (!isNaN(v) && v >= 0.4) { state.homeWt = v; updateFinder(); }
      });
    }
    updateFinder();
  }

  function renderBrandStoryPages(mount, route) {
    var D = window.DZC, tx = D.tx;
    var origHtml = origParagraphsHtml(route, 6);

    if (route === "ceo-message.html") {
      mount.innerHTML =
        '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Pesan CEO", "CEO Message") + '</span>' +
            '<h1 class="dz-h1">' + tx("Janji Kejujuran Nutrisi di Setiap Mangkuk Hewan Kesayangan Anda", "A Promise of Honest Nutrition in Every Bowl You Serve") + '</h1>' +
            '<p class="dz-lead">' + tx("Anjing dan kucing tidak dapat memilih sendiri makanannya atau mengeluh ketika bahan pakan teroksidasi. Karena itu, tanggung jawab terbesar kami adalah memastikan setiap bahan baku yang masuk ke fasilitas bersih, terukur, dan mudah dicerna.", "Dogs and cats cannot inspect ingredient labels or speak up when a diet is poorly digested. Our foremost responsibility is ensuring every ingredient entering our cleanroom line is fresh, traceable, and genuinely bioavailable.") + '</p>' +
            (origHtml || '<p class="dz-p">' + tx("Melalui kemitraan resmi bersama PT. SISTAR Indonesia dan sisPet Inc., DAZZLE menghadirkan kualitas pasar domestik Korea Selatan langsung ke rumah pemilik hewan di Indonesia dengan transparansi data nutrisi penuh serta dukungan kemasan uji coba 70g dan 40g.", "In official partnership with PT. SISTAR Indonesia and sisPet Inc., DAZZLE delivers domestic South Korean cleanroom quality directly to Indonesian pet households, backed by full nutritional transparency and accessible 70g and 40g trial packs.") + '</p>') +
          '</div>' +
          D.fig("ceo_hero", "DAZZLE CEO Stewardship") +
        '</div></div></section>' +
        '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
          D.fig("ceo_sec1", "DAZZLE Quality Commitment") +
          '<div>' +
            '<span class="dz-kicker">' + tx("Komitmen Jangka Panjang", "Our Enduring Commitment") + '</span>' +
            '<h2 class="dz-h2">' + tx("Tiga Prinsip yang Menjaga Kepercayaan Keluarga Pemilik Hewan", "Three Principles Guiding Every Batch of DAZZLE") + '</h2>' +
            '<ul class="dz-list">' +
              '<li><strong>1. ' + tx("Kemurnian Tanpa Kompromi:", "Uncompromising Raw Purity:") + '</strong> ' + tx("Formulasi Bebas Babi, tanpa pengawet sintetis BHA/BHT, tanpa pewarna buatan, dan seleksi bahan rendah abu.", "Pork-Free formulation, no synthetic BHA/BHT preservatives, no artificial dyes, and strict low-ash ingredient gates.") + '</li>' +
              '<li><strong>2. ' + tx("Pembuktian Terbuka di Rumah:", "Honest Home Verification:") + '</strong> ' + tx("Menyediakan sachet 70g &amp; 40g agar pemilik dapat membuktikan sendiri kelezatan dan kualitas feses hewan kesayangannya.", "Providing 70g &amp; 40g single-meal sachets so pet parents can verify appetite and stool quality firsthand.") + '</li>' +
              '<li><strong>3. ' + tx("Kesegaran hingga Tangan Konsumen:", "Freshness to the Final Scoop:") + '</strong> ' + tx("Pengiriman batch segar terjadwal dari Korea dalam perlindungan kemasan kedap NO AIR-HOLE.", "Scheduled fresh-batch dispatches from South Korea sealed inside NO AIR-HOLE tropical barrier packaging.") + '</li>' +
            '</ul>' +
          '</div>' +
        '</div></div></section>';
      return;
    }

    if (route === "vision-mission.html") {
      mount.innerHTML =
        '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Visi &amp; Misi DAZZLE", "Vision &amp; Mission") + '</span>' +
            '<h1 class="dz-h1">' + tx("Menjadikan Nutrisi Fungsional Bersih sebagai Standar Harian Hewan Kesayangan di Asia", "Making Clean Functional Nutrition the Everyday Standard for Companion Animals Across Asia") + '</h1>' +
            '<p class="dz-lead">' + tx("Visi DAZZLE adalah memperpanjang masa hidup sehat anjing dan kucing melalui nutrisi preventif harian yang merawat pencernaan, sendi, saluran kemih, mata, dan pernapasan sebelum keluhan muncul.", "DAZZLE's vision is to extend healthy, active years with our dogs and cats through preventive daily nutrition supporting gut, joint, urinary, ocular, and airway comfort.") + '</p>' +
            origHtml +
          '</div>' +
          D.fig("vis_hero", "DAZZLE Vision and Mission") +
        '</div></div></section>' +
        '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
          D.fig("vis_sec1", "DAZZLE Regional Stewardship") +
          '<div>' +
            '<span class="dz-kicker">' + tx("Misi Kualitas &amp; Transparansi", "Quality &amp; Stewardship Mission") + '</span>' +
            '<h2 class="dz-h2">' + tx("Menghubungkan Sains Gizi Korea dengan Kebutuhan Iklim &amp; Keluarga Indonesia", "Bridging Korean Nutritional Science with Tropical Indonesian Pet Homes") + '</h2>' +
            '<p class="dz-p">' + tx("Dikelola secara resmi di Indonesia oleh PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) dengan pengalaman lebih dari 20 tahun di bidang kesehatan hewan, kami memastikan pasokan resmi yang konsisten, edukasi porsi berbasis sains, serta dukungan konsultasi langsung bagi pemilik hewan maupun mitra klinik, salon, dan pet shop.", "Stewarded in Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) with over 20 years of pet-healthcare dedication, we ensure dependable authentic supply, science-based feeding guidance, and responsive care for both pet parents and partner clinics, salons, and boutiques.") + '</p>' +
            '<div class="dz-btns">' +
              '<a class="dz-btn dz-btn-dark" href="./shop.html">' + tx("Lihat Produk DAZZLE", "Explore DAZZLE Products") + '</a>' +
              '<a class="dz-btn dz-btn-line" href="./b2b-partnership.html">Partnership</a>' +
            '</div>' +
          '</div>' +
        '</div></div></section>';
      return;
    }

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Tentang DAZZLE Pet Food", "Brand Introduction") + '</span>' +
          '<h1 class="dz-h1">' + tx("Nutrisi Fungsional Korea yang Berfokus pada Perubahan Kesehatan Nyata", "Korean Functional Pet Nutrition Focused on Visible Everyday Wellbeing") + '</h1>' +
          '<p class="dz-lead">' + tx("DAZZLE dikembangkan di Korea Selatan untuk menjawab dua keluhan terbesar pemilik anjing dan kucing: hewan pemilih yang cepat bosan pada pakan kering biasa, serta sensitivitas pencernaan, kulit, sendi, kemih, dan noda air mata.", "DAZZLE was developed in South Korea to solve two everyday challenges faced by pet parents: fussy appetites tired of generic dry pellets, and recurring digestive, joint, urinary, airway, or tear-stain sensitivities.") + '</p>' +
          origHtml +
        '</div>' +
        D.fig("intro_hero", "About DAZZLE Pet Food") +
      '</div></div></section>' +
      '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
        D.fig("intro_sec1", "DAZZLE Functional Formulation") +
        '<div>' +
          '<span class="dz-kicker">' + tx("Pendekatan Formulasi", "Formulation Philosophy") + '</span>' +
          '<h2 class="dz-h2">' + tx("Keseimbangan Antara Kelezatan Alami, Daya Serap Seluler &amp; Kemasan Kedap Tropis", "Harmonizing Natural Umami Appeal, Cellular Digestibility &amp; Tropical Barrier Care") + '</h2>' +
          '<p class="dz-p">' + tx("Setiap produk DAZZLE dirancang spesifik menurut spesies dan anatomi rahang—mulai dari kibble mikro 5mm untuk anjing toy, kibble berpori dental 7mm dengan Propolis, kibble segitiga kucing 32% protein untuk kesehatan kemih FLUTD, hingga kubus lembut panggang lambat ≤18% tanpa gula tambahan.", "Every DAZZLE recipe is tailored to species physiology and jaw anatomy—from 5mm toy-breed micro-kibble and 7mm Propolis dental crunch to 32%-protein feline FLUTD triangles and slow-baked ≤18%-moisture zero-sugar soft cubes.") + '</p>' +
          '<div class="dz-btns">' +
            '<a class="dz-btn dz-btn-dark" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas Bahan", "Facility &amp; Ingredients") + '</a>' +
            '<a class="dz-btn dz-btn-line" href="./pet-food.html">' + tx("Sains Nutrisi", "Nutrition Science") + '</a>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';
  }

  function renderFacility(mount) {
    var D = window.DZC, tx = D.tx;
    var origFac = origParagraphsHtml("manufacturing-ingredients.html", 4);

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Fasilitas Ruang Bersih &amp; Kemurnian Bahan", "Cleanroom Facility &amp; Raw-Ingredient Purity") + '</span>' +
          '<h1 class="dz-h1">' + tx("Keamanan Pakan Dimulai dari Disiplin Ruang Bersih HACCP Korea &amp; Bukti Laboratorium", "Nutritional Safety Built on Korean Closed-Loop HACCP Discipline &amp; Monthly Lab Proof") + '</h1>' +
          '<p class="dz-lead">' + tx("Diproduksi di kompleks rekayasa pangan modern Korea Selatan berwarisan lebih dari 70 tahun yang memisahkan area bahan mentah dari jalur ekstrusi termal dan ruang pengemasan bertekanan udara bersih, didukung verifikasi Certificate of Analysis (COA) bulanan.", "Crafted inside a South Korean food-engineering complex backed by over 70 years of milling and nutritional heritage—physically isolating raw intake from thermal cooking and positive-pressure barrier packaging, verified by monthly accredited laboratory COAs.") + '</p>' +
          origFac +
        '</div>' +
        D.fig("fac_hero", "Korean Closed-Loop HACCP Cleanroom") +
      '</div></div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<div class="dz-split" style="margin-bottom:56px;">' +
          D.fig("fac_nir", "NIR Raw Material Screening") +
          '<div>' +
            '<span class="dz-kicker">' + tx("Seleksi Bahan Baku Masuk", "Inbound Raw-Material Gates") + '</span>' +
            '<h2 class="dz-h2">' + tx("Pemindaian Spektrometri NIR, Skrining Mikotoksin &amp; Standar Kesegaran Protein", "NIR Spectroscopy Screening, Mycotoxin Checks &amp; Protein Freshness Targets") + '</h2>' +
            '<p class="dz-p">' + tx("Sebelum masuk ke silo pencampuran, bahan baku hewani dan biji-bijian diperiksa menggunakan Near-Infrared (NIR) Spectrometer, uji kontaminasi mikotoksin, bilangan peroksida lemak (AV/POV), serta Volatile Basic Nitrogen (VBN). Nilai pada tabel di bawah merupakan target spesifikasi bahan baku standar produksi.", "Prior to batching, incoming proteins and grains undergo Near-Infrared (NIR) nutrient scanning, mycotoxin screening, lipid oxidation (AV/POV) checks, and Volatile Basic Nitrogen (VBN) freshness assays. Figures below reflect standard raw-material analytical targets.") + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="dz-table-box"><table class="dz-table">' +
          '<thead><tr><th>' + tx("Kelompok Bahan Baku", "Raw-Material Stream") + '</th><th>' + tx("Target Spesifikasi Analitik", "Analytical Target Benchmark") + '</th><th>' + tx("Manfaat bagi Anjing &amp; Kucing", "Benefit for Your Dog or Cat") + '</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>' + tx("Tepung Unggas Murni Korea", "Korean Low-Ash Poultry Meal") + '</strong></td><td class="dz-num">CP &gt; 63–67% · Ash &lt; 15% · 0% VBN Target</td><td>' + tx("Kadar abu tulang terkendali mendukung keseimbangan mineral ginjal/kemih dan daya cerna pepsin tinggi (&gt;85%).", "Controlled bone-ash supports renal/urinary mineral balance alongside a &gt;85% pepsin digestibility benchmark.") + '</td></tr>' +
            '<tr><td><strong>' + tx("Kompleks Asam Amino PROTAM", "Fermented PROTAM Amino Complex") + '</strong></td><td class="dz-num">CP &gt; 70% · L-Lysine &gt; 12% · Glutamate &gt; 7%</td><td>' + tx("Asam amino bebas hasil fermentasi untuk serapan cepat usus halus dan rasa gurih umami alami rendah garam.", "Fermentation-derived free L-amino acids for rapid small-intestinal uptake and low-sodium natural umami.") + '</td></tr>' +
            '<tr><td><strong>' + tx("Domba Australia &amp; Salmon Atlantik", "Australian Lamb &amp; Atlantic Salmon") + '</strong></td><td class="dz-num">Pork-Free · Rich in Marine EPA/DHA</td><td>' + tx("Sumber protein bersih bebas babi yang ramah bagi kulit sensitif serta merawat kelembutan dan kilau bulu.", "Pork-Free animal proteins rich in marine Omega-3 fatty acids nourishing skin barriers and coat luster.") + '</td></tr>' +
            '<tr><td><strong>' + tx("Beras Putih &amp; Peptida Terhidrolisis", "Gelatinized Rice &amp; Hydrolyzed Peptides") + '</strong></td><td class="dz-num">HTST Starch Cook · Low-kDa Peptides</td><td>' + tx("Pati beras matang mendukung feses padat, sementara pemecahan peptida pada lini Soft membantu menekan alergi IgE.", "Thoroughly gelatinized rice supports firm stools, while low-molecular peptides in Soft lines lower IgE reactivity.") + '</td></tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Rekayasa Proses Produksi", "4-Stage Cleanroom Process") + '</span>' +
        '<h2 class="dz-h2">' + tx("Memisahkan Pematangan Termal dari Infusi Minyak Vakum &amp; Pelapisan Probiotik", "Separating Thermal Cooking from Vacuum Oil Infusion &amp; Post-Cooling Probiotics") + '</h2>' +
        '<div class="dz-grid-2" style="margin-top:32px;">' +
          '<div class="dz-card"><div>' + (D.assets.fac_extrude ? '<div class="dz-card-media"><img src="' + D.assets.fac_extrude + '" data-dz-zoom="' + D.assets.fac_extrude + '" alt="Thermal Cooking" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("1. Ekstrusi HTST &amp; Panggang Lambat ≤18%", "1. Twin-Screw HTST &amp; ≤18% Slow Baking") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Kibble kering dimasak cepat (HTST) agar pati mudah dicerna tanpa merusak asam amino, sedangkan lini Soft dipanggang lembut dengan gliserin nabati tanpa tambahan gula.", "Dry kibbles cook rapidly under HTST for smooth starch digestion, while 2nd-Gen Soft cubes slow-bake gently with vegetable glycerin and no added sugar.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.fac_vacuum ? '<div class="dz-card-media"><img src="' + D.assets.fac_vacuum + '" data-dz-zoom="' + D.assets.fac_vacuum + '" alt="Rotary Vacuum Coating" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("2. Infusi Vakum 99,15% Lipid Hewani", "2. Rotary Vacuum 99.15% Lipid Infusion") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Perbedaan tekanan vakum menarik minyak hewani murni, EPA/DHA salmon, dan DAZZLE PREMIX meresap ke inti pori kibble.", "Controlled vacuum pressure draws pure animal lipids, marine EPA/DHA oils, and DAZZLE PREMIX deep into the porous kibble core.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.fac_postcool ? '<div class="dz-card-media"><img src="' + D.assets.fac_postcool + '" data-dz-zoom="' + D.assets.fac_postcool + '" alt="Post-Cooling Synbiotics" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("3. Pelapisan Sinbiotik Pasca-Pendinginan", "3. Post-Cooling Synbiotic Application") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Tiga galur probiotik dan mikronutrien sensitif panas baru dilapisi setelah kibble dingin ke suhu ruang terkontrol.", "Three probiotic strains and heat-sensitive micronutrients are evenly applied only after kibbles cool to safe ambient temperatures.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.fac_xray ? '<div class="dz-card-media"><img src="' + D.assets.fac_xray + '" data-dz-zoom="' + D.assets.fac_xray + '" alt="X-Ray and Seal Check" loading="lazy"></div>' : '') + '<h3 class="dz-h3">' + tx("4. Tokoferol Alami &amp; Inspeksi X-Ray", "4. Natural Tocopherols &amp; X-Ray Gate") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Distabilkan dengan Vitamin E tokoferol alami (tanpa BHA/BHT), lalu setiap kemasan melewati detektor logam, pemindai X-Ray, dan uji kerapatan segel.", "Stabilized with natural mixed tocopherols (no BHA/BHT), then verified through metal detection, X-Ray scanning, and seal-pressure checks.") + '</p></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Arsitektur Kemasan Iklim Tropis", "Tropical Packaging Physics") + '</span>' +
          '<h2 class="dz-h2">' + tx("Teknologi NO AIR-HOLE untuk Menghadapi Kelembapan 75–90% di Indonesia", "NO AIR-HOLE Barrier Packaging Built for Indonesia's 75–90% Humidity") + '</h2>' +
          '<div class="dz-tabs">' +
            '<button type="button" class="dz-tab" data-pk="trial">70g / 40g Trial</button>' +
            '<button type="button" class="dz-tab" data-pk="retail">1.50 Kg &amp; 800g (200g×4)</button>' +
            '<button type="button" class="dz-tab" data-pk="bulk">15.00 Kg Air-Valve</button>' +
          '</div>' +
          '<div id="fac-pack-out" class="dz-card"></div>' +
        '</div>' +
        D.fig("fac_noairhole", "4-Layer NO AIR-HOLE Tropical Barrier") +
      '</div></div></section>' +

      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        D.fig("fac_coa", "Accredited Monthly COA and Export Quarantine") +
        '<div>' +
          '<span class="dz-kicker">' + tx("Verifikasi Dokumen &amp; Ketertelusuran", "Test-and-Hold COA &amp; Quarantine") + '</span>' +
          '<h2 class="dz-h2">' + tx("Prinsip Test-and-Hold, Arsip Lot 24 Bulan &amp; Impor Resmi Batch Segar", "Test-and-Hold Release, 24-Month Lot Retention &amp; Fresh-Batch Import") + '</h2>' +
          '<p class="dz-p">' + tx("Setiap lot produksi melewati pemeriksaan parameter nutrisi dan keamanan mikrobiologi sebelum dilepas untuk ekspor, dengan sampel retensi disimpan selama 24 bulan. Pengapalan ke Indonesia dilengkapi COA bulanan laboratorium terakreditasi Korea, Sertifikat Kesehatan Veteriner MAFRA, Certificate of Free Sale (standar pasar domestik Korea), serta izin impor resmi PT. SISTAR Indonesia.", "Every lot passes moisture, nutrient, and microbiological release checks with reference samples retained for 24 months. Shipments to Indonesia carry monthly Korean accredited lab COAs, MAFRA Veterinary Health Certificates, domestic Korean Free-Sale certification (CFS), and official PT. SISTAR Indonesia import compliance.") + '</p>' +
        '</div>' +
      '</div></div></section>';

    function renderPackBox() {
      var info = {
        trial: [
          tx("Sachet Uji Coba 70g (Dry) &amp; 40g (Soft)", "70g (Dry) &amp; 40g (Soft) Single-Meal Trial Sachets"),
          tx("Dikemas film penghalang aluminium tanpa lubang udara untuk membuktikan respons nafsu makan dan kualitas feses dalam 48 jam di rumah sebelum membeli kemasan besar.", "Heat-sealed in high-barrier foil without pin-holes so pet parents can test first-bowl appetite and 48-hour stool quality at home before opening a full bag.")
        ],
        retail: [
          tx("Pouch 1,50 Kg Top-Zipper &amp; Boks Soft 800g (4 × 200g Kedap)", "1.50 Kg Top-Zipper Pouch &amp; 800g Soft Box (4 × 200g Inner Packs)"),
          tx("Pouch 1,50 Kg dilengkapi ritsleting kedap berulang, sedangkan varian Soft 800g dibagi menjadi 4 pouch aluminium @200g tersegel terpisah agar porsi yang belum dibuka tidak mengering di ruang AC atau lembap.", "The 1.50 Kg pouch features a heavy-duty resealable zipper, while the 800g Soft box divides into four sealed 200g inner foil packs so unopened portions stay pillowy fresh.")
        ],
        bulk: [
          tx("Sak Multi-Hewan 15,00 Kg dengan Katup Satu Arah (One-Way Valve)", "15.00 Kg Multi-Pet Sack with One-Way Degassing Valve"),
          tx("Menggantikan tusukan lubang jarum pada karung konvensional dengan katup satu arah presisi: udara internal dapat keluar saat penumpukan, namun udara lembap luar dan serangga tertahan.", "Replaces conventional bag pin-perforations with a coffee-grade one-way valve that vents internal air while blocking humid outside air and insects.")
        ]
      }[state.packTab];

      document.querySelectorAll("[data-pk]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-pk") === state.packTab);
      });
      var out = document.getElementById("fac-pack-out");
      if (out) out.innerHTML = '<h3 class="dz-h3">' + info[0] + '</h3><p class="dz-p" style="font-size:15px;">' + info[1] + '</p>';
    }

    mount.querySelectorAll("[data-pk]").forEach(function (b) {
      b.addEventListener("click", function () { state.packTab = b.getAttribute("data-pk"); renderPackBox(); });
    });
    renderPackBox();
  }

  function renderNutritionScience(mount) {
    var D = window.DZC, tx = D.tx;
    var origSci = origParagraphsHtml("pet-food.html", 3);

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Sains Nutrisi &amp; Bioavailabilitas", "Nutritional Biochemistry &amp; Bioavailability") + '</span>' +
          '<h1 class="dz-h1">' + tx("Bukan Sekadar Persentase di Label — Melainkan Seberapa Efisien Diserap Tubuh Hewan Anda", "Beyond Crude Label Percentages — Focusing on What Your Dog or Cat Actually Absorbs") + '</h1>' +
          '<p class="dz-lead">' + tx("Saluran pencernaan anjing dan kucing jauh lebih pendek dibanding manusia. Protein tinggi dari bahan berabu tulang berat yang sulit dicerna hanya menyisakan residu pembusukan amonia di kolon. DAZZLE merancang setiap formula berdasarkan fisiologi penyerapan vili usus halus dan kebutuhan organ target.", "Dogs and cats have a markedly shorter gastrointestinal tract than humans. Poorly digestible bone-heavy meals pass unabsorbed residue into the colon, fueling ammonia odor and loose stools. DAZZLE engineers every recipe around small-intestinal absorption and target-organ longevity.") + '</p>' +
          origSci +
        '</div>' +
        D.fig("sci_hero", "DAZZLE Nutritional Biochemistry") +
      '</div></div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<div class="dz-split" style="margin-bottom:84px;">' +
          D.fig("sci_pept1", "PEPT1 Small-Intestinal Absorption") +
          '<div>' +
            '<span class="dz-kicker">' + tx("01 · Penyerapan Peptida Usus Halus", "01 · Enterocyte PEPT1 Peptide Uptake") + '</span>' +
            '<h2 class="dz-h2">' + tx("Protein Rendah Abu &amp; Asam Amino Fermentasi PROTAM untuk Serapan Cepat", "Low-Ash Animal Proteins &amp; Fermented PROTAM Amino Acids for Rapid Uptake") + '</h2>' +
            '<p class="dz-p">' + tx("Kombinasi unggas murni Korea (target kesegaran 0% VBN), domba Australia, dan salmon Atlantik bersama asam amino bebas hasil fermentasi PROTAM (&gt;12% L-Lysine) mendukung penyerapan di- dan tri-peptida melalui transporter PEPT1 sebelum mencapai usus besar.", "Pairing clean Korean low-ash poultry (0% VBN freshness standard), Australian lamb, and Atlantic salmon with fermented PROTAM free amino acids (&gt;12% L-Lysine) supports efficient di- and tri-peptide transport across brush-border PEPT1 channels.") + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("02 · Neurobiologi Rasa Umami Rendah Garam", "02 · Low-Sodium T1R1/T1R3 Umami Palatability") + '</span>' +
            '<h2 class="dz-h2">' + tx("Mengatasi Kebosanan Makan dengan Infusi 99,15% Minyak Hewani DAZZLE PREMIX", "Overcoming Flavor Fatigue via 99.15% Animal-Oil DAZZLE PREMIX") + '</h2>' +
            '<p class="dz-p">' + tx("Berdasarkan analisis formulasi internal di Korea terhadap 14 produsen pakan, sekitar 71,4% menggunakan penyedap semprot permukaan generik yang serupa. DAZZLE menginfuskan 99,15% lipid hewani murni &amp; asam L-glutamat alami ke inti kibble untuk mengaktifkan reseptor umami T1R1/T1R3 sekaligus mendorong minum air secara sehat tanpa beban natrium berlebih.", "Internal Korean market formulation analysis across 14 manufacturers found roughly 71.4% rely on similar off-the-shelf surface palatants. DAZZLE vacuum-infuses 99.15% pure animal lipids and natural L-glutamic acid deep into the kibble to engage T1R1/T1R3 umami receptors and encourage healthy water intake without excess salt.") + '</p>' +
          '</div>' +
          D.fig("sci_umami", "Umami Taste Receptor and Hydration") +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<div class="dz-grid-2">' +
          '<div class="dz-card"><div>' + (D.assets.sci_gut ? '<div class="dz-card-media"><img src="' + D.assets.sci_gut + '" data-dz-zoom="' + D.assets.sci_gut + '" alt="Gut Butyrate Axis" loading="lazy"></div>' : '') + '<span class="dz-kicker">03 · Microbiome &amp; Joints</span><h3 class="dz-h3">' + tx("Fermentasi Butirat Sinbiotik 3 Galur &amp; Sendi Boswellia + MSM", "3-Strain Synbiotic Butyrate Axis &amp; Boswellia + MSM Joints") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Probiotik tahan asam memfermentasi serat prebiotik menjadi asam lemak rantai pendek (butirat) sumber energi sel epitel kolon, berdampingan dengan Boswellia serrata (modulasi 5-LOX) dan sulfur organik MSM bagi elastisitas tulang rawan.", "Acid-tolerant probiotics ferment prebiotic fibers into colonocyte-nourishing butyrate (SCFAs), paired with Boswellia serrata AKBA and organic sulfur MSM for daily articular cartilage resilience.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.sci_flutd ? '<div class="dz-card-media"><img src="' + D.assets.sci_flutd + '" data-dz-zoom="' + D.assets.sci_flutd + '" alt="Feline FLUTD Urinary Balance" loading="lazy"></div>' : '') + '<span class="dz-kicker">04 · Feline Urology &amp; Indoor Odor</span><h3 class="dz-h3">' + tx("Target pH Kemih Kucing 6,2–6,4 (FLUTD), Taurin &amp; Saponin Yucca 60%", "Feline Target Urinary pH 6.2–6.4 (FLUTD), Taurine &amp; 60% Yucca") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Asam amino sulfur dari 32% protein hewani dan kontrol magnesium/fosfor mendukung kelarutan mineral kemih bersama PAC Cranberry &amp; Taurin esensial, sementara Yucca 60% menekan pembentukan gas amonia di kotak pasir.", "Sulfur amino acids from 32% animal-rich protein and controlled minerals support struvite solubility alongside Cranberry PACs and Taurine, while 60% Yucca saponins temper litter-box ammonia.") + '</p></div></div>' +
        '</div>' +
        '<div class="dz-split" style="margin-top:64px;">' +
          D.fig("sci_softphyto", "Hydrolyzed Peptides and Korean Botanicals") +
          '<div>' +
            '<span class="dz-kicker">' + tx("05 · Imunologi Alergi &amp; Fitonutrien Korea (Soft Gen-2)", "05 · Low-kDa Peptides &amp; Korean Phyto-Actives (2nd-Gen Soft)") + '</span>' +
            '<h2 class="dz-h2">' + tx("Peptida Terhidrolisis Rendah IgE, Dandelion Barat &amp; Luteolin Buah Pir Korea", "Hydrolyzed Peptide IgE Comfort, Western Dandelion &amp; Korean Pear Luteolin") + '</h2>' +
            '<p class="dz-p">' + tx("Pada kedua formula Soft Hand-Cook (kelembapan ≤18% tanpa gula tambahan), protein hewani dipecah secara enzimatik menjadi peptida molekul rendah guna membantu meminimalkan ikatan silang alergi IgE—dipadukan Dandelion &amp; Asam Hialuronat untuk perawatan noda air mata porfirin, atau Luteolin Buah Pir Korea &amp; Vitamin U Kubis untuk kenyamanan mukosa trakea.", "Across both slow-baked Soft Hand-Cook recipes (≤18% moisture, no added sugar), proteins are enzymatically cleaved into low-molecular peptides to help reduce IgE dietary reactivity—paired with Western Dandelion &amp; Hyaluronic Acid for porphyrin tear care, or Korean Pear Luteolin &amp; Cabbage Vitamin U for delicate airways.") + '</p>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-grid-2">' +
        '<div class="dz-panel">' +
          '<span class="dz-kicker">' + tx("Kalkulator Energi Metabolik", "Metabolic RER / DER Calculator") + '</span>' +
          '<h3 class="dz-h3">' + tx("Estimasi Kalori &amp; Takaran Gram Harian", "Modeled Daily Calories &amp; Gram Portion") + '</h3>' +
          '<div class="dz-grid-2" style="gap:12px;margin-top:16px;">' +
            '<div class="dz-field"><label for="sc-cat">' + tx("Kategori Pakan", "Formula Category") + '</label><select id="sc-cat"><option value="cat">' + tx("Kucing (Cat FLUTD)", "Cat (FLUTD 32% CP)") + '</option><option value="dog">' + tx("Anjing Kibble Kering", "Dog Dry Kibble") + '</option><option value="soft">' + tx("Anjing Soft ≤18%", "Dog Soft ≤18%") + '</option></select></div>' +
            '<div class="dz-field"><label for="sc-wt">' + tx("Berat Badan (Kg)", "Body Weight (Kg)") + '</label><input type="number" id="sc-wt" min="0.5" max="65" step="0.2" value="' + state.sciWt + '"></div>' +
          '</div>' +
          '<div class="dz-field"><label for="sc-fac">' + tx("Tahap Usia &amp; Aktivitas", "Life Stage &amp; Activity") + '</label><select id="sc-fac"><option value="1.2">' + tx("1,2× · Kucing Steril Indoor / Senior Santai", "1.2× · Indoor Sterilized Cat / Calm Senior") + '</option><option value="1.5">' + tx("1,5× · Anjing Dewasa Rumahan", "1.5× · Indoor Adult Dog") + '</option><option value="1.7">' + tx("1,7× · Ras Toy Aktif", "1.7× · Active Toy Breed") + '</option><option value="2.2">' + tx("2,2× · Puppy / Kitten Pertumbuhan", "2.2× · Growing Puppy / Kitten") + '</option></select></div>' +
          '<div class="dz-res-grid" id="sc-calc-out"></div>' +
        '</div>' +
        '<div class="dz-panel">' +
          '<span class="dz-kicker">' + tx("Evaluasi Pencernaan di Rumah", "48-Hour Home Stool Guide") + '</span>' +
          '<h3 class="dz-h3">' + tx("Panduan 4 Tingkat Kualitas Feses Saat Menguji DAZZLE", "Interpreting Stool Firmness When Testing DAZZLE at Home") + '</h3>' +
          '<div class="dz-tabs" style="margin-top:16px;">' +
            '<button type="button" class="dz-tab" data-fc="g1">Grade 1.0</button>' +
            '<button type="button" class="dz-tab" data-fc="g2">Grade 2.0–2.5 (Ideal)</button>' +
            '<button type="button" class="dz-tab" data-fc="g3">Grade 3.0–3.5</button>' +
            '<button type="button" class="dz-tab" data-fc="g4">Grade 4.0+</button>' +
          '</div>' +
          '<div id="sc-fecal-out" style="background:#FAFAFA;border:1px solid #E5E7EB;border-radius:14px;padding:22px;"></div>' +
        '</div>' +
      '</div></div></section>';

    function updSciCalc() {
      var me = (state.sciCat === "cat") ? 3378 : ((state.sciCat === "soft") ? 2950 : (state.sciWt <= 8 ? 3428 : 3360));
      var r = D.calc(state.sciWt, state.sciFac, me, 1);
      var out = document.getElementById("sc-calc-out");
      if (out) {
        out.innerHTML =
          '<div class="dz-res-item"><small>RER (70×BW^0.75)</small><strong>~' + r.rer + ' kcal</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Estimasi Porsi / Hari", "Modeled Daily Grams") + '</small><strong>~' + r.gramsOne + ' g</strong></div>';
      }
    }
    function updFecal() {
      var map = {
        g1: [tx("Terlalu Keras &amp; Kering", "Overly Hard Pellets"), tx("Umumnya terkait kurangnya asupan air minum atau kadar abu tulang tinggi pada pakan lama. Sediakan air bersih segar setiap saat.", "Typically linked to low water intake or high bone-ash diets. Keep fresh water accessible beside meals.")],
        g2: [tx("Zona Target Ideal DAZZLE (Padat &amp; Mudah Diserok)", "Optimal Target Zone (Firm, Segmented &amp; Low-Odor)"), tx("Berbentuk silinder padat namun lentur, mudah diangkat dari lantai atau pasir kucing tanpa bekas lengket, dan minim bau amonia—mencerminkan daya cerna tinggi serta fermentasi Sinbiotik + Yucca 60%.", "Firm, well-formed logs that pick up cleanly from pads or cat litter with minimal ammonia odor—reflecting high protein digestibility, 3-Strain Synbiotics, and 60% Yucca.")],
        g3: [tx("Agak Lembap (Fase Adaptasi Awal)", "Moist Logs (Transition Window)"), tx("Sering muncul pada hari ke-1 hingga ke-4 bila pergantian pakan dilakukan terlalu cepat. Terapkan pencampuran bertahap 7 hari (25% → 50% → 75% → 100%).", "Common during days 1–4 if switching brands abruptly. Follow a gradual 7-day blend (25% → 50% → 75% → 100%).")],
        g4: [tx("Tidak Berbentuk / Encer", "Unformed Stool"), tx("Perlambat rasio transisi kembali ke 25% DAZZLE; apabila berlangsung lebih dari 48 jam disertai lesu, konsultasikan dengan dokter hewan.", "Step back to a gentle 25% transition blend, and consult your veterinarian if loose stools persist beyond 48 hours.")]
      }[state.fecalKey];
      document.querySelectorAll("[data-fc]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-fc") === state.fecalKey); });
      var out = document.getElementById("sc-fecal-out");
      if (out) out.innerHTML = '<strong style="display:block;font-size:16.5px;margin-bottom:8px;color:#111827;">' + map[0] + '</strong><p class="dz-p" style="font-size:14.5px;">' + map[1] + '</p>';
    }

    var cEl = document.getElementById("sc-cat"), wEl = document.getElementById("sc-wt"), fEl = document.getElementById("sc-fac");
    if (cEl) { cEl.value = state.sciCat; cEl.addEventListener("change", function () { state.sciCat = cEl.value; updSciCalc(); }); }
    if (wEl) { wEl.addEventListener("input", function () { var v = parseFloat(wEl.value); if (!isNaN(v) && v >= 0.4) { state.sciWt = v; updSciCalc(); } }); }
    if (fEl) { fEl.value = String(state.sciFac); fEl.addEventListener("change", function () { state.sciFac = parseFloat(fEl.value) || 1.2; updSciCalc(); }); }
    mount.querySelectorAll("[data-fc]").forEach(function (b) { b.addEventListener("click", function () { state.fecalKey = b.getAttribute("data-fc"); updFecal(); }); });
    updSciCalc(); updFecal();
  }

  function renderReviews(mount) {
    var D = window.DZC, tx = D.tx;
    var REVS = [
      { c: "kr", region: "Korea Selatan · Blog Pemilik Ras Kecil", regionEn: "South Korea · Small-Breed Owner Blogs", titleId: "Kibble 5mm Seenak Camilan untuk Anjing Kecil Pemilih Makan", titleEn: "Treat-Like 5mm Kibble for Picky Toy Dogs", bodyId: "Ulasan blog pemilik ras kecil di Korea (terindeks PandaRank) menyoroti butiran mungil 5mm Small Breed Lamb & Rice yang langsung dilahap anjing pemilih, tidak berbau tengik, dan nyaman bagi pencernaan sensitif.", bodyEn: "Korean toy-breed owner blog reviews (indexed on PandaRank) highlight how fussy indoor dogs eagerly clear the petite 5mm Lamb & Rice kibble with comfortable digestion and clean aroma.", ref: "PandaRank KR Blog Index", url: "https://dazzlepetfood.com/ko/product/%eb%8c%80%ec%a6%90-%ec%82%ac%eb%a3%8c-%ec%96%91%ea%b3%a0%ea%b8%b0-%ec%8c%80-%ec%86%8c%ed%98%95%EA%B2%AC%EC%9A%A9/" },
      { c: "kr", region: "Korea Selatan · Butik FDM, RS Hewan & Pet Spa", regionEn: "South Korea · FDM Specialty Mall, Vet Hospitals & Spas", titleId: "Terpilih sebagai MD Recommended Pick & Digunakan di Jaringan Klinik/Spa", titleEn: "Featured as MD Recommended Pick & Supplied to Korean Vet Clinics/Spas", bodyId: "Di pusat belanja khusus hewan Familia de Mascotas (FDM Korea), DAZZLE ditampilkan pada kategori MD Recommended berkat kombinasi probiotik, nutrisi sendi, dan palatabilitas tinggi—selaras dengan penggunaannya di rumah sakit hewan, sekolah pelatihan, dan pet spa Korea.", bodyEn: "On Korean specialty pet mall Familia de Mascotas (FDM), DAZZLE appears under MD Recommended Picks for its probiotics, joint support, and palatability—reflecting adoption across Korean animal hospitals, training schools, and pet spas.", ref: "Familia de Mascotas Korea", url: "https://familiademascotas.co.kr/" },
      { c: "kr", region: "Korea Selatan · Komunitas MeongNyangBogam", regionEn: "South Korea · MeongNyangBogam Puppy Community", titleId: "Mudah Dilunakkan Air Hangat untuk Puppy & Panduan Jujur Noda Mata", titleEn: "Easy Warm-Water Puppy Rehydration & Candid Tear-Sensitivity Guidance", bodyId: "Pemilik Maltipoo & Pomeranian usia 2–3 bulan berbagi bahwa kibble berpori 5mm cepat melunak dalam air hangat suam-suam kuku (40–45°C). Bila anjing putih memiliki riwayat alergi protein utuh atau noda mata membandel, beralih ke DAZZLE Soft Tear Stains berbahan peptida terhidrolisis sangat disarankan.", bodyEn: "Owners of 2–3 month Maltipoo and Pomeranian puppies note how smoothly the porous 5mm kibble softens in lukewarm water (40–45°C). For white dogs sensitive to intact proteins, stepping up to hydrolyzed DAZZLE Soft Tear Stains is recommended.", ref: "MeongNyangBogam (mongseng.io)", url: "https://www.mongseng.io/" },
      { c: "vn", region: "Vietnam · Shopee Official Store (Rating 5,0)", regionEn: "Vietnam · Shopee Official Store (5.0 Rating)", titleId: "Rating 5,0 Bintang pada 9 SKU Toko Resmi Shopee Vietnam", titleEn: "5.0-Star Product Ratings Across 9 Official Shopee Vietnam SKUs", bodyId: "Di toko resmi Shopee Vietnam (shopee.vn/dazzlepetfood), kesembilan SKU aktif—mulai dari sachet uji coba 70g Dog & Cat, sachet 40g Soft Tear Stains & Bronchi, hingga kemasan 800g, 1,5kg, dan 15kg—mencatatkan rating 5,0 bintang.", bodyEn: "On Shopee Vietnam's official store (shopee.vn/dazzlepetfood), all nine listed SKUs—from 70g and 40g trial sachets to 800g soft boxes, 1.5kg pouches, and 15kg sacks—hold 5.0-star product ratings.", ref: "Shopee Vietnam Official", url: "https://shopee.vn/dazzlepetfood" },
      { c: "vn", region: "Vietnam · Budaya Uji Coba Sachet 70g", regionEn: "Vietnam · Risk-Free 70g Trial Culture", titleId: "Coba Sachet 70g Terlebih Dahulu Sebelum Membuka Kemasan 1,50 Kg", titleEn: "Test the 70g Sachet First Before Unsealing the 1.50 Kg Main Bag", bodyId: "Pemilik kucing dan anjing di Ho Chi Minh City menyukai pendekatan transparan DAZZLE: menguji sachet 70g terlebih dahulu untuk memastikan hewan lahap dan feses padat sebelum membuka segel kemasan utama.", bodyEn: "Pet parents across Vietnam appreciate DAZZLE's transparent trial habit: testing a single-meal 70g sachet first to confirm bowl enthusiasm and stool quality before opening the 1.5kg pouch.", ref: "DAZZLE Vietnam Regional", url: "https://dazzlepetfood.com/vi/product/hat-dazzle-cho-cho-vi-cuu-va-gao/" },
      { c: "my", region: "Malaysia, Thailand & Indonesia · Jaringan Resmi 5 Negara", regionEn: "Malaysia, Thailand & Indonesia · 5-Country Regional Network", titleId: "Dipercaya Importir Mapan Malaysia (Sejak 1979) & Resmi di Indonesia via PT. SISTAR", titleEn: "Represented by Veteran Malaysian Importer (Est. 1979) & PT. SISTAR Indonesia", bodyId: "Di Malaysia, DAZZLE ditangani oleh Agritech Enterprise Sdn. Bhd. (berdiri 1979 di Selangor dengan ratusan pengapalan nutrisi hewan Korea), berdampingan dengan hub Bangkok dan PT. SISTAR Indonesia di Bandung.", bodyEn: "Represented in Malaysia by Agritech Enterprise Sdn. Bhd. (established 1979 in Selangor), alongside Bangkok's hub and official Indonesian stewardship by PT. SISTAR Indonesia in Bandung.", ref: "Official Regional Directory", url: "https://dazzlepetfood.com/contact-us/" }
    ];

    var QAS = [
      [tx("Bagaimana cara terbaik memperkenalkan DAZZLE pada anjing atau kucing yang sangat pemilih?", "What is the best way to introduce DAZZLE to a very picky dog or cat?"), tx("Mulailah dengan sachet 70g (Dry) atau 40g (Soft) menggunakan Uji Dua Mangkuk: letakkan sedikit pakan lama di satu sisi dan DAZZLE di sisi sebelahnya agar hewan mengenali aroma alami 99,15% DAZZLE PREMIX tanpa paksaan. Setelah lahap, campurkan bertahap selama 7 hari (25% → 50% → 75% → 100%).", "Begin with a 70g dry or 40g soft trial pack using a calm Two-Bowl introduction so your pet smells the 99.15% animal-oil DAZZLE PREMIX freely. Once accepted, blend gradually over 7 days (25% → 50% → 75% → 100%).")],
      [tx("Apakah pakan kucing dan anjing DAZZLE bebas dari bahan babi (Pork-Free)?", "Are DAZZLE dog and cat formulas free from porcine ingredients (Pork-Free)?"), tx("Ya. Seluruh 5 formula DAZZLE dirancang tanpa daging babi, lemak babi (lard), maupun penyedap porcine digest—hanya menggunakan unggas murni Korea, domba Australia, dan salmon Atlantik.", "Yes. All 5 DAZZLE formulas are crafted without pork meal, lard, or porcine digest—relying strictly on clean Korean poultry, Australian lamb, and Atlantic salmon.")],
      [tx("Kapan sebaiknya memilih Soft Tear Stains dibanding kibble kering Small Breed 5mm?", "When should I choose Soft Tear Stains over Small Breed 5mm dry kibble?"), tx("Untuk perawatan harian anjing kecil tanpa riwayat alergi berat, Small Breed 5mm sudah sangat ideal. Namun bagi anjing berbulu putih dengan noda air mata porfirin membandel, garuk telinga/wajah, atau anjing senior bergigi rapuh, pilih Soft Tear Stains (100% penuh atau campuran topper 50:50).", "For everyday maintenance, Small Breed 5mm is ideal. For white-coated dogs with stubborn reddish-brown tear streaks, facial itching, or fragile senior teeth, choose Soft Tear Stains either as a complete meal or a 50:50 topper.")]
    ];

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Ulasan Konsumen Asia &amp; Video Resmi", "Asian Consumer Proof &amp; Official Videos") + '</span>' +
          '<h1 class="dz-h1">' + tx("Pengalaman Nyata Pemilik Anjing &amp; Kucing di Korea, Vietnam, Malaysia, dan Indonesia", "Real Experiences from Dog &amp; Cat Parents Across Korea, Vietnam, Malaysia &amp; Indonesia") + '</h1>' +
          '<p class="dz-lead">' + tx("Kepercayaan tumbuh dari bukti nyata di mangkuk makan. Jelajahi rangkuman catatan blog komunitas Korea, ulasan toko resmi Shopee Vietnam, serta tonton ketiga video resmi dan komparasi pakan kering Korea di bawah ini.", "Confidence comes from real results at the bowl. Explore documented South Korean pet-blog notes, official Vietnamese marketplace ratings, and all three brand and comparison videos below.") + '</p>' +
        '</div>' +
        D.fig("rev_hero", "70g Home Trial Experience") +
      '</div></div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<div class="dz-tabs">' +
          '<button type="button" class="dz-tab" data-rv="all">' + tx("Semua Negara", "All Countries") + '</button>' +
          '<button type="button" class="dz-tab" data-rv="kr">Korea</button>' +
          '<button type="button" class="dz-tab" data-rv="vn">Vietnam</button>' +
          '<button type="button" class="dz-tab" data-rv="my">Malaysia &amp; Indonesia</button>' +
        '</div>' +
        '<div class="dz-grid-2" id="rv-cards"></div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Galeri Video", "Official &amp; Benchmark Videos") + '</span>' +
        '<h2 class="dz-h2">' + tx("Tiga Video Referensi DAZZLE", "Watch Official Brand Film, Texture Shorts &amp; Korean Dry-Food Comparison") + '</h2>' +
        '<div class="dz-grid-3" style="margin-top:28px;">' +
          '<div class="dz-video"><div class="dz-video-16x9"><iframe src="' + D.cfg.vidMain + '" title="DAZZLE Brand Film" loading="lazy" allowfullscreen></iframe></div></div>' +
          '<div class="dz-video"><div class="dz-video-16x9"><iframe src="' + D.cfg.vidShorts + '" title="DAZZLE Official Shorts" loading="lazy" allowfullscreen></iframe></div></div>' +
          '<div class="dz-video"><div class="dz-video-16x9"><iframe src="' + D.cfg.vidCompare + '" title="Korean Dry Dog Food Comparison" loading="lazy" allowfullscreen></iframe></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Tanya Jawab Pemilik Hewan", "Frequently Asked Questions") + '</span>' +
        '<h2 class="dz-h2">' + tx("Pertanyaan yang Sering Diajukan Sebelum Mencoba DAZZLE", "Candid Answers for Discerning Pet Parents") + '</h2>' +
        '<div style="max-width:860px;margin-top:26px;">' +
          QAS.map(function (q, i) {
            return '<div class="dz-qa' + (i === 0 ? ' is-open' : '') + '"><button type="button" class="dz-qa-btn"><span>' + q[0] + '</span><span>' + (i === 0 ? '−' : '+') + '</span></button><div class="dz-qa-body">' + q[1] + '</div></div>';
          }).join("") +
        '</div>' +
      '</div></section>';

    function drawRevCards() {
      var list = REVS.filter(function (r) { return state.revFilter === "all" || r.c === state.revFilter; });
      document.querySelectorAll("[data-rv]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-rv") === state.revFilter); });
      var box = document.getElementById("rv-cards");
      if (box) {
        box.innerHTML = list.map(function (r) {
          return (
            '<article class="dz-card">' +
              '<div><span class="dz-kicker">' + tx(r.region, r.regionEn) + '</span><h3 class="dz-h3">' + tx(r.titleId, r.titleEn) + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx(r.bodyId, r.bodyEn) + '</p></div>' +
              '<div style="margin-top:18px;padding-top:14px;border-top:1px solid #F3F4F6;display:flex;justify-content:space-between;font-size:13px;color:#6B7280;"><span>' + r.ref + '</span><a href="' + r.url + '" target="_blank" rel="noopener" style="color:#0284C7;font-weight:600;text-decoration:none;">' + tx("Lihat Sumber", "View Source") + '</a></div>' +
            '</article>'
          );
        }).join("");
      }
    }

    mount.querySelectorAll("[data-rv]").forEach(function (b) { b.addEventListener("click", function () { state.revFilter = b.getAttribute("data-rv"); drawRevCards(); }); });
    mount.querySelectorAll(".dz-qa-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qa = btn.parentElement;
        var op = qa.classList.toggle("is-open");
        btn.lastElementChild.textContent = op ? "−" : "+";
      });
    });
    drawRevCards();
  }

  function renderPartnershipOrContact(mount, isContactOnly) {
    var D = window.DZC, tx = D.tx;
    if (!state.formTopic) {
      state.formMode  = isContactOnly ? "parent" : "partner";
      state.formTopic = isContactOnly ? "Rekomendasi Varian & Porsi Harian" : "Daftar Harga Grosir Tertutup & Sampel 70g";
    }

    var partnerUpperHtml = isContactOnly ? '' : (
      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Empat Jalur Kemitraan Resmi", "Four Authorized Partner Channels") + '</span>' +
        '<h2 class="dz-h2">' + tx("Proteksi Margin Sehat, Konversi Sachet 70g &amp; Pasokan Batch Segar Korea", "Protected Retail Margins, 70g Trial Conversion &amp; Scheduled Fresh Korean Batches") + '</h2>' +
        '<p class="dz-lead">' + tx("Karena situs ini dibaca langsung oleh pemilik hewan, struktur diskon grosir tidak diobral terbuka demi menjaga margin Pet Shop, Klinik Dokter Hewan, Salon Grooming, dan Sub-Distributor Regional dari perang harga online.", "Because pet parents read this portal directly, wholesale discount tiers are shared confidentially with verified partners—protecting brick-and-mortar shops, clinics, salons, and regional distributors from online price wars.") + '</p>' +
        '<div class="dz-grid-2" style="margin-top:32px;">' +
          '<div class="dz-card"><div>' + (D.assets.part_retail ? '<div class="dz-card-media"><img src="' + D.assets.part_retail + '" data-dz-zoom="' + D.assets.part_retail + '" alt="Pet Shop Trial Conversion" loading="lazy"></div>' : '') + '<span class="dz-kicker">01 · Pet Shop &amp; Boutique</span><h3 class="dz-h3">' + tx("Konversi Meja Kasir Sachet 70g×150 &amp; 40g", "Countertop 70g×150 &amp; 40g Trial Conversion") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Memudahkan pemilik hewan pemilih mencoba 1 porsi lebih dulu, lalu kembali membeli kemasan rutin 1,50 Kg Zipper dan Soft 800g di toko Anda.", "Eases hesitation for owners of picky pets with a single-meal trial, converting first-time triers into repeat 1.50 Kg and 800g box customers.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.part_vet ? '<div class="dz-card-media"><img src="' + D.assets.part_vet + '" data-dz-zoom="' + D.assets.part_vet + '" alt="Veterinary Clinic Nutrition" loading="lazy"></div>' : '') + '<span class="dz-kicker">02 · Klinik &amp; RS Hewan</span><h3 class="dz-h3">' + tx("Nutrisi Fungsional Pasca-Konsultasi Dokter Hewan", "Condition-Targeted Clinical Nutrition Shelf") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Pendamping nutrisi harian terarah untuk kasus kemih kucing FLUTD (target pH 6,2–6,4 &amp; Bebas Babi), noda mata alergi IgE, serta trakea sensitif.", "Trusted daily diets supporting feline FLUTD urinary balance (Pork-Free), hydrolyzed low-kDa tear-stain care, and sensitive senior airways.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.part_salon ? '<div class="dz-card-media"><img src="' + D.assets.part_salon + '" data-dz-zoom="' + D.assets.part_salon + '" alt="Salon and Breeder Bulk" loading="lazy"></div>' : '') + '<span class="dz-kicker">03 · Salon Grooming, Hotel &amp; Breeder</span><h3 class="dz-h3">' + tx("Perawatan Bulu Putih &amp; Sak Katup 15,00 Kg", "White-Coat Salon Care &amp; 15.00 Kg Air-Valve Sacks") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Rekomendasi alami Soft Tear Stains bagi klien grooming anjing putih, serta efisiensi sak 15,00 Kg berkatup satu arah untuk cattery dan kennel.", "Natural Soft Tear Stains upsell for white-coat grooming clients, plus economical 15.00 Kg one-way valve sacks for catteries and boarding hotels.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (D.assets.part_supply ? '<div class="dz-card-media"><img src="' + D.assets.part_supply + '" data-dz-zoom="' + D.assets.part_supply + '" alt="Fresh Batch Supply" loading="lazy"></div>' : '') + '<span class="dz-kicker">04 · Sub-Distributor Regional &amp; RPF</span><h3 class="dz-h3">' + tx("Alokasi Palet Campuran, 20ft FCL &amp; Batch Segar RPF", "Mixed Pallets, 20ft FCL &amp; Fresh-Batch RPF Scheduling") + '</h3><p class="dz-p" style="font-size:14.8px;">' + tx("Perencanaan kuartalan Rolling Procurement Forecast (RPF) membantu mitra menerima batch produksi segar dari Korea dengan sisa masa simpan optimal.", "Quarterly Rolling Procurement Forecast (RPF) planning gives regional distributors priority on freshly extruded Korean batches.") + '</p></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Simulasi Perencanaan Mitra (Model Ilustrasi)", "Partner Planning Simulators (Illustrative Models)") + '</span>' +
        '<h2 class="dz-h2">' + tx("Estimasi Konversi Karton Trial 70g×150 &amp; Muatan Palet Grosir", "Estimate 70g×150 Trial Conversion &amp; Mixed-Pallet Tonnage") + '</h2>' +
        '<div class="dz-grid-2" style="margin-top:28px;">' +
          '<div class="dz-panel">' +
            '<h3 class="dz-h3">' + tx("1. Simulator Konversi Sachet 70g×150", "1. 70g×150 Trial-to-Pouch Simulator") + '</h3>' +
            '<div class="dz-grid-2" style="gap:12px;margin-top:14px;">' +
              '<div class="dz-field"><label for="sm-ctn">' + tx("Jumlah Karton (150 pcs/ktn)", "Trial Cartons (150 pcs)") + '</label><input type="number" id="sm-ctn" min="1" max="50" value="' + state.simCartons + '"></div>' +
              '<div class="dz-field"><label for="sm-cnv">' + tx("Asumsi Konversi (%)", "Assumed Conversion (%)") + '</label><select id="sm-cnv"><option value="25">25%</option><option value="35">35%</option><option value="50">50%</option></select></div>' +
            '</div>' +
            '<div class="dz-res-grid" id="sm-trial-out"></div>' +
          '</div>' +
          '<div class="dz-panel">' +
            '<h3 class="dz-h3">' + tx("2. Perencana Palet Campuran &amp; 20ft FCL", "2. Mixed-Pallet &amp; 20ft FCL Planner") + '</h3>' +
            '<div class="dz-field" style="margin-top:14px;"><label for="sm-pal">' + tx("Jumlah Palet (1 – 10 Palet = 1 × 20ft FCL)", "Pallet Count (1 – 10 Pallets = 1 × 20ft FCL)") + '</label><input type="range" id="sm-pal" min="1" max="10" value="' + state.simPallets + '"></div>' +
            '<div class="dz-res-grid" id="sm-fcl-out"></div>' +
          '</div>' +
        '</div>' +
      '</div></section>'
    );

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + (isContactOnly ? tx("Kontak &amp; Konsultasi Resmi", "Official Care &amp; Contact Desk") : "Official Partnership Program") + '</span>' +
          '<h1 class="dz-h1">' + (isContactOnly ? tx("Konsultasi Nutrisi Pemilik Hewan &amp; Meja Kontak Resmi PT. SISTAR Indonesia", "Personal Nutrition Care for Pet Parents &amp; Official Partnership Desk") : tx("Kemitraan Resmi DAZZLE Indonesia Bersama PT. SISTAR Indonesia", "Grow Your Pet Business with Official DAZZLE Indonesia Partnership")) + '</h1>' +
          '<p class="dz-lead">' + (isContactOnly ? tx("Hubungi tim kami di Bandung untuk konsultasi pemilihan varian, takaran porsi harian, pemesanan sachet uji coba 70g/40g, maupun pengajuan kemitraan resmi.", "Reach our Bandung team for formula recommendations, daily portioning help, 70g/40g trial pack availability, or official business partnership inquiries.") : tx("Program kemitraan terstruktur bagi Pet Shop, Klinik Dokter Hewan, Salon Grooming, Breeder, dan Sub-Distributor di seluruh Indonesia dengan perlindungan margin dan keaslian batch Korea.", "Structured commercial partnership for Indonesian Pet Shops, Veterinary Clinics, Grooming Salons, Breeders, and Regional Distributors backed by margin discipline and fresh Korean batches.")) + '</p>' +
        '</div>' +
        D.fig(isContactOnly ? "cnt_hero" : "part_hero", "PT. SISTAR Indonesia Official Desk") +
      '</div></div></section>' +

      partnerUpperHtml +

      '<section class="dz-sec' + (isContactOnly ? ' is-alt' : '') + '"><div class="dz-wrap"><div class="dz-split" style="align-items:start;">' +
        '<div class="dz-card">' +
          '<div>' +
            '<span class="dz-kicker">' + tx("Direktori Resmi Indonesia", "Official Indonesia Principal") + '</span>' +
            '<h3 class="dz-h3">PT. SISTAR Indonesia</h3>' +
            '<p class="dz-p" style="font-size:14.8px;">sisPet Inc., *sc- sistar company<br>' + D.cfg.address + '</p>' +
            '<ul class="dz-list">' +
              '<li><strong>WhatsApp 1:</strong> <a href="' + D.waUrl("Halo PT. SISTAR Indonesia (DAZZLE)") + '" target="_blank" rel="noopener" style="color:#15803D;text-decoration:none;font-weight:700;">' + D.cfg.waMainDisplay + '</a></li>' +
              '<li><strong>WhatsApp 2:</strong> <a href="' + D.waUrl("Halo DAZZLE Indonesia", true) + '" target="_blank" rel="noopener" style="color:#15803D;text-decoration:none;font-weight:700;">' + D.cfg.waSubDisplay + '</a></li>' +
              '<li><strong>Email:</strong> <a href="mailto:' + D.cfg.email + '" style="color:#0284C7;text-decoration:none;font-weight:600;">' + D.cfg.email + '</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +

        '<div class="dz-panel">' +
          '<div class="dz-tabs">' +
            '<button type="button" class="dz-tab" data-fm="parent">' + tx("Pemilik Hewan (Konsumen)", "Pet Parent (Consumer)") + '</button>' +
            '<button type="button" class="dz-tab" data-fm="partner">' + tx("Mitra Bisnis (Partnership)", "Business Partnership") + '</button>' +
          '</div>' +
          '<div class="dz-field"><label for="fm-org">' + (state.formMode === "parent" ? tx("Jenis, Ras &amp; Berat Hewan", "Pet Species, Breed &amp; Weight") : tx("Nama Toko / Klinik / Perusahaan", "Store / Clinic / Company Name")) + '</label><input type="text" id="fm-org" value="' + state.formOrg.replace(/"/g, '&quot;') + '"></div>' +
          '<div class="dz-grid-2" style="gap:12px;">' +
            '<div class="dz-field"><label for="fm-name">' + tx("Nama Anda", "Your Name") + '</label><input type="text" id="fm-name" value="' + state.formName.replace(/"/g, '&quot;') + '"></div>' +
            '<div class="dz-field"><label for="fm-city">' + tx("Kota / Wilayah", "City / Region") + '</label><input type="text" id="fm-city" value="' + state.formCity.replace(/"/g, '&quot;') + '"></div>' +
          '</div>' +
          '<div class="dz-field"><label for="fm-reply">' + tx("Nomor WhatsApp / Email Balasan", "Reply WhatsApp or Email") + '</label><input type="text" id="fm-reply" value="' + state.formReply.replace(/"/g, '&quot;') + '"></div>' +
          '<div class="dz-field"><label for="fm-notes">' + tx("Pertanyaan / Kebutuhan Anda", "Your Question or Partnership Inquiry") + '</label><textarea id="fm-notes" rows="3">' + state.formNotes + '</textarea></div>' +
          '<div class="dz-btns" style="margin-top:18px;">' +
            '<button type="button" class="dz-btn dz-btn-dark" id="fm-send-wa">' + tx("Kirim via WhatsApp", "Send via WhatsApp") + '</button>' +
            '<button type="button" class="dz-btn dz-btn-line" id="fm-send-em">' + tx("Kirim via Email", "Send via Email") + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div></section>';

    document.querySelectorAll("[data-fm]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-fm") === state.formMode);
      b.addEventListener("click", function () {
        saveFormInputs();
        state.formMode = b.getAttribute("data-fm");
        renderPartnershipOrContact(mount, isContactOnly);
      });
    });

    function saveFormInputs() {
      var o = document.getElementById("fm-org"), n = document.getElementById("fm-name"), c = document.getElementById("fm-city"), r = document.getElementById("fm-reply"), t = document.getElementById("fm-notes");
      if (o) state.formOrg = o.value;
      if (n) state.formName = n.value;
      if (c) state.formCity = c.value;
      if (r) state.formReply = r.value;
      if (t) state.formNotes = t.value;
    }

    function composeMsg() {
      saveFormInputs();
      var hdr = (state.formMode === "parent") ? "[DAZZLE Indonesia — Konsultasi Pemilik Hewan]" : "[DAZZLE Indonesia — Official Partnership Inquiry]";
      return [
        hdr,
        "• " + (state.formMode === "parent" ? "Profil Hewan: " : "Instansi/Toko: ") + (state.formOrg || "-"),
        "• Nama: " + (state.formName || "-"),
        "• Kota: " + (state.formCity || "-"),
        "• Kontak: " + (state.formReply || "-"),
        "• Pesan: " + (state.formNotes || "-")
      ].join("\n");
    }

    ["fm-org","fm-name","fm-city","fm-reply","fm-notes"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", saveFormInputs);
    });

    var btnWa = document.getElementById("fm-send-wa");
    var btnEm = document.getElementById("fm-send-em");
    if (btnWa) btnWa.addEventListener("click", function () { window.open(D.waUrl(composeMsg(), false), "_blank"); });
    if (btnEm) btnEm.addEventListener("click", function () {
      var m = composeMsg();
      window.location.href = "mailto:" + D.cfg.email + "?subject=" + encodeURIComponent(state.formMode === "parent" ? "DAZZLE Pet-Parent Inquiry" : "DAZZLE Official Partnership Inquiry") + "&body=" + encodeURIComponent(m);
    });

    function updSims() {
      var tOut = document.getElementById("sm-trial-out");
      if (tOut) {
        var pcs = state.simCartons * 150;
        var buyers = Math.round(pcs * (state.simConv / 100.0));
        tOut.innerHTML =
          '<div class="dz-res-item"><small>' + tx("Total Sachet 70g", "Total 70g Sachets") + '</small><strong>' + pcs + ' pcs</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Est. Pembeli Baru 1,5 Kg", "Est. Repeat Bag Buyers") + '</small><strong>~' + buyers + '</strong></div>';
      }
      var fOut = document.getElementById("sm-fcl-out");
      if (fOut) {
        var kg = state.simPallets * 400;
        fOut.innerHTML =
          '<div class="dz-res-item"><small>' + tx("Skala Palet", "Pallet Scale") + '</small><strong>' + state.simPallets + (state.simPallets === 10 ? " (20ft FCL)" : " Palet") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Est. Tonase Pakan", "Illustrative Net Feed") + '</small><strong>~' + kg.toLocaleString() + ' Kg</strong></div>';
      }
    }
    var cIn = document.getElementById("sm-ctn"), vIn = document.getElementById("sm-cnv"), pIn = document.getElementById("sm-pal");
    if (cIn) cIn.addEventListener("input", function () { state.simCartons = Math.max(1, parseInt(cIn.value,10)||1); updSims(); });
    if (vIn) { vIn.value = String(state.simConv); vIn.addEventListener("change", function () { state.simConv = parseInt(vIn.value,10)||35; updSims(); }); }
    if (pIn) pIn.addEventListener("input", function () { state.simPallets = parseInt(pIn.value,10)||2; updSims(); });
    updSims();
  }

  function mountStage2App() {
    var mount = document.getElementById("dz-clean-mount");
    if (!mount || !window.DZC) return;
    var r = window.DZC.route();

    if (r === "index.html") renderHome(mount);
    else if (r === "introduction.html" || r === "vision-mission.html" || r === "ceo-message.html") renderBrandStoryPages(mount, r);
    else if (r === "manufacturing-ingredients.html") renderFacility(mount);
    else if (r === "pet-food.html") renderNutritionScience(mount);
    else if (r === "reviews-community.html") renderReviews(mount);
    else if (r === "b2b-partnership.html") renderPartnershipOrContact(mount, false);
    else if (r === "contact-us.html") renderPartnershipOrContact(mount, true);

    window.DZC.bindZoom(mount);
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountStage2App();
    if (window.DZC) window.DZC.onLang(mountStage2App);
  });
})();