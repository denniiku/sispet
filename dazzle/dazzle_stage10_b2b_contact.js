/* ==========================================================================
   DAZZLE Stage 10 — B2B Partnership Hub & Smart Multi-SKU Pallet Inquiry Desk
   Target Pages:
     - b2b-partnership.html & id__b2b-partnership.html
     - contact-us.html & id__contact-us.html
   Guardrails:
     - Enforces Zero Public Price Policy (no confidential wholesale IDR numbers)
     - Showcases all 10 sisPet-stamped Stage 10 visuals in tailored context
     - Auto-preselects SKUs from ?sku= query string passed by Stages 6–9
     - Preserves existing <main> content & existing storage/ images untouched
   ========================================================================== */
(function () {
  "use strict";

  var WA_MAIN_INTL = "6281394411002";
  var WA_MAIN_DISP = "081 394 411 002";
  var WA_SUB_INTL  = "6285722181825";
  var WA_SUB_DISP  = "0857-2218-1825";
  var EMAIL        = "sispet@sistarcompany.com";
  var PT_URL       = "https://sistarcompany.com/pt-sistar-indonesia/";
  var FAIR_URL     = "https://proposal.sistarcompany.com/sistar-fair/";

  var pathName = (window.location.pathname.split("/").pop() || "b2b-partnership.html");
  var isId = (pathName.indexOf("id__") === 0) || (document.documentElement.lang === "id");
  var baseFile = isId ? pathName.replace(/^id__/, "") : pathName;
  var isContact = (baseFile.indexOf("contact") !== -1);

  function tx(en, id) { return isId ? id : en; }
  function route(f) { return isId ? ("./id__" + f) : ("./" + f); }
  function waUrl(intl, msg) { return "https://wa.me/" + intl + "?text=" + encodeURIComponent(msg); }

  var SKU_ROWS = [
    { code: "CAT-FLUTD-32CP",  type: "dry",  nameEn: "Cat All-Stage Chicken & Salmon (32% CP FLUTD)", nameId: "Kucing Semua Usia Ayam & Salmon (32% CP FLUTD)", defBox: 12, defSack: 10, defTrial: 4 },
    { code: "DOG-SMALL-5MM",   type: "dry",  nameEn: "Dog Small Breed Lamb & Rice (5mm Micro)",       nameId: "Anjing Ras Kecil Domba & Beras (Mikro 5mm)",      defBox: 8,  defSack: 5,  defTrial: 2 },
    { code: "DOG-ALL-7MM",     type: "dry",  nameEn: "Dog All-Stage Lamb & Rice (7mm Dental)",        nameId: "Anjing Semua Usia Domba & Beras (Dental 7mm)",    defBox: 6,  defSack: 10, defTrial: 2 },
    { code: "SOFT-TEAR-STAINS",type: "soft", nameEn: "2nd-Gen Soft Hand Cook — Tear Stains (18% Moist)", nameId: "Soft Hand Cook Gen-2 — Tear Stains (Mata)",    defBox: 2,  defSack: 0,  defTrial: 1 },
    { code: "SOFT-BRONCHI",    type: "soft", nameEn: "2nd-Gen Soft Hand Cook — Bronchi (Korean Pear)",   nameId: "Soft Hand Cook Gen-2 — Bronchi (Napas)",       defBox: 2,  defSack: 0,  defTrial: 1 }
  ];

  /* ========================================================================
     VIEW A: B2B PARTNERSHIP, FRESH-BATCH RPF & 20FT FCL SIMULATOR
     ======================================================================== */
  function renderB2bPartnership(mainEl) {
    var wrap = document.createElement("div");
    wrap.id = "dz-stage10-b2b";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      '<div class="dz-s2-jumpbar"><div class="dz-s2-jump-inner">' +
        '<span class="dz-s2-jump-label">' + tx("B2B &amp; RPF INDEX:", "INDEKS B2B &amp; RPF:") + '</span>' +
        '<a href="#s10-channels">' + tx("01. 4-Channel 70g Trial Engine", "01. Mesin Konversi 4 Kanal") + '</a>' +
        '<a href="#s10-rpf-fcl">' + tx("02. Fresh-Batch RPF &amp; 20ft FCL Sim", "02. RPF Segar &amp; Simulasi 20ft FCL") + '</a>' +
        '<a href="#s10-governance-o2o">' + tx("03. Supply Assurance &amp; SISTAR Fair O2O", "03. Jaminan Pasokan &amp; SISTAR Fair") + '</a>' +
        '<a href="#s10-corridor">' + tx("04. 6-Region Indonesia Logistics", "04. Logistik 6 Kawasan Indonesia") + '</a>' +
      '</div></div>' +

      /* HERO: B2B PARTNERSHIP & RPF HUB (IMAGE 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s4-subnav" role="navigation">' +
            '<a href="' + route("b2b-partnership.html") + '" class="is-current">' + tx("B2B Partnership &amp; 20ft FCL Program", "Program Kemitraan B2B &amp; Kontainer 20ft") + '</a>' +
            '<a href="' + route("contact-us.html") + '">' + tx("Smart Multi-SKU Inquiry Builder", "Formulir Permintaan Multi-SKU B2B") + '</a>' +
          '</div>' +

          '<div class="dz-s1-split">' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("PT. SISTAR INDONESIA • INSTITUTIONAL B2B &amp; RPF ARCHITECTURE", "PT. SISTAR INDONESIA • ARSITEKTUR KEMITRAAN B2B &amp; RPF") + '</span>' +
              '<h1 class="dz-s1-h1">' +
                tx(
                  "Protected Partner Margins, Made-to-Order Korean Freshness &amp; 5,400-Pack Trial Firepower",
                  "Proteksi Margin Mitra, Produksi Segar Pabrik Korea &amp; Dukungan 5.400 Sampel Uji Coba"
                ) +
              '</h1>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "Operated in Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) in direct manufacturing partnership with SAJO DONGAONE Korea. We withhold wholesale and SRP numbers from public web pages to prevent online price dumping—empowering regional distributors, retail pet shops, veterinary clinics, and grooming salons with high-velocity 20ft FCL economics and 3-month Fresh-Batch Rolling Purchase Forecasts (RPF).",
                  "Dikelola secara resmi di Indonesia oleh PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) bekerja sama langsung dengan pabrik SAJO DONGAONE Korea. Kami menerapkan kebijakan Tanpa Harga Publik guna mencegah perang harga daring—mendukung distributor regional, pet shop ritel, klinik hewan, dan salon grooming melalui efisiensi kontainer 20 kaki serta jadwal produksi segar Rolling Purchase Forecast (RPF) 3 bulan."
                ) +
              '</p>' +
              '<div class="dz-s1-btn-row">' +
                '<a class="dz-s1-btn-primary" href="' + route("contact-us.html") + '">' + tx("Open Smart Multi-SKU Inquiry Desk →", "Buka Formulir Permintaan Multi-SKU →") + '</a>' +
                '<a class="dz-s1-btn-secondary" href="#s10-rpf-fcl">' + tx("Simulate 20ft FCL Channel Velocity ↓", "Simulasi Penjualan Kontainer 20ft ↓") + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage10/s10-01-b2b-partnership-executive-hero.png" alt="PT. SISTAR Indonesia B2B Partnership Showroom Consultation">' +
              '<div class="dz-s1-caption">' +
                '<strong>ZERO PUBLIC PRICE • MARGIN PROTECTION</strong>' +
                '<span>' + tx("DDP Jakarta Port Container Program &amp; Regional Dealerships", "Program Kontainer DDP Pelabuhan Jakarta &amp; Mitra Wilayah") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-kpi-grid">' +
            '<div class="dz-s1-kpi-card"><div class="dz-s1-kpi-num">10 Pallets</div><div class="dz-s1-kpi-title">' + tx("Full 20ft FCL Standard", "Standar Kontainer 20ft Penuh") + '</div><p class="dz-s1-kpi-desc">' + tx("Modeled 9 commercial pallets (2,040 bags) + 1 full trial pallet (5,400 × 70g sachets).", "Kombinasi 9 palet komersial (2.040 sak) + 1 palet penuh sampel (5.400 × sachet 70g).") + '</p></div>' +
            '<div class="dz-s1-kpi-card"><div class="dz-s1-kpi-num">68 Bags / Day</div><div class="dz-s1-kpi-title">' + tx("30-Day Nationwide Velocity", "Target Perputaran 30 Hari") + '</div><p class="dz-s1-kpi-desc">' + tx("Modeled 42 Cat + 26 Dog bags/day across 70% Offline &amp; 30% Online channels.", "Simulasi 42 Kucing + 26 Anjing sak/hari lintas 70% kanal luring &amp; 30% daring.") + '</p></div>' +
            '<div class="dz-s1-kpi-card"><div class="dz-s1-kpi-num">3-Mo Lead RPF</div><div class="dz-s1-kpi-title">' + tx("Fresh-Batch Extrusion", "Produksi Batch Segar") + '</div><p class="dz-s1-kpi-desc">' + tx("Zero aged factory stock; freshly extruded to order for maximum 18-month shelf life.", "Tanpa stok lama di pabrik; diproduksi segar sesuai jadwal RPF untuk umur simpan 18 bulan.") + '</p></div>' +
            '<div class="dz-s1-kpi-card"><div class="dz-s1-kpi-num">SISTAR Fair</div><div class="dz-s1-kpi-title">' + tx("Co-Marketing &amp; AI Suite", "Promosi Terpadu &amp; AI O2O") + '</div><p class="dz-s1-kpi-desc">' + tx("Up to 5% launch-year RPF promo allocation, Bekasi Pet Expo &amp; O2O traffic platforms.", "Alokasi promosi RPF terukur, dukungan pameran peluncuran &amp; ekosistem O2O SISTAR.") + '</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 1: 4-CHANNEL 70G TRIAL CONVERSION & CLINICAL MERCHANDISING (IMAGES 02, 04, 06) */
      '<section id="s10-channels" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("CHANNEL SELL-OUT SCIENCE • 70% OFFLINE + 30% CURATED ONLINE", "SAINS PENJUALAN KANAL • 70% LURING + 30% DARING TERKENDALI") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("How Each Partner Channel Converts Pet Parents Without Discount Wars", "Bagaimana Setiap Kanal Mitra Mengonversi Pelanggan Tanpa Perang Diskon") +
          '</h2>' +
          '<p class="dz-s1-lead">' +
            tx(
              "Rather than eroding margins with price cuts, DAZZLE equips each specialty channel with biological proof—single-serve 70g palatability trials, veterinary clinical dossiers, and humidity-proof 15.00 Kg bulk valves.",
              "Alih-alih memangkas margin lewat perang harga, DAZZLE membekali setiap kanal mitra dengan bukti biologis nyata—uji palatabilitas sachet 70g, panduan nutrisi klinis dokter hewan, serta sak bulk 15,00 Kg kedap lembap."
            ) +
          '</p>' +

          '<div class="dz-s4-tri-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-02-petshop-70g-countertop-conversion.png" alt="Pet Shop Countertop 70g Trial Sachet Handover" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">40% MIX • RETAIL PET SHOPS (~27.2 BAGS/DAY)</span>' +
                  '<h3 style="font-size:20px;">' + tx("Checkout 70g × 150 Trial-to-Bag Conversion", "Konversi Kasir dari Sachet 70g ke Pouch 1,50 Kg") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Handing two 70g nitrogen-barrier sachets at checkout lets picky cats and toy dogs prove T1R1/T1R3 umami appetite and 48-hour firm synbiotic stools at home—driving confident 1.50 Kg repeat purchases.", "Memberikan sachet uji coba 70g di meja kasir membuktikan kelezatan minyak hewani 99,15% dan kepadatan feses dalam 48 jam di rumah—mendorong pembelian ulang kemasan 1,50 Kg.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-04-vet-clinic-clinical-nutrition-shelf.png" alt="Veterinary Clinic Clinical Nutrition Shelf and Stethoscope" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">15% MIX • VETERINARY CLINICS (~10.2 BAGS/DAY)</span>' +
                  '<h3 style="font-size:20px;">' + tx("Preventive Urology, Patella &amp; Low-kDa Soft Care", "Konseling FLUTD Kemih, Sendi Patella &amp; Soft Gen-2") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Clinicians recommend DAZZLE for daily post-treatment maintenance: feline urinary pH 6.2–6.4 + Cranberry PACs, toy-breed Boswellia AKBA + MSM patella support, and 18%-moist hydrolyzed soft diets.", "Dokter hewan merekomendasikan DAZZLE untuk perawatan harian: target pH urin kucing 6,2–6,4, proteksi sendi lutut Boswellia AKBA + MSM, serta diet lembut peptida terhidrolisis.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-06-salon-breeder-15kg-bulk-station.png" alt="Grooming Salon and Breeder 15kg One-Way Air-Valve Bulk Station" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">15% BREEDER/SPA + 30% CURATED E-COMMERCE</span>' +
                  '<h3 style="font-size:20px;">' + tx("15.00 Kg Air-Valve Bulk &amp; Tear-Free Salon Upsell", "Sak 15,00 Kg Katup Udara &amp; Sinergi Salon Grooming") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Catteries, kennels, and grooming spas rely on 15.00 Kg NO AIR-HOLE sacks for tropical freshness and pair facial grooming packages with Tear-Stain / Coat-Gloss nutritional upgrades.", "Cattery, kennel, dan salon mengandalkan sak 15,00 Kg berkatup satu arah yang tahan lembap tropis serta memadukan layanan grooming dengan nutrisi kilau bulu &amp; mata bersih.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 2: LIPID OXIDATION RPF SCIENCE & INTERACTIVE 20FT FCL SIMULATOR (IMAGES 03 & 05) */
      '<section id="s10-rpf-fcl" class="dz-s1-sec is-forest">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s1-split" style="margin-bottom:84px;">' +
            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage10/s10-03-fresh-batch-rpf-lipid-clock-dark.png" alt="Fresh-Batch Tocopherol Lipid Shield and Brass Hourglass" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>LIPID INDUCTION-PERIOD SCIENCE</strong>' +
                '<span>' + tx("Minimum 3-Month Lead-Time Fresh-Batch RPF • Zero Stale Factory Stock", "Produksi Segar RPF Lead-Time Min. 3 Bulan • Tanpa Stok Lama") + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<span class="dz-s1-eyebrow">' + tx("FOOD-SCIENCE SUPPLY CHAIN • WHY FRESH-BATCH RPF WINS", "SAINS RANTAI PASOK • MENGAPA SISTEM FRESH-BATCH RPF UNGGUL") + '</span>' +
              '<h2 class="dz-s1-h2">' +
                tx("The Lipid Oxidation Clock Starts on Extrusion Day — Why SAJO Holds Zero Aged Stock", "Jam Oksidasi Lemak Dimulai Sejak Hari Ekstrusi — Mengapa Pabrik Memproduksi Segar Sesuai RPF") +
              '</h2>' +
              '<p class="dz-s1-lead">' +
                tx(
                  "From a lipid-chemistry standpoint, natural mixed tocopherols protect unsaturated animal and salmon oils during a finite antioxidant induction period before Peroxide Value (POV) accelerates in warm climates. Brands shipping 6-month-old warehouse stock lose critical shelf life before reaching Indonesia. Under a mutually agreed 3-month Rolling Purchase Forecast (RPF), SAJO DONGAONE extrudes your container fresh to order—maximizing palatability and remaining 18-month shelf life upon Jakarta Port arrival.",
                  "Secara kimia pangan, tokoferol alami melindungi asam lemak tak jenuh dan minyak salmon dalam periode induksi antioksidan terbatas sebelum bilangan peroksida meningkat di iklim hangat. Merek yang mengirim stok lama dari gudang kehilangan masa segar sebelum tiba di toko. Melalui Rolling Purchase Forecast (RPF) dengan waktu tunggu minimal 3 bulan, SAJO DONGAONE memproduksi kontainer Anda secara segar (made-to-order) sehingga sisa umur simpan 18 bulan dan aroma kibble tetap optimal saat tiba di Pelabuhan Jakarta."
                ) +
              '</p>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-split is-reverse">' +
            '<div class="dz-s5-calc-panel" style="color:var(--dz-ink);">' +
              '<span class="dz-s1-eyebrow">' + tx("INTERACTIVE CONTAINER &amp; CHANNEL VELOCITY SIMULATOR", "SIMULATOR VOLUME KONTAINER &amp; PERPUTARAN KANAL") + '</span>' +
              '<h3 style="font-size:23px;font-weight:800;color:var(--dz-forest);margin:0 0 8px;">' +
                tx("Compare 1/2 Container vs. Full 20ft FCL (10-Pallet) 30-Day Rollout", "Bandingkan Skala 1/2 Kontainer vs. Kontainer Penuh 20ft FCL (10 Palet)") +
              '</h3>' +
              '<p style="font-size:13.5px;color:var(--dz-muted);margin:0 0 16px;line-height:1.65;">' +
                tx("Modeled volume simulation (confidential net prices provided via B2B Desk). Select shipment scale to inspect pallet allocation, 70g trial sachet firepower, and daily channel targets.", "Simulasi volume distribusi (daftar harga resmi mitra diberikan tertutup melalui Meja B2B). Pilih skala pengapalan untuk melihat alokasi palet, jumlah sampel 70g, dan target sak harian.") +
              '</p>' +

              '<div class="dz-s5-calc-field">' +
                '<label for="dz-s10-scale">' + tx("Select Shipment Scale Benchmark", "Pilih Skala Pengapalan Kontainer") + '</label>' +
                '<select id="dz-s10-scale">' +
                  '<option value="half">' + tx("Option A: 1/2 of 20ft Container (~4.33–5 Pallets • 1,010 Bags)", "Opsi A: 1/2 Kontainer 20ft (~4,33–5 Palet • 1.010 Sak)") + '</option>' +
                  '<option value="fcl1" selected>' + tx("Option B (Recommended): Full 20ft FCL (10 Pallets • 2,040 Bags + 5,400 Trials)", "Opsi B (Rekomendasi): Full 20ft FCL (10 Palet • 2.040 Sak + 5.400 Sampel)") + '</option>' +
                  '<option value="fcl2">' + tx("National Scale: 2 × 20ft FCL (20 Pallets • 4,080 Bags + 10,800 Trials)", "Skala Nasional: 2 × 20ft FCL (20 Palet • 4.080 Sak + 10.800 Sampel)") + '</option>' +
                '</select>' +
              '</div>' +

              '<div class="dz-s5-calc-out">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Commercial Bags", "Total Sak Komersial") + '</small><strong id="dz-s10-bags">2,040 Bags (9 Pal)</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("70g Trial Allocation", "Alokasi Sampel 70g") + '</small><strong id="dz-s10-trials">5,400 Pcs (1 Full Pal)</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("30-Day Daily Velocity", "Target Jual / Hari") + '</small><strong id="dz-s10-daily">68.0 Bags / day</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Offline 70% / Online 30%", "Kanal Luring / Daring") + '</small><strong id="dz-s10-chsplit">1,428 Off / 612 On</strong></div>' +
              '</div>' +
            '</div>' +

            '<div class="dz-s1-media-card">' +
              '<img src="./storage/stage10/s10-05-20ft-fcl-10pallet-container-dark.png" alt="20ft FCL Cutaway Container with 9 Commercial Pallets and 1 Golden Trial Pallet" loading="lazy">' +
              '<div class="dz-s1-caption">' +
                '<strong>RECOMMENDED FULL 20FT FCL (10 PALLETS)</strong>' +
                '<span>' + tx("9 Commercial Pallets + 1 Full Pallet (36 Cartons = 5,400 × 70g Trials)", "9 Palet Komersial + 1 Palet Penuh (36 Karton = 5.400 Sachet 70g)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 3: GOODWILL GOVERNANCE, SISTAR FAIR & BANDUNG B2B DESK (IMAGES 07, 09, 08) */
      '<section id="s10-governance-o2o" class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("PARTNER SAFEGUARDS &amp; O2O DEMAND ENGINE", "JAMINAN PASOKAN &amp; EKOSISTEM PERMINTAAN O2O") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("Factory Supply Assurance, SISTAR Fair Co-Marketing &amp; Bandung Direct B2B Desk", "Jaminan Pasokan Pabrik, Program Promosi SISTAR Fair &amp; Meja Konsultasi Bandung") +
          '</h2>' +

          '<div class="dz-s4-tri-grid">' +
            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-07-supply-guarantee-seal-vault-dark.png" alt="Factory Supply Guarantee Portfolio with Gold Seal and Sample Vials" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">SAFEGUARD 01 • TRANSPARENT CONTRACT TERMS</span>' +
                  '<h3 style="font-size:20px;">' + tx("Supply Guarantee &amp; DDP Jakarta Port Clarity", "Jaminan Pasokan Pabrik &amp; Ketentuan DDP Jakarta") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Backed by factory supply letters, KFIA batch COAs, clear 50% order / 50% arrival settlement (warehouse release upon full payment), ±2% FX review goodwill, and active Indonesian import permits.", "Didukung surat jaminan pasokan pabrik, COA resmi KFIA, skema pembayaran transparan 50% pemesanan / 50% kedatangan, peninjauan kurs wajar ±2%, serta kuota izin impor resmi.") + '</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-09-sistar-fair-ai-o2o-commerce-dark.png" alt="SISTAR Fair O2O Network Connecting Vet Clinic Pet Shop and Warehouse" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">SAFEGUARD 02 • SISTAR FAIR &amp; AI COMMERCE</span>' +
                  '<h3 style="font-size:20px;">' + tx("Volume-Wise Deals, Bekasi Expo &amp; O2O Traffic", "Program SISTAR Fair, Bekasi Pet Expo &amp; AI O2O") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Agreed RPF partners access launch-year promotional budgets (up to 5% all-inclusive cap covering 70g trials, online campaigns &amp; June 2027 Bekasi Pet Expo) plus SISTAR Fair &amp; AI commerce tools.", "Mitra RPF memperoleh dukungan promosi tahun peluncuran terukur (termasuk alokasi sampel 70g, kampanye daring &amp; Bekasi Pet Expo Juni 2027) serta akses program SISTAR Fair.") + '</p>' +
                '</div>' +
                '<a href="' + FAIR_URL + '" target="_blank" rel="noopener" style="font-size:13px;font-weight:800;color:var(--dz-accent);text-decoration:none;margin-top:12px;display:inline-block;">★ ' + tx("View SISTAR Fair Program ↗", "Lihat Program SISTAR Fair ↗") + '</a>' +
              '</div>' +
            '</article>' +

            '<article class="dz-s1-pillar-card">' +
              '<div class="dz-s1-pillar-img" style="aspect-ratio:4/3;"><img src="./storage/stage10/s10-08-bandung-b2b-consultation-desk.png" alt="Bandung B2B Consultation Desk with 5 Formula Samples" loading="lazy"></div>' +
              '<div class="dz-s1-pillar-body" style="padding:28px 28px 32px;">' +
                '<div>' +
                  '<span class="dz-s1-pillar-tag">SAFEGUARD 03 • DIRECT EXECUTIVE ACCESS</span>' +
                  '<h3 style="font-size:20px;">' + tx("PT. SISTAR Indonesia Bandung B2B Desk", "Meja Resmi B2B PT. SISTAR Indonesia Bandung") + '</h3>' +
                  '<p style="font-size:14.2px;">' + tx("Configure a multi-SKU pallet or starter carton brief online in 60 seconds and connect directly with our Indonesia B2B desk via WhatsApp (081 394 411 002) or official email.", "Susun kombinasi SKU palet atau paket awal toko dalam 60 detik dan terhubung langsung dengan tim B2B Indonesia kami melalui WhatsApp (081 394 411 002) atau email resmi.") + '</p>' +
                '</div>' +
                '<a href="' + route("contact-us.html") + '" style="font-size:13px;font-weight:800;color:var(--dz-forest);text-decoration:none;margin-top:12px;display:inline-block;">' + tx("Open Smart Inquiry Builder →", "Buka Formulir Multi-SKU →") + '</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 4: 6-REGION INDONESIA DISTRIBUTION CORRIDOR PANORAMA (IMAGE 10) */
      '<section id="s10-corridor" class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("NATIONWIDE ROLLOUT • 6 INDONESIAN TERRITORY HUBS", "CAKUPAN DISTRIBUSI NASIONAL • 6 KAWASAN UTAMA INDONESIA") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("From Dangjin Port Export to DDP Jakarta Port &amp; Six Indonesian Growth Regions", "Dari Pabrik Dangjin Korea Menuju Pelabuhan Jakarta &amp; Enam Kawasan Pertumbuhan Nasional") +
          '</h2>' +

          '<div class="dz-s2-pano-card" style="margin-top:26px;margin-bottom:32px;">' +
            '<img src="./storage/stage10/s10-10-six-region-indonesia-logistics-pano.png" alt="Southeast Asia Container Terminal and Clean Pet Nutrition Distribution Hub" loading="lazy">' +
            '<div class="dz-s2-zero-grid">' +
              '<div class="dz-s2-zero-item"><strong>01 • JABODETABEK</strong><span>' + tx("Metro retail, vet hospitals &amp; flagship pet boutiques", "Pusat pet shop modern &amp; rumah sakit hewan") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>02 • WEST JAVA</strong><span>' + tx("Bandung PT. SISTAR HQ &amp; Priangan clinical network", "Kantor pusat Bandung &amp; jaringan klinik Jabar") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>03 • CENTRAL JAVA</strong><span>' + tx("Semarang, Solo &amp; Yogyakarta specialty channels", "Distribusi Semarang, Solo &amp; Yogyakarta") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>04 • EAST JAVA</strong><span>' + tx("Surabaya &amp; Malang cattery/kennel &amp; retail hubs", "Hub Surabaya, Malang &amp; komunitas breeder") + '</span></div>' +
              '<div class="dz-s2-zero-item"><strong>05–06 • SUMATRA &amp; BALI</strong><span>' + tx("Medan, Palembang, Denpasar &amp; outer-island O2O", "Ekspansi Medan, Bali &amp; e-commerce luar Jawa") + '</span></div>' +
            '</div>' +
          '</div>' +

          '<div class="dz-s1-btn-row">' +
            '<a class="dz-s1-btn-primary" href="' + route("contact-us.html") + '">' + tx("Configure Your Multi-SKU B2B &amp; RPF Brief Now →", "Susun Permintaan Multi-SKU B2B &amp; RPF Sekarang →") + '</a>' +
            '<a class="dz-s1-btn-secondary" href="' + route("brochure.html") + '">' + tx("Open Printable Executive Brochure →", "Buka Brosur Eksekutif Siap Cetak →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL B2B PARTNERSHIP ARCHIVE (EXISTING CONTENT &amp; IMAGES PRESERVED BELOW)", "ARSIP ASLI KEMITRAAN B2B (SELURUH TEKS &amp; GAMBAR ASLI TETAP UTUH DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Bind 20ft FCL vs 1/2 Container Simulator */
    var scSel = document.getElementById("dz-s10-scale");
    function updateSim() {
      var v = scSel ? scSel.value : "fcl1";
      var bags, trials, daily, split;
      if (v === "half") {
        bags   = isId ? "1.010 Sak (~4,3–5 Pal)" : "1,010 Bags (~4.3–5 Pal)";
        trials = isId ? "Diskusi RPF (Opsional)" : "By RPF Discussion";
        daily  = isId ? "~33,7 Sak / hari" : "~33.7 Bags / day";
        split  = isId ? "707 Off / 303 On" : "707 Off / 303 On";
      } else if (v === "fcl2") {
        bags   = isId ? "4.080 Sak (18 Pal)" : "4,080 Bags (18 Pal)";
        trials = isId ? "10.800 Pcs (2 Pal Penuh)" : "10,800 Pcs (2 Full Pal)";
        daily  = isId ? "136,0 Sak / hari" : "136.0 Bags / day";
        split  = isId ? "2.856 Off / 1.224 On" : "2,856 Off / 1,224 On";
      } else {
        bags   = isId ? "2.040 Sak (9 Pal)" : "2,040 Bags (9 Pal)";
        trials = isId ? "5.400 Pcs (1 Pal Penuh)" : "5,400 Pcs (1 Full Pal)";
        daily  = isId ? "68,0 Sak / hari" : "68.0 Bags / day";
        split  = isId ? "1.428 Off / 612 On" : "1,428 Off / 612 On";
      }
      document.getElementById("dz-s10-bags").textContent    = bags;
      document.getElementById("dz-s10-trials").textContent  = trials;
      document.getElementById("dz-s10-daily").textContent   = daily;
      document.getElementById("dz-s10-chsplit").textContent = split;
    }
    if (scSel) {
      scSel.addEventListener("change", updateSim);
      updateSim();
    }
  }

  /* ========================================================================
     VIEW B: SMART MULTI-SKU B2B & RPF INQUIRY BUILDER (contact-us.html)
     ======================================================================== */
  function renderSmartContact(mainEl) {
    var focusSku = "";
    try {
      var qp = new URLSearchParams(window.location.search);
      focusSku = (qp.get("sku") || "").toUpperCase();
    } catch (e) {}

    var tableRowsHtml = SKU_ROWS.map(function (r) {
      var isFocus = (focusSku && focusSku === r.code);
      var bVal = focusSku ? (isFocus ? 20 : 0) : r.defBox;
      var sVal = focusSku ? (isFocus && r.type === "dry" ? 15 : 0) : r.defSack;
      var tVal = focusSku ? (isFocus ? 4 : 0) : r.defTrial;

      var unitCol1 = r.type === "dry"
        ? '<input type="number" min="0" max="999" value="' + bVal + '" class="dz-s10-qty-in" data-code="' + r.code + '" data-kind="drybox"> <small style="display:block;color:var(--dz-muted);font-size:10.5px;">' + tx("Boxes (1.5Kg×10)", "Boks (1,5Kg×10)") + '</small>'
        : '<input type="number" min="0" max="999" value="' + bVal + '" class="dz-s10-qty-in" data-code="' + r.code + '" data-kind="softbox"> <small style="display:block;color:var(--dz-muted);font-size:10.5px;">' + tx("Cartons (800g×12)", "Karton (800g×12)") + '</small>';

      var unitCol2 = r.type === "dry"
        ? '<input type="number" min="0" max="999" value="' + sVal + '" class="dz-s10-qty-in" data-code="' + r.code + '" data-kind="drysack"> <small style="display:block;color:var(--dz-muted);font-size:10.5px;">' + tx("Sacks (15.00 Kg)", "Sak (15,00 Kg)") + '</small>'
        : '<span style="font-family:var(--dz-font-mono);font-size:11px;color:var(--dz-muted);">200g×4 Inner</span>';

      var unitCol3 = r.type === "dry"
        ? '<input type="number" min="0" max="999" value="' + tVal + '" class="dz-s10-qty-in" data-code="' + r.code + '" data-kind="drytrial"> <small style="display:block;color:var(--dz-muted);font-size:10.5px;">' + tx("Cartons (70g×150)", "Karton (70g×150)") + '</small>'
        : '<input type="number" min="0" max="999" value="' + tVal + '" class="dz-s10-qty-in" data-code="' + r.code + '" data-kind="softtrial"> <small style="display:block;color:var(--dz-muted);font-size:10.5px;">' + tx("Cartons (40g×200)", "Karton (40g×200)") + '</small>';

      return (
        '<tr' + (isFocus ? ' style="background:#EEF5F0;"' : '') + '>' +
          '<td><strong>' + tx(r.nameEn, r.nameId) + '</strong><br><span style="font-family:var(--dz-font-mono);font-size:10.5px;color:var(--dz-accent);">' + r.code + '</span></td>' +
          '<td>' + unitCol1 + '</td>' +
          '<td>' + unitCol2 + '</td>' +
          '<td>' + unitCol3 + '</td>' +
        '</tr>'
      );
    }).join("");

    var wrap = document.createElement("div");
    wrap.id = "dz-stage10-contact";
    wrap.className = "dz-s1-wrap";

    wrap.innerHTML =
      /* HERO + SMART MULTI-SKU BUILDER (IMAGES 08 & 01) */
      '<section class="dz-s1-sec is-porcelain">' +
        '<div class="dz-s1-container">' +
          '<div class="dz-s4-subnav" role="navigation">' +
            '<a href="' + route("b2b-partnership.html") + '">' + tx("B2B Partnership &amp; 20ft FCL Program", "Program Kemitraan B2B &amp; Kontainer 20ft") + '</a>' +
            '<a href="' + route("contact-us.html") + '" class="is-current">' + tx("Smart Multi-SKU Inquiry Builder", "Formulir Permintaan Multi-SKU B2B") + '</a>' +
          '</div>' +

          '<div class="dz-s10-contact-grid">' +
            /* LEFT STICKY OFFICIAL B2B DESK CARD (IMAGES 08 & 01) */
            '<aside class="dz-s10-desk-card">' +
              '<img src="./storage/stage10/s10-08-bandung-b2b-consultation-desk.png" alt="PT. SISTAR Indonesia Bandung Official B2B Consultation Desk" style="width:100%;height:240px;object-fit:cover;display:block;">' +
              '<div class="dz-s10-desk-body">' +
                '<span class="dz-s1-eyebrow" style="margin-bottom:10px;">' + tx("INDONESIA OFFICIAL B2B DESK", "MEJA RESMI B2B INDONESIA") + '</span>' +
                '<h2 style="font-size:22px;font-weight:800;color:var(--dz-forest);margin:0 0 6px;">PT. SISTAR Indonesia</h2>' +
                '<p style="font-size:13.2px;color:var(--dz-muted);margin:0 0 16px;line-height:1.68;">' +
                  '<strong>sisPet Inc., *sc- sistar company</strong><br>' +
                  'No. 3 Jl. Setrasari Kulon 1, Bandung, Indonesia<br>' +
                  '<a href="' + PT_URL + '" target="_blank" rel="noopener" style="color:var(--dz-accent);font-weight:700;text-decoration:none;">Corporate Entity Profile ↗</a>' +
                '</p>' +

                '<div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:14px 16px;margin-bottom:12px;">' +
                  '<small style="display:block;font-family:var(--dz-font-mono);font-size:10.5px;font-weight:700;color:#166534;">PRIMARY WHATSAPP B2B &amp; RPF DESK</small>' +
                  '<a href="' + waUrl(WA_MAIN_INTL, "Hello PT. SISTAR Indonesia (sisPet B2B Desk), we would like to request the DAZZLE B2B Offer Sheet.") + '" target="_blank" rel="noopener" style="font-size:16px;font-weight:800;color:#15803D;text-decoration:none;">💬 ' + WA_MAIN_DISP + ' →</a>' +
                  '<div style="font-size:12.2px;color:#166534;margin-top:4px;">Support Line 2: <a href="' + waUrl(WA_SUB_INTL, "Hello PT. SISTAR Indonesia, inquiring about DAZZLE B2B.") + '" target="_blank" rel="noopener" style="color:#15803D;font-weight:700;">' + WA_SUB_DISP + '</a></div>' +
                '</div>' +

                '<div style="background:var(--dz-bg-porcelain);border:1px solid var(--dz-border);border-radius:14px;padding:12px 16px;margin-bottom:18px;font-size:13.2px;">' +
                  '<strong style="color:var(--dz-forest);">✉ Official Email:</strong><br>' +
                  '<a href="mailto:' + EMAIL + '" style="color:var(--dz-accent);font-weight:800;text-decoration:none;">' + EMAIL + '</a>' +
                '</div>' +

                '<img src="./storage/stage10/s10-01-b2b-partnership-executive-hero.png" alt="Executive B2B Showroom Meeting" style="width:100%;height:145px;object-fit:cover;border-radius:12px;display:block;margin-bottom:10px;" loading="lazy">' +
                '<small style="display:block;font-size:12px;color:var(--dz-muted);line-height:1.6;">' +
                  tx("Confidential Annex A DDP Jakarta Port wholesale schedules &amp; 70g trial allocations are shared directly with verified business partners.", "Daftar harga grosir resmi DDP Jakarta &amp; alokasi sampel 70g dibagikan langsung secara tertutup kepada mitra bisnis terverifikasi.") +
                '</small>' +
              '</div>' +
            '</aside>' +

            /* RIGHT INTERACTIVE MULTI-SKU PALLET & CARTON INQUIRY BUILDER */
            '<div class="dz-s10-builder-card">' +
              '<span class="dz-s1-eyebrow">' + tx("SMART MULTI-SKU PALLET &amp; TRIAL CONFIGURATOR", "KONFIGURATOR PALET &amp; SAMPEL MULTI-SKU B2B") + '</span>' +
              '<h1 style="font-size:clamp(24px,2.6vw,34px);font-weight:800;color:var(--dz-forest);margin:0 0 8px;line-height:1.22;">' +
                tx("Build Your DAZZLE B2B Quotation &amp; 70g Trial Brief", "Susun Permintaan Penawaran B2B &amp; Karton Sampel DAZZLE") +
              '</h1>' +
              '<p style="font-size:14.2px;color:var(--dz-muted);margin:0 0 22px;line-height:1.72;">' +
                tx("Adjust carton/sack quantities or click a preset shipment tier below. Total net weight (Kg), estimated pallet equivalents, and trial meal counts update live.", "Sesuaikan jumlah karton/sak atau pilih tombol preset skala pengapalan di bawah. Total berat bersih (Kg), estimasi palet, dan jumlah porsi sampel dihitung otomatis.") +
              '</p>' +

              '<div class="dz-s10-form-grid2">' +
                '<div class="dz-s10-field">' +
                  '<label for="dz-c-type">' + tx("1. Partner Channel Type", "1. Kategori Mitra Bisnis") + '</label>' +
                  '<select id="dz-c-type">' +
                    '<option value="Regional / National B2B Distributor">' + tx("Regional / National B2B Distributor", "Distributor B2B Nasional / Regional") + '</option>' +
                    '<option value="Retail Pet Shop / Chain">' + tx("Retail Pet Shop / Multi-Store Chain", "Pet Shop Ritel / Jaringan Toko") + '</option>' +
                    '<option value="Veterinary Clinic / Hospital">' + tx("Veterinary Clinic / Animal Hospital", "Klinik Hewan / Rumah Sakit Hewan") + '</option>' +
                    '<option value="Breeder / Cattery / Grooming Spa">' + tx("Breeder / Cattery / Grooming Salon", "Breeder / Cattery / Salon Grooming") + '</option>' +
                    '<option value="Authorized Online Commerce Partner">' + tx("Authorized E-Commerce Partner", "Mitra E-Commerce Resmi") + '</option>' +
                  '</select>' +
                '</div>' +
                '<div class="dz-s10-field">' +
                  '<label for="dz-c-tier">' + tx("2. Target Program / Preset Scale", "2. Skala Program / Preset Cepat") + '</label>' +
                  '<select id="dz-c-tier">' +
                    '<option value="custom">' + tx("Custom Multi-SKU Assortment (Edit Below)", "Kombinasi Multi-SKU Kustom (Ubah di Bawah)") + '</option>' +
                    '<option value="fcl20">' + tx("Preset: Full 20ft FCL (10 Pallets = 2,040 Bags + 5,400 Trials)", "Preset: Kontainer Penuh 20ft FCL (10 Palet + 5.400 Sampel)") + '</option>' +
                    '<option value="half">' + tx("Preset: 1/2 Container Discussion (~4.5–5 Pallets)", "Preset: Diskusi 1/2 Kontainer (~4,5–5 Palet)") + '</option>' +
                    '<option value="starter">' + tx("Preset: Pet Shop / Clinic Starter + 70g Trial Cartons", "Preset: Paket Awal Pet Shop / Klinik + Sampel 70g") + '</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="dz-s10-form-grid2">' +
                '<div class="dz-s10-field"><label for="dz-c-org">' + tx("3. Company / Store / Clinic Name", "3. Nama Perusahaan / Pet Shop / Klinik") + '</label><input type="text" id="dz-c-org" placeholder="PT. ... / Pet Shop / Vet Clinic"></div>' +
                '<div class="dz-s10-field"><label for="dz-c-pic">' + tx("4. Contact Person &amp; Title", "4. Nama PIC &amp; Jabatan") + '</label><input type="text" id="dz-c-pic" placeholder="Name / Owner / Procurement"></div>' +
              '</div>' +

              '<div class="dz-s10-form-grid2">' +
                '<div class="dz-s10-field">' +
                  '<label for="dz-c-reg">' + tx("5. Primary Territory / Province", "5. Wilayah / Provinsi Distribusi") + '</label>' +
                  '<select id="dz-c-reg">' +
                    '<option value="Jabodetabek (Greater Jakarta)">Jabodetabek (Greater Jakarta)</option>' +
                    '<option value="West Java (Bandung & Priangan)">West Java (Bandung &amp; Priangan)</option>' +
                    '<option value="Central Java & Yogyakarta">Central Java &amp; Yogyakarta</option>' +
                    '<option value="East Java (Surabaya & Malang)">East Java (Surabaya &amp; Malang)</option>' +
                    '<option value="Sumatra (Medan, Palembang, Batam)">Sumatra (Medan, Palembang, Batam)</option>' +
                    '<option value="Bali, Kalimantan, Sulawesi & Eastern ID">Bali, Kalimantan, Sulawesi &amp; Eastern ID</option>' +
                    '<option value="Nationwide / Multi-Province RPF">Nationwide / Multi-Province RPF</option>' +
                  '</select>' +
                '</div>' +
                '<div class="dz-s10-field"><label for="dz-c-reply">' + tx("6. Your WhatsApp or Email", "6. Nomor WhatsApp atau Email Anda") + '</label><input type="text" id="dz-c-reply" placeholder="+62 812... / buyer@company.com"></div>' +
              '</div>' +

              '<div class="dz-s10-sku-matrix">' +
                '<table class="dz-s10-sku-table">' +
                  '<thead><tr>' +
                    '<th style="width:38%;">' + tx("Clinical Formula", "Formula Klinis") + '</th>' +
                    '<th style="width:21%;">' + tx("Retail Boxes", "Boks Ritel") + '</th>' +
                    '<th style="width:20%;">' + tx("15Kg Bulk Sacks", "Sak Bulk 15Kg") + '</th>' +
                    '<th style="width:21%;">' + tx("Trial Cartons", "Karton Sampel") + '</th>' +
                  '</tr></thead>' +
                  '<tbody id="dz-s10-matrix-body">' + tableRowsHtml + '</tbody>' +
                '</table>' +
              '</div>' +

              '<div class="dz-s5-calc-out" style="margin-top:0;margin-bottom:18px;">' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Commercial Units", "Total Unit Komersial") + '</small><strong id="dz-c-sum-units">0 Bags/Boxes</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Trial Sachets", "Total Sachet Sampel") + '</small><strong id="dz-c-sum-trials">0 Sachets</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Total Net Weight", "Total Berat Bersih") + '</small><strong id="dz-c-sum-kg">0 Kg</strong></div>' +
                '<div class="dz-s5-calc-stat"><small>' + tx("Modeled Pallet Load", "Estimasi Muatan Palet") + '</small><strong id="dz-c-sum-pal">~0.00 Pallets</strong></div>' +
              '</div>' +

              '<div class="dz-s10-field">' +
                '<label for="dz-c-notes">' + tx("7. RPF Schedule, Target Launch Month or Questions", "7. Rencana Jadwal RPF, Bulan Peluncuran, atau Catatan") + '</label>' +
                '<textarea id="dz-c-notes" rows="3" placeholder="' + tx("e.g., Requesting confidential DDP Jakarta Port Annex A price sheet, 3-month RPF schedule, or Bekasi Pet Expo co-marketing details...", "Contoh: Mohon daftar harga resmi DDP Jakarta, simulasi jadwal RPF 3 bulan, atau dukungan promosi toko...") + '"></textarea>' +
              '</div>' +

              '<pre class="dz-s10-brief-box" id="dz-c-brief-preview"></pre>' +

              '<div class="dz-s1-btn-row" style="margin-top:16px;">' +
                '<button type="button" class="dz-s1-btn-primary" id="dz-c-send-wa1" style="border:none;cursor:pointer;background:var(--dz-wa);">💬 ' + tx("Send to Main WhatsApp (081 394 411 002)", "Kirim ke WhatsApp Utama (081 394 411 002)") + '</button>' +
                '<button type="button" class="dz-s1-btn-primary" id="dz-c-send-mail" style="border:none;cursor:pointer;">✉ ' + tx("Send via Official Email", "Kirim via Email Resmi") + '</button>' +
                '<button type="button" class="dz-s1-btn-secondary" id="dz-c-send-wa2" style="cursor:pointer;">💬 WA 2 (' + WA_SUB_DISP + ')</button>' +
                '<button type="button" class="dz-s1-btn-secondary" id="dz-c-copy-btn" style="cursor:pointer;">📋 ' + tx("Copy Brief", "Salin Ringkasan") + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* COMPLETE B2B ECOSYSTEM VISUAL GALLERY ON CONTACT PAGE (IMAGES 02,03,04,05,06,07,09,10 -> ALL 10 PRESENT) */
      '<section class="dz-s1-sec is-white">' +
        '<div class="dz-s1-container">' +
          '<span class="dz-s1-eyebrow">' + tx("END-TO-END B2B FULFILLMENT &amp; CHANNEL SUPPORT", "DUKUNGAN PENUH RANTAI PASOK &amp; KANAL MITRA B2B") + '</span>' +
          '<h2 class="dz-s1-h2" style="max-width:32ch;">' +
            tx("What Every Verified PT. SISTAR Indonesia Partner Receives", "Dukungan Ekosistem bagi Setiap Mitra Resmi PT. SISTAR Indonesia") +
          '</h2>' +

          '<div class="dz-s10-gallery-strip">' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-02-petshop-70g-countertop-conversion.png" alt="70g Countertop Trial Conversion" loading="lazy"><div><strong>01 • 70g × 150 Trial Engine</strong><span>' + tx("Countertop single-serve palatability conversion boxes for pet shops.", "Karton sampel 70g pendorong konversi cepat di kasir pet shop.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-04-vet-clinic-clinical-nutrition-shelf.png" alt="Vet Clinic Clinical Dossiers" loading="lazy"><div><strong>02 • Clinical Vet Dossiers</strong><span>' + tx("Evidence-based urinary pH, patella &amp; digestibility counseling kits.", "Materi edukasi klinis kemih FLUTD, sendi patella &amp; daya cerna.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-06-salon-breeder-15kg-bulk-station.png" alt="15kg Air-Valve Breeder Bulk" loading="lazy"><div><strong>03 • 15.00 Kg Valve Bulk</strong><span>' + tx("Zero pin-hole one-way air-valve sacks for catteries, kennels &amp; spas.", "Sak 15,00 Kg berkatup satu arah tahan lembap untuk breeder &amp; salon.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-05-20ft-fcl-10pallet-container-dark.png" alt="20ft FCL 10-Pallet Economics" loading="lazy"><div><strong>04 • 10-Pallet 20ft FCL</strong><span>' + tx("Optimized 9 commercial + 1 full trial pallet container architecture.", "Muatan optimal 9 palet produk + 1 palet penuh sampel uji coba.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-03-fresh-batch-rpf-lipid-clock-dark.png" alt="3-Month Fresh-Batch RPF" loading="lazy"><div><strong>05 • 3-Mo Fresh-Batch RPF</strong><span>' + tx("Made-to-order Korean extrusion maximizing 18-month tropical shelf life.", "Produksi segar sesuai pesanan menjaga umur simpan 18 bulan.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-07-supply-guarantee-seal-vault-dark.png" alt="Factory Supply Guarantee and KFIA COA" loading="lazy"><div><strong>06 • Supply &amp; KFIA COA</strong><span>' + tx("Factory supply assurance, MAFRA health certs &amp; independent KFIA COAs.", "Jaminan pasokan pabrik, karantina MAFRA &amp; sertifikat uji KFIA.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-09-sistar-fair-ai-o2o-commerce-dark.png" alt="SISTAR Fair and AI O2O Commerce" loading="lazy"><div><strong>07 • SISTAR Fair &amp; AI O2O</strong><span>' + tx("Connected to SISTAR Fair rebates, sisMarket.id &amp; sisPet.id O2O traffic.", "Terhubung dengan program SISTAR Fair &amp; platform digital O2O.") + '</span></div></div>' +
            '<div class="dz-s10-mini-card"><img src="./storage/stage10/s10-10-six-region-indonesia-logistics-pano.png" alt="DDP Jakarta Port and 6 Regions" loading="lazy"><div><strong>08 • DDP Jakarta &amp; 6 Hubs</strong><span>' + tx("Official quota import into Jakarta Port serving 6 national territories.", "Impor resmi berkuota ke Pelabuhan Jakarta melayani 6 kawasan RI.") + '</span></div></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="dz-s1-heritage-divider">' +
        '<span class="dz-s1-heritage-pill">✦ ' +
          tx("ORIGINAL CONTACT &amp; INQUIRY ARCHIVE (EXISTING CONTENT PRESERVED BELOW)", "ARSIP ASLI HALAMAN KONTAK (TEKS &amp; ELEMEN ASLI TETAP UTUH DI BAWAH)") +
        '</span>' +
      '</div>';

    mainEl.insertBefore(wrap, mainEl.firstChild);

    /* Preset loader + Real-Time Pallet/Kg/Brief Calculator */
    var tierSel = document.getElementById("dz-c-tier");
    function applyPreset(mode) {
      var presets = {
        fcl20: {
          "CAT-FLUTD-32CP":  { drybox: 108, drysack: 90, drytrial: 22 },
          "DOG-SMALL-5MM":   { drybox: 54,  drysack: 30, drytrial: 8 },
          "DOG-ALL-7MM":     { drybox: 18,  drysack: 60, drytrial: 6 },
          "SOFT-TEAR-STAINS":{ softbox: 0,  softtrial: 0 },
          "SOFT-BRONCHI":    { softbox: 0,  softtrial: 0 }
        },
        half: {
          "CAT-FLUTD-32CP":  { drybox: 54, drysack: 40, drytrial: 6 },
          "DOG-SMALL-5MM":   { drybox: 24, drysack: 15, drytrial: 3 },
          "DOG-ALL-7MM":     { drybox: 10, drysack: 20, drytrial: 3 },
          "SOFT-TEAR-STAINS":{ softbox: 0, softtrial: 0 },
          "SOFT-BRONCHI":    { softbox: 0, softtrial: 0 }
        },
        starter: {
          "CAT-FLUTD-32CP":  { drybox: 6, drysack: 4, drytrial: 2 },
          "DOG-SMALL-5MM":   { drybox: 4, drysack: 2, drytrial: 1 },
          "DOG-ALL-7MM":     { drybox: 3, drysack: 4, drytrial: 1 },
          "SOFT-TEAR-STAINS":{ softbox: 2, softtrial: 1 },
          "SOFT-BRONCHI":    { softbox: 2, softtrial: 1 }
        }
      };
      var p = presets[mode];
      if (!p) return;
      wrap.querySelectorAll(".dz-s10-qty-in").forEach(function (inp) {
        var c = inp.getAttribute("data-code");
        var k = inp.getAttribute("data-kind");
        if (p[c] && typeof p[c][k] !== "undefined") inp.value = p[c][k];
      });
    }

    function computeBrief() {
      var totalCommUnits = 0;
      var totalTrialPcs  = 0;
      var totalKg        = 0.0;
      var totalPallets   = 0.0;
      var lines = [];

      SKU_ROWS.forEach(function (r) {
        var rowParts = [];
        wrap.querySelectorAll('.dz-s10-qty-in[data-code="' + r.code + '"]').forEach(function (inp) {
          var q = parseInt(inp.value, 10) || 0;
          if (q <= 0) return;
          var kind = inp.getAttribute("data-kind");
          if (kind === "drybox") {
            totalCommUnits += (q * 10);
            totalKg        += (q * 15.0);
            totalPallets   += (q / 36.0);
            rowParts.push(q + " boxes×1.5Kg (" + (q * 10) + " bags)");
          } else if (kind === "drysack") {
            totalCommUnits += q;
            totalKg        += (q * 15.0);
            totalPallets   += (q / 60.0);
            rowParts.push(q + " sacks×15Kg");
          } else if (kind === "drytrial") {
            totalTrialPcs  += (q * 150);
            totalKg        += (q * 10.5);
            totalPallets   += (q / 36.0);
            rowParts.push(q + " cartons×70g (" + (q * 150) + " trials)");
          } else if (kind === "softbox") {
            totalCommUnits += (q * 12);
            totalKg        += (q * 9.6);
            totalPallets   += (q / 36.0);
            rowParts.push(q + " cartons×800g (" + (q * 12) + " boxes)");
          } else if (kind === "softtrial") {
            totalTrialPcs  += (q * 200);
            totalKg        += (q * 8.0);
            totalPallets   += (q / 36.0);
            rowParts.push(q + " cartons×40g (" + (q * 200) + " soft trials)");
          }
        });
        if (rowParts.length) {
          lines.push("  - " + r.code + ": " + rowParts.join(" + "));
        }
      });

      document.getElementById("dz-c-sum-units").textContent  = totalCommUnits.toLocaleString() + (isId ? " Unit" : " Units");
      document.getElementById("dz-c-sum-trials").textContent = totalTrialPcs.toLocaleString() + " Pcs";
      document.getElementById("dz-c-sum-kg").textContent     = totalKg.toFixed(1) + " Kg";
      document.getElementById("dz-c-sum-pal").textContent    = "~" + totalPallets.toFixed(2) + (isId ? " Palet" : " Pallets");

      var pType = (document.getElementById("dz-c-type") || {}).value || "";
      var org   = ((document.getElementById("dz-c-org") || {}).value || "").trim() || "(To be provided)";
      var pic   = ((document.getElementById("dz-c-pic") || {}).value || "").trim() || "-";
      var reg   = (document.getElementById("dz-c-reg") || {}).value || "";
      var rep   = ((document.getElementById("dz-c-reply") || {}).value || "").trim() || "-";
      var notes = ((document.getElementById("dz-c-notes") || {}).value || "").trim();

      var brief =
        "[DAZZLE Indonesia B2B & RPF Inquiry — PT. SISTAR Indonesia]\n" +
        "• Partner Type : " + pType + "\n" +
        "• Organization : " + org + " (PIC: " + pic + ")\n" +
        "• Territory    : " + reg + "\n" +
        "• Reply Contact: " + rep + "\n" +
        "• Volume Summary: " + totalCommUnits.toLocaleString() + " commercial units + " + totalTrialPcs.toLocaleString() + " trial packs | " + totalKg.toFixed(1) + " Kg net (~" + totalPallets.toFixed(2) + " pallets)\n" +
        "• Selected SKUs:\n" + (lines.length ? lines.join("\n") : "  - Requesting full 5-formula B2B catalog & confidential Annex A price sheet") +
        (notes ? ("\n• Notes / RPF  : " + notes) : "");

      var prev = document.getElementById("dz-c-brief-preview");
      if (prev) prev.textContent = brief;
      return brief;
    }

    if (tierSel) {
      tierSel.addEventListener("change", function () {
        if (tierSel.value !== "custom") applyPreset(tierSel.value);
        computeBrief();
      });
    }

    wrap.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", computeBrief);
      el.addEventListener("change", computeBrief);
    });

    document.getElementById("dz-c-send-wa1").addEventListener("click", function () {
      window.open(waUrl(WA_MAIN_INTL, computeBrief()), "_blank");
    });
    document.getElementById("dz-c-send-wa2").addEventListener("click", function () {
      window.open(waUrl(WA_SUB_INTL, computeBrief()), "_blank");
    });
    document.getElementById("dz-c-send-mail").addEventListener("click", function () {
      var org = ((document.getElementById("dz-c-org") || {}).value || "").trim() || "Partner";
      var subj = "[DAZZLE Indonesia B2B & RPF Quotation Request] " + org;
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(computeBrief());
    });
    document.getElementById("dz-c-copy-btn").addEventListener("click", function () {
      var btn = this;
      var txt = computeBrief();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          btn.textContent = "✓ " + tx("Copied!", "Tersalin!");
          setTimeout(function () { btn.textContent = "📋 " + tx("Copy Brief", "Salin Ringkasan"); }, 2000);
        });
      }
    });

    computeBrief();
  }

  function bootStage10() {
    if (document.getElementById("dz-stage10-b2b") || document.getElementById("dz-stage10-contact")) return;
    var mainEl = document.querySelector("main") || document.getElementById("main") || document.getElementById("content");
    if (!mainEl) return;
    if (isContact) {
      renderSmartContact(mainEl);
    } else {
      renderB2bPartnership(mainEl);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootStage10);
  } else {
    bootStage10();
  }
})();