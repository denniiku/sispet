/* ==========================================================================
   sisPet Inc. — Bilingual (EN / ID) Views for [Korean Facility] vs [ODM]
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var isCat = (B.theme === "cat");

  function buildTopRightCallout() {
    var tx = P.tx;
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ ' + B.brandName.toUpperCase() + ' • SISPET INC. (*SC- SISTAR COMPANY)</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">PRIVATE LABEL</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Same Korean Formula Line, Your Own Brand", "Lini Formula Korea yang Sama, Merek Eksklusif Anda") + '</strong><br>' +
            tx("sisPet Inc. develops &amp; manufactures custom private-label pet food turnkey (50g–8.5kg).", "sisPet Inc. memproduksi merek pakan hewan eksklusif Anda secara turnkey (50g–8.5kg).") +
          '</div>' +
          '<a class="odm-btn" href="./b2b-odm.html">' + tx("ODM Program →", "Program ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* PAGE A: KOREAN FACILITY (manufacturing-facility.html) */
  function renderKoreanFacilityPage(root) {
    var tx = P.tx;

    var hardwareCards = [
      {
        code: "FACILITY 01 • FMIS TWIN-SCREW EXTRUSION", img: "./storage/s6-cleanroom-line.jpg",
        en: "Fresh Meat Injection System (FMIS) & Potable-Water Thermal Control",
        id: "Sistem Injeksi Daging Segar (FMIS) & Ekstrusi Air Layak Minum",
        descEn: "Instead of relying on high-heat rendered meat-meal powders, chilled food-grade deboned meats are emulsified and injected directly into twin-screw extruders using potable-standard water—minimizing protein denaturation and achieving uniform micro-porous kibble expansion.",
        descId: "Tanpa bergantung pada tepung meat-meal, daging segar dingin diinjeksi langsung ke ekstruder twin-screw memakai air standar layak minum untuk menjaga kualitas asam amino dan pori kibble yang merata."
      },
      {
        code: "FACILITY 02 • LOW-TEMP VACUUM COATING", img: "./storage/fac-05-vet-phd.jpg",
        en: "Post-Drying Vacuum Coater for Marine Omega Oils & Live Synbiotics",
        id: "Pelapisan Vakum Suhu Rendah (Minyak Omega & Sinbiotik Aktif)",
        descEn: "Heat-sensitive nutrients—salmon EPA/DHA oils, natural palatability broths, botanical extracts, and 3rd-generation probiotics—are infused deep into the porous kibble core under vacuum differential after thermal drying.",
        descId: "Nutrisi sensitif panas seperti minyak salmon EPA/DHA, kaldu alami, dan probiotik diresapkan hingga ke inti kibble secara vakum setelah proses pengeringan."
      },
      {
        code: "FACILITY 03 • ENCLOSED CHAIN-VEY & X-RAY", img: "./storage/fac-02-chainvey.jpg",
        en: "Enclosed Tubular Chain-Vey Conveying & Dual Foreign-Body Detection",
        id: "Konveyor Pipa Tertutup Chain-Vey & Deteksi X-Ray / Logam",
        descEn: "Kibble travels through enclosed sanitary Chain-Vey pipelines shielded from ambient dust, humidity, and lipid oxidation—passing magnetic traps, metal detectors, and X-ray inspection prior to barrier sealing.",
        descId: "Kibble bergerak di dalam pipa tertutup higienis Chain-Vey guna mencegah oksidasi lemak dan kontaminasi udara luar, melewati detektor logam serta pemindaian X-Ray."
      },
      {
        code: "FACILITY 04 • 3-ZONE POSITIVE-PRESSURE HVAC", img: "./storage/fac-03-hvac-clean.jpg",
        en: "HACCP & ISO 9001 Cleanroom Airflow Partitioning",
        id: "Tata Udara Ruang Bersih HVAC 3-Zona (HACCP & ISO 9001)",
        descEn: "Separates Raw Intake (+ Pa), Thermal Extrusion (++ Pa), and Clean Packaging (+++ Pa) zones under a positive air-pressure gradient so air from raw-handling rooms cannot flow into packaging suites.",
        descId: "Memisahkan Zona Bahan Baku, Zona Termal, dan Ruang Kemas Bersih dengan tekanan udara positif berjenjang agar udara area mentah tidak masuk ke area pengemasan."
      }
    ].map(function (c) {
      return (
        '<article class="ob-card"><div>' +
          '<div class="ob-card-thumb"><img src="' + c.img + '" alt="' + c.en + '" loading="lazy"><span class="ob-card-pill">' + c.code + '</span></div>' +
          '<h3 style="margin:0 0 8px;font-size:18px;font-weight:800;color:var(--ob-navy);">' + tx(c.en, c.id) + '</h3>' +
          '<p style="margin:0;font-size:13.4px;color:var(--ob-muted);line-height:1.62;">' + tx(c.descEn, c.descId) + '</p>' +
        '</div></article>'
      );
    }).join("");

    var qcGates = [
      [
        "GATE 01 • INBOUND RAW QC",
        "NIR + Mycotoxin + AV/POV Scan",
        "Pemindaian NIR, Mikotoksin & AV/POV",
        "Inbound raw meats and produce undergo Near-Infrared (NIR) nutrient scanning, rapid mycotoxin screening, and Acid/Peroxide Value (AV/POV) lipid freshness verification.",
        "Bahan baku daging segar dan sayuran melewati pemindaian nutrisi NIR, skrining cepat mikotoksin, serta uji kesegaran lemak (AV/POV) sebelum masuk ruang penyimpanan."
      ],
      [
        "GATE 02 • COLD & THAW ROOMS",
        "Dedicated Temperature Control",
        "Kontrol Ruang Dingin & Pencairan",
        "Approved human-grade raw meats are stored in dedicated cold/thawing chambers prior to FMIS emulsification to preserve freshness.",
        "Daging segar kualitas pangan disimpan di ruang pendingin dan ruang pencairan (thawing) khusus sebelum proses emulsifikasi FMIS."
      ],
      [
        "GATE 03 • TWO-BOWL VALIDATION",
        "Palatability & Fecal Score QC",
        "Uji Makan Two-Bowl & Skor Feses",
        "First-choice & intake-ratio Two-Bowl feeding trials paired with stool firmness and digestibility monitoring verify real-world performance.",
        "Uji rasio konsumsi Two-Bowl serta pemantauan kepadatan feses dan daya cerna memastikan performa nyata produk."
      ],
      [
        "GATE 04 • EXPORT COA & MAFRA",
        "Batch Release & Quarantine",
        "Rilis COA Batch & Karantina Ekspor",
        "Water-activity (Aw) checks, batch Certificate of Analysis (COA) issuance, and Korean MAFRA Veterinary Export Health Certificate processing.",
        "Pemeriksaan aktivitas air (Aw), penerbitan COA resmi setiap batch, serta pengurusan Sertifikat Kesehatan Ekspor Pemerintah Korea (MAFRA)."
      ]
    ].map(function (g) {
      return '<div class="dg-odm-step"><small>' + g[0] + '</small><h4>' + tx(g[1], g[2]) + '</h4><p>' + tx(g[3], g[4]) + '</p></div>';
    }).join("");

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildTopRightCallout() +
        '<div class="mp-hero-wide-split">' +
          '<div class="mp-hero-copy">' +
            '<span class="ob-kicker" style="margin-bottom:10px;">SOUTH KOREAN MANUFACTURING INFRASTRUCTURE • HACCP &amp; ISO 9001</span>' +
            '<h1>' + tx("Korean Cleanroom Facility &amp; <em>6-Pillar Scientific Quality Control</em>", "Fasilitas Ruang Bersih Korea &amp; <em>6 Pilar Kontrol Kualitas Ilmiah</em>") + '</h1>' +
            '<p>' + tx("Manufactured in South Korea under certified HACCP and ISO 9001 food-safety management—combining direct chilled Fresh Meat Injection (FMIS) twin-screw extrusion, post-drying vacuum coating, enclosed Chain-Vey pipelines, and 3-Zone positive-pressure cleanroom HVAC.", "Diproduksi di Korea Selatan dengan sertifikasi manajemen keamanan pangan HACCP dan ISO 9001—memadukan ekstrusi injeksi daging segar dingin (FMIS), vacuum coating suhu rendah, pipa tertutup Chain-Vey, serta ruang bersih HVAC 3-Zona.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#cleanroom-systems">' + tx("Inspect 4 Cleanroom Systems ↓", "Lihat 4 Sistem Fasilitas ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./b2b-odm.html">' + tx("Explore Turnkey ODM Program →", "Lihat Program ODM →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="mp-hero-visual-stage">' +
            '<div class="mp-hero-visual-frame"><img src="./storage/editorial/editorial-cleanroom.png" alt="South Korean HACCP Cleanroom Extruder and Chain-Vey"></div>' +
            '<div class="mp-hero-visual-caption"><strong>✦ KOREAN HACCP &amp; ISO 9001 PLANT</strong><span>' + tx("FMIS Twin-Screw Extruder &amp; Overhead Enclosed Chain-Vey", "Ekstruder Daging Segar FMIS &amp; Pipa Tertutup Chain-Vey") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="mp-ed-split" style="margin-bottom:44px;">' +
          '<div>' +
            '<span class="dg-eyebrow">SISLAB &amp; IN-PLANT QUALITY ASSURANCE LABORATORY</span>' +
            '<h2 class="dg-title">' + tx("NIR Spectrometer Nutrient Scans &amp; <em>Kibble Porosity Microscopy</em>", "Analisis Nutrisi Spektrometer NIR &amp; <em>Mikroskopi Pori Kibble</em>") + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:16px;">' + tx("In collaboration with veterinarians and PhD animal nutritionists, every production batch is tested across inbound raw ingredients, in-process extrusion density, and finished barrier pouches—verifying AAFCO/FEDIAF macro/micronutrient alignment and clean safety profiles.", "Melalui kolaborasi dokter hewan dan doktor nutrisi hewan, setiap batch produksi diuji sejak bahan baku tiba, kepadatan ekstrusi, hingga produk akhir untuk memastikan kesesuaian standar AAFCO/FEDIAF.") + '</p>' +
            '<div class="dg-odm-step-grid" style="grid-template-columns:1fr 1fr;">' + qcGates + '</div>' +
          '</div>' +
          '<div class="mp-ed-photo-large">' +
            '<img src="./storage/editorial/editorial-nbs-lab.png" alt="NIR Nutritional Quality Lab" loading="lazy">' +
            '<div class="mp-ed-photo-bar"><span>✦ LABORATORY VERIFICATION</span><div>' + tx("NIR Proximate Analyzer, Moisture/Aw Meter &amp; Porosity Microscope", "Spektrometer NIR, Pengukur Aktivitas Air &amp; Mikroskop Kibble") + '</div></div>' +
          '</div>' +
        '</div>' +

        '<div style="background:#F8FAFC;border:1.5px solid var(--ob-border-strong);border-radius:20px;padding:20px;">' +
          '<img src="./storage/facility-3zone-hvac-flow.svg" alt="3-Zone Positive-Pressure HVAC Flow" style="width:100%;height:auto;display:block;border-radius:12px;">' +
        '</div>' +
      '</div></section>' +

      '<section id="cleanroom-systems" class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:26px;">' +
          '<span class="dg-eyebrow">4 CORE MANUFACTURING HARDWARE PILLARS</span>' +
          '<h2 class="dg-title">' + tx("Engineered for Digestibility, Bio-Active Potency &amp; <em>Cleanroom Hygiene</em>", "Dirancang untuk Daya Cerna Tinggi, Potensi Bahan Aktif &amp; <em>Higienitas Ruang Bersih</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-2">' + hardwareCards + '</div>' +
        '<div class="ob-btn-row" style="margin-top:28px;">' +
          '<a class="ob-btn ob-btn-orange" href="./b2b-odm.html">' + tx("Next: See How sisPet Inc. Produces Your Brand (ODM) →", "Selanjutnya: Lihat Program Merek Sendiri (ODM) →") + '</a>' +
          '<a class="ob-btn ob-btn-outline" href="./contact-us.html">' + tx("Go to Inquiry Desk →", "Hubungi Meja Kontak →") + '</a>' +
        '</div>' +
      '</div></section>';

    var heroEl = root.querySelector(".ob-hero");
    if (heroEl) heroEl.setAttribute("data-mp-wide-ready", "1");
  }

  /* PAGE B: DEDICATED ODM PROGRAM (b2b-odm.html) */
  function renderDedicatedOdmPage(root) {
    var tx = P.tx;

    var baseCards = B.skus.map(function (s, i) {
      var n = i + 1;
      var pfx = isCat ? "stc-0" + n : "fyd-" + (n < 10 ? "0" + n : n);
      var pkg = s.pkgImg || ("./storage/packages/" + pfx + ".png");
      return (
        '<a href="./product__' + s.slug + '.html" style="background:#FFF;border:1px solid var(--ob-border);border-radius:14px;padding:12px;text-align:center;text-decoration:none;transition:transform 0.16s ease;display:block;">' +
          '<img src="' + pkg + '" alt="' + s.code + '" style="width:100%;height:155px;object-fit:contain;display:block;margin:0 auto 8px;background:#ECEEF1;border-radius:9px;padding:6px;">' +
          '<strong style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);display:block;">' + s.code + ' BASE</strong>' +
          '<span style="font-size:12.2px;font-weight:800;color:var(--ob-navy);display:block;margin-top:2px;">' + tx(s.nameEn, s.nameId) + '</span>' +
          '<small style="font-family:var(--ob-font-mono);font-size:10px;color:var(--ob-muted);">CP ' + s.protein + ' • Fat ' + s.fat + '</small>' +
        '</a>'
      );
    }).join("");

    var kibbleListEn = isCat ? "6.0mm Kitten, 7.5mm Senior, 8.0–8.5mm Adult" : "6.5mm Puppy, 7.5mm Small, 8.0mm Regular, 13.0mm Large Bite";
    var kibbleListId = isCat ? "6.0mm Kitten, 7.5mm Senior, 8.0–8.5mm Dewasa" : "6.5mm Puppy, 7.5mm Ras Kecil, 8.0mm Reguler, 13.0mm Large Bite";

    var roadmapSteps = [
      [
        "STEP 01",
        "Brand Positioning & Margin Target",
        "Posisi Merek & Target Margin",
        "Define your target retail/clinic channel, landed cost structure, and preferred US packaging architecture (Clinical White / Clean Stone / Architectural Dark / Pro Navy).",
        "Tentukan segmen pasar ritel/klinik, struktur harga modal, serta sistem desain kemasan AS pilihan Anda (Putih Klinis / Linen-Stone / Matte Gelap / Pro Navy)."
      ],
      [
        "STEP 02",
        "Select Proven Base or Custom R&D",
        "Pilih Basis Formula atau R&D Kustom",
        "Fast-track using our " + B.skus.length + " pre-validated Korean human-grade bases or fine-tune functional actives with sisLab vets & PhD nutritionists.",
        "Percepat peluncuran memakai " + B.skus.length + " basis formula human-grade Korea teruji kami atau kustomisasi bahan aktif bersama tim dokter hewan & PhD sisLab."
      ],
      [
        "STEP 03",
        "Kibble Die & Two-Bowl Trial",
        "Cetakan Kibble & Uji Makan Sampel",
        "Choose kibble geometry (" + kibbleListEn + ") and evaluate pilot samples.",
        "Pilih ukuran cetakan kibble (" + kibbleListId + ") dan evaluasi sampel uji palatabilitas."
      ],
      [
        "STEP 04",
        "Barrier Pouch & 12-Item Label QC",
        "Kemasan Kedap & Audit Label 12 Poin",
        "Engineer 50g trial sachets, 1.0kg / 2.0kg / 3.4kg Flat-Bottom 8-Side Seal zipper pouches, or 8.5kg Quad-Seal sacks + mandatory regulatory label audit.",
        "Siapkan sachet sampel 50g, pouch zipper Flat-Bottom 1.0kg / 2.0kg / 3.4kg, atau karung Quad-Seal 8.5kg beserta pemeriksaan kepatuhan label wajib."
      ],
      [
        "STEP 05",
        "Korean Cleanroom Mass Production",
        "Produksi Massal Ruang Bersih Korea",
        "Manufacture at our partnered Korean HACCP & ISO 9001 facility with FMIS fresh-meat extrusion, vacuum coating, and enclosed Chain-Vey hygiene.",
        "Produksi di pabrik mitra Korea bersertifikat HACCP & ISO 9001 dengan ekstrusi daging segar FMIS, vacuum coating, dan konveyor tertutup Chain-Vey."
      ],
      [
        "STEP 06",
        "Batch COA & MAFRA Health Cert",
        "Penerbitan COA & Sertifikat MAFRA",
        "Issue accredited batch COA, Korean MAFRA Veterinary Export Health Certificate, Certificate of Origin, and FCL/LCL shipping docs.",
        "Penerbitan COA resmi per batch, Sertifikat Kesehatan Karantina Ekspor Pemerintah Korea (MAFRA), SKA, dan dokumen pengapalan FCL/LCL."
      ],
      [
        "STEP 07",
        "Team RA Import & Market Launch",
        "Izin Impor Team RA & Peluncuran",
        "PT. SISTAR Indonesia Team RA supports destination import registration alongside optional O2O sell-out collaboration.",
        "Team RA PT. SISTAR Indonesia mendampingi proses registrasi impor negara tujuan beserta opsi kolaborasi pemasaran O2O."
      ]
    ].map(function (st) {
      return '<div class="dg-odm-step"><small>' + st[0] + '</small><h4>' + tx(st[1], st[2]) + '</h4><p>' + tx(st[3], st[4]) + '</p></div>';
    }).join("");

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        '<div class="mp-hero-wide-split">' +
          '<div class="mp-hero-copy">' +
            '<span class="ob-kicker" style="margin-bottom:10px;">TURNKEY PRIVATE-LABEL MANUFACTURING BY SISPET INC.</span>' +
            '<h1>' + tx("Launch <em>Your Own Pet Food Brand</em> on Our Korean Human-Grade Line", "Luncurkan <em>Merek Pakan Hewan Anda Sendiri</em> di Lini Human-Grade Korea Kami") + '</h1>' +
            '<p>' + tx("Want your own exclusive brand produced with the exact same Korean human-grade fresh-meat quality as " + B.brandName + "? sisPet Inc. (*sc- sistar company) manages R&D formulation, kibble die selection, high-barrier pouch design (50g to 8.5kg), HACCP/ISO 9001 cleanroom manufacturing, and Team RA export-import registration turnkey.", "Ingin memiliki merek eksklusif sendiri dengan standar kualitas daging segar human-grade Korea yang sama seperti " + B.brandName + "? sisPet Inc. (*sc- sistar company) menangani formulasi R&D, pemilihan ukuran kibble, desain kemasan kedap (50g–8.5kg), produksi ruang bersih HACCP/ISO 9001, hingga izin ekspor-impor Team RA secara menyeluruh.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="./contact-us.html?mode=odm">' + tx("Start Custom ODM Brief →", "Mulai Proyek ODM Anda →") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=both">' + tx("Propose Hybrid Brand + ODM Deal →", "Ajukan Kontrak Hibrida B2B + ODM →") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="./manufacturing-facility.html">' + tx("Inspect Korean Facility →", "Lihat Fasilitas Pabrik →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="mp-hero-visual-stage">' +
            '<div class="mp-hero-visual-frame"><img src="./storage/editorial/editorial-odm-kit.png" alt="5 Private-Label Pouch Sizes and Kibble Die Caliper Kit"></div>' +
            '<div class="mp-hero-visual-caption"><strong>✦ TURNKEY ODM PACKAGING &amp; DIE TOOLKIT</strong><span>' + tx("50g Sachet • 1kg / 2kg / 3.4kg Flat-Bottom • 8.5kg Quad-Seal + 6mm–13mm Dies", "Sachet 50g hingga Bulk 8.5kg + Kalibrasi Cetakan Kibble 6mm–13mm") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="ob-section is-white"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("3 FLEXIBLE PARTNERSHIP &amp; ODM STRUCTURES", "3 SKEMA KEMITRAAN &amp; KONTRAK ODM FLEKSIBEL") + '</span>' +
        '<h2 class="dg-title">' + tx("Choose Pure ODM — Or Combine <em>Immediate Brand Distribution + Exclusive Private Label</em>", "Pilih Murni ODM — Atau Kombinasikan <em>Distribusi Langsung + Merek Eksklusif Anda</em>") + '</h2>' +
        '<div class="mp-deal-models" style="margin-bottom:44px;">' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 01 • READY BRAND</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Official Brand Distribution", "Distribusi Resmi " + B.brandName) + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Stock " + B.brandName + " (" + B.skus.length + " SKUs) immediately with minimal R&amp;D lead time, 50g trial sachets, and protected territory margins.", "Pasarkan " + B.brandName + " (" + B.skus.length + " SKU) segera tanpa menunggu waktu pengembangan, lengkap dukungan sampel 50g &amp; proteksi margin.") + '</p></div><a class="ob-btn ob-btn-outline" style="margin-top:16px;" href="./contact-us.html?mode=b2b">' + tx("Request Wholesale Terms →", "Minta Offer Sheet B2B →") + '</a></div>' +
          '<div class="mp-model-card is-hybrid-featured"><div><span class="ob-kicker" style="margin-bottom:8px;">★ MODEL 02 • RECOMMENDED FOR KEY PARTNERS</span><h3 style="margin:4px 0 8px;font-size:21px;">' + tx("Hybrid Deal: Ready Brand + Your Private-Label ODM", "Kontrak Hibrida: Distribusi Brand + Merek ODM Anda") + '</h3><p style="font-size:13.6px;opacity:0.94;">' + tx("Generate immediate revenue and verify local flavor demand with our ready SKUs today, while sisPet Inc. simultaneously develops and manufactures your exclusive private-label line.", "Raih omzet langsung hari ini dengan lini siap jual kami sembari sisPet Inc. memproduksi merek eksklusif (Private-Label) perusahaan Anda secara paralel.") + '</p></div><a class="ob-btn ob-btn-gold" style="margin-top:16px;" href="./contact-us.html?mode=both">' + tx("Configure Hybrid Contract →", "Susun Kontrak Hibrida →") + '</a></div>' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 03 • DEDICATED PRIVATE LABEL</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Custom Turnkey ODM", "Manufaktur Penuh Merek Sendiri") + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Build your standalone brand from our " + B.skus.length + " proven human-grade bases or custom sisLab recipes with tailored pouch artwork and Team RA licensing.", "Bangun merek mandiri Anda dari " + B.skus.length + " basis formula teruji kami lengkap desain kemasan khusus dan dokumen ekspor-impor Team RA.") + '</p></div><a class="ob-btn ob-btn-orange" style="margin-top:16px;" href="./contact-us.html?mode=odm">' + tx("Configure ODM Project →", "Susun Proyek ODM →") + '</a></div>' +
        '</div>' +

        '<span class="dg-eyebrow">' + B.skus.length + ' ' + tx("PRE-VALIDATED HUMAN-GRADE ODM BASE RECIPES", "BASIS RESEP HUMAN-GRADE SIAP PAKAI UNTUK ODM") + '</span>' +
        '<h3 style="margin:0 0 14px;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Select Any Proven Base Formula Below to Fast-Track Your Private-Label Launch", "Pilih Basis Formula Teruji di Bawah Ini untuk Mempercepat Peluncuran Merek Anda") + '</h3>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:14px;">' + baseCards + '</div>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("7-STEP TURNKEY EXECUTION &amp; PACKAGING COMPLIANCE", "7 TAHAP EKSEKUSI TURNKEY &amp; STANDAR REGULASI KEMASAN") + '</span>' +
        '<h2 class="dg-title">' + tx("From Brand Brief to Export Containers — <em>Managed End-to-End by sisPet Inc.</em>", "Dari Konsep Merek hingga Pengapalan Kontainer — <em>Dikelola Penuh oleh sisPet Inc.</em>") + '</h2>' +
        '<p class="dg-desc" style="margin-bottom:22px;">' + tx("Batch tonnage, digital vs. rotogravure film MOQs, and registration schedules below reflect typical Korean ODM planning benchmarks and adjust per final contract scope.", "Skala batch produksi, MOQ cetak film kemasan, dan jadwal registrasi di bawah mencerminkan standar perencanaan umum industri ODM Korea dan menyesuaikan ruang lingkup kontrak akhir.") + '</p>' +
        '<div class="dg-odm-step-grid" style="margin-bottom:28px;">' + roadmapSteps + '</div>' +

        '<div class="dg-table-wrap">' +
          '<table class="dg-table">' +
            '<thead><tr><th>' + tx("ODM Module", "Modul ODM") + '</th><th>' + tx("Industrial Options", "Pilihan Spesifikasi Industri") + '</th><th>' + tx("sisPet Inc. &amp; Regulatory Deliverable", "Dukungan Teknis sisPet Inc. &amp; Regulasi") + '</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>1. ' + tx("Pouch Structures", "Struktur Kemasan") + '</strong></td><td>' + tx("• <strong>50 g</strong> Nitrogen-Flushed 3-Side Trial Sachet<br>• <strong>1.0 / 2.0 / 3.4 kg</strong> Flat-Bottom 8-Side Seal Box Zipper Pouch<br>• <strong>8.5 – 15 kg</strong> Heavy-Duty Quad-Seal Breeder/Cattery Sack", "• <strong>50 g</strong> Sachet Sampel 3-Sisi Injeksi Nitrogen<br>• <strong>1.0 / 2.0 / 3.4 kg</strong> Pouch Zipper Flat-Bottom 8-Sisi<br>• <strong>8.5 – 15 kg</strong> Karung Quad-Seal Breeder/Cattery") + '</td><td>' + tx("Multi-layer aluminum/VMPET high-barrier laminate engineered against tropical humidity &amp; lipid oxidation (NO AIR-HOLE integrity).", "Laminasi multi-lapis aluminium/VMPET kedap udara untuk menahan kelembapan tropis &amp; oksidasi lemak (desain NO AIR-HOLE).") + '</td></tr>' +
              '<tr><td><strong>2. ' + tx("US Design Systems", "4 Sistem Desain AS") + '</strong></td><td>' + tx("• Archetype A: Clinical White Grid<br>• Archetype B: Clean Human-Grade Linen-Stone<br>• Archetype C: Matte Dark + White Spec Label<br>• Archetype D: Pro Slate-Navy + Kibble Scale", "• Arsitektur A: Putih Klinis Veteriner<br>• Arsitektur B: Linen-Stone Human-Grade<br>• Arsitektur C: Matte Gelap + Label Putih<br>• Arsitektur D: Pro Slate-Navy + Skala Kibble") + '</td><td>' + tx("Adaptable to your private-label brand identity with digital print pilot options or full rotogravure cylinder production.", "Dapat disesuaikan penuh dengan identitas merek Anda melalui cetak digital awal maupun cetak silinder rotogravure skala volume.") + '</td></tr>' +
              '<tr><td><strong>3. ' + tx("12 Mandatory Label Items", "12 Poin Wajib Label") + '</strong></td><td>' + tx("1) Product &amp; Feed Class &nbsp;2) Net Wt &nbsp;3) Guaranteed Analysis &nbsp;4) Descending Ingredient List &nbsp;5) Target Species/Stage &nbsp;6) Feeding &amp; Transition Guide", "1) Nama &amp; Klasifikasi Pakan &nbsp;2) Berat Bersih &nbsp;3) Analisis Nutrisi &nbsp;4) Urutan Komposisi Bahan &nbsp;5) Target Hewan/Usia &nbsp;6) Tabel Takaran &amp; Transisi") + '</td><td>' + tx("7) Mfg/Exp Date &amp; Lot &nbsp;8) Storage Guide &nbsp;9) Manufacturer &amp; Brand Owner &nbsp;10) AAFCO Statement &nbsp;11) Barcode/Origin &nbsp;12) Import Reg. No. (Team RA).", "7) Tanggal Produksi/Kedaluwarsa &amp; Lot &nbsp;8) Petunjuk Simpan &nbsp;9) Produsen &amp; Pemilik Merek &nbsp;10) Klaim AAFCO &nbsp;11) Barcode/Asal &nbsp;12) Nomor Izin Impor (Team RA).") + '</td></tr>' +
              '<tr><td><strong>4. ' + tx("Export &amp; Team RA", "Ekspor &amp; Team RA") + '</strong></td><td>' + tx("FOB Korean Port / CIF Destination / Indonesia Direct Import", "FOB Pelabuhan Korea / CIF Negara Tujuan / Impor Langsung Indonesia") + '</td><td>' + tx("Batch COA, Korean MAFRA Veterinary Health Certificate, Free Sale Certificate &amp; PT. SISTAR Indonesia import licensing support.", "Dokumen COA per batch, Sertifikat Kesehatan Karantina Korea (MAFRA), Free Sale Certificate &amp; pendampingan izin impor PT. SISTAR Indonesia.") + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '<div class="ob-btn-row" style="margin-top:26px;">' +
          '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">' + tx("Open ODM Inquiry Builder →", "Buka Formulir Proyek ODM →") + '</a>' +
          '<a class="ob-btn ob-btn-wa" href="' + P.waMain("Hello sisPet Inc., we reviewed your dedicated ODM page for " + B.brandName + " and would like to discuss a private-label contract.") + '" target="_blank">💬 WhatsApp (081 394 411 002)</a>' +
        '</div>' +
      '</div></section>';

    var heroEl = root.querySelector(".ob-hero");
    if (heroEl) heroEl.setAttribute("data-mp-wide-ready", "1");
  }

  function bootFacilityAndOdm() {
    var facEl = document.getElementById("dg-facility-view");
    var odmEl = document.getElementById("dg-odm-view");
    if (facEl) renderKoreanFacilityPage(facEl);
    if (odmEl) renderDedicatedOdmPage(odmEl);
  }

  document.addEventListener("DOMContentLoaded", bootFacilityAndOdm);
  P.onLangChange(bootFacilityAndOdm);
})();