(function () {
  "use strict";
  window.SISPET_CORP_DATA = {
    meta: {
      topIdentity: "sisPet Inc., *sc- sistar company",
      shortName: "SISPET Inc.",
      indonesiaEntity: "PT. SISTAR Indonesia",
      whatsappDisplay: "081 394 411 002",
      whatsappIntl: "6281394411002",
      email: "sispet@sistarcompany.com",
      domains: {
        sispet: "https://sispet.sistarcompany.com",
        sistar: "https://sistarcompany.com",
        ptSistar: "https://sistarcompany.com/pt-sistar-indonesia/",
        medix: "https://sistar-medix.sistarcompany.com",
        dazzle: "./dazzle/index.html",
        caKorea: "./ca-korea/index.html",
        sistarFair: "https://proposal.sistarcompany.com/sistar-fair/",
        sistarFair3Card: "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card"
      }
    },

    /* ======================================================================
       DEDICATED LIVE SUB-PORTALS: CONTEXTUAL DEEP-LINK ARCHITECTURE
       Connects sispet.sistarcompany.com/dazzle & sispet.sistarcompany.com/ca-korea
       ====================================================================== */
    livePortals: {
      dazzle: {
        domainLabel: "sispet.sistarcompany.com/dazzle",
        homeHref: "./dazzle/index.html",
        catalogHref: "./dazzle/shop.html",
        b2bHref: "./dazzle/b2b-partnership.html",
        mfgHref: "./dazzle/manufacturing-ingredients.html",
        contactHref: "./dazzle/contact-us.html",
        photo: "./storage/photos/brand-dazzle-photo.jpg",
        crest: "./storage/corp/brand-dazzle.svg",
        kickerEn: "KOREAN SUPER-PREMIUM CLINICAL & RETAIL",
        kickerId: "NUTRISI SUPER-PREMIUM KLINIS & RITEL KOREA",
        titleEn: "DAZZLE Pet Nutrition Portal",
        titleId: "Portal Nutrisi DAZZLE Korea",
        descEn: "Manufactured at SAJO DONGAONE's 70-year HACCP facility in Korea and imported by PT. SISTAR Indonesia. Tailored for specialty pet shops, vet clinics, and therapeutic grooming salons with Small Breed 5mm micro-kibble, 3rd-Gen Synbiotics, Feline FLUTD care, 2nd-Gen Functional Soft diets, and 70g×150 trial sell-out boxes.",
        descId: "Diproduksi di fasilitas HACCP SAJO DONGAONE Korea (70+ tahun) dan diimpor resmi oleh PT. SISTAR Indonesia. Dirancang bagi pet shop premium, klinik hewan, dan salon grooming dengan kibble mikro 5mm Small Breed, Sinbiotik Gen-3, pencegah FLUTD kucing, Soft Food Fungsional Gen-2, serta boks sampel 70g×150.",
        deepLinks: [
          { en: "Small Breed 5mm Dog", id: "Anjing Ras Kecil 5mm", href: "./dazzle/product__dazzle-small-breed-dog-food.html" },
          { en: "All-Stage Lamb & Rice", id: "Anjing All-Stage 7mm", href: "./dazzle/product__dazzle-lamb-rice-dog-food.html" },
          { en: "Cat Chicken & Salmon (FLUTD)", id: "Kucing FLUTD & Hairball", href: "./dazzle/product__dry-food-cat-dazzle-all-life-stages.html" },
          { en: "2nd-Gen Soft (Tear/Bronchi)", id: "Soft Food Gen-2 (Mata/Napas)", href: "./dazzle/product-category__soft-food-gen-2.html" },
          { en: "SAJO HACCP Plant & Specs", id: "Pabrik SAJO HACCP & Bahan", href: "./dazzle/manufacturing-ingredients.html" },
          { en: "DAZZLE B2B Program", id: "Program B2B DAZZLE", href: "./dazzle/b2b-partnership.html" }
        ]
      },
      caKorea: {
        domainLabel: "sispet.sistarcompany.com/ca-korea",
        homeHref: "./ca-korea/index.html",
        catalogHref: "./ca-korea/shop.html",
        b2bHref: "./ca-korea/b2b-partnership.html",
        mfgHref: "./ca-korea/manufacturing-quality.html",
        contactHref: "./ca-korea/contact-us.html",
        photo: "./storage/photos/brand-cakorea-photo.jpg",
        crest: "./storage/corp/brand-cakorea.svg",
        kickerEn: "28 KOREAN SKUS • GRAIN-FREE TO 20KG BULK",
        kickerId: "28 SKU ASLI KOREA • GRAIN-FREE HINGGA BULK 20KG",
        titleEn: "CA KOREA Full-Spectrum B2B Portal",
        titleId: "Portal B2B Lengkap CA KOREA (28 SKU)",
        descEn: "28 Korean canine, feline, and functional snack SKUs imported & distributed by PT. SISTAR Indonesia. Covers Newell Hydrolyzed Grain-Free retail packs (2kg–6kg), high-velocity New Blue Cat (7kg/15kg/20kg), Friend & Tom daily lines, Pro Kennel performance sacks, and Newell 10-Variety Pet Snacks under a Zero Public Price B2B margin policy.",
        descId: "28 SKU pakan anjing, kucing, dan camilan fungsional asli Korea yang didistribusikan oleh PT. SISTAR Indonesia. Mencakup Newell Grain-Free (2kg–6kg), best-seller New Blue Cat (7kg/15kg/20kg), seri harian Friend & Tom, kemasan besar Pro Kennel, serta 10 varian Newell Pet Snack dengan kebijakan proteksi margin B2B tanpa harga publik.",
        deepLinks: [
          { en: "All 28 SKUs Master Catalog", id: "Katalog Utama 28 SKU", href: "./ca-korea/shop.html" },
          { en: "Dog Nutrition (20 SKUs)", id: "Nutrisi Anjing (20 SKU)", href: "./ca-korea/category-dog.html" },
          { en: "Cat & New Blue Cat (7–20kg)", id: "Kucing & New Blue Cat (7 SKU)", href: "./ca-korea/category-cat.html" },
          { en: "Newell Pet Snacks (10-in-1)", id: "Camilan Newell (10 Varian)", href: "./ca-korea/category-treats.html" },
          { en: "Korean Mfg & Quality QC", id: "Standar Manufaktur Korea", href: "./ca-korea/manufacturing-quality.html" },
          { en: "CA KOREA B2B Partnership", id: "Kemitraan B2B CA KOREA", href: "./ca-korea/b2b-partnership.html" }
        ]
      },
      channelMatrix: [
        {
          chEn: "Veterinary Clinics & Vet Corners",
          chId: "Klinik Hewan & Vet Corner",
          focusEn: "Urinary pH/FLUTD protection, hypoallergenic hydrolyzed digestion & tear/airway care",
          focusId: "Perlindungan pH kemih/FLUTD, pencernaan hipoalergenik & perawatan mata/pernapasan",
          dazzleLink: { en: "DAZZLE Cat FLUTD & Soft Gen-2 ↗", id: "DAZZLE FLUTD & Soft Gen-2 ↗", href: "./dazzle/product__dry-food-cat-dazzle-all-life-stages.html" },
          caLink: { en: "Newell Hydrolyzed Grain-Free (2kg/6kg) ↗", id: "Newell Grain-Free (2kg/6kg) ↗", href: "./ca-korea/product__newell-grainfree-cat.html" }
        },
        {
          chEn: "Specialty & General Pet Shops",
          chId: "Pet Shop Modern & Ritel Umum",
          focusEn: "High-repeat retail zipper bags (1.5kg–10kg), 70g trial conversion & pegboard treats",
          focusId: "Kemasan ritel berputaran cepat (1.5kg–10kg), konversi sampel 70g & rak camilan",
          dazzleLink: { en: "DAZZLE 5mm Small Breed & 70g×150 ↗", id: "DAZZLE 5mm & Sampel 70g×150 ↗", href: "./dazzle/product__dazzle-small-breed-dog-food.html" },
          caLink: { en: "Friend 10kg, New Blue Cat 7kg & Snacks ↗", id: "Friend 10kg, New Blue Cat 7kg & Camilan ↗", href: "./ca-korea/shop.html" }
        },
        {
          chEn: "Therapeutic Grooming Salons",
          chId: "Salon Grooming Terapeutik & Spa",
          focusEn: "Checkout counter functional tear-stain nutrition & grooming reward snack add-ons",
          focusId: "Penjualan tambahan kasir untuk perawatan noda air mata & camilan hadiah grooming",
          dazzleLink: { en: "DAZZLE Soft Tear-Stain Formula ↗", id: "DAZZLE Soft Tear-Stain (Mata) ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html" },
          caLink: { en: "Newell 10-Variety Pet Snacks ↗", id: "10 Varian Newell Pet Snack ↗", href: "./ca-korea/product__newell-pet-snack-10.html" }
        },
        {
          chEn: "Regional Wholesalers, Catteries & Kennels",
          chId: "Grosir Provinsi, Cattery & Breeder Kennel",
          focusEn: "High-tonnage 15kg–20kg commercial sacks, container/pallet volume deals & protected margins",
          focusId: "Karung komersial 15kg–20kg, volume kontainer/palet & proteksi margin grosir",
          dazzleLink: { en: "DAZZLE 15kg Breeder & B2B Terms ↗", id: "DAZZLE Bulk 15kg & Program B2B ↗", href: "./dazzle/b2b-partnership.html" },
          caLink: { en: "New Blue Cat 20kg & Pro Kennel Bulk ↗", id: "New Blue Cat 20kg & Pro Kennel ↗", href: "./ca-korea/product__new-blue-cat-20kg.html" }
        }
      ]
    },

    b2bProposals: {
      fairUrl: "https://proposal.sistarcompany.com/sistar-fair/",
      fair3CardUrl: "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card",
      fairCards: [
        {
          no: "FAIR CARD 01 • IMMEDIATE MARGIN SURGE",
          metric: "Up to 50%+",
          metricSubEn: "Effective Partner Value",
          metricSubId: "Total Nilai Keuntungan Mitra",
          featured: true,
          titleEn: "SISTAR Fair Special Appreciation Offer",
          titleId: "Paket Apresiasi Khusus SISTAR Fair",
          descEn: "Designed to deliver strong cash-flow & retail margins for priority partner slots—combining base reseller margin, special fair stacked discount, and high-SRP free goods across DAZZLE, CA KOREA, and SISTAR lines.",
          descId: "Dirancang untuk memberikan arus kas cepat & margin ritel optimal bagi slot mitra prioritas—menggabungkan diskon dasar, diskon tambahan Fair, dan bonus produk gratis untuk lini DAZZLE, CA KOREA, dan SISTAR.",
          bulletsEn: [
            "Stacked Reseller + Special Fair Promo Discount + High-Velocity Free Goods",
            "Applicable across DAZZLE Super-Premium & CA KOREA 28-SKU assortments",
            "Priority allocation for limited partner slots (#1–#10 per territory)"
          ],
          bulletsId: [
            "Kombinasi Diskon Reseller + Diskon Ekstra Fair + Produk Gratis (Free Goods)",
            "Berlaku untuk kurasi produk DAZZLE Super-Premium & 28 SKU CA KOREA",
            "Alokasi prioritas terbatas (Slot Mitra #1–#10 per wilayah)"
          ],
          offerCode: "SISTAR Fair Card 01 — Max Margin & Free-Goods Offer"
        },
        {
          no: "FAIR CARD 02 • RPF CASHBACK & TERRITORY",
          metric: "5% – 10%",
          metricSubEn: "Monthly RPF Cashback",
          metricSubId: "Cashback Bulanan RPF",
          featured: false,
          titleEn: "Volume-Wise & Rolling Forecast (RPF) Deal",
          titleId: "Kontrak Volume & Rolling Forecast (RPF)",
          descEn: "Commit to a 3–6 month Rolling Purchasing Forecast (ideal for DAZZLE 1.5kg/15kg & CA KOREA New Blue Cat 7kg–20kg replenishment) to unlock monthly cashback rebates and free scheduled deliveries.",
          descId: "Komitmen Rolling Purchasing Forecast 3–6 bulan (ideal untuk stok rutin DAZZLE & CA KOREA New Blue Cat 7kg–20kg) untuk membuka cashback bulanan dan pengiriman terjadwal gratis.",
          bulletsEn: [
            "5%–10% monthly RPF cashback rebate + Purchase-Mileage points",
            "Free regular Zone / Day Delivery & 30-day credit track for verified repeat accounts",
            "Territorial Exclusivity option with SISTAR online orders routed to partner shops"
          ],
          bulletsId: [
            "Cashback RPF bulanan 5%–10% + poin Purchase-Mileage (Trip Korea/Bali)",
            "Gratis pengiriman rutin terjadwal & jalur kredit 30 hari bagi mitra terverifikasi",
            "Opsi eksklusivitas wilayah dengan limpahan pesanan online ke toko mitra"
          ],
          offerCode: "SISTAR Fair Card 02 — Volume-Wise & RPF Cashback Deal"
        },
        {
          no: "FAIR CARD 03 • STOCK EXCHANGE & 2X INCOME",
          metric: "6-Mo Shield",
          metricSubEn: "Buy-Back & Exchange Policy",
          metricSubId: "Program Tukar Stok 6 Bulan",
          featured: false,
          titleEn: "6-Month Buy-Back & Zero-Cost Double Income",
          titleId: "Program Tukar Stok 6 Bulan & Double Income",
          descEn: "Reduce slow-moving inventory pressure through structured 6-month return/exchange terms, alongside asset-light SOD non-inventory and salon/school dual-income models.",
          descId: "Kurangi risiko stok lambat terjual melalui ketentuan tukar/buy-back 6 bulan terstruktur, ditambah model bisnis tanpa stok (SOD) & penghasilan ganda salon.",
          bulletsEn: [
            "6-Month Structured Buy-Back & Product Exchange across core SKUs",
            "Zero-Cost Double Income upgrade for Pet Salons, Clinics & Schools",
            "SISTAR SOD (Non-Inventory Dropship / Affiliate / mall.sisTV.id) option"
          ],
          bulletsId: [
            "Program Buy-Back / Tukar Produk 6 Bulan sesuai ketentuan kemitraan",
            "Upgrade Zero-Cost Double Income untuk Salon Grooming, Klinik & Akademi",
            "Opsi bisnis tanpa stok SISTAR SOD & kolaborasi live mall.sisTV.id"
          ],
          offerCode: "SISTAR Fair Card 03 — 6-Mo Buy-Back & Zero-Cost Double Income"
        }
      ],

      simTiers: [
        {
          code: "TIER 01 • FAIR STARTER SLOT",
          nameEn: "SISTAR Fair Priority Reseller",
          nameId: "Mitra Prioritas SISTAR Fair",
          headlineEn: "Fast-Start High-Margin Trial + Free Goods Pack (Ideal for Independent Shops, Clinics & Salons)",
          headlineId: "Paket Mulai Cepat Margin Tinggi + Bonus Produk Gratis (Ideal untuk Pet Shop, Klinik & Salon)",
          descEn: "Start with a curated assortment of DAZZLE (1.5kg + 70g trial sachets + Soft Gen-2) and CA KOREA (Newell Grain-Free + 10-Variety Pet Snacks) backed by 6-month stock exchange protection.",
          descId: "Mulai dengan kurasi produk DAZZLE (1.5kg + sampel 70g + Soft Gen-2) dan CA KOREA (Newell Grain-Free + 10 Varian Camilan) lengkap dengan perlindungan tukar stok 6 bulan.",
          perksEn: [
            ["FINANCIAL MARGIN", "Stacked Fair Discount + High-SRP Free Goods (Up to ~50%+ Effective Value)"],
            ["STOCK PROTECTION", "6-Month Product Exchange / Buy-Back + 70g Pos-of-Sale Trial Sachets"],
            ["FEATURED PORTALS", "Full Access to DAZZLE (/dazzle) & CA KOREA (/ca-korea) Retail SKUs"],
            ["PAYMENT BONUS", "Additional Cash/COD Advantage + 2nd-Order Continuity Coupon"]
          ],
          perksId: [
            ["MARGIN FINANSIAL", "Diskon Berlapis Fair + Bonus Barang Gratis (Hingga ~50%+ Nilai Efektif)"],
            ["PERLINDUNGAN STOK", "Tukar Produk / Buy-Back 6 Bulan + Sachet Sampel Pelanggan 70g"],
            ["AKSES PORTAL AKTIF", "Akses Penuh Katalog Ritel DAZZLE (/dazzle) & CA KOREA (/ca-korea)"],
            ["BONUS PEMBAYARAN", "Keuntungan Ekstra COD/Tunai + Voucher Diskon Repeat Order ke-2"]
          ]
        },
        {
          code: "TIER 02 • GROWTH RPF PARTNER",
          nameEn: "Rolling Forecast (RPF) & Zone Dealer",
          nameId: "Mitra Rolling Forecast (RPF) & Zona",
          headlineEn: "Monthly 5%–10% Cashback Rebate + Free Regular Delivery + Co-Branding Funds",
          headlineId: "Cashback Bulanan 5%–10% + Pengiriman Rutin Gratis + Dana Dukungan Promosi",
          descEn: "Designed for active multi-SKU stores, veterinary hospitals, and regional wholesalers scheduling monthly replenishment across DAZZLE, CA KOREA New Blue Cat / Friend, and clinical lines.",
          descId: "Dirancang bagi toko aktif, rumah sakit hewan, dan grosir yang menjadwalkan pembelian rutin bulanan untuk lini DAZZLE, CA KOREA New Blue Cat / Friend, dan produk klinis.",
          perksEn: [
            ["MONTHLY CASHBACK", "5% to 10% RPF Monthly Rebate + Tier II Membership Upgrade"],
            ["LOGISTICS SAVING", "Complimentary Regular Zone / Day Delivery on Scheduled Forecasts"],
            ["FINANCE FLEXIBILITY", "30-Day Credit Facility Track (for verified repeat accounts)"],
            ["MILEAGE & PROMO", "Business Support Funds, SPG Deployment & Korea/Bali Trip Mileage"]
          ],
          perksId: [
            ["CASHBACK BULANAN", "Rebate RPF 5% hingga 10% Setiap Bulan + Status Membership Tier II"],
            ["HEMAT LOGISTIK", "Gratis Pengiriman Rutin Terjadwal (Zone / Day Delivery)"],
            ["FLEKSIBILITAS TERMIN", "Jalur Fasilitas Kredit 30 Hari untuk Mitra Rutin Terverifikasi"],
            ["POIN & PROMOSI", "Dana Promosi Lokal, Dukungan SPG & Poin Mileage Trip Korea/Bali"]
          ]
        },
        {
          code: "TIER 03 • VIP VOLUME & TERRITORY",
          nameEn: "VIP sisMarket Territorial Distributor",
          nameId: "Distributor Eksklusif Wilayah (VIP sisMarket)",
          headlineEn: "Container / Pallet Volume Economics + Territorial Exclusivity + Online Order Routing",
          headlineId: "Skema Volume Kontainer/Palet + Hak Eksklusif Wilayah + Limpahan Order Online",
          descEn: "Built for provincial wholesalers and major chains ordering mixed pallets or containers of CA KOREA (New Blue Cat 15kg/20kg, Pro Kennel, Friend) and DAZZLE (1.5kg/15kg).",
          descId: "Dirancang bagi distributor provinsi & jaringan besar dengan skala palet/kontainer untuk CA KOREA (New Blue Cat 15kg/20kg, Pro Kennel, Friend) dan DAZZLE (1.5kg/15kg).",
          perksEn: [
            ["LANDMARK VOLUME DEAL", "High-Volume Container/Pallet Structure + Zero Public SRP Protection"],
            ["TERRITORY SHIELD", "Exclusive Territory Rights + Local SISTAR Online Orders Routed to You"],
            ["EXECUTIVE REWARDS", "VIP Korea Factory Tour (SAJO / CA KOREA) & Overseas Trip Mileage"],
            ["DEDICATED FORCE", "Dedicated Field Promo Agents, Shop-in-Shop Booths & Custom ODM"]
          ],
          perksId: [
            ["SKEMA VOLUME BESAR", "Struktur Harga Kontainer/Palet + Proteksi Tanpa Harga Publik (Zero SRP)"],
            ["EKSKLUSIVITAS WILAYAH", "Hak Wilayah Eksklusif + Limpahan Order Online SISTAR di Area Anda"],
            ["APRESIASI VIP", "Undangan Tur Pabrik Korea (SAJO / CA KOREA) & Wisata Luar Negeri"],
            ["TIM KHUSUS", "Dukungan Tim Promosi Lapangan, Booth Shop-in-Shop & Opsi ODM"]
          ]
        },
        {
          code: "TIER 04 • SOD & 2X INCOME",
          nameEn: "Zero-Cost Double Income & SOD Partner",
          nameId: "Mitra Zero-Cost Double Income & Tanpa Stok",
          headlineEn: "Build Revenue Without Upfront Inventory Burden — Salons, Schools, Resellers & Creators",
          headlineId: "Bangun Penghasilan Ganda Tanpa Beban Stok Awal — Salon, Sekolah, Reseller & Kreator",
          descEn: "Turn your grooming salon, vet clinic, online community, or influencer channel into a dual-income engine backed by SISTAR fulfillment and academic licensing.",
          descId: "Ubah salon grooming, klinik, komunitas online, atau kanal media sosial Anda menjadi mesin penghasilan ganda dengan dukungan logistik & akademi SISTAR.",
          perksEn: [
            ["NON-INVENTORY (SOD)", "Dropship, Affiliate & Celeb Co-Branded Malls (mall.sisTV.id / sisPet.id)"],
            ["SALON/SCHOOL UPGRADE", "Zero-Cost Franchise Upgrade + IruKa Grooming Licensing Courses"],
            ["REFERRAL BONUSES", "Direct Cash / Credit Rewards for Introducing New Wholesale Accounts"],
            ["IT & CRM SUITE", "Ready-to-Use Zoho / sisCart Order Dashboard & Automated Fulfillment"]
          ],
          perksId: [
            ["TANPA STOK (SOD)", "Dropship, Afiliasi & Live Mall Selebritas (mall.sisTV.id / sisPet.id)"],
            ["UPGRADE SALON/SEKOLAH", "Upgrade Waralaba Tanpa Biaya + Sertifikasi Sekolah Grooming IruKa"],
            ["KOMISI REFERENSI", "Bonus Tunai / Kredit Saat Mereferensikan Mitra Grosir Baru"],
            ["SISTEM IT & CRM", "Dashboard Order Digital sisCart / Zoho & Pengiriman oleh SISTAR"]
          ]
        }
      ],

      motivationGears: [
        { num: "GEAR 01", icon: "💰", en: "Up to 50%+ Stacked Value & Cashback", id: "Nilai Margin ~50%+ & Cashback RPF", descEn: "Volume-wise tiers, SISTAR Fair free-goods bundles, COD/advance discounts, and 5%–10% monthly RPF cashback.", descId: "Diskon volume berjenjang, paket produk gratis SISTAR Fair, diskon COD/tunai, serta cashback RPF 5%–10%/bulan." },
        { num: "GEAR 02", icon: "🛡️", en: "6-Month Buy-Back & Exchange Shield", id: "Program Buy-Back & Tukar Stok 6 Bulan", descEn: "Structured 6-month return or exchange terms on slow-moving items to keep partner working capital healthy.", descId: "Ketentuan tukar atau buy-back stok 6 bulan terstruktur agar perputaran modal mitra tetap sehat." },
        { num: "GEAR 03", icon: "🗺️", en: "Territory Exclusivity + O2O Order Routing", id: "Eksklusivitas Wilayah + Limpahan Order Online", descEn: "Exclusive regional dealers receive online customer orders placed on SISTAR platforms within their territory.", descId: "Mitra eksklusif wilayah menerima limpahan pesanan konsumen online dari platform SISTAR di area mereka." },
        { num: "GEAR 04", icon: "🚚", en: "Free Zone & Day Delivery on RPF", id: "Gratis Pengiriman Rutin & Day Delivery", descEn: "Complimentary regular delivery on scheduled rolling forecasts plus metropolitan Day-Delivery logistics.", descId: "Gratis ongkos kirim untuk jadwal pengiriman rutin (RPF) serta dukungan pengiriman cepat Day-Delivery." },
        { num: "GEAR 05", icon: "✈️", en: "Mileage Points → Korea Factory & Bali Trips", id: "Poin Mileage → Tur Pabrik Korea & Trip Bali", descEn: "Accumulate Purchase-Mileage redeemable for cash-back, gifts, Korean factory tours, and overseas trips.", descId: "Kumpulkan poin mileage untuk hadiah, cashback, tur pabrik Korea, hingga perjalanan Bali/luar negeri." },
        { num: "GEAR 06", icon: "🏪", en: "Zero-Cost Double Income & SOD Non-Stock", id: "Zero-Cost Double Income & Bisnis Tanpa Stok", descEn: "Franchise/salon upgrade models and SISTAR SOD non-inventory online reselling.", descId: "Program upgrade salon/waralaba serta bisnis reseller tanpa stok awal (SISTAR SOD)." },
        { num: "GEAR 07", icon: "🎯", en: "Field SPG Forces, 70g Trials & Biz Funds", id: "Tim SPG, Sampel 70g & Dana Promosi", descEn: "Dedicated promo agents, DAZZLE 70g trial cartons, Shop-in-Shop racks, and co-branding marketing funds.", descId: "Dukungan tim SPG lapangan, sampel DAZZLE 70g, rak display Shop-in-Shop, dan dana promosi bersama." },
        { num: "GEAR 08", icon: "🤝", en: "Customer Referral Cash & Digital CRM", id: "Bonus Referensi Mitra & Aplikasi Order CRM", descEn: "Earn direct cash/credit rewards for referring B2B buyers, managed via our Zoho/sisCart portal.", descId: "Dapatkan bonus tunai/kredit saat mereferensikan mitra B2B baru melalui dashboard CRM kami." }
      ]
    },

    kpis: [
      { num: "20+ YRS", en: "Beloved in Pet Healthcare", id: "Dedikasi Kesehatan Hewan", subEn: "Distribution • ODM • Nationwide Network", subId: "Distribusi • ODM • Jaringan Nasional" },
      { num: "UP TO 50%+", en: "Partner Value & 6-Mo Exchange", id: "Nilai Mitra & Tukar Stok 6 Bln", subEn: "SISTAR Fair 3-Card Win-Win Proposals", subId: "Paket Penawaran Win-Win SISTAR Fair" },
      { num: "9 BRANDS", en: "SISTAR Core Brand Portfolio", id: "9 Brand Unggulan SISTAR", subEn: "Live Portals: /dazzle & /ca-korea (28 SKUs)", subId: "Portal Aktif: /dazzle & /ca-korea (28 SKU)" },
      { num: "AI + R&D", en: "IT Corp (3Y) & AI R&D (2Y)", id: "Perusahaan IT (3Th) & R&D AI (2Th)", subEn: "Volume-Wise AI Trading & ODM Mfg.", subId: "AI Volume Trading & Manufaktur ODM" }
    ],

    brands: [
      {
        id: "scarlett", photo: "./storage/photos/brand-scarlett-photo.jpg", name: "Scarlett the Cat", seg: "nutrition", img: "./storage/corp/brand-scarlett.svg",
        channels: ["Pet Shop", "Online Retail", "Cattery"],
        badgeEn: "FELINE CULINARY NUTRITION", badgeId: "NUTRISI KULINER KUCING",
        tagEn: "Where Every Meal is Magic — Nutrition for a Noble Spirit.", tagId: "Keajaiban Nutrisi di Setiap Sajian untuk Kucing Anggun.",
        descEn: "Powered by SISTAR's Nutri Balance System, Scarlett transforms human-grade salmon, clean poultry, and antioxidant berries into grain-free holistic recipes for feline urinary wellness and coat glow.",
        descId: "Didukung Nutri Balance System SISTAR, Scarlett memadukan salmon human-grade, ayam pilihan, dan buah beri antioksidan menjadi resep grain-free untuk kesehatan kemih dan kilau bulu kucing.",
        featEn: ["Human-grade protein & Omega-3/6 glow complex", "Urinary pH & hairball digestive balance", "Matte beige & deep scarlet luxury retail packaging"],
        featId: ["Protein berkualitas tinggi & kompleks Omega-3/6", "Keseimbangan pH saluran kemih & kontrol hairball", "Kemasan mewah untuk rak pet shop modern"],
        href: "./brands.html#scarlett"
      },
      {
        id: "forever-young", photo: "./storage/photos/brand-foreveryoung-photo.jpg", name: "Forever Young Dog", seg: "nutrition", img: "./storage/corp/brand-forever-young.svg",
        channels: ["Pet Shop", "Vet Clinic", "Breeder"],
        badgeEn: "CANINE LONGEVITY & VITALITY", badgeId: "VITALITAS & UMUR PANJANG ANJING",
        tagEn: "Active Longevity, Cellular Vitality & Lifelong Mobility.", tagId: "Vitalitas Seluler, Mobilitas Sendi & Kesehatan Jangka Panjang.",
        descEn: "Modeled on leading US canine longevity nutrition standards, Forever Young Dog delivers joint cartilage protection, heart endurance, and cellular antioxidants—backed by Forever Young LifetimeCare Services.",
        descId: "Mengacu pada standar nutrisi umur panjang anjing terkemuka di AS, Forever Young Dog melindungi tulang rawan sendi, kesehatan jantung, dan daya tahan antioksidan di setiap usia.",
        featEn: ["Joint patella/cartilage & lean muscle matrix", "Forever Young LifetimeCare VIP partner campaign", "High-repeat daily wellness SKU for B2B retailers"],
        featId: ["Matriks pelindung sendi & pemeliharaan otot aktif", "Kampanye resmi Forever Young LifetimeCare Services", "Tingkat pembelian ulang bulanan tinggi di toko"],
        href: "./brands.html#forever-young"
      },
      {
        id: "nbs", photo: "./storage/photos/brand-nbs-photo.jpg", name: "N.B.S. (Nutri Balance System)", seg: "clinical", img: "./storage/corp/brand-nbs.svg",
        channels: ["Pet Shop", "Vet Clinic", "Distributor"],
        badgeEn: "SCIENTIFIC FORMULATION ENGINE", badgeId: "SISTEM FORMULASI NUTRISI ILMIAH",
        tagEn: "The Science Behind Their Vibrant Life.", tagId: "Sains Presisi di Balik Kehidupan Hewan yang Prima.",
        descEn: "SISTAR's core nutritional science platform calibrating essential amino acids, chelated minerals, vitamins, and 3rd-gen microbiome synbiotics for multi-species daily diets and ODM lines.",
        descId: "Fondasi sains nutrisi inti SISTAR yang mengkalibrasi asam amino esensial, mineral khelat, vitamin, dan sinbiotik generasi ke-3 untuk distribusi B2B dan pengembangan ODM.",
        featEn: ["Precision amino-acid & 1:1 mineral calibration", "3rd-generation digestive microbiome support", "Scalable core architecture for Volume AI & ODM"],
        featId: ["Kalibrasi presisi asam amino & mineral seimbang", "Dukungan mikrobioma pencernaan generasi ke-3", "Basis formulasi terukur untuk grosir B2B & ODM"],
        href: "./brands.html#nbs"
      },
      {
        id: "botanical", photo: "./storage/photos/brand-botanical-photo.jpg", name: "Botanical Edition", seg: "wellness", img: "./storage/corp/brand-botanical.svg",
        channels: ["Pet Shop", "Pet Salon", "Lifestyle Mall"],
        badgeEn: "CLEAN PHYTONUTRIENT & HERBAL CARE", badgeId: "PERAWATAN BOTANI & HERBAL MURNI",
        tagEn: "Pure Plant-Derived Wellness for Sensitive Companions.", tagId: "Kebaikan Ekstrak Tumbuhan Murni untuk Kulit Sensitif.",
        descEn: "Plant-forward nutrition, hypoallergenic botanical shampoos, coat mists, and gentle daily hygiene essentials crafted without harsh sulfates, parabens, or synthetic dyes.",
        descId: "Rangkaian nutrisi nabati, sampo botani hipoalergenik, mist bulu, dan produk kebersihan harian yang lembut tanpa sulfat keras, paraben, maupun pewarna sintetis.",
        featEn: ["Chamomile, Oat & Centella soothing phyto-extracts", "Free from harsh sulfates, parabens or artificial dyes", "Cross-category synergy across food, bath & hygiene"],
        featId: ["Ekstrak tumbuhan menenangkan kulit & bulu", "Bebas bahan kimia keras & nyaman untuk pemakaian rutin", "Margin ritel sehat untuk Pet Shop & Salon"],
        href: "./brands.html#botanical"
      },
      {
        id: "clinical", photo: "./storage/photos/brand-clinical-photo.jpg", name: "Clinical Edition", seg: "clinical", img: "./storage/corp/brand-clinical.svg",
        channels: ["Vet Clinic", "Animal Hospital", "Vet Corner"],
        badgeEn: "VETERINARY EXCLUSIVE & RECOVERY", badgeId: "KHUSUS KLINIK HEWAN & PEMULIHAN",
        tagEn: "Evidence-Based Clinical Support for Veterinary Practice.", tagId: "Solusi Nutrisi & Perawatan Klinis Berbasis Bukti Veteriner.",
        descEn: "Developed with SISTAR R&D and veterinary healthcare standards—supplying targeted renal, urinary/FLUTD, GI recovery, dermatology washes, and diagnostic-linked clinic protocols.",
        descId: "Dikembangkan bersama Pusat R&D SISTAR untuk menyuplai nutrisi pemulihan, dukungan ginjal/kemih/pencernaan, sampo medis dermatologi, dan protokol khusus klinik hewan.",
        featEn: ["Urinary, renal, gastrointestinal & dermal focus", "Protected professional Vet Clinic & Vet Corner channel", "Synergy with SISTAR Vaccines, Diagnostics & Medix"],
        featId: ["Fokus pemulihan klinis, kemih, cerna & kulit", "Jalur distribusi terlindungi khusus dokter hewan", "Terintegrasi dengan Vaksin, Diagnostik & SISTAR Medix"],
        href: "./brands.html#clinical"
      },
      {
        id: "ayurvedic", photo: "./storage/photos/brand-ayurvedic-photo.jpg", name: "Ayurvedic Therapy", seg: "wellness", img: "./storage/corp/brand-ayurvedic.svg",
        channels: ["Pet Salon", "Pet Spa", "Vet Derm"],
        badgeEn: "HOLISTIC SPA & DERMAL THERAPY", badgeId: "TERAPI SPA HOLISTIK & KULIT",
        tagEn: "Ancient Herbal Balance Meets Therapeutic Pet Grooming.", tagId: "Warisan Herbal Ayurveda untuk Grooming Terapeutik Profesional.",
        descEn: "Transforms ordinary pet bathing into high-margin Therapeutic Grooming using neem, turmeric, ashwagandha, and calming botanicals—available in salon gallons and pet name-tag loyalty bottles.",
        descId: "Mengubah layanan mandi biasa menjadi Therapeutic Grooming bernilai tinggi dengan neem, kunyit, dan ashwagandha—tersedia dalam galon salon & botol membership bernama hewan.",
        featEn: ["Standardized Therapeutic Grooming spa protocols", "Salon back-bar gallons + name-tag re-visit bottles", "Eligible for Zero-Cost Double Income Salon Upgrade"],
        featId: ["Dilengkapi protokol standar Therapeutic Grooming", "Program botol bernama hewan pendorong kunjungan ulang", "Mendukung program Zero-Cost Double Income Salon"],
        href: "./brands.html#ayurvedic"
      },
      {
        id: "iruka", photo: "./storage/photos/brand-iruka-photo.jpg", name: "IruKa is Back", seg: "ecosystem", img: "./storage/corp/brand-iruka.svg",
        channels: ["Pet Salon", "Pet Shop", "Grooming School", "Franchise"],
        badgeEn: "FLAGSHIP ECOSYSTEM • P.I.K. HERITAGE", badgeId: "EKOSISTEM IKONIK • IRUKA PETCARE",
        tagEn: "The Beloved PetCare Icon Returns — Products, Academy, Salon & Travel.", tagId: "Kembalinya Ikon PetCare — Produk, Akademi, Salon & Travel.",
        descEn: "Reviving IRUKA PetCare Group (ILoveIruka.com & P.I.K. Product of Iruka Korea): professional salon tools, general pet living goods, Grooming School certification (EduSis), O2O franchises, and Pet Travel.",
        descId: "Melanjutkan kiprah IRUKA PetCare Group (ILoveIruka.com & P.I.K. Korea): peralatan salon, produk pet living, Sekolah Grooming bersertifikat (EduSis), waralaba O2O, dan Pet Travel.",
        featEn: ["IruKa Grooming School & EduSis license certification", "Zero-Cost Double Income Franchise & sisCart CRM", "P.I.K. grooming equipment, general living & Pet Travel"],
        featId: ["Kurikulum Sekolah Grooming & sertifikasi resmi", "Waralaba Zero-Cost Double Income & CRM sisCart", "Peralatan salon P.I.K., kebutuhan harian & Pet Travel"],
        href: "./brands.html#iruka"
      },
      {
        id: "dazzle", photo: "./storage/photos/brand-dazzle-photo.jpg", name: "Dazzle", seg: "nutrition", img: "./storage/corp/brand-dazzle.svg",
        channels: ["Pet Shop", "Vet Clinic", "Pet Salon", "Sub-Distributor"],
        badgeEn: "KOREAN SUPER-PREMIUM • LIVE PORTAL", badgeId: "SUPER-PREMIUM KOREA • PORTAL AKTIF",
        tagEn: "Beyond Science, It's DAZZLE — Pork-Free Korean Super-Premium.", tagId: "Nutrisi Super-Premium Korea Bebas Babi (Pork-Free) & Sinbiotik Gen-3.",
        descEn: "Manufactured at SAJO DONGAONE's 70-year HACCP plant in Korea and imported by PT. SISTAR Indonesia. Features Small Breed 5mm micro-kibble, 99.15% animal oil, FLUTD care, 2nd-Gen Functional Soft diets, and 70g×150 B2B trial cartons.",
        descId: "Diproduksi di pabrik HACCP SAJO DONGAONE Korea (70+ thn) dan diimpor resmi oleh PT. SISTAR Indonesia. Unggul dengan kibble 5mm Small Breed, 99,15% minyak hewani, cegah FLUTD, Soft Food Gen-2 & sampel 70g×150.",
        featEn: ["SAJO DONGAONE HACCP • MAFRA Health Cert • KFIA COA", "Pork-Free formulation & NO AIR-HOLE tropical barrier bags", "1.50 Kg, 15.00 Kg & 70g×150EA (10.50 Kg) B2B SKUs"],
        featId: ["Sertifikasi SAJO HACCP, Karantina MAFRA & Lab COA", "Formulasi Pork-Free & kemasan kedap udara NO AIR-HOLE", "SKU B2B 1.50 Kg, 15.00 Kg & Karton Sampel 70g×150"],
        quickLinks: [
          { en: "Small Breed 5mm ↗", id: "Small Breed 5mm ↗", href: "./dazzle/product__dazzle-small-breed-dog-food.html" },
          { en: "Cat FLUTD Formula ↗", id: "Formula Kucing FLUTD ↗", href: "./dazzle/product__dry-food-cat-dazzle-all-life-stages.html" },
          { en: "2nd-Gen Soft Food ↗", id: "Soft Food Gen-2 ↗", href: "./dazzle/product-category__soft-food-gen-2.html" },
          { en: "SAJO HACCP Plant ↗", id: "Pabrik SAJO HACCP ↗", href: "./dazzle/manufacturing-ingredients.html" }
        ],
        href: "./dazzle/index.html"
      },
      {
        id: "ca-korea", photo: "./storage/photos/brand-cakorea-photo.jpg", name: "CA KOREA", seg: "nutrition", img: "./storage/corp/brand-cakorea.svg",
        channels: ["Pet Shop", "Cattery & Kennel", "Sub-Distributor", "Vet Corner"],
        badgeEn: "KOREAN 28-SKU PORTFOLIO • LIVE PORTAL", badgeId: "PORTOFOLIO 28 SKU KOREA • PORTAL AKTIF",
        tagEn: "Complete Korean Pet Nutrition — From Newell Grain-Free to 20kg Pro Kennel Scale.", tagId: "Nutrisi Hewan Korea Lengkap — Dari Newell Grain-Free hingga Bulk 20kg Profesional.",
        descEn: "28 Korean canine, feline, and functional treat SKUs imported & distributed by PT. SISTAR Indonesia—spanning Newell Hydrolyzed Grain-Free retail flagships to high-turnover New Blue Cat (7kg–20kg), Friend, Tom, and Pro Kennel bulk lines under Zero Public Price B2B margin protection.",
        descId: "28 SKU nutrisi anjing, kucing, dan camilan fungsional asli Korea yang diimpor & didistribusikan oleh PT. SISTAR Indonesia—mulai dari Newell Grain-Free Super-Premium hingga New Blue Cat (7kg–20kg), Friend, Tom, dan lini Pro Kennel dengan kebijakan proteksi margin B2B tanpa harga publik.",
        featEn: ["28 Korean SKUs: 20 Dog • 7 Cat • Newell 10-Variety Pet Snacks", "Newell Hydrolyzed Grain-Free (2kg–6kg) & New Blue Cat / Pro Bulk (7kg–20kg)", "Zero Public Price (Zero SRP) policy protecting B2B wholesale margins"],
        featId: ["28 SKU Asli Korea: 20 Anjing • 7 Kucing • 10 Varian Camilan Newell", "Newell Grain-Free Super-Premium (2kg–6kg) & New Blue Cat / Bulk (7kg–20kg)", "Kebijakan Tanpa Harga Publik (Zero SRP) untuk menjaga margin grosir mitra B2B"],
        quickLinks: [
          { en: "28-SKU Master Catalog ↗", id: "Katalog 28 SKU ↗", href: "./ca-korea/shop.html" },
          { en: "Dog Nutrition (20) ↗", id: "Pakan Anjing (20) ↗", href: "./ca-korea/category-dog.html" },
          { en: "New Blue Cat (7–20kg) ↗", id: "New Blue Cat (7–20kg) ↗", href: "./ca-korea/category-cat.html" },
          { en: "Newell Snacks (10) ↗", id: "Camilan Newell (10) ↗", href: "./ca-korea/category-treats.html" }
        ],
        href: "./ca-korea/index.html"
      }
    ],

    categories: [
      { code: "CAT-01", photo: "./storage/photos/cat-01-vaccines.jpg", grp: "medical", icon: "💉", en: "Vaccines", id: "Vaksin Hewan (Vaccines)", descEn: "Preventive canine & feline biologicals delivered via validated 2°C–8°C cold-chain vaccine boxes to licensed veterinary clinics.", descId: "Produk biologis imunisasi anjing & kucing dengan sistem pengiriman boks rantai dingin 2°C–8°C untuk klinik hewan resmi.", itemsEn: "Core Biologicals • Safe Cold-Chain Box • Vet Support", itemsId: "Vaksin Inti • Boks Rantai Dingin Aman • Dukungan Klinik" },
      { code: "CAT-02", photo: "./storage/photos/cat-02-diagnostics.jpg", grp: "medical", icon: "🔬", en: "Diagnostics", id: "Diagnostik Veteriner (Diagnostics)", descEn: "10-minute rapid point-of-care (POC) antigen/antibody test kits and compact clinical analyzers in synergy with SISTAR Medix.", descId: "Kit uji cepat (rapid test POC) 10 menit dan alat analisis laboratorium klinik bersinergi dengan divisi SISTAR Medix.", itemsEn: "Rapid Test Kits • POC Analyzers • SISTAR Medix Synergy", itemsId: "Rapid Test Kit • Alat Analisis POC • Sinergi SISTAR Medix" },
      {
        code: "CAT-03", photo: "./storage/photos/cat-03-petfood.jpg", grp: "nutrition", icon: "🥣", en: "Petfood", id: "Pakan Hewan (Petfood)",
        descEn: "Complete Korean & global diet spectrum: DAZZLE Super-Premium (Small Breed 5mm, Cat FLUTD, 15kg Breeder) and CA KOREA's 27 dry dog/cat formulas (Newell Grain-Free, Friend 10kg, New Blue Cat 7kg–20kg & Pro Kennel).",
        descId: "Spektrum lengkap pakan Korea & global: DAZZLE Super-Premium (Small Breed 5mm, Kucing FLUTD, Bulk 15kg) serta 27 formula anjing/kucing CA KOREA (Newell Grain-Free, Friend 10kg, New Blue Cat 7kg–20kg & Pro Kennel).",
        itemsEn: "DAZZLE Super-Premium • CA KOREA 27 Dry SKUs • 1.5kg to 20kg Bulk", itemsId: "DAZZLE Super-Premium • 27 SKU Dry CA KOREA • 1.5kg–20kg Bulk",
        contextLinks: [
          { en: "DAZZLE Super-Premium Portal ↗", id: "Portal DAZZLE Super-Premium ↗", href: "./dazzle/index.html", warm: true },
          { en: "CA KOREA Dog (20 SKUs) ↗", id: "Anjing CA KOREA (20 SKU) ↗", href: "./ca-korea/category-dog.html" },
          { en: "CA KOREA Cat & 20kg Bulk ↗", id: "Kucing & Bulk 20kg CA KOREA ↗", href: "./ca-korea/category-cat.html" }
        ]
      },
      {
        code: "CAT-04", photo: "./storage/photos/cat-04-nutrients.jpg", grp: "nutrition", icon: "🧬", en: "Nutrients & Functional Treats", id: "Suplemen & Camilan Fungsional",
        descEn: "3rd-gen triple synbiotics, Boswellia+MSM joint care, DAZZLE 2nd-Gen Functional Soft diets (Dandelion Tear-Stain & Korean Pear Bronchi care), and CA KOREA's Newell 10-Variety Pet Snack retail collection.",
        descId: "Sinbiotik generasi ke-3, suplemen sendi Boswellia+MSM, DAZZLE Soft Food Fungsional Gen-2 (Tear-Stain Mata & Bronchi Pernapasan), serta koleksi ritel 10 varian Newell Pet Snack dari CA KOREA.",
        itemsEn: "3rd-Gen Probiotics • DAZZLE Soft Gen-2 • Newell 10-Variety Treats", itemsId: "Probiotik Gen-3 • DAZZLE Soft Gen-2 • 10 Varian Camilan Newell",
        contextLinks: [
          { en: "DAZZLE Soft Gen-2 (Tear/Bronchi) ↗", id: "DAZZLE Soft Gen-2 (Mata/Napas) ↗", href: "./dazzle/product-category__soft-food-gen-2.html", warm: true },
          { en: "CA KOREA Newell 10-in-1 Snacks ↗", id: "10 Varian Newell Pet Snack ↗", href: "./ca-korea/category-treats.html" }
        ]
      },
      { code: "CAT-05", photo: "./storage/photos/cat-05-hygienic.jpg", grp: "care", icon: "🛡️", en: "Hygienic Items", id: "Produk Kebersihan (Hygienic Items)", descEn: "High-turnover daily sanitation consumables: training underpads, propolis dental/ear/eye care, bio-odor sprays, and clinic disinfectants.", descId: "Kebutuhan sanitasi harian berputaran cepat: underpad latihan, pembersih gigi/telinga/mata, penetral bau & disinfektan.", itemsEn: "Training Underpads • Oral/Ear/Eye Care • Bio Odor Sprays", itemsId: "Underpad Latihan • Pembersih Mulut/Telinga • Semprotan Bau" },
      { code: "CAT-06", photo: "./storage/photos/cat-06-litters.jpg", grp: "care", icon: "🐾", en: "Litters", id: "Pasir Kucing (Litters)", descEn: "Container-scale low-dust clumping bentonite and flushable plant tofu/cassava cat litters optimized for Volume AI Deals alongside cattery bulk petfood.", descId: "Pasir kucing bentonit rendah debu dan pasir organik tahu/singkong ramah toilet dengan skema harga volume kontainer/grosir.", itemsEn: "Tofu/Cassava Litter • Low-Dust Bentonite • FCL Deals", itemsId: "Pasir Tofu Organik • Bentonit Rendah Debu • Volume Kontainer" },
      {
        code: "CAT-07", photo: "./storage/photos/cat-07-grooming.jpg", grp: "general", icon: "✂️", en: "Grooming & Salon Aesthetics", id: "Grooming & Estetika Salon",
        descEn: "Botanical & Ayurvedic therapeutic spa shampoos (gallons & name-tag bottles) and P.I.K. salon tools—paired with high-margin salon checkout add-ons like DAZZLE Tear-Stain Soft Food and Newell grooming reward snacks.",
        descId: "Sampo spa terapeutik Botani & Ayurveda serta peralatan salon P.I.K. Korea—dipadukan produk kasir salon bermargin tinggi seperti DAZZLE Soft Tear-Stain dan camilan hadiah grooming Newell.",
        itemsEn: "Therapeutic Spa Baths • Pro Tools • Salon Checkout Nutrition", itemsId: "Sampo Spa Terapeutik • Alat Pro • Nutrisi Kasir Salon",
        contextLinks: [
          { en: "Salon Add-On: DAZZLE Tear-Stain ↗", id: "Produk Kasir: DAZZLE Tear-Stain ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html", warm: true },
          { en: "Grooming Reward: Newell Snacks ↗", id: "Hadiah Grooming: Newell Snack ↗", href: "./ca-korea/product__newell-pet-snack-10.html" }
        ]
      },
      { code: "CAT-08", photo: "./storage/photos/cat-08-living.jpg", grp: "general", icon: "🏠", en: "Pet Living & General Items", id: "Pet Living & Kebutuhan Umum", descEn: "One-stop general pet merchandise: orthopedic beds, joint steps, bowls, IATA travel carriers, harnesses, fashion, and toys.", descId: "Produk gaya hidup one-stop distributor: kasur, tangga sendi, tempat makan, kandang travel IATA, harness, dan mainan.", itemsEn: "IATA Carriers • Beds & Steps • Toys, Bowls & Harnesses", itemsId: "Kandang Travel IATA • Kasur & Tangga • Mainan & Aksesori" },
      { code: "CAT-09", photo: "./storage/photos/cat-09-pettech.jpg", grp: "tech", icon: "🤖", en: "Pet-Tech & AI Solutions", id: "Pet-Tech & Solusi AI", descEn: "Smart IoT feeders/fountains, AI volume-wise B2B trading (sisMarket), map O2O salon/shop CRM (sisCart / Zoho), sisTV & EduSis.", descId: "Perangkat pintar IoT, grosir berbasis AI (sisMarket), booking peta O2O toko/salon (sisCart / Zoho), live commerce sisTV & EduSis.", itemsEn: "AI Volume Trading • Smart IoT • sisCart CRM • EduSis", itemsId: "Perdagangan Volume AI • IoT Pintar • CRM sisCart • EduSis" }
    ],

    keyFeatures: [
      { code: "KF-01", photo: "./storage/photos/kf-01-ai-commerce.jpg", tag: "AI INTELLIGENCE", en: "AI-Driven Commerce & Assortment", id: "Kecerdasan Buatan (AI) Bisnis & Katalog", descEn: "Predictive demand analytics, regional SKU matching, and smart B2B merchandising engineered by our dedicated IT company.", descId: "Analitik permintaan prediktif, pencocokan SKU wilayah, dan rekomendasi pintar karya perusahaan IT internal kami." },
      { code: "KF-02", photo: "./storage/photos/kf-02-smart-iot.jpg", tag: "PET TECH ECOSYSTEM", en: "Connected Pet Tech Hardware & SaaS", id: "Ekosistem Perangkat & Platform Pet Tech", descEn: "Uniting smart IoT pet appliances with map-based O2O salon/shop booking (sisCart + s-Quick) and live video commerce (sisTV.id).", descId: "Menyatukan perangkat pintar IoT dengan sistem booking O2O salon/toko (sisCart + s-Quick) dan live commerce (sisTV.id)." },
      { code: "KF-03", photo: "./storage/photos/kf-03-volume-cargo.jpg", tag: "AI VOLUME TRADING", en: "Volume-Wise Deal on AI Commerce / Trading", id: "Transaksi Volume Besar di AI Commerce / Trading", descEn: "Container, pallet, and regional B2B group-buy aggregation (sisMarket) across CA KOREA (7kg–20kg bulk), DAZZLE, and cat litters.", descId: "Agregasi pembelian kontainer, palet, dan group-buy regional (sisMarket) untuk CA KOREA (bulk 7kg–20kg), DAZZLE, dan pasir kucing." },
      { code: "KF-04", photo: "./storage/photos/kf-04-global-network.jpg", tag: "GLOBAL PRESENCES", en: "Cross-Border Korea–Indonesia–Global Network", id: "Jaringan Lintas Negara Korea–Indonesia", descEn: "Direct export-import corridor linking verified Korean plants (SAJO DONGAONE HACCP & CA KOREA) with PT. SISTAR Indonesia's nationwide sales force.", descId: "Koridor ekspor-impor langsung yang menghubungkan pabrik resmi Korea (SAJO DONGAONE & CA KOREA) dengan jaringan nasional PT. SISTAR Indonesia." },
      { code: "KF-05", photo: "./storage/photos/kf-05-odm-factory.jpg", tag: "ODM MANUFACTURING", en: "Turnkey ODM / OEM & In-House R&D Center", id: "Manufaktur ODM / OEM & Pusat R&D", descEn: "End-to-end private-label & co-brand creation—from sisLab R&D formulation and Korean mill sourcing to Team RA licensing & production.", descId: "Pembuatan produk merek sendiri menyeluruh—dari formulasi R&D sisLab, pabrikasi Korea, izin regulasi RA, hingga produksi massal." },
      { code: "KF-06", photo: "./storage/photos/kf-06-trichannel.jpg", tag: "TRI-CHANNEL B2B", en: "Pet Shop • Pet Clinic • Pet Salon Synergy", id: "Sinergi Pet Shop • Klinik Hewan • Salon", descEn: "Tailored channel Offer Sheets, DAZZLE 70g trial kits, CA KOREA Zero-SRP wholesale protection, VadeMecum guides & IruKa Grooming School.", descId: "Offer Sheet khusus kanal, sampel DAZZLE 70g, proteksi grosir Zero-SRP CA KOREA, panduan VadeMecum & Sekolah Grooming IruKa." }
    ],

    milestones: [
      { photo: "./storage/photos/mile-01-heritage.jpg", eraEn: "20+ YEARS FOUNDATION", eraId: "FONDASI 20+ TAHUN", en: "20 Years Beloved in Pet Healthcare", id: "20 Tahun Dipercaya di Kesehatan Hewan", descEn: "Two decades dedicated to animal healthcare, Korean & global brand distribution, ODM manufacturing, nationwide B2B sales networks, and online commerce.", descId: "Dua dekade dedikasi di kesehatan hewan, distribusi multi-brand Korea & global, manufaktur ODM, jaringan penjualan B2B nasional, dan bisnis online.", accent: false },
      { photo: "./storage/photos/mile-02-it-company.jpg", eraEn: "3 YEARS AGO • IT SPIN-OFF", eraId: "3 TAHUN LALU • PERUSAHAAN IT", en: "Dedicated IT Company Established", id: "Pendirian Perusahaan IT Khusus", descEn: "Founded an in-house IT company to engineer sisMarket, sisMall, sisPet, sisCart O2O booking CRM, sisTV broadcasting, and EduSis e-learning.", descId: "Mendirikan perusahaan IT khusus untuk membangun platform sisMarket, sisMall, sisPet, CRM O2O sisCart, sisTV, dan e-learning EduSis.", accent: false },
      { photo: "./storage/photos/mile-03-rnd-center.jpg", eraEn: "2 YEARS AGO • AI & R&D", eraId: "2 TAHUN LALU • AI & R&D CENTER", en: "AI PetTech, Manufacturing & R&D Center", id: "Peluncuran AI PetTech, Manufaktur & R&D Center", descEn: "Full-scale launch of AI PetTech solutions, dedicated manufacturing operations, and our Pet Healthcare R&D Center (sisLab).", descId: "Peluncuran penuh solusi AI PetTech, fasilitas manufaktur mandiri, dan Pusat R&D Kesehatan Hewan (sisLab).", accent: true },
      { photo: "./storage/photos/mile-04-global-hub.jpg", eraEn: "2026 & GLOBAL HORIZON", eraId: "2026 & EKSPANSI GLOBAL", en: "Live Multi-Portal & Global AI B2B Hub", id: "Ekosistem Multi-Portal & Pusat B2B AI", descEn: "Operating dedicated Korean B2B brand portals (/dazzle & /ca-korea 28 SKUs), SISTAR Fair Win-Win Offer Sheets, and 9 supply pillars.", descId: "Mengoperasikan portal B2B khusus brand Korea (/dazzle & /ca-korea 28 SKU), Offer Sheet Win-Win SISTAR Fair, dan 9 pilar suplai.", accent: true }
    ]
  };
})();