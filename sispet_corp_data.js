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
        scarlett: "./scarlettthecat/index.html",
        foreverYoung: "./foreveryoungdog/index.html",
        sistarFair: "https://proposal.sistarcompany.com/sistar-fair/",
        sistarFair3Card: "https://proposal.sistarcompany.com/sistar-fair/#fair-3-card"
      }
    },

    /* ======================================================================
       4 LIVE KOREAN BRAND & TURNKEY ODM SUB-PORTALS ARCHITECTURE
       1) /dazzle          — SAJO DONGAONE HACCP Super-Premium
       2) /ca-korea        — 28-SKU Grain-Free to 20kg Commercial Bulk
       3) /scarlettthecat   — 6-SKU Human-Grade Feline Cuisine & Custom ODM
       4) /foreveryoungdog — 12-SKU Human-Grade Canine Longevity & Custom ODM
       ====================================================================== */
    livePortals: {
      dazzle: {
        domainLabel: "sispet.sistarcompany.com/dazzle",
        odmBadge: "",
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
        descEn: "Manufactured at SAJO DONGAONE's 70-year HACCP facility in Korea and imported by PT. SISTAR Indonesia. Features Small Breed 5mm micro-kibble, 3rd-Gen Synbiotics, Feline FLUTD care, 2nd-Gen Functional Soft diets, and 70g×150 trial sell-out boxes.",
        descId: "Diproduksi di fasilitas HACCP SAJO DONGAONE Korea (70+ tahun) dan diimpor oleh PT. SISTAR Indonesia. Unggul dengan kibble mikro 5mm Small Breed, Sinbiotik Gen-3, pencegah FLUTD kucing, Soft Food Fungsional Gen-2, serta boks sampel 70g×150.",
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
        odmBadge: "",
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
        descEn: "28 Korean canine, feline, and functional snack SKUs distributed by PT. SISTAR Indonesia. Covers Newell Hydrolyzed Grain-Free retail packs (2kg–6kg), high-velocity New Blue Cat (7kg/15kg/20kg), Friend & Tom daily lines, Pro Kennel bulk, and Newell 10-Variety Pet Snacks under Zero Public Price margin protection.",
        descId: "28 SKU pakan anjing, kucing, dan camilan fungsional Korea yang didistribusikan oleh PT. SISTAR Indonesia. Mencakup Newell Grain-Free (2kg–6kg), New Blue Cat (7kg/15kg/20kg), Friend & Tom, kemasan besar Pro Kennel, serta 10 varian Newell Pet Snack tanpa ekspos harga publik.",
        deepLinks: [
          { en: "All 28 SKUs Master Catalog", id: "Katalog Utama 28 SKU", href: "./ca-korea/shop.html" },
          { en: "Dog Nutrition (20 SKUs)", id: "Nutrisi Anjing (20 SKU)", href: "./ca-korea/category-dog.html" },
          { en: "Cat & New Blue Cat (7–20kg)", id: "Kucing & New Blue Cat (7 SKU)", href: "./ca-korea/category-cat.html" },
          { en: "Newell Pet Snacks (10-in-1)", id: "Camilan Newell (10 Varian)", href: "./ca-korea/category-treats.html" },
          { en: "Korean Mfg & Quality QC", id: "Standar Manufaktur Korea", href: "./ca-korea/manufacturing-quality.html" },
          { en: "CA KOREA B2B Partnership", id: "Kemitraan B2B CA KOREA", href: "./ca-korea/b2b-partnership.html" }
        ]
      },
      scarlett: {
        domainLabel: "sispet.sistarcompany.com/scarlettthecat",
        odmBadge: "🏭 CUSTOM ODM AVAILABLE",
        homeHref: "./scarlettthecat/index.html",
        catalogHref: "./scarlettthecat/shop.html",
        b2bHref: "./scarlettthecat/manufacturing-facility.html#odm-turnkey",
        mfgHref: "./scarlettthecat/manufacturing-facility.html",
        contactHref: "./scarlettthecat/contact-us.html",
        photo: "./storage/photos/brand-scarlett-concept.jpg",
        crest: "./storage/corp/brand-scarlett.svg",
        kickerEn: "6 HUMAN-GRADE FELINE SKUS • CONCEPT & TURNKEY ODM",
        kickerId: "6 SKU KUCING HUMAN-GRADE • KONSEP & TURNKEY ODM",
        titleEn: "Scarlett the Cat (B2B & ODM Portal)",
        titleId: "Scarlett the Cat (Portal B2B & ODM)",
        descEn: "6 Korean human-grade functional dry cat food recipes (Hairball, Salmon & Blueberry Coat, No-Stress Calming, Sterilized Weight, Kitten, Senior 7+) crafted with fresh chicken & raw salmon (0% meat-meal). Available in 50g–8.5kg B2B packs—or commission your own private-label ODM brand via sisPet Inc.",
        descId: "6 resep kering fungsional kucing human-grade Korea (Hairball, Salmon & Blueberry Coat, Anti-Stres, Berat Ideal Steril, Kitten, Senior 7+) dari ayam segar & salmon murni (0% meat-meal). Tersedia dalam ukuran 50g–8.5kg B2B atau produksi merek sendiri (ODM) via sisPet Inc.",
        deepLinks: [
          { en: "All 6 Feline SKUs Catalog", id: "Katalog Lengkap 6 SKU", href: "./scarlettthecat/shop.html" },
          { en: "Salmon & Blueberry Coat", id: "Salmon & Blueberry (Bulu)", href: "./scarlettthecat/product__radiant-skin-coat.html" },
          { en: "Hairball & No-Stress Care", id: "Kontrol Hairball & Stres", href: "./scarlettthecat/product__no-stress-calming.html" },
          { en: "10-Metric N.B.S. Matrix", id: "Matriks Teknis N.B.S.", href: "./scarlettthecat/shop.html" },
          { en: "Korean Chain-Vey & HVAC QC", id: "Pabrik Ruang Bersih Korea", href: "./scarlettthecat/manufacturing-facility.html" },
          { en: "🏭 Custom ODM by sisPet Inc.", id: "🏭 Produksi ODM sisPet Inc.", href: "./scarlettthecat/manufacturing-facility.html#odm-turnkey" }
        ]
      },
      foreverYoung: {
        domainLabel: "sispet.sistarcompany.com/foreveryoungdog",
        odmBadge: "🏭 CUSTOM ODM AVAILABLE",
        homeHref: "./foreveryoungdog/index.html",
        catalogHref: "./foreveryoungdog/shop.html",
        b2bHref: "./foreveryoungdog/manufacturing-facility.html#odm-turnkey",
        mfgHref: "./foreveryoungdog/manufacturing-facility.html",
        contactHref: "./foreveryoungdog/contact-us.html",
        photo: "./storage/photos/brand-foreveryoung-concept.jpg",
        crest: "./storage/corp/brand-forever-young.svg",
        kickerEn: "12 HUMAN-GRADE CANINE SKUS • ~8MM / ~13MM & ODM",
        kickerId: "12 SKU ANJING HUMAN-GRADE • ~8MM / ~13MM & ODM",
        titleEn: "Forever-Young Dog (B2B & ODM Portal)",
        titleId: "Forever-Young Dog (Portal B2B & ODM)",
        descEn: "12 Korean human-grade functional dry dog food recipes crafted with fresh duck, lamb, chicken & restorative actives (Green Mussel, Red Ginseng, Lutein, CoQ10, Synbiotics) in ~6.5mm Puppy, ~8mm Regular & ~13mm Large Bite. Available for B2B (50g–8.5kg) or turnkey ODM via sisPet Inc.",
        descId: "12 resep kering fungsional anjing human-grade Korea dari bebek, domba & ayam segar dengan Kerang Hijau, Ginseng Merah, Lutein, CoQ10 & Sinbiotik (~6.5mm Puppy, ~8mm Reguler & ~13mm Large Bite). Siap untuk distribusi B2B (50g–8.5kg) maupun produksi ODM sisPet Inc.",
        deepLinks: [
          { en: "All 12 Canine SKUs Catalog", id: "Katalog Lengkap 12 SKU", href: "./foreveryoungdog/shop.html" },
          { en: "Active Aging 7+ Vitality", id: "Vitalitas Senior 7+", href: "./foreveryoungdog/product__active-aging-senior.html" },
          { en: "Strong Joint & ~13mm Large", id: "Sendi & Large Bite ~13mm", href: "./foreveryoungdog/product__strong-joint-large-bite.html" },
          { en: "10-Metric N.B.S. Matrix", id: "Matriks Teknis N.B.S.", href: "./foreveryoungdog/shop.html" },
          { en: "Korean Chain-Vey & HVAC QC", id: "Pabrik Ruang Bersih Korea", href: "./foreveryoungdog/manufacturing-facility.html" },
          { en: "🏭 Custom ODM by sisPet Inc.", id: "🏭 Produksi ODM sisPet Inc.", href: "./foreveryoungdog/manufacturing-facility.html#odm-turnkey" }
        ]
      },
      channelMatrix: [
        {
          chEn: "Veterinary Clinics & Vet Corners",
          chId: "Klinik Hewan & Vet Corner",
          focusEn: "Urinary pH/FLUTD, calming L-theanine, hypoallergenic gut & patella/renal support",
          focusId: "Perlindungan pH kemih/FLUTD, ketenangan L-theanine, cerna hipoalergenik & sendi/ginjal",
          importLinks: [
            { en: "DAZZLE Cat FLUTD & Soft ↗", id: "DAZZLE FLUTD & Soft ↗", href: "./dazzle/product__dry-food-cat-dazzle-all-life-stages.html", warm: true },
            { en: "CA KOREA Newell Grain-Free ↗", id: "Newell Grain-Free ↗", href: "./ca-korea/product__newell-grainfree-cat.html" }
          ],
          odmLinks: [
            { en: "Scarlett No-Stress & Senior 7+ ↗", id: "Scarlett Anti-Stres & 7+ ↗", href: "./scarlettthecat/product__no-stress-calming.html" },
            { en: "Forever-Young Gut, Joint & 7+ ↗", id: "Forever-Young Usus & Sendi ↗", href: "./foreveryoungdog/product__healthy-gut-microbiome.html" }
          ]
        },
        {
          chEn: "Specialty & General Pet Shops",
          chId: "Pet Shop Modern & Ritel Umum",
          focusEn: "50g–70g trial conversion sachets, 1kg–10kg high-repeat retail bags & pegboard treats",
          focusId: "Konversi sampel 50g–70g, kemasan ritel 1kg–10kg berputaran cepat & rak camilan",
          importLinks: [
            { en: "DAZZLE 5mm & 70g×150 ↗", id: "DAZZLE 5mm & Sampel 70g ↗", href: "./dazzle/product__dazzle-small-breed-dog-food.html", warm: true },
            { en: "CA KOREA 28-SKU Retail ↗", id: "28 SKU Ritel CA KOREA ↗", href: "./ca-korea/shop.html" }
          ],
          odmLinks: [
            { en: "Scarlett 6-SKU Retail (1–3.4kg) ↗", id: "Scarlett 6 SKU (1–3.4kg) ↗", href: "./scarlettthecat/shop.html" },
            { en: "Forever-Young 12-SKU Retail ↗", id: "Forever-Young 12 SKU ↗", href: "./foreveryoungdog/shop.html" }
          ]
        },
        {
          chEn: "Therapeutic Grooming Salons",
          chId: "Salon Grooming Terapeutik & Spa",
          focusEn: "Skin/coat omega glow, tear-stain eye care & grooming reward checkout add-ons",
          focusId: "Kilau bulu omega, perawatan noda air mata & camilan hadiah di kasir salon",
          importLinks: [
            { en: "DAZZLE Soft Tear-Stain ↗", id: "DAZZLE Soft Tear-Stain ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html", warm: true },
            { en: "Newell 10-in-1 Pet Snacks ↗", id: "10 Varian Newell Snack ↗", href: "./ca-korea/product__newell-pet-snack-10.html" }
          ],
          odmLinks: [
            { en: "Scarlett Salmon & Blueberry Coat ↗", id: "Scarlett Salmon & Blueberry ↗", href: "./scarlettthecat/product__radiant-skin-coat.html" },
            { en: "Forever-Young Bright Eye & Coat ↗", id: "Forever-Young Mata & Bulu ↗", href: "./foreveryoungdog/product__bright-eye-tear-care.html" }
          ]
        },
        {
          chEn: "Wholesalers, Catteries & Kennels",
          chId: "Grosir Provinsi, Cattery & Kennel",
          focusEn: "8.5kg–20kg commercial sacks, ~13mm Large Bite & protected container/pallet margins",
          focusId: "Karung bulk 8.5kg–20kg, Large Bite ~13mm & proteksi margin grosir kontainer/palet",
          importLinks: [
            { en: "DAZZLE 15kg Breeder B2B ↗", id: "DAZZLE Bulk 15kg B2B ↗", href: "./dazzle/b2b-partnership.html", warm: true },
            { en: "New Blue Cat 20kg & Pro ↗", id: "New Blue Cat 20kg & Pro ↗", href: "./ca-korea/product__new-blue-cat-20kg.html" }
          ],
          odmLinks: [
            { en: "Scarlett 8.5kg Cattery Supply ↗", id: "Scarlett 8.5kg Cattery ↗", href: "./scarlettthecat/manufacturing-facility.html#odm-turnkey" },
            { en: "Forever-Young 8.5kg & 13mm ↗", id: "Forever-Young 8.5kg & 13mm ↗", href: "./foreveryoungdog/product__total-wellbeing-large-bite.html" }
          ]
        },
        {
          chEn: "Private-Label ODM & Influencer Malls",
          chId: "Pemilik Brand ODM, Ritel & Live Mall",
          focusEn: "Launch your own Korean human-grade cat/dog brand (50g–8.5kg) via sisPet Inc. turnkey ODM",
          focusId: "Luncurkan merek pakan human-grade Korea Anda sendiri (50g–8.5kg) via ODM sisPet Inc.",
          importLinks: [
            { en: "Korean Cleanroom Facility QC ↗", id: "Pabrik HACCP & Chain-Vey ↗", href: "./foreveryoungdog/manufacturing-facility.html" }
          ],
          odmLinks: [
            { en: "🏭 Scarlett Cat ODM (6 Bases) ↗", id: "🏭 ODM Kucing (6 Formula) ↗", href: "./scarlettthecat/manufacturing-facility.html#odm-turnkey", odm: true },
            { en: "🏭 Forever-Young ODM (12 Bases) ↗", id: "🏭 ODM Anjing (12 Formula) ↗", href: "./foreveryoungdog/manufacturing-facility.html#odm-turnkey", odm: true }
          ]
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
          descEn: "Combines base reseller margin, special fair stacked discount, and high-SRP free goods across DAZZLE, CA KOREA, Scarlett the Cat, Forever-Young Dog, and SISTAR lines.",
          descId: "Menggabungkan diskon dasar, diskon tambahan Fair, dan bonus produk gratis untuk lini DAZZLE, CA KOREA, Scarlett the Cat, Forever-Young Dog, dan SISTAR.",
          bulletsEn: [
            "Stacked Reseller + Special Fair Promo Discount + High-Velocity Free Goods",
            "Applicable across all 4 live Korean portals (/dazzle, /ca-korea, /scarlettthecat, /foreveryoungdog)",
            "Priority allocation for limited partner slots (#1–#10 per territory)"
          ],
          bulletsId: [
            "Kombinasi Diskon Reseller + Diskon Ekstra Fair + Produk Gratis (Free Goods)",
            "Berlaku lintas 4 portal aktif Korea (/dazzle, /ca-korea, /scarlettthecat, /foreveryoungdog)",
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
          descEn: "Commit to a 3–6 month Rolling Purchasing Forecast across retail and bulk SKUs (1kg–20kg) to unlock monthly cashback rebates and scheduled zone deliveries.",
          descId: "Komitmen Rolling Purchasing Forecast 3–6 bulan untuk stok rutin ritel maupun bulk (1kg–20kg) guna membuka cashback bulanan dan pengiriman terjadwal.",
          bulletsEn: [
            "5%–10% monthly RPF cashback rebate + Purchase-Mileage points",
            "Complimentary regular Zone / Day Delivery & 30-day credit track for verified repeat accounts",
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
          headlineEn: "Fast-Start High-Margin Trial + Free Goods Pack (Shops, Clinics & Salons)",
          headlineId: "Paket Mulai Cepat Margin Tinggi + Bonus Produk Gratis (Pet Shop, Klinik & Salon)",
          descEn: "Start with curated assortments from DAZZLE (70g trials), CA KOREA (Newell & Snacks), Scarlett the Cat (6 SKUs), and Forever-Young Dog (12 SKUs) with 6-month stock exchange terms.",
          descId: "Mulai dengan kurasi produk DAZZLE (sampel 70g), CA KOREA (Newell & Camilan), Scarlett the Cat (6 SKU), dan Forever-Young Dog (12 SKU) lengkap perlindungan tukar stok 6 bulan.",
          perksEn: [
            ["FINANCIAL MARGIN", "Stacked Fair Discount + High-SRP Free Goods (Up to ~50%+ Effective Value)"],
            ["STOCK PROTECTION", "6-Month Product Exchange / Buy-Back + 50g/70g POS Trial Sachets"],
            ["4 LIVE PORTALS", "Full Access to DAZZLE, CA KOREA, Scarlett & Forever-Young Retail SKUs"],
            ["PAYMENT BONUS", "Additional Cash/COD Advantage + 2nd-Order Continuity Coupon"]
          ],
          perksId: [
            ["MARGIN FINANSIAL", "Diskon Berlapis Fair + Bonus Barang Gratis (Hingga ~50%+ Nilai Efektif)"],
            ["PERLINDUNGAN STOK", "Tukar Produk / Buy-Back 6 Bulan + Sachet Sampel Pelanggan 50g/70g"],
            ["4 PORTAL AKTIF", "Akses Penuh Katalog Ritel DAZZLE, CA KOREA, Scarlett & Forever-Young"],
            ["BONUS PEMBAYARAN", "Keuntungan Ekstra COD/Tunai + Voucher Diskon Repeat Order ke-2"]
          ]
        },
        {
          code: "TIER 02 • GROWTH RPF PARTNER",
          nameEn: "Rolling Forecast (RPF) & Zone Dealer",
          nameId: "Mitra Rolling Forecast (RPF) & Zona",
          headlineEn: "Monthly 5%–10% Cashback Rebate + Free Regular Delivery + Co-Branding Funds",
          headlineId: "Cashback Bulanan 5%–10% + Pengiriman Rutin Gratis + Dana Dukungan Promosi",
          descEn: "Designed for active multi-SKU stores, veterinary hospitals, and regional wholesalers scheduling monthly replenishment across our 4 Korean nutrition portals and clinical lines.",
          descId: "Dirancang bagi toko aktif, rumah sakit hewan, dan grosir yang menjadwalkan pembelian rutin bulanan untuk ke-4 portal nutrisi Korea dan lini klinis kami.",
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
          code: "TIER 03 • VIP VOLUME & ODM",
          nameEn: "Territorial Distributor & Turnkey ODM Partner",
          nameId: "Distributor Eksklusif Wilayah & Mitra Turnkey ODM",
          headlineEn: "Container / Pallet Volume Economics + Custom Private-Label ODM by sisPet Inc.",
          headlineId: "Skema Volume Kontainer/Palet + Produksi Merek Sendiri (ODM) oleh sisPet Inc.",
          descEn: "Built for provincial wholesalers ordering mixed containers/pallets, or retail chains commissioning custom private-label ODM on our Scarlett (6-SKU) & Forever-Young (12-SKU) Korean cleanroom lines.",
          descId: "Dirancang bagi distributor provinsi skala kontainer/palet, atau jaringan ritel yang memproduksi merek sendiri (ODM) di lini ruang bersih Korea Scarlett (6 SKU) & Forever-Young (12 SKU).",
          perksEn: [
            ["TURNKEY KOREAN ODM", "Custom Brand Production (50g–8.5kg) at HACCP/ISO 9001 Chain-Vey Plant"],
            ["TERRITORY SHIELD", "Exclusive Territory Rights + Local SISTAR Online Orders Routed to You"],
            ["EXECUTIVE REWARDS", "VIP Korean Factory Inspection Tour & Overseas Trip Mileage"],
            ["TEAM RA & SISLAB", "End-to-End PhD/Vet Formula Tuning, COA, Health Cert & Import Licensing"]
          ],
          perksId: [
            ["TURNKEY ODM KOREA", "Produksi Merek Sendiri (50g–8.5kg) di Pabrik Ruang Bersih HACCP/ISO 9001"],
            ["EKSKLUSIVITAS WILAYAH", "Hak Wilayah Eksklusif + Limpahan Order Online SISTAR di Area Anda"],
            ["APRESIASI VIP", "Undangan Kunjungan Pabrik Korea & Poin Wisata Luar Negeri"],
            ["TEAM RA & SISLAB", "Formulasi Dokter Hewan/PhD, Dokumen COA, Health Cert & Izin Edar"]
          ]
        },
        {
          code: "TIER 04 • SOD & 2X INCOME",
          nameEn: "Zero-Cost Double Income & SOD Partner",
          nameId: "Mitra Zero-Cost Double Income & Tanpa Stok",
          headlineEn: "Build Revenue Without Upfront Inventory Burden — Salons, Schools, Resellers & Creators",
          headlineId: "Bangun Penghasilan Ganda Tanpa Beban Stok Awal — Salon, Sekolah, Reseller & Kreator",
          descEn: "Turn your grooming salon, vet clinic, online community, or influencer channel into a dual-income engine backed by SISTAR fulfillment, celebrity ODM packs, and academic licensing.",
          descId: "Ubah salon grooming, klinik, komunitas online, atau kanal influencer Anda menjadi mesin penghasilan ganda dengan dukungan logistik, paket ODM spesial & akademi SISTAR.",
          perksEn: [
            ["NON-INVENTORY (SOD)", "Dropship, Affiliate & Celeb Co-Branded Malls (mall.sisTV.id / sisPet.id)"],
            ["SALON/SCHOOL UPGRADE", "Zero-Cost Franchise Upgrade + IruKa Grooming Licensing Courses"],
            ["REFERRAL BONUSES", "Direct Cash / Credit Rewards for Introducing New Wholesale or ODM Accounts"],
            ["IT & CRM SUITE", "Ready-to-Use Zoho / sisCart Order Dashboard & Automated Fulfillment"]
          ],
          perksId: [
            ["TANPA STOK (SOD)", "Dropship, Afiliasi & Live Mall Selebritas (mall.sisTV.id / sisPet.id)"],
            ["UPGRADE SALON/SEKOLAH", "Upgrade Waralaba Tanpa Biaya + Sertifikasi Sekolah Grooming IruKa"],
            ["KOMISI REFERENSI", "Bonus Tunai / Kredit Saat Mereferensikan Mitra Grosir atau ODM Baru"],
            ["SISTEM IT & CRM", "Dashboard Order Digital sisCart / Zoho & Pengiriman oleh SISTAR"]
          ]
        }
      ],

      motivationGears: [
        { num: "GEAR 01", icon: "💰", en: "Up to 50%+ Stacked Value & Cashback", id: "Nilai Margin ~50%+ & Cashback RPF", descEn: "Volume-wise tiers, SISTAR Fair free-goods bundles, COD/advance discounts, and 5%–10% monthly RPF cashback.", descId: "Diskon volume berjenjang, paket produk gratis SISTAR Fair, diskon COD/tunai, serta cashback RPF 5%–10%/bulan." },
        { num: "GEAR 02", icon: "🛡️", en: "6-Month Buy-Back & Exchange Shield", id: "Program Buy-Back & Tukar Stok 6 Bulan", descEn: "Structured 6-month return or exchange terms on slow-moving items to keep partner working capital healthy.", descId: "Ketentuan tukar atau buy-back stok 6 bulan terstruktur agar perputaran modal mitra tetap sehat." },
        { num: "GEAR 03", icon: "🏭", en: "Turnkey Korean ODM by sisPet Inc.", id: "Produksi ODM Korea oleh sisPet Inc.", descEn: "Launch your own private-label brand on our Scarlett (6-SKU) & Forever-Young (12-SKU) human-grade cleanroom lines.", descId: "Luncurkan merek eksklusif Anda di lini ruang bersih human-grade Korea Scarlett (6 SKU) & Forever-Young (12 SKU)." },
        { num: "GEAR 04", icon: "🚚", en: "Free Zone & Day Delivery on RPF", id: "Gratis Pengiriman Rutin & Day Delivery", descEn: "Complimentary regular delivery on scheduled rolling forecasts plus metropolitan Day-Delivery logistics.", descId: "Gratis ongkos kirim untuk jadwal pengiriman rutin (RPF) serta dukungan pengiriman cepat Day-Delivery." },
        { num: "GEAR 05", icon: "🗺️", en: "Territory Exclusivity + O2O Order Routing", id: "Eksklusivitas Wilayah + Limpahan Order Online", descEn: "Exclusive regional dealers receive online customer orders placed on SISTAR platforms within their territory.", descId: "Mitra eksklusif wilayah menerima limpahan pesanan konsumen online dari platform SISTAR di area mereka." },
        { num: "GEAR 06", icon: "✈️", en: "Mileage Points → Korea Factory & Bali Trips", id: "Poin Mileage → Tur Pabrik Korea & Trip Bali", descEn: "Accumulate Purchase-Mileage redeemable for cash-back, gifts, Korean factory tours, and overseas trips.", descId: "Kumpulkan poin mileage untuk hadiah, cashback, tur pabrik Korea, hingga perjalanan Bali/luar negeri." },
        { num: "GEAR 07", icon: "🎯", en: "Field SPG Forces, 50g/70g Trials & Biz Funds", id: "Tim SPG, Sampel 50g/70g & Dana Promosi", descEn: "Dedicated promo agents, 50g/70g trial sachets, VadeMecum counseling guides, Shop-in-Shop racks & co-branding funds.", descId: "Dukungan tim SPG, sachet sampel 50g/70g, panduan VadeMecum, rak Shop-in-Shop, dan dana promosi bersama." },
        { num: "GEAR 08", icon: "🏪", en: "Zero-Cost Double Income & Digital CRM", id: "Zero-Cost Double Income & Aplikasi CRM", descEn: "Salon/school franchise upgrades, SISTAR SOD non-stock malls, and referral rewards via sisCart/Zoho CRM.", descId: "Upgrade salon/sekolah tanpa biaya, bisnis tanpa stok SISTAR SOD, serta komisi referensi via CRM sisCart." }
      ]
    },

    kpis: [
      { num: "20+ YRS", en: "Beloved in Pet Healthcare", id: "Dedikasi Kesehatan Hewan", subEn: "Distribution • Turnkey ODM • Nationwide Network", subId: "Distribusi • Turnkey ODM • Jaringan Nasional" },
      { num: "4 PORTALS", en: "Live Korean Brand & ODM Hubs", id: "4 Portal Aktif Brand & ODM Korea", subEn: "DAZZLE • CA KOREA • Scarlett • Forever-Young", subId: "DAZZLE • CA KOREA • Scarlett • Forever-Young" },
      { num: "9 BRANDS", en: "SISTAR Core Brand Portfolio", id: "9 Brand Unggulan SISTAR", subEn: "50+ Imported & Human-Grade ODM SKUs", subId: "50+ SKU Impor & Lini Human-Grade ODM" },
      { num: "UP TO 50%+", en: "Partner Value & 6-Mo Exchange", id: "Nilai Mitra & Tukar Stok 6 Bln", subEn: "SISTAR Fair 3-Card Win-Win Proposals", subId: "Paket Penawaran Win-Win SISTAR Fair" }
    ],

    brands: [
      {
        id: "scarlett", photo: "./storage/photos/brand-scarlett-concept.jpg", name: "Scarlett the Cat", seg: "nutrition", img: "./storage/corp/brand-scarlett.svg",
        channels: ["Pet Shop", "Vet Corner", "Cattery", "Custom ODM"],
        badgeEn: "HUMAN-GRADE (6 SKUS) • LIVE PORTAL & ODM", badgeId: "HUMAN-GRADE (6 SKU) • PORTAL AKTIF & ODM",
        tagEn: "Human-Grade Functional Feline Cuisine — Every Meal as Preventative Care.", tagId: "Kuliner Fungsional Kucing Human-Grade — Setiap Sajian Adalah Perawatan Preventif.",
        descEn: "6 Korean human-grade functional dry feline recipes (Hairball, Salmon & Blueberry Coat, No-Stress Calming, Sterilized Weight, Kitten, Senior 7+) crafted with fresh chicken & raw salmon (0% meat-meal, 0% synthetic preservatives) at a 3-Zone Chain-Vey HACCP/ISO 9001 plant. Available in 50g–8.5kg B2B packs or custom private-label ODM by sisPet Inc.",
        descId: "6 resep kering fungsional kucing human-grade Korea (Hairball, Salmon & Blueberry, Anti-Stres, Steril/Berat Ideal, Kitten, Senior 7+) dari ayam segar & salmon murni (0% meat-meal) di pabrik ruang bersih Chain-Vey HACCP/ISO 9001. Tersedia untuk B2B (50g–8.5kg) maupun produksi merek sendiri (ODM) oleh sisPet Inc.",
        featEn: ["6 Targeted Feline SKUs (32%–36% CP) • Concept Design A & B Preview", "Korean HACCP & ISO 9001 Facility • NIR QC & Enclosed Chain-Vey", "B2B (50g / 1kg / 2kg / 3.4kg / 8.5kg) + Turnkey Custom ODM by sisPet Inc."],
        featId: ["6 SKU Fungsional Kucing (32%–36% CP) • Pratinjau Desain Konsep A & B", "Pabrik Korea HACCP & ISO 9001 • Uji NIR & Konveyor Tertutup Chain-Vey", "Opsi B2B (50g–8.5kg) + Produksi Merek Sendiri (ODM) oleh sisPet Inc."],
        quickLinks: [
          { en: "6-SKU Feline Catalog ↗", id: "Katalog 6 SKU Kucing ↗", href: "./scarlettthecat/shop.html" },
          { en: "N.B.S. Spec Matrix ↗", id: "Matriks N.B.S. ↗", href: "./scarlettthecat/shop.html" },
          { en: "Korean Cleanroom QC ↗", id: "Pabrik HACCP Korea ↗", href: "./scarlettthecat/manufacturing-facility.html" },
          { en: "🏭 Custom ODM Desk ↗", id: "🏭 Produksi ODM ↗", href: "./scarlettthecat/manufacturing-facility.html#odm-turnkey", odm: true }
        ],
        odmHref: "./scarlettthecat/manufacturing-facility.html#odm-turnkey",
        href: "./scarlettthecat/index.html"
      },
      {
        id: "forever-young", photo: "./storage/photos/brand-foreveryoung-concept.jpg", name: "Forever-Young Dog", seg: "nutrition", img: "./storage/corp/brand-forever-young.svg",
        channels: ["Pet Shop", "Vet Clinic", "Breeder Kennel", "Custom ODM"],
        badgeEn: "HUMAN-GRADE (12 SKUS) • LIVE PORTAL & ODM", badgeId: "HUMAN-GRADE (12 SKU) • PORTAL AKTIF & ODM",
        tagEn: "The Art of Eternal Canine Vitality — 12 Targeted Human-Grade Recipes.", tagId: "Seni Vitalitas Abadi Anjing — 12 Resep Fungsional Human-Grade Korea.",
        descEn: "12 Korean human-grade functional dry canine diets crafted with fresh duck, lamb, chicken & raw salmon plus Green-Lipped Mussel, Korean Red Ginseng, Marigold Lutein, CoQ10 & 3rd-Gen Synbiotics—engineered across ~6.5mm Puppy, ~8mm Regular, and ~13mm Large Bite geometries. Available for B2B (50g–8.5kg) or turnkey ODM by sisPet Inc.",
        descId: "12 diet kering fungsional anjing human-grade Korea dari bebek, domba, ayam & salmon segar dengan Kerang Hijau, Ginseng Merah Korea, Lutein, CoQ10 & Sinbiotik—tersedia dalam ukuran kibble ~6.5mm Puppy, ~8mm Reguler, hingga ~13mm Large Bite untuk distribusi B2B (50g–8.5kg) atau produksi ODM sisPet Inc.",
        featEn: ["12 Canine SKUs: Joint, Gut, Coat, Weight, Senior 7+, Ginseng Immune, Eye & 6-in-1", "Breed-Matched ~6.5mm Puppy, ~8mm Regular & ~13mm Large Bite options", "B2B (50g–8.5kg Kennel Bulk) + Turnkey Custom ODM by sisPet Inc."],
        featId: ["12 SKU Anjing: Sendi, Usus, Bulu, Berat Ideal, Senior 7+, Imun Ginseng, Mata & 6-in-1", "Pilihan Kibble Sesuai Ras: ~6.5mm Puppy, ~8mm Reguler & ~13mm Large Bite", "Opsi B2B (50g–8.5kg Bulk) + Produksi Merek Sendiri (ODM) oleh sisPet Inc."],
        quickLinks: [
          { en: "12-SKU Canine Catalog ↗", id: "Katalog 12 SKU Anjing ↗", href: "./foreveryoungdog/shop.html" },
          { en: "Large Bite ~13mm Pair ↗", id: "Varian Large Bite ~13mm ↗", href: "./foreveryoungdog/product__strong-joint-large-bite.html" },
          { en: "Korean Cleanroom QC ↗", id: "Pabrik HACCP Korea ↗", href: "./foreveryoungdog/manufacturing-facility.html" },
          { en: "🏭 Custom ODM Desk ↗", id: "🏭 Produksi ODM ↗", href: "./foreveryoungdog/manufacturing-facility.html#odm-turnkey", odm: true }
        ],
        odmHref: "./foreveryoungdog/manufacturing-facility.html#odm-turnkey",
        href: "./foreveryoungdog/index.html"
      },
      {
        id: "nbs", photo: "./storage/photos/brand-nbs-photo.jpg", name: "N.B.S. (Nutri Balance System)", seg: "clinical", img: "./storage/corp/brand-nbs.svg",
        channels: ["Pet Shop", "Vet Clinic", "Distributor", "ODM R&D"],
        badgeEn: "SCIENTIFIC FORMULATION ENGINE", badgeId: "SISTEM FORMULASI NUTRISI ILMIAH",
        tagEn: "The Science Behind Their Vibrant Life.", tagId: "Sains Presisi di Balik Kehidupan Hewan yang Prima.",
        descEn: "SISTAR's core nutritional science platform calibrating amino acids, chelated Ca:P minerals, vitamins, and 3rd-gen microbiome synbiotics—powering Scarlett the Cat, Forever-Young Dog, and custom ODM partner lines.",
        descId: "Fondasi sains nutrisi inti SISTAR yang mengkalibrasi asam amino, mineral khelat Ca:P, vitamin, dan sinbiotik generasi ke-3 di balik lini Scarlett the Cat, Forever-Young Dog, serta proyek ODM mitra.",
        featEn: ["Precision amino-acid & Ca:P mineral calibration (AAFCO/FEDIAF)", "3rd-generation digestive microbiome & phyto-superfood matrix", "Core R&D engine powering /scarlettthecat & /foreveryoungdog ODM"],
        featId: ["Kalibrasi presisi asam amino & rasio mineral Ca:P (AAFCO/FEDIAF)", "Sinergi mikrobioma pencernaan generasi ke-3 & superfood", "Mesin R&D utama bagi lini ODM /scarlettthecat & /foreveryoungdog"],
        quickLinks: [
          { en: "N.B.S. Feline Lab (Scarlett) ↗", id: "Sains N.B.S. Kucing ↗", href: "./scarlettthecat/shop.html" },
          { en: "N.B.S. Canine Lab (Forever-Young) ↗", id: "Sains N.B.S. Anjing ↗", href: "./foreveryoungdog/shop.html" }
        ],
        href: "./brands.html#nbs"
      },
      {
        id: "botanical", photo: "./storage/photos/brand-botanical-photo.jpg", name: "Botanical Edition", seg: "wellness", img: "./storage/corp/brand-botanical.svg",
        channels: ["Pet Shop", "Pet Salon", "Lifestyle Mall"],
        badgeEn: "CLEAN PHYTONUTRIENT & HERBAL CARE", badgeId: "PERAWATAN BOTANI & HERBAL MURNI",
        tagEn: "Pure Plant-Derived Wellness for Sensitive Companions.", tagId: "Kebaikan Ekstrak Tumbuhan Murni untuk Kulit Sensitif.",
        descEn: "Plant-forward nutrition, hypoallergenic botanical shampoos, coat mists, and gentle daily hygiene essentials crafted without harsh sulfates, parabens, or synthetic dyes.",
        descId: "Rangkaian nutrisi nabati, sampo botani hipalergenik, mist bulu, dan produk kebersihan harian yang lembut tanpa sulfat keras, paraben, maupun pewarna sintetis.",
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
        descId: "Diproduksi di pabrik HACCP SAJO DONGAONE Korea (70+ thn) dan diimpor oleh PT. SISTAR Indonesia. Unggul dengan kibble 5mm Small Breed, 99,15% minyak hewani, cegah FLUTD, Soft Food Gen-2 & sampel 70g×150.",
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
        descId: "28 SKU nutrisi anjing, kucing, dan camilan fungsional Korea yang diimpor & didistribusikan oleh PT. SISTAR Indonesia—mulai dari Newell Grain-Free Super-Premium hingga New Blue Cat (7kg–20kg), Friend, Tom, dan lini Pro Kennel dengan proteksi margin B2B tanpa harga publik.",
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
        code: "CAT-03", photo: "./storage/photos/cat-03-petfood.jpg", grp: "nutrition", icon: "🥣", en: "Petfood (4 Live Korean Portals & ODM)", id: "Pakan Hewan (4 Portal Korea & ODM)",
        descEn: "Complete Korean nutrition & turnkey ODM spectrum across 4 dedicated portals: Scarlett the Cat (6 human-grade feline SKUs), Forever-Young Dog (12 human-grade canine SKUs), DAZZLE Super-Premium, and CA KOREA (27 dry retail-to-20kg bulk SKUs).",
        descId: "Spektrum lengkap pakan Korea & ODM melalui 4 portal khusus: Scarlett the Cat (6 SKU kucing human-grade), Forever-Young Dog (12 SKU anjing human-grade), DAZZLE Super-Premium, dan CA KOREA (27 SKU kering hingga bulk 20kg).",
        itemsEn: "Scarlett (6) • Forever-Young (12) • DAZZLE • CA KOREA (27) • ODM", itemsId: "Scarlett (6) • Forever-Young (12) • DAZZLE • CA KOREA (27) • ODM",
        contextLinks: [
          { en: "Scarlett Cat (6 SKUs & ODM) ↗", id: "Scarlett Cat (6 SKU & ODM) ↗", href: "./scarlettthecat/shop.html", odm: true },
          { en: "Forever-Young Dog (12 SKUs & ODM) ↗", id: "Forever-Young (12 SKU & ODM) ↗", href: "./foreveryoungdog/shop.html", odm: true },
          { en: "DAZZLE Super-Premium ↗", id: "Portal DAZZLE ↗", href: "./dazzle/index.html", warm: true },
          { en: "CA KOREA (2kg–20kg Bulk) ↗", id: "CA KOREA (2kg–20kg) ↗", href: "./ca-korea/shop.html" }
        ]
      },
      {
        code: "CAT-04", photo: "./storage/photos/cat-04-nutrients.jpg", grp: "nutrition", icon: "🧬", en: "Nutrients & Functional Care", id: "Suplemen & Nutrisi Fungsional",
        descEn: "3rd-gen synbiotics, Green-Lipped Mussel & Korean Red Ginseng functional diets (Forever-Young Dog), L-Theanine calming & hairball care (Scarlett), DAZZLE 2nd-Gen Functional Soft diets, and CA KOREA Newell 10-Variety Pet Snacks.",
        descId: "Sinbiotik generasi ke-3, diet fungsional Kerang Hijau & Ginseng Merah (Forever-Young), L-Theanine & kontrol hairball (Scarlett), DAZZLE Soft Food Gen-2, serta 10 varian Newell Pet Snack.",
        itemsEn: "Red Ginseng & Mussel • L-Theanine • Soft Gen-2 • Newell Treats", itemsId: "Ginseng & Kerang Hijau • L-Theanine • Soft Gen-2 • Camilan Newell",
        contextLinks: [
          { en: "Forever-Young Joint & Ginseng ↗", id: "Forever-Young Sendi & Ginseng ↗", href: "./foreveryoungdog/product__immune-defense-complex.html", odm: true },
          { en: "Scarlett No-Stress & Hairball ↗", id: "Scarlett Anti-Stres & Hairball ↗", href: "./scarlettthecat/product__no-stress-calming.html", odm: true },
          { en: "DAZZLE Soft Gen-2 ↗", id: "DAZZLE Soft Gen-2 ↗", href: "./dazzle/product-category__soft-food-gen-2.html", warm: true },
          { en: "Newell 10-in-1 Snacks ↗", id: "10 Varian Newell Snack ↗", href: "./ca-korea/category-treats.html" }
        ]
      },
      { code: "CAT-05", photo: "./storage/photos/cat-05-hygienic.jpg", grp: "care", icon: "🛡️", en: "Hygienic Items", id: "Produk Kebersihan (Hygienic Items)", descEn: "High-turnover daily sanitation consumables: training underpads, propolis dental/ear/eye care, bio-odor sprays, and clinic disinfectants.", descId: "Kebutuhan sanitasi harian berputaran cepat: underpad latihan, pembersih gigi/telinga/mata, penetral bau & disinfektan.", itemsEn: "Training Underpads • Oral/Ear/Eye Care • Bio Odor Sprays", itemsId: "Underpad Latihan • Pembersih Mulut/Telinga • Semprotan Bau" },
      { code: "CAT-06", photo: "./storage/photos/cat-06-litters.jpg", grp: "care", icon: "🐾", en: "Litters", id: "Pasir Kucing (Litters)", descEn: "Container-scale low-dust clumping bentonite and flushable plant tofu/cassava cat litters optimized for Volume AI Deals alongside cattery bulk petfood.", descId: "Pasir kucing bentonit rendah debu dan pasir organik tahu/singkong ramah toilet dengan skema harga volume kontainer/grosir.", itemsEn: "Tofu/Cassava Litter • Low-Dust Bentonite • FCL Deals", itemsId: "Pasir Tofu Organik • Bentonit Rendah Debu • Volume Kontainer" },
      {
        code: "CAT-07", photo: "./storage/photos/cat-07-grooming.jpg", grp: "general", icon: "✂️", en: "Grooming & Salon Aesthetics", id: "Grooming & Estetika Salon",
        descEn: "Botanical & Ayurvedic therapeutic spa shampoos and P.I.K. salon tools—paired with salon checkout nutrition add-ons: Forever-Young Bright Eye, Scarlett Salmon Coat, DAZZLE Tear-Stain Soft, and Newell reward snacks.",
        descId: "Sampo spa terapeutik Botani & Ayurveda serta alat salon P.I.K.—dipadukan produk kasir salon seperti Forever-Young Bright Eye, Scarlett Salmon Coat, DAZZLE Soft Tear-Stain, dan camilan Newell.",
        itemsEn: "Therapeutic Spa Baths • Pro Tools • Salon Checkout Coat/Eye Diets", itemsId: "Sampo Spa Terapeutik • Alat Pro • Nutrisi Bulu/Mata Kasir Salon",
        contextLinks: [
          { en: "Forever-Young Bright Eye ↗", id: "Forever-Young Mata & Noda ↗", href: "./foreveryoungdog/product__bright-eye-tear-care.html", odm: true },
          { en: "Scarlett Salmon & Blueberry Coat ↗", id: "Scarlett Kilau Bulu ↗", href: "./scarlettthecat/product__radiant-skin-coat.html", odm: true },
          { en: "DAZZLE Soft Tear-Stain ↗", id: "DAZZLE Soft Tear-Stain ↗", href: "./dazzle/product__soft-dog-food-dazzle-tear-stain.html", warm: true }
        ]
      },
      { code: "CAT-08", photo: "./storage/photos/cat-08-living.jpg", grp: "general", icon: "🏠", en: "Pet Living & General Items", id: "Pet Living & Kebutuhan Umum", descEn: "One-stop general pet merchandise: orthopedic beds, joint steps, bowls, IATA travel carriers, harnesses, fashion, and toys.", descId: "Produk gaya hidup one-stop distributor: kasur, tangga sendi, tempat makan, kandang travel IATA, harness, dan mainan.", itemsEn: "IATA Carriers • Beds & Steps • Toys, Bowls & Harnesses", itemsId: "Kandang Travel IATA • Kasur & Tangga • Mainan & Aksesori" },
      { code: "CAT-09", photo: "./storage/photos/cat-09-pettech.jpg", grp: "tech", icon: "🤖", en: "Pet-Tech & AI Solutions", id: "Pet-Tech & Solusi AI", descEn: "Smart IoT feeders/fountains, AI volume-wise B2B trading (sisMarket), map O2O salon/shop CRM (sisCart / Zoho), sisTV & EduSis.", descId: "Perangkat pintar IoT, grosir berbasis AI (sisMarket), booking peta O2O toko/salon (sisCart / Zoho), live commerce sisTV & EduSis.", itemsEn: "AI Volume Trading • Smart IoT • sisCart CRM • EduSis", itemsId: "Perdagangan Volume AI • IoT Pintar • CRM sisCart • EduSis" }
    ],

    keyFeatures: [
      { code: "KF-01", photo: "./storage/photos/kf-01-ai-commerce.jpg", tag: "AI INTELLIGENCE", en: "AI-Driven Commerce & Assortment", id: "Kecerdasan Buatan (AI) Bisnis & Katalog", descEn: "Predictive demand analytics, regional SKU matching, and smart B2B merchandising engineered by our dedicated IT company.", descId: "Analitik permintaan prediktif, pencocokan SKU wilayah, dan rekomendasi pintar karya perusahaan IT internal kami." },
      { code: "KF-02", photo: "./storage/photos/kf-02-smart-iot.jpg", tag: "PET TECH ECOSYSTEM", en: "Connected Pet Tech Hardware & SaaS", id: "Ekosistem Perangkat & Platform Pet Tech", descEn: "Uniting smart IoT pet appliances with map-based O2O salon/shop booking (sisCart + s-Quick) and live video commerce (sisTV.id).", descId: "Menyatukan perangkat pintar IoT dengan sistem booking O2O salon/toko (sisCart + s-Quick) dan live commerce (sisTV.id)." },
      { code: "KF-03", photo: "./storage/photos/kf-03-volume-cargo.jpg", tag: "AI VOLUME TRADING", en: "Volume-Wise Deal on AI Commerce / Trading", id: "Transaksi Volume Besar di AI Commerce / Trading", descEn: "Container, pallet, and regional B2B group-buy aggregation (sisMarket) across CA KOREA, DAZZLE, Scarlett, Forever-Young, and cat litters.", descId: "Agregasi pembelian kontainer, palet, dan group-buy regional (sisMarket) untuk CA KOREA, DAZZLE, Scarlett, Forever-Young, dan pasir kucing." },
      { code: "KF-04", photo: "./storage/photos/kf-04-global-network.jpg", tag: "GLOBAL PRESENCES", en: "Cross-Border Korea–Indonesia–Global Network", id: "Jaringan Lintas Negara Korea–Indonesia", descEn: "Direct export-import corridor linking verified Korean plants (SAJO DONGAONE, CA KOREA & 3-Zone Chain-Vey ODM Cleanrooms) with PT. SISTAR Indonesia.", descId: "Koridor ekspor-impor langsung yang menghubungkan pabrik resmi Korea (SAJO DONGAONE, CA KOREA & Ruang Bersih Chain-Vey ODM) dengan PT. SISTAR Indonesia." },
      { code: "KF-05", photo: "./storage/photos/kf-05-odm-factory.jpg", tag: "TURNKEY KOREAN ODM", en: "Private-Label ODM & In-House R&D (sisLab)", id: "Manufaktur Turnkey ODM & Pusat R&D (sisLab)", descEn: "Commission your own brand on our Scarlett (6 feline SKUs) & Forever-Young (12 canine SKUs) Korean human-grade lines—complete with HACCP/ISO 9001 & Team RA licensing.", descId: "Produksi merek eksklusif Anda di lini human-grade Korea Scarlett (6 SKU kucing) & Forever-Young (12 SKU anjing) lengkap sertifikasi HACCP/ISO 9001 & izin Team RA." },
      { code: "KF-06", photo: "./storage/photos/kf-06-trichannel.jpg", tag: "TRI-CHANNEL B2B", en: "Pet Shop • Pet Clinic • Pet Salon Synergy", id: "Sinergi Pet Shop • Klinik Hewan • Salon", descEn: "Tailored channel Offer Sheets, 50g/70g trial kits, Zero-SRP wholesale margin protection, VadeMecum counseling guides & IruKa Grooming School.", descId: "Offer Sheet khusus kanal, sampel 50g/70g, proteksi margin grosir Zero-SRP, panduan VadeMecum & Sekolah Grooming IruKa." }
    ],

    milestones: [
      { photo: "./storage/photos/mile-01-heritage.jpg", eraEn: "20+ YEARS FOUNDATION", eraId: "FONDASI 20+ TAHUN", en: "20 Years Beloved in Pet Healthcare", id: "20 Tahun Dipercaya di Kesehatan Hewan", descEn: "Two decades dedicated to animal healthcare, Korean & global brand distribution, ODM manufacturing, nationwide B2B sales networks, and online commerce.", descId: "Dua dekade dedikasi di kesehatan hewan, distribusi multi-brand Korea & global, manufaktur ODM, jaringan penjualan B2B nasional, dan bisnis online.", accent: false },
      { photo: "./storage/photos/mile-02-it-company.jpg", eraEn: "3 YEARS AGO • IT SPIN-OFF", eraId: "3 TAHUN LALU • PERUSAHAAN IT", en: "Dedicated IT Company Established", id: "Pendirian Perusahaan IT Khusus", descEn: "Founded an in-house IT company to engineer sisMarket, sisMall, sisPet, sisCart O2O booking CRM, sisTV broadcasting, and EduSis e-learning.", descId: "Mendirikan perusahaan IT khusus untuk membangun platform sisMarket, sisMall, sisPet, CRM O2O sisCart, sisTV, dan e-learning EduSis.", accent: false },
      { photo: "./storage/photos/mile-03-rnd-center.jpg", eraEn: "2 YEARS AGO • AI & R&D", eraId: "2 TAHUN LALU • AI & R&D CENTER", en: "AI PetTech, Manufacturing & R&D Center", id: "Peluncuran AI PetTech, Manufaktur & R&D Center", descEn: "Full-scale launch of AI PetTech solutions, dedicated manufacturing operations, and our Pet Healthcare R&D Center (sisLab).", descId: "Peluncuran penuh solusi AI PetTech, fasilitas manufaktur mandiri, dan Pusat R&D Kesehatan Hewan (sisLab).", accent: true },
      { photo: "./storage/photos/mile-04-global-hub.jpg", eraEn: "2026 & GLOBAL HORIZON", eraId: "2026 & EKSPANSI GLOBAL", en: "4 Live Korean Brand & ODM Portals", id: "4 Portal Aktif Brand & Turnkey ODM Korea", descEn: "Operating 4 interconnected Korean B2B & turnkey ODM portals (/dazzle, /ca-korea, /scarlettthecat & /foreveryoungdog) alongside 9 supply pillars.", descId: "Mengoperasikan 4 portal terpadu B2B & turnkey ODM Korea (/dazzle, /ca-korea, /scarlettthecat & /foreveryoungdog) bersama 9 pilar suplai.", accent: true }
    ]
  };
})();