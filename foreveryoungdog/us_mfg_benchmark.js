/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — US Manufacturer Benchmark Add-On (Full EN/ID)
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var isCat = (B.theme === "cat");
  var lock  = false;

  function bulletinBtnHtml() {
    var tx = P.tx;
    return (
      '<a class="usm-bulletin-btn" href="./executive-brief.html">' +
        '🖨️ ' + tx("Printable Executive Spec &amp; ODM Summary (PDF)", "Ringkasan Spesifikasi &amp; ODM Siap Cetak (PDF)") +
      '</a>'
    );
  }

  /* 1. OVERVIEW ADD-ON: Korea-to-Partner Clean Supply Chain & RPF Continuity */
  function enrichOverviewSupplyChain() {
    var deepWrap = document.getElementById("mp-overview-deep");
    if (!deepWrap || document.getElementById("usm-supplychain-sec")) return;
    var tx = P.tx;

    var sec = document.createElement("section");
    sec.id = "usm-supplychain-sec";
    sec.className = "usm-section is-alt";
    sec.innerHTML =
      '<div class="ob-container"><div class="mp-ed-split">' +
        '<div>' +
          '<span class="dg-eyebrow">' + tx("US SUPPLY-CONTINUITY BENCHMARK • EXPORT CORRIDOR &amp; RPF BUFFER", "STANDAR RANTAI PASOK • KORIDOR EKSPOR KOREA &amp; BUFFER RPF") + '</span>' +
          '<h2 class="dg-title">' + tx("Reliable Korea-to-Partner Supply Chain &amp; <em>RPF Stockout Prevention</em>", "Rantai Pasok Terukur Korea–Mitra &amp; <em>Pencegahan Kekosongan Stok (RPF)</em>") + '</h2>' +
          '<p class="dg-desc" style="margin-bottom:14px;">' +
            tx("For regional distributors, retail chains, and private-label ODM buyers, consistent on-shelf availability is just as critical as formula quality. sisPet Inc. and PT. SISTAR Indonesia synchronize Korean cleanroom batch scheduling with 3-to-6 month Rolling Purchasing Forecasts (RPF) so fast-moving SKUs stay replenished.", "Bagi distributor wilayah, jaringan ritel, dan mitra ODM, kepastian ketersediaan stok sama pentingnya dengan kualitas formula. sisPet Inc. dan PT. SISTAR Indonesia menyelaraskan jadwal produksi pabrik Korea dengan sistem Rolling Purchasing Forecast (RPF) 3–6 bulan.") +
          '</p>' +
          '<div class="mp-metric-pillars" style="margin-bottom:18px;">' +
            '<div class="mp-mpillar"><strong>' + tx("Reserved Extruder Capacity", "Slot Produksi Terjadwal") + '</strong><p>' + tx("Scheduled RPF forecasts lock priority Korean production windows and packaging film inventory.", "Perencanaan RPF mengamankan slot ekstrusi pabrik Korea serta ketersediaan film kemasan.") + '</p></div>' +
            '<div class="mp-mpillar"><strong>' + tx("18-Mo Tropical Barrier Spec", "Ketahanan Tropis 18 Bulan") + '</strong><p>' + tx("Multi-layer NO AIR-HOLE aluminum/VMPET laminates and Aw < 0.60 targets protect kibble freshness across ocean transit.", "Kemasan berlapis kedap udara tanpa lubang (NO AIR-HOLE) menjaga kesegaran kibble selama pengiriman laut.") + '</p></div>' +
          '</div>' +
          '<div class="ob-btn-row">' +
            bulletinBtnHtml() +
            '<a class="ob-btn ob-btn-outline" href="./b2b-odm.html">' + tx("View Assortment &amp; ODM Guide →", "Lihat Panduan Kurasi &amp; ODM →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="usm-diagram-card">' +
          '<img src="./storage/us_mfg/korea-partner-rpf-supplychain.svg" alt="Korea to Partner Supply Chain and RPF Buffer" loading="lazy">' +
          '<div class="usm-diagram-cap"><span>✦ END-TO-END LOGISTICS &amp; RPF</span><div>' + tx("5-Node Clean Corridor from Korean Plant to Partner Shelf", "5 Tahap Rantai Pasok dari Pabrik Korea hingga Rak Mitra") + '</div></div>' +
        '</div>' +
      '</div></div>';

    var lastSec = deepWrap.lastElementChild;
    if (lastSec) deepWrap.insertBefore(sec, lastSec);
    else deepWrap.appendChild(sec);
  }

  /* 2. FORMULAS HUB & 18 PDPs ADD-ON: Two-Bowl Palatability & Fecal Score Science */
  function enrichFormulasPalatability() {
    var fmRoot = document.getElementById("dg-formulas-app");
    if (!fmRoot || document.getElementById("usm-twobowl-sec")) return;
    var tx = P.tx;

    var sec = document.createElement("section");
    sec.id = "usm-twobowl-sec";
    sec.className = "usm-section is-alt";
    sec.innerHTML =
      '<div class="ob-container"><div class="mp-ed-split">' +
        '<div>' +
          '<span class="dg-eyebrow">' + tx("PALATABILITY &amp; DIGESTIBILITY SCIENCE • TWO-BOWL &amp; FECAL RUBRIC", "SAINS PALATABILITAS &amp; DAYA CERNA • UJI TWO-BOWL &amp; SKOR FESES") + '</span>' +
          '<h2 class="dg-title">' + tx("Validated Bowl Acceptance &amp; <em>Target Grade 2.0–2.5 Stool Quality</em>", "Validasi Kelezatan Makan &amp; <em>Target Kualitas Feses Ideal (Grade 2.0–2.5)</em>") + '</h2>' +
          '<p class="dg-desc" style="margin-bottom:14px;">' +
            tx("Even the cleanest formula must win the bowl test at home. Following North American pet food feeding-trial benchmarks, our R&amp;D validation evaluates First-Choice olfactory preference, multi-day Two-Bowl intake ratios (with left/right bowl rotation), and a 5-point clinical fecal scoring rubric.", "Formula terbaik sekalipun harus disukai hewan saat disajikan. Mengacu pada standar uji makan industri pet food Amerika Utara, validasi R&amp;D kami mengukur pilihan gigitan pertama (First-Choice), rasio konsumsi Two-Bowl, serta skor klinis kualitas feses 5-tingkat.") +
          '</p>' +
          '<div class="mp-metric-pillars" style="margin-bottom:18px;">' +
            '<div class="mp-mpillar"><strong>' + tx("First-Choice &amp; Intake Ratio", "Pilihan Pertama &amp; Rasio Makan") + '</strong><p>' + tx("FMIS fresh meat and vacuum-infused natural broths drive voluntary intake without artificial MSG or chemical flavor sprays.", "Daging segar FMIS dan kaldu alami vacuum-coated mendorong nafsu makan alami tanpa perisa kimia sintetis.") + '</p></div>' +
            '<div class="mp-mpillar"><strong>' + tx("Grade 2.0–2.5 Stool Benchmark", "Standar Feses Padat Minim Bau") + '</strong><p>' + tx("Hydrolyzed peptides, 3rd-gen synbiotics, and Yucca support well-formed, easy-pickup indoor stools.", "Peptida terhidrolisis, sinbiotik Gen-3, dan Yucca mendukung feses padat teratur serta minim bau.") + '</p></div>' +
          '</div>' +
          bulletinBtnHtml() +
        '</div>' +
        '<div class="usm-diagram-card">' +
          '<img src="./storage/us_mfg/two-bowl-palatability-fecal.svg" alt="Two-Bowl Palatability and 5-Point Fecal Score Rubric" loading="lazy">' +
          '<div class="usm-diagram-cap"><span>✦ FEEDING VALIDATION RUBRIC</span><div>' + tx("Two-Bowl Intake Ratio &amp; 5-Point Clinical Fecal Score", "Protokol Uji Makan Two-Bowl &amp; Rubrik Skor Feses 5-Tingkat") + '</div></div>' +
        '</div>' +
      '</div></div>';

    fmRoot.appendChild(sec);
  }

  function enrichPdpValidationStrip() {
    var pdpRoot = document.getElementById("dg-pdp-app");
    if (!pdpRoot || document.getElementById("usm-pdp-validation")) return;
    var tx = P.tx;
    var mainContainer = pdpRoot.querySelector("section.ob-section > .ob-container");
    if (!mainContainer || mainContainer.children.length < 3) return;

    var strip = document.createElement("div");
    strip.id = "usm-pdp-validation";
    strip.className = "usm-pdp-strip";
    strip.innerHTML =
      '<div class="mp-ed-split">' +
        '<div>' +
          '<span class="dg-eyebrow">' + tx("FEEDING &amp; QA VERIFICATION PROTOCOL", "PROTOKOL VERIFIKASI UJI MAKAN &amp; QA") + '</span>' +
          '<h3 style="margin:0 0 8px;font-size:21px;font-weight:800;color:var(--ob-navy);">' + tx("Two-Bowl Palatability, Grade 2.0–2.5 Stool Target &amp; Positive Batch Release", "Uji Palatabilitas Two-Bowl, Target Feses Ideal &amp; Pelepasan Batch COA") + '</h3>' +
          '<p style="margin:0 0 14px;font-size:13.5px;color:var(--ob-muted);line-height:1.64;">' +
            tx("Each production lot is manufactured under our Korean HACCP &amp; ISO 9001 'Test-and-Hold' protocol (24-month retained reference sample + batch COA clearance) and formulated to achieve high voluntary bowl acceptance alongside firm, low-odor indoor stools.", "Setiap batch diproduksi di bawah protokol 'Test-and-Hold' HACCP &amp; ISO 9001 Korea (arsip sampel 24 bulan + persetujuan COA) serta dirancang untuk nafsu makan tinggi dan kualitas feses padat minim bau.") +
          '</p>' +
          '<div class="ob-btn-row">' +
            bulletinBtnHtml() +
            '<a class="ob-btn ob-btn-outline" href="./manufacturing-facility.html">' + tx("Test-and-Hold Safety Specs →", "Standar Keamanan Pabrik →") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="usm-diagram-card">' +
          '<img src="./storage/us_mfg/two-bowl-palatability-fecal.svg" alt="Two-Bowl and Fecal Score Protocol" loading="lazy">' +
        '</div>' +
      '</div>';

    var relatedBlock = mainContainer.lastElementChild;
    mainContainer.insertBefore(strip, relatedBlock);
  }

  /* 3. KOREAN FACILITY ADD-ON: Diamond-Style "Test-and-Hold" & 24-Mo Retention */
  function enrichFacilityTestAndHold() {
    var facRoot = document.getElementById("dg-facility-view");
    if (!facRoot || document.getElementById("usm-testhold-sec")) return;
    var tx = P.tx;

    var sec = document.createElement("section");
    sec.id = "usm-testhold-sec";
    sec.className = "usm-section is-white";
    sec.innerHTML =
      '<div class="ob-container">' +
        '<div class="mp-ed-split" style="margin-bottom:32px;">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("US 'TEST-AND-HOLD' SAFETY BENCHMARK • LOT TRACEABILITY", "STANDAR KEAMANAN 'TEST-AND-HOLD' • KETERTELUSURAN BATCH") + '</span>' +
            '<h2 class="dg-title">' + tx("Positive-Release <em>Test-and-Hold</em> Gate &amp; 24-Month Retention Library", "Protokol Karantina Rilis <em>Test-and-Hold</em> &amp; Arsip Sampel 24 Bulan") + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:16px;">' +
              tx("Modeled on rigorous North American pet food quality-assurance standards, finished pallets remain in warehouse quarantine hold until analytical, microbiological, and X-ray/metal logs pass formal QA review. Sealed retention pouches from every lot are archived for 24 months for end-to-end traceability.", "Mengacu pada standar jaminan mutu manufaktur pakan hewan Amerika Utara, palet produk jadi tetap berada dalam status karantina gudang hingga hasil uji nutrisi, mikrobiologi, dan X-Ray disetujui penuh oleh QA, disertai penyimpanan sampel arsip selama 24 bulan.") +
            '</p>' +
            bulletinBtnHtml() +
          '</div>' +
          '<div class="usm-diagram-card">' +
            '<img src="./storage/us_mfg/test-and-hold-protocol.svg" alt="5-Stage Test and Hold Food Safety Protocol" loading="lazy">' +
            '<div class="usm-diagram-cap"><span>✦ 5-STAGE POSITIVE RELEASE</span><div>' + tx("Pre-Unload Screening → CCP Kill-Step → Pathogen/Aw → 24-Mo Archive → COA Release", "Skrining Bahan → Kontrol Termal → Uji Patogen/Aw → Arsip 24 Bln → Rilis COA") + '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>' + tx("Verification Gate", "Tahap Verifikasi QA") + '</th><th>' + tx("Control Parameters &amp; Analytical Assays", "Parameter Kontrol &amp; Pengujian Laboratorium") + '</th><th>' + tx("Release Criterion / Corrective Protocol", "Kriteria Rilis / Tindakan Korektif") + '</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>' + tx("Gate 01: Raw Material Intake", "Gerbang 01: Penerimaan Bahan Baku") + '</strong></td><td>' + tx("Mycotoxin 3-panel (Aflatoxin, Ochratoxin, DON/Zearalenone), NIR proximate scan, Acid Value (AV) &amp; Peroxide Value (POV)", "Skrining 3-panel Mikotoksin (Aflatoksin, Okratoksin, DON), pemindaian nutrisi NIR, Nilai Asam (AV) &amp; Peroksida (POV)") + '</td><td>' + tx("Non-conforming raw lots rejected prior to unloading into cold/dry storage.", "Lot bahan baku yang tidak memenuhi batas mutu langsung ditolak sebelum dibongkar ke gudang.") + '</td></tr>' +
              '<tr><td><strong>' + tx("Gate 02: Thermal &amp; Vacuum CCP", "Gerbang 02: CCP Termal &amp; Vakum") + '</strong></td><td>' + tx("Twin-screw extruder barrel temperature/pressure curve, kibble bulk density, post-drying moisture &amp; vacuum oil infusion weight", "Kurva suhu/tekanan ekstruder twin-screw, kepadatan pori kibble, kadar air pasca-pengeringan &amp; bobot peresapan vakum") + '</td><td>' + tx("Automated diversion if thermal Critical Control Point (CCP) drops below target curve.", "Pemisahan otomatis apabila titik kendali kritis termal (CCP) berada di bawah kurva standar.") + '</td></tr>' +
              '<tr><td><strong>' + tx("Gate 03: Microbiology &amp; Aw", "Gerbang 03: Mikrobiologi &amp; Aw") + '</strong></td><td>' + tx("Salmonella spp., Coliform/E. coli screening, Water Activity (typical dry target Aw &lt; 0.60), Metal Detector &amp; X-Ray foreign-body scan", "Uji bebas Salmonella &amp; E. coli/Coliform, Aktivitas Air (target kering Aw &lt; 0.60), Detektor Logam &amp; pemindaian X-Ray") + '</td><td>' + tx("Supports 18-month sealed shelf stability across humid tropical distribution corridors.", "Mendukung stabilitas masa simpan sekitar 18 bulan di jalur distribusi beriklim tropis lembap.") + '</td></tr>' +
              '<tr><td><strong>Gate 04: ' + tx("24-Mo Archive &amp; Hold", "Arsip 24 Bulan &amp; Rilis") + '</strong></td><td>' + tx("Climate-controlled 24-month lot retention library + accredited batch Certificate of Analysis (COA) &amp; MAFRA Export Health Cert", "Perpustakaan arsip sampel lot 24 bulan berpendingin + penerbitan COA resmi &amp; Sertifikat Kesehatan Karantina MAFRA Korea") + '</td><td>' + tx("Positive-Release clearance signed prior to container loading and B2B/ODM dispatch.", "Persetujuan rilis final ditandatangani oleh QA sebelum pemuatan kontainer ekspor.") + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    facRoot.appendChild(sec);
  }

  /* 4. ODM PAGE ADD-ON: Channel Assortment Blueprints & Global Sourcing Map */
  function enrichOdmAssortmentAndSourcing() {
    var odmRoot = document.getElementById("dg-odm-view");
    if (!odmRoot || document.getElementById("usm-odm-intelligence")) return;
    var tx = P.tx;

    var rowsHtml = isCat
      ? '<tr><td><strong>' + tx("1. Vet Hospital Chains &amp; Vet Corners", "1. Jaringan Klinik Hewan &amp; Vet Corner") + '</strong></td><td>' + tx("<strong>STC-03</strong> No-Stress/Urinary + <strong>STC-06</strong> Senior 7+ (0.65% Phos) + <strong>STC-01</strong> Hairball", "<strong>STC-03</strong> Anti-Stres/Kemih + <strong>STC-06</strong> Senior 7+ (0.65% Fosfor) + <strong>STC-01</strong> Hairball") + '</td><td>' + tx("Archetype A (Clinical White) • 50g Trial + 1.0kg / 2.0kg", "Arsitektur A (Putih Klinis) • Sampel 50g + 1.0kg / 2.0kg") + '</td><td>' + tx("Addresses the top 3 indoor feline clinic consultations (urinary stress, aging kidneys, hairballs).", "Menjawab 3 konsultasi klinis kucing indoor tertinggi (stres kemih, fungsi ginjal senior, hairball).") + '</td></tr>' +
        '<tr><td><strong>' + tx("2. Specialty Pet Shops &amp; Salons", "2. Pet Shop Modern &amp; Salon Grooming") + '</strong></td><td>' + tx("<strong>STC-02</strong> Salmon &amp; Blueberry Coat + <strong>STC-04</strong> Sterilized Weight + <strong>STC-01</strong> Hairball", "<strong>STC-02</strong> Salmon &amp; Blueberry Bulu + <strong>STC-04</strong> Kucing Steril + <strong>STC-01</strong> Hairball") + '</td><td>' + tx("Archetype B (Clean Linen-Stone) • 50g Trial + 2.0kg / 3.4kg", "Arsitektur B (Linen-Stone Bersih) • Sampel 50g + 2.0kg / 3.4kg") + '</td><td>' + tx("High repeat velocity driven by visible salmon coat shine and neutered indoor calorie management.", "Perputaran pembelian ulang cepat berkat kilau bulu salmon dan kontrol kalori kucing steril.") + '</td></tr>' +
        '<tr><td><strong>' + tx("3. Regional Wholesalers &amp; Catteries", "3. Distributor Wilayah &amp; Cattery") + '</strong></td><td>' + tx("<strong>STC-05</strong> Kitten &amp; Queen (6mm) + <strong>STC-02</strong> Skin/Coat + <strong>STC-03</strong> Multi-Cat Calm", "<strong>STC-05</strong> Kitten &amp; Induk (6mm) + <strong>STC-02</strong> Kulit/Bulu + <strong>STC-03</strong> Multi-Kucing") + '</td><td>' + tx("Archetype D (Pro Slate-Navy) • 3.4kg Zipper &amp; 8.5kg Quad-Seal", "Arsitektur D (Pro Slate-Navy) • 3.4kg Zipper &amp; 8.5kg Quad-Seal") + '</td><td>' + tx("Strong volume economics for breeders and multi-cat households upgrading to Korean human-grade.", "Skala volume ekonomis bagi breeder dan rumah multi-kucing berstandar human-grade Korea.") + '</td></tr>' +
        '<tr><td><strong>' + tx("4. Retail Chains &amp; Influencer Malls", "4. Ritel Modern &amp; Brand Eksklusif/Mall") + '</strong></td><td>' + tx("<strong>STC-02</strong> Salmon &amp; Blueberry + <strong>STC-04</strong> Sterilized + <strong>STC-06</strong> Senior Longevity", "<strong>STC-02</strong> Salmon &amp; Blueberry + <strong>STC-04</strong> Steril + <strong>STC-06</strong> Senior 7+") + '</td><td>' + tx("Archetype C (Matte Dark + White Spec Label) • 1.0kg / 2.0kg", "Arsitektur C (Matte Gelap + Label Putih) • 1.0kg / 2.0kg") + '</td><td>' + tx("Distinctive boutique shelf authority ideal for exclusive private-label or celebrity lines (mall.sisTV.id).", "Wibawa rak butik premium yang ideal bagi merek private-label eksklusif maupun kolaborasi live mall.") + '</td></tr>'
      : '<tr><td><strong>' + tx("1. Vet Hospital Chains &amp; Vet Corners", "1. Jaringan Klinik Hewan &amp; Vet Corner") + '</strong></td><td>' + tx("<strong>FYD-01</strong> Patella/Joint + <strong>FYD-04</strong> Hydrolyzed Gut + <strong>FYD-06</strong> Senior 7+ CoQ10 + <strong>FYD-05</strong> 7% Low-Fat", "<strong>FYD-01</strong> Sendi/Patella + <strong>FYD-04</strong> Usus Terhidrolisis + <strong>FYD-06</strong> Senior 7+ + <strong>FYD-05</strong> 7% Rendah Lemak") + '</td><td>' + tx("Archetype A (Clinical White) • 50g Trial + 1.0kg / 2.0kg", "Arsitektur A (Putih Klinis) • Sampel 50g + 1.0kg / 2.0kg") + '</td><td>' + tx("Covers small-breed patella care, sensitive GI/loose stools, low-fat management, and senior organ care.", "Mencakup perawatan lutut ras kecil, pencernaan sensitif, diet rendah lemak 7%, dan organ anjing senior.") + '</td></tr>' +
        '<tr><td><strong>' + tx("2. Specialty Pet Shops &amp; Grooming Salons", "2. Pet Shop Modern &amp; Salon Grooming") + '</strong></td><td>' + tx("<strong>FYD-09</strong> 7.5mm Bright Eye/Tear + <strong>FYD-03</strong> Salmon Coat + <strong>FYD-10</strong> 6-in-1 Wellbeing", "<strong>FYD-09</strong> 7.5mm Mata/Noda Air Mata + <strong>FYD-03</strong> Bulu Salmon + <strong>FYD-10</strong> 6-in-1 Wellbeing") + '</td><td>' + tx("Archetype B (Clean Linen-Stone) • 50g Trial + 2.0kg / 3.4kg", "Arsitektur B (Linen-Stone Bersih) • Sampel 50g + 2.0kg / 3.4kg") + '</td><td>' + tx("Top salon checkout conversion for white/toy breeds (tear stains &amp; coat gloss) plus everyday staple volume.", "Konversi tinggi di kasir salon untuk anjing ras kecil/putih (noda mata &amp; kilau bulu) serta pakan harian.") + '</td></tr>' +
        '<tr><td><strong>' + tx("3. Wholesalers, Breeders &amp; Kennels", "3. Grosir Provinsi, Breeder &amp; Kennel") + '</strong></td><td>' + tx("<strong>FYD-02</strong> Joint 13mm Large Bite + <strong>FYD-11</strong> Wellbeing 13mm + <strong>FYD-08</strong> Puppy 6.5mm", "<strong>FYD-02</strong> Sendi 13mm Large Bite + <strong>FYD-11</strong> Wellbeing 13mm + <strong>FYD-08</strong> Puppy 6.5mm") + '</td><td>' + tx("Archetype D (Pro Slate-Navy) • 3.4kg Zipper &amp; 8.5kg Quad-Seal", "Arsitektur D (Pro Slate-Navy) • 3.4kg Zipper &amp; 8.5kg Quad-Seal") + '</td><td>' + tx("Korean human-grade 13mm Large Bite + 6.5mm weaning kibble drives high-tonnage kennel loyalty.", "Kombinasi kibble 13mm ras besar dan 6.5mm puppy mendorong loyalitas volume besar bagi breeder &amp; kennel.") + '</td></tr>' +
        '<tr><td><strong>' + tx("4. Retail PB &amp; K-Holistic Flagships", "4. Private-Label Ritel &amp; K-Holistic") + '</strong></td><td>' + tx("<strong>FYD-07</strong> Korean Red Ginseng Immune + <strong>FYD-12</strong> Muscle BCAA/Curcumin + <strong>FYD-06</strong> Senior 7+", "<strong>FYD-07</strong> Imun Ginseng Merah Korea + <strong>FYD-12</strong> Otot BCAA/Kurkumin + <strong>FYD-06</strong> Senior 7+") + '</td><td>' + tx("Archetype C (Matte Dark + White Spec Label) • 1.0kg / 2.0kg", "Arsitektur C (Matte Gelap + Label Putih) • 1.0kg / 2.0kg") + '</td><td>' + tx("Distinctive K-Petfood differentiation (6-Yr Red Ginseng &amp; Muscle+Joint) with strong premium margin power.", "Diferensiasi kuat khas Korea (Ginseng Merah 6 Tahun &amp; Otot+Sendi) dengan daya saing margin premium.") + '</td></tr>';

    var sec = document.createElement("section");
    sec.id = "usm-odm-intelligence";
    sec.className = "usm-section is-alt";
    sec.innerHTML =
      '<div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="dg-eyebrow">' + tx("US CO-MANUFACTURER BENCHMARK • CATEGORY &amp; ASSORTMENT INTELLIGENCE", "STRATEGI KURASI SKU • REKOMENDASI KOMBINASI PRODUK AWAL") + '</span>' +
          '<h2 class="dg-title">' + tx("Recommended Starter Assortment Blueprints <em>by Partner Channel</em>", "Rekomendasi Kurasi SKU Awal <em>Berdasarkan Kanal Bisnis Mitra</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Rather than launching too many overlapping SKUs at once, leading North American private-label programs start with a focused 3-to-4 SKU core architecture matched to their primary sales channel.", "Untuk mengoptimalkan perputaran modal dan kecepatan penetrasi pasar, berikut adalah rekomendasi kombinasi 3–4 SKU inti sesuai profil kanal distribusi Anda.") + '</p>' +
        '</div>' +

        '<div class="dg-table-wrap" style="margin-bottom:44px;">' +
          '<table class="dg-table">' +
            '<thead><tr><th>' + tx("Partner Business Archetype", "Profil Kanal Bisnis Mitra") + '</th><th>' + tx("Recommended 3–4 Core Starter Bases", "Rekomendasi 3–4 SKU Inti Awal") + '</th><th>' + tx("Suggested US Bag System &amp; Formats", "Sistem Kemasan &amp; Ukuran") + '</th><th>' + tx("Commercial &amp; Margin Rationale", "Dasar Komersial &amp; Perputaran Rak") + '</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +

        '<div class="mp-ed-split">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("GLOBAL &amp; KOREAN RAW-INGREDIENT SOURCING MATRIX", "TRANSPARANSI ASAL BAHAN BAKU GLOBAL &amp; KOREA") + '</span>' +
            '<h2 class="dg-title">' + tx("Qualified Multi-Origin Sourcing — <em>Converging at Our Korean Cleanroom</em>", "Sumber Bahan Baku Terkualifikasi — <em>Diproses di Ruang Bersih Korea</em>") + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:18px;">' +
              tx("sisPet Inc. combines inspected South Korean chilled poultry and standardized 6-year Korean Red Ginseng with cold-water marine salmon, Oceania pasture-raised lamb &amp; New Zealand green-lipped mussel, and AAFCO/FEDIAF-grade chelated micro-actives.", "sisPet Inc. memadukan daging unggas dingin segar dan Ginseng Merah Korea terstandarisasi dengan salmon laut dingin, daging domba &amp; kerang hijau Selandia Baru, serta mikronutrien khelat berstandar AAFCO/FEDIAF.") +
            '</p>' +
            bulletinBtnHtml() +
          '</div>' +
          '<div class="usm-diagram-card">' +
            '<img src="./storage/us_mfg/global-ingredient-sourcing.svg" alt="Global and Korean Ingredient Sourcing Matrix" loading="lazy">' +
            '<div class="usm-diagram-cap"><span>✦ MULTI-ORIGIN TRACEABILITY</span><div>' + tx("Korea • Cold-Water Marine • New Zealand • North America / Europe Premixes", "Korea • Rantai Laut Dingin • Selandia Baru • Premiks Klinis") + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var lastSec = odmRoot.lastElementChild;
    if (lastSec) odmRoot.insertBefore(sec, lastSec);
    else odmRoot.appendChild(sec);
  }

  /* 5. INQUIRY SIDEBAR LINK & DEDICATED PRINTABLE EXECUTIVE BRIEF RENDERER */
  function enrichContactSidebarLink() {
    var side = document.querySelector(".s6-side-card");
    if (!side || document.getElementById("usm-contact-brief-btn")) return;
    var box = document.createElement("div");
    box.id = "usm-contact-brief-btn";
    box.style.marginTop = "14px";
    box.innerHTML = bulletinBtnHtml();
    side.appendChild(box);
  }

  function renderPrintableExecutiveBrief(root) {
    var tx = P.tx;
    var specRows = B.skus.map(function (s) {
      var kibble = isCat
        ? (s.slug.indexOf("kitten") !== -1 ? "6.0mm Micro" : (s.slug.indexOf("senior") !== -1 ? "7.5mm Tender" : "8.0–8.5mm"))
        : (s.slug.indexOf("large-bite") !== -1 ? "13.0mm Large" : (s.slug.indexOf("puppy") !== -1 ? "6.5mm Micro" : (s.slug.indexOf("eye") !== -1 ? "7.5mm Small" : "8.0–8.5mm")));
      return (
        '<tr>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:800;color:var(--ob-brand);">' + s.code + '</td>' +
          '<td><strong>' + tx(s.nameEn, s.nameId) + '</strong><br><small style="color:var(--ob-muted);">' + tx(s.stageEn, s.stageId) + '</small></td>' +
          '<td style="font-family:var(--ob-font-mono);">' + kibble + '</td>' +
          '<td style="font-family:var(--ob-font-mono);font-weight:700;">' + s.protein + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.fat + '</td>' +
          '<td style="font-family:var(--ob-font-mono);">' + s.caP + '</td>' +
          '<td style="font-size:12px;">' + tx(s.rawEn, s.rawId) + '</td>' +
        '</tr>'
      );
    }).join("");

    var sampleBags = B.skus.slice(0, 4).map(function (s, i) {
      var pfx = isCat ? "stc-0" + (i + 1) : "fyd-0" + (i + 1);
      var img = s.pkgImg || ("./storage/packages/" + pfx + ".png");
      return (
        '<div style="border:1px solid var(--ob-border);border-radius:12px;padding:10px;text-align:center;background:#F8FAFC;">' +
          '<img src="' + img + '" alt="' + s.code + '" style="width:100%;height:150px;object-fit:contain;display:block;margin:0 auto 6px;">' +
          '<strong style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);display:block;">' + s.code + '</strong>' +
          '<span style="font-size:11.5px;font-weight:700;color:var(--ob-navy);">' + tx(s.badgeEn, s.badgeId) + '</span>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<div class="exb-toolbar"><div class="ob-container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
        '<div style="font-size:13px;font-weight:700;">📄 <strong>' + B.brandName + '</strong> — ' + tx("Executive Technical Bulletin &amp; B2B / ODM Deal Summary (A4 / Letter Print-Ready)", "Ringkasan Teknis Eksekutif &amp; Proposal B2B / ODM (Siap Cetak PDF)") + '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '<button type="button" class="ob-btn ob-btn-gold" style="min-height:38px;padding:6px 16px;" onclick="window.print()">🖨️ ' + tx("Print / Save as PDF", "Cetak / Simpan PDF") + '</button>' +
          '<a class="ob-btn ob-btn-glass" style="min-height:38px;padding:6px 14px;" href="./index.html">← ' + tx("Back to Overview", "Kembali ke Ikhtisar") + '</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="exb-sheet">' +
        '<div class="exb-hdr">' +
          '<div>' +
            '<div style="font-family:var(--ob-font-mono);font-size:11px;font-weight:800;color:var(--ob-brand);">SISPET INC., *SC- SISTAR COMPANY &nbsp;|&nbsp; PT. SISTAR INDONESIA</div>' +
            '<h1 style="margin:4px 0 6px;font-size:28px;color:var(--ob-navy);">' + B.brandName + ' — ' + tx("Executive B2B &amp; Turnkey Korean ODM Dossier", "Dokumen Eksekutif Distribusi B2B &amp; Turnkey ODM Korea") + '</h1>' +
            '<div style="font-size:13.5px;color:var(--ob-muted);">' + tx("Korean HACCP &amp; ISO 9001 Cleanroom • FMIS Fresh-Meat Extrusion • AAFCO &amp; FEDIAF Aligned", "Ruang Bersih HACCP &amp; ISO 9001 Korea • Ekstrusi Daging Segar FMIS • Standar AAFCO &amp; FEDIAF") + '</div>' +
          '</div>' +
          '<div style="text-align:right;font-family:var(--ob-font-mono);font-size:11.5px;color:var(--ob-ink);line-height:1.6;">' +
            '<strong>WhatsApp (Main):</strong> 081 394 411 002<br>' +
            '<strong>WhatsApp (Line 2):</strong> 0857-2218-1825<br>' +
            '<strong>Email:</strong> sispet@sistarcompany.com' +
          '</div>' +
        '</div>' +

        '<div class="exb-block">' +
          '<h2>1. ' + tx("Commercial Value Proposition &amp; Packaging Architecture", "Proposisi Nilai Komersial &amp; Sistem Kemasan") + '</h2>' +
          '<p style="font-size:13.6px;color:var(--ob-ink);margin:0 0 14px;">' +
            tx(B.brandName + " delivers " + B.skus.length + " targeted functional dry recipes crafted in South Korea using chilled human-grade meats via FMIS twin-screw extrusion (0% rendered meat-meal, 0% synthetic preservatives) and post-drying vacuum bio-active infusion. Partners may distribute " + B.brandName + " directly, commission custom private-label ODM, or execute a Hybrid Deal combining immediate brand distribution with exclusive private-label development.", B.brandName + " menghadirkan " + B.skus.length + " resep kering fungsional yang diproduksi di Korea Selatan menggunakan daging segar kualitas pangan (FMIS, 0% meat-meal, 0% pengawet sintetis). Mitra dapat mendistribusikan brand kami, memproduksi merek sendiri (ODM), atau menjalankan Kontrak Hibrida.") +
          '</p>' +
          '<div style="display:grid;grid-template-columns:1.15fr 1.85fr;gap:14px;align-items:center;">' +
            '<div style="border:1px solid var(--ob-border-strong);border-radius:12px;padding:8px;background:#101824;text-align:center;">' +
              '<img src="./storage/orig_concept_a.jpg" alt="Initial Concept" style="width:100%;height:165px;object-fit:contain;display:block;border-radius:8px;">' +
              '<small style="color:#FDE68A;font-family:var(--ob-font-mono);font-size:10px;font-weight:700;">' + tx("Initial Partner-Presented Concept", "Visual Konsep Awal Presentasi Mitra") + '</small>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">' + sampleBags + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="exb-block">' +
          '<h2>2. ' + tx("Complete " + B.skus.length + "-SKU Baseline Nutritional &amp; Functional Matrix", "Matriks Spesifikasi Dasar " + B.skus.length + " SKU Fungsional") + '</h2>' +
          '<p style="font-size:12px;color:var(--ob-muted);margin:0 0 10px;">' + tx("* Baseline Korean manufacturing targets shown; final guaranteed analysis and pack formats (50g / 1kg / 2kg / 3.4kg / 8.5kg) adjust per destination registration or ODM contract.", "* Menampilkan target formulasi dasar pabrik Korea; nilai registrasi akhir dan ukuran kemasan (50g–8.5kg) menyesuaikan regulasi negara tujuan atau kontrak ODM.") + '</p>' +
          '<div class="dg-table-wrap"><table class="dg-table" style="min-width:100%;font-size:12.2px;"><thead><tr><th>' + tx("Code", "Kode") + '</th><th>' + tx("Formula &amp; Target Stage", "Nama Formula &amp; Usia") + '</th><th>Kibble</th><th>' + tx("Protein", "Protein") + '</th><th>' + tx("Fat", "Lemak") + '</th><th>Ca : P</th><th>' + tx("Primary Fresh Meats &amp; Functional Actives", "Daging Segar Utama &amp; Bahan Aktif Fungsional") + '</th></tr></thead><tbody>' + specRows + '</tbody></table></div>' +
        '</div>' +

        '<div class="exb-block">' +
          '<h2>3. ' + tx("Korean Cleanroom 'Test-and-Hold' QC, Two-Bowl Validation &amp; RPF Supply Chain", "Kontrol Mutu 'Test-and-Hold', Validasi Two-Bowl &amp; Rantai Pasok RPF") + '</h2>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
            '<div class="mp-mpillar"><strong>' + tx("Positive-Release Test &amp; Hold + 24-Mo Archive", "Karantina Rilis Test &amp; Hold + Arsip Sampel 24 Bulan") + '</strong><p>' + tx("Inbound 3-panel mycotoxin, NIR &amp; AV/POV lipid checks; enclosed Chain-Vey &amp; 3-Zone positive-pressure HVAC; Salmonella/Aw verification; 24-month lot retention library; COA approval prior to shipment.", "Skrining mikotoksin, NIR &amp; kesegaran lemak AV/POV; konveyor tertutup Chain-Vey &amp; ruang bersih HVAC 3-Zona; arsip sampel 24 bulan; persetujuan COA sebelum pengiriman.") + '</p></div>' +
            '<div class="mp-mpillar"><strong>' + tx("Two-Bowl Palatability &amp; Hybrid Commercial Terms", "Uji Palatabilitas Two-Bowl &amp; Skema Kontrak Hibrida") + '</strong><p>' + tx("Validated for voluntary bowl intake and Grade 2.0–2.5 firm low-odor stools. Backed by Zero Public Price margin protection, 50g trial conversion sachets, 3–6 mo RPF rebates (5%–10%), and Team RA export-import licensing.", "Tervalidasi untuk nafsu makan tinggi &amp; kualitas feses padat Grade 2.0–2.5. Didukung proteksi margin Tanpa Harga Publik, sampel 50g, rabat RPF 5%–10%, serta dokumen ekspor-impor Team RA.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function runAllUsMfgBenchmarks() {
    if (lock) return;
    lock = true;
    try {
      enrichOverviewSupplyChain();
      enrichFormulasPalatability();
      enrichPdpValidationStrip();
      enrichFacilityTestAndHold();
      enrichOdmAssortmentAndSourcing();
      enrichContactSidebarLink();
      var exb = document.getElementById("dg-exec-brief-app");
      if (exb) renderPrintableExecutiveBrief(exb);
    } finally {
      lock = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(runAllUsMfgBenchmarks, 80);
    ["dg-overview-app", "dg-formulas-app", "dg-pdp-app", "dg-facility-view", "dg-odm-view", "ob-contact-app"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && window.MutationObserver) {
        var obs = new MutationObserver(function () {
          if (!lock) setTimeout(runAllUsMfgBenchmarks, 45);
        });
        obs.observe(el, { childList: true, subtree: false });
      }
    });
  });

  P.onLangChange(function () {
    setTimeout(runAllUsMfgBenchmarks, 80);
  });
})();