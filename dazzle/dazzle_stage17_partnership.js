/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 17/20 — Official Partnership Hub & Smart Pet-Parent / Partner Desk
   Target Pages:
     - b2b-partnership.html & id__b2b-partnership.html
     - contact-us.html      & id__contact-us.html
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Showcases ALL 10 Stage-10 sisPet visuals (rebuilt_s10/s10-01..s10-10) +
     preserved original b2b-partnership & contact-us storage images
   ========================================================================== */
(function () {
  "use strict";

  var PARTNER_ORIGINAL_IMAGES = [];

  var SKU_ITEMS = [
    { code: "DOG-SMALL-5MM", labelId: "01 • Dog Small Breed 5mm (70g / 1,5Kg / 15Kg)", labelEn: "01 • Dog Small Breed 5mm (70g / 1.5Kg / 15Kg)" },
    { code: "DOG-ALL-7MM",   labelId: "02 • Dog All-Stage 7mm (70g / 1,5Kg / 15Kg)",   labelEn: "02 • Dog All-Stage 7mm (70g / 1.5Kg / 15Kg)" },
    { code: "CAT-FLUTD-32",  labelId: "03 • Cat FLUTD 32% CP (70g / 1,5Kg / 15Kg)",    labelEn: "03 • Cat FLUTD 32% CP (70g / 1.5Kg / 15Kg)" },
    { code: "SOFT-TEAR",     labelId: "04 • Soft Gen-2 Tear Stains (40g / 800g)",       labelEn: "04 • Soft Gen-2 Tear Stains (40g / 800g)" },
    { code: "SOFT-BRONCHI",  labelId: "05 • Soft Gen-2 Bronchi (40g / 800g)",           labelEn: "05 • Soft Gen-2 Bronchi (40g / 800g)" },
    { code: "ODM-SISTER",    labelId: "06 • Scarlett / Forever-Young / CA KOREA / ODM", labelEn: "06 • Scarlett / Forever-Young / CA KOREA / ODM" }
  ];

  function isContactPage() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "").toLowerCase();
    return seg.indexOf("contact") !== -1;
  }

  var simTrialCartons = 2;
  var simConvPct      = 35;
  var simPallets      = 2;

  var briefState = {
    inited: false,
    mode: "partner",
    partnerTrack: "Pet Shop / Specialty Retail",
    scaleTier: "Confidential Wholesale Price List + Retail Starter Kit",
    orgOrPetName: "",
    personName: "",
    cityRegion: "",
    replyContact: "",
    notes: "",
    skus: ["DOG-SMALL-5MM", "CAT-FLUTD-32", "SOFT-TEAR"]
  };

  function initStateOnce() {
    if (briefState.inited) return;
    briefState.inited = true;
    briefState.mode = isContactPage() ? "parent" : "partner";

    try {
      var sp = new URLSearchParams(window.location.search || "");
      var qSku = (sp.get("sku") || "").toUpperCase();
      if (qSku) {
        briefState.mode = "partner";
        if (qSku.indexOf("ALL") !== -1) briefState.skus = ["DOG-ALL-7MM"];
        else if (qSku.indexOf("CAT") !== -1) briefState.skus = ["CAT-FLUTD-32"];
        else if (qSku.indexOf("TEAR") !== -1) briefState.skus = ["SOFT-TEAR"];
        else if (qSku.indexOf("BRONCHI") !== -1) briefState.skus = ["SOFT-BRONCHI"];
        else if (qSku.indexOf("SMALL") !== -1) briefState.skus = ["DOG-SMALL-5MM"];
      }
      var qMode = (sp.get("mode") || "").toLowerCase();
      if (qMode === "partner" || qMode === "parent") briefState.mode = qMode;
    } catch (e) {}
  }

  function updateSimulators() {
    if (!window.DZR) return;
    var tx = DZR.tx;

    var outTrial = document.getElementById("dzr-sim-trial-out");
    if (outTrial) {
      var totSachets = simTrialCartons * 150;
      var estBuyers  = Math.round(totSachets * (simConvPct / 100.0));
      var estKgMonth = Math.round(estBuyers * 1.5 * 1.4);

      outTrial.innerHTML =
        '<div class="dzr-calc-stat"><small>' + tx("Total Sachet 70g", "Total 70g Sachets") + '</small><strong>' + totSachets + ' pcs</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Est. Pelanggan Baru (" + simConvPct + "%)", "Est. New Bag Buyers (" + simConvPct + "%)") + '</small><strong>~' + estBuyers + tx(" pemilik", " parents") + '</strong></div>' +
        '<div class="dzr-calc-stat" style="grid-column:1 / -1;"><small>' + tx("Ilustrasi Perputaran Repeat Pouch 1,50 Kg / Bulan", "Illustrative Monthly 1.50 Kg Repeat Volume") + '</small><strong style="font-size:17px;">~' + estBuyers + ' – ' + Math.round(estBuyers * 1.4) + tx(" pouch (~" + estKgMonth + " kg/bln)", " pouches (~" + estKgMonth + " kg/mo)") + '</strong></div>';
    }

    var outFcl = document.getElementById("dzr-sim-fcl-out");
    if (outFcl) {
      var estNetKg   = simPallets * 400;
      var estPouches = simPallets * 160;
      var estSacks   = simPallets * 10;
      var tierLabel  = (simPallets >= 10)
        ? tx("20ft FCL Kontainer Penuh (10 Palet)", "Full 20ft FCL Container (10 Pallets)")
        : ((simPallets >= 3) ? tx("Sub-Distributor Regional (" + simPallets + " Palet)", "Regional Sub-Distributor (" + simPallets + " Pallets)") : tx("Grosir Palet Campuran (" + simPallets + " Palet)", "Mixed Wholesale Pallet (" + simPallets + " Pallet)"));

      outFcl.innerHTML =
        '<div class="dzr-calc-stat" style="grid-column:1 / -1;"><small>' + tx("Skala Pengadaan", "Procurement Tier") + '</small><strong style="font-size:16.5px;">' + tierLabel + '</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Ilustrasi Muatan Campuran", "Illustrative Mixed Load") + '</small><strong style="font-size:15px;">~' + estPouches + '×1.5Kg + ~' + estSacks + '×15Kg</strong></div>' +
        '<div class="dzr-calc-stat"><small>' + tx("Est. Berat Bersih Pakan", "Est. Net Feed Tonnage") + '</small><strong>~' + estNetKg.toLocaleString() + ' Kg</strong></div>';
    }
  }

  function syncFormToState() {
    var trEl = document.getElementById("dzr-bf-track");
    var scEl = document.getElementById("dzr-bf-scale");
    var orEl = document.getElementById("dzr-bf-org");
    var peEl = document.getElementById("dzr-bf-person");
    var ciEl = document.getElementById("dzr-bf-city");
    var reEl = document.getElementById("dzr-bf-reply");
    var noEl = document.getElementById("dzr-bf-notes");

    if (trEl) briefState.partnerTrack = trEl.value;
    if (scEl) briefState.scaleTier    = scEl.value;
    if (orEl) briefState.orgOrPetName = orEl.value;
    if (peEl) briefState.personName   = peEl.value;
    if (ciEl) briefState.cityRegion   = ciEl.value;
    if (reEl) briefState.replyContact = reEl.value;
    if (noEl) briefState.notes        = noEl.value;

    var picked = [];
    document.querySelectorAll(".dzr-bf-skucb:checked").forEach(function (cb) {
      picked.push(cb.getAttribute("data-code"));
    });
    if (picked.length > 0 || document.querySelectorAll(".dzr-bf-skucb").length > 0) {
      briefState.skus = picked;
    }
  }

  function buildBriefText() {
    if (!window.DZR) return "";
    var tx = DZR.tx;

    var skuNames = SKU_ITEMS.filter(function (s) {
      return briefState.skus.indexOf(s.code) !== -1;
    }).map(function (s) { return tx(s.labelId, s.labelEn); });

    var lines = [];
    if (briefState.mode === "parent") {
      lines = [
        "[DAZZLE Indonesia × PT. SISTAR Indonesia — " + tx("Konsultasi Pemilik Hewan", "Pet-Parent Nutrition Inquiry") + "]",
        "• " + tx("Profil / Jenis Hewan", "Pet Profile") + ": " + (briefState.orgOrPetName.trim() || tx("(Anjing / Kucing)", "(Dog / Cat)")),
        "• " + tx("Nama Pemilik", "Pet Parent Name") + ": " + (briefState.personName.trim() || "-"),
        "• " + tx("Kota Domisili", "City / Area") + ": " + (briefState.cityRegion.trim() || "-"),
        "• " + tx("Kontak Balasan", "Reply Contact") + ": " + (briefState.replyContact.trim() || "-"),
        "• " + tx("Topik Konsultasi", "Topic") + ": " + briefState.scaleTier,
        "",
        "[" + tx("Formula yang Diminati", "Formulas of Interest") + "]",
        "  " + (skuNames.length ? skuNames.join(" | ") : tx("Mohon rekomendasi tim nutrisi", "Requesting nutritionist recommendation"))
      ];
    } else {
      lines = [
        "[DAZZLE × sisPet Inc. (*sc) | PT. SISTAR Indonesia — Official Partnership Brief]",
        "• " + tx("Kategori Mitra", "Partner Channel") + ": " + briefState.partnerTrack,
        "• " + tx("Skala / Program", "Program Scale") + ": " + briefState.scaleTier,
        "• " + tx("Nama Toko / Klinik / Perusahaan", "Store / Clinic / Company") + ": " + (briefState.orgOrPetName.trim() || "(To be provided)"),
        "• " + tx("Nama PIC & Jabatan", "Contact Person") + ": " + (briefState.personName.trim() || "-"),
        "• " + tx("Kota & Wilayah", "City / Territory") + ": " + (briefState.cityRegion.trim() || "-"),
        "• " + tx("WhatsApp / Email Balasan", "Reply Contact") + ": " + (briefState.replyContact.trim() || "-"),
        "",
        "[" + tx("Target Lini Produk", "Target SKUs") + "]",
        "  " + (skuNames.length ? skuNames.join(" | ") : "All 5 DAZZLE Formulas + Trial Kit")
      ];
    }

    if (briefState.notes.trim()) {
      lines.push("");
      lines.push("[" + tx("Catatan", "Notes") + "] " + briefState.notes.trim());
    }

    var msg = lines.join("\n");
    var preEl = document.getElementById("dzr-brief-live");
    if (preEl) preEl.textContent = msg;
    return msg;
  }

  function renderBuilderFieldsHtml() {
    var tx = DZR.tx;
    var isParent = (briefState.mode === "parent");

    var skuChecksHtml = SKU_ITEMS.map(function (s) {
      var chk = (briefState.skus.indexOf(s.code) !== -1) ? " checked" : "";
      return (
        '<label class="dzr-sku-chk">' +
          '<input type="checkbox" class="dzr-bf-skucb" data-code="' + s.code + '"' + chk + '>' +
          '<span>' + tx(s.labelId, s.labelEn) + '</span>' +
        '</label>'
      );
    }).join("");

    var trackFieldHtml = isParent
      ? ''
      : '<div class="dzr-field" style="margin-bottom:14px;">' +
          '<label for="dzr-bf-track">' + tx("1. Kategori Kemitraan (Partnership Track)", "1. Partnership Channel Track") + '</label>' +
          '<select id="dzr-bf-track">' +
            '<option value="Pet Shop / Specialty Retail"' + (briefState.partnerTrack.indexOf("Pet Shop") === 0 ? ' selected' : '') + '>' + tx("Pet Shop &amp; Butik Ritel Hewan (Starter + Karton Trial 70g×150)", "Pet Shop &amp; Specialty Boutique (Starter + 70g×150 Trial Carton)") + '</option>' +
            '<option value="Veterinary Clinic / Hospital"' + (briefState.partnerTrack.indexOf("Veterinary") === 0 ? ' selected' : '') + '>' + tx("Klinik &amp; Rumah Sakit Hewan (FLUTD, Soft Rendah IgE &amp; Diagnostik)", "Veterinary Clinic &amp; Hospital (FLUTD, Low-kDa Soft &amp; Diagnostics)") + '</option>' +
            '<option value="Grooming Salon / Breeder / Cattery"' + (briefState.partnerTrack.indexOf("Grooming") === 0 ? ' selected' : '') + '>' + tx("Salon Grooming, Pet Hotel, Kennel &amp; Cattery (Sak 15 Kg + Tear/Bronchi)", "Grooming Salon, Hotel, Kennel &amp; Cattery (15 Kg Valve + Soft Care)") + '</option>' +
            '<option value="Regional Sub-Distributor (Pallet / FCL)"' + (briefState.partnerTrack.indexOf("Regional") === 0 ? ' selected' : '') + '>' + tx("Sub-Distributor Regional Provinsi/Kota (Palet Campuran / 20ft FCL &amp; RPF)", "Regional Sub-Distributor (Mixed Pallets / 20ft FCL &amp; Fresh-Batch RPF)") + '</option>' +
            '<option value="Korean Private-Label ODM / Creator"' + (briefState.partnerTrack.indexOf("Korean") === 0 ? ' selected' : '') + '>' + tx("Pembuatan Brand Sendiri (ODM Korea) / Kolaborasi Influencer mall.sisTV.id", "Korean Private-Label ODM / Creator &amp; Celebrity Edition (mall.sisTV.id)") + '</option>' +
          '</select>' +
        '</div>';

    var scaleFieldHtml = isParent
      ? '<div class="dzr-field" style="margin-bottom:14px;">' +
          '<label for="dzr-bf-scale">' + tx("1. Topik Konsultasi Pemilik Hewan", "1. Pet-Parent Consultation Topic") + '</label>' +
          '<select id="dzr-bf-scale">' +
            '<option value="Rekomendasi Varian & Takaran Porsi Harian">' + tx("Rekomendasi Formula &amp; Takaran Gram Harian (Anjing / Kucing)", "Formula Recommendation &amp; Daily Gram Portion") + '</option>' +
            '<option value="Info Pembelian & Kemasan Uji Coba 70g / 40g">' + tx("Info Pembelian Resmi &amp; Sachet Uji Coba 70g / 40g", "Where to Buy &amp; 70g / 40g Single-Meal Trial Packs") + '</option>' +
            '<option value="Konsultasi Sensitivitas (FLUTD / Noda Mata / Trakea)">' + tx("Konsultasi Khusus (Kemih Kucing FLUTD / Noda Mata / Batuk Trakea)", "Targeted Care Question (Cat FLUTD / Tear Stains / Tracheal Sensitivity)") + '</option>' +
            '<option value="Verifikasi Keaslian Kode Batch Kemasan">' + tx("Verifikasi Keaslian Kode Lot / Batch Kemasan DAZZLE", "Batch-Code Authenticity &amp; Freshness Check") + '</option>' +
          '</select>' +
        '</div>'
      : '<div class="dzr-field" style="margin-bottom:14px;">' +
          '<label for="dzr-bf-scale">' + tx("2. Skala Pengadaan / Permintaan Harga Grosir Tertutup", "2. Commercial Scale / Confidential Wholesale Tier Request") + '</label>' +
          '<select id="dzr-bf-scale">' +
            '<option value="Confidential Wholesale Price List + Retail Starter Kit">' + tx("Daftar Harga Grosir Tertutup + Paket Starter Toko/Klinik + Karton Trial 70g", "Confidential Wholesale Rate Sheet + Store/Clinic Starter + 70g Trial Kit") + '</option>' +
            '<option value="Mixed Wholesale Pallets + Rolling Procurement Forecast (RPF)">' + tx("Grosir Palet Campuran (sisMarket.id) + Program Batch Segar RPF", "Mixed Wholesale Pallets (sisMarket.id) + Fresh-Batch RPF Program") + '</option>' +
            '<option value="20ft FCL Full Container (10 Pallets) Regional Territory">' + tx("Kontainer 20ft FCL (10 Palet) / Kemitraan Sub-Distribusi Wilayah", "20ft FCL Container (10 Pallets) / Regional Territory Distribution") + '</option>' +
            '<option value="SISTAR Fair O2O + sisCart Nearby Shop Onboarding">' + tx("Pendaftaran Toko Mitra sisCart O2O &amp; Program SISTAR Fair", "sisCart Nearby-Shop O2O Onboarding &amp; SISTAR Fair Program") + '</option>' +
            '<option value="Custom Korean ODM Formulation & Packaging">' + tx("Diskusi MOQ &amp; Formulasi Private-Label ODM Pabrik Korea", "Turnkey Korean Private-Label ODM MOQ &amp; Formulation Consultation") + '</option>' +
          '</select>' +
        '</div>';

    return (
      trackFieldHtml +
      scaleFieldHtml +
      '<div class="dzr-grid-2" style="gap:12px;margin-bottom:14px;">' +
        '<div class="dzr-field">' +
          '<label for="dzr-bf-org">' + (isParent ? tx("2. Jenis, Ras &amp; Usia/Berat Hewan", "2. Pet Species, Breed &amp; Weight/Age") : tx("3. Nama Toko / Klinik / Perusahaan", "3. Store / Clinic / Company Name")) + '</label>' +
          '<input type="text" id="dzr-bf-org" placeholder="' + (isParent ? tx("Contoh: Kucing Persia 4.2 kg / Maltese 3 kg", "e.g., Persian Cat 4.2 kg / Toy Poodle 3 kg") : tx("Contoh: Paw Boutique Pet Shop / Klinik Satwa", "e.g., Paw Boutique Pet Shop / Vet Clinic")) + '">' +
        '</div>' +
        '<div class="dzr-field">' +
          '<label for="dzr-bf-person">' + (isParent ? tx("3. Nama Pemilik Hewan", "3. Your Name") : tx("4. Nama PIC &amp; Jabatan", "4. Contact Person &amp; Role")) + '</label>' +
          '<input type="text" id="dzr-bf-person" placeholder="' + (isParent ? tx("Contoh: Ibu Rina / Bpk. Dimas", "e.g., Rina / Dimas") : tx("Contoh: drh. Hendra / Budi (Owner)", "e.g., Dr. Hendra / Budi (Owner)")) + '">' +
        '</div>' +
      '</div>' +
      '<div class="dzr-grid-2" style="gap:12px;margin-bottom:14px;">' +
        '<div class="dzr-field">' +
          '<label for="dzr-bf-city">' + tx("Kota / Wilayah di Indonesia", "City / Region") + '</label>' +
          '<input type="text" id="dzr-bf-city" placeholder="' + tx("Jakarta, Bandung, Surabaya, Bali, Medan...", "Jakarta, Bandung, Surabaya, Bali, Medan...") + '">' +
        '</div>' +
        '<div class="dzr-field">' +
          '<label for="dzr-bf-reply">' + tx("Nomor WhatsApp / Email Anda", "Your WhatsApp or Email") + '</label>' +
          '<input type="text" id="dzr-bf-reply" placeholder="0812-xxxx-xxxx / email@domain.com">' +
        '</div>' +
      '</div>' +
      '<div class="dzr-field" style="margin-bottom:14px;">' +
        '<label>' + tx("Pilih Formula / Portofolio yang Diminati", "Select Formulas / Portfolio of Interest") + '</label>' +
        '<div class="dzr-sku-checks">' + skuChecksHtml + '</div>' +
      '</div>' +
      '<div class="dzr-field">' +
        '<label for="dzr-bf-notes">' + tx("Catatan Tambahan / Pertanyaan (Opsional)", "Additional Questions or Volume Notes (Optional)") + '</label>' +
        '<textarea id="dzr-bf-notes" rows="3" placeholder="' + (isParent ? tx("Ceritakan kebiasaan makan, kondisi feses, noda air mata, atau pertanyaan porsi...", "Share current diet, picky eating habits, tear-stain/FLUTD questions...") : tx("Ceritakan jumlah cabang, estimasi kebutuhan bulanan, atau permintaan sampel 70g...", "Share store count, target launch timeline, or 70g trial carton inquiry...")) + '"></textarea>' +
      '</div>'
    );
  }

  function renderPartnershipOrContact() {
    initStateOnce();
    var root = document.getElementById("dzr-partner-mount");
    if (!root || !window.DZR) return;
    var tx          = DZR.tx;
    var cfg         = DZR.config;
    var contactOnly = isContactPage();

    var origGalleryHtml = PARTNER_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-part-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Official Contact &amp; Partnership Archive ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    var partnershipSectionsHtml = contactOnly ? '' : (
      /* SECTION P1: PROTECTED MARGIN GOVERNANCE & FRESH-BATCH RPF (s10-07 & s10-03) */
      '<section id="part-governance" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split" style="margin-bottom:84px;">' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s10/s10-07-supply-guarantee-seal-vault-dark.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-07-supply-guarantee-seal-vault-dark.jpg" alt="Protected Retail Margin Governance and Confidential Wholesale Architecture" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>CONFIDENTIAL B2B PRICE SHIELD &amp; SRP GOVERNANCE</strong>' +
                '<span>' + tx("Harga Grosir Tidak Diobral ke Publik • Margin Ritel &amp; Klinik Terlindungi", "Protected Wholesale Sheet • Sustainable Store &amp; Clinic Margins") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("TATA KELOLA HARGA MITRA 01 • MENGAPA KAMI MENJAGA KERAHASIAAN HARGA GROSIR", "CHANNEL PRICE GOVERNANCE 01 • PROTECTING PARTNER MARGINS") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Perlindungan Margin Sehat Tanpa Perang Harga Online Liar",
                  "Healthy Retail &amp; Clinical Margins Shielded Against Marketplace Price Wars"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Banyak merek pakan impor kehilangan kepercayaan toko fisik dan klinik hewan karena daftar diskon grosirnya bocor ke publik dan memicu banting harga di marketplace. Karena situs ini dibaca langsung oleh pemilik hewan konsumen akhir, struktur diskon grosir resmi serta insentif volume tidak ditampilkan secara terbuka—melainkan dibagikan khusus kepada mitra terverifikasi melalui Meja Partnership PT. SISTAR Indonesia.",
                  "Many imported pet foods erode brick-and-mortar and veterinary clinic profitability when wholesale discount sheets leak online and fuel marketplace undercutting. Because pet parents read this flagship portal directly, confidential wholesale tiers and volume incentives are shared exclusively with verified business accounts through PT. SISTAR Indonesia's Partnership Desk."
                ) +
              '</p>' +
              '<ul class="dzr-spec-list">' +
                '<li><strong>✓ ' + tx("Disiplin Harga Eceran Disarankan (SRP):", "Suggested Retail Price (SRP) Discipline:") + '</strong> ' + tx("Menjaga nilai merek premium Korea agar toko fisik, klinik, dan salon memperoleh margin berkelanjutan.", "Preserves brand equity so physical boutiques, clinics, and grooming salons earn sustainable margins.") + '</li>' +
                '<li><strong>✓ ' + tx("Dukungan Lalu Lintas O2O sisCart:", "sisCart O2O Local Order Routing:") + '</strong> ' + tx("Pesanan konsumen online di area sekitar dapat diarahkan ke toko mitra terdekat Anda ('Shop Nearby').", "Nearby online pet-parent discovery routes local demand toward authorized neighborhood partner stores.") + '</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-split is-reverse">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("MANAJEMEN RANTAI PASOK 02 • ROLLING PROCUREMENT FORECAST (RPF)", "SUPPLY-CHAIN FRESHNESS 02 • ROLLING PROCUREMENT FORECAST (RPF)") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx(
                  "Program Batch Segar RPF: Maksimalkan Sisa Masa Simpan 18 Bulan &amp; Keunggulan Kompetitif Toko Anda",
                  "Fresh-Batch RPF Scheduling: Maximizing Remaining 18-Month Shelf Life &amp; Partner Rebate Value"
                ) +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Alih-alih mengimpor stok sisa gudang berusia tua, PT. SISTAR Indonesia mengoperasikan jadwal Rolling Procurement Forecast (RPF) bersama fasilitas ruang bersih HACCP Korea. Mitra grosir dan jaringan toko yang merencanakan kebutuhan kuartalan di muka memperoleh prioritas alokasi batch ekstrusi segar serta struktur insentif kemitraan RPF khusus.",
                  "Rather than shipping aged warehouse clearance lots, PT. SISTAR Indonesia coordinates a Rolling Procurement Forecast (RPF) schedule directly with our Korean HACCP cleanroom plant. Partners planning quarterly replenishment ahead of schedule receive priority allocation on freshly extruded batches alongside dedicated RPF commercial incentives."
                ) +
              '</p>' +
            '</div>' +
            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s10/s10-03-fresh-batch-rpf-lipid-clock-dark.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-03-fresh-batch-rpf-lipid-clock-dark.jpg" alt="Fresh-Batch Rolling Procurement Forecast RPF Lipid Freshness Clock" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>MADE-TO-SCHEDULE FRESH KOREAN BATCHES</strong>' +
                '<span>' + tx("Aroma Minyak Hewani 99,15% PREMIX &amp; Viabilitas Sinbiotik Optimal", "Peak 99.15% PREMIX Lipid Freshness &amp; Synbiotic Potency Upon Arrival") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION P2: 4-CHANNEL ASSORTMENT BLUEPRINTS (s10-02, s10-04, s10-06, s10-09) */
      '<section id="part-channels" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("CETAK BIRU KEMITRAAN 4 KANAL UTAMA", "4-CHANNEL PARTNERSHIP ASSORTMENT BLUEPRINTS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Strategi Produk &amp; Konversi Pelanggan yang Disesuaikan untuk Setiap Model Bisnis Hewan", "Tailored SKU Assortment &amp; Sell-Out Playbooks for Every Pet-Care Channel") +
          '</h2>' +

          '<div class="dzr-ch-grid">' +
            '<article class="dzr-ch-card">' +
              '<div class="dzr-ch-banner"><img src="./storage/rebuilt_s10/s10-02-petshop-70g-countertop-conversion.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-02-petshop-70g-countertop-conversion.jpg" alt="Pet Shop 70g Trial Display and Retail Assortment" loading="lazy"></div>' +
              '<div class="dzr-ch-body">' +
                '<div>' +
                  '<span class="dzr-eyebrow" style="margin-bottom:8px;">CHANNEL 01 • PET SHOP &amp; BOUTIQUE</span>' +
                  '<h3 class="dzr-h3">' + tx("Strategi Konversi Meja Kasir Sachet 70g×150 &amp; 40g", "Countertop 70g×150 &amp; 40g Trial-to-Pouch Conversion") + '</h3>' +
                  '<p class="dzr-prose" style="font-size:14px;">' +
                    tx("Tempatkan karton display 70g (Dry) &amp; 40g (Soft) di meja kasir untuk mengurangi keraguan pemilik anjing/kucing pemilih. Begitu hewan lahap di rumah, pembeli kembali untuk kemasan 1,50 Kg Zipper &amp; Soft 800g bermargin sehat.",
                       "Place 70g dry and 40g soft trial cartons at checkout to ease hesitation for owners of picky eaters. Once pets clear the bowl at home, parents return for repeat 1.50 Kg Zipper and 800g Soft boxes.") +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-ch-card">' +
              '<div class="dzr-ch-banner"><img src="./storage/rebuilt_s10/s10-04-vet-clinic-clinical-nutrition-shelf.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-04-vet-clinic-clinical-nutrition-shelf.jpg" alt="Veterinary Clinic Clinical Nutrition Corner" loading="lazy"></div>' +
              '<div class="dzr-ch-body">' +
                '<div>' +
                  '<span class="dzr-eyebrow" style="margin-bottom:8px;">CHANNEL 02 • KLINIK &amp; RS HEWAN</span>' +
                  '<h3 class="dzr-h3">' + tx("Nutrisi Fungsional Terarah (FLUTD • Dermatologi IgE • Trakea)", "Condition-Focused Clinical Shelf (FLUTD • Tear IgE • Airway)") + '</h3>' +
                  '<p class="dzr-prose" style="font-size:14px;">' +
                    tx("Rekomendasi harian pasca-konsultasi dokter hewan: Cat FLUTD (target pH 6,2–6,4 &amp; Bebas Babi), Soft Tear Stains (peptida terhidrolisis rendah IgE), dan Soft Bronchi (Luteolin Pir Korea), didukung sinergi diagnostik sistar-medix.",
                       "Condition-targeted daily diets following vet consultations: Cat FLUTD (target pH 6.2–6.4, Pork-Free), Soft Tear Stains (low-kDa hydrolyzed peptides), and Soft Bronchi (Korean Pear Luteolin), backed by sistar-medix diagnostic synergy.") +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-ch-card">' +
              '<div class="dzr-ch-banner"><img src="./storage/rebuilt_s10/s10-06-salon-breeder-15kg-bulk-station.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-06-salon-breeder-15kg-bulk-station.jpg" alt="Grooming Salon Breeder and Cattery 15kg Station" loading="lazy"></div>' +
              '<div class="dzr-ch-body">' +
                '<div>' +
                  '<span class="dzr-eyebrow is-orange" style="margin-bottom:8px;">CHANNEL 03 • SALON GROOMING, HOTEL &amp; BREEDER</span>' +
                  '<h3 class="dzr-h3">' + tx("Upsell Perawatan Bulu Putih + Efisiensi Sak Katup 15,00 Kg", "White-Coat Salon Upsell + 15.00 Kg Air-Valve Kennel Efficiency") + '</h3>' +
                  '<p class="dzr-prose" style="font-size:14px;">' +
                    tx("Groomer menyarankan Soft Tear Stains saat merapikan bulu wajah Maltese/Poodle/Bichon, sementara hotel hewan, cattery, dan breeder memanfaatkan penghematan biaya per gram dari sak 15,00 Kg berkatup satu arah anti-lembap.",
                       "Groomers recommend Soft Tear Stains during Maltese/Bichon facial trims, while boarding hotels, catteries, and breeders utilize 15.00 Kg one-way air-valve sacks for fresh, economical feeding.") +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-ch-card">' +
              '<div class="dzr-ch-banner"><img src="./storage/rebuilt_s10/s10-09-sistar-fair-ai-o2o-commerce-dark.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-09-sistar-fair-ai-o2o-commerce-dark.jpg" alt="Regional Sub-Distributor O2O sisMarket and Korean ODM" loading="lazy"></div>' +
              '<div class="dzr-ch-body">' +
                '<div>' +
                  '<span class="dzr-eyebrow" style="margin-bottom:8px;">CHANNEL 04 • SUB-DISTRIBUTOR, O2O &amp; ODM KOREA</span>' +
                  '<h3 class="dzr-h3">' + tx("Distribusi Wilayah, SISTAR Fair &amp; Private-Label ODM", "Regional Distribution, SISTAR Fair &amp; Turnkey Korean ODM") + '</h3>' +
                  '<p class="dzr-prose" style="font-size:14px;">' +
                    tx("Akses skala palet campuran (sisMarket.id) hingga kontainer 20ft FCL untuk distributor kota/provinsi, partisipasi program promosi SISTAR Fair, serta layanan pembuatan merek eksklusif (ODM Korea) melalui sisPet Inc.",
                       "Scale from mixed wholesale pallets (sisMarket.id) to 20ft FCL regional distribution, join SISTAR Fair campaigns, or co-develop your own Korean Private-Label ODM brand with sisPet Inc.") +
                  '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION P3: DUAL INTERACTIVE B2B SIMULATORS — 70G TRIAL CONVERSION & 20FT FCL / PALLET PLANNER (s10-05) */
      '<section id="part-simulators" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ALAT PERENCANAAN KOMERSIAL MITRA (ILUSTRASI MODEL)", "INTERACTIVE PARTNER PLANNING TOOLS (ILLUSTRATIVE MODELS)") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Simulasikan Konversi Sachet 70g×150 di Toko &amp; Skala Muatan Palet / Kontainer 20ft FCL", "Simulate In-Store 70g×150 Trial Conversion &amp; Mixed-Pallet / 20ft FCL Container Loads") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Angka di bawah merupakan simulasi perencanaan berdasarkan ukuran karton sampel (150 pcs × 70g) dan konfigurasi palet ekspor tipikal (sekitar ~360–420 kg pakan bersih per palet; hingga 10 palet per kontainer 20ft FCL tergantung bauran SKU akhir).",
              "Figures below are illustrative planning models based on 150-count × 70g trial display cartons and typical export pallet configurations (~360–420 kg net feed per pallet; up to 10 pallets per 20ft FCL depending on final SKU mix)."
            ) +
          '</p>' +

          '<div class="dzr-grid-2" style="margin-top:28px;margin-bottom:36px;">' +
            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow is-orange">SIMULATOR 01 • 70G×150 TRIAL SELL-OUT</span>' +
              '<h3 class="dzr-h3">' + tx("Konversi Sachet Uji Coba Menjadi Pembeli Rutin 1,50 Kg", "70g Trial Carton to Repeat 1.50 Kg Buyer Conversion") + '</h3>' +
              '<div class="dzr-grid-2" style="gap:12px;margin-top:14px;">' +
                '<div class="dzr-field">' +
                  '<label for="sim-cartons">' + tx("Karton Trial (150 pcs/ktn)", "Trial Cartons (150 pcs)") + '</label>' +
                  '<input type="number" id="sim-cartons" min="1" max="50" step="1" value="2">' +
                '</div>' +
                '<div class="dzr-field">' +
                  '<label for="sim-conv">' + tx("Asumsi Konversi (%)", "Assumed Conversion (%)") + '</label>' +
                  '<select id="sim-conv">' +
                    '<option value="25">25% (Konservatif / Conservative)</option>' +
                    '<option value="35" selected>35% (Tipikal Ritel / Typical)</option>' +
                    '<option value="50">50% (Konseling Aktif Klinik/Salon)</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="dzr-calc-results" id="dzr-sim-trial-out"></div>' +
            '</div>' +

            '<div class="dzr-calc-box">' +
              '<span class="dzr-eyebrow">SIMULATOR 02 • PALLET &amp; 20FT FCL PLANNER</span>' +
              '<h3 class="dzr-h3">' + tx("Estimasi Kapasitas Palet Campuran hingga Kontainer 20ft FCL", "Mixed-Pallet to 10-Pallet 20ft FCL Volume Estimator") + '</h3>' +
              '<div class="dzr-field" style="margin-top:14px;">' +
                '<label for="sim-pallets">' + tx("Jumlah Palet (1 – 10 Palet = 1 × 20ft FCL)", "Pallet Count (1 – 10 Pallets = 1 × 20ft FCL)") + '</label>' +
                '<input type="range" id="sim-pallets" min="1" max="10" step="1" value="2" style="padding:6px 0;">' +
              '</div>' +
              '<div class="dzr-calc-results" id="dzr-sim-fcl-out"></div>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-visual-card">' +
            '<img src="./storage/rebuilt_s10/s10-05-20ft-fcl-10pallet-container-dark.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-05-20ft-fcl-10pallet-container-dark.jpg" alt="20ft FCL 10-Pallet Clean Container Loading Diagram from Korea to Indonesia" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>10-PALLET 20FT FCL &amp; REGIONAL LCL/PALLET LOGISTICS</strong>' +
              '<span>' + tx("Pengapalan Terjadwal Korea → Jakarta &amp; Distribusi Multi-Kota PT. SISTAR Indonesia", "Scheduled Korea-to-Jakarta Container Corridor &amp; PT. SISTAR Multi-City Fulfillment") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );

    root.innerHTML =
      /* QUICK JUMP BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + (contactOnly ? tx("MEJA KONTAK RESMI:", "OFFICIAL CONTACT:") : "PARTNERSHIP:") + '</span>' +
        (contactOnly
          ? '<a href="#part-desk">' + tx("01. Formulir Konsultasi Pemilik Hewan &amp; Partnership", "01. Pet-Parent &amp; Partnership Smart Form") + '</a>' +
            '<a href="./b2b-partnership.html">' + tx("02. Lihat Detail Program Partnership B2B →", "02. View Full B2B Partnership Details →") + '</a>'
          : '<a href="#part-governance">' + tx("01. Proteksi Margin &amp; Batch Segar RPF", "01. Protected Margin &amp; Fresh-Batch RPF") + '</a>' +
            '<a href="#part-channels">' + tx("02. 4 Kanal Mitra (Pet Shop • Klinik • Salon • Distributor)", "02. 4 Channel Blueprints") + '</a>' +
            '<a href="#part-simulators">' + tx("03. Simulator Trial 70g &amp; Palet/FCL", "03. 70g Trial &amp; FCL Simulators") + '</a>' +
            '<a href="#part-desk">' + tx("04. Formulir Permintaan Harga Grosir &amp; Konsultasi", "04. Wholesale &amp; Consultation Brief Builder") + '</a>') +
      '</div></div>' +

      /* HERO: PARTNERSHIP OR CONTACT DESK OVERVIEW (s10-01 or s10-08) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-part-subnav" aria-label="Partnership and Contact Switcher">' +
            '<a href="./b2b-partnership.html"' + (!contactOnly ? ' class="is-current"' : '') + '>🤝 ' + tx("Program Partnership Resmi (B2B &amp; ODM)", "Official Partnership Program (B2B &amp; ODM)") + '</a>' +
            '<a href="./contact-us.html"' + (contactOnly ? ' class="is-current"' : '') + '>💬 ' + tx("Meja Konsultasi Konsumen &amp; Kontak Resmi", "Pet-Parent Care &amp; Smart Contact Desk") + '</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' +
                (contactOnly
                  ? tx("LAYANAN KONSUMEN &amp; MEJA KEMITRAAN RESMI • PT. SISTAR INDONESIA", "OFFICIAL PET-PARENT CARE &amp; PARTNERSHIP DESK • PT. SISTAR INDONESIA")
                  : tx("MENU PARTNERSHIP RESMI • PET SHOP • KLINIK • SALON • DISTRIBUTOR • ODM", "OFFICIAL PARTNERSHIP PROGRAM • RETAIL • VET • SALON • DISTRIBUTOR • ODM")) +
              '</span>' +
              '<h1 class="dzr-h1">' +
                (contactOnly
                  ? tx("Konsultasi Nutrisi untuk Pemilik Hewan — atau Ajukan Kemitraan Resmi Bersama PT. SISTAR Indonesia", "Personal Nutrition Guidance for Pet Parents — Plus Direct Official Partnership Inquiries")
                  : tx("Tumbuh Bersama DAZZLE Indonesia: Margin Terlindungi, Konversi Sachet 70g &amp; Pasokan Batch Segar Korea", "Grow with DAZZLE Indonesia: Protected Margins, 70g Trial Conversion &amp; Fresh Korean Batches")) +
              '</h1>' +
              '<p class="dzr-lead">' +
                (contactOnly
                  ? tx("Gunakan formulir pintar dua-mode di bawah ini untuk berkonsultasi mengenai porsi harian, pembelian sachet uji coba 70g/40g, dan pengecekan kode batch bagi anjing/kucing Anda—atau beralih ke mode Partnership untuk meminta daftar harga grosir tertutup.", "Use the dual-mode smart builder below to ask our team about daily portions, 70g/40g trial sachets, and batch verification for your pet—or switch to Partnership mode to request our confidential wholesale rate sheet.")
                  : tx("Dikelola langsung oleh PT. SISTAR Indonesia (Bandung) dan sisPet Inc. (*sc- sistar company) dengan pengalaman 20+ tahun di kesehatan hewan. Kami membekali Pet Shop, Klinik Dokter Hewan, Salon Grooming, Breeder, dan Sub-Distributor Regional dengan produk ruang bersih HACCP Korea yang mudah diuji lewat sachet 70g/40g serta tata kelola harga yang sehat.", "Managed directly by PT. SISTAR Indonesia (Bandung) and sisPet Inc. (*sc- sistar company) with 20+ years in animal healthcare. We equip Pet Shops, Veterinary Clinics, Grooming Salons, Breeders, and Regional Distributors with Korean cleanroom nutrition backed by 70g/40g trial conversion and disciplined retail margin stewardship.")) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#part-desk">' +
                  (contactOnly ? tx("Buka Formulir Konsultasi / Kontak ↓", "Open Smart Consultation Builder ↓") : tx("Minta Daftar Harga Grosir &amp; Sampel ↓", "Request Confidential Wholesale Sheet ↓")) +
                '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="' + cfg.domains.sistarFair + '" target="_blank" rel="noopener">★ SISTAR Fair Program ↗</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="' + (contactOnly ? "./storage/rebuilt_s10/s10-08-bandung-b2b-consultation-desk.jpg" : "./storage/rebuilt_s10/s10-01-b2b-partnership-executive-hero.jpg") + '" data-dzr-zoom="' + (contactOnly ? "./storage/rebuilt_s10/s10-08-bandung-b2b-consultation-desk.jpg" : "./storage/rebuilt_s10/s10-01-b2b-partnership-executive-hero.jpg") + '" alt="PT. SISTAR Indonesia Official Consultation and Partnership Desk">' +
              '<div class="dzr-visual-caption">' +
                '<strong>PT. SISTAR INDONESIA • BANDUNG OFFICIAL DESK</strong>' +
                '<span>WA 1: ' + cfg.waMain.display + ' • WA 2: ' + cfg.waSub.display + ' • ' + cfg.email + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      partnershipSectionsHtml +

      /* SMART DUAL-MODE CONSULTATION & PARTNERSHIP BRIEF BUILDER (SHARED ON BOTH ROUTES) */
      '<section id="part-desk" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-desk-layout">' +
            '<aside class="dzr-desk-side">' +
              '<div class="dzr-desk-card">' +
                '<span class="dzr-eyebrow" style="margin-bottom:10px;">' + tx("DIREKTORI RESMI INDONESIA", "OFFICIAL INDONESIA DIRECTORY") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Kontak Resmi Konsumen &amp; Partnership", "Official Care &amp; Partnership Registry") + '</h3>' +
                '<div class="dzr-desk-row"><small>' + tx("Entitas Resmi &amp; Importir", "Official Legal Principal") + '</small><strong>PT. SISTAR Indonesia</strong><div style="font-size:12.5px;color:var(--dzr-ink-muted);margin-top:2px;">sisPet Inc., *sc- sistar company</div></div>' +
                '<div class="dzr-desk-row"><small>' + tx("Alamat Kantor Bandung", "Bandung Office Address") + '</small><strong>' + cfg.addressId + '</strong></div>' +
                '<div class="dzr-desk-row"><small>WhatsApp Care &amp; Partnership 01</small><a href="' + DZR.waLink("Halo PT. SISTAR Indonesia (DAZZLE Desk)") + '" target="_blank" rel="noopener" style="color:var(--dzr-whatsapp);">💬 ' + cfg.waMain.display + ' (+62 813-9441-1002)</a></div>' +
                '<div class="dzr-desk-row"><small>WhatsApp Support 02</small><a href="' + DZR.waLink("Halo DAZZLE Indonesia", true) + '" target="_blank" rel="noopener" style="color:var(--dzr-whatsapp);">💬 ' + cfg.waSub.display + '</a></div>' +
                '<div class="dzr-desk-row"><small>Official Corporate Email</small><a href="mailto:' + cfg.email + '" style="color:var(--dzr-pet-sky-dk);">✉ ' + cfg.email + '</a></div>' +
              '</div>' +

              '<div class="dzr-visual-card">' +
                '<img src="./storage/rebuilt_s10/s10-08-bandung-b2b-consultation-desk.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-08-bandung-b2b-consultation-desk.jpg" alt="Bandung PT. SISTAR Indonesia Consultation Desk" loading="lazy">' +
                '<div class="dzr-visual-caption">' +
                  '<strong>5 SPECIALIST TEAMS</strong>' +
                  '<span>' + tx("Nutrisi • Komersial B2B • IruKa Salon • ODM sisLab • RA/Logistik", "Nutrition • Commercial B2B • IruKa Salon • sisLab ODM • RA/SCM") + '</span>' +
                '</div>' +
              '</div>' +
            '</aside>' +

            '<div class="dzr-builder-panel">' +
              '<span class="dzr-eyebrow is-orange">' + tx("FORMULIR PINTAR WHATSAPP &amp; EMAIL (TANPA REGISTRASI)", "INSTANT WHATSAPP &amp; EMAIL BRIEF BUILDER") + '</span>' +
              '<h2 class="dzr-h2" style="font-size:clamp(23px,2.5vw,30px);">' +
                tx("Pilih Mode Konsultasi Pemilik Hewan atau Pengajuan Partnership", "Choose Pet-Parent Nutrition Care or Business Partnership Mode") +
              '</h2>' +

              '<div class="dzr-mode-switch" role="tablist">' +
                '<button type="button" class="dzr-mode-btn' + (briefState.mode === "parent" ? " is-active" : "") + '" data-dzr-bmode="parent">🐾 ' + tx("Saya Pemilik Hewan (Konsumen)", "I Am a Pet Parent (Consumer)") + '</button>' +
                '<button type="button" class="dzr-mode-btn' + (briefState.mode === "partner" ? " is-active" : "") + '" data-dzr-bmode="partner">🤝 ' + tx("Saya Mitra Bisnis (Partnership)", "Business Partnership (B2B / ODM)") + '</button>' +
              '</div>' +

              '<form id="dzr-smart-brief-form" onsubmit="return false;">' +
                '<div id="dzr-bf-fields-mount">' + renderBuilderFieldsHtml() + '</div>' +

                '<div class="dzr-brief-preview">' +
                  '<div class="dzr-brief-preview-hdr">' +
                    '<span>✦ ' + tx("PRATINJAU PESAN OTOMATIS", "LIVE MESSAGE PREVIEW") + '</span>' +
                    '<span>DAZZLE × PT. SISTAR Indonesia</span>' +
                  '</div>' +
                  '<pre class="dzr-brief-pre" id="dzr-brief-live"></pre>' +
                '</div>' +

                '<div class="dzr-actions" style="margin-top:0;">' +
                  '<button type="button" class="dzr-btn dzr-btn-primary" id="dzr-send-wa1">💬 ' + tx("Kirim ke WhatsApp Utama (" + cfg.waMain.display + ")", "Send via Primary WhatsApp (" + cfg.waMain.display + ")") + '</button>' +
                  '<button type="button" class="dzr-btn dzr-btn-orange" id="dzr-send-mail">✉ ' + tx("Kirim via Email Resmi", "Send via Official Email") + '</button>' +
                  '<button type="button" class="dzr-btn dzr-btn-outline" id="dzr-copy-brief">📋 ' + tx("Salin Pesan", "Copy Text") + '</button>' +
                '</div>' +
              '</form>' +
            '</div>' +
          '</div>' +

          (PARTNER_ORIGINAL_IMAGES.length > 0
            ? '<div style="margin-top:56px;border-top:1px solid var(--dzr-border);padding-top:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP VISUAL ASLI KONTAK &amp; KEMITRAAN DAZZLE", "PRESERVED CONTACT &amp; PARTNERSHIP VISUAL ARCHIVE") + '</span>' +
                '<h3 class="dzr-h3">' + tx("Galeri Visual Asli Repositori (Klik Gambar untuk Memperbesar)", "Original Visual Assets Preserved Intact (Click to Zoom)") + '</h3>' +
                '<div class="dzr-part-gallery" style="margin-top:18px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';

    var orEl = document.getElementById("dzr-bf-org");
    var peEl = document.getElementById("dzr-bf-person");
    var ciEl = document.getElementById("dzr-bf-city");
    var reEl = document.getElementById("dzr-bf-reply");
    var noEl = document.getElementById("dzr-bf-notes");
    if (orEl) orEl.value = briefState.orgOrPetName;
    if (peEl) peEl.value = briefState.personName;
    if (ciEl) ciEl.value = briefState.cityRegion;
    if (reEl) reEl.value = briefState.replyContact;
    if (noEl) noEl.value = briefState.notes;

    var ctnIn  = document.getElementById("sim-cartons");
    var cnvSel = document.getElementById("sim-conv");
    var palIn  = document.getElementById("sim-pallets");
    if (ctnIn) {
      ctnIn.value = simTrialCartons;
      ctnIn.addEventListener("input", function () {
        var v = parseInt(ctnIn.value, 10);
        if (!isNaN(v) && v >= 1) { simTrialCartons = v; updateSimulators(); }
      });
    }
    if (cnvSel) {
      cnvSel.value = String(simConvPct);
      cnvSel.addEventListener("change", function () {
        simConvPct = parseInt(cnvSel.value, 10) || 35;
        updateSimulators();
      });
    }
    if (palIn) {
      palIn.value = simPallets;
      palIn.addEventListener("input", function () {
        simPallets = parseInt(palIn.value, 10) || 2;
        updateSimulators();
      });
    }

    root.querySelectorAll("[data-dzr-bmode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        syncFormToState();
        briefState.mode = btn.getAttribute("data-dzr-bmode") || "partner";
        renderPartnershipOrContact();
      });
    });

    ["dzr-bf-track", "dzr-bf-scale", "dzr-bf-org", "dzr-bf-person", "dzr-bf-city", "dzr-bf-reply", "dzr-bf-notes"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", function () { syncFormToState(); buildBriefText(); });
        el.addEventListener("change", function () { syncFormToState(); buildBriefText(); });
      }
    });
    root.querySelectorAll(".dzr-bf-skucb").forEach(function (cb) {
      cb.addEventListener("change", function () { syncFormToState(); buildBriefText(); });
    });

    var wa1Btn = document.getElementById("dzr-send-wa1");
    if (wa1Btn) {
      wa1Btn.addEventListener("click", function () {
        syncFormToState();
        window.open(DZR.waLink(buildBriefText(), false), "_blank");
      });
    }
    var mailBtn = document.getElementById("dzr-send-mail");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        syncFormToState();
        var body = buildBriefText();
        var subj = (briefState.mode === "parent" ? "[DAZZLE Pet-Parent Consultation] " : "[DAZZLE Official Partnership Brief] ") + (briefState.orgOrPetName.trim() || "Indonesia");
        window.location.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
      });
    }
    var cpBtn = document.getElementById("dzr-copy-brief");
    if (cpBtn) {
      cpBtn.addEventListener("click", function () {
        syncFormToState();
        var body = buildBriefText();
        var oldTxt = cpBtn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(body).then(function () {
            cpBtn.textContent = tx("✓ Tersalin!", "✓ Copied!");
            setTimeout(function () { cpBtn.textContent = oldTxt; }, 2000);
          });
        }
      });
    }

    updateSimulators();
    syncFormToState();
    buildBriefText();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderPartnershipOrContact();
      if (window.DZR) {
        DZR.onLangChange(function () {
          syncFormToState();
          renderPartnershipOrContact();
        });
      }
    });
  } else {
    renderPartnershipOrContact();
    if (window.DZR) {
      DZR.onLangChange(function () {
        syncFormToState();
        renderPartnershipOrContact();
      });
    }
  }
})();