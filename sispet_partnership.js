/* ==========================================================================
   sispet.sistarcompany.com — Stage 6 B2B, Distribution, ODM & Dev Hub Engine
   Equally serves Commercial Sales/Procurement Partners & ODM/AI Dev Partners
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SISPET_CORP_DATA;
  var CORP = window.SISPET_CORP;
  if (!DATA || !CORP) return;

  var activeChannelIdx = 0;

  var COPY = {
    en: {
      heroKicker: "B2B COMMERCIAL, ODM & DEVELOPMENT PARTNERSHIP CENTER",
      heroTitle: "Built to Scale Together — <em>B2B Distribution, Volume Trading, ODM &amp; AI Pet-Tech</em>",
      heroDesc: "sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia operate systematic partnership models grounded in clear agreements, protected partner profitability, turnkey R&D/ODM manufacturing, and full-stack O2O sell-out enablement.",
      heroBtnPrograms: "Explore 6 Partnership Tracks",
      heroBtnOdm: "5-Step ODM & R&D Pipeline",
      heroBtnWa: "WhatsApp Desk: 081 394 411 002",

      progKicker: "01 • SIX B2B & DEVELOPMENT PARTNERSHIP PROGRAMS",
      progTitle: "Choose the Partnership Model Aligned with <em>Your Business Goals</em>",
      progDesc: "From high-tonnage container procurement and regional sub-distribution to zero-inventory digital reselling, private-label ODM, and grooming academy franchising.",
      programs: [
        {
          num: "TRACK 01 • DISTRIBUTION",
          badge: "VOLUME & TERRITORY",
          title: "Regional Sub-Distribution & AI Volume Deals",
          ideal: "Ideal for: Regional Wholesalers, Importers, Grocery & Hypermarket Chains",
          desc: "Secure territorial distribution rights across Indonesia's major commercial hubs (JKT, BDG, SMR, SBY, MDN, BLI, SLW) or global corridors with container/pallet/group-buy economics via sisMarket AI.",
          bullets: [
            "Tiered FCL container, mixed pallet & regional group-buy pricing",
            "Strict channel SRP discipline & customer grade (A/B/C/D) motivation rewards",
            "Rolling Purchasing Forecast (RPF) stock priority & dedicated CS/logistics"
          ],
          trackParam: "distribution"
        },
        {
          num: "TRACK 02 • TRI-CHANNEL RETAIL",
          badge: "SHOP • CLINIC • SALON",
          title: "Authorized Pet Shop, Vet Clinic & Salon Accounts",
          ideal: "Ideal for: Independent/Chain Pet Shops, Animal Hospitals & Grooming Salons",
          desc: "Elevate store differentiation and clinical trust with SISTAR's 8 specialized brands, 9 product categories, counter display kits, and map-based O2O customer booking.",
          bullets: [
            "70g trial master cartons & prescription sachets for rapid customer conversion",
            "VadeMecum counseling guides, POP racks & Therapeutic Grooming spa protocols",
            "Free sisCart O2O digital shopfront & WhatsApp customer order forwarding"
          ],
          trackParam: "trichannel"
        },
        {
          num: "TRACK 03 • ODM & R&D",
          badge: "PRIVATE LABEL • SISLAB",
          title: "Turnkey ODM / OEM Manufacturing & Co-Branding",
          ideal: "Ideal for: Retail Chains, Brand Founders, Veterinary Groups & Influencers",
          desc: "Leverage our 20-year Korean/regional manufacturing network and 2-year-old Pet Healthcare R&D Center (sisLab) to launch your own exclusive petfood, supplement, shampoo, or litter line.",
          bullets: [
            "Custom holistic, clinical, botanical, or Ayurvedic R&D formulations",
            "Packaging design, local repacking & end-to-end Regulatory Affairs (Team RA)",
            "HACCP/GMP mass production with COA & Export Health Certificate support"
          ],
          trackParam: "odm"
        },
        {
          num: "TRACK 04 • ASSET-LIGHT O2O",
          badge: "ZERO INVENTORY RISK",
          title: "Non-Stock Online Reseller & Celebrity Live Malls",
          ideal: "Ideal for: Online Resellers, Groomers, Content Creators & Celebrities",
          desc: "Start or expand a profitable pet commerce business without upfront inventory purchasing—powered by sisPet.id, sisMall.id, s-Quick fulfillment, and mall.sisTV.id video broadcasting.",
          bullets: [
            "Dropship & curated Smart-Buy bundles fulfilled directly by SISTAR logistics",
            "Co-branded influencer/celebrity video playlists & dedicated profit-share malls",
            "Weekly selected hot items, e-coupons & automated CRM re-visit campaigns"
          ],
          trackParam: "o2o"
        },
        {
          num: "TRACK 05 • ACADEMY & FRANCHISE",
          badge: "IRUKA BIZ • EDUSIS",
          title: "IruKa Grooming School, Certification & Franchise",
          ideal: "Ideal for: Academy Investors, Salon Entrepreneurs & Aspiring Groomers",
          desc: "Partner with IRUKA PetCare Group (iloveiruka.com) to operate certified grooming training programs, online/Zoom + offline academy modules (EduSis), and O2O salon/shop/vet franchises.",
          bullets: [
            "Standardized Korean/global grooming curriculum & professional certification",
            "Student toolkit supply (P.I.K.), graduate placement & salon startup packages",
            "Integrated Pet Hotel, Daycare & Pet Travel Indonesia service extensions"
          ],
          trackParam: "franchise"
        },
        {
          num: "TRACK 06 • GLOBAL & TECH DEV",
          badge: "AI • IOT • PRINCIPALS",
          title: "AI / Pet-Tech Co-Development & Global Principals",
          ideal: "Ideal for: Overseas Manufacturers (KR/US/JP/EU) & AI/IoT Tech Companies",
          desc: "We welcome global pet product manufacturers seeking an established 20-year Indonesian/regional importer-distributor, as well as AI, IoT hardware, and mobile app co-development partners.",
          bullets: [
            "Full Indonesia import licensing (RA), warehousing & nationwide B2B sales force",
            "3-year IT subsidiary ready for joint SaaS, mobile app & AI commerce integration",
            "Transparent principal reporting, exhibitions, veterinary seminars & KOL branding"
          ],
          trackParam: "techdev"
        }
      ],
      btnApplyTrack: "Apply for This Track →",
      btnChatWa: "💬 WhatsApp",

      triKicker: "02 • TRI-CHANNEL SPECIALIZATION PLAYBOOK",
      triTitle: "Tailored Growth Engines for <em>Pet Shops, Vet Clinics &amp; Pet Salons</em>",
      triDesc: "Click each channel below to examine how sisPet Inc. & PT. SISTAR Indonesia engineer higher basket size, repeat visits, and professional authority.",
      channels: [
        {
          tab: "🏪 Pet Shops & Modern Retail",
          badge: "HIGH TURNOVER & MARGIN PROTECTION",
          title: "Differentiated Shelf Blocking + 70g Trial-to-Loyalty Conversion",
          desc: "Move beyond low-margin price wars. We equip independent and chain pet shops with exclusive Korean & global brands (Dazzle 5mm Small Breed, Scarlett, Forever Young, N.B.S., Botanical Edition) backed by strict online price discipline.",
          boxes: [
            ["TRIAL ENGINE", "70g Sample Sachets", "Risk-free first taste converts picky indoor pets into loyal 1.50 Kg & 15.00 Kg buyers."],
            ["DISPLAY & POP", "Shop-in-Shop Kits", "Dedicated display racks, acrylic stands, shelf talkers, and staff sales notes."],
            ["SMART BUNDLING", "Story-Driven Combos", "High-margin food + nutrient + litter/hygiene Smart-Buy packages."],
            ["O2O TRAFFIC", "sisCart Map Listing", "Online local customers discover your shop on our map and order via WhatsApp."]
          ]
        },
        {
          tab: "🩺 Pet Clinics & Animal Hospitals",
          badge: "EVIDENCE-BASED CLINICAL & MEDIX SYNERGY",
          title: "Complete Veterinary Biologicals, POC Diagnostics & Vet-Corner Nutrition",
          desc: "Built in collaboration with SISTAR Medix (sistar-medix.sistarcompany.com) and our R&D Center. Support clinical outcomes while expanding your hospital's preventive and recovery nutrition revenue.",
          boxes: [
            ["COLD-CHAIN", "Validated Vaccines", "2°C–8°C safe vaccine delivery boxes and reliable scheduled clinic dispatch."],
            ["10-MIN SCREENING", "POC Diagnostics", "Rapid antigen/antibody test kits & compact analyzers for fast in-clinic triage."],
            ["CLINICAL NUTRITION", "Recovery & FLUTD Care", "Clinical Edition, prescription sachets, 3rd-Gen Synbiotics & feline urinary pH diets."],
            ["MEDICAL AUTHORITY", "VadeMecum & Seminars", "Technical dossiers, clinical trial collaboration, and veterinary KOL workshops."]
          ]
        },
        {
          tab: "✂️ Therapeutic Pet Salons & Spas",
          badge: "THERAPEUTIC GROOMING = R&D + COUNSELING",
          title: "Elevating Groomers into Certified Skin, Coat & Wellness Specialists",
          desc: "Our signature 'Therapeutic Grooming' framework pairs standardized R&D spa protocols (Ayurvedic Therapy & Botanical Edition) with pet-owner counseling—creating healthier pets, happier owners, and higher salon profits.",
          boxes: [
            ["RE-VISIT MODEL", "Name-Tag Spa Bottles", " dedicating personalized Ayurvedic shampoo bottles per pet locks in repeat bookings."],
            ["COUNTER ADD-ONS", "Tear-Stain & Bronchi Soft", "Groomers naturally recommend Dazzle 2nd-Gen Soft functional diets at checkout."],
            ["ACADEMY PIPELINE", "IruKa School & EduSis", "Continuous groomer skill upgrading, certification, and pro P.I.K. equipment supply."],
            ["DIGITAL BOOKING", "sisCart Salon CRM", "Automated grooming appointment requests & re-visit reminders via WhatsApp."]
          ]
        }
      ],

      odmKicker: "03 • TURNKEY ODM / OEM MANUFACTURING & SISLAB R&D",
      odmTitle: "5-Step Private-Label &amp; Co-Brand Creation Pipeline",
      odmDesc: "Backed by 20 years of ODM manufacturing heritage and our dedicated R&D Center launched 2 years ago, we turn your brand concept into shelf-ready, fully compliant products.",
      odmSteps: [
        ["STEP 01", "Market & 4P Strategy", "Channel positioning, target margin architecture, and SKU specification design."],
        ["STEP 02", "sisLab R&D Formulation", "Custom clinical, super-premium, botanical, or Ayurvedic recipe & palatability testing."],
        ["STEP 03", "Packaging & Team RA", "Matte/zipper/NO AIR-HOLE packaging design, KFIA COA, MAFRA Health Cert & import registration."],
        ["STEP 04", "HACCP / GMP Production", "Scalable manufacturing in Korea & regional plants plus flexible local repacking options."],
        ["STEP 05", "AI Trading & Sell-Out", "Optional B2B distribution via sisMarket.id and live video launch on mall.sisTV.id."]
      ],

      arsKicker: "04 • COMMERCIAL SELL-OUT ARSENAL",
      arsTitle: "Systematic Field, Marketing &amp; Logistics Execution",
      arsDesc: "Every authorized partner benefits from SISTAR's structured commercial operations—combining field teams, promotional toolkits, and disciplined supply chain management.",
      arsCols: [
        {
          tag: "PACKAGING & LOGISTICS",
          title: "Channel-Ready Packaging & Safe Delivery",
          items: [
            "Trial & giveaway sample packs (70g sachets) & prescription inner-bags",
            "Hermetic NO AIR-HOLE tropical bags & local repacking configurations",
            "Insulated Safe Vaccine Delivery Boxes for cold-chain integrity",
            "Dedicated Team CS managing forecasting, procurement & timely dispatch"
          ]
        },
        {
          tag: "MERCHANDISING & TRAINING",
          title: "Counter POPs, VadeMecum & Staff Education",
          items: [
            "Shop-in-shop selling booths, rack displays, acrylic stands & banners",
            "Technical VadeMecum manuals, sales folders & PTC complaint protocols",
            "Short/long promotional video clips & product storytelling assets",
            "Online/Zoom product training (EduSis) & regional veterinary/salon seminars"
          ]
        },
        {
          tag: "MOTIVATION & PROMO ENGINE",
          title: "Partner Incentives & Traffic Campaigns",
          items: [
            "Graded B2B partner programs (Target Qty, RPF incentives & tailored terms)",
            "Periodic, thematic & exhibition campaigns (Suppliers Fairs & Launching Events)",
            "Partner motivation rewards including SPG support, cashback & Korea/Bali trips",
            "Influencer & celebrity live-shopping traffic routed to partner channels"
          ]
        }
      ]
    },

    id: {
      heroKicker: "PUSAT KEMITRAAN KOMERSIAL B2B, MANUFAKTUR ODM & PENGEMBANGAN",
      heroTitle: "Tumbuh Bersama Secara Terukur — <em>Distribusi B2B, Volume AI, ODM &amp; Pet-Tech</em>",
      heroDesc: "sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia menjalankan sistem kemitraan berbasis perjanjian jelas, perlindungan margin mitra, fasilitas R&D/ODM siap pakai, serta dukungan pemasaran O2O menyeluruh.",
      heroBtnPrograms: "Lihat 6 Jalur Kemitraan",
      heroBtnOdm: "5 Tahap Pabrikasi ODM & R&D",
      heroBtnWa: "WhatsApp B2B: 081 394 411 002",

      progKicker: "01 • ENAM PROGRAM KEMITRAAN B2B & PENGEMBANGAN",
      progTitle: "Pilih Skema Kemitraan Sesuai <em>Fokus Bisnis Anda</em>",
      progDesc: "Mulai dari pengadaan skala kontainer dan sub-distribusi wilayah hingga reseller online tanpa stok, pembuatan merek sendiri (ODM), dan waralaba akademi grooming.",
      programs: [
        {
          num: "JALUR 01 • DISTRIBUSI",
          badge: "VOLUME & WILAYAH",
          title: "Sub-Distributor Regional & AI Volume Deal",
          ideal: "Cocok untuk: Grosir Wilayah, Importir, Jaringan Supermarket & Hypermarket",
          desc: "Bangun distribusi resmi di kota-kota utama Indonesia (JKT, BDG, SMR, SBY, MDN, BLI, SLW) maupun pasar regional dengan efisiensi harga kontainer/palet/group-buy melalui sisMarket AI.",
          bullets: [
            "Skema harga berjenjang FCL kontainer, palet campuran & group-buy wilayah",
            "Disiplin harga SRP ketat & program apresiasi mitra berjenjang (Grade A/B/C/D)",
            "Prioritas stok Rolling Purchasing Forecast (RPF) & tim CS/logistik khusus"
          ],
          trackParam: "distribution"
        },
        {
          num: "JALUR 02 • RITEL 3-KANAL",
          badge: "SHOP • CLINIC • SALON",
          title: "Kemitraan Resmi Pet Shop, Klinik Hewan & Salon",
          ideal: "Cocok untuk: Pet Shop Independen/Jaringan, Rumah Sakit Hewan & Salon Grooming",
          desc: "Tingkatkan daya saing toko dan kepercayaan klinis melalui 8 brand spesialis SISTAR, 9 kategori produk, perangkat display kasir, dan sistem booking pelanggan O2O.",
          bullets: [
            "Karton sampel 70g & sachet resep untuk mempercepat konversi pembeli baru",
            "Buku panduan staf VadeMecum, rak POP & protokol spa Therapeutic Grooming",
            "Halaman profil toko/booking digital sisCart di peta & notifikasi order via WA"
          ],
          trackParam: "trichannel"
        },
        {
          num: "JALUR 03 • ODM & R&D",
          badge: "PRIVATE LABEL • SISLAB",
          title: "Manufaktur ODM / OEM & Pengembangan Brand",
          ideal: "Cocok untuk: Jaringan Ritel, Pemilik Brand, Grup Klinik & Selebritas",
          desc: "Manfaatkan jaringan pabrik Korea/regional 20 tahun dan Pusat R&D Kesehatan Hewan kami (sisLab) untuk meluncurkan merek pakan, suplemen, sampo, atau pasir kucing eksklusif Anda.",
          bullets: [
            "Formulasi khusus holistik, klinis, botani, maupun Ayurveda di laboratorium R&D",
            "Desain kemasan, opsi repacking lokal & pengurusan izin regulasi penuh (Team RA)",
            "Produksi standar HACCP/GMP lengkap dengan dokumen COA & Sertifikat Kesehatan"
          ],
          trackParam: "odm"
        },
        {
          num: "JALUR 04 • O2O TANPA STOK",
          badge: "MODAL RINGAN • ZERO STOCK",
          title: "Reseller Online Tanpa Stok & Live Mall Selebritas",
          ideal: "Cocok untuk: Reseller Online, Groomer, Kreator Konten & Influencer",
          desc: "Kembangkan bisnis pet care tanpa harus membeli stok besar di awal—didukung ekosistem sisPet.id, sisMall.id, pengiriman cepat s-Quick, dan live commerce mall.sisTV.id.",
          bullets: [
            "Sistem dropship & paket bundling Smart-Buy dikirim langsung oleh logistik SISTAR",
            "Kolaborasi video promosi selebritas & toko bagi-hasil di mall.sisTV.id",
            "Produk tren mingguan (Weekly Selected), e-kupon & program CRM pelanggan"
          ],
          trackParam: "o2o"
        },
        {
          num: "JALUR 05 • AKADEMI & WARALABA",
          badge: "IRUKA BIZ • EDUSIS",
          title: "Sekolah Grooming IruKa, Sertifikasi & Waralaba",
          ideal: "Cocok untuk: Investor Pendidikan, Pengusaha Salon & Calon Groomer Pro",
          desc: "Bermitra dengan IRUKA PetCare Group (iloveiruka.com) untuk menyelenggarakan kursus grooming bersertifikat, platform e-learning/Zoom EduSis, serta waralaba Shop/Salon/Vet Corner.",
          bullets: [
            "Kurikulum standar Korea/internasional & program sertifikasi groomer resmi",
            "Suplai peralatan siswa (P.I.K.), penyaluran lulusan & paket buka salon baru",
            "Integrasi layanan bernilai tambah: Pet Hotel, Daycare & Pet Travel Indonesia"
          ],
          trackParam: "franchise"
        },
        {
          num: "JALUR 06 • GLOBAL & AI DEV",
          badge: "AI • IOT • PRINSIPAL",
          title: "Kolaborasi AI / Pet-Tech & Prinsipal Luar Negeri",
          ideal: "Cocok untuk: Pabrik Global (KR/US/JP/EU) & Perusahaan Teknologi AI/IoT",
          desc: "Kami membuka pintu bagi produsen produk hewan global yang membutuhkan importir-distributor berpengalaman 20 tahun di Indonesia, serta mitra pengembangan aplikasi/IoT/AI.",
          bullets: [
            "Pengurusan registrasi impor (RA), pergudangan & tim penjualan B2B nasional",
            "Perusahaan IT internal (3 tahun) siap berkolaborasi di SaaS, aplikasi & AI",
            "Laporan pemasaran transparan, pameran nasional, seminar dokter hewan & KOL"
          ],
          trackParam: "techdev"
        }
      ],
      btnApplyTrack: "Daftar Jalur Ini →",
      btnChatWa: "💬 WhatsApp",

      triKicker: "02 • STRATEGI KHUSUS 3-KANAL UTAMA",
      triTitle: "Mesin Pertumbuhan Omzet untuk <em>Pet Shop, Klinik Hewan &amp; Salon</em>",
      triDesc: "Klik masing-masing kanal di bawah ini untuk melihat bagaimana sisPet Inc. & PT. SISTAR Indonesia meningkatkan nilai transaksi, kunjungan ulang, dan kepercayaan pelanggan Anda.",
      channels: [
        {
          tab: "🏪 Pet Shop & Ritel Modern",
          badge: "PERPUTARAN CEPAT & PROTEKSI MARGIN",
          title: "Diferensiasi Rak Premium + Konversi Cepat Sampel 70g",
          desc: "Hindari perang diskon produk massal. Kami melengkapi Pet Shop dengan portofolio brand Korea & global (Dazzle 5mm Small Breed, Scarlett, Forever Young, N.B.S., Botanical) dengan disiplin harga pasar yang ketat.",
          boxes: [
            ["MESIN SAMPEL", "Sachet Trial 70g", "Uji rasa bebas risiko yang langsung mengubah hewan pemilih menjadi pembeli 1.50 Kg & 15 Kg."],
            ["DISPLAY & POP", "Paket Shop-in-Shop", "Dukungan rak display, stand akrilik, banner, dan catatan penjualan staf kasir."],
            ["SMART BUNDLING", "Paket Kombo Bernilai", "Bundling pakan + vitamin + pasir/kebersihan untuk menaikkan nilai belanja."],
            ["TRAFIK O2O", "Peta Toko sisCart", "Pelanggan online sekitar menemukan toko Anda di peta kami dan memesan via WA."]
          ]
        },
        {
          tab: "🩺 Klinik & Rumah Sakit Hewan",
          badge: "NUTRISI KLINIS & SINERGI SISTAR MEDIX",
          title: "Suplai Terpadu Vaksin Cold-Chain, Rapid Diagnostik & Vet Corner",
          desc: "Dikembangkan bersama divisi SISTAR Medix (sistar-medix.sistarcompany.com) dan Pusat R&D kami untuk mendukung keberhasilan medis sekaligus memperluas pendapatan nutrisi preventif klinik.",
          boxes: [
            ["RANTAI DINGIN", "Vaksin Tervalidasi", "Pengiriman menggunakan Safe Vaccine Box bersuhu stabil 2°C–8°C ke klinik resmi."],
            ["SKRINING 10 MENIT", "Diagnostik Cepat POC", "Rapid test antigen/antibodi & alat analisis kompak untuk diagnosa cepat di tempat."],
            ["NUTRISI PEMULIHAN", "Diet Klinis & FLUTD", "Clinical Edition, sachet resep, Sinbiotik Gen-3 & kontrol pH kemih kucing."],
            ["DUKUNGAN MEDIS", "VadeMecum & Seminar", "Dokumen klinis lengkap, uji coba produk, dan dukungan seminar asosiasi dokter hewan."]
          ]
        },
        {
          tab: "✂️ Salon Grooming Terapeutik & Spa",
          badge: "THERAPEUTIC GROOMING = R&D + KONSELING",
          title: "Mengangkat Groomer Menjadi Spesialis Kesehatan Kulit & Estetika",
          desc: "Konsep 'Therapeutic Grooming' kami memadukan protokol spa R&D terstandar (Ayurvedic Therapy & Botanical Edition) dengan komunikasi konseling—hewan lebih sehat, pemilik hemat biaya, dan omzet salon naik.",
          boxes: [
            ["KUNJUNGAN ULANG", "Botol Spa Nama Hewan", "Sistem botol sampo terapi khusus bernama hewan mengunci loyalitas pelanggan salon."],
            ["PENJUALAN KASIR", "Soft Food Mata & Napas", "Groomer sangat mudah merekomendasikan Dazzle Soft Tear Stains usai merapikan wajah anjing."],
            ["SDM TERAMPIL", "IruKa School & EduSis", "Pelatihan peningkatan skill groomer, sertifikasi resmi, dan suplai alat pro P.I.K."],
            ["BOOKING DIGITAL", "CRM Salon sisCart", "Penerimaan jadwal booking grooming & pengingat kunjungan ulang otomatis via WA."]
          ]
        }
      ],

      odmKicker: "03 • MANUFAKTUR ODM / OEM & PUSAT R&D SISLAB",
      odmTitle: "5 Tahap Pembuatan Brand Sendiri (Private-Label &amp; Co-Brand)",
      odmDesc: "Didukung pengalaman manufaktur ODM selama 20 tahun dan Pusat R&D yang diluncurkan 2 tahun lalu, kami mewujudkan konsep produk Anda menjadi SKU siap jual berizin lengkap.",
      odmSteps: [
        ["TAHAP 01", "Riset Pasar & 4P", "Penentuan segmen kanal, struktur margin sehat, dan spesifikasi konsep SKU."],
        ["TAHAP 02", "Formulasi R&D sisLab", "Riset resep klinis, super-premium, botani, atau Ayurveda beserta uji kelezatan."],
        ["TAHAP 03", "Kemasan & Tim RA", "Desain kemasan kedap NO AIR-HOLE, uji lab COA, Sertifikat Kesehatan & registrasi impor."],
        ["TAHAP 04", "Produksi HACCP / GMP", "Produksi massal terstandar di pabrik Korea/regional serta opsi repacking lokal."],
        ["TAHAP 05", "AI Trading & Promosi", "Opsi distribusi grosir di sisMarket.id dan peluncuran video di mall.sisTV.id."]
      ],

      arsKicker: "04 • PERANGKAT DUKUNGAN PENJUALAN MITRA (SELL-OUT ARSENAL)",
      arsTitle: "Eksekusi Lapangan, Materi Promosi &amp; Logistik Terintegrasi",
      arsDesc: "Setiap mitra resmi didukung penuh oleh operasional komersial SISTAR—memadukan kunjungan tim lapangan terjadwal, perangkat promosi, dan kepastian rantai pasok.",
      arsCols: [
        {
          tag: "KEMASAN & LOGISTIK",
          title: "Inovasi Kemasan & Pengiriman Aman",
          items: [
            "Kemasan sampel/trial (sachet 70g) & kemasan dalam khusus resep klinik",
            "Teknologi segel kedap udara NO AIR-HOLE & fleksibilitas repacking lokal",
            "Boks berinsulasi khusus (Safe Vaccine Delivery Box) untuk produk rantai dingin",
            "Tim CS & SCM khusus yang menjaga jadwal pengadaan dan ketepatan pengiriman"
          ]
        },
        {
          tag: "MERCHANDISING & EDUKASI",
          title: "POP Kasir, VadeMecum & Pelatihan Staf",
          items: [
            "Booth Shop-in-Shop, rak display toko, stand akrilik, stiker & banner promosi",
            "Buku teknis VadeMecum, folder sales & prosedur penanganan keluhan teknis (PTC)",
            "Materi klip video promosi pendek/panjang & konten edukasi media sosial",
            "Pelatihan staf via Zoom/e-Learning (EduSis) serta seminar klinik & salon"
          ]
        },
        {
          tag: "PROGRAM MOTIVASI & PROMO",
          title: "Insentif Mitra & Kampanye Trafik Pelanggan",
          items: [
            "Program kemitraan berjenjang (Target Kuantitas, insentif RPF & penyesuaian termin)",
            "Promo tematik berkala, Suppliers Fair, pameran nasional & acara peluncuran",
            "Apresiasi mitra berprestasi: dukungan SPG, cashback hingga perjalanan Korea/Bali",
            "Dukungan promosi influencer & selebritas di sisTV yang diarahkan ke mitra"
          ]
        }
      ]
    }
  };

  function renderChannelPanel(lang, c) {
    var ch = c.channels[activeChannelIdx] || c.channels[0];
    var boxesHtml = ch.boxes.map(function (b) {
      return '<div class="s6-ch-box"><small>' + b[0] + '</small><strong>' + b[1] + '</strong><span>' + b[2] + '</span></div>';
    }).join("");

    var waMsg = (lang === "id"
      ? "Halo sisPet Inc. / PT. SISTAR Indonesia, saya ingin menanyakan paket kemitraan khusus kanal: "
      : "Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to inquire about the tailored channel partnership for: ") + ch.tab;

    return (
      '<div>' +
        '<span class="corp-kicker is-orange">' + ch.badge + '</span>' +
        '<h3 style="font-size:clamp(21px,2.3vw,28px);font-weight:800;color:var(--corp-navy);margin:6px 0 12px;">' + ch.title + '</h3>' +
        '<p style="font-size:14.5px;color:var(--corp-muted);line-height:1.68;margin:0 0 22px 0;">' + ch.desc + '</p>' +
        '<div class="corp-btn-row" style="margin-top:0;">' +
          '<a class="corp-btn corp-btn-wa" href="' + CORP.waLink(waMsg) + '" target="_blank" rel="noopener">💬 ' + (lang === "id" ? "Konsultasi Paket Kanal Ini" : "Consult Channel Specialist") + '</a>' +
          '<a class="corp-btn corp-btn-outline" href="./contact.html?track=trichannel">' + (lang === "id" ? "Isi Formulir Mitra →" : "Open Application Form →") + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="s6-ch-pillars">' + boxesHtml + '</div>'
    );
  }

  function renderPage() {
    var root = document.getElementById("corp-partnership-app");
    if (!root) return;

    var lang = CORP.getLang();
    var c = COPY[lang] || COPY.en;

    var progCardsHtml = c.programs.map(function (p) {
      var bullets = p.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("");
      var waMsg = (lang === "id"
        ? "Halo sisPet Inc. / PT. SISTAR Indonesia, saya tertarik mengajukan kemitraan untuk jalur: "
        : "Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to apply for partnership under: ") + p.title;

      return (
        '<article class="s6-prog-card">' +
          '<div>' +
            '<div class="s6-prog-top">' +
              '<span class="s6-prog-num">' + p.num + '</span>' +
              '<span class="corp-chip">' + p.badge + '</span>' +
            '</div>' +
            '<h3>' + p.title + '</h3>' +
            '<div class="s6-prog-ideal">' + p.ideal + '</div>' +
            '<p style="font-size:13.8px;color:var(--corp-muted);line-height:1.62;margin:0 0 14px 0;">' + p.desc + '</p>' +
            '<ul class="corp-bullet-list">' + bullets + '</ul>' +
          '</div>' +
          '<div class="corp-card-footer">' +
            '<a href="./contact.html?track=' + p.trackParam + '">' + c.btnApplyTrack + '</a>' +
            '<a href="' + CORP.waLink(waMsg) + '" target="_blank" rel="noopener" style="color:var(--corp-wa);">' + c.btnChatWa + '</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var chTabsHtml = c.channels.map(function (ch, idx) {
      return '<button type="button" class="s6-ch-tab' + (idx === activeChannelIdx ? " is-active" : "") + '" data-ch-idx="' + idx + '">' + ch.tab + '</button>';
    }).join("");

    var odmStepsHtml = c.odmSteps.map(function (st) {
      return (
        '<div class="s6-odm-step">' +
          '<small>' + st[0] + '</small>' +
          '<h4>' + st[1] + '</h4>' +
          '<p>' + st[2] + '</p>' +
        '</div>'
      );
    }).join("");

    var arsColsHtml = c.arsCols.map(function (col, idx) {
      var lis = col.items.map(function (it) { return '<li>' + it + '</li>'; }).join("");
      return (
        '<div class="s6-arsenal-card' + (idx === 1 ? " is-orange" : "") + '">' +
          '<span class="corp-chip is-highlight">' + col.tag + '</span>' +
          '<h3>' + col.title + '</h3>' +
          '<ul class="corp-bullet-list" style="margin-bottom:0;">' + lis + '</ul>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* 1. HERO */
      '<section class="corp-hero corp-dark-surface">' +
        '<div class="corp-container">' +
          '<div class="corp-hero-grid">' +
            '<div>' +
              '<span class="corp-kicker-dark">✦ ' + c.heroKicker + '</span>' +
              '<h1>' + c.heroTitle + '</h1>' +
              '<p>' + c.heroDesc + '</p>' +
              '<div class="corp-btn-row">' +
                '<a class="corp-btn corp-btn-primary" href="#programs">' + c.heroBtnPrograms + ' →</a>' +
                '<a class="corp-btn corp-btn-glass" href="#odm-pipeline">' + c.heroBtnOdm + '</a>' +
                '<a class="corp-btn corp-btn-wa" href="' + CORP.waLink("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to discuss a B2B / ODM partnership.") + '" target="_blank" rel="noopener">💬 ' + c.heroBtnWa + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="corp-dual-panel">' +
              '<img class="s6-diagram-img" src="/storage/corp/part-tri-channel-ecosystem.svg" alt="sisPet B2B & Development Ecosystem">' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. 6 PARTNERSHIP PROGRAMS */
      '<section id="programs" class="corp-section">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker is-orange">' + c.progKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.progTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.progDesc + '</p>' +
          '</div>' +
          '<div class="corp-grid-3">' + progCardsHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* 3. TRI-CHANNEL SPECIALIZATION PLAYBOOK (SHOP / CLINIC / SALON) */
      '<section class="corp-section is-alt">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker">' + c.triKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.triTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.triDesc + '</p>' +
          '</div>' +
          '<div class="s6-channel-tabs" role="tablist">' + chTabsHtml + '</div>' +
          '<div class="s6-ch-panel" id="s6-channel-panel-box">' + renderChannelPanel(lang, c) + '</div>' +
        '</div>' +
      '</section>' +

      /* 4. 5-STEP ODM MANUFACTURING & SISLAB R&D PIPELINE (DARK HIGH-CONTRAST) */
      '<section id="odm-pipeline" class="corp-section is-dark corp-dark-surface">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker-dark">✦ ' + c.odmKicker + '</span>' +
            '<h2 class="corp-sec-title" style="color:#FFFFFF !important;">' + c.odmTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.odmDesc + '</p>' +
          '</div>' +
          '<img class="s6-diagram-img" src="/storage/corp/part-odm-rnd-pipeline.svg" alt="5-Step ODM and R&D Pipeline" loading="lazy">' +
          '<div class="s6-odm-steps">' + odmStepsHtml + '</div>' +
          '<div class="corp-btn-row" style="margin-top:28px;">' +
            '<a class="corp-btn corp-btn-primary" href="./contact.html?track=odm">' + (lang === "id" ? "Mulai Proyek ODM / Private Label →" : "Start an ODM / Private-Label Project →") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + CORP.waLink("Hello sisPet Inc. / PT. SISTAR Indonesia, I would like to consult with sisLab R&D regarding ODM product manufacturing.") + '" target="_blank" rel="noopener">💬 ' + (lang === "id" ? "Chat Tim R&D & ODM (081 394 411 002)" : "Chat with R&D & ODM Desk (081 394 411 002)") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 5. COMMERCIAL SELL-OUT ARSENAL */
      '<section class="corp-section is-white">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker is-orange">' + c.arsKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.arsTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.arsDesc + '</p>' +
          '</div>' +
          '<div class="corp-grid-3">' + arsColsHtml + '</div>' +
        '</div>' +
      '</section>';

    document.querySelectorAll("[data-ch-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeChannelIdx = parseInt(btn.getAttribute("data-ch-idx"), 10) || 0;
        document.querySelectorAll("[data-ch-idx]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var box = document.getElementById("s6-channel-panel-box");
        if (box) box.innerHTML = renderChannelPanel(lang, c);
      });
    });
  }

  CORP.onLangChange(function () {
    renderPage();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderPage);
  } else {
    renderPage();
  }
})();