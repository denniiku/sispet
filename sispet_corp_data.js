/* ==========================================================================
   sisPet Inc., *sc- sistar company — Master Bilingual Data Engine (EN / ID)
   Edit any brand, product category, milestone, or contact here to update
   the entire sispet.sistarcompany.com portal automatically.
   ========================================================================== */
(function () {
  "use strict";

  window.SISPET_CORP_DATA = {
    meta: {
      topIdentity: "sisPet Inc., *sc- sistar company",
      shortName: "SISPET Inc.",
      indonesiaEntity: "PT. SISTAR Indonesia",
      groupDivision: "sisPet, *sc- sistar company",
      slogan: "20 Years Beloved • Dedicated to Pet Healthcare & AI Pet-Tech Commerce",
      whatsappDisplay: "081 394 411 002",
      whatsappIntl: "6281394411002",
      email: "sispet@sistarcompany.com",
      domains: {
        sispet: "https://sispet.sistarcompany.com",
        sistar: "https://sistarcompany.com",
        ptSistar: "https://sistarcompany.com/pt-sistar-indonesia/",
        medix: "https://sistar-medix.sistarcompany.com",
        dazzle: "/dazzle/"
      },
      regionalHubs: ["JKT", "BGR", "TGR", "BKS", "BDG", "SMR", "SBY", "MDN", "BLI", "SLW", "KR-R&D"]
    },

    ui: {
      en: {
        topBadge: "20+ YRS PET HEALTHCARE",
        navHome: "Home",
        navBrands: "Our Brands (8)",
        navSolutions: "Products & AI Tech",
        navPartnership: "B2B & ODM",
        navAbout: "20-Yr Heritage",
        navContact: "Contact",
        hdrCta: "B2B Partner Desk",
        ftrAbout: "20-year beloved animal healthcare, multi-brand supplier, nationwide distributor, ODM manufacturer, and AI Pet-Tech commerce group operating across Korea, Indonesia (PT. SISTAR Indonesia), and global markets.",
        ftrColBrands: "SISTAR Pet Brands",
        ftrColSolutions: "Supply & Tech Pillars",
        ftrColContact: "Official B2B Desk",
        ftrCopyright: "© 2026 sisPet Inc., *sc- sistar company & PT. SISTAR Indonesia. All Rights Reserved.",
        waBtnLabel: "B2B & ODM Desk",
        waHdrTitle: "sisPet Inc. • PT. SISTAR Indonesia",
        waHdrSub: "Direct B2B Sales, Procurement & Development",
        waOpt1Title: "B2B Distribution & Volume Deal",
        waOpt1Sub: "Wholesale, Pet Shop, Vet Clinic & Salon Supply",
        waOpt2Title: "ODM Manufacturing & Co-Brand",
        waOpt2Sub: "Private Label, R&D Formulation & Sourcing",
        waOpt3Title: "AI / Pet-Tech & Platform Dev",
        waOpt3Sub: "AI Trading, Smart Tech & Ecosystem Partnership"
      },
      id: {
        topBadge: "20+ THN KESEHATAN HEWAN",
        navHome: "Beranda",
        navBrands: "Brand Kami (8)",
        navSolutions: "Produk & AI Tech",
        navPartnership: "Kemitraan B2B & ODM",
        navAbout: "20 Thn Milestone",
        navContact: "Kontak",
        hdrCta: "Mitra B2B",
        ftrAbout: "Grup kesehatan hewan terpercaya selama 20 tahun—pemilik portofolio brand, distributor nasional, manufaktur ODM, dan pelopor AI Pet-Tech Commerce yang beroperasi di Korea, Indonesia (PT. SISTAR Indonesia), serta pasar global.",
        ftrColBrands: "Portofolio Brand SISTAR",
        ftrColSolutions: "Produk & Solusi AI",
        ftrColContact: "Meja Resmi B2B",
        ftrCopyright: "© 2026 sisPet Inc., *sc- sistar company & PT. SISTAR Indonesia. Hak Cipta Dilindungi.",
        waBtnLabel: "Meja B2B & ODM",
        waHdrTitle: "sisPet Inc. • PT. SISTAR Indonesia",
        waHdrSub: "Penjualan B2B, Pengadaan & Pengembangan Bisnis",
        waOpt1Title: "Distribusi B2B & Volume Deal",
        waOpt1Sub: "Suplai Grosir, Pet Shop, Klinik Hewan & Salon",
        waOpt2Title: "Manufaktur ODM & Pengembangan Brand",
        waOpt2Sub: "Private Label, Formulasi R&D & Pengadaan",
        waOpt3Title: "Kemitraan AI / Pet-Tech & Platform",
        waOpt3Sub: "AI Commerce, Perangkat Pintar & Ekosistem"
      }
    },

    kpis: [
      {
        num: "20+ YRS",
        label: { en: "Beloved in Pet Healthcare", id: "Dedikasi Kesehatan Hewan" },
        sub: { en: "Distribution • ODM • Nationwide Network", id: "Distribusi • ODM • Jaringan Nasional" }
      },
      {
        num: "8 BRANDS",
        label: { en: "Proprietary & Imported Portfolio", id: "Portofolio Brand Unggulan" },
        sub: { en: "Nutrition • Clinical • Botanical • Lifestyle", id: "Nutrisi • Klinis • Botani • Gaya Hidup" }
      },
      {
        num: "9 PILLARS",
        label: { en: "Full-Spectrum Pet & AI Catalog", id: "Kategori Produk & Solusi AI" },
        sub: { en: "Vaccines & Diagnostics to Pet-Tech", id: "Vaksin & Diagnostik hingga Pet-Tech" }
      },
      {
        num: "AI + R&D",
        label: { en: "IT Corp (3Y) & AI PetTech R&D (2Y)", id: "Perusahaan IT (3Th) & R&D AI (2Th)" },
        sub: { en: "Volume-Wise AI Commerce & Manufacturing", id: "Perdagangan Volume AI & Pabrikasi" }
      }
    ],

    /* ======================================================================
       8 CORE BRANDS OF SISTAR (Drive Insights + US Brand-House Draft Tone)
       ====================================================================== */
    brands: [
      {
        id: "scarlett",
        name: "Scarlett the Cat",
        accent: "#8C1822",
        segment: "nutrition",
        channels: ["Pet Shop", "Online Retail", "Cattery"],
        badge: { en: "FELINE CULINARY NUTRITION", id: "NUTRISI KULINER KUCING" },
        tagline: { en: "Where Every Meal is Magic — Nutrition for a Noble Spirit.", id: "Keajaiban Nutrisi di Setiap Sajian untuk Kucing Anggun." },
        desc: {
          en: "Crafted with reverence for the discerning feline palate. Powered by SISTAR's Nutri Balance System, Scarlett transforms human-grade salmon, clean poultry, and antioxidant berries into grain-free holistic recipes supporting urinary wellness and radiant coats.",
          id: "Dirancang khusus untuk selera kucing yang istimewa. Didukung Nutri Balance System SISTAR, Scarlett memadukan salmon human-grade, ayam pilihan, dan buah beri antioksidan menjadi nutrisi holistik untuk kesehatan kemih dan kilau bulu."
        },
        features: {
          en: ["Human-grade protein & Omega-3/6 glow complex", "Urinary pH & hairball digestive balance", "Restrained luxury packaging built for specialty retail"],
          id: ["Protein berkualitas tinggi & kompleks kilau bulu Omega-3/6", "Keseimbangan pH saluran kemih & pencernaan hairball", "Desain kemasan elegan untuk rak pet shop premium"]
        },
        href: "brands.html#scarlett"
      },
      {
        id: "forever-young",
        name: "Forever Young Dog",
        accent: "#D97706",
        segment: "nutrition",
        channels: ["Pet Shop", "Vet Clinic", "Breeder"],
        badge: { en: "CANINE LONGEVITY & VITALITY", id: "VITALITAS & UMUR PANJANG ANJING" },
        tagline: { en: "Active Longevity, Cellular Vitality & Lifelong Mobility.", id: "Vitalitas Seluler, Mobilitas Sendi & Kesehatan Jangka Panjang." },
        desc: {
          en: "Modeled on leading US canine longevity nutrition standards, Forever Young Dog delivers targeted joint cartilage protection, cardiovascular support, and bioavailable antioxidants so companion dogs stay energetic from puppyhood through golden senior years.",
          id: "Mengacu pada standar nutrisi umur panjang anjing terkemuka di AS, Forever Young Dog melindungi tulang rawan sendi, kesehatan jantung, dan daya tahan antioksidan agar anjing tetap aktif di setiap tahap usia."
        },
        features: {
          en: ["Joint mobility & muscle preservation matrix", "Cellular antioxidant & immune defense", "High-velocity daily wellness SKU for B2B retailers"],
          id: ["Matriks pelindung sendi & pemeliharaan otot aktif", "Pertahanan antioksidan seluler & sistem imun", "Lini kesehatan harian dengan perputaran ritel tinggi"]
        },
        href: "brands.html#forever-young"
      },
      {
        id: "nbs",
        name: "N.B.S. (Nutri Balance System)",
        accent: "#145DA0",
        segment: "clinical",
        channels: ["Pet Shop", "Vet Clinic", "Distributor"],
        badge: { en: "SCIENTIFIC FORMULATION ENGINE", id: "SISTEM FORMULASI NUTRISI ILMIAH" },
        tagline: { en: "The Science Behind Their Vibrant Life.", id: "Sains Presisi di Balik Kehidupan Hewan yang Prima." },
        desc: {
          en: "SISTAR's core nutritional science architecture and multi-species dietary brand. N.B.S. calibrates essential amino acids, chelated minerals, vitamins, and microbiome synbiotics to establish a reliable daily benchmark for distributors and ODM partners.",
          id: "Fondasi sains nutrisi inti milik SISTAR. N.B.S. mengkalibrasi rasio asam amino esensial, mineral khelat, vitamin, dan sinbiotik mikrobioma untuk menghadirkan standar gizi harian yang terukur bagi distributor dan mitra ODM."
        },
        features: {
          en: ["Precision amino-acid & mineral calibration", "3rd-generation digestive microbiome support", "Scalable core architecture for B2B & ODM lines"],
          id: ["Kalibrasi presisi asam amino & keseimbangan mineral", "Dukungan mikrobioma pencernaan generasi ke-3", "Platform nutrisi terukur untuk distribusi B2B & ODM"]
        },
        href: "brands.html#nbs"
      },
      {
        id: "botanical",
        name: "Botanical Edition",
        accent: "#15803D",
        segment: "wellness",
        channels: ["Pet Shop", "Pet Salon", "Lifestyle Mall"],
        badge: { en: "CLEAN PHYTONUTRIENT & HERBAL CARE", id: "PERAWATAN BOTANI & HERBAL MURNI" },
        tagline: { en: "Pure Plant-Derived Wellness for Sensitive Companions.", id: "Kebaikan Ekstrak Tumbuhan Murni untuk Kulit & Pencernaan Sensitif." },
        desc: {
          en: "Clean-label botanical nutrition, grooming washes, and gentle daily hygiene products enriched with soothing plant extracts and natural essential oils—crafted for eco-conscious pet parents and modern grooming boutiques.",
          id: "Rangkaian nutrisi berlabel bersih, sampo botani, dan perawatan kebersihan harian dari ekstrak tumbuhan alami serta minyak esensial lembut—ideal bagi hewan sensitif dan butik pet shop modern."
        },
        features: {
          en: ["Hypoallergenic plant extracts & soothing botanicals", "Free from harsh sulfates, parabens & synthetic dyes", "Cross-category synergy across food, bath & hygiene"],
          id: ["Ekstrak tumbuhan hipoalergenik yang menenangkan kulit", "Bebas sulfat keras, paraben, dan pewarna sintetis", "Sinergi lintas kategori: nutrisi, mandi & kebersihan"]
        },
        href: "brands.html#botanical"
      },
      {
        id: "clinical",
        name: "Clinical Edition",
        accent: "#0284C7",
        segment: "clinical",
        channels: ["Vet Clinic", "Animal Hospital", "Pharmacy"],
        badge: { en: "VETERINARY EXCLUSIVE & RECOVERY", id: "KHUSUS KLINIK HEWAN & PEMULIHAN" },
        tagline: { en: "Evidence-Based Clinical Support for Veterinary Practice.", id: "Solusi Nutrisi & Perawatan Klinis Berbasis Bukti Veteriner." },
        desc: {
          en: "Developed in alignment with SISTAR R&D and veterinary healthcare standards, Clinical Edition supplies targeted recovery nutrition, dermatological therapeutics, diagnostics-linked supplements, and clinic-exclusive care protocols.",
          id: "Dikembangkan selaras dengan pusat R&D SISTAR dan standar medis veteriner untuk menyuplai nutrisi pemulihan, perawatan dermatologi, suplemen klinis, dan protokol eksklusif rumah sakit/klinik hewan."
        },
        features: {
          en: ["Renal, urinary, gastrointestinal & dermal focus", "Designed for Vet Corner & doctor counseling", "Synergy with SISTAR Diagnostics & Medix division"],
          id: ["Fokus dukungan ginjal, kemih, pencernaan & dermatologi", "Dirancang untuk konseling dokter hewan & Vet Corner", "Terintegrasi dengan lini Diagnostik & SISTAR Medix"]
        },
        href: "brands.html#clinical"
      },
      {
        id: "ayurvedic",
        name: "Ayurvedic Therapy",
        accent: "#7C3AED",
        segment: "wellness",
        channels: ["Pet Salon", "Pet Spa", "Vet Derm"],
        badge: { en: "HOLISTIC SPA & DERMAL THERAPY", id: "TERAPI SPA HOLISTIK & KULIT" },
        tagline: { en: "Ancient Herbal Balance Meets Therapeutic Pet Grooming.", id: "Warisan Herbal Ayurveda untuk Grooming Terapeutik Profesional." },
        desc: {
          en: "Elevates ordinary pet bathing into high-margin Therapeutic Grooming. Formulated with neem, turmeric, ashwagandha, and aromatic botanicals to calm irritated skin, detoxify pores, and create signature repeat-visit salon spa menus.",
          id: "Mengubah layanan mandi biasa menjadi Grooming Terapeutik bernilai tinggi. Mengandung neem, kunyit, ashwagandha, dan herbal aromatik untuk menenangkan kulit iritasi serta meningkatkan kunjungan ulang pelanggan salon."
        },
        features: {
          en: ["Professional salon gallon & retail home-care sizes", "Standardized Therapeutic Grooming spa protocols", "Boosts salon ticket value & customer retention"],
          id: ["Tersedia ukuran galon profesional salon & ritel rumah", "Dilengkapi protokol standar Therapeutic Grooming", "Meningkatkan nilai layanan & loyalitas pelanggan salon"]
        },
        href: "brands.html#ayurvedic"
      },
      {
        id: "iruka",
        name: "IruKa is Back",
        accent: "#E85D2A",
        segment: "ecosystem",
        channels: ["Pet Salon", "Pet Shop", "Academy", "Franchise"],
        badge: { en: "FLAGSHIP ECOSYSTEM • P.I.K. HERITAGE", id: "EKOSISTEM IKONIK • IRUKA PETCARE" },
        tagline: { en: "The Beloved PetCare Icon Returns — Products, Academy, Salon & Travel.", id: "Kembalinya Ikon PetCare Terpercaya — Produk, Akademi, Salon & Travel." },
        desc: {
          en: "Building on IRUKA PetCare Group (ILoveIruka.com & P.I.K. Product of Iruka Korea), 'IruKa is Back' unites professional grooming tools, general pet living goods, Grooming School & Certification, O2O shop/salon franchising, and Pet Travel Indonesia.",
          id: "Melanjutkan kiprah IRUKA PetCare Group (ILoveIruka.com & P.I.K. Korea), 'IruKa is Back' menyatukan produk perawatan & living, Sekolah Grooming bersertifikat, kemitraan waralaba Shop/Salon/Vet, serta layanan Pet Travel Indonesia."
        },
        features: {
          en: ["Grooming School curriculum & certification programs", "Salon/Shop/Vet Corner O2O franchise & sisCart CRM", "General pet living items, equipment & Pet Travel"],
          id: ["Kurikulum Sekolah Grooming & sertifikasi profesional", "Model kemitraan Salon/Shop/Vet Corner & CRM sisCart", "Produk kebutuhan harian hewan, peralatan & Pet Travel"]
        },
        href: "brands.html#iruka"
      },
      {
        id: "dazzle",
        name: "Dazzle",
        accent: "#10281F",
        segment: "nutrition",
        channels: ["Pet Shop", "Vet Clinic", "Pet Salon", "Sub-Distributor"],
        badge: { en: "KOREAN SUPER-PREMIUM • LIVE PORTAL", id: "SUPER-PREMIUM KOREA • PORTAL AKTIF" },
        tagline: { en: "Beyond Science, It's DAZZLE — 100% Pork-Free Korean Super-Premium.", id: "100% Super-Premium Korea Bebas Babi (Pork-Free) & Sinbiotik Gen-3." },
        desc: {
          en: "Manufactured at SAJO DONGAONE's 70-year HACCP facility in Korea and officially imported by PT. SISTAR Indonesia. Features Small Breed 5mm micro-kibble, 99.15% animal oil + DAZZLE PREMIX, Feline FLUTD shield, and 70g×150 B2B sample engines.",
          id: "Diproduksi di pabrik HACCP SAJO DONGAONE Korea (70+ tahun) dan diimpor resmi oleh PT. SISTAR Indonesia. Unggul dengan kibble 5mm Small Breed, 99,15% minyak hewani, cegah FLUTD kucing, dan sistem sampel B2B 70g×150."
        },
        features: {
          en: ["SAJO DONGAONE HACCP • MAFRA Health Cert • KFIA COA", "100% Pork-Free & NO AIR-HOLE tropical barrier bags", "1.50 Kg, 15.00 Kg & 70g×150EA (10.50 Kg) B2B SKUs"],
          id: ["Sertifikasi SAJO HACCP, Karantina MAFRA & Lab COA", "100% Pork-Free & kemasan kedap udara NO AIR-HOLE", "Tersedia SKU B2B 1.50 Kg, 15.00 Kg & Sampel 70g×150"]
        },
        href: "/dazzle/"
      }
    ],

    /* ======================================================================
       9 PRODUCT & SOLUTION CATEGORIES (US Supplier/Distributor Spectrum)
       ====================================================================== */
    categories: [
      {
        code: "CAT-01",
        group: "medical",
        icon: "💉",
        name: { en: "Vaccines", id: "Vaksin Hewan (Vaccines)" },
        desc: {
          en: "Preventive companion animal biologicals and cold-chain-managed immunization lines supplied to licensed veterinary clinics and animal hospitals.",
          id: "Produk biologis pencegahan penyakit hewan kesayangan dengan manajemen rantai dingin (cold-chain) terstandar untuk klinik dan rumah sakit hewan."
        },
        items: { en: "Core Canine/Feline Vaccines • Cold-Chain Logistics • Vet Technical Support", id: "Vaksin Inti Anjing/Kucing • Logistik Rantai Dingin • Dukungan Teknis Vet" }
      },
      {
        code: "CAT-02",
        group: "medical",
        icon: "🔬",
        name: { en: "Diagnostics", id: "Diagnostik Veteriner (Diagnostics)" },
        desc: {
          en: "Rapid point-of-care (POC) diagnostic test kits, hematology/biochemistry analyzers, and infectious disease screening tools in synergy with SISTAR Medix.",
          id: "Kit uji cepat (rapid test POC), perangkat analisis laboratorium klinik, dan deteksi dini penyakit menular bekerja sama dengan divisi SISTAR Medix."
        },
        items: { en: "Rapid Antigen/Antibody Kits • POC Analyzers • Preventive Screening", id: "Rapid Test Kit • Alat Analisis POC • Skrining Kesehatan Klinik" }
      },
      {
        code: "CAT-03",
        group: "nutrition",
        icon: "🥣",
        name: { en: "Petfood", id: "Pakan Hewan (Petfood)" },
        desc: {
          en: "Complete portfolio of extruded super-premium dry kibble, 2nd-gen slow-baked soft diets, gourmet wet pouches/cans, and breed/life-stage formulas.",
          id: "Rangkaian lengkap dry food super-premium, soft food panggang suhu rendah generasi ke-2, pakan basah gourmet, serta formula khusus ras dan usia."
        },
        items: { en: "Super-Premium Dry • Functional Soft • Wet Food • Bulk Breeder Sacks", id: "Dry Food Super-Premium • Soft Food Fungsional • Wet Food • Kemasan Bulk" }
      },
      {
        code: "CAT-04",
        group: "nutrition",
        icon: "🧬",
        name: { en: "Nutrients & Supplements", id: "Nutrisi & Suplemen (Nutrients)" },
        desc: {
          en: "Targeted clinical nutraceuticals, 3rd-gen synbiotics, joint cartilage (Boswellia/MSM), tear-stain/respiratory care, recovery gels, and functional treats.",
          id: "Nutraseutikal terarah, sinbiotik generasi ke-3, suplemen sendi, perawatan mata/pernapasan, gel pemulihan, dan camilan fungsional."
        },
        items: { en: "3rd-Gen Probiotics • Joint & Coat Actives • Functional Treats & Gels", id: "Probiotik Gen-3 • Suplemen Sendi & Bulu • Camilan & Gel Fungsional" }
      },
      {
        code: "CAT-05",
        group: "care",
        icon: "🛡️",
        name: { en: "Hygienic Items", id: "Produk Kebersihan (Hygienic Items)" },
        desc: {
          en: "High-turnover daily sanitation essentials: antimicrobial ear/eye/dental cleansers, bio-enzymatic odor eliminators, training pads, and clinic disinfectants.",
          id: "Kebutuhan sanitasi harian dengan perputaran cepat: pembersih telinga/mata/gigi, penetral bau bio-enzim, underpad latihan, dan disinfektan klinik."
        },
        items: { en: "Training Pads • Dental/Ocular/Ear Care • Bio Odor Sprays & Wipes", id: "Underpad Hewan • Pembersih Gigi/Mata/Telinga • Semprotan Anti-Bau & Tisu" }
      },
      {
        code: "CAT-06",
        group: "care",
        icon: "🐾",
        name: { en: "Litters", id: "Pasir Kucing (Litters)" },
        desc: {
          en: "Ultra-clumping 99% dust-free bentonite, flushable plant-based tofu/cassava litters, and activated-carbon ammonia control for clean indoor homes.",
          id: "Pasir kucing bentonit bebas debu dengan daya gumpal instan, pasir organik tahu/singkong ramah lingkungan, serta pengunci bau amonia karbon aktif."
        },
        items: { en: "Plant Tofu/Cassava Litter • Dust-Free Bentonite • Container Volume Deals", id: "Pasir Tofu Organik • Bentonit Bebas Debu • Suplai Volume Kontainer/Grosir" }
      },
      {
        code: "CAT-07",
        group: "general",
        icon: "✂️",
        name: { en: "Grooming & Salon Aesthetics", id: "Grooming & Estetika Salon" },
        desc: {
          en: "Botanical & Ayurvedic therapeutic shampoos, medicated clinic washes, coat conditioners, clippers, shears, dryers, and professional salon toolkits.",
          id: "Sampo terapeutik Botani & Ayurveda, sampo medis klinik, kondisioner bulu, alat cukur profesional, pengering, dan perlengkapan salon lengkap."
        },
        items: { en: "Therapeutic Spa Shampoos • Salon Galons • Professional Clippers & Tools", id: "Sampo Spa Terapeutik • Kemasan Galon Salon • Peralatan Grooming Pro" }
      },
      {
        code: "CAT-08",
        group: "general",
        icon: "🏠",
        name: { en: "Pet Living & General Merchandise", id: "Pet Living & Kebutuhan Umum" },
        desc: {
          en: "Curated lifestyle merchandise modeled on US one-stop distributors: ergonomic bowls, IATA travel carriers, orthopedic beds, harnesses, and interactive toys.",
          id: "Produk gaya hidup one-stop distributor: tempat makan ergonomis, tas/kandang travel IATA, kasur nyaman, tali tuntun, dan mainan interaktif."
        },
        items: { en: "Travel Carriers & Collars • Bedding & Steps • Interactive Toys & Bowls", id: "Kandang Travel & Harness • Kasur & Tangga • Mainan & Tempat Makan" }
      },
      {
        code: "CAT-09",
        group: "tech",
        icon: "🤖",
        name: { en: "Pet-Tech & AI Solutions", id: "Pet-Tech & Solusi AI" },
        desc: {
          en: "Smart feeders/fountains, AI health triage, AI-powered B2B volume trading & group-buying (sisMarket), salon/clinic O2O booking CRM (sisCart), and EduSis academy.",
          id: "Perangkat IoT pintar, pemantauan kesehatan AI, perdagangan grosir berbasis AI (sisMarket), sistem booking/CRM O2O toko & salon (sisCart), serta e-learning EduSis."
        },
        items: { en: "AI Volume Trading • Smart IoT Devices • sisCart O2O CRM • EduSis Academy", id: "Perdagangan Volume AI • Perangkat IoT Pintar • CRM sisCart • Akademi EduSis" }
      }
    ],

    /* ======================================================================
       6 CORE KEY FEATURES
       ====================================================================== */
    keyFeatures: [
      {
        code: "KF-01",
        tag: "AI INTELLIGENCE",
        title: { en: "AI-Driven Commerce & Assortment", id: "Kecerdasan Buatan (AI) Bisnis & Katalog" },
        desc: {
          en: "Predictive demand analytics, regional SKU matching, automated reorder forecasting, and smart merchandising intelligence built by our dedicated IT subsidiary.",
          id: "Analitik permintaan prediktif, pencocokan SKU per wilayah, estimasi stok otomatis, dan sistem rekomendasi pintar yang dikembangkan oleh perusahaan IT internal kami."
        }
      },
      {
        code: "KF-02",
        tag: "PET TECH ECOSYSTEM",
        title: { en: "Connected Pet Tech Hardware & SaaS", id: "Ekosistem Perangkat & Platform Pet Tech" },
        desc: {
          en: "Bridging smart IoT care devices with O2O salon/clinic booking (sisCart), digital health profiles, and live commerce broadcasting (sisTV.id).",
          id: "Menghubungkan perangkat keras perawatan pintar dengan sistem reservasi O2O salon/klinik (sisCart), profil kesehatan digital, dan live commerce (sisTV.id)."
        }
      },
      {
        code: "KF-03",
        tag: "AI VOLUME TRADING",
        title: { en: "Volume-Wise Deal on AI Commerce / Trading", id: "Transaksi Volume Besar di AI Commerce / Trading" },
        desc: {
          en: "Dynamic pallet, container, and regional group-buy aggregation (sisMarket) giving B2B buyers direct principal/importer volume economics and protected margins.",
          id: "Agregasi pembelian kolektif (group-buy), palet, hingga kontainer melalui platform AI Trading (sisMarket) untuk efisiensi harga pengadaan dan margin mitra terbaik."
        }
      },
      {
        code: "KF-04",
        tag: "GLOBAL PRESENCES",
        title: { en: "Cross-Border Global & Nationwide Network", id: "Jaringan Global & Distribusi Nasional" },
        desc: {
          en: "Seamless cross-border corridor uniting Korean R&D/manufacturing, Singapore/global sourcing hubs, and PT. SISTAR Indonesia's nationwide regional sales coverage.",
          id: "Koridor perdagangan lintas negara yang menyatukan R&D/manufaktur Korea, jaringan pengadaan global, serta distribusi nasional PT. SISTAR Indonesia."
        }
      },
      {
        code: "KF-05",
        tag: "ODM MANUFACTURING",
        title: { en: "Turnkey ODM / OEM & In-House R&D Center", id: "Manufaktur ODM / OEM & Pusat R&D" },
        desc: {
          en: "End-to-end product creation—from custom clinical/botanical formulation at our R&D Center and localized packaging to regulatory registration (RA) and mass production.",
          id: "Pengembangan produk menyeluruh—mulai dari formulasi khusus di Pusat R&D, desain kemasan lokal, perizinan regulasi (RA), hingga produksi massal terstandar."
        }
      },
      {
        code: "KF-06",
        tag: "TRI-CHANNEL B2B",
        title: { en: "Pet Shop • Pet Clinic • Pet Salon Synergy", id: "Sinergi Pet Shop • Klinik Hewan • Salon" },
        desc: {
          en: "Tailored commercial packages, VadeMecum counseling guides, Therapeutic Grooming protocols, and Grooming School certification empowering offline & online partners.",
          id: "Paket komersial khusus, panduan konseling VadeMecum, protokol Therapeutic Grooming, dan sertifikasi Sekolah Grooming untuk mendukung kesuksesan mitra."
        }
      }
    ],

    /* ======================================================================
       20-YEAR MILESTONE & TRANSFORMATION TIMELINE
       ====================================================================== */
    milestones: [
      {
        era: { en: "20+ YEARS FOUNDATION", id: "FONDASI 20+ TAHUN" },
        title: { en: "20 Years Beloved in Pet Healthcare", id: "20 Tahun Dipercaya di Industri Kesehatan Hewan" },
        desc: {
          en: "Built two decades of deep market trust across multi-brand importation, ODM product development, nationwide offline B2B sales networks (clinics, pet shops, salons), and early online commerce.",
          id: "Membangun kepercayaan pasar selama dua dekade melalui distribusi multi-brand, pengembangan produk ODM, jaringan penjualan B2B nasional (klinik, pet shop, salon), dan bisnis online."
        },
        accent: false
      },
      {
        era: { en: "3 YEARS AGO • DIGITAL SPIN-OFF", id: "3 TAHUN LALU • EKSPANSI IT" },
        title: { en: "Dedicated IT Company Established", id: "Pendirian Perusahaan IT Khusus" },
        desc: {
          en: "Established an independent IT engineering company to build proprietary digital commerce platforms (sisMarket, sisMall, sisPet), O2O shop/salon CRM (sisCart), and e-learning architecture (EduSis).",
          id: "Mendirikan perusahaan teknologi informasi (IT) khusus untuk membangun platform komersial digital (sisMarket, sisMall, sisPet), CRM O2O (sisCart), dan sistem e-learning (EduSis)."
        },
        accent: false
      },
      {
        era: { en: "2 YEARS AGO • TECH & R&D LAUNCH", id: "2 TAHUN LALU • PELUNCURAN AI & R&D" },
        title: { en: "AI PetTech, Manufacturing & R&D Center", id: "Peluncuran Penuh AI PetTech, Manufaktur & R&D Center" },
        desc: {
          en: "Full-scale launch of AI PetTech solutions, dedicated manufacturing operations, and our Pet Healthcare R&D Center—integrating clinical formulation science with AI-driven volume trading.",
          id: "Peluncuran penuh solusi AI PetTech, fasilitas manufaktur mandiri, dan Pusat R&D Kesehatan Hewan—menggabungkan sains formulasi klinis dengan perdagangan grosir berbasis AI."
        },
        accent: true
      },
      {
        era: { en: "PRESENT & NEXT HORIZON", id: "SAAT INI & EKSPANSI GLOBAL" },
        title: { en: "Global Brand House & AI B2B Hub", id: "Rumah Brand Global & Pusat B2B AI" },
        desc: {
          en: "Scaling 8 core SISTAR brands, 9 product/tech pillars, and cross-border B2B/ODM partnerships led by sisPet Inc. (*sc- sistar company), PT. SISTAR Indonesia, and SISTAR Medix.",
          id: "Mengakselerasi 8 brand utama SISTAR, 9 kategori produk/teknologi, serta kemitraan B2B & ODM lintas negara bersama sisPet Inc. (*sc- sistar company), PT. SISTAR Indonesia, dan SISTAR Medix."
        },
        accent: true
      }
    ],

    /* ======================================================================
       SISTAR CORPORATE & DIGITAL PLATFORM ECOSYSTEM
       ====================================================================== */
    ecosystem: [
      {
        name: "SISTAR Company (*SC)",
        url: "https://sistarcompany.com",
        tag: "CORPORATE HQ",
        desc: {
          en: "Parent corporate group ('Makes Meaningful Differences in Life') overseeing global healthcare, regional subsidiaries, including PT. SISTAR Indonesia.",
          id: "Grup induk perusahaan ('Makes Meaningful Differences in Life') yang menaungi bisnis kesehatan global dan PT. SISTAR Indonesia."
        }
      },
      {
        name: "SISTAR Medix",
        url: "https://sistar-medix.sistarcompany.com",
        tag: "MEDICAL & DIAGNOSTICS",
        desc: {
          en: "Medical & clinical diagnostics division driving bioscience, diagnostic kits, and healthcare technology synergy with sisPet Veterinary Diagnostics.",
          id: "Divisi medis & diagnostik klinis yang memperkuat sinergi biosains, alat uji diagnostik, dan teknologi kesehatan bersama sisPet."
        }
      },
      {
        name: "DAZZLE Super-Premium Portal",
        url: "/dazzle/",
        tag: "LIVE BRAND PORTAL",
        desc: {
          en: "Dedicated Indonesia B2B & clinical showcase for DAZZLE 100% Korean Super-Premium Pet Nutrition (SAJO DONGAONE HACCP, Small Breed 5mm, 100% Pork-Free).",
          id: "Portal resmi B2B & referensi nutrisi klinis DAZZLE Super-Premium Korea di Indonesia (Pabrik SAJO DONGAONE HACCP, Small Breed 5mm, 100% Pork-Free)."
        }
      },
      {
        name: "sisMarket • sisMall • sisCart • EduSis",
        url: "partnership.html",
        tag: "O2O & AI COMMERCE PLATFORMS",
        desc: {
          en: "Integrated commercial suite connecting B2B wholesale group-buying (sisMarket), curated retail (sisPet/sisMall), salon/shop CRM (sisCart), broadcasting (sisTV), and Iruka Grooming Academy.",
          id: "Rangkaian platform terpadu yang menghubungkan grosir B2B (sisMarket), ritel terkurasi (sisPet/sisMall), booking O2O (sisCart), live commerce (sisTV), dan Akademi Grooming Iruka."
        }
      }
    ]
  };
})();