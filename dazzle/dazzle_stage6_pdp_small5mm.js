/* ==========================================================================
   DAZZLE Stage 6 — Clinical Product Dossier #1: Dog Small Breed Lamb & Rice (5mm)
   Target Pages: product__dazzle-small-breed-dog-food.html (EN) &
                 id__product__dazzle-small-breed-dog-food.html (ID)
   - Non-destructively prepends 6 clinical sections + 10 sisPet-stamped visuals
   - Interactive Toy-Breed Gram Calculator + B2B 3-Tier SKU Quote Configurator
   - Preserves all existing <main> content & existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var pathName = (window.location.pathname.split("/").pop() || "product__dazzle-small-breed-dog-food.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waLink(msg) { return "https://wa.me/" + WA_MAIN_INTL + "?text=" + encodeURIComponent(msg); }

  var ME_KCAL_KG = 3445.0;
  var selectedSkuTier = "1.50 Kg Retail Zipper Pouch (10 bags/box • 360 bags/pallet)";

  function renderStage6SmallBreed() {
    if (document.getElementById("dz-stage6-pdp-small5mm")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage6-pdp-small5mm";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK SCIENTIFIC SECTION ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("FORMULA 01 DOSSIER:", "DOSSIER FORMULA 01:") + '</span>' +
        '<a href="#s6-jaw-physics">' + tx("01. 5mm Oral &amp; +40% SA/V Digestion", "01. Rahang Mungil &amp; +40% Area Enzim") + '</a>' +
        '<a href="#s6-lamb-patella">' + tx("02. Lamb Protein &amp; Patella AKBA+MSM", "02. Domba Murni &amp; Sendi Lutut") + '</a>' +
        '<a href="#s6-energy-premix">' + tx("03. Allometric Energy &amp; 99.15% Premix", "03. Energi Ras Kecil &amp; Premiks") + '</a>' +
        '<a href="#s6-indoor-portion">' + tx("04. Indoor Yucca &amp; Toy-Breed Calculator", "04. Yucca Indoor &amp; Kalkulator Porsi") + '</a>' +
        '<a href="#s6-b2b-skus">' + tx("05. Feeding Table &amp; B2B Pallet SKUs", "05. Tabel Porsi &amp; SKU B2B") + '</a>' +
      '</div></div>' +

      /* HERO: FORMULA SWITCHER + TOY & SMALL BREED CLINICAL OVERVIEW (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<nav class="dz-pdp-switcher" aria-label="5 Clinical Formulas Switcher">' +
            '<a href="' + route("product__dazzle-small-breed-dog-food.html") + '" class="is-current">01 • Dog Small Breed 5mm</a>' +
            '<a href="' + route("product__dazzle-lamb-rice-dog-food.html") + '">02 • Dog All-Stage 7mm</a>' +
            '<a href="' + route("product__dry-food-cat-dazzle-all-life-stages.html") + '">03 • Cat FLUTD 32% CP</a>' +
            '<a href="' + route("product__soft-dog-food-dazzle-tear-stain.html") + '">04 • Soft Tear Stains</a>' +
            '<a href="' + route("product__soft-dog-food-lamb-rice-all-life-stages.html") + '">05 • Soft Bronchi</a>' +
          '</nav>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("CANINE CLINICAL FORMULA 01 • 5.0 MM MICRO-KIBBLE • PORK-FREE", "FORMULA KLINIS ANJING 01 • KIBBLE MIKRO 5,0 MM • BEBAS BABI") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "DAZZLE Dog Small Breed — Lamb &amp; Rice (5mm Micro-Kibble Precision)",
                  "DAZZLE Anjing Ras Kecil — Domba &amp; Beras (Presisi Kibble Mikro 5mm)"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead" style="margin-bottom:14px;">' +
                tx(
                  "Purpose-built at SAJO DONGAONE's Dangjin HACCP plant for toy and small companion dogs (1.5 kg – 8.0 kg). Combines a 5.0mm micro-sphere (+40.0% modeled enzyme surface-to-volume ratio vs. 7mm kibble) with higher caloric density (~3,445 kcal/kg modeled ME), Pork-Free Australian lamb, Boswellia AKBA + MSM patellar cartilage care, 3rd-gen triple synbiotics, and 60% North American Yucca odor control.",
                  "Dirancang khusus di pabrik HACCP SAJO DONGAONE Dangjin untuk anjing ras mungil dan kecil (1,5 kg – 8,0 kg). Memadukan kibble mikro 5,0mm (+40,0% rasio luas kontak enzim dibanding kibble 7mm) dengan kepadatan energi tinggi (~3.445 kkal/kg estimasi ME), domba Australia Bebas Babi, nutrisi sendi lutut Boswellia AKBA + MSM, sinbiotik 3 galur, serta kontrol bau Yucca 60%."
                ) +
              '</p>' +

              '<div class="dz-pdp-breed-chips">' +
                '<span class="dz-pdp-breed-chip">Pomeranian</span>' +
                '<span class="dz-pdp-breed-chip">Maltese</span>' +
                '<span class="dz-pdp-breed-chip">Toy Poodle</span>' +
                '<span class="dz-pdp-breed-chip">Chihuahua</span>' +
                '<span class="dz-pdp-breed-chip">Yorkshire Terrier</span>' +
                '<span class="dz-pdp-breed-chip">Bichon Frise &amp; Shih Tzu</span>' +
              '</div>' +

              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s6-b2b-skus">' + tx("Configure B2B &amp; 70g Trial Inquiry ↓", "Susun Permintaan B2B &amp; Sampel 70g ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="#s6-indoor-portion">' + tx("Toy-Breed Daily Gram Calculator ↓", "Kalkulator Porsi Ras Kecil ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-01-small-breed-5mm-hero-editorial.png" alt="DAZZLE Small Breed 5mm Maltese and Toy Poodle Clinical Portrait">' +
              '<div class="dz-s1-caption">' +
                '<strong>5.0 MM MICRO-SPHERE • ANNEX A ACTIVE QUOTA</strong>' +
                '<span>' + tx("70g × 150 Trial • 1.50 Kg Zipper • 15.00 Kg Air-Valve", "Sampel 70g × 150 • Zipper 1,50 Kg • Katup Udara 15,00 Kg") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 6-COLUMN GUARANTEED ANALYSIS & DRY MATTER STRIP */
          '<div class="dz-pdp-ga-strip">' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Protein", "Protein Kasar") + '</small><strong>≥ 28.0%</strong><span>31.1% Dry Matter</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Crude Fat", "Lemak Kasar") + '</small><strong>≥ 15.0%</strong><span>16.7% Dry Matter</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Fiber / Ash", "Serat / Abu") + '</small><strong>≤ 4% / 9%</strong><span>Low-Ash Clean Meal</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Calcium : Phos", "Kalsium : Fosfor") + '</small><strong>1.22 : 1</strong><span>Ca ≥1.1% • P ≥0.9%</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Modeled ME", "Estimasi Energi") + '</small><strong>~3,445</strong><span>kcal/kg (Mod. Atwater)</span></div>' +
            '<div class="dz-pdp-ga-box"><small>' + tx("Kibble Diameter", "Diameter Kibble") + '</small><strong>5.0 mm</strong><span>+40.0% SA/V vs 7mm</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: MANDIBULAR ERGONOMICS & +40.0% GASTRIC ENZYME SURFACE RATIO (IMAGES 02 & 03) */
      '<section id="s6-jaw-physics" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:92px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-02-toy-jaw-5mm-micro-ergonomics.png" alt="Small-Breed Canine Jaw Dental Model and 5mm Micro-Kibbles" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>TOY-BREED MANDIBULAR ERGONOMICS</strong>' +
                '<span>' + tx("65.4 mm³ Particle Volume (2.74× Smaller Than 7mm Sphere)", "Volume Butir ~65,4 mm³ (2,74× Lebih Mungil dari Kibble 7mm)") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("BIOMECHANICS 01 • CRANIOFACIAL &amp; ESOPHAGEAL SAFETY", "BIOMEKANIKA 01 • ANATOMI RAHANG &amp; KEAMANAN MENELAN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Why Toy Breeds Need a True 5.0mm Micro-Kibble — Preventing Unchewed Gulping &amp; Regurgitation",
                  "Mengapa Ras Mungil Membutuhkan Kibble 5,0mm — Mencegah Tersedak &amp; Muntah Pakan Utuh"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Toy dogs under 5–7 kg possess narrow mandibular arches, crowded premolars, and shallow bite leverage. When fed standard 8–10mm adult kibbles, small dogs frequently swallow pieces whole without cracking the outer starch shell—leading to esophageal discomfort, delayed gastric emptying, and undigested kibble regurgitation. Stepping diameter down from 7.0mm (~179.6 mm³) to 5.0mm (~65.4 mm³) reduces single-piece volume by 2.74× for effortless premolar crunching.",
                  "Anjing ras mungil di bawah 5–7 kg memiliki lengkung rahang bawah yang sempit dan daya gigit geraham depan yang ringan. Ketika diberi kibble dewasa ukuran standar 8–10mm, anjing kecil sering menelan butiran secara utuh tanpa memecah lapisan luarnya—memicu rasa mengganjal di kerongkongan serta muntah pakan utuh setelah makan. Memperkecil diameter dari 7,0mm (~179,6 mm³) menjadi 5,0mm (~65,4 mm³) memangkas volume per butir sebesar 2,74× sehingga nyaman dikunyah."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("DIGESTIVE PHYSICS 02 • +40.0% ENZYME CONTACT RATIO", "FISIKA PENCERNAAN 02 • +40,0% LUAS KONTAK ENZIM") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Spherical Surface-to-Volume Kinetics: Faster Gastric Pepsin &amp; Pancreatic Lipase Penetration",
                  "Kinetika Luas Permukaan Spesifik: Penetrasi Pepsin Lambung &amp; Lipase Lebih Cepat"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "In digestive fluid mechanics, enzymatic hydrolysis occurs across exposed particle surface area (SA/V = 6/d for spherical particles). A 5.0mm micro-kibble provides a modeled specific surface ratio of 1.20 mm⁻¹ compared with 0.86 mm⁻¹ on a 7.0mm kibble—a +40.0% gain in outer enzyme contact area per gram of food, accelerating gastric HCl wetting, pepsin proteolysis, and duodenal bile-lipase emulsification across short toy-breed GI transit times.",
                  "Dalam mekanika fluida pencernaan, pemecahan nutrisi oleh enzim bekerja melalui luas permukaan partikel (SA/V = 6/d). Kibble mikro 5,0mm memberikan rasio permukaan spesifik 1,20 mm⁻¹ dibandingkan 0,86 mm⁻¹ pada kibble 7,0mm—peningkatan +40,0% area kontak enzim per gram pakan yang mempercepat kerja asam lambung, pepsin, dan lipase pankreas pada saluran cerna anjing kecil yang pendek."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">SA/V = 1.20 mm⁻¹ (+40.0%)</span>' +
                '<span class="dz-s2-chip">Rapid Gastric Wetting</span>' +
                '<span class="dz-s2-chip">&gt;85% Digestibility Target</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-03-gastric-enzyme-sav40-penetration.png" alt="Golden Digestive Enzymes Penetrating Porous 5mm Micro-Kibble" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>+40.0% SPECIFIC SURFACE AREA (SA/V)</strong>' +
                '<span>' + tx("Micro-Porous Core Hydrolysis in Short Toy-Breed GI Tracts", "Hidrolisis Inti Berpori untuk Pencernaan Anjing Ras Kecil") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: PORK-FREE AUSTRALIAN LAMB HYPOALLERGENICITY & PATELLAR LUXATION (MPL) CARE (IMAGES 04 & 05) */
      '<section id="s6-lamb-patella" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("CLINICAL TARGETS • DERMAL SENSITIVITY &amp; PATELLAR CARTILAGE", "TARGET KLINIS • KULIT SENSITIF &amp; TULANG RAWAN LUTUT (PATELLA)") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Addressing the Two Most Frequent Toy-Breed Vet Visits: Dietary Skin Sensitivity &amp; Patellar Wear",
              "Menjawab Dua Keluhan Utama Anjing Ras Kecil di Klinik: Sensitivitas Kulit &amp; Pergeseran Lutut (Patella)"
            ) +
          '</h2>' +

          '<div class="dz-s1-pillar-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage06/s6-04-australian-lamb-rice-hypoallergenic.png" alt="Pork-Free Australian Lamb Tenderloin White Rice and Flaxseed Oil" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">DERMAL &amp; ENTERIC • PORK-FREE LAMB &amp; RICE</span>' +
                  '<h3>' + tx("Clean Australian Lamb, Low-VBN Poultry &amp; Fermented Free L-Amino Acids", "Domba Australia Bebas Babi, Unggas Rendah VBN &amp; Asam Amino Fermentasi") + '</h3>' +
                  '<p>' +
                    tx(
                      "White-coated and long-haired toy breeds (Maltese, Bichon, Pomeranian, Shih Tzu) often exhibit pruritus and paw licking when fed high-ash rendered by-products. DAZZLE formulates clean Pork-Free Australian lamb paired with Charmfre low-VBN Korean poultry meal, Daesang PROTAM fermented L-amino acids, gelatinized white rice, and flaxseed/animal omega lipids supporting epidermal ceramide barrier gloss.",
                      "Ras kecil berbulu putih dan panjang (Maltese, Bichon, Pomeranian, Shih Tzu) sering mengalami gatal kulit dan menjilati kaki saat mengonsumsi produk sampingan berkadar abu tinggi. DAZZLE memadukan domba Australia Bebas Babi, tepung unggas murni Charmfre Korea rendah VBN, L-asam amino fermentasi Daesang PROTAM, beras putih matang, serta asam lemak omega untuk kilau pelindung kulit."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Protein Integrity:", "Kemurnian Protein:") + '</strong> ' + tx("28.0% As-Fed (31.1% DM) • Ash controlled ≤ 9.0% • 0% Porcine inputs", "28,0% As-Fed (31,1% DM) • Kadar abu terkontrol ≤ 9,0% • 0% Bahan babi") + '</li>' +
                  '<li><strong>' + tx("Coat Keratin Support:", "Nutrisi Keratin Bulu:") + '</strong> ' + tx("Sulfur amino acids + Omega-3/6 essential fatty acids for soft coat texture", "Asam amino sulfur + Omega-3/6 esensial untuk kelembutan dan kilau bulu") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage06/s6-05-patella-akba-msm-trochlear-care.png" alt="Toy-Breed Canine Knee Patella Boswellia AKBA and MSM Illustration" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">ORTHOPEDIC • MEDIAL PATELLAR LUXATION (MPL) CARE</span>' +
                  '<h3>' + tx("Boswellia Serrata (AKBA) + MSM + 1.22:1 Ca:P Trochlear Groove Support", "Boswellia Serrata (AKBA) + Sulfur MSM + Rasio Ca:P 1,22:1 Penopang Lutut") + '</h3>' +
                  '<p>' +
                    tx(
                      "Indoor toy dogs repeatedly jump off sofas and beds onto slippery ceramic or marble floors—placing high shear stress on the shallow femoral trochlear groove and patellar ligaments. Daily Boswellia serrata (AKBA) modulates 5-lipoxygenase (5-LOX) joint inflammation pathways gently on the stomach, while organic sulfur (MSM) supplies disulfide bonds for articular glycosaminoglycan (GAG) and Type II collagen resilience.",
                      "Anjing kecil rumahan kerap melompat dari sofa ke lantai keramik atau marmer yang licin—memberi tekanan geser tinggi pada alur tulang lutut (trochlear groove) dan ligamen patella. Ekstrak Boswellia serrata (AKBA) membantu meredam jalur enzim radang sendi 5-LOX secara aman di lambung, sementara sulfur organik (MSM) menyuplai ikatan disulfida bagi elastisitas tulang rawan GAG dan kolagen Tipe II."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Dual Joint Actives:", "Aktif Sendi Ganda:") + '</strong> ' + tx("5-LOX modulating Boswellic acid AKBA + ~34%-sulfur bio-available MSM", "Asam boswellic AKBA modulator 5-LOX + sulfur organik MSM berdaya serap tinggi") + '</li>' +
                  '<li><strong>' + tx("Skeletal Mineralization:", "Mineralisasi Rangka:") + '</strong> ' + tx("Calcium ≥ 1.1% : Phosphorus ≥ 0.9% (1.22:1 ratio) for compact bone density", "Kalsium ≥ 1,1% : Fosfor ≥ 0,9% (rasio 1,22:1) menjaga kepadatan tulang") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: FUSSY TOY-DOG PALATABILITY & ALLOMETRIC METABOLIC ENERGY DENSITY (IMAGES 06 & 07) */
      '<section id="s6-energy-premix" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-06-picky-toy-dog-premix-palatability.png" alt="Cream Chihuahua Eating 5mm Micro-Kibbles Beside Fresh Water" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>99.15% ANIMAL-OIL VACUUM INFUSION</strong>' +
                '<span>' + tx("2–4× Intake Benchmark on Picky Toy Breeds • Renal-Safe Sodium", "Tingkat Lahap 2–4× pada Anjing Mungil Pemilih • Aman tanpa Garam Berlebih") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("SENSORY &amp; HYDRATION • FUSSY TOY-BREED SOLUTION", "SOLUSI ANJING PEMILIH • PALATABILITAS &amp; HIDRASI") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Winning Over Picky Toy Eaters Without Treat Bribery or Excess Salt",
                  "Mengatasi Anjing Kecil yang Pemilih Makan Tanpa Ketergantungan Camilan atau Garam"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Toy-breed owners frequently struggle with meal refusal once surface flavor sprays oxidize after bag opening. Because DAZZLE Premix (99.15% purified animal oil + fermented L-glutamate umami) is drawn deep into the 5mm kibble's internal pores under rotary vacuum, aroma and umami T1R1/T1R3 stimulation remain consistent to the center crunch—encouraging steady meal completion and natural water drinking.",
                  "Pemilik anjing ras kecil sering menghadapi penolakan makan ketika perisa semprot permukaan mulai menguap setelah kemasan dibuka. Karena DAZZLE Premix (99,15% minyak hewani murni + L-glutamat umami fermentasi) diresapkan hingga ke inti kibble 5mm melalui ruang vakum, aroma alami dan stimulasi reseptor umami T1R1/T1R3 tetap terjaga sekaligus merangsang minum air."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("ALLOMETRIC METABOLISM • KLEIBER BW^0.75 ENERGETICS", "METABOLISME ALOMETRIK • KEPADATAN ENERGI RAS KECIL") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "+77.8% Higher Mass-Specific Energy Demand — Why Small Breed 5mm Elevates Lipid Density to 15.0%",
                  "Kebutuhan Energi per Kg +77,8% Lebih Tinggi — Mengapa Kadar Lemak Ditingkatkan ke 15,0%"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Under allometric scaling (RER = 70 × BW^0.75), a 2.5 kg toy dog expends roughly 55.7 kcal per kg of body weight at rest—+77.8% higher per kg than a 25 kg large dog (~31.3 kcal/kg)—yet holds a tiny stomach volume. Formulating 15.0% Crude Fat (37.0% of modeled ME calories) alongside 28.0% Protein (28.4% of ME) delivers ~3,445 kcal/kg so compact daily portions (41–102 g) sustain blood-glucose and muscular vitality without stomach overload.",
                  "Berdasarkan hukum penskalaan metabolik (RER = 70 × BB^0,75), anjing mungil 2,5 kg membakar sekitar 55,7 kkal per kg berat badan saat istirahat—+77,8% lebih tinggi per kg dibanding anjing besar 25 kg (~31,3 kkal/kg)—namun memiliki kapasitas lambung yang sangat kecil. Formulasi 15,0% Lemak (37,0% proporsi kalori) dan 28,0% Protein menghadirkan ~3.445 kkal/kg agar porsi kecil (41–102 g/hari) mencukupi energi tanpa membebani lambung."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">2.5 kg RER: ~55.7 kcal/kg BW</span>' +
                '<span class="dz-s2-chip">15.0% Fat (37.0% of ME)</span>' +
                '<span class="dz-s2-chip">~3,445 kcal/kg Compact Ration</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-07-allometric-energy-density-lipid.png" alt="Small-Breed Cellular ATP Lipid and Amino Acid Energy Metabolism" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>COMPACT CALORIC DENSITY (~3.45 KCAL/G)</strong>' +
                '<span>' + tx("28.4% Protein ME • 37.0% Lipid ME • 34.5% Digestible NFE ME", "Distribusi Kalori Seimbang untuk Stamina Ras Kecil") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: INDOOR APARTMENT HYGIENE & INTERACTIVE TOY-BREED DAILY GRAM CALCULATOR (IMAGES 08 & 09) */
      '<section id="s6-indoor-portion" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-08-indoor-pad-synbiotic-yucca-hygiene.png" alt="White Bichon Frise in Clean Sunlit Apartment Beside Indoor Yucca" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>INDOOR PAD &amp; APARTMENT HYGIENE</strong>' +
                '<span>' + tx("Triple Synbiotics (Butyrate Stool Firmness) + 60% Yucca Saponins", "Sinbiotik 3 Galur (Feses Padat) + Saponin Yucca 60% Anti-Bau") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("URBAN INDOOR LIVING • MICROBIOME &amp; AMMONIA CONTROL", "HUNIAN APARTEMEN &amp; RUMAH • KONTROL FESES &amp; BAU") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Firm, Easy-Pickup Indoor Stools &amp; Reduced Wee-Pad Odor via Triple Synbiotics + 60% Yucca",
                  "Feses Padat Mudah Dibersihkan &amp; Udara Ruangan Lebih Segar dengan Sinbiotik + Yucca 60%"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "In Indonesian urban homes and apartments where toy dogs use indoor pee-pads, soft smelly stools quickly become a daily frustration. Three acid-tolerant probiotic strains (L. paracasei, B. bifidum, B. longum) plus prebiotics generate colonic butyrate for well-formed stool pickup, while 60%-concentration North American Yucca schidigera inhibits hindgut urease to curb volatile ammonia (NH3) and H2S malodor.",
                  "Pada hunian modern dan apartemen di mana anjing kecil memakai alas pipis (pee-pad) di dalam ruangan, feses lembek dan bau menyengat sangat mengganggu kenyamanan keluarga. Tiga galur probiotik tahan asam (L. paracasei, B. bifidum, B. longum) bersama prebiotik menghasilkan butirat untuk feses padat rapi, sementara ekstrak Yucca schidigera 60% menghambat enzim urease pengurai amonia (NH3)."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div class="dz-s5-calc-panel">' +
              '<span class="dz-s1-eyebrow">' + tx("TOY &amp; SMALL BREED PORTION ESTIMATOR (1.0 – 10.0 KG)", "ESTIMATOR PORSI HARIAN ANJING KECIL (1,0 – 10,0 KG)") + '</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
                tx("Precision 5mm Gram &amp; 1.50 Kg Zipper-Bag Duration Calculator", "Kalkulator Gram Harian Kibble 5mm &amp; Durasi Pouch 1,50 Kg") +
              '</h3>' +
              '<p style="font-size:13.6px;color:var(--dz-muted);margin:0 0 18px;line-height:1.68;">' +
                tx("Modeled at ~3,445 kcal/kg (3.445 kcal/g). Divide the daily gram ration into 2–3 meals (3–4 meals for toy puppies under 2 kg) and keep fresh water available.", "Dihitung pada ~3.445 kkal/kg (3,445 kkal/g). Bagi total gram harian menjadi 2–3 kali makan (3–4 kali untuk puppy mungil <2 kg) disertai air minum segar.") +
              '</p>' +

              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s6-bw">' + tx("Toy / Small Dog Weight (Kg)", "Berat Badan Anjing (Kg)") + '</label>' +
                  '<input type="number" id="dz-s6-bw" min="0.8" max="12.0" step="0.5" value="3.5">' +
                '</div>' +
                '<div class="dz-s5-calc-field">' +
                  '<label for="dz-s6-stage">' + tx("Life-Stage &amp; Activity", "Tahap Usia &amp; Aktivitas") + '</label>' +
                  '<select id="dz-s6-stage">' +
                    '<option value="1.5" selected>' + tx("Neutered / Indoor Adult (1.5× RER)", "Dewasa Rumahan / Steril (1,5× RER)") + '</option>' +
                    '<option value="1.7">' + tx("Active Intact Adult (1.7× RER)", "Dewasa Aktif (1,7× RER)") + '</option>' +
                    '<option value="2.2">' + tx("Growing Toy Puppy (2.2× RER)", "Puppy Pertumbuhan (2,2× RER)") + '</option>' +
                    '<option value="1.3">' + tx("Calm Senior 7+ Yrs (1.3× RER)", "Senior Tenang 7+ Thn (1,3× RER)") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Modeled Daily Ration", "Estimasi Total Harian") + '</small><strong id="dz-s6-grams">~78 g / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Per Meal (2× Daily)", "Takaran per Makan (2×)") + '</small><strong id="dz-s6-meal">~39 g / meal</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("1.50 Kg Zipper Duration", "Durasi Habis Pouch 1,50 Kg") + '</small><strong id="dz-s6-bagdays">~19.2 days</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("70g Trial Sachet Test", "Cakupan 1 Sachet 70g") + '</small><strong id="dz-s6-trial">~1.8 meals</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage06/s6-09-precision-toy-portion-1500g-zipper.png" alt="1.50 Kg NO AIR-HOLE Resealable Zipper Pouch and Brass Scoop" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>4-LAYER NO AIR-HOLE RESEALABLE ZIPPER</strong>' +
                '<span>' + tx("Protects Aroma &amp; Lipid Freshness Across 15–36 Days of Toy-Breed Feeding", "Menjaga Kesegaran Aroma selama 15–36 Hari Pemakaian Anjing Kecil") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5: REFERENCE FEEDING MATRIX & B2B 3-TIER SKU QUOTE CONFIGURATOR (IMAGE 10) */
      '<section id="s6-b2b-skus" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("CLINICAL FEEDING CHART &amp; B2B PALLET ORDERING", "TABEL PORSI KLINIS &amp; PEMESANAN PALET B2B") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Modeled Toy-Breed Daily Feeding Guide &amp; Authorized B2B Packaging Trio",
              "Panduan Porsi Harian Anjing Ras Kecil &amp; Trio Kemasan Resmi Mitra B2B"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Reference values below are modeled from NRC Resting Energy Requirement (70 × BW^0.75) at ~3,445 kcal/kg; adjust ±15% for individual metabolism and Body Condition Score.",
              " Nilai acuan di bawah dihitung dari rumus NRC (70 × BB^0,75) pada ~3.445 kkal/kg; sesuaikan ±15% mengikuti metabolisme individu serta skor kondisi tubuh."
            ) +
          '</p>' +

          '<div class="dz-s2-table-wrap" style="margin-bottom:48px;">' +
            '<table class="dz-s2-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + tx("Body Weight", "Berat Badan") + '</th>' +
                  '<th>' + tx("Resting RER", "RER Dasar") + '</th>' +
                  '<th>' + tx("Growing Puppy (2.2×)", "Puppy Tumbuh (2,2×)") + '</th>' +
                  '<th>' + tx("Indoor / Neutered Adult (1.5×)", "Dewasa Steril / Indoor (1,5×)") + '</th>' +
                  '<th>' + tx("Active Adult (1.7×)", "Dewasa Aktif (1,7×)") + '</th>' +
                  '<th>' + tx("Senior Calm (1.3×)", "Senior Tenang (1,3×)") + '</th>' +
                  '<th>' + tx("1.50 Kg Bag (at 1.5×)", "Durasi 1,50 Kg (1,5×)") + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td><strong>1.5 Kg</strong> (Teacup / Mini)</td><td>~95 kcal</td><td class="dz-s2-mono">~61 g/day</td><td class="dz-s2-mono">~41 g/day</td><td>~47 g/day</td><td>~36 g/day</td><td>~36.6 days</td></tr>' +
                '<tr><td><strong>2.5 Kg</strong> (Chihuahua / Pom)</td><td>~139 kcal</td><td class="dz-s2-mono">~89 g/day</td><td class="dz-s2-mono">~61 g/day</td><td>~69 g/day</td><td>~53 g/day</td><td>~24.6 days</td></tr>' +
                '<tr><td><strong>3.5 Kg</strong> (Maltese / Toy Poodle)</td><td>~179 kcal</td><td class="dz-s2-mono">~114 g/day</td><td class="dz-s2-mono">~78 g/day</td><td>~88 g/day</td><td>~68 g/day</td><td>~19.2 days</td></tr>' +
                '<tr><td><strong>5.0 Kg</strong> (Bichon / Shih Tzu)</td><td>~234 kcal</td><td class="dz-s2-mono">~149 g/day</td><td class="dz-s2-mono">~102 g/day</td><td>~116 g/day</td><td>~88 g/day</td><td>~14.7 days</td></tr>' +
                '<tr><td><strong>6.5 Kg</strong> (Mini Schnauzer / Pug)</td><td>~285 kcal</td><td class="dz-s2-mono">~182 g/day</td><td class="dz-s2-mono">~124 g/day</td><td>~141 g/day</td><td>~108 g/day</td><td>~12.1 days</td></tr>' +
                '<tr><td><strong>8.0 Kg</strong> (French Bulldog / Westie)</td><td>~333 kcal</td><td class="dz-s2-mono">~213 g/day</td><td class="dz-s2-mono">~145 g/day</td><td>~164 g/day</td><td>~126 g/day</td><td>~10.3 days</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:28px;">' +
            '<img src="./storage/stage06/s6-10-small-breed-b2b-sku-trio-pano.png" alt="Small Breed 5mm B2B Packaging Trio: 70g Trial Box, 1.50 Kg Zipper, 15.00 Kg Sack" loading="lazy">' +
          '</div>' +

          '<h3 style="font-size:22px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
            tx("Select Target B2B Format to Request Confidential Partner Terms", "Pilih Format Kemasan B2B untuk Meminta Penawaran Resmi Mitra") +
          '</h3>' +
          '<p style="font-size:14px;color:var(--dz-muted);margin:0;">' +
            tx("Zero Public Price policy enforced by PT. SISTAR Indonesia. Click a format below and connect directly with our B2B Desk.", "Kebijakan Tanpa Harga Publik oleh PT. SISTAR Indonesia. Pilih format di bawah untuk terhubung langsung ke Meja B2B kami.") +
          '</p>' +

          '<div class="dz-pdp-sku-selector" id="dz-s6-sku-cards">' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="70g × 150 Pcs Trial Master Carton (10.50 Kg/box • 5,400 pcs/pallet)">' +
              '<small>TIER 01 • COUNTERTOP CONVERSION</small>' +
              '<strong>70g × 150 Trial Carton</strong>' +
              '<span>' + tx("10.50 Kg master box • 36 boxes (5,400 sachets) per full pallet • ~2 full meals for a 3.5 kg toy dog", "Karton induk 10,50 Kg • 36 boks (5.400 pcs) per palet • Cukup ~2x makan uji lahap anjing 3,5 kg") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt is-selected" data-sku-label="1.50 Kg Retail Zipper Pouch (10 bags/box • 360 bags/pallet)">' +
              '<small>TIER 02 • CORE RETAIL HERO</small>' +
              '<strong>1.50 Kg Resealable Zipper</strong>' +
              '<span>' + tx("10 bags/box (15.0 Kg) • 36 boxes (360 bags = 540 Kg) per pallet • 4-layer NO AIR-HOLE barrier", "10 sak/boks (15,0 Kg) • 36 boks (360 sak = 540 Kg) per palet • Laminasi 4-lapis NO AIR-HOLE") + '</span>' +
            '</button>' +
            '<button type="button" class="dz-pdp-sku-opt" data-sku-label="15.00 Kg Breeder & Salon Air-Valve Sack (60 sacks/pallet)">' +
              '<small>TIER 03 • BREEDER, HOTEL &amp; SALON</small>' +
              '<strong>15.00 Kg One-Way Air-Valve</strong>' +
              '<span>' + tx("60 heavy-duty sacks (900 Kg) per pallet • Precision one-way degassing valve blocking humidity", "60 sak besar (900 Kg) per palet • Katup buang satu arah penangkal lembap tropis") + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" id="dz-s6-wa-cta" href="#" target="_blank" rel="noopener">💬 ' + tx("Request Small-Breed 5mm B2B Offer via WhatsApp →", "Minta Penawaran B2B Small-Breed 5mm via WhatsApp →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '?sku=DOG-SMALL-5MM">' + tx("Add to Multi-SKU Smart Inquiry Form →", "Masukkan ke Formulir Multi-SKU →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("product__dazzle-lamb-rice-dog-food.html") + '">' + tx("Next Formula: Dog All-Stage 7mm →", "Formula Berikutnya: Anjing Semua Usia 7mm →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE ARCHIVE DIVIDER FOR ORIGINAL <main> CONTENT & IMAGES */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL PRODUCT SPECIFICATION ARCHIVE (EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP SPESIFIKASI PRODUK ASLI (TEKS &amp; GAMBAR ASLI TETAP DIPERTAHANKAN DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Bind Toy-Breed Calculator */
    var bwInput = document.getElementById("dz-s6-bw");
    var stSelect = document.getElementById("dz-s6-stage");
    function updateToyCalc() {
      var bw = parseFloat(bwInput.value);
      if (isNaN(bw) || bw < 0.5) bw = 0.5;
      if (bw > 20) bw = 20;
      var mult = parseFloat(stSelect.value) || 1.5;
      var rer = 70.0 * Math.pow(bw, 0.75);
      var der = rer * mult;
      var grams = Math.max(15, Math.round(der / (ME_KCAL_KG / 1000.0)));
      var perMeal = Math.round(grams / 2.0);
      var bagDays = (1500.0 / grams).toFixed(1);
      var trialMeals = ((70.0 / grams) * 2.0).toFixed(1);

      document.getElementById("dz-s6-grams").textContent   = "~" + grams + (isId ? " g / hari" : " g / day");
      document.getElementById("dz-s6-meal").textContent    = "~" + perMeal + (isId ? " g / makan" : " g / meal");
      document.getElementById("dz-s6-bagdays").textContent = "~" + bagDays + (isId ? " hari" : " days");
      document.getElementById("dz-s6-trial").textContent   = "~" + trialMeals + (isId ? "x makan" : " meals");
    }
    if (bwInput && stSelect) {
      bwInput.addEventListener("input", updateToyCalc);
      stSelect.addEventListener("change", updateToyCalc);
      updateToyCalc();
    }

    /* Bind 3-Tier B2B SKU Selector & WhatsApp CTA */
    var waBtn = document.getElementById("dz-s6-wa-cta");
    function syncWaHref() {
      if (!waBtn) return;
      var msg = tx(
        "Hello PT. SISTAR Indonesia (sisPet B2B Desk), please share confidential B2B wholesale / RPF terms for DAZZLE Dog Small Breed Lamb & Rice (5mm) — Preferred Format: " + selectedSkuTier,
        "Halo PT. SISTAR Indonesia (sisPet B2B Desk), mohon informasi harga mitra B2B / RPF untuk DAZZLE Dog Small Breed Lamb & Rice (5mm) — Format Pilihan: " + selectedSkuTier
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
    document.addEventListener("DOMContentLoaded", renderStage6SmallBreed);
  } else {
    renderStage6SmallBreed();
  }
})();