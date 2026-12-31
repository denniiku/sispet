/* ==========================================================================
   DAZZLE Stage 1 — Flagship Clinical Nutrition & B2B Editorial Showcase
   - Injects spacious 10-image scientific dossier into index.html (EN) & id__index.html (ID)
   - Preserves 100% of existing <main> content untouched below a clean editorial divider
   ========================================================================== */
(function () {
  "use strict";

  var pathName = (window.location.pathname.split("/").pop() || "index.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }

  function renderStage1Flagship() {
    if (document.getElementById("dz-stage1-editorial")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var wrap = document.createElement("div");
    wrap.id = "dz-stage1-editorial";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* SECTION 1: REFINED CLINICAL HERO (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("KOREAN CLINICAL PET NUTRITION • 100% PORK-FREE", "NUTRISI KLINIS HEWAN KOREA • 100% BEBAS BABI") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "Precision Biochemical Nutrition for Cats &amp; Dogs — Crafted in Korea, Built for Indonesia B2B",
                  "Nutrisi Biokimia Presisi untuk Kucing &amp; Anjing — Diformulasikan di Korea untuk Mitra B2B Indonesia"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Manufactured at SAJO DONGAONE's HACCP Dangjin Plant and officially imported by PT. SISTAR Indonesia (sisPet Inc.). DAZZLE pairs 100% Pork-Free bio-available proteins with 99.15% pure animal-oil vacuum infusion, 3rd-generation triple synbiotics, Boswellia AKBA + MSM joint protection, and tropical NO AIR-HOLE barrier engineering.",
                  "Diproduksi di pabrik HACCP SAJO DONGAONE Dangjin dan diimpor resmi oleh PT. SISTAR Indonesia (sisPet Inc.). DAZZLE memadukan protein 100% Bebas Babi berdaya serap tinggi dengan pelapisan vakum 99,15% minyak hewani murni, tiga galur sinbiotik generasi ke-3, proteksi sendi Boswellia AKBA + MSM, serta kemasan kedap iklim tropis NO AIR-HOLE."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="' + route("shop.html") + '">' + tx("Explore 5 Clinical Formulas →", "Jelajahi 5 Formula Klinis →") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Request B2B &amp; 70g Trial Box", "Minta Penawaran B2B &amp; Sampel 70g") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-01-hero-clinical-duo.png" alt="DAZZLE Clinical Canine and Feline Nutrition">' +
              '<div class="dz-s1-caption">' +
                '<strong>SAJO DONGAONE × PT. SISTAR INDONESIA</strong>' +
                '<span>' + tx("Zero Public Price Policy • B2B Margin Protection", "Kebijakan Tanpa Harga Publik • Proteksi Margin Mitra") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-kpi-grid">' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">100% Pork-Free</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Clean Lamb, Poultry &amp; Salmon", "Domba, Ayam &amp; Salmon Bersih") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Formulated specifically for Indonesian household peace of mind with zero porcine derivatives.", "Dirancang khusus tanpa turunan babi sehingga aman dan nyaman bagi rumah tangga Indonesia.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">&gt;85% Digestibility</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Verified Enteric Absorption", "Daya Cerna Usus Teruji") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("High-purity proteins paired with Daesang PROTAM fermented amino acids and 3rd-gen synbiotics.", "Protein kemurnian tinggi dengan asam amino fermentasi Daesang PROTAM dan sinbiotik generasi ke-3.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">99.15% Lipid Purity</div>' +
              '<div class="dz-s1-kpi-title">' + tx("DAZZLE Palatability Premix", "Premiks Palatabilitas DAZZLE") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Post-extrusion vacuum-infused animal oil supporting 2–4x intake benchmarks without excess sodium.", "Infusi vakum minyak hewani murni yang mendorong nafsu makan 2–4x lebih baik tanpa kelebihan garam.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">70g × 150 Trial</div>' +
              '<div class="dz-s1-kpi-title">' + tx("10.50 Kg B2B Conversion Engine", "Mesin Konversi Sampel 10,50 Kg") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("1.50 Kg retail zipper pouches, 15.00 Kg breeder air-valve sacks, and 70g palatability trial cartons.", "Kemasan ritel 1,50 Kg, sak 15,00 Kg katup udara, dan karton sampel uji palatabilitas 70g.") + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: SAJO DONGAONE FACILITY & 100% PORK-FREE PROTEIN BIOCHEMISTRY (IMAGES 02 & 03) */
      '<section class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-02-sajo-dangjin-aerial.png" alt="SAJO DONGAONE Korean Pet Food Plant" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>DANGJIN HACCP PLANT • SOUTH KOREA</strong>' +
                '<span>' + tx("KFIA Accredited COA &amp; MAFRA Export Quarantine", "COA Terakreditasi KFIA &amp; Karantina Ekspor MAFRA") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("MANUFACTURING GOVERNANCE • 20+ YEARS EXPERTISE", "TATA KELOLA MANUFAKTUR • PENGALAMAN 20+ TAHUN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Direct Korean Factory Engineering by SAJO DONGAONE",
                  "Rekayasa Pabrik Langsung Korea oleh SAJO DONGAONE"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Unlike third-party brokered kibble with inconsistent batch quality, DAZZLE is produced on SAJO DONGAONE's dedicated Dangjin extrusion and post-drying vacuum-coating lines. Every export batch operates on an order-based Fresh-Batch model backed by Korean Feed Ingredients Association (KFIA) proximate analysis and MAFRA veterinary export certification.",
                  "Berbeda dari pakan perantara dengan kualitas batch yang fluktuatif, DAZZLE diproduksi langsung di lini ekstrusi dan pelapisan vakum SAJO DONGAONE Dangjin. Setiap pengiriman menggunakan sistem Fresh-Batch berbasis pesanan dengan sertifikasi analisis nutrisi resmi KFIA serta sertifikat kesehatan ekspor pemerintah Korea (MAFRA)."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-secondary" href="' + route("manufacturing-ingredients.html") + '">' + tx("Inspect SAJO Facility &amp; COA Standards →", "Pelajari Fasilitas SAJO &amp; Standar COA →") + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("AMINO ACID BIOAVAILABILITY • PEPSIN DIGESTIBILITY", "BIOAVAILABILITAS ASAM AMINO • DAYA CERNA PEPSIN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "100% Pork-Free Clean Proteins &amp; Fermented L-Amino Acid Absorption",
                  "Protein Murni 100% Bebas Babi &amp; Penyerapan L-Asam Amino Fermentasi"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Crude protein percentage alone means little if nitrogen comes from indigestible keratin or high-ash bone residue. DAZZLE combines low-allergen Australian lamb, Charmfre high-purity Korean poultry meal (screened for low Volatile Basic Nitrogen, <15% ash, and >85% pepsin digestibility standard), raw salmon EPA/DHA, and Daesang PROTAM fermented amino acids (>70% CP, rich in free L-Lysine and L-Glutamic Acid) for rapid brush-border absorption across the small intestine.",
                  "Angka protein kasar semata tidak bermakna bila berasal dari residu sulit cerna atau kadar abu tulang tinggi. DAZZLE memadukan daging domba rendah alergi, tepung unggas murni Charmfre Korea (dikontrol ketat pada VBN rendah, kadar abu <15%, dan standar daya cerna pepsin >85%), salmon kaya EPA/DHA, serta asam amino fermentasi Daesang PROTAM (kaya L-Lysine &amp; L-Glutamic Acid bebas) untuk penyerapan optimal di vili usus halus."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-03-porkfree-raw-proteins.png" alt="100% Pork-Free Raw Salmon, Chicken, Lamb and Rice" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CLEAN PROTEIN ANATOMY</strong>' +
                '<span>' + tx("0% Pork • Controlled Low-Ash &amp; Low-VBN Raw Inputs", "0% Babi • Bahan Baku Rendah Abu &amp; Kesegaran VBN Terjaga") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: 4 PROPRIETARY NUTRITIONAL BIOCHEMISTRY PILLARS (IMAGES 04, 05, 06, 07) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("CLINICAL NUTRITIONAL BIOCHEMISTRY • 4 CORE MECHANISMS", "BIOKIMIA NUTRISI KLINIS • 4 MEKANISME UTAMA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Four Proprietary Biochemical Systems Inside Every Kibble",
              "Empat Sistem Biokimia Fungsional di Dalam Setiap Butir Kibble"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Each formula targets cellular and physiological pathways—taste-receptor neurobiology, colonic short-chain fatty acid production, synovial leukotriene modulation, and enzymatic ammonia binding.",
              "Setiap formula bekerja secara terukur pada jalur fisiologis: reseptor rasa umami, produksi asam lemak rantai pendek di usus, modulasi enzim peradangan sendi, hingga pengikatan amonia penyebab bau kotoran."
            ) +
          '</p>' +

          '<div class="dz-s1-pillar-grid">' +
            /* Pillar 1 */
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage01/s1-04-premix-vacuum-oil-infusion.png" alt="DAZZLE Premix 99.15% Animal Oil Vacuum Infusion" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">PILLAR 01 • UMAMI &amp; LIPID PHYSIOLOGY</span>' +
                  '<h3>' + tx("DAZZLE Palatability Premix (99.15% Pure Animal Oil)", "Premiks Palatabilitas DAZZLE (99,15% Minyak Hewani Murni)") + '</h3>' +
                  '<p>' +
                    tx(
                      "Conventional kibbles spray surface digests or excessive sodium chloride to force intake. DAZZLE uses post-drying vacuum pressure differential to draw 99.15% pure animal oil and fermented L-glutamate deep into the kibble's micro-pores—activating feline and canine T1R1/T1R3 umami taste receptors while encouraging healthy voluntary water intake without kidney sodium overload.",
                      "Pakan konvensional sering menyemprotkan perisa sintetis atau garam berlebih di permukaan. DAZZLE menggunakan tekanan vakum pasca-pengeringan untuk meresapkan 99,15% minyak hewani murni dan L-glutamat fermentasi hingga ke pori terdalam kibble—mengaktifkan reseptor umami T1R1/T1R3 sekaligus mendorong konsumsi air minum alami tanpa membebani ginjal."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Lipid Composition:", "Komposisi Lipid:") + '</strong> ' + tx("99.15% purified animal lipid + 0.85% natural antioxidant carrier", "99,15% minyak hewani murni + 0,85% pembawa antioksidan alami") + '</li>' +
                  '<li><strong>' + tx("Feeding Response:", "Respons Konsumsi:") + '</strong> ' + tx("2–4x voluntary intake benchmark across picky small breeds &amp; indoor cats", "Tingkat lahap 2–4x lebih tinggi pada anjing ras kecil &amp; kucing pemilih") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            /* Pillar 2 */
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage01/s1-05-triple-synbiotics-gut-barrier.png" alt="3rd-Gen Triple Synbiotics and Gut Tight Junctions" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">PILLAR 02 • MICROBIOME &amp; SCFA ENTEROCYTE CARE</span>' +
                  '<h3>' + tx("3rd-Gen Triple Synbiotics &amp; Butyrate Mucosal Shield", "Sinbiotik Tiga Galur Generasi ke-3 &amp; Pelindung Mukosa Usus") + '</h3>' +
                  '<p>' +
                    tx(
                      "Combines three gastric-acid and bile-tolerant strains (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum) with selective prebiotic oligosaccharides. Together they ferment dietary fibers into Short-Chain Fatty Acids (especially butyrate)—fueling enterocytes, reinforcing ZO-1/Occludin tight junctions, supporting GALT gut immunity, and maintaining firm stool consistency.",
                      "Menggabungkan tiga galur bakteri tahan asam lambung &amp; empedu (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum) bersama oligosakarida prebiotik. Sinergi ini memicu produksi Asam Lemak Rantai Pendek (butirat) yang menutrisi sel epitel usus, memperkuat ikatan rapat mukosa (tight junction), menjaga imunitas GALT, dan menghasilkan feses padat sehat."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Active Strains:", "Galur Aktif:") + '</strong> <em>L. paracasei</em> + <em>B. bifidum</em> + <em>B. longum</em> + Prebiotic FOS/MOS</li>' +
                  '<li><strong>' + tx("Clinical Outcome:", "Hasil Pencernaan:") + '</strong> ' + tx("Supports &gt;85% nutrient digestibility &amp; lowers loose-stool episodes during diet transitions", "Mendukung daya cerna &gt;85% &amp; meminimalkan risiko diare saat pergantian pakan") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            /* Pillar 3 */
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage01/s1-06-boswellia-msm-joint-matrix.png" alt="Boswellia Serrata Resin and MSM Joint Cartilage Science" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">PILLAR 03 • CHONDROCYTE &amp; SYNOVIAL BIOCHEMISTRY</span>' +
                  '<h3>' + tx("Boswellia Serrata (AKBA) + MSM Dual Cartilage Matrix", "Matriks Pelindung Sendi Ganda Boswellia (AKBA) + MSM") + '</h3>' +
                  '<p>' +
                    tx(
                      "Toy breeds prone to patellar luxation and aging companions face daily articular cartilage wear. Boswellia serrata supplies AKBA (3-O-acetyl-11-keto-beta-boswellic acid), which modulates the 5-lipoxygenase (5-LOX) inflammatory enzyme pathway, while bio-available organic sulfur (MSM) donates essential disulfide cross-links for glycosaminoglycan (GAG), proteoglycan, and collagen synthesis.",
                      "Ras anjing kecil yang rentan pergeseran tempurung lutut (patella) serta hewan senior membutuhkan nutrisi sendi harian. Ekstrak Boswellia serrata menyuplai AKBA yang menghambat jalur enzim peradangan 5-LOX, sedangkan sulfur organik (MSM) menyediakan ikatan disulfida penting bagi pembentukan glikosaminoglikan (GAG) dan kolagen tulang rawan."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Anti-5-LOX Action:", "Modulasi 5-LOX:") + '</strong> ' + tx("Boswellic acid AKBA comforts joint capsule mobility without gastric irritation", "Asam boswellic AKBA menjaga kelenturan sendi secara alami dan aman di lambung") + '</li>' +
                  '<li><strong>' + tx("Structural Sulfur:", "Sulfur Struktural:") + '</strong> ' + tx("MSM (Methylsulfonylmethane) reinforces cartilage shock-absorption resilience", "MSM memperkuat bantalan tulang rawan dan pemulihan ligamen harian") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +

            /* Pillar 4 */
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img"><img src="./storage/stage01/s1-07-yucca-saponin-odor-control.png" alt="North American Yucca Schidigera Saponin Odor Control" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">PILLAR 04 • UREASE INHIBITION &amp; INDOOR HYGIENE</span>' +
                  '<h3>' + tx("60% High-Concentration North American Yucca Saponins", "Saponin Yucca Amerika Utara Konsentrasi Tinggi 60%") + '</h3>' +
                  '<p>' +
                    tx(
                      "Indoor apartment and urban living demand effective fecal and litter-box odor management. DAZZLE incorporates 60%-grade North American Yucca schidigera extract rich in steroidal saponins and polyphenols that inhibit microbial urease enzymes in the hindgut and directly bind volatile ammonia (NH3) and hydrogen sulfide (H2S) before odor escapes.",
                      "Pemeliharaan hewan di dalam rumah dan apartemen membutuhkan pengendalian bau kotoran yang efektif. DAZZLE menggunakan ekstrak Yucca schidigera Amerika Utara berkadar 60% yang kaya saponin steroid untuk menghambat enzim urease mikroba di usus belakang serta mengikat gas amonia (NH3) dan hidrogen sulfida (H2S) pemicu bau menyengat."
                    ) +
                  '</p>' +
                '</div>' +
                '<ul class="dz-s1-spec-list">' +
                  '<li><strong>' + tx("Active Phytochemical:", "Fitokimia Aktif:") + '</strong> ' + tx("60% North American Yucca schidigera steroidal saponin complex", "Kompleks saponin steroid Yucca schidigera Amerika Utara murni 60%") + '</li>' +
                  '<li><strong>' + tx("Household Benefit:", "Manfaat Hunian:") + '</strong> ' + tx("Noticeably cleaner litter-box &amp; indoor pad air quality within 7–14 days", "Udara ruang dan kotak pasir kucing jauh lebih segar dalam 7–14 hari pemakaian") + '</li>' +
                '</ul>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: 4-GEOMETRY KIBBLE BIOMECHANICS (IMAGE 08) */
      '<section class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("KIBBLE BIOMECHANICS &amp; SURFACE-AREA ENGINEERING", "BIOMEKANIKA KIBBLE &amp; REKAYASA LUAS PERMUKAAN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Tailored Kibble Geometry for Jaw Mechanics, Dental Shear &amp; Urinary pH",
                  "Geometri Kibble Presisi Sesuai Rahang, Pembersihan Karang Gigi &amp; pH Kemih"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Kibble diameter and density directly govern mastication safety and enzymatic breakdown speed. Reducing kibble diameter from 7mm to 5mm increases the spherical surface-area-to-volume ratio by approximately 40%—allowing gastric proteases and lipases to penetrate faster in toy breeds, while 7mm dental crunch kibbles, feline triangles, and 18%-moisture soft cubes serve distinct physiological roles.",
                  "Ukuran dan kepadatan kibble menentukan keamanan mengunyah serta kecepatan kerja enzim pencernaan. Memperkecil diameter dari 7mm ke 5mm meningkatkan rasio luas permukaan terhadap volume sekitar 40% sehingga enzim lambung bekerja lebih cepat pada anjing ras kecil, sementara kibble 7mm, segitiga kucing, dan kubus lembut 18% kelembapan melayani fungsi klinis spesifik."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="' + route("pet-food.html") + '">' + tx("Full Nutrient &amp; Guaranteed Analysis Dossier →", "Lihat Analisis Nutrisi Lengkap 5 Formula →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-08-four-kibble-geometry-scale.png" alt="4 Kibble Geometries: 5mm, 7mm, Cat Triangle, Soft Cube" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>4 ENGINEERED KIBBLE ARCHITECTURES</strong>' +
                '<span>5mm Micro • 7mm Dental • Feline Triangle • 18% Moist Soft Cube</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-geo-grid">' +
            '<div class="dz-s1-geo-box">' +
              '<span>01 • SMALL BREED DOG (28% CP)</span>' +
              '<h4>5mm Micro-Kibble</h4>' +
              '<p>' + tx("Sized for toy-breed jaws (&lt;5–7 kg) with +40% surface-area-to-volume ratio vs. 7mm spheres to prevent gulping choking and speed enzymatic digestion.", "Ukuran pas bagi rahang ras mungil dengan rasio area kontak enzim ~40% lebih luas dibanding 7mm guna mencegah tersedak &amp; mempercepat cerna.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-geo-box">' +
              '<span>02 • ALL-STAGE DOG (28% CP)</span>' +
              '<h4>7mm Dental Crunch</h4>' +
              '<p>' + tx("Structured crisp porosity provides mechanical plaque brushing alongside balanced 1:1 Calcium-to-Phosphorus, L-Carnitine fat metabolism, and oral Propolis.", "Tekstur renyah terukur membantu mengikis plak gigi disertai rasio Kalsium:Fosfor 1:1, L-Karnitin pembakar lemak, dan Propolis kesehatan mulut.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-geo-box">' +
              '<span>03 • ALL-STAGE CAT (32% CP)</span>' +
              '<h4>FLUTD Feline Triangle</h4>' +
              '<p>' + tx("Easy feline tongue pickup with essential Taurine, Cranberry PACs, controlled Magnesium, and target slightly acidic urinary pH (6.2–6.4) + hairball fiber.", "Mudah diangkat lidah kucing dengan Taurin esensial, Cranberry, kontrol Magnesium &amp; target pH urin sedikit asam (6,2–6,4) pencegah FLUTD.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-geo-box">' +
              '<span>04 • 2ND-GEN FUNCTIONAL SOFT</span>' +
              '<h4>18% Moist Hand-Cut Cube</h4>' +
              '<p>' + tx("Slow-baked hydrolyzed low-molecular peptides (zero dust, zero added sugar): Tear Stains (Dandelion &amp; Hyaluronic Acid) and Bronchi (Korean Pear Luteolin).", "Peptida terhidrolisis molekul rendah berpanggang lambat (tanpa debu/gula): Tear Stains (Dandelion) &amp; Bronchi (Luteolin Buah Pir Korea).") + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5: TROPICAL NO AIR-HOLE PACKAGING & INDONESIA B2B ECOSYSTEM (IMAGES 09 & 10) */
      '<section class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-09-no-airhole-tropical-barrier.png" alt="NO AIR-HOLE Tropical Barrier Valve Packaging" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>TROPICAL LIPID OXIDATION SHIELD</strong>' +
                '<span>' + tx("1.50 Kg Zipper Bag • 15.00 Kg One-Way Air-Valve Sack", "Zipper 1,50 Kg • Sak Katup Udara Satu Arah 15,00 Kg") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("TROPICAL SHELF-LIFE SCIENCE • 18 MONTHS", "SAINS KETAHANAN IKLIM TROPIS • 18 BULAN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "NO AIR-HOLE Multi-Layer Barrier Against Tropical Humidity &amp; Lipid Rancidity",
                  "Teknologi Kemasan NO AIR-HOLE Penangkal Lembap Tropis &amp; Ketengikan Lemak"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Many bulk pet food bags punch micro pin-holes to flatten pallets—allowing Indonesia's 75–90% relative humidity, oxygen, mold spores, and warehouse pests to oxidize animal fats (spiking Acid Value and Peroxide Value). DAZZLE eliminates pin-holes completely, utilizing high-barrier multi-layer films with resealable 1.50 Kg zippers and precision 15.00 Kg one-way degassing valves.",
                  "Banyak karung pakan melubangi kemasan dengan jarum mikro agar mudah ditumpuk—membuat kelembapan tropis Indonesia (75–90% RH), oksigen, jamur, dan kutu gudang mengoksidasi lemak pakan hingga tengik. DAZZLE meniadakan lubang udara (NO AIR-HOLE) melalui film berlapis kedap tinggi dengan zipper 1,50 Kg dan katup satu arah presisi pada kemasan 15,00 Kg."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PT. SISTAR INDONESIA • B2B CHANNEL ARCHITECTURE", "PT. SISTAR INDONESIA • ARSITEKTUR KANAL B2B") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Zero Public Price Protection, 3-Month Fresh-Batch RPF &amp; 5,400-Pack Trial Support",
                  "Proteksi Margin Mitra, Pasokan Segar RPF &amp; Dukungan 5.400 Sampel Uji Coba"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "We protect independent pet shops, veterinary clinics, grooming salons, and regional distributors by withholding wholesale/retail price tags from public web pages. Full 20ft FCL (10-pallet) and Rolling Purchase Forecast (RPF) partners gain fresh made-to-order Korean batches, 70g × 150 trial conversion cartons, and SISTAR Fair co-marketing benefits.",
                  "Kami melindungi margin pet shop ritel, klinik hewan, salon grooming/breeder, dan distributor regional dengan tidak menampilkan harga grosir di situs publik. Mitra kontainer 20 kaki (10 palet) dan perencanaan RPF memperoleh produksi batch segar langsung pabrik Korea, karton sampel 70g × 150 pcs untuk konversi cepat di toko, serta dukungan promosi SISTAR Fair."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="' + route("b2b-partnership.html") + '">' + tx("Explore B2B &amp; RPF Program →", "Pelajari Program B2B &amp; RPF →") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="' + route("contact-us.html") + '">' + tx("Open Smart SKU Inquiry Builder →", "Buka Formulir Permintaan SKU →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage01/s1-10-indonesia-b2b-vet-petshop.png" alt="Indonesia Veterinary Clinic and Premium Pet Shop B2B Display" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>OMNICHANNEL B2B SELL-OUT ENGINE</strong>' +
                '<span>' + tx("Pet Shops • Vet Clinics • Breeders &amp; Spas • Regional Distributors", "Pet Shop • Klinik Hewan • Breeder &amp; Spa • Distributor Regional") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE DIVIDER INTRODUCING PRESERVED ORIGINAL PAGE SECTIONS */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("COMPLETE BRAND ARCHIVE &amp; PRODUCT HIGHLIGHTS (ORIGINAL DETAILS PRESERVED)", "ARSIP LENGKAP MEREK &amp; SOROTAN PRODUK (DETAIL ASLI TETAP DIPERTAHANKAN)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage1Flagship);
  } else {
    renderStage1Flagship();
  }
})();