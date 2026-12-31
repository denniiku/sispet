/* ==========================================================================
   sisPet Inc. — Step 5 Minimalist B2B Proposals & Nutritional Sell-Out Science
   - Reads original SISTAR Fair 3-Card proposal items from window.SISPET_CORP_DATA
   - Strips cluttered multi-button rows & repetitive promo badges
   - Integrates 10 bright sky-blue/white sisPet-stamped visuals + mechanism-level
     Nutritional Efficacy -> Retail Sell-Out Velocity science (EN / ID)
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "proposals") return;

  var IMG_BASE = "./storage/page_proposals/";
  var VER_TAG  = "?v=20261231_step5_prop";
  var FAIR_URL = "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card";
  var rendering = false;

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) {
    return getLang() === "id" ? (id || en) : en;
  }

  function pickText(val) {
    if (!val) return "";
    if (typeof val === "string") return val;
    var l = getLang();
    return val[l] || val.en || "";
  }

  function extractOriginalProposalCards() {
    var D = window.SISPET_CORP_DATA;
    if (!D) return [];
    var candidates = [
      D.proposals,
      D.fairCards,
      D.sistarFair,
      D.b2bProposals,
      D.proposalCards,
      D.deals
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (Array.isArray(candidates[i]) && candidates[i].length >= 2) {
        return candidates[i];
      }
      if (candidates[i] && Array.isArray(candidates[i].cards)) {
        return candidates[i].cards;
      }
    }
    return [];
  }

  var FAIR_3_CARDS = [
    {
      numEn: "PROPOSAL CARD 01 · TIERED VOLUME & MARGIN INTEGRITY",
      numId: "KARTU PROPOSAL 01 · SKALA VOLUME & INTEGRITAS MARGIN",
      fallbackTitleEn: "Protected Wholesale Margin & Multi-Format Assortment (50g to 8.5kg)",
      fallbackTitleId: "Proteksi Margin Grosir B2B & Formasi Ukuran Lengkap (50g–8.5kg)",
      fallbackDescEn: "Structured B2B wholesale tiers across 50g/70g trial sachets, 1.0kg/2.0kg/3.4kg flat-bottom retail zipper pouches, and 8.5kg breeder/cattery packs—governed by a strict Zero Public Price policy on B2B portals to protect physical store, clinic, and distributor margins.",
      fallbackDescId: "Struktur harga grosir B2B berjenjang dari sachet sampel 50g/70g, kemasan ritel 1.0kg/2.0kg/3.4kg, hingga ukuran breeder 8.5kg—dilindungi kebijakan Tanpa Harga Publik di portal B2B demi menjaga margin sehat toko fisik, klinik, dan distributor.",
      img: "prop-02-tier-volume-formats.jpg",
      sciEn: "Caloric & Format Precision: Graduated packaging pairs high-energy growth/breeder diets (up to ~3,780–3,920 kcal/kg ME) and calorie-trimmed sterilized formulas (~3,120–3,420 kcal/kg ME) with the exact consumption rate of single-pet homes vs. multi-pet kennels, minimizing open-bag lipid oxidation after purchase.",
      sciId: "Presisi Kalori & Ukuran Kemasan: Kombinasi ukuran 50g hingga 8.5kg menyesuaikan kepadatan Energi Metabolis (ME) tiap formula dengan laju konsumsi harian rumah satu hewan hingga kennel—meminimalkan oksidasi lemak setelah kemasan dibuka.",
      offerParam: "Card 01 — Tiered Volume & Protected Wholesale Margin"
    },
    {
      numEn: "PROPOSAL CARD 02 · ROLLING PURCHASING FORECAST (RPF) & LOGISTICS",
      numId: "KARTU PROPOSAL 02 · KONTRAK TERJADWAL RPF & LOGISTIK",
      fallbackTitleEn: "3–6 Month Rolling Forecast (RPF): 5%–10% Rebate & Scheduled Zone Delivery",
      fallbackTitleId: "Rolling Forecast (RPF) 3–6 Bulan: Rabat 5%–10% & Pengiriman Zona Terjadwal",
      fallbackDescEn: "Partners committing to a 3-to-6 month Rolling Purchasing Forecast secure priority Korean cleanroom production slots, complimentary regular zone delivery across key Indonesian hubs, and 5%–10% monthly RPF performance rebates.",
      fallbackDescId: "Mitra dengan perencanaan Rolling Purchasing Forecast (RPF) 3–6 bulan memperoleh prioritas slot produksi pabrik Korea, pengiriman rutin terjadwal di zona utama Indonesia, serta rabat bulanan RPF berkisar 5%–10%.",
      img: "prop-03-rpf-scheduled-logistics.jpg",
      sciEn: "Fresh-Batch Bio-Active Potency: Synchronizing Korean extrusion runs with partner RPF schedules shortens warehouse dwell time—delivering newly vacuum-coated marine EPA/DHA fatty acids, viable 3rd-generation synbiotics, and natural Vitamin E tocopherols at peak nutritional potency.",
      sciId: "Kesegaran Potensi Bio-Aktif: Penyelarasan jadwal ekstrusi pabrik Korea dengan RPF mitra memangkas waktu tunggu gudang—memastikan asam lemak EPA/DHA hasil vacuum-coating, sinbiotik aktif, dan tokoferol alami tiba dalam kondisi nutrisi segar.",
      offerParam: "Card 02 — 3-6 Month RPF Rebate & Scheduled Supply"
    },
    {
      numEn: "PROPOSAL CARD 03 · 6-MONTH STOCK ROTATION & TRIAL CONVERSION",
      numId: "KARTU PROPOSAL 03 · ROTASI STOK 6 BULAN & KONVERSI SAMPEL",
      fallbackTitleEn: "6-Month Slow-Stock Exchange Shield & 50g/70g Palatability Trial Kits",
      fallbackTitleId: "Perlindungan Tukar Stok 6 Bulan & Kit Sampel Uji Rasa 50g/70g",
      fallbackDescEn: "Reduces new-listing inventory risk for retail chains, veterinary clinics, and regional wholesalers by pairing countertop 50g/70g trial conversion sachets with structured 6-month slow-moving SKU exchange support under SISTAR Fair partnership terms.",
      fallbackDescId: "Menurunkan risiko stok awal bagi jaringan pet shop, klinik hewan, dan grosir wilayah melalui dukungan sachet uji rasa 50g/70g di meja kasir serta program tukar SKU bergerak lambat dalam 6 bulan sesuai ketentuan kemitraan SISTAR Fair.",
      img: "prop-04-barrier-shelf-stability.jpg",
      sciEn: "Tropical Barrier Thermodynamics: Drying kibble below target water activity (typically Aw < 0.60) and sealing inside multi-layer NO AIR-HOLE aluminum/VMPET films suppresses moisture vapor transmission (MVTR) and peroxide value (POV) drift across an 18-month shelf-life design—keeping rotated inventory crisp and stable.",
      sciId: "Termodinamika Kemasan Kedap Tropis: Pengeringan kibble pada aktivitas air rendah (umumnya Aw < 0.60) di dalam laminasi aluminium/VMPET tanpa lubang udara (NO AIR-HOLE) menghambat uap air dan ketengikan lemak hingga desain masa simpan ~18 bulan.",
      offerParam: "Card 03 — 6-Month Stock Rotation & 50g Trial Support"
    }
  ];

  function renderCleanProposalsPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app");
    if (!app) return;

    rendering = true;
    try {
      var origCards = extractOriginalProposalCards();
      var cardsHtml = "";

      for (var i = 0; i < FAIR_3_CARDS.length; i++) {
        var fc = FAIR_3_CARDS[i];
        var orig = origCards[i] || null;

        var title = (orig && (pickText(orig.title) || pickText(orig.name))) || tx(fc.fallbackTitleEn, fc.fallbackTitleId);
        var desc  = (orig && (pickText(orig.desc) || pickText(orig.summary) || pickText(orig.copy))) || tx(fc.fallbackDescEn, fc.fallbackDescId);

        var bulletsHtml = "";
        if (orig && Array.isArray(orig.bullets || orig.points || orig.items)) {
          var bArr = orig.bullets || orig.points || orig.items;
          var lis = "";
          for (var b = 0; b < Math.min(4, bArr.length); b++) {
            var bt = pickText(bArr[b]);
            if (bt) lis += "<li>" + bt + "</li>";
          }
          if (lis) bulletsHtml = '<ul class="p5-bullet-clean">' + lis + '</ul>';
        }

        var inqHref = "./contact.html?offer=" + encodeURIComponent(fc.offerParam);

        cardsHtml +=
          '<article class="p5-fair-row" id="fair-card-' + (i + 1) + '">' +
            '<div class="p5-fair-media">' +
              '<img src="' + IMG_BASE + fc.img + VER_TAG + '" alt="' + title.replace(/"/g, "") + '" loading="' + (i === 0 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="p5-fair-body">' +
              '<span class="p5-card-num">' + tx(fc.numEn, fc.numId) + '</span>' +
              '<h2>' + title + '</h2>' +
              '<p class="p5-fair-desc">' + desc + '</p>' +
              bulletsHtml +
              '<div class="p5-sci-callout">' +
                '<strong>' + tx("Nutritional & Food-Science Backing", "Landasan Sains Nutrisi & Rekayasa Kemasan") + '</strong>' +
                '<p>' + tx(fc.sciEn, fc.sciId) + '</p>' +
              '</div>' +
              '<a class="p5-single-link" href="' + inqHref + '">' + tx("Request Offer Sheet for This Card →", "Minta Offer Sheet Program Ini →") + '</a>' +
            '</div>' +
          '</article>';
      }

      /* 3-Stage Biological Sell-Out Funnel Cards (Images 05 ~ 07) */
      var sciTrioData = [
        {
          img: "prop-05-trial-sachet-twobowl.jpg",
          tagEn: "DAY 1 · OLFACTORY & PALATABILITY SCIENCE",
          tagId: "HARI 1 · SAINS AROMA & PALATABILITAS",
          titleEn: "Nitrogen-Flushed 50g Headspace & First-Bowl Acceptance",
          titleId: "Proteksi Aroma Sachet 50g & Penerimaan Makan Pertama",
          descEn: "Cats and dogs evaluate food primarily through retronasal olfaction before tasting. Sealing 50g trial portions inside high-barrier foil sachets limits lipid autoxidation into off-odor aldehydes—preserving authentic FMIS fresh-meat peptides and marine oils that convert cautious pet parents on day one.",
          descId: "Anjing dan kucing menilai pakan melalui penciuman sebelum mencicipi. Sachet sampel 50g berlapis foil kedap oksigen mencegah bau tengik oksidasi lemak—menjaga aroma asli daging segar FMIS dan minyak ikan yang mendorong konversi pembelian sejak hari pertama."
        },
        {
          img: "prop-06-digestibility-stool-science.jpg",
          tagEn: "DAY 7–14 · ILEAL DIGESTIBILITY & STOOL RUBRIC",
          tagId: "HARI 7–14 · DAYA CERNA & KUALITAS FESES",
          titleEn: "Micro-Porous Enzyme Access & Grade 2.0–2.5 Fecal Quality",
          titleId: "Akses Enzim Kibble Berpori & Feses Padat Grade 2.0–2.5",
          descEn: "Uniform internal kibble micro-porosity increases surface area for gastric pepsin and pancreatic proteases, while 3rd-generation synbiotics (probiotics + chicory inulin/FOS) fuel colonic butyrate synthesis—producing firmer, lower-odor indoor stools that trigger immediate 2.0kg repeat bag purchases.",
          descId: "Struktur mikro-pori kibble memperluas bidang kerja enzim pencernaan, sementara sinbiotik generasi ke-3 (probiotik + inulin chicory/FOS) memacu produksi butirat kolon—menghasilkan feses padat minim bau yang memicu pembelian ulang kemasan 2.0kg."
        },
        {
          img: "prop-07-coat-joint-retention.jpg",
          tagEn: "DAY 30–90 · BIO-ACTIVE LTV RETENTION",
          tagId: "HARI 30–90 · RETENSI JANGKA PANJANG",
          titleEn: "Epidermal Turnover, Mobility & Multi-Month Customer Loyalty",
          titleId: "Siklus Regenerasi Bulu, Sendi & Loyalitas Pelanggan",
          descEn: "Across a full ~21–30 day epidermal renewal cycle, vacuum-infused EPA/DHA, chelated zinc, D-biotin, marigold lutein, and green-lipped mussel lipids deliver visible coat sheen, cleaner eye contours, and agile movement—locking in recurring store visits.",
          descId: "Sepanjang siklus ~21–30 hari regenerasi epidermis, perpaduan EPA/DHA, zinc khelat, biotin, lutein marigold, dan kerang hijau memberikan kilau bulu, kebersihan area mata, serta kelincahan gerak yang menjaga loyalitas belanja bulanan."
        }
      ];

      var sciTrioHtml = sciTrioData.map(function (c) {
        return (
          '<article class="p5-sci-card">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="p5-sci-card-body">' +
              '<span class="p5-card-num">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      /* 3-Channel Execution & Forecast Cards (Images 08 ~ 10) */
      var channelTrioData = [
        {
          img: "prop-08-vet-corner-counseling.jpg",
          tagEn: "CHANNEL 01 · VETERINARY CLINICS",
          tagId: "KANAL 01 · KLINIK DOKTER HEWAN",
          titleEn: "Condition-Matched Vet Corner Triage",
          titleId: "Rekomendasi Presisi di Meja Vet Corner",
          descEn: "Clear urinary pH (~6.2–6.5), controlled senior phosphorus (~0.65%), 7% low-fat metabolic, and hydrolyzed gut specifications let veterinarians recommend daily preventative maintenance alongside clinical visits.",
          descId: "Spesifikasi pH kemih (~6.2–6.5), fosfor rendah senior (~0.65%), rendah lemak 7%, serta peptida terhidrolisis memudahkan dokter hewan merekomendasikan nutrisi harian pendamping perawatan klinis."
        },
        {
          img: "prop-09-boutique-salon-sellout.jpg",
          tagEn: "CHANNEL 02 · PET SHOPS & SALONS",
          tagId: "KANAL 02 · PET SHOP & SALON GROOMING",
          titleEn: "Countertop Sachet-to-Full-Bag Checkout",
          titleId: "Konversi Sachet Kasir ke Kemasan Ritel",
          descEn: "Groomers and boutique advisors pair post-bath skin/tear-stain consultations with a 50g salmon or lutein trial sachet—converting service traffic into high-margin recurring nutrition sales.",
          descId: "Groomer dan staf butik memadukan konsultasi kulit/noda air mata seusai mandi dengan sachet uji 50g salmon atau lutein—mengubah pelanggan jasa menjadi pembeli pakan rutin."
        },
        {
          img: "prop-10-margin-forecast-analytics.jpg",
          tagEn: "CHANNEL 03 · REGIONAL WHOLESALE & ODM",
          tagId: "KANAL 03 · GROSIR WILAYAH & MITRA ODM",
          titleEn: "Data-Backed RPF & Hybrid Private Label",
          titleId: "Analitik RPF & Ekspansi Merek Hibrida",
          descEn: "Regional distributors use real SKU sell-out curves from ready brands to optimize 3–6 month RPF rebates—and seamlessly transition top-performing formulas into custom Korean ODM contracts.",
          descId: "Distributor wilayah memanfaatkan data perputaran nyata untuk mengoptimalkan rabat RPF 3–6 bulan sekaligus mengembangkan formula terlaris menjadi kontrak merek eksklusif (ODM) Korea."
        }
      ];

      var channelTrioHtml = channelTrioData.map(function (c) {
        return (
          '<article class="p5-ch-box">' +
            '<img src="' + IMG_BASE + c.img + VER_TAG + '" alt="' + c.titleEn + '" loading="lazy">' +
            '<div class="p5-ch-box-body">' +
              '<span class="p5-card-num">' + tx(c.tagEn, c.tagId) + '</span>' +
              '<h3>' + tx(c.titleEn, c.titleId) + '</h3>' +
              '<p>' + tx(c.descEn, c.descId) + '</p>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      app.innerHTML =
        /* 1. Bright Sky-Blue Hero + 21:9 Executive 3-Card Panorama (Image 01) */
        '<section class="p5-hero">' +
          '<div class="corp-container">' +
            '<div class="p5-hero-head">' +
              '<div>' +
                '<span class="p5-eyebrow">' + tx("SISTAR FAIR 3-CARD B2B PROPOSALS · MARGIN & SELL-OUT SCIENCE", "PROPOSAL B2B SISTAR FAIR 3-CARD · SAINS MARGIN & PERPUTARAN RAK") + '</span>' +
                '<h1>' + tx("Commercial Partnership Terms Backed by Measurable Nutritional Repeat Velocity.", "Ketentuan Kemitraan B2B yang Didukung Sains Nutrisi Pendorong Pembelian Ulang.") + '</h1>' +
                '<p>' +
                  tx(
                    "We pair disciplined wholesale margin protection, 3–6 month Rolling Purchasing Forecast (RPF) rebates, and 6-month slow-stock rotation with high-digestibility Korean formulations engineered to convert 50g trials into loyal recurring buyers.",
                    "Kami memadukan proteksi margin grosir B2B, rabat terjadwal Rolling Purchasing Forecast (RPF) 3–6 bulan, dan rotasi stok 6 bulan bersama formulasi Korea berdaya cerna tinggi yang dirancang mengubah sampel 50g menjadi pelanggan setia."
                  ) +
                '</p>' +
              '</div>' +
              '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
                '<a class="corp-btn corp-btn-primary" href="./contact.html?offer=' + encodeURIComponent("SISTAR Fair 3-Card B2B Proposal") + '">' + tx("Request Official Offer Sheet →", "Minta Offer Sheet Resmi →") + '</a>' +
                '<a class="corp-btn corp-btn-outline" href="' + FAIR_URL + '" target="_blank" rel="noopener">' + tx("SISTAR Fair Portal ↗", "Portal SISTAR Fair ↗") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="p5-panorama">' +
              '<img src="' + IMG_BASE + 'prop-01-fair-3card-hero.jpg' + VER_TAG + '" alt="sisPet SISTAR Fair 3-Card Executive B2B Showroom Table">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. Clean 3-Card Commercial & Food-Science Stack (Images 02 ~ 04) */
        '<section class="p5-cards-sec" id="fair-3-card">' +
          '<div class="corp-container">' +
            '<span class="p5-eyebrow">' + tx("THE 3-CARD COMMERCIAL FRAMEWORK", "KERANGKA KOMERSIAL 3-KARTU UTAMA") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Three Pillars Protecting Partner Profitability & Inventory Freshness", "Tiga Pilar Penjaga Profitabilitas Mitra & Kesegaran Stok") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Commercial tiers, RPF rebate percentages, and stock-rotation schedules below reflect standard SISTAR Fair B2B partnership frameworks and adjust according to territory, order volume, and product category.",
                "Skala grosir, persentase rabat RPF, dan ketentuan rotasi stok di bawah mencerminkan kerangka standar kemitraan B2B SISTAR Fair dan menyesuaikan wilayah, volume pesanan, serta kategori produk."
              ) +
            '</p>' +
            '<div class="p5-card-stack">' + cardsHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 3. Biological Repeat-Purchase Funnel (Images 05 ~ 07) */
        '<section class="p5-science-sec">' +
          '<div class="corp-container">' +
            '<span class="p5-eyebrow">' + tx("NUTRITIONAL EFFICACY → RETAIL SELL-OUT ECONOMICS", "EFEKTIVITAS NUTRISI → EKONOMI PENJUALAN BERULANG") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Why High Bioavailability Drives Predictable B2B Reorders", "Mengapa Bioavailabilitas Nutrisi Tinggi Memastikan Repeat-Order B2B") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Trade discounts move inventory onto a shelf once; physiological performance moves it off the shelf every month. Our formulations target three sequential biological checkpoints.",
                "Diskon dagang hanya menempatkan produk di rak satu kali; performa fisiologis nyatalah yang menggerakkan pembelian ulang setiap bulan melalui tiga tahapan biologis berurutan."
              ) +
            '</p>' +
            '<div class="p5-sci-trio">' + sciTrioHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 4. Channel Execution & RPF Analytics (Images 08 ~ 10) */
        '<section class="p5-channel-sec">' +
          '<div class="corp-container">' +
            '<span class="p5-eyebrow">' + tx("CHANNEL-SPECIFIC CONVERSION ARCHITECTURE", "ARSITEKTUR KONVERSI TIAP KANAL MITRA") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Tailored Sell-Out Workflows for Clinics, Salons & Distributors", "Alur Penjualan Terukur bagi Klinik, Salon & Distributor") +
            '</h2>' +
            '<div class="p5-channel-trio">' + channelTrioHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 5. Clean Commercial-to-Science Summary Table */
        '<section class="p5-matrix-sec">' +
          '<div class="corp-container">' +
            '<span class="p5-eyebrow">' + tx("EXECUTIVE PROPOSAL SUMMARY MATRIX", "MATRIKS RINGKASAN EKSEKUTIF PROPOSAL") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Commercial Terms & Scientific Quality Alignment", "Penyelarasan Ketentuan Komersial & Standar Ilmiah") +
            '</h2>' +
            '<div class="p5-table-wrap">' +
              '<table class="p5-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Proposal Pillar", "Pilar Proposal") + '</th>' +
                  '<th>' + tx("B2B Commercial Mechanism", "Mekanisme Komersial B2B") + '</th>' +
                  '<th>' + tx("Underlying Nutritional / Packaging Science", "Landasan Sains Nutrisi & Kemasan") + '</th>' +
                  '<th>' + tx("Partner Benefit", "Manfaat Mitra") + '</th>' +
                '</tr></thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td>' + tx("1. Margin & Format Architecture", "1. Proteksi Margin & Ukuran") + '</td>' +
                    '<td>' + tx("Zero Public Price policy; 50g/70g trial to 1kg–8.5kg wholesale tiers", "Kebijakan Tanpa Harga Publik; jenjang grosir 50g hingga 8.5kg") + '</td>' +
                    '<td>' + tx("Calibrated ME calorie density & portion-matched resealable zipper barrier bags", "Kepadatan kalori ME terukur & kemasan zipper penahan oksidasi lemak") + '</td>' +
                    '<td>' + tx("Prevents online price erosion across clinics & specialty stores", "Mencegah perang harga online bagi klinik & toko fisik") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("2. 3–6 Month RPF Supply", "2. Kontrak Terjadwal RPF") + '</td>' +
                    '<td>' + tx("5%–10% monthly RPF rebates & scheduled zone delivery support", "Rabat bulanan RPF 5%–10% & pengiriman zona terjadwal") + '</td>' +
                    '<td>' + tx("Fresh Korean FMIS extrusion lots with peak EPA/DHA & synbiotic viability", "Batch ekstrusi FMIS Korea segar dengan potensi EPA/DHA & sinbiotik optimal") + '</td>' +
                    '<td>' + tx("Eliminates stockout gaps while expanding net distributor margin", "Menjaga kontinuitas stok sekaligus meningkatkan margin bersih") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("3. 6-Mo Rotation & Trials", "3. Rotasi 6 Bulan & Sampel") + '</td>' +
                    '<td>' + tx("Structured 6-month slow-SKU exchange & countertop trial kits", "Program tukar stok lambat 6 bulan & kit sampel meja kasir") + '</td>' +
                    '<td>' + tx("Aw < 0.60 drying, natural tocopherols & NO AIR-HOLE aluminum laminate (~18-mo spec)", "Pengeringan Aw < 0.60, tokoferol alami & foil NO AIR-HOLE (~18 bulan)") + '</td>' +
                    '<td>' + tx("De-risks initial SKU onboarding and accelerates repeat bag conversion", "Menurunkan risiko stok awal & mempercepat konversi pelanggan") + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>' + tx("4. Hybrid Brand + Korean ODM", "4. Hibrida Brand + ODM Korea") + '</td>' +
                    '<td>' + tx("Immediate distribution revenue paired with private-label ODM launch", "Omzet distribusi langsung dipadukan peluncuran merek eksklusif ODM") + '</td>' +
                    '<td>' + tx("18 pre-validated feline/canine human-grade bases + Team RA export/import dossier", "18 basis formula human-grade teruji + dokumen ekspor-impor Team RA") + '</td>' +
                    '<td>' + tx("Validates local flavor demand before scaling exclusive house brands", "Validasi selera pasar lokal sebelum ekspansi merek eksklusif") + '</td>' +
                  '</tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';
    } finally {
      rendering = false;
    }
  }

  function initStep5Proposals() {
    setTimeout(renderCleanProposalsPage, 45);
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) setTimeout(renderCleanProposalsPage, 65);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep5Proposals);
  } else {
    initStep5Proposals();
  }
})();