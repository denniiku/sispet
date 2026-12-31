/* ==========================================================================
   DAZZLE Stage 9 — Clinical Product Dossiers #4 & #5: 2nd-Gen Soft Hand Cook
   - Formula 04: Tear Stains (product__soft-dog-food-dazzle-tear-stain.html & id__)
   - Formula 05: Bronchi (product__soft-dog-food-lamb-rice-all-life-stages.html,
                 product__soft-dog-food-dazzle-bronchi.html & id__)
   - Dynamically prioritizes Ocular/Porphyrin/Dandelion modules on Formula 04
     and Tracheal/Korean-Pear-Luteolin/Cabbage-Vit-U modules on Formula 05,
     while presenting all 10 Stage 9 visuals in proper clinical context.
   - Preserves existing <main> content & existing storage/ images untouched below.
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var pathName = (window.location.pathname.split("/").pop() || "product__soft-dog-food-dazzle-tear-stain.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  var baseFile = isId ? pathName.replace(/^id__/, "") : pathName;

  /* Detect whether current page is Formula 05 (Bronchi) or Formula 04 (Tear Stains) */
  var isBronchi = (baseFile.indexOf("tear") === -1);

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waLink(msg) { return "https://wa.me/" + WA_MAIN_INTL + "?text=" + encodeURIComponent(msg); }

  var ME_SOFT = 2950.0;
  var ME_DRY5 = 3445.0;
  var regimenMode = "sole"; /* 'sole' (100% Soft) or 'mix' (50:50 Functional Topper) */
  var selectedSkuTier = "800g Retail Box (200g × 4 Hermetic Inner Pouches • 12 boxes/carton • 432 packs/pallet)";

  function buildOcularBlock(isPrimary) {
    return (
      '<section id="s9-ocular-sci" class="dz-s1-sec ' + (isPrimary ? 'is-white' : 'is-porcelain') + '">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' +
            (isPrimary
              ? tx("PRIMARY TARGET • EPIPHORA, PORPHYRIN OXIDATION &amp; TEAR-FILM CARE", "TARGET KLINIS UTAMA • NODA AIR MATA (PORFIRIN) &amp; LAPISAN AIR MATA")
              : tx("COMPANION 2ND-GEN SOFT FORMULA 04 • OCULAR TEAR-STAIN SYNERGY", "FORMULA PENDAMPING SOFT GEN-2 (04) • SINERGI PERAWATAN NODA AIR MATA")) +
          '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Dandelion Taraxasterol, Hyaluronic Acid &amp; L-Lysine: Clearing Reddish-Brown Porphyrin Tear Stains from Within",
              "Taraxasterol Dandelion, Asam Hialuronat &amp; L-Lysine: Merawat Noda Porfirin Cokelat Kemerahan dari Dalam"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead" style="margin-bottom:44px;">' +
            tx(
              "Reddish-brown fur staining beneath the medial canthus of Maltese, Bichon Frise, Toy Poodle, Shih Tzu, and Pomeranian dogs is driven primarily by iron-bearing porphyrin pigments (heme breakdown metabolites excreted through tears and saliva) oxidizing under daylight, compounded by food-allergy conjunctival tearing.",
              "Noda bulu cokelat kemerahan di sudut mata Maltese, Bichon Frise, Toy Poodle, Shih Tzu, dan Pomeranian terutama dipicu oleh pigmen porfirin mengandung zat besi (hasil metabolisme pemecahan heme yang keluar bersama air mata) yang teroksidasi cahaya, serta diperparah oleh produksi air mata berlebih akibat alergi pakan."
            ) +
          '</p>' +

          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-02-tearstain-dandelion-hyaluronic-bright.jpg" alt="Western Dandelion Root Flowers Hyaluronic Acid Droplet and Omega-3 Oil" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>DANDELION TARAXASTEROL + HYALURONIC ACID</strong>' +
                '<span>' + tx("Hepatic Porphyrin Metabolism • Tear-Film Mucin Hydration • L-Lysine", "Metabolisme Hati Porfirin • Hidrasi Lapisan Air Mata • L-Lysine") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PHYTO-OPHTHALMOLOGY 01 • HEPATIC &amp; LACRIMAL BALANCE", "FITO-OFTALMOLOGI 01 • KESEIMBANGAN HATI &amp; KELENJAR AIR MATA") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 14px;line-height:1.3;">' +
                tx("Supporting Hepatic Biliary Clearance &amp; Ocular Surface Lubrication", "Mendukung Pembersihan Metabolit Hati &amp; Kelembapan Permukaan Mata") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Rather than harsh topical bleaching agents, DAZZLE Soft Tear Stains pairs Western Dandelion (Taraxacum officinale — rich in taraxasterol and chlorogenic polyphenols supporting normal hepatic bile excretion of porphyrin precursors) with Hyaluronic Acid, free L-Lysine, and Omega-3 EPA/DHA to calm ocular surface dryness and reflex lacrimation.",
                  "Alih-alih pemutih kimia luar yang keras di sekitar mata, DAZZLE Soft Tear Stains memadukan ekstrak Dandelion Barat (kaya taraxasterol &amp; polifenol pendukung ekskresi metabolit porfirin melalui empedu hati) dengan Asam Hialuronat, L-Lysine bebas, dan Omega-3 EPA/DHA guna menjaga kelembapan permukaan mata serta menenangkan iritasi refleks air mata."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("LACRIMAL BIOCHEMISTRY 02 • IRON-PORPHYRIN PHOTOOXIDATION", "BIOKIMIA AIR MATA 02 • REDUKSI OKSIDASI BESI-PORFIRIN") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 14px;line-height:1.3;">' +
                tx("Dual Pathway: Lowering Allergic Epiphora Overflow + Reducing Porphyrin Load", "Jalur Ganda: Menekan Alergi Pemicu Air Mata Berlebih + Mengurangi Beban Porfirin") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "When intact dietary proteins irritate nasolacrimal mucosa, swollen tear ducts spill tears onto facial hair where iron-porphyrins oxidize and damp fur fosters yeast discoloration. Combining low-kDa hydrolyzed proteins with botanical antioxidants helps keep periocular fur drier and visibly cleaner over 4–6 weeks of consistent feeding.",
                  "Ketika protein pakan utuh memicu reaksi alergi pada saluran nasolakrimal, saluran air mata menyempit sehingga air mata meluap membasahi bulu wajah dan memicu oksidasi porfirin. Kombinasi protein terhidrolisis molekul rendah dan fitokimia antioksidan membantu menjaga bulu sekitar mata lebih kering dan bersih secara bertahap dalam 4–6 minggu."
                ) +
              '</p>' +
              (!isPrimary
                ? '<div class="dz-s1-btn-row"><a class="dz-s1-btn-secondary" href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">' + tx("Open Formula 04: Soft Tear Stains Dossier →", "Buka Dossier Formula 04: Soft Tear Stains →") + '</a></div>'
                : '<div class="dz-s2-chip-row"><span class="dz-s2-chip">Taraxacum Taraxasterol</span><span class="dz-s2-chip">Hyaluronic Acid + L-Lysine</span><span class="dz-s2-chip">White-Coat Grooming Synergy</span></div>') +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-03-porphyrin-lacrimal-oxidation-dark.jpg" alt="3D Ocular Tear Film Neutralizing Reddish-Brown Iron Porphyrin Particles" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>PORPHYRIN OXIDATION &amp; EPIPHORA CARE</strong>' +
                '<span>' + tx("Ideal for Maltese • Bichon • Toy Poodle • Shih Tzu • Pomeranian", "Ideal untuk Maltese • Bichon • Toy Poodle • Shih Tzu • Pomeranian") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function buildBronchiBlock(isPrimary) {
    return (
      '<section id="s9-bronchi-sci" class="dz-s1-sec ' + (isPrimary ? 'is-white' : 'is-porcelain') + '">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' +
            (isPrimary
              ? tx("PRIMARY TARGET • TRACHEAL MUCOSA, KOREAN PEAR LUTEOLIN &amp; AIRWAY CALM", "TARGET KLINIS UTAMA • MUKOSA TRAKEA, LUTEOLIN PIR KOREA &amp; PERNAPASAN")
              : tx("COMPANION 2ND-GEN SOFT FORMULA 05 • BRONCHIAL AIRWAY SYNERGY", "FORMULA PENDAMPING SOFT GEN-2 (05) • SINERGI SALURAN PERNAPASAN")) +
          '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Korean Pear Flavonoid Luteolin &amp; Cabbage Vitamin U: Soothing Sensitive Toy-Breed Airways &amp; Mucosal Lining",
              "Flavonoid Luteolin Buah Pir Korea &amp; Vitamin U Kubis: Menenangkan Mukosa Trakea &amp; Saluran Napas Ras Kecil"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead" style="margin-bottom:44px;">' +
            tx(
              "Toy and brachycephalic dogs—especially Pomeranians, Yorkshire Terriers, Chihuahuas, Maltese, Pugs, and aging seniors—are anatomically predisposed to tracheal ring sensitivity, dry air-conditioned coughs, and aspiration irritation from dusty dry kibble crumbs.",
              "Anjing ras mungil dan berwajah pendek—khususnya Pomeranian, Yorkshire Terrier, Chihuahua, Maltese, Pug, serta anjing senior—secara anatomis rentan mengalami sensitivitas cincin trakea, batuk kering di ruang ber-AC, maupun tersedak serbuk remah pakan kering."
            ) +
          '</p>' +

          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-04-bronchi-korean-pear-cabbage-bright.jpg" alt="Golden Korean Pear Slices Fresh Green Cabbage Lamb and Pear Extract" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>KOREAN PEAR (PYRUS PYRIFOLIA) + CABBAGE VITAMIN U</strong>' +
                '<span>' + tx("Luteolin Polyphenols • S-Methylmethionine • Pork-Free Lamb Base", "Polifenol Luteolin • S-Methylmethionine • Basis Domba Bebas Babi") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("RESPIRATORY PHYTOCHEMISTRY 01 • KOREAN HERBAL TRADITION", "FITOKIMIA PERNAPASAN 01 • TRADISI NUTRISI PIR KOREA") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 14px;line-height:1.3;">' +
                tx("Standardized Korean Pear Luteolin &amp; Fresh Cabbage Mucosal Cytoprotection", "Luteolin Buah Pir Korea &amp; Perlindungan Epitel Selaput Lendir Kubis Segar") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Korean Pear (Pyrus pyrifolia) is naturally rich in the flavone Luteolin alongside arbutin and chlorogenic acids studied for calming airway goblet-cell mucus hypersecretion and oxidative bronchial stress. DAZZLE pairs Korean Pear extract with fresh Cabbage supplying S-methylmethionine (Vitamin U) and sulforaphane precursors to nourish delicate respiratory and upper-GI mucosal epithelium.",
                  "Buah Pir Korea (Pyrus pyrifolia) secara alami kaya akan senyawa flavon Luteolin serta asam klorogenat yang diteliti membantu menenangkan reaktivitas mukosa saluran napas dan stres oksidatif bronkus. DAZZLE memadukannya dengan ekstrak Kubis segar penyuplai S-methylmethionine (Vitamin U) untuk merawat keutuhan lapisan epitel selaput lendir."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("AIRWAY BIOMECHANICS 02 • ZERO-DUST SWALLOWING SAFETY", "BIOMEKANIKA SALURAN NAPAS 02 • BEBAS DEBU REMAH") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 14px;line-height:1.3;">' +
                tx("Why 18%-Moisture Dust-Free Cubes Matter for Trachea-Sensitive Dogs", "Mengapa Kubus Lembut 18% Bebas Debu Sangat Penting bagi Anjing Sensitif Trakea") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Fine dry kibble dust inhaled at the bottom of conventional bags can trigger immediate laryngeal and tracheal coughing fits ('goose-honk' episodes) in small dogs. Slow-baked 18%-moisture cubes eliminate airborne powder while Luteolin and Omega-3 lipids support calm, hydrated airway comfort.",
                  "Serbuk halus di dasar kantong pakan kering biasa mudah terhirup saat anjing mengendus mangkuk dan langsung memicu batuk trakea pada ras kecil. Kubus panggang lambat berkelembapan 18% bebas dari serbuk terbang, sementara Luteolin dan lipid Omega-3 mendukung kenyamanan pernapasan harian."
                ) +
              '</p>' +
              (!isPrimary
                ? '<div class="dz-s1-btn-row"><a class="dz-s1-btn-secondary" href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '">' + tx("Open Formula 05: Soft Bronchi Dossier →", "Buka Dossier Formula 05: Soft Bronchi →") + '</a></div>'
                : '<div class="dz-s2-chip-row"><span class="dz-s2-chip">Korean Pear Luteolin</span><span class="dz-s2-chip">Cabbage Vitamin U</span><span class="dz-s2-chip">Zero Airborne Kibble Dust</span></div>') +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-05-tracheal-luteolin-airway-calm-dark.jpg" alt="3D Canine Trachea and Bronchial Rings Soothed by Golden Luteolin Spheres" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>TRACHEAL &amp; BRONCHIAL MUCOSAL CALM</strong>' +
                '<span>' + tx("Ideal for Pomeranian • Yorkshire • Chihuahua • Pug • Senior 7+", "Ideal untuk Pomeranian • Yorkshire • Chihuahua • Pug • Senior 7+") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderStage9Soft() {
    if (document.getElementById("dz-stage9-pdp-soft2gen")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var formulaCode = isBronchi ? "SOFT-BRONCHI" : "SOFT-TEAR-STAINS";
    var formulaTitleEn = isBronchi
      ? "DAZZLE 2nd-Gen Soft Hand Cook — Bronchi (Korean Pear Luteolin &amp; Low-kDa Hydrolyzed Lamb)"
      : "DAZZLE 2nd-Gen Soft Hand Cook — Tear Stains (Dandelion Porphyrin Care &amp; Low-kDa Hydrolyzed Lamb)";
    var formulaTitleId = isBronchi
      ? "DAZZLE Soft Hand Cook Gen-2 — Bronchi (Luteolin Pir Korea &amp; Domba Terhidrolisis Lembut 18%)"
      : "DAZZLE Soft Hand Cook Gen-2 — Tear Stains (Perawatan Noda Mata Dandelion &amp; Peptida Terhidrolisis 18%)";

    var heroLeadEn = isBronchi
      ? "Crafted at SAJO DONGAONE's Dangjin plant for airway-sensitive toy breeds, picky eaters, and senior dogs with delicate teeth. Combines enzymatically hydrolyzed low-molecular-weight proteins (22.0% As-Fed / 26.8% Dry Matter CP) and 18%-moisture slow-baked tender cubes (free from added sugar or airborne kibble dust) with Korean Pear flavonoid Luteolin, fresh Cabbage Vitamin U, Boswellia AKBA + MSM, and 3rd-gen triple synbiotics."
      : "Crafted at SAJO DONGAONE's Dangjin plant for white-coated and toy breeds prone to reddish-brown epiphora tear staining, dietary skin sensitivity, and fussy eating. Combines enzymatically hydrolyzed low-molecular-weight proteins (22.0% As-Fed / 26.8% Dry Matter CP) and 18%-moisture slow-baked tender cubes with Western Dandelion taraxasterol, Hyaluronic Acid, L-Lysine, Omega-3 lipids, Boswellia AKBA + MSM, and 3rd-gen triple synbiotics.";

    var heroLeadId = isBronchi
      ? "Diformulasikan di fasilitas SAJO DONGAONE Dangjin bagi anjing ras kecil dengan saluran napas/trakea sensitif, pemilih makan, serta anjing senior bergigi rapuh. Memadukan protein terhidrolisis berbobot molekul rendah (22,0% protein / 26,8% Bahan Kering) dalam kubus lembut kelembapan 18% (tanpa gula tambahan &amp; tanpa debu remah) bersama flavonoid Luteolin Buah Pir Korea, Vitamin U Kubis segar, Boswellia AKBA + MSM, dan sinbiotik 3 galur."
      : "Diformulasikan di fasilitas SAJO DONGAONE Dangjin bagi anjing berbulu putih dan ras mungil yang rentan noda air mata cokelat kemerahan (porfirin), alergi kulit, dan pemilih makan. Memadukan protein terhidrolisis berbobot molekul rendah (22,0% protein / 26,8% Bahan Kering) dalam kubus lembut kelembapan 18% bersama ekstrak Dandelion Barat, Asam Hialuronat, L-Lysine, Omega-3, Boswellia AKBA + MSM, serta sinbiotik 3 galur.";

    var primarySection   = isBronchi ? buildBronchiBlock(true)  : buildOcularBlock(true);
    var companionSection = isBronchi ? buildOcularBlock(false)  : buildBronchiBlock(false);

    var wrap = document.createElement("div");
    wrap.id = "dz-stage9-pdp-soft2gen";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK SCIENTIFIC SECTION ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + (isBronchi ? tx("FORMULA 05 DOSSIER:", "DOSSIER FORMULA 05:") : tx("FORMULA 04 DOSSIER:", "DOSSIER FORMULA 04:")) + '</span>' +
        '<a href="' + (isBronchi ? "#s9-bronchi-sci" : "#s9-ocular-sci") + '">' +
          (isBronchi ? tx("01. Korean Pear Luteolin &amp; Trachea", "01. Luteolin Pir Korea &amp; Trakea") : tx("01. Dandelion &amp; Porphyrin Tear Science", "01. Dandelion &amp; Sains Porfirin Mata")) +
        '</a>' +
        '<a href="#s9-peptide-moisture">' + tx("02. Low-kDa IgE Evasion &amp; 18% Bake", "02. Peptida IgE &amp; Kelembapan 18%") + '</a>' +
        '<a href="#s9-topper-4pack">' + tx("03. 50:50 Topper Calc &amp; 200g×4 Packs", "03. Kalkulator Topper &amp; 200g×4") + '</a>' +
        '<a href="' + (isBronchi ? "#s9-ocular-sci" : "#s9-bronchi-sci") + '">' +
          (isBronchi ? tx("04. Paired Tear-Stain Soft Care", "04. Sinergi Soft Tear Stains") : tx("04. Paired Bronchi Soft Care", "04. Sinergi Soft Bronchi")) +
        '</a>' +
        '<a href="#s9-b2b-skus">' + tx("05. Feeding Table &amp; 40g/800g B2B", "05. Tabel Porsi &amp; SKU 40g/800g") + '</a>' +
      '</div></div>' +

      /* HERO: 5-FORMULA SWITCHER + 2ND-GEN SOFT OVERVIEW (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<nav class="dz-pdp-switcher" aria-label="5 Clinical Formulas Switcher">' +
            '<a href="' + route("product__dazzle-small-breed-dog-food.html") + '">01 • Dog Small Breed 5mm</a>' +
            '<a href="' + route("product__dazzle-lamb-rice-dog-food.html") + '">02 • Dog All-Stage 7mm</a>' +
            '<a href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">03 • Cat FLUTD 32% CP</a>' +
            '<a href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '"' + (!isBronchi ? ' class="is-current"' : '') + '>04 • Soft Tear Stains</a>' +
            '<a href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '"' + (isBronchi ? ' class="is-current"' : '') + '>05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' +
                (isBronchi
                  ? tx("CANINE FUNCTIONAL SOFT 05 • 18% MOISTURE • KOREAN PEAR LUTEOLIN", "SOFT FUNGSIONAL ANJING 05 • KELEMBAPAN 18% • LUTEOLIN PIR KOREA")
                  : tx("CANINE FUNCTIONAL SOFT 04 • 18% MOISTURE • DANDELION PORPHYRIN CARE", "SOFT FUNGSIONAL ANJING 04 • KELEMBAPAN 18% • KONTROL NODA MATA")) +
              '</span>' +
              '<h1 class="dz-s1-h1">' + tx(formulaTitleEn, formulaTitleId) + '</h1>' +
              '<p class="dz-s1-lead" style="margin-bottom:14px;">' + tx(heroLeadEn, heroLeadId) + '</p>' +

              '<div class="dz-pdp-breed-chips">' +
                '<span class="dz-pdp-breed-chip">Maltese &amp; Bichon Frise</span>' +
                '<span class="dz-pdp-breed-chip">Pomeranian &amp; Toy Poodle</span>' +
                '<span class="dz-pdp-breed-chip">Yorkshire &amp; Shih Tzu</span>' +
                '<span class="dz-pdp-breed-chip">Senior Dogs 7+ (Fragile Teeth)</span>' +
                '<span class="dz-pdp-breed-chip">Picky Eaters &amp; 50:50 Topper</span>' +
              '</div>' +

              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s9-b2b-skus">' + tx("Configure 40g / 800g B2B Inquiry ↓", "Susun Permintaan B2B 40g / 800g ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="#s9-topper-4pack">' + tx("Sole vs. 50:50 Topper Calculator ↓", "Kalkulator Porsi &amp; Topper 50:50 ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-01-soft-dual-white-toy-dogs-hero.jpg" alt="White Bichon Frise and White Pomeranian with Tender 2nd-Gen Soft Cubes">' +
              '<div class="dz-s1-caption">' +
                '<strong>2ND-GEN HAND-COOK SOFT • PORK-FREE</strong>' +
                '<span>' + tx("40g × 200 Trial Box • 800g (200g × 4 Hermetic Inner Pouches)", "Boks Sampel 40g × 200 • Ritel 800g (4 × 200g Kemasan Dalam)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER STRIP */
          '<div class="dz-pdp-ga-strip">' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Protein", "Protein Kasar") + '</small><strong>≥ 22.0%</strong><span>26.8% DM (Hydrolyzed)</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Fat", "Lemak Kasar") + '</small><strong>≥ 10.0%</strong><span>12.2% DM + Omega-3</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Tender Moisture", "Kelembapan") + '</small><strong>≤ 18.0%</strong><span>Slow-Baked • 0% Sugar</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Fiber / Ash", "Serat / Abu") + '</small><strong>≤ 4.0 / 8.0%</strong><span>Low-Ash Clean Digest</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Calcium : Phos", "Kalsium : Fosfor") + '</small><strong>1.29 : 1</strong><span>Ca ≥0.9% • P ≥0.7%</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Modeled ME", "Estimasi Energi") + '</small><strong>~2,950</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: DYNAMIC PRIMARY BOTANICAL & ORGAN TARGET (IMAGES 02+03 OR 04+05) */
      primarySection +

      /* SECTION 2: 2ND-GEN SOFT IMMUNOLOGY & 18% MOISTURE SLOW-BAKING PHYSICS (IMAGES 06 & 07) */
      '<section id="s9-peptide-moisture" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("2ND-GEN SOFT FOOD ENGINEERING • IMMUNOLOGY &amp; TEXTURE RHEOLOGY", "REKAYASA SOFT GEN-2 • IMUNOLOGI PEPTIDA &amp; TEKSTUR LEMBUT 18%") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Low-Molecular Hydrolyzed Peptide IgE Evasion &amp; Zero-Sugar 18%-Moisture Slow Oven Baking",
              "Penghindaran Alergi IgE lewat Peptida Terhidrolisis &amp; Pemanggangan Lembut 18% Tanpa Gula"
            ) +
          '</h2>' +

          '<div class="dz-s1-split" style="margin-top:40px;margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-06-senior-gentle-bite-18pct-soft-bright.jpg" alt="Tender 18% Moisture Soft Cube Yielding Gently Under Laboratory Spatula" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>LOW-SHEAR DENTAL COMPRESSION (≤18% MOISTURE)</strong>' +
                '<span>' + tx("No Added Sugar • No Synthetic Humectants • Zero Crumbly Dust", "Tanpa Gula Tambahan • Tanpa Humektan Sintetis • Bebas Remah Debu") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Effortless Senior &amp; Toy-Breed Mastication Without Sticky Sugars", "Mudah Dikunyah Anjing Senior &amp; Ras Mungil Tanpa Gula Lengket Perusak Gigi") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Conventional semi-moist pet foods often rely on corn syrup, sucrose, or propylene glycol to stay soft—promoting dental caries and glycemic spikes. DAZZLE slow-bakes fresh meat-peptide dough with food-grade vegetable glycerin and natural mixed tocopherols, achieving a pillowy 18%-moisture bite that senior dogs with periodontal tooth loss can chew comfortably while keeping water activity controlled.",
                  "Pakan semi-basah konvensional kerap memakai sirup gula atau propilen glikol agar tetap empuk—memicu plak gigi serta lonjakan gula darah. DAZZLE memanggang adonan peptida secara perlahan bersama gliserin nabati standar pangan dan tokoferol alami, menghasilkan tekstur empuk 18% yang nyaman bagi gigi anjing senior tanpa tambahan gula."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Enzymatic Peptide Cleavage — Passing Below the Mast-Cell IgE Cross-Linking Threshold", "Pemecahan Peptida Enzimatik — Melewati Ambang Reaksi Silang Antibodi IgE Sel Mast") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Type-I dietary hypersensitivity occurs when intact protein allergens (typically 10–70 kDa) bridge two adjacent IgE receptors on mucosal mast cells, releasing histamine that triggers facial itching, watery eyes, ear redness, and airway irritation. Enzymatic hydrolysis cleaves protein chains into low-molecular-weight oligopeptides and free amino acids designed to slip past IgE surveillance while absorbing rapidly in the duodenum.",
                  "Reaksi alergi pakan terjadi saat molekul protein utuh berukuran besar menjembatani dua reseptor IgE pada permukaan sel mast mukosa, melepaskan histamin pemicu gatal wajah, mata berair, telinga memerah, dan batuk iritasi. Hidrolisis enzimatik memotong rantai protein menjadi oligopeptida berbobot molekul rendah sehingga membantu meminimalkan pemicuan IgE sekaligus cepat diserap usus halus."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Low-kDa Hydrolyzed Peptides</span>' +
                '<span class="dz-s2-chip">26.8% Dry-Matter Protein</span>' +
                '<span class="dz-s2-chip">Boswellia AKBA + MSM + Synbiotics</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-07-low-kda-peptide-ige-evasion-dark.jpg" alt="3D Low-Molecular Hydrolyzed Peptides Gliding Past Mast-Cell IgE Receptors" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>HYPOALLERGENIC MAST-CELL CALM</strong>' +
                '<span>' + tx("Reduces Dietary Pruritus, Allergic Tearing &amp; Mucosal Reactivity", "Membantu Menekan Gatal Kulit, Mata Berair Alergi &amp; Sensitivitas Pencernaan") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: DUAL FEEDING REGIMEN CALCULATOR (SOLE VS 50:50 TOPPER) & 200G×4 INNER PACKS (IMAGES 08 & 09) */
      '<section id="s9-topper-4pack" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s5-calc-panel">' +
              '<span class="dz-s1-eyebrow">' + tx("DUAL FEEDING CALCULATOR • SOLE DIET VS. 50:50 FUNCTIONAL TOPPER", "KALKULATOR DUA METODE SAJI • PAKAN UTAMA VS. TOPPER 50:50") + '</span>' +
              '<h3 style="font-size:23px;font-weight:800;color:var(--dz-forest);margin:0 0 10px;">' +
                tx("Modeled Daily Soft Ration &amp; 200g Inner-Pouch Freshness Estimator", "Estimator Gram Harian &amp; Durasi Kesegaran Pouch Dalam 200g") +
              '</h3>' +

              '<div class="dz-s9-regimen-tabs" role="tablist">' +
                '<button type="button" class="dz-s9-regimen-btn is-active" data-s9-mode="sole">' + tx("100% Sole Tender Diet", "100% Pakan Utama Lembut") + '</button>' +
                '<button type="button" class="dz-s9-regimen-btn" data-s9-mode="mix">' + tx("50:50 Functional Topper (+5mm Dry)", "50:50 Topper Fungsional (+5mm Dry)") + '</button>' +
              '</div>' +

              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s9-bw">' + tx("Dog Body Weight (Kg)", "Berat Badan Anjing (Kg)") + '</label>' +
                  '<input type="number" id="dz-s9-bw" min="0.8" max="20.0" step="0.5" value="3.5">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s9-stage">' + tx("Life-Stage Profile", "Profil Usia &amp; Aktivitas") + '</label>' +
                  '<select id="dz-s9-stage">' +
                    '<option value="1.5" selected>' + tx("Indoor / Neutered Adult (1.5×)", "Dewasa Steril / Indoor (1,5×)") + '</option>' +
                    '<option value="1.3">' + tx("Senior 7+ / Dental Care (1.3×)", "Senior 7+ / Gigi Sensitif (1,3×)") + '</option>' +
                    '<option value="1.7">' + tx("Active Adult Dog (1.7×)", "Dewasa Aktif (1,7×)") + '</option>' +
                    '<option value="2.0">' + tx("Growing Toy Puppy (2.0×)", "Puppy Pertumbuhan (2,0×)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small id="dz-s9-lbl1">' + tx("Daily Soft Cubes", "Porsi Soft / Hari") + '</small><strong id="dz-s9-out1">~91 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small id="dz-s9-lbl2">' + tx("Companion 5mm Dry", "Pendamping Kibble 5mm") + '</small><strong id="dz-s9-out2">0 g (Sole Soft)</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("One 200g Inner Pouch", "Durasi 1 Pouch Dalam 200g") + '</small><strong id="dz-s9-pouch">~2.2 days</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Full 800g Box (200g×4)", "Durasi 1 Boks 800g") + '</small><strong id="dz-s9-box">~8.8 days</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-08-topper-5050-dry-soft-synergy-bright.jpg" alt="50:50 Mixed Feeding Bowl with 5mm Dry Micro-Kibbles and Tender Soft Cubes" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CLINICAL 50:50 TOPPER SYNERGY</strong>' +
                '<span>' + tx("Pair Small-Breed 5mm Crunch with Tear-Stain or Bronchi Soft Cubes", "Padukan Kerenyahan 5mm dengan Kubus Fungsional Mata atau Napas") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage09/s9-09-four-200g-inner-pouches-aw-lock-dark.jpg" alt="Four Individually Sealed 200g Inner Freshness Pouches Beside Soft Cubes" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>800G = 4 × 200G HERMETIC INNER POUCHES</strong>' +
                '<span>' + tx("Finished in ~2–4 Days per Pouch • Prevents Tropical Drying &amp; Mold", "Habis Segar ~2–4 Hari per Pouch • Cegah Keras &amp; Jamur di Iklim Tropis") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("TROPICAL PACKAGING ENGINEERING • 200G × 4 PORTION ARCHITECTURE", "REKAYASA KEMASAN TROPIS • ARSITEKTUR 4 × 200G TERPISAH") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Why Splitting 800g into Four Sealed 200g Inner Pouches Is Critical in Indonesia",
                  "Mengapa Pembagian 800g Menjadi 4 Kemasan Dalam @200g Sangat Penting di Indonesia"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "In an 800g single-bag semi-moist food, opening the bag twice daily for two weeks exposes 18%-moisture cubes repeatedly to tropical ambient air—causing the bottom half to either harden or absorb humidity. Dividing each 800g box into four individually sealed 200g barrier pouches keeps three pouches factory-fresh while the open 200g pouch finishes cleanly in ~2–4 days.",
                  "Pada kemasan semi-basah 800g kantong tunggal, membuka tutup kemasan dua kali sehari selama dua minggu membuat bagian bawah cepat mengeras atau terpapar kelembapan udara tropis. Dengan membagi setiap kotak 800g menjadi 4 pouch kedap udara @200g, tiga pouch lainnya tetap tersegel segar dari pabrik sementara 1 pouch yang dibuka habis dalam ~2–4 hari."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: PAIRED COMPANION SOFT FORMULA SPOTLIGHT (IMAGES 04+05 OR 02+03) */
      companionSection +

      /* SECTION 5: MODELED FEEDING MATRIX, ARTICLE 2.2 B2B ROADMAP & 40G/800G PALLET SELECTOR (IMAGE 10) */
      '<section id="s9-b2b-skus" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("2ND-GEN SOFT FEEDING CHART &amp; B2B SPECIALTY CHANNEL PACKS", "TABEL PORSI SOFT GEN-2 &amp; KEMASAN KANAL SPESIALIS B2B") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Modeled Sole vs. 50:50 Topper Feeding Guide &amp; High-Margin Vet / Salon / Boutique SKUs",
              "Panduan Porsi Harian (Utama vs. Topper 50:50) &amp; Format Kemasan Klinik / Salon / Pet Shop"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Reference portions below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~2,950 kcal/kg for 2nd-Gen Soft and ~3,445 kcal/kg for Small Breed 5mm dry kibble; adjust ±15% for individual Body Condition Score.",
              "Acuan porsi di bawah dihitung dari rumus NRC (70 × BB^0,75) pada ~2.950 kkal/kg untuk lini Soft dan ~3.445 kkal/kg untuk kibble 5mm; sesuaikan ±15% menurut kondisi tubuh masing-masing anjing."
            ) +
          '</p>' +

          '<div class="dz-s2-table-wrap" style="margin-bottom:48px;">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + tx("Dog Weight", "Berat Anjing") + '</th>' +
                  '<th>' + tx("100% Sole Adult (1.5×)", "100% Utama Dewasa (1,5×)") + '</th>' +
                  '<th>' + tx("100% Sole Senior (1.3×)", "100% Utama Senior (1,3×)") + '</th>' +
                  '<th>' + tx("50:50 Topper Regimen (1.5×)", "Kombinasi Topper 50:50 (1,5×)") + '</th>' +
                  '<th>' + tx("200g Pouch (Sole)", "1 Pouch 200g (Utama)") + '</th>' +
                  '<th>' + tx("800g Box (Sole / 50:50)", "Boks 800g (Utama / 50:50)") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td><strong>1.5 Kg</strong> (Teacup / Mini)</td><td class="dz-s2-mono">~48 g/day</td><td>~42 g/day</td><td><strong>~24 g Soft</strong> + ~21 g 5mm Dry</td><td>~4.2 days</td><td>~16.7 d / ~33.3 d</td></tr>' +
                '<tr><td><strong>2.5 Kg</strong> (Pomeranian / Yorkie)</td><td class="dz-s2-mono">~71 g/day</td><td>~61 g/day</td><td><strong>~35 g Soft</strong> + ~30 g 5mm Dry</td><td>~2.8 days</td><td>~11.3 d / ~22.9 d</td></tr>' +
                '<tr><td><strong>3.5 Kg</strong> (Maltese / Toy Poodle)</td><td class="dz-s2-mono">~91 g/day</td><td>~79 g/day</td><td><strong>~46 g Soft</strong> + ~39 g 5mm Dry</td><td>~2.2 days</td><td>~8.8 d / ~17.4 d</td></tr>' +
                '<tr><td><strong>5.0 Kg</strong> (Bichon / Shih Tzu)</td><td class="dz-s2-mono">~119 g/day</td><td>~103 g/day</td><td><strong>~60 g Soft</strong> + ~51 g 5mm Dry</td><td>~1.7 days</td><td>~6.7 d / ~13.3 d</td></tr>' +
                '<tr><td><strong>7.0 Kg</strong> (Pug / Cavalier / Mini)</td><td class="dz-s2-mono">~153 g/day</td><td>~133 g/day</td><td><strong>~77 g Soft</strong> + ~66 g 5mm Dry</td><td>~1.3 days</td><td>~5.2 d / ~10.4 d</td></tr>' +
                '<tr><td><strong>10.0 Kg</strong> (French Bulldog / Corgi)</td><td class="dz-s2-mono">~200 g/day</td><td>~173 g/day</td><td><strong>~100 g Soft</strong> + ~86 g 5mm Dry</td><td>~1.0 day</td><td>~4.0 d / ~8.0 d</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:28px;">' +
            '<img src="./storage/stage09/s9-10-soft-40g-800g-4pack-b2b-pano.jpg" alt="2nd-Gen Soft Functional 40g Trial Counter Boxes and 800g Retail Lineup" loading="lazy">' +
          '</div>' +

          '<h3 style="font-size:22px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
            tx("Select Functional Soft B2B Format for Pre-Allocation &amp; RPF Consultation", "Pilih Format B2B Soft Fungsional untuk Konsultasi Alokasi &amp; RPF") +
          '</h3>' +
          '<p style="font-size:14px;color:var(--dz-muted);margin:0;">' +
            tx("Positioned for veterinary clinics, grooming spas, and specialty pet boutiques alongside our 3 core dry import-quota lines under PT. SISTAR Indonesia's Zero Public Price policy.", "Dirancang bagi klinik hewan, salon grooming terapeutik, dan pet shop spesialis mendampingi 3 lini utama kibble kering di bawah kebijakan Tanpa Harga Publik PT. SISTAR Indonesia.") +
          '</p>' +

          '<div class="dz-pdp-sku-selector" id="dz-s9-sku-cards">' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="40g × 200 Pcs Functional Soft Trial Carton (8.00 Kg/box • 7,200 pcs/pallet)">' +
              '<small>TIER 01 • CLINIC &amp; SALON CHECKOUT TRIAL</small>' +
              '<strong>40g × 200 Trial Carton</strong>' +
              '<span>' + tx("8.00 Kg carton (200 packs) • 36 boxes = 7,200 packs (288.0 Kg) per pallet • Instant palatability &amp; soft-chew proof", "Karton 8,00 Kg (200 pack) • 36 boks = 7.200 pack (288,0 Kg) per palet • Uji tekstur lembut langsung di klinik &amp; salon") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt is-selected" data-sku-label="800g Retail Box (200g × 4 Hermetic Inner Pouches • 12 boxes/carton • 432 packs/pallet)">' +
              '<small>TIER 02 • SPECIALTY RETAIL HERO</small>' +
              '<strong>800g Box (200g × 4 Inner)</strong>' +
              '<span>' + tx("12 boxes/carton (9.60 Kg) • 36 cartons = 432 boxes (345.6 Kg) per pallet • 4 sealed 200g inner freshness pouches", "12 boks/karton (9,60 Kg) • 36 karton = 432 boks (345,6 Kg) per palet • 4 pouch dalam @200g tersegel kedap") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="Dual Functional Soft Assortment (Tear Stains + Bronchi Mixed RPF Allocation)">' +
              '<small>TIER 03 • DUAL TOY-BREED CARE BUNDLE</small>' +
              '<strong>Tear Stains + Bronchi Bundle</strong>' +
              '<span>' + tx("Combined ocular + airway soft care assortment paired with Small Breed 5mm dry kibble under agreed 3-month RPF", "Paket kombinasi perawatan noda mata + pernapasan bersama kibble Small Breed 5mm melalui kesepakatan RPF") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" id="dz-s9-wa-cta" href="#" target="_blank" rel="noopener">💬 ' +
              (isBronchi
                ? tx("Request Soft Bronchi B2B Terms via WhatsApp →", "Minta Penawaran B2B Soft Bronchi via WhatsApp →")
                : tx("Request Soft Tear Stains B2B Terms via WhatsApp →", "Minta Penawaran B2B Soft Tear Stains via WhatsApp →")) +
            '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '?sku=' + formulaCode + '">' + tx("Add to Multi-SKU Smart Inquiry Form →", "Masukkan ke Formulir Multi-SKU →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route(isBronchi ? "b2b-partnership.html" : "product__soft-dog-food-lamb-rice-all-life-stages.html") + '">' +
              (isBronchi ? tx("Explore Full 20ft FCL &amp; RPF Program →", "Pelajari Program Kontainer 20ft &amp; RPF →") : tx("Next Formula: 2nd-Gen Soft Bronchi →", "Formula Berikutnya: Soft Gen-2 Bronchi →")) +
            '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* OFFICIAL INDONESIA PRINCIPAL & SKU EXPANSION CLARIFICATION + ARCHIVE DIVIDER */
      '<div style="padding:0 24px;">' +
        '<div class="dz-reg-clarify-box">' +
          '<strong>' + tx("Official Indonesia Import &amp; Functional SKU Expansion Notice:", "Pemberitahuan Resmi Impor &amp; Pengembangan SKU Fungsional Indonesia:") + '</strong> ' +
          tx(
            "Manufactured by SAJO DONGAONE (South Korea) and managed for Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company). 2nd-Gen Soft Hand Cook lines (Tear Stains &amp; Bronchi) are scheduled through our Rolling Purchase Forecast (RPF) and goodwill SKU expansion pathway alongside our active dry core import-quota lineup.",
            "Diproduksi oleh SAJO DONGAONE (Korea Selatan) dan dikelola resmi untuk pasar Indonesia oleh PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company). Lini Soft Hand Cook Generasi ke-2 (Tear Stains &amp; Bronchi) dijadwalkan melalui skema Rolling Purchase Forecast (RPF) dan pengembangan SKU bersama mendampingi 3 lini utama pakan kering berkuota aktif."
          ) +
        '</div>' +
      '</div>' +

      '<div class="dz-s1-heritage-divider" style="margin-top:24px;">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL PRODUCT SPECIFICATION ARCHIVE (EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP SPESIFIKASI PRODUK ASLI (TEKS &amp; GAMBAR ASLI TETAP DIPERTAHANKAN DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Bind Dual-Regimen Calculator (100% Sole Soft vs 50:50 Topper) */
    var bwInput  = document.getElementById("dz-s9-bw");
    var stSelect = document.getElementById("dz-s9-stage");

    function updateSoftCalc() {
      var bw = parseFloat(bwInput.value);
      if (isNaN(bw) || bw < 0.6) bw = 0.6;
      if (bw > 30.0) bw = 30.0;
      var mult = parseFloat(stSelect.value) || 1.5;

      var rer = 70.0 * Math.pow(bw, 0.75);
      var der = rer * mult;
      var softGrams, dryGrams;

      if (regimenMode === "mix") {
        softGrams = Math.max(10, Math.round((der * 0.5) / (ME_SOFT / 1000.0)));
        dryGrams  = Math.max(10, Math.round((der * 0.5) / (ME_DRY5 / 1000.0)));
        document.getElementById("dz-s9-out2").textContent = "~" + dryGrams + (isId ? " g / hari" : " g / day");
      } else {
        softGrams = Math.max(18, Math.round(der / (ME_SOFT / 1000.0)));
        document.getElementById("dz-s9-out2").textContent = isId ? "0 g (100% Soft)" : "0 g (Sole Soft)";
      }

      var pouchDays = (200.0 / softGrams).toFixed(1);
      var boxDays   = (800.0 / softGrams).toFixed(1);

      document.getElementById("dz-s9-out1").textContent  = "~" + softGrams + (isId ? " g / hari" : " g / day");
      document.getElementById("dz-s9-pouch").textContent = "~" + pouchDays + (isId ? " hari" : " days");
      document.getElementById("dz-s9-box").textContent   = "~" + boxDays + (isId ? " hari" : " days");
    }

    wrap.querySelectorAll("[data-s9-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll("[data-s9-mode]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        regimenMode = btn.getAttribute("data-s9-mode") || "sole";
        updateSoftCalc();
      });
    });

    if (bwInput && stSelect) {
      bwInput.addEventListener("input", updateSoftCalc);
      stSelect.addEventListener("change", updateSoftCalc);
      updateSoftCalc();
    }

    /* Bind 3-Tier B2B SKU Selector & WhatsApp CTA */
    var waBtn = document.getElementById("dz-s9-wa-cta");
    function syncWaHref() {
      if (!waBtn) return;
      var fName = isBronchi ? "DAZZLE 2nd-Gen Soft Hand Cook — Bronchi (Korean Pear Luteolin)" : "DAZZLE 2nd-Gen Soft Hand Cook — Tear Stains (Dandelion & Hyaluronic Acid)";
      var msg = tx(
        "Hello PT. SISTAR Indonesia (sisPet B2B Desk), please share B2B allocation & RPF terms for " + fName + " — Preferred Format: " + selectedSkuTier,
        "Halo PT. SISTAR Indonesia (sisPet B2B Desk), mohon informasi alokasi mitra B2B & RPF untuk " + fName + " — Format Pilihan: " + selectedSkuTier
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
    document.addEventListener("DOMContentLoaded", renderStage9Soft);
  } else {
    renderStage9Soft();
  }
})();