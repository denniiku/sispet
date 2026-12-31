/* ==========================================================================
   DAZZLE Stage 4 — Brand Philosophy, Preventive Lifespan Science & CEO Message
   Target Pages: vision-mission.html, about-dazzle.html, ceo-message.html,
                 auto-draft.html (+ id__* Bahasa Indonesia counterparts)
   - Non-destructively prepends 5 spacious editorial & biogerontology sections
     using 10 sisPet-stamped visuals in storage/stage04/
   - Preserves 100% of existing <main> content and existing images untouched below
   ========================================================================== */
(function () {
  "use strict";

  var pathName = (window.location.pathname.split("/").pop() || "vision-mission.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  var baseFile = isId ? pathName.replace(/^id__/, "") : pathName;
  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }

  function renderStage4Vision() {
    if (document.getElementById("dz-stage4-vision")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;

    var curTab = "vision";
    if (baseFile.indexOf("about") !== -1) curTab = "about";
    if (baseFile.indexOf("ceo") !== -1 || baseFile.indexOf("auto-draft") !== -1) curTab = "ceo";

    var wrap = document.createElement("div");
    wrap.id = "dz-stage4-vision";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* QUICK ANCHOR BAR */
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("BRAND &amp; VISION INDEX:", "INDEKS VISI &amp; FILOSOFI:") + '</span>' +
        '<a href="#s4-preventive-sci">' + tx("01. Mitochondrial Longevity Science", "01. Sains Umur Panjang Seluler") + '</a>' +
        '<a href="#s4-clinical-roots">' + tx("02. Clinic, Gut–Brain &amp; Salon Roots", "02. Validasi Klinik &amp; Poros Usus-Otak") + '</a>' +
        '<a href="#s4-b2b-charter">' + tx("03. Zero-Price &amp; 70g Trial Charter", "03. Piagam B2B &amp; Sampel 70g") + '</a>' +
        '<a href="#s4-ceo-stewardship">' + tx("04. Executive Message &amp; RPF Trust", "04. Pesan Direksi &amp; Komitmen RPF") + '</a>' +
        '<a href="#s4-kr-id-corridor">' + tx("05. Korea–Indonesia Corridor", "05. Koridor Korea–Indonesia") + '</a>' +
      '</div></div>' +

      /* HERO: BRAND VISION & SUB-PAGE SWITCHER (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s4-subnav" role="navigation" aria-label="Brand Heritage Pages">' +
            '<a href="' + route("vision-mission.html") + '"' + (curTab === "vision" ? ' class="is-current"' : '') + '>' + tx("Vision &amp; Mission", "Visi &amp; Misi") + '</a>' +
            '<a href="' + route("about-dazzle.html") + '"' + (curTab === "about" ? ' class="is-current"' : '') + '>' + tx("About DAZZLE Heritage", "Tentang Warisan DAZZLE") + '</a>' +
            '<a href="' + route("ceo-message.html") + '#s4-ceo-stewardship"' + (curTab === "ceo" ? ' class="is-current"' : '') + '>' + tx("Director &amp; CEO Message", "Pesan Eksekutif &amp; CEO") + '</a>' +
          '</div>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PREVENTIVE CLINICAL NUTRITION • 20+ YEARS ANIMAL HEALTH ROOTS", "NUTRISI PREVENTIF HARIAN • 20+ TAHUN PENGALAMAN KESEHATAN HEWAN") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "Daily Bowl as Preventive Medicine — Extending Healthy Companion Lifespan Through Biochemical Honesty",
                  "Mangkuk Harian sebagai Nutrisi Preventif — Memperpanjang Masa Hidup Sehat Hewan Kesayangan"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "DAZZLE was founded on a clinical conviction shared by SAJO DONGAONE's Korean nutritionists and sisPet Inc. (*sc- sistar company) / PT. SISTAR Indonesia: chronic urinary crystals, toy-breed patellar wear, tear-stain porphyrin oxidation, and sensitive digestion are far more effectively addressed every morning in the food bowl than after clinical breakdown.",
                  "DAZZLE lahir dari keyakinan klinis bersama antara pakar nutrisi SAJO DONGAONE Korea dan sisPet Inc. (*sc- sistar company) / PT. SISTAR Indonesia: risiko batu kemih kucing, keausan sendi lutut ras kecil, oksidasi noda air mata, serta pencernaan sensitif jauh lebih bijak dijaga setiap hari melalui mangkuk pakan dibanding menunggu gangguan klinis muncul."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="#s4-ceo-stewardship">' + tx("Read Executive Partnership Message ↓", "Baca Pesan Kemitraan Eksekutif ↓") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="' + route("pet-food.html") + '">' + tx("Explore 8 Biochemical Modules →", "Pelajari 8 Modul Biokimia →") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-01-vision-editorial-hero.png" alt="DAZZLE Preventive Lifespan Veterinary Nutrition Lounge">' +
              '<div class="dz-s1-caption">' +
                '<strong>VISION • HEALTHSPAN OVER LIFESPAN</strong>' +
                '<span>' + tx("sisPet Inc. × PT. SISTAR Indonesia • SAJO DONGAONE Korea", "sisPet Inc. × PT. SISTAR Indonesia • SAJO DONGAONE Korea") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-kpi-grid">' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">20+ / 10+ Yrs</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Korea &amp; Indonesia Field Roots", "Akar Lapangan Korea &amp; Indonesia") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Over 20 years in animal healthcare manufacturing/distribution and 10+ years operating across Indonesia.", "Lebih dari 20 tahun di industri kesehatan hewan dan 10+ tahun pengalaman langsung di pasar Indonesia.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">4.9/5 • 92%</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Korean Market Benchmark", "Tolok Ukur Kepuasan di Korea") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Reported 4.9/5 satisfaction rating and 92% repeat-purchase benchmark in Korean companion households.", "Tolok ukur rating konsumen 4,9/5 dengan tingkat pembelian ulang 92% di pasar Korea.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">Pork-Free</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Clean Cultural &amp; Clinical Fit", "Formulasi Bersih Bebas Babi") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Formulated strictly with Australian lamb, Korean poultry, and marine salmon for Indonesian households.", "Menggunakan domba Australia, unggas murni Korea, dan salmon laut yang ramah rumah tangga Indonesia.") + '</p>' +
            '</div>' +
            '<div class="dz-s1-kpi-card">' +
              '<div class="dz-s1-kpi-num">B2B Protected</div>' +
              '<div class="dz-s1-kpi-title">' + tx("Zero Public Price Governance", "Tata Kelola Tanpa Harga Publik") + '</div>' +
              '<p class="dz-s1-kpi-desc">' + tx("Wholesale margins reserved for authorized distributors, pet shops, vet clinics, and grooming salons.", "Melindungi margin sehat bagi distributor, pet shop ritel, klinik hewan, dan salon grooming mitra.") + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: BIOGERONTOLOGY & MITOCHONDRIAL CELLULAR LONGEVITY SCIENCE (IMAGES 02 & 03) */
      '<section id="s4-preventive-sci" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:88px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-02-korean-clinical-rd-heritage.png" alt="Korean Veterinary Apothecary and Preventive Nutrition Research" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>ORGAN-RESERVE NUTRITION PHILOSOPHY</strong>' +
                '<span>' + tx("Renal • Urinary • Articular • Enteric • Dermal Homeostasis", "Homeostasis Ginjal • Kemih • Sendi • Usus • Kulit") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PHILOSOPHY 01 • PREVENTIVE ORGAN-RESERVE SCIENCE", "FILOSOFI 01 • SAINS CADANGAN FUNGSI ORGAN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Why True Brand Luxury Is Low Organ Burden Over a 15-Year Companion Lifespan",
                  "Kemewahan Nutrisi Sejati Adalah Rendahnya Beban Organ Selama 15 Tahun Usia Hewan"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "In veterinary biogerontology, sub-clinical organ strain accumulates silently years before bloodwork abnormalities appear. High-ash carcass meals burden renal phosphorus filtration, excessive sodium masks bland kibble at the expense of blood pressure, and alkaline mineral imbalances seed feline urinary crystals. DAZZLE's mission is to formulate clean daily nutrition that respects physiological thresholds across every life stage.",
                  "Dalam ilmu penuaan veteriner, beban organ sub-klinis menumpuk perlahan bertahun-tahun sebelum gejala muncul. Tepung tulang berkadar abu tinggi membebani filtrasi fosfor ginjal, garam berlebih memaksa hewan makan dengan risiko tekanan darah, dan ketidakseimbangan mineral memicu kristal kemih kucing. Misi DAZZLE adalah merancang pakan harian bersih yang menjaga cadangan fungsi organ jangka panjang."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("CELLULAR BIOCHEMISTRY • MITOCHONDRIAL ROS &amp; LIPID INTEGRITY", "BIOKIMIA SELULER • PROTEKSI MITOKONDRIA &amp; ANTIOKSIDAN") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx(
                  "Quenching Mitochondrial Reactive Oxygen Species (ROS) &amp; Supporting Beta-Oxidation",
                  "Menangkal Radikal Bebas Mitokondria (ROS) &amp; Mendukung Energi Seluler"
                ) +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Every heartbeat in feline myocardium and canine skeletal muscle depends on mitochondrial ATP synthesis, which naturally leaks Reactive Oxygen Species (ROS) that peroxidize polyunsaturated membrane phospholipids. DAZZLE combines natural mixed tocopherols (Vitamin E), rosemary diterpenes, berry/beet polyphenols, essential feline Taurine, and canine L-Carnitine (shuttle cofactor transporting long-chain fatty acids across the inner mitochondrial membrane) to sustain cellular vitality without synthetic BHA or BHT.",
                  "Setiap detak jantung kucing dan gerak otot anjing bergantung pada produksi ATP mitokondria yang secara alami menghasilkan radikal bebas (ROS). DAZZLE memadukan tokoferol alami (Vitamin E), diterpen rosemary, polifenol cranberry/blueberry/bit, Taurin esensial jantung-retina kucing, serta L-Karnitin pengangkut asam lemak ke mitokondria anjing guna menjaga vitalitas sel tanpa pengawet sintetis BHA/BHT."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">Mitochondrial Membrane Defense</span>' +
                '<span class="dz-s2-chip">L-Carnitine Acyl Shuttle</span>' +
                '<span class="dz-s2-chip">Myocardial &amp; Retinal Taurine</span>' +
                '<span class="dz-s2-chip">Natural Polyphenol &amp; Tocopherol</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-03-cellular-oxidative-longevity.png" alt="Mitochondrial Antioxidant Halo Deflecting Free Radicals" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CELLULAR BIOGERONTOLOGY</strong>' +
                '<span>' + tx("Phospholipid Bilayer Shield &amp; Clean ATP Metabolism", "Perlindungan Membran Sel &amp; Metabolisme Energi Bersih") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: CLINICAL VET, GUT-BRAIN-IMMUNE AXIS & THERAPEUTIC SALON ROOTS (IMAGES 04, 05, 06) */
      '<section id="s4-clinical-roots" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("FIELD-PROVEN CREDIBILITY • CLINIC, MICROBIOME-NEURO &amp; SALON", "VALIDASI LAPANGAN • KLINIK HEWAN, POROS USUS-OTAK &amp; SALON") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:30ch;">' +
            tx(
              "Validated Where Professionals Measure Real Biological Outcomes Every Week",
              "Teruji di Tempat Para Profesional Menilai Perubahan Kesehatan Nyata Setiap Minggu"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Before expanding across Southeast Asia, DAZZLE earned trust across Korean veterinary consultation desks, companion training centers, and therapeutic grooming salons.",
              "Sebelum diperluas ke Asia Tenggara, DAZZLE membangun kepercayaan di meja konsultasi dokter hewan, pusat pelatihan anjing, dan salon grooming terapeutik di Korea."
            ) +
          '</p>' +

          '<div class="dz-s4-tri-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage04/s4-04-korea-vet-clinic-counseling.png" alt="Veterinary Clinic Nutritional Counseling" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">01 • VETERINARY CONSULTATION TRUST</span>' +
                  '<h3 style="font-size:20px;">' + tx("Clinical Stool, Joint &amp; Urinary Outcomes", "Konsistensi Feses, Sendi &amp; Kemih di Klinik") + '</h3>' +
                  '<p style="font-size:14.2px;">' +
                    tx(
                      "Veterinarians evaluate diets by objective clinical markers: firm Fecal Consistency Scores during food switches, target feline urinary pH (6.2–6.4) supporting FLUTD care, and Boswellia AKBA + MSM mobility support in patella-sensitive small breeds.",
                      "Dokter hewan menilai pakan dari indikator objektif: kepadatan feses stabil saat transisi pakan, target pH urin kucing (6,2–6,4) pencegah FLUTD, serta dukungan mobilitas Boswellia AKBA + MSM pada ras kecil."
                    ) +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage04/s4-05-neuro-gut-vitality-axis.png" alt="Gut-Brain-Immune Vagus Axis Illustration" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">02 • GUT–BRAIN–IMMUNE BIOCHEMISTRY</span>' +
                  '<h3 style="font-size:20px;">' + tx("Enteric Serotonin, Butyrate &amp; GALT Calm", "Poros Serotonin Usus, Butirat &amp; Imunitas GALT") + '</h3>' +
                  '<p style="font-size:14.2px;">' +
                    tx(
                      "Roughly 90% of systemic serotonin is synthesized by intestinal enterochromaffin cells from dietary L-Tryptophan under microbiome regulation. Triple synbiotic butyrate and GALT mucosal balance help stabilize stress digestion and steady daily appetite.",
                      "Sekitar 90% serotonin tubuh disintesis oleh sel enterokromafin usus dari L-Triptofan pakan yang diregulasi mikrobioma sehat. Produksi butirat sinbiotik 3 galur menenangkan mukosa GALT, pencernaan stres, dan nafsu makan."
                    ) +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage04/s4-06-therapeutic-salon-k9-trust.png" alt="Therapeutic Pet Grooming Salon Coat and Eye Clarity" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">03 • SALON &amp; DERMAL BIOMARKERS</span>' +
                  '<h3 style="font-size:20px;">' + tx("Sebum Lipid Gloss &amp; Tear-Stain Clarity", "Kilau Sebum Bulu &amp; Kebersihan Noda Mata") + '</h3>' +
                  '<p style="font-size:14.2px;">' +
                    tx(
                      "Groomers spot nutritional imbalances immediately on the table. Salmon EPA/DHA sebum lipids, low-kDa hydrolyzed peptides, and Dandelion taraxasterol porphyrin care visibly support coat sheen and cleaner facial fur in Maltese, Bichon, and Poodle companions.",
                      "Groomer profesional langsung melihat kualitas nutrisi dari kulit dan bulu. Lipid EPA/DHA salmon, peptida terhidrolisis rendah alergi, dan ekstrak Dandelion menjaga kilau bulu serta kebersihan area mata anjing berbulu putih."
                    ) +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: INSTITUTIONAL B2B CHARTER — ZERO PUBLIC PRICE & 70G TRIAL ENGINE (IMAGES 07 & 08) */
      '<section id="s4-b2b-charter" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("INSTITUTIONAL B2B GOVERNANCE • 3 PARTNER CHARTERS", "TATA KELOLA KEMITRAAN B2B • 3 PIAGAM MITRA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Why We Protect Partner Margins Offline &amp; Let 70g Trial Sachets Win the Pet Parent",
              "Mengapa Kami Melindungi Margin Mitra &amp; Membuktikan Kualitas Lewat Sachet Uji Coba 70g"
            ) +
          '</h2>' +

          '<div class="dz-s1-split" style="margin-top:40px;margin-bottom:76px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-07-zero-public-price-b2b-shield.png" alt="Brass Balance Scale Kibble Equilibrium and B2B Portfolio" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CHARTER 01 • ZERO PUBLIC PRICE POLICY</strong>' +
                '<span>' + tx("70% Offline (Pet Shop • Clinic • Breeder/Spa) + 30% Curated Online", "70% Luring (Pet Shop • Klinik • Breeder/Spa) + 30% Daring Terkendali") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Disciplined Channel Equilibrium — Preventing Destructive Price Dumping", "Keseimbangan Kanal Distribusi — Mencegah Perang Harga yang Merusak Margin") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Great pet nutrition fails commercially if reckless online discounting undercuts the brick-and-mortar pet shops, veterinary clinics, and grooming salons that educate pet parents. PT. SISTAR Indonesia enforces a Zero Public Price web policy—keeping wholesale net schedules confidential and aligning sustainable channel growth across retail pet shops (40% modeled mix), vet clinics (15%), breeders/spas (15%), and authorized marketplaces (30%).",
                  "Produk sehebat apa pun akan kehilangan dukungan toko dan klinik bila perang diskon liar di internet merusak margin ritel. PT. SISTAR Indonesia menerapkan kebijakan Tanpa Harga Grosir Publik di situs web—menjaga kerahasiaan harga faktur mitra serta menyeimbangkan pertumbuhan sehat di pet shop ritel (40%), klinik hewan (15%), breeder/spa (15%), dan marketplace resmi (30%)."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div>' +
              '<h3 style="font-size:24px;font-weight:800;color:#FFFFFF;margin:0 0 14px;">' +
                tx("Proof in the Bowl First: The 70g × 150 (10.50 Kg) Sensory Conversion Ritual", "Bukti Nyata di Mangkuk: Mesin Konversi Sampel 70g × 150 Pcs (10,50 Kg)") +
              '</h3>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Pet owners hesitate to buy a new 1.50 Kg or 15.00 Kg bag if their cat or toy dog is picky. Full 20ft FCL (10-pallet) shipments integrate up to one full pallet (5,400 sachets = 36 master cartons of 70g × 150 pcs) of single-serve nitrogen-barrier trial packs—giving two full meals to verify immediate T1R1/T1R3 palatability and 48-hour stool firmness right at home.",
                  "Pemilik hewan sering ragu membeli kemasan baru 1,50 Kg atau 15,00 Kg untuk kucing atau anjing yang pemilih. Pengiriman kontainer penuh 20 kaki (10 palet) menyertakan hingga 1 palet penuh (5.400 sachet = 36 karton induk 70g × 150 pcs) sampel uji coba kedap udara—cukup untuk 2 kali makan guna membuktikan kelezatan dan kepadatan feses dalam 48 jam sebelum pembelian penuh."
                ) +
              '</p>' +
              '<div class="dz-s2-chip-row">' +
                '<span class="dz-s2-chip">70g × 150 Pcs = 10.50 Kg Carton</span>' +
                '<span class="dz-s2-chip">5,400 Trial Packs / 20ft FCL</span>' +
                '<span class="dz-s2-chip">48-Hr Palatability &amp; Stool Proof</span>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-08-trial-70g-palatability-ritual.png" alt="70g Single-Serve Trial Sachet Tasting by Calico Cat" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>CHARTER 02 • SENSORY CONVERSION ENGINE</strong>' +
                '<span>' + tx("Countertop Trial-to-1.50 Kg Retail Conversion", "Konversi Cepat dari Sampel Kasir ke Kemasan 1,50 Kg") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: DIRECTOR & CEO PARTNERSHIP MESSAGE (IMAGE 09 — REPLACES LEGACY AUTO-DRAFT) */
      '<section id="s4-ceo-stewardship" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split">' +
            '<div class="dz-s4-letter-card">' +
              '<span class="dz-s1-eyebrow">' + tx("EXECUTIVE MESSAGE • FROM ONE BUSINESSMAN TO ANOTHER", "PESAN EKSEKUTIF • DARI PEBISNIS KE PEBISNIS") + '</span>' +
              '<h2 class="dz-s1-h2" style="max-width:26ch;">' +
                tx(
                  "“Help Us to Help You” — Building Real, Long-Term Partner Wealth Together",
                  "“Help Us to Help You” — Membangun Keuntungan Nyata &amp; Berkelanjutan Bersama"
                ) +
              '</h2>' +
              '<blockquote class="dz-s4-quote">' +
                tx(
                  "“After 20 years in animal healthcare and over a decade on the ground in Indonesia, our philosophy is simple: our partners enter business to build real, lasting prosperity—and every supply rule we design exists to make your sell-out faster, fresher, and safer.”",
                  "“Setelah 20 tahun berkecimpung di kesehatan hewan dan lebih dari satu dekade di pasar Indonesia, prinsip kami sederhana: mitra kami berbisnis untuk membangun kesuksesan nyata—dan seluruh sistem pasokan kami dirancang agar penjualan Anda lebih segar, cepat, dan aman.”"
                ) +
              '</blockquote>' +
              '<p class="dz-s1-lead" style="font-size:15.2px;margin-bottom:16px;">' +
                tx(
                  "Pet food factories hold zero finished inventory because kibble freshness begins ticking the day fat is coated. When we align openly on a stress-free 3-month Rolling Purchase Forecast (RPF), SAJO DONGAONE locks raw-material slots and passes production cost efficiencies back—unlocking transparent co-marketing firepower, 70g trial campaigns, Bekasi Pet Expo launch support, and SISTAR Fair rewards.",
                  "Pabrik pakan berkualitas tidak menyimpan stok lama karena kesegaran lemak dimulai sejak hari produksi. Ketika kita menyelaraskan Rolling Purchase Forecast (RPF) 3 bulan secara terbuka dan tanpa beban, pabrik mengunci efisiensi produksi yang kami kembalikan kepada mitra dalam bentuk dukungan sampel 70g, promosi pemasaran terukur, pameran peluncuran, hingga program SISTAR Fair."
                ) +
              '</p>' +
              '<p class="dz-s1-lead" style="font-size:15.2px;margin-bottom:0;">' +
                tx(
                  "Every confirmed order is backed by factory supply guarantees, strict quality accountability, and our in-house SISTAR AI Commerce &amp; management tools supporting your sales team.",
                  "Setiap pesanan mitra didukung jaminan pasokan pabrik resmi, akuntabilitas kualitas penuh, serta dukungan teknologi AI Commerce &amp; manajemen dari ekosistem SISTAR bagi tim Anda."
                ) +
              '</p>' +
              '<div class="dz-s4-sign">' +
                '<div>' +
                  '<strong style="font-size:16px;color:var(--dz-forest);display:block;">Denny Ku (Mr. Ku Dae Hyun)</strong>' +
                  '<span style="font-size:13px;color:var(--dz-muted);">' + tx("Director, PT. SISTAR Indonesia • sisPet Inc. (*sc- sistar company)", "Direktur, PT. SISTAR Indonesia • sisPet Inc. (*sc- sistar company)") + '</span>' +
                '</div>' +
                '<a class="dz-s1-btn-primary" href="' + route("contact-us.html") + '" style="padding:11px 20px;font-size:13.5px;">' + tx("Direct B2B Consultation →", "Diskusi Langsung Meja B2B →") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage04/s4-09-ceo-executive-stewardship.png" alt="Executive Stewardship Fountain Pen Compass and Kibble Sample" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>GOODWILL &amp; SUPPLY STEWARDSHIP</strong>' +
                '<span>' + tx("Factory Supply Guarantee • 3-Mo Fresh-Batch RPF • AI Backing", "Jaminan Pasokan Pabrik • RPF Batch Segar 3 Bulan • Dukungan AI") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 5: KOREA–INDONESIA STRATEGIC PET HEALTHCARE CORRIDOR PANORAMA (IMAGE 10) */
      '<section id="s4-kr-id-corridor" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("KOREA × INDONESIA STRATEGIC CORRIDOR • ECOSYSTEM SYNERGY", "KORIDOR STRATEGIS KOREA × INDONESIA • SINERGI EKOSISTEM") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx(
              "Connecting Dangjin Korean Manufacturing Directly to Indonesia's High-Growth Pet Care Economy",
              "Menghubungkan Manufaktur Dangjin Korea Langsung ke Pusat Pertumbuhan Pasar Pet Care Indonesia"
            ) +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Positioned for Indonesia's projected $3.07B pet care market (2026 industry estimate, ~9.5% annual growth; 74.6% cat-led demand; 57% Java urban core plus outer-island online expansion), PT. SISTAR Indonesia integrates DAZZLE into the broader sisPet Inc. healthcare, grooming academy, and SISTAR Fair B2B ecosystem.",
              "Dirancang selaras dengan pasar pet care Indonesia yang diproyeksikan mencapai $3,07 Miliar (estimasi 2026, tumbuh ~9,5%/tahun; 74,6% didominasi pakan kucing; 57% pusat ekonomi Jawa serta lonjakan e-commerce luar Jawa), PT. SISTAR Indonesia mengintegrasikan DAZZLE ke dalam ekosistem kesehatan hewan dan program B2B SISTAR Fair."
            ) +
          '</p>' +

          '<div class="dz-s2-pano-card" style="margin-bottom:32px;">' +
            '<img src="./storage/stage04/s4-10-korea-indonesia-corridor-pano.png" alt="Korea to Indonesia Executive Pet Healthcare Distribution Corridor" loading="lazy">' +
            '<div class="dz-s2-zero-grid">' +
              '<div class="dz-s2-zero-item"><strong>DANGJIN, KOREA</strong><span>' + tx("SAJO DONGAONE HACCP extrusion &amp; KFIA COA release", "Pabrik ekstrusi HACCP SAJO DONGAONE &amp; rilis COA KFIA") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>JAKARTA PORT DDP</strong><span>' + tx("Official quota import &amp; quarantine clearance", "Impor resmi berkuota &amp; kepatuhan karantina") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>BANDUNG HQ</strong><span>' + tx("PT. SISTAR Indonesia B2B governance &amp; RPF desk", "Pusat koordinasi PT. SISTAR Indonesia &amp; meja RPF") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>6 REGIONAL HUBS</strong><span>' + tx("Jakarta, West/Central/East Java, Sumatra &amp; Bali/Outer", "Distribusi terukur lintas 6 kawasan utama nasional") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>SISTAR FAIR B2B</strong><span>' + tx("Co-marketing, loyalty credits &amp; AI commerce suite", "Dukungan promosi terpadu &amp; teknologi AI bisnis") + '</span></div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" href="' + route("shop.html") + '">' + tx("Next: View Interactive 5-Formula Catalog →", "Selanjutnya: Katalog Interaktif 5 Formula →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("b2b-partnership.html") + '">' + tx("Review 20ft FCL &amp; RPF Partnership Model →", "Pelajari Model Kemitraan 20ft FCL &amp; RPF →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* NON-DESTRUCTIVE ARCHIVE DIVIDER FOR ORIGINAL <main> CONTENT & IMAGES */
      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL BRAND &amp; VISION ARCHIVE (ALL EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP ASLI VISI &amp; PROFIL MEREK (SELURUH TEKS &amp; GAMBAR ASLI TETAP UTUH DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStage4Vision);
  } else {
    renderStage4Vision();
  }
})();