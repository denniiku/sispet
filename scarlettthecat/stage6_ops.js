/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — Stage 6 Shared Operations Engine
   Powers manufacturing-facility.html, b2b-odm.html & contact-us.html
   for BOTH /scarlettthecat/ (6 SKUs) and /foreveryoungdog/ (12 SKUs)
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var speciesEn = B.theme === "cat" ? "Feline" : "Canine";
  var speciesId = B.theme === "cat" ? "Kucing" : "Anjing";
  var skuTotal  = B.skus.length;

  /* Persistent Form State for contact-us.html across EN <-> ID switches */
  var formState = {
    inited: false,
    track: "odm",
    company: "",
    person: "",
    city: "",
    replyTo: "",
    scaleIdx: 0,
    notes: "",
    skus: [],
    packs: ["1.0 kg", "2.0 kg", "8.5 kg"]
  };

  function initContactStateOnce() {
    if (formState.inited) return;
    formState.inited = true;
    formState.skus = B.skus.slice(0, Math.min(4, B.skus.length)).map(function (s) { return s.code; });
    try {
      var q = new URLSearchParams(window.location.search);
      var qMode = (q.get("mode") || "").toLowerCase();
      if (qMode === "b2b" || qMode === "odm" || qMode === "both") formState.track = qMode;
      var qSku = (q.get("sku") || "").toUpperCase();
      if (qSku) formState.skus = [qSku];
    } catch (e) {}
  }

  function buildOdmUpperRightBanner(contextTopic) {
    var tx = P.tx;
    var msg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we would like to discuss Custom ODM / Private-Label production referencing " + B.brandName + " (" + contextTopic + ").";
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ ' + B.brandName.toUpperCase() + ' • SISPET INC. (*SC- SISTAR COMPANY)</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 ODM AVAILABLE</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Custom Private-Label / ODM Production by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Want your own brand manufactured on this Korean human-grade " + speciesEn.toLowerCase() + " line? sisPet Inc. delivers turnkey ODM.", "Ingin merek Anda diproduksi di lini pakan " + speciesId.toLowerCase() + " human-grade Korea ini? sisPet Inc. memproduksinya secara turnkey.") +
          '</div>' +
          '<a class="odm-btn" href="./contact-us.html?mode=odm">' + tx("Start ODM Brief →", "Mulai Proyek ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     1. KOREAN MANUFACTURING FACILITY & 6-PILLAR QC (manufacturing-facility.html)
     ======================================================================== */
  function renderFacilityPage(root) {
    var tx = P.tx;
    var odmMsg = "Hello sisPet Inc., after reviewing your Korean HACCP & ISO 9001 facility & 3-Zone Chain-Vey QC standards, we would like to inquire about Custom ODM / B2B supply for " + B.brandName + ".";

    var gates = [
      ["GATE 01 • INBOUND LAB", "Mycotoxin & NIR Screening", "Uji Mikotoksin & Analisis NIR", "Fresh food-grade meats, grains, and vegetables undergo rapid mycotoxin kit testing and Near-Infrared (NIR) nutrient verification before entering dedicated cold/thawing rooms.", "Bahan baku daging segar dan sayuran melewati skrining kit mikotoksin cepat serta pemindaian nutrisi NIR sebelum masuk ke ruang penyimpanan dingin/pencairan khusus."],
      ["GATE 02 • EXTRUSION", "Potable-Water Thermal Control", "Ekstrusi Air Standar Pangan", "Automated extrusion lines utilize potable-standard water and real-time density/moisture sensors to achieve consistent kibble porosity and digestibility.", "Lini ekstrusi otomatis menggunakan air berstandar layak minum serta sensor kepadatan/kelembapan real-time untuk tekstur kibble yang merata dan mudah dicerna."],
      ["GATE 03 • CHAIN-VEY", "Enclosed Tubular Conveying", "Konveyor Tertutup Chain-Vey", "Hygienic enclosed Chain-Vey pipelines transport kibble gently without direct ambient-air exposure, helping prevent dust, oxidation, and cross-contamination.", "Sistem pipa konveyor tertutup Chain-Vey memindahkan kibble secara higienis tanpa paparan langsung udara luar guna mencegah kontaminasi silang."],
      ["GATE 04 • CLEANROOM COA", "3-Zone HVAC & Batch Release", "Ruang Bersih HVAC & Uji COA", "Final aroma oil coating and high-barrier sealing occur inside positive-pressure clean zones, followed by periodic nutrient & hazard verification prior to release.", "Pelapisan minyak aroma dan pengemasan kedap udara berlangsung di zona bersih bertekanan positif, diikuti uji nutrisi serta keamanan zat berbahaya."]
    ].map(function (g) {
      return (
        '<div class="s6-gate-card">' +
          '<small>' + g[0] + '</small>' +
          '<h4>' + tx(g[1], g[2]) + '</h4>' +
          '<p>' + tx(g[3], g[4]) + '</p>' +
        '</div>'
      );
    }).join("");

    var pillarExtras = [
      { img: "./storage/s6-lab-microscope.jpg",  checksEn: ["Inbound mycotoxin rapid-kit & moisture inspection", "NIR proximate scan (protein, fat, moisture, ash)", "Dedicated cold & controlled thawing chambers"], checksId: ["Inspeksi cepat kit mikotoksin & kadar air bahan masuk", "Pemindaian nutrisi NIR (protein, lemak, air, abu)", "Ruang pendingin & ruang pencairan (thawing) terpisah"] },
      { img: "./storage/s6-cleanroom-line.jpg",  checksEn: ["Automated extrusion for uniform kibble expansion", "Enclosed Chain-Vey tubular transfer system", "Minimized kibble breakage & external air contact"], checksId: ["Kontrol ekstrusi otomatis untuk keseragaman butiran", "Sistem transfer pipa tertutup Chain-Vey yang higienis", "Meminimalkan remahan kibble & kontak udara luar"] },
      { img: "./storage/fac-03-hvac-clean.jpg",  checksEn: ["Partitioned High-Risk, Medium-Risk & Clean Zones", "Positive-pressure airflow gradient engineering", "Prevents raw-zone air from entering packaging rooms"], checksId: ["Pemisahan Zona Risiko Tinggi, Menengah & Zona Bersih", "Rekayasa gradien aliran udara bertekanan positif", "Mencegah udara area bahan mentah masuk ke ruang kemas"] },
      { img: "./storage/fac-04-haccp-iso.jpg",   checksEn: ["HACCP certified food-safety hazard management", "ISO 9001 quality management system compliance", "Scheduled CIP sanitation & equipment calibration"], checksId: ["Sertifikasi manajemen keamanan pangan HACCP", "Standar sistem manajemen mutu internasional ISO 9001", "Sanitasi terjadwal & kalibrasi peralatan produksi"] },
      { img: "./storage/fac-05-vet-phd.jpg",     checksEn: ["Co-formulated with veterinarians & PhD nutritionists", "Calibrated under SISTAR Nutri Balance System (N.B.S.)", "Designed to align with AAFCO & FEDIAF profiles"], checksId: ["Kolaborasi peneliti pakan, dokter hewan & doktor nutrisi", "Terkalibrasi dengan SISTAR Nutri Balance System (N.B.S.)", "Mengacu pada pedoman nutrisi internasional AAFCO & FEDIAF"] },
      { img: "./storage/s6-container-export.jpg",checksEn: ["Periodic macro/micronutrient & Ca:P verification", "Screening against heavy metals & hazardous residues", "Export COA & Health Certificate support via Team RA"], checksId: ["Uji berkala keseimbangan nutrisi makro/mikro & Ca:P", "Pemeriksaan bebas logam berat & residu berbahaya", "Dukungan dokumen COA & Sertifikat Kesehatan Ekspor (RA)"] }
    ];

    var deepPillars = B.facilityPillars.map(function (fp, i) {
      var ex = pillarExtras[i] || pillarExtras[0];
      var lis = (P.getLang() === "id" ? ex.checksId : ex.checksEn).map(function (c) { return '<li>' + c + '</li>'; }).join("");
      return (
        '<article class="s6-pillar-card">' +
          '<div class="s6-pillar-img">' +
            '<img src="' + ex.img + '" alt="' + fp.en + '" loading="lazy">' +
            '<span class="ob-card-pill">' + fp.code + '</span>' +
          '</div>' +
          '<div class="s6-pillar-body">' +
            '<h3 style="margin:0 0 8px;font-size:19px;font-weight:800;color:var(--ob-navy);">' + tx(fp.en, fp.id) + '</h3>' +
            '<p style="margin:0;font-size:13.6px;color:var(--ob-muted);line-height:1.62;">' + tx(fp.descEn, fp.descId) + '</p>' +
            '<ul class="s6-check-list">' + lis + '</ul>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmUpperRightBanner("Korean Manufacturing Facility & QC") +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Korean Cleanroom Manufacturing &amp; <em>6-Pillar Scientific Quality Control</em>", "Fasilitas Manufaktur Ruang Bersih Korea &amp; <em>6 Pilar Kontrol Kualitas Ilmiah</em>") + '</h1>' +
            '<p>' + tx("For the healthy lives of companion animals, sisPet Inc. (*sc- sistar company) manufactures " + B.brandName + "—and custom private-label ODM partner brands—at our partnered Korean HACCP &amp; ISO 9001 facility featuring NIR raw-material screening, enclosed Chain-Vey conveying, and 3-Zone positive-pressure HVAC engineering.", "Demi kehidupan hewan kesayangan yang sehat, sisPet Inc. (*sc- sistar company) memproduksi " + B.brandName + "—serta merek ODM eksklusif mitra—di fasilitas mitra Korea bersertifikat HACCP &amp; ISO 9001 dengan skrining NIR, konveyor tertutup Chain-Vey, dan tata udara HVAC 3-Zona.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#six-pillars">' + tx("Inspect 6 Facility Pillars ↓", "Lihat 6 Pilar Fasilitas ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./b2b-odm.html">🏭 ' + tx("Turnkey ODM &amp; B2B Programs →", "Program ODM &amp; B2B →") + '</a>' +
              '<a class="ob-btn ob-btn-wa" href="' + P.waMain(odmMsg) + '" target="_blank">💬 WhatsApp Desk</a>' +
            '</div>' +
          '</div>' +
          '<div style="border-radius:20px;overflow:hidden;border:1.5px solid rgba(253,230,138,0.4);box-shadow:0 20px 44px rgba(0,0,0,0.3);">' +
            '<img src="./storage/s6-cleanroom-line.jpg" alt="Korean Automated Pet Food Facility" style="width:100%;height:285px;object-fit:cover;display:block;">' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 3-ZONE HVAC & CHAIN-VEY ARCHITECTURE */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:24px;">' +
          '<span class="s6-eyebrow">' + tx("CONTAMINATION-CONTROL PLANT ARCHITECTURE", "ARSITEKTUR PABRIK BEBAS KONTAMINASI SILANG") + '</span>' +
          '<h2 class="s6-sec-title">' + tx("3-Zone Positive-Pressure HVAC &amp; <em>Enclosed Chain-Vey Flow</em>", "Tata Udara HVAC 3-Zona &amp; <em>Aliran Konveyor Tertutup Chain-Vey</em>") + '</h2>' +
          '<p class="s6-sec-desc">' + tx("Airflow pressure is engineered highest in the Clean Packaging Zone and steps down toward thermal and raw-intake areas, preventing airborne contaminants from migrating toward finished kibble.", "Tekanan udara dirancang paling tinggi di Zona Pengemasan Bersih dan mengalir keluar menuju area termal serta bahan baku, mencegah udara area mentah masuk ke produk jadi.") + '</p>' +
        '</div>' +
        '<div class="s6-diagram-frame"><img src="./storage/facility-3zone-hvac-flow.svg" alt="3-Zone HVAC and Chain-Vey Diagram"></div>' +
        '<div class="s6-gate-grid">' + gates + '</div>' +
      '</div></section>' +

      /* 6 FACILITY PILLARS DEEP DIVE */
      '<section id="six-pillars" class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:28px;">' +
          '<span class="s6-eyebrow">' + tx("6 PILLARS OF MANUFACTURING EXCELLENCE", "6 PILAR KEUNGGULAN MANUFAKTUR & QC") + '</span>' +
          '<h2 class="s6-sec-title">' + tx("Rigorous Verification from <em>Raw Intake to Finished Pouch</em>", "Verifikasi Ketat dari <em>Penerimaan Bahan Segar hingga Kemasan Akhir</em>") + '</h2>' +
        '</div>' +
        '<div class="s6-pillar-grid">' + deepPillars + '</div>' +
      '</div></section>' +

      /* COMPLIANCE & EXPORT DOCUMENTATION TABLE */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:22px;">' +
          '<span class="s6-eyebrow">' + tx("CERTIFICATIONS & EXPORT DOCUMENTATION", "SERTIFIKASI & DOKUMEN EKSPOR-IMPOR (TEAM RA)") + '</span>' +
          '<h2 class="s6-sec-title">' + tx("Standards &amp; Regulatory Readiness for <em>B2B &amp; ODM Partners</em>", "Kesiapan Standar Mutu &amp; Regulasi bagi <em>Mitra B2B &amp; ODM</em>") + '</h2>' +
        '</div>' +
        '<div class="s6-table-wrap">' +
          '<table class="s6-table">' +
            '<thead><tr>' +
              '<th>' + tx("Quality / Regulatory Pillar", "Aspek Kualitas & Regulasi") + '</th>' +
              '<th>' + tx("Facility & Formulation Benchmark", "Standar Fasilitas & Formulasi") + '</th>' +
              '<th>' + tx("Partner Deliverable (B2B & sisPet Inc. ODM)", "Manfaat bagi Mitra B2B & ODM sisPet Inc.") + '</th>' +
            '</tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>HACCP &amp; ISO 9001</strong></td><td>' + tx("Certified hazard analysis &amp; quality management SOPs", "Sertifikasi manajemen keamanan pangan &amp; mutu internasional") + '</td><td>' + tx("Consistent batch stability &amp; audit-ready factory credentials", "Stabilitas kualitas antar-batch &amp; kredibilitas pabrik ekspor") + '</td></tr>' +
              '<tr><td><strong>AAFCO &amp; FEDIAF Alignment</strong></td><td>' + tx("Veterinary &amp; PhD nutritionist N.B.S. formulation design", "Formulasi ilmiah N.B.S. oleh dokter hewan &amp; doktor nutrisi") + '</td><td>' + tx("Complete &amp; balanced daily nutritional positioning across life stages", "Klaim nutrisi harian lengkap &amp; seimbang sesuai tahap usia") + '</td></tr>' +
              '<tr><td><strong>NIR &amp; Hazard Lab QC</strong></td><td>' + tx("Mycotoxin screening, proximate analysis &amp; hazard checks", "Skrining mikotoksin, uji proksimat NIR &amp; bebas zat berbahaya") + '</td><td>' + tx("Batch Certificate of Analysis (COA) issued for export shipments", "Dokumen Certificate of Analysis (COA) resmi untuk setiap pengapalan") + '</td></tr>' +
              '<tr><td><strong>Team RA Export / Import</strong></td><td>' + tx("Korean export quarantine &amp; PT. SISTAR Indonesia import desk", "Karantina ekspor Korea &amp; tim registrasi impor PT. SISTAR Indonesia") + '</td><td>' + tx("End-to-end Health Certificate &amp; destination registration support", "Dukungan Sertifikat Kesehatan &amp; pengurusan izin edar negara tujuan") + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="ob-btn-row" style="margin-top:24px;">' +
          '<a class="ob-btn ob-btn-orange" href="./b2b-odm.html">🏭 ' + tx("Explore Turnkey ODM &amp; B2B Terms →", "Lihat Program ODM &amp; Distribusi B2B →") + '</a>' +
          '<a class="ob-btn ob-btn-outline" href="./shop.html">' + tx("Browse All " + skuTotal + " Functional SKUs →", "Lihat Katalog " + skuTotal + " SKU →") + '</a>' +
        '</div>' +
      '</div></section>';
  }

  /* ========================================================================
     2. B2B DISTRIBUTION & SISPET INC. TURNKEY ODM HUB (b2b-odm.html)
     ======================================================================== */
  function renderB2bOdmPage(root) {
    var tx = P.tx;

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmUpperRightBanner("B2B Distribution & Turnkey ODM Hub") +
        '<div class="ob-hero-grid">' +
          '<div>' +
            '<h1>' + tx("Two Growth Engines — <em>Official B2B Distribution</em> or <em>Turnkey Custom ODM by sisPet Inc.</em>", "Dua Mesin Pertumbuhan — <em>Distribusi Resmi B2B</em> atau <em>Produksi ODM oleh sisPet Inc.</em>") + '</h1>' +
            '<p>' + tx("Partner with PT. SISTAR Indonesia to distribute " + B.brandName + " (" + skuTotal + " functional SKUs) with protected wholesale margins, or commission sisPet Inc. (*sc- sistar company) to manufacture your own private-label brand using this exact Korean human-grade production platform.", "Bermitra dengan PT. SISTAR Indonesia untuk mendistribusikan " + B.brandName + " (" + skuTotal + " SKU fungsional) dengan margin grosir terlindungi, atau percayakan kepada sisPet Inc. untuk memproduksi merek eksklusif Anda sendiri di lini human-grade Korea yang sama.") + '</p>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="#odm-pipeline">🏭 ' + tx("5-Step Custom ODM Pipeline ↓", "5 Tahap Produksi ODM ↓") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="#indonesia-b2b">' + tx("Indonesia B2B &amp; O2O Network ↓", "Jaringan B2B &amp; O2O Indonesia ↓") + '</a>' +
              '<a class="ob-btn ob-btn-orange" href="./contact-us.html?mode=odm">' + tx("Open Brief Builder →", "Susun Proposal →") + '</a>' +
            '</div>' +
          '</div>' +
          '<div style="border-radius:20px;overflow:hidden;border:1.5px solid rgba(253,230,138,0.4);box-shadow:0 20px 44px rgba(0,0,0,0.3);">' +
            '<img src="./storage/s6-odm-design.jpg" alt="sisPet Inc. B2B and Custom ODM" style="width:100%;height:285px;object-fit:cover;display:block;">' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* DUAL ENGAGEMENT TRACKS: B2B vs ODM */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="s6-dual-tracks">' +
          '<div class="s6-track-panel">' +
            '<div>' +
              '<span class="s6-eyebrow">TRACK A • COMMERCIAL DISTRIBUTION</span>' +
              '<h3 style="font-size:24px;font-weight:800;color:var(--ob-navy);margin:4px 0 10px;">' + tx("Official " + B.brandName + " B2B Dealership", "Kemitraan Distribusi Resmi " + B.brandName) + '</h3>' +
              '<p style="font-size:14.2px;color:var(--ob-muted);line-height:1.65;">' + tx("Ideal for regional wholesalers, pet shop chains, veterinary clinics (Vet Corners), grooming salons, and cattery/kennel operators seeking high-repeat Korean human-grade nutrition.", "Ideal bagi distributor wilayah, jaringan pet shop, klinik hewan (Vet Corner), salon grooming, serta operator cattery/kennel.") + '</p>' +
              '<ul class="s6-check-list" style="margin-bottom:20px;">' +
                '<li>' + tx("Zero Public Price dumping — protected B2B reseller &amp; distributor margins", "Kebijakan Tanpa Harga Publik — proteksi margin grosir &amp; ritel mitra") + '</li>' +
                '<li>' + tx("50g Trial Sachets + 1kg/2kg/3.4kg Retail + 8.5kg Breeder/Cattery formats", "Tersedia Sachet Sampel 50g, Ritel 1kg/2kg/3.4kg, hingga Bulk 8.5kg") + '</li>' +
                '<li>' + tx("Eligible for SISTAR Fair 3-Card rebates, RPF free zone delivery &amp; 6-mo exchange terms", "Mendukung program cashback RPF SISTAR Fair, kirim terjadwal &amp; tukar stok 6 bulan") + '</li>' +
                '<li>' + tx("O2O customer traffic routed via sisMarket.id, sisCart map &amp; mall.sisTV.id", "Dukungan promosi O2O melalui sisMarket.id, peta sisCart &amp; mall.sisTV.id") + '</li>' +
              '</ul>' +
            '</div>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-wa" href="./contact-us.html?mode=b2b">' + tx("Request B2B Offer Sheet →", "Minta Offer Sheet B2B →") + '</a>' +
              '<a class="ob-btn ob-btn-outline" href="../proposals.html">🔥 SISTAR Fair 3-Card ↗</a>' +
            '</div>' +
          '</div>' +

          '<div class="s6-track-panel is-odm-highlight">' +
            '<div>' +
              '<span class="ob-kicker" style="margin-bottom:10px;">🏭 TRACK B • PRIVATE LABEL BY SISPET INC.</span>' +
              '<h3 style="font-size:24px;font-weight:800;margin:4px 0 10px;">' + tx("Turnkey Custom ODM Manufacturing", "Manufaktur Merek Sendiri (Turnkey ODM)") + '</h3>' +
              '<p style="font-size:14.2px;line-height:1.65;opacity:0.92;">' + tx("Ideal for retail groups, veterinary networks, e-commerce founders, and overseas importers wishing to launch their own exclusive brand on our proven " + skuTotal + "-SKU Korean human-grade line.", "Ideal bagi jaringan ritel, grup klinik, pemilik brand, dan importir yang ingin meluncurkan merek sendiri menggunakan basis " + skuTotal + " formula human-grade Korea kami.") + '</p>' +
              '<ul class="s6-check-list" style="margin-bottom:20px;">' +
                '<li>' + tx("Fast-track launch using proven " + B.brandName + " base formulas or custom sisLab tuning", "Peluncuran lebih cepat memakai basis formula teruji atau kustomisasi R&amp;D sisLab") + '</li>' +
                '<li>' + tx("Custom kibble dies (6mm–13mm), barrier pouch finishes &amp; localized label design", "Pilihan ukuran kibble (6mm–13mm), material kemasan &amp; desain label bahasa lokal") + '</li>' +
                '<li>' + tx("Manufactured in Korea under HACCP, ISO 9001, Chain-Vey &amp; 3-Zone cleanroom QC", "Diproduksi di pabrik ruang bersih Korea bersertifikat HACCP &amp; ISO 9001") + '</li>' +
                '<li>' + tx("Full export COA, Health Certificate &amp; import registration managed by Team RA", "Pengurusan lengkap COA, Sertifikat Kesehatan &amp; izin impor oleh Team RA") + '</li>' +
              '</ul>' +
            '</div>' +
            '<div class="ob-btn-row">' +
              '<a class="ob-btn ob-btn-gold" href="./contact-us.html?mode=odm">🏭 ' + tx("Configure Custom ODM Project →", "Mulai Proyek ODM Anda →") + '</a>' +
              '<a class="ob-btn ob-btn-glass" href="./manufacturing-facility.html">' + tx("Inspect Facility QC →", "Lihat Pabrik Korea →") + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* 5-STEP ODM PIPELINE & CUSTOMIZATION SCOPE MATRIX */
      '<section id="odm-pipeline" class="ob-section"><div class="ob-container">' +
        '<div style="margin-bottom:22px;">' +
          '<span class="s6-eyebrow">🏭 SISPET INC. TURNKEY ODM ARCHITECTURE</span>' +
          '<h2 class="s6-sec-title">' + tx("From Brand Concept to Shelf-Ready Containers in <em>5 Structured Steps</em>", "Dari Konsep Merek hingga Pengapalan Kontainer dalam <em>5 Tahap Terukur</em>") + '</h2>' +
          '<p class="s6-sec-desc">' + tx("Parameters below outline typical customization options; specific MOQs, lead times, and registration schedules vary by packaging structure and destination country regulations.", "Tabel di bawah merangkum cakupan kustomisasi umum; rincian MOQ, waktu produksi, dan jadwal registrasi menyesuaikan spesifikasi kemasan serta regulasi negara tujuan.") + '</p>' +
        '</div>' +
        '<div class="s6-diagram-frame" style="margin-bottom:24px;"><img src="./storage/odm-5step-turnkey-pipeline.svg" alt="5-Step ODM Pipeline"></div>' +
        '<div class="s6-table-wrap">' +
          '<table class="s6-table">' +
            '<thead><tr>' +
              '<th>' + tx("ODM Customization Module", "Modul Kustomisasi ODM") + '</th>' +
              '<th>' + tx("Available Technical Options", "Opsi Teknis yang Tersedia") + '</th>' +
              '<th>' + tx("sisPet Inc. &amp; sisLab Engineering Support", "Dukungan Teknis sisPet Inc. &amp; sisLab") + '</th>' +
            '</tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>1. ' + tx("Formula Base &amp; Actives", "Basis Formula &amp; Bahan Aktif") + '</strong></td><td>' + tx("All " + skuTotal + " " + B.brandName + " bases + custom superfoods/synbiotics", "Seluruh " + skuTotal + " basis formula " + B.brandName + " + penyesuaian bahan aktif") + '</td><td>' + tx("Calibrated with vets &amp; PhD nutritionists to target AAFCO/FEDIAF profiles", "Dikalibrasi bersama dokter hewan &amp; pakar nutrisi sesuai standar AAFCO/FEDIAF") + '</td></tr>' +
              '<tr><td><strong>2. ' + tx("Kibble Geometry", "Ukuran &amp; Bentuk Kibble") + '</strong></td><td>' + (B.theme === "cat" ? "~6.0mm Kitten • ~7.5mm Senior • ~8.0–8.5mm Adult Disc" : "~6.5mm Puppy • ~7.5mm Small • ~8.0mm Regular • ~13.0mm Large Bite") + '</td><td>' + tx("Potable-water extrusion + vacuum salmon/poultry aroma oil coating", "Ekstrusi higienis + pelapisan vakum minyak aroma berpalatabilitas tinggi") + '</td></tr>' +
              '<tr><td><strong>3. ' + tx("Packaging Formats", "Ukuran &amp; Material Kemasan") + '</strong></td><td>50g Sachet • 1.0kg • 2.0kg • 3.4kg Zipper • 8.5kg Bulk Bag</td><td>' + tx("Matte/metallic high-barrier films (Concept A or Concept B style adaptable)", "Film pelindung kelembapan tropis (gaya Konsep A maupun Konsep B)") + '</td></tr>' +
              '<tr><td><strong>4. ' + tx("Regulatory &amp; Logistics", "Regulasi &amp; Pengiriman") + '</strong></td><td>' + tx("FOB Korea / CIF Destination / Indonesia Direct Import", "FOB Korea / CIF Negara Tujuan / Distribusi Nasional Indonesia") + '</td><td>' + tx("Batch COA, Korean Export Health Cert &amp; PT. SISTAR Indonesia Team RA support", "Dokumen COA, Sertifikat Kesehatan Korea &amp; pendampingan izin edar Team RA") + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div></section>' +

      /* INDONESIA NATIONWIDE B2B & O2O SELL-OUT ECOSYSTEM */
      '<section id="indonesia-b2b" class="ob-section is-white"><div class="ob-container">' +
        '<div style="margin-bottom:22px;">' +
          '<span class="s6-eyebrow">' + tx("PT. SISTAR INDONESIA • NATIONWIDE B2B & O2O SELL-OUT", "PT. SISTAR INDONESIA • DISTRIBUSI NASIONAL & O2O") + '</span>' +
          '<h2 class="s6-sec-title">' + tx("Regional Territory Coverage Paired with <em>SISTAR Digital Platforms</em>", "Cakupan Distribusi Wilayah Terpadu dengan <em>Platform Digital SISTAR</em>") + '</h2>' +
          '<p class="s6-sec-desc">' + tx("Beyond supplying inventory, PT. SISTAR Indonesia drives partner sell-out through VadeMecum counseling guides, 50g trial sachets, and interconnected O2O platforms.", "Lebih dari sekadar menyuplai produk, PT. SISTAR Indonesia mempercepat penjualan mitra melalui panduan konseling VadeMecum, sampel 50g, dan ekosistem O2O.") + '</p>' +
        '</div>' +
        '<div class="s6-diagram-frame"><img src="./storage/b2b-indonesia-o2o-network.svg" alt="Indonesia B2B and O2O Network"></div>' +
      '</div></section>';
  }

  /* ========================================================================
     3. SMART B2B & CUSTOM ODM CONTACT DESK (contact-us.html)
     ======================================================================== */
  function syncContactDom() {
    var tr = document.getElementById("s6-track");
    if (!tr) return;
    formState.track    = tr.value;
    formState.scaleIdx = (document.getElementById("s6-scale") || {}).selectedIndex || 0;
    formState.company  = ((document.getElementById("s6-comp") || {}).value || "");
    formState.person   = ((document.getElementById("s6-person") || {}).value || "");
    formState.city     = ((document.getElementById("s6-city") || {}).value || "");
    formState.replyTo  = ((document.getElementById("s6-reply") || {}).value || "");
    formState.notes    = ((document.getElementById("s6-notes") || {}).value || "");

    var sks = [];
    document.querySelectorAll(".s6-sku-cb:checked").forEach(function (c) { sks.push(c.value); });
    formState.skus = sks;

    var pks = [];
    document.querySelectorAll(".s6-pack-cb:checked").forEach(function (c) { pks.push(c.value); });
    formState.packs = pks;
  }

  function composeContactBrief() {
    var trackMap = {
      odm:  "Custom Private-Label / ODM Manufacturing by sisPet Inc.",
      b2b:  "B2B Wholesale Distribution (" + B.brandName + ")",
      both: "Combined B2B Distribution + Custom ODM Consultation"
    };
    var scaleEl = document.getElementById("s6-scale");
    var scaleTxt = (scaleEl && scaleEl.options[scaleEl.selectedIndex]) ? scaleEl.options[scaleEl.selectedIndex].text : "Standard B2B / ODM";

    var chosenSkus = B.skus.filter(function (s) { return formState.skus.indexOf(s.code) !== -1; }).map(function (s) {
      return s.code + " " + s.nameEn;
    });

    var brief =
      "[sisPet Inc., *sc- sistar company | PT. SISTAR Indonesia — " + B.brandName + " Brief]\n" +
      "• Inquiry Track: " + (trackMap[formState.track] || trackMap.odm) + "\n" +
      "• Target Scale: " + scaleTxt + "\n" +
      "• Organization: " + (formState.company.trim() || "(To be provided)") + "\n" +
      "• Contact PIC: " + (formState.person.trim() || "-") + "\n" +
      "• City / Country: " + (formState.city.trim() || "-") + "\n" +
      "• Reply Contact: " + (formState.replyTo.trim() || "-") + "\n" +
      "• Target Formulas (" + chosenSkus.length + "/" + skuTotal + "): " + (chosenSkus.length ? chosenSkus.join(", ") : "Full " + skuTotal + "-SKU Lineup") + "\n" +
      "• Pack Formats: " + (formState.packs.length ? formState.packs.join(" / ") : "All B2B & ODM Formats") +
      (formState.notes.trim() ? ("\n• Notes: " + formState.notes.trim()) : "");

    var prev = document.getElementById("s6-brief-box");
    if (prev) prev.textContent = brief;
    return brief;
  }

  function renderContactPage(root) {
    initContactStateOnce();
    var tx = P.tx;

    var skuChecks = B.skus.map(function (s) {
      var chk = formState.skus.indexOf(s.code) !== -1 ? " checked" : "";
      return (
        '<label class="s6-chk-item">' +
          '<input type="checkbox" class="s6-sku-cb" value="' + s.code + '"' + chk + '>' +
          '<span><strong>' + s.code + '</strong> — ' + tx(s.nameEn, s.nameId) + '</span>' +
        '</label>'
      );
    }).join("");

    var packChecks = B.b2bPacks.map(function (pk) {
      var chk = formState.packs.indexOf(pk.size) !== -1 ? " checked" : "";
      return (
        '<label class="s6-chk-item">' +
          '<input type="checkbox" class="s6-pack-cb" value="' + pk.size + '"' + chk + '>' +
          '<span><strong>' + pk.size + '</strong> (' + tx(pk.en, pk.id) + ')</span>' +
        '</label>'
      );
    }).join("");

    root.innerHTML =
      '<section class="ob-hero" style="padding:42px 0 46px;"><div class="ob-container">' +
        buildOdmUpperRightBanner("Direct B2B & Custom ODM Contact Desk") +
        '<h1 style="max-width:860px;">' + tx("Connect with <em>sisPet Inc.</em> — B2B Offer Sheets &amp; Custom Korean ODM Desk", "Hubungi <em>sisPet Inc.</em> — Meja Offer Sheet B2B &amp; Produksi ODM Korea") + '</h1>' +
        '<p style="max-width:800px;margin-bottom:0;">' + tx("Configure your " + B.brandName + " wholesale distribution inquiry or private-label ODM brief below and send directly via WhatsApp (081 394 411 002 / 0857-2218-1825) or official email.", "Susun permintaan distribusi grosir " + B.brandName + " atau proyek merek sendiri (ODM) Anda di bawah ini untuk respon cepat melalui WhatsApp atau email resmi.") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        '<div class="s6-contact-layout">' +

          /* LEFT SIDEBAR REGISTRY */
          '<aside class="s6-side-card">' +
            '<img src="./storage/s6-vet-retail-channel.jpg?v=20261220_own_shelf" alt="sisPet B2B and ODM Desk" style="width:100%;height:195px;object-fit:cover;border-radius:14px;margin-bottom:16px;display:block;">' +
            '<span class="s6-eyebrow">OFFICIAL CORPORATE &amp; ODM DESK</span>' +
            '<h3 style="margin:4px 0 10px;font-size:20px;color:var(--ob-navy);">sisPet Inc., *sc- sistar company</h3>' +
            '<p style="font-size:13.5px;color:var(--ob-muted);margin:0 0 14px;">' +
              '<a href="' + P.ptUrl + '" target="_blank" rel="noopener" style="color:var(--ob-azure);font-weight:800;">PT. SISTAR Indonesia ↗</a><br>' +
              tx("20+ Years Beloved in Pet Healthcare • Korean R&amp;D, Turnkey ODM &amp; Nationwide B2B", "20+ Tahun Dedikasi Kesehatan Hewan • R&amp;D Korea, Turnkey ODM &amp; Distribusi Nasional") +
            '</p>' +
            '<div style="padding:13px 14px;border-radius:12px;background:#F0FDF4;border:1px solid #BBF7D0;margin-bottom:10px;font-size:13.2px;">' +
              '<strong style="display:block;color:#14532D;">💬 WhatsApp (Main B2B &amp; ODM):</strong>' +
              '<a href="' + P.waMain("Hello sisPet Inc., I would like to connect regarding " + B.brandName + " B2B / ODM.") + '" target="_blank" style="color:var(--ob-wa);font-weight:800;font-size:15px;text-decoration:none;">081 394 411 002 →</a>' +
              '<div style="margin-top:6px;font-size:12.2px;color:#166534;">Line 2: <a href="' + P.waSub("Hello PT. SISTAR Indonesia, I am inquiring about " + B.brandName + ".") + '" target="_blank" style="color:var(--ob-wa);font-weight:700;">0857-2218-1825</a></div>' +
            '</div>' +
            '<div style="padding:12px 14px;border-radius:12px;background:var(--ob-bg);border:1px solid var(--ob-border);font-size:13px;margin-bottom:14px;">' +
              '<strong>✉ Official Email:</strong><br><a href="mailto:' + P.email + '" style="color:var(--ob-azure);font-weight:800;">' + P.email + '</a>' +
            '</div>' +
            '<div style="font-size:12.8px;line-height:1.85;">' +
              '<strong style="color:var(--ob-navy);display:block;margin-bottom:2px;">🌐 ' + tx("Connected SISTAR Portals:", "Ekosistem Portal SISTAR:") + '</strong>' +
              '<a href="' + B.sisterHref + '" style="color:var(--ob-brand);font-weight:800;text-decoration:none;">• Sister Brand: ' + B.sisterName + ' ↗</a><br>' +
              '<a href="../dazzle/index.html" style="color:var(--ob-ink);text-decoration:none;">• DAZZLE Super-Premium (/dazzle) ↗</a><br>' +
              '<a href="../ca-korea/index.html" style="color:var(--ob-ink);text-decoration:none;">• CA KOREA 28 SKUs (/ca-korea) ↗</a><br>' +
              '<a href="../proposals.html" style="color:var(--ob-orange-dark);font-weight:700;text-decoration:none;">• SISTAR Fair B2B Proposals ↗</a><br>' +
              '<a href="../index.html" style="color:var(--ob-azure);font-weight:700;text-decoration:none;">← sisPet Main Corporate Hub</a>' +
            '</div>' +
          '</aside>' +

          /* RIGHT INTERACTIVE BRIEF BUILDER */
          '<div class="s6-form-card">' +
            '<span class="s6-eyebrow">SMART B2B &amp; TURNKEY ODM PROPOSAL BUILDER</span>' +
            '<h2 style="margin:4px 0 6px;font-size:24px;font-weight:800;color:var(--ob-navy);">' + tx("Configure Your " + B.brandName + " or Custom Private-Label Brief", "Susun Proposal Distribusi " + B.brandName + " atau Merek ODM Anda") + '</h2>' +
            '<p style="margin:0 0 20px;font-size:13.8px;color:var(--ob-muted);">' + tx("Your selections update the structured executive brief below in real time.", "Pilihan Anda akan memperbarui ringkasan pesan resmi di bawah secara otomatis.") + '</p>' +

            '<form id="s6-smart-form" onsubmit="return false;">' +
              '<div class="s6-grid-2">' +
                '<div class="s6-field">' +
                  '<label class="s6-label" for="s6-track">' + tx("1. Primary Inquiry Track", "1. Jalur Kemitraan Utama") + '</label>' +
                  '<select id="s6-track" class="s6-select">' +
                    '<option value="odm"' + (formState.track==="odm"?" selected":"") + '>🏭 ' + tx("Custom Private-Label / ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) via sisPet Inc.") + '</option>' +
                    '<option value="b2b"' + (formState.track==="b2b"?" selected":"") + '>' + tx("B2B Wholesale Distribution (" + B.brandName + ")", "Distribusi Grosir B2B (" + B.brandName + ")") + '</option>' +
                    '<option value="both"' + (formState.track==="both"?" selected":"") + '>' + tx("Both B2B Distribution + Custom ODM Review", "Kombinasi Distribusi B2B + Konsultasi ODM") + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="s6-field">' +
                  '<label class="s6-label" for="s6-scale">' + tx("2. Target Commercial Scale", "2. Skala Bisnis / Pengadaan") + '</label>' +
                  '<select id="s6-scale" class="s6-select">' +
                    '<option>' + tx("Custom ODM Private-Label Brand Launch", "Peluncuran Merek Eksklusif ODM (Private Label)") + '</option>' +
                    '<option>' + tx("Regional Distributor / Container-Pallet Volume", "Distributor Wilayah / Volume Kontainer-Palet") + '</option>' +
                    '<option>' + tx("Pet Shop / Vet Clinic / Salon Starter + 50g Trials", "Paket Pet Shop / Klinik / Salon + Sampel 50g") + '</option>' +
                    '<option>' + tx("Cattery / Kennel 8.5kg Bulk &amp; RPF Program", "Program Bulk Cattery / Kennel 8.5kg &amp; RPF") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="s6-grid-2">' +
                '<div class="s6-field"><label class="s6-label" for="s6-comp">' + tx("3. Company / Store / Brand Name", "3. Nama Perusahaan / Toko / Calon Brand") + '</label><input type="text" id="s6-comp" class="s6-input" placeholder="PT. ... / Pet Shop / Brand"></div>' +
                '<div class="s6-field"><label class="s6-label" for="s6-person">' + tx("4. Contact Person &amp; Role", "4. Nama PIC &amp; Jabatan") + '</label><input type="text" id="s6-person" class="s6-input" placeholder="Name / Director / Buyer"></div>' +
              '</div>' +

              '<div class="s6-grid-2">' +
                '<div class="s6-field"><label class="s6-label" for="s6-city">' + tx("5. City &amp; Country / Territory", "5. Kota &amp; Negara / Wilayah") + '</label><input type="text" id="s6-city" class="s6-input" placeholder="Jakarta, Surabaya, Bali, Singapore..."></div>' +
                '<div class="s6-field"><label class="s6-label" for="s6-reply">' + tx("6. Your WhatsApp or Email", "6. Nomor WhatsApp atau Email Anda") + '</label><input type="text" id="s6-reply" class="s6-input" placeholder="+62 812... / email@company.com"></div>' +
              '</div>' +

              '<div class="s6-field">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:7px;">' +
                  '<label class="s6-label" style="margin:0;">' + tx("7. Reference Korean Human-Grade Formulas (" + skuTotal + " SKUs)", "7. Pilihan Formula Referensi (" + skuTotal + " SKU)") + '</label>' +
                  '<span style="display:flex;gap:6px;">' +
                    '<button type="button" id="s6-all-skus" style="border:1px solid var(--ob-border-strong);background:var(--ob-surface-alt);border-radius:6px;padding:3px 9px;font-size:11px;font-weight:700;cursor:pointer;">' + tx("Select All", "Pilih Semua") + '</button>' +
                    '<button type="button" id="s6-clr-skus" style="border:1px solid var(--ob-border-strong);background:#FFF;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:700;cursor:pointer;">' + tx("Clear", "Reset") + '</button>' +
                  '</span>' +
                '</div>' +
                '<div class="s6-chk-grid">' + skuChecks + '</div>' +
              '</div>' +

              '<div class="s6-field">' +
                '<label class="s6-label">' + tx("8. Target Packaging Formats (B2B &amp; ODM Options)", "8. Pilihan Ukuran Kemasan (Opsi B2B &amp; ODM)") + '</label>' +
                '<div class="s6-chk-grid">' + packChecks + '</div>' +
              '</div>' +

              '<div class="s6-field">' +
                '<label class="s6-label" for="s6-notes">' + tx("9. ODM Concept Details, Target Volume, or Questions", "9. Catatan Konsep ODM, Estimasi Volume, atau Pertanyaan") + '</label>' +
                '<textarea id="s6-notes" class="s6-textarea" placeholder="' + tx("Tell us about your target launch timeline, preferred pouch concept (Concept A / B / custom), or also combine with " + B.sisterName + "...", "Tuliskan rencana waktu peluncuran, konsep kemasan yang diinginkan, atau jika ingin digabung dengan lini " + B.sisterName + "...") + '"></textarea>' +
              '</div>' +

              '<pre class="s6-brief-preview" id="s6-brief-box"></pre>' +

              '<div class="ob-btn-row">' +
                '<button type="button" class="ob-btn ob-btn-wa" id="s6-send-wa1">💬 ' + tx("Send to Main WA (081 394 411 002)", "Kirim ke WA Utama (081 394 411 002)") + '</button>' +
                '<button type="button" class="ob-btn ob-btn-orange" id="s6-send-mail">✉ ' + tx("Send via Official Email", "Kirim via Email Resmi") + '</button>' +
                '<button type="button" class="ob-btn ob-btn-outline" id="s6-send-wa2">💬 WA 2 (0857-2218-1825)</button>' +
              '</div>' +
            '</form>' +
          '</div>' +

        '</div>' +
      '</div></section>';

    /* Restore persisted values */
    document.getElementById("s6-scale").selectedIndex = formState.scaleIdx;
    document.getElementById("s6-comp").value   = formState.company;
    document.getElementById("s6-person").value = formState.person;
    document.getElementById("s6-city").value   = formState.city;
    document.getElementById("s6-reply").value  = formState.replyTo;
    document.getElementById("s6-notes").value  = formState.notes;

    composeContactBrief();

    root.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input",  function () { syncContactDom(); composeContactBrief(); });
      el.addEventListener("change", function () { syncContactDom(); composeContactBrief(); });
    });

    document.getElementById("s6-all-skus").addEventListener("click", function () {
      root.querySelectorAll(".s6-sku-cb").forEach(function (c) { c.checked = true; });
      syncContactDom(); composeContactBrief();
    });
    document.getElementById("s6-clr-skus").addEventListener("click", function () {
      root.querySelectorAll(".s6-sku-cb").forEach(function (c) { c.checked = false; });
      syncContactDom(); composeContactBrief();
    });
    document.getElementById("s6-send-wa1").addEventListener("click", function () {
      syncContactDom();
      window.open(P.waMain(composeContactBrief()), "_blank");
    });
    document.getElementById("s6-send-wa2").addEventListener("click", function () {
      syncContactDom();
      window.open(P.waSub(composeContactBrief()), "_blank");
    });
    document.getElementById("s6-send-mail").addEventListener("click", function () {
      syncContactDom();
      var brief = composeContactBrief();
      var subj = "[" + B.brandName + " — B2B / Custom ODM Brief] " + (formState.company.trim() || "Partner");
      window.location.href = "mailto:" + P.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(brief);
    });
  }

  function bootStage6() {
    var facEl = document.getElementById("ob-facility-app");
    var odmEl = document.getElementById("ob-odm-app");
    var cntEl = document.getElementById("ob-contact-app");
    if (facEl) renderFacilityPage(facEl);
    if (odmEl) renderB2bOdmPage(odmEl);
    if (cntEl) {
      if (document.getElementById("s6-track")) syncContactDom();
      renderContactPage(cntEl);
    }
  }

  document.addEventListener("DOMContentLoaded", bootStage6);
  P.onLangChange(bootStage6);
})();