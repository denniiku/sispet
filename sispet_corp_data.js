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
        dazzle: "./dazzle/index.html"
      }
    },
    kpis: [
      { num: "20+ YRS", en: "Beloved in Pet Healthcare", id: "Dedikasi Kesehatan Hewan", subEn: "Distribution • ODM • Nationwide Network", subId: "Distribusi • ODM • Jaringan Nasional" },
      { num: "8 BRANDS", en: "SISTAR Core Brand Portfolio", id: "8 Brand Unggulan SISTAR", subEn: "Nutrition • Clinical • Botanical • Salon", subId: "Nutrisi • Klinis • Botani • Salon" },
      { num: "9 PILLARS", en: "Full-Spectrum Supply & Tech", id: "9 Kategori Produk & AI", subEn: "Vaccines & Diagnostics to Pet-Tech", subId: "Vaksin & Diagnostik hingga Pet-Tech" },
      { num: "AI + R&D", en: "IT Corp (3Y) & AI R&D (2Y)", id: "Perusahaan IT (3Th) & R&D AI (2Th)", subEn: "Volume-Wise AI Trading & ODM Mfg.", subId: "AI Volume Trading & Manufaktur ODM" }
    ],
    brands: [
      {
        id: "scarlett", name: "Scarlett the Cat", seg: "nutrition", img: "./storage/corp/brand-scarlett.svg",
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
        id: "forever-young", name: "Forever Young Dog", seg: "nutrition", img: "./storage/corp/brand-forever-young.svg",
        channels: ["Pet Shop", "Vet Clinic", "Breeder"],
        badgeEn: "CANINE LONGEVITY & VITALITY", badgeId: "VITALITAS & UMUR PANJANG ANJING",
        tagEn: "Active Longevity, Cellular Vitality & Lifelong Mobility.", tagId: "Vitalitas Seluler, Mobilitas Sendi & Kesehatan Jangka Panjang.",
        descEn: "Modeled on leading US canine longevity nutrition standards, Forever Young Dog delivers joint cartilage protection, heart endurance, and cellular antioxidants from puppyhood through senior years.",
        descId: "Mengacu pada standar nutrisi umur panjang anjing terkemuka di AS, Forever Young Dog melindungi tulang rawan sendi, kesehatan jantung, dan daya tahan antioksidan di setiap usia.",
        featEn: ["Joint patella/cartilage & lean muscle matrix", "Cellular antioxidant & immune defense", "High-repeat daily wellness SKU for B2B retailers"],
        featId: ["Matriks pelindung sendi & pemeliharaan otot aktif", "Pertahanan antioksidan seluler & sistem imun", "Tingkat pembelian ulang bulanan tinggi di toko"],
        href: "./brands.html#forever-young"
      },
      {
        id: "nbs", name: "N.B.S. (Nutri Balance System)", seg: "clinical", img: "./storage/corp/brand-nbs.svg",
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
        id: "botanical", name: "Botanical Edition", seg: "wellness", img: "./storage/corp/brand-botanical.svg",
        channels: ["Pet Shop", "Pet Salon", "Lifestyle Mall"],
        badgeEn: "CLEAN PHYTONUTRIENT & HERBAL CARE", badgeId: "PERAWATAN BOTANI & HERBAL MURNI",
        tagEn: "Pure Plant-Derived Wellness for Sensitive Companions.", tagId: "Kebaikan Ekstrak Tumbuhan Murni untuk Kulit Sensitif.",
        descEn: "Plant-forward nutrition, hypoallergenic botanical shampoos, coat mists, and gentle daily hygiene essentials crafted without harsh sulfates, parabens, or synthetic dyes.",
        descId: "Rangkaian nutrisi nabati, sampo botani hipoalergenik, mist bulu, dan produk kebersihan harian yang lembut tanpa sulfat keras, paraben, maupun pewarna sintetis.",
        featEn: ["Chamomile, Oat & Centella soothing phyto-extracts", "Zero harsh sulfates, parabens or artificial dyes", "Cross-category synergy across food, bath & hygiene"],
        featId: ["Ekstrak tumbuhan menenangkan kulit & bulu", "Bebas bahan kimia keras & aman untuk pemakaian rutin", "Margin ritel tinggi untuk Pet Shop & Salon"],
        href: "./brands.html#botanical"
      },
      {
        id: "clinical", name: "Clinical Edition", seg: "clinical", img: "./storage/corp/brand-clinical.svg",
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
        id: "ayurvedic", name: "Ayurvedic Therapy", seg: "wellness", img: "./storage/corp/brand-ayurvedic.svg",
        channels: ["Pet Salon", "Pet Spa", "Vet Derm"],
        badgeEn: "HOLISTIC SPA & DERMAL THERAPY", badgeId: "TERAPI SPA HOLISTIK & KULIT",
        tagEn: "Ancient Herbal Balance Meets Therapeutic Pet Grooming.", tagId: "Warisan Herbal Ayurveda untuk Grooming Terapeutik Profesional.",
        descEn: "Transforms ordinary pet bathing into high-margin Therapeutic Grooming using neem, turmeric, ashwagandha, and calming botanicals—available in salon gallons and pet name-tag loyalty bottles.",
        descId: "Mengubah layanan mandi biasa menjadi Therapeutic Grooming bernilai tinggi dengan neem, kunyit, dan ashwagandha—tersedia dalam galon salon & botol membership bernama hewan.",
        featEn: ["Standardized Therapeutic Grooming spa protocols", "Salon back-bar gallons + name-tag re-visit bottles", "Raises salon average ticket & customer retention"],
        featId: ["Dilengkapi protokol standar Therapeutic Grooming", "Program botol bernama hewan pendorong kunjungan ulang", "Meningkatkan omzet layanan & penjualan ritel salon"],
        href: "./brands.html#ayurvedic"
      },
      {
        id: "iruka", name: "IruKa is Back", seg: "ecosystem", img: "./storage/corp/brand-iruka.svg",
        channels: ["Pet Salon", "Pet Shop", "Grooming School", "Franchise"],
        badgeEn: "FLAGSHIP ECOSYSTEM • P.I.K. HERITAGE", badgeId: "EKOSISTEM IKONIK • IRUKA PETCARE",
        tagEn: "The Beloved PetCare Icon Returns — Products, Academy, Salon & Travel.", tagId: "Kembalinya Ikon PetCare — Produk, Akademi, Salon & Travel.",
        descEn: "Reviving IRUKA PetCare Group (ILoveIruka.com & P.I.K. Product of Iruka Korea): professional salon tools, general pet living goods, Grooming School certification (EduSis), O2O franchises, and Pet Travel.",
        descId: "Melanjutkan kiprah IRUKA PetCare Group (ILoveIruka.com & P.I.K. Korea): peralatan salon, produk pet living, Sekolah Grooming bersertifikat (EduSis), waralaba O2O, dan Pet Travel.",
        featEn: ["IruKa Grooming School & EduSis license certification", "Shop / Salon / Vet Corner franchise & sisCart CRM", "P.I.K. grooming equipment, general living & Pet Travel"],
        featId: ["Kurikulum Sekolah Grooming & sertifikasi resmi", "Model kemitraan Shop / Salon / Vet Corner & sisCart", "Peralatan salon P.I.K., kebutuhan harian & Pet Travel"],
        href: "./brands.html#iruka"
      },
      {
        id: "dazzle", name: "Dazzle", seg: "nutrition", img: "./storage/corp/brand-dazzle.svg",
        channels: ["Pet Shop", "Vet Clinic", "Pet Salon", "Sub-Distributor"],
        badgeEn: "KOREAN SUPER-PREMIUM • LIVE PORTAL", badgeId: "SUPER-PREMIUM KOREA • PORTAL AKTIF",
        tagEn: "Beyond Science, It's DAZZLE — 100% Pork-Free Korean Super-Premium.", tagId: "100% Super-Premium Korea Bebas Babi (Pork-Free) & Sinbiotik Gen-3.",
        descEn: "Manufactured at SAJO DONGAONE's 70-year HACCP plant in Korea and imported by PT. SISTAR Indonesia. Features Small Breed 5mm micro-kibble, 99.15% animal oil, FLUTD care, and 70g×150 B2B trial cartons.",
        descId: "Diproduksi di pabrik HACCP SAJO DONGAONE Korea (70+ thn) dan diimpor resmi oleh PT. SISTAR Indonesia. Unggul dengan kibble 5mm Small Breed, 99,15% minyak hewani, cegah FLUTD & sampel 70g×150.",
        featEn: ["SAJO DONGAONE HACCP • MAFRA Health Cert • KFIA COA", "100% Pork-Free & NO AIR-HOLE tropical barrier bags", "1.50 Kg, 15.00 Kg & 70g×150EA (10.50 Kg) B2B SKUs"],
        featId: ["Sertifikasi SAJO HACCP, Karantina MAFRA & Lab COA", "100% Pork-Free & kemasan kedap udara NO AIR-HOLE", "SKU B2B 1.50 Kg, 15.00 Kg & Karton Sampel 70g×150"],
        href: "./dazzle/index.html"
      }
    ],
    categories: [
      { code: "CAT-01", grp: "medical", icon: "💉", en: "Vaccines", id: "Vaksin Hewan (Vaccines)", descEn: "Preventive canine & feline biologicals delivered via validated 2°C–8°C cold-chain vaccine boxes to licensed veterinary clinics.", descId: "Produk biologis imunisasi anjing & kucing dengan sistem pengiriman boks rantai dingin 2°C–8°C untuk klinik hewan resmi.", itemsEn: "Core Biologicals • Safe Cold-Chain Box • Vet Support", itemsId: "Vaksin Inti • Boks Rantai Dingin Aman • Dukungan Klinik" },
      { code: "CAT-02", grp: "medical", icon: "🔬", en: "Diagnostics", id: "Diagnostik Veteriner (Diagnostics)", descEn: "10-minute rapid point-of-care (POC) antigen/antibody test kits and compact clinical analyzers in synergy with SISTAR Medix.", descId: "Kit uji cepat (rapid test POC) 10 menit dan alat analisis laboratorium klinik bersinergi dengan divisi SISTAR Medix.", itemsEn: "Rapid Test Kits • POC Analyzers • SISTAR Medix Synergy", itemsId: "Rapid Test Kit • Alat Analisis POC • Sinergi SISTAR Medix" },
      { code: "CAT-03", grp: "nutrition", icon: "🥣", en: "Petfood", id: "Pakan Hewan (Petfood)", descEn: "Super-premium dry kibble (5mm Small Breed / 7mm / Cat FLUTD), 2nd-gen slow-baked soft diets, wet food, breeder bulk & ODM.", descId: "Dry food super-premium (5mm Small Breed / 7mm / Kucing FLUTD), soft food generasi ke-2, wet food, karung bulk & ODM.", itemsEn: "Super-Premium Dry • Soft Hand-Cook • Wet • 15Kg Bulk", itemsId: "Dry Super-Premium • Soft Fungsional • Wet • Bulk 15Kg" },
      { code: "CAT-04", grp: "nutrition", icon: "🧬", en: "Nutrients", id: "Nutrisi & Suplemen (Nutrients)", descEn: "3rd-gen triple synbiotics, Boswellia+MSM joint care, tear-stain/bronchi botanical actives, recovery gels, and functional treats.", descId: "Sinbiotik generasi ke-3, suplemen sendi Boswellia+MSM, perawatan noda air mata/pernapasan, gel pemulihan & camilan sehat.", itemsEn: "3rd-Gen Probiotics • Joint/Organ Care • Functional Treats", itemsId: "Probiotik Gen-3 • Suplemen Sendi/Organ • Camilan Fungsional" },
      { code: "CAT-05", grp: "care", icon: "🛡️", en: "Hygienic Items", id: "Produk Kebersihan (Hygienic Items)", descEn: "High-turnover daily sanitation consumables: training underpads, propolis dental/ear/eye care, bio-odor sprays, and clinic disinfectants.", descId: "Kebutuhan sanitasi harian berputaran cepat: underpad latihan, pembersih gigi/telinga/mata, penetral bau & disinfektan.", itemsEn: "Training Underpads • Oral/Ear/Eye Care • Bio Odor Sprays", itemsId: "Underpad Latihan • Pembersih Mulut/Telinga • Semprotan Bau" },
      { code: "CAT-06", grp: "care", icon: "🐾", en: "Litters", id: "Pasir Kucing (Litters)", descEn: "Container-scale 99.5% dust-free clumping bentonite and flushable plant tofu/cassava cat litters optimized for Volume AI Deals.", descId: "Pasir kucing bentonit bebas debu dan pasir organik tahu/singkong ramah toilet dengan skema harga volume kontainer/grosir.", itemsEn: "Tofu/Cassava Litter • Dust-Free Bentonite • FCL Deals", itemsId: "Pasir Tofu Organik • Bentonit Bebas Debu • Volume Kontainer" },
      { code: "CAT-07", grp: "general", icon: "✂️", en: "Grooming & Salon Aesthetics", id: "Grooming & Estetika Salon", descEn: "Botanical & Ayurvedic therapeutic spa shampoos (gallons & name-tag bottles) plus professional P.I.K. clippers, shears, and dryers.", descId: "Sampo spa terapeutik Botani & Ayurveda (galon & botol nama hewan) serta peralatan salon profesional P.I.K. Korea.", itemsEn: "Therapeutic Spa Baths • Salon Gallons • Pro Grooming Tools", itemsId: "Sampo Spa Terapeutik • Galon Salon • Peralatan Grooming Pro" },
      { code: "CAT-08", grp: "general", icon: "🏠", en: "Pet Living & General Items", id: "Pet Living & Kebutuhan Umum", descEn: "One-stop general pet merchandise: orthopedic beds, joint steps, bowls, IATA travel carriers, harnesses, fashion, and toys.", descId: "Produk gaya hidup one-stop distributor: kasur, tangga sendi, tempat makan, kandang travel IATA, harness, dan mainan.", itemsEn: "IATA Carriers • Beds & Steps • Toys, Bowls & Harnesses", itemsId: "Kandang Travel IATA • Kasur & Tangga • Mainan & Aksesori" },
      { code: "CAT-09", grp: "tech", icon: "🤖", en: "Pet-Tech & AI Solutions", id: "Pet-Tech & Solusi AI", descEn: "Smart IoT feeders/fountains, AI volume-wise B2B trading (sisMarket), map O2O salon/shop CRM (sisCart), sisTV live & EduSis.", descId: "Perangkat pintar IoT, grosir berbasis AI (sisMarket), booking peta O2O toko/salon (sisCart), live commerce sisTV & EduSis.", itemsEn: "AI Volume Trading • Smart IoT • sisCart CRM • EduSis", itemsId: "Perdagangan Volume AI • IoT Pintar • CRM sisCart • EduSis" }
    ],
    keyFeatures: [
      { code: "KF-01", tag: "AI INTELLIGENCE", en: "AI-Driven Commerce & Assortment", id: "Kecerdasan Buatan (AI) Bisnis & Katalog", descEn: "Predictive demand analytics, regional SKU matching, and smart B2B merchandising engineered by our dedicated IT company.", descId: "Analitik permintaan prediktif, pencocokan SKU wilayah, dan rekomendasi pintar karya perusahaan IT internal kami." },
      { code: "KF-02", tag: "PET TECH ECOSYSTEM", en: "Connected Pet Tech Hardware & SaaS", id: "Ekosistem Perangkat & Platform Pet Tech", descEn: "Uniting smart IoT pet appliances with map-based O2O salon/shop booking (sisCart + s-Quick) and live video commerce (sisTV.id).", descId: "Menyatukan perangkat pintar IoT dengan sistem booking O2O salon/toko (sisCart + s-Quick) dan live commerce (sisTV.id)." },
      { code: "KF-03", tag: "AI VOLUME TRADING", en: "Volume-Wise Deal on AI Commerce / Trading", id: "Transaksi Volume Besar di AI Commerce / Trading", descEn: "Container, pallet, and regional B2B group-buy aggregation (sisMarket) unlocking direct principal/importer volume margins.", descId: "Agregasi pembelian kontainer, palet, dan group-buy regional (sisMarket) untuk efisiensi harga pengadaan & margin terbaik." },
      { code: "KF-04", tag: "GLOBAL PRESENCES", en: "Cross-Border Global & Nationwide Network", id: "Jaringan Global & Distribusi Nasional", descEn: "Integrated corridor connecting Korean R&D/manufacturing and global principals with PT. SISTAR Indonesia's nationwide sales network.", descId: "Koridor lintas negara yang menghubungkan R&D/manufaktur Korea & prinsipal global dengan jaringan nasional PT. SISTAR Indonesia." },
      { code: "KF-05", tag: "ODM MANUFACTURING", en: "Turnkey ODM / OEM & In-House R&D Center", id: "Manufaktur ODM / OEM & Pusat R&D", descEn: "End-to-end private-label & co-brand creation—from sisLab R&D formulation and packaging localization to Team RA licensing & production.", descId: "Pembuatan produk merek sendiri menyeluruh—dari formulasi R&D sisLab, desain kemasan, izin regulasi RA, hingga produksi massal." },
      { code: "KF-06", tag: "TRI-CHANNEL B2B", en: "Pet Shop • Pet Clinic • Pet Salon Synergy", id: "Sinergi Pet Shop • Klinik Hewan • Salon", descEn: "Tailored channel assortments, 70g trial kits, VadeMecum counseling guides, Therapeutic Grooming protocols & IruKa Grooming School.", descId: "Kurasi produk khusus kanal, sampel 70g, panduan VadeMecum, protokol Therapeutic Grooming & Sekolah Grooming IruKa." }
    ],
    milestones: [
      { eraEn: "20+ YEARS FOUNDATION", eraId: "FONDASI 20+ TAHUN", en: "20 Years Beloved in Pet Healthcare", id: "20 Tahun Dipercaya di Kesehatan Hewan", descEn: "Two decades dedicated to animal healthcare, multi-brand distribution, ODM manufacturing, nationwide B2B sales networks, and online commerce.", descId: "Dua dekade dedikasi di kesehatan hewan, distribusi multi-brand, manufaktur ODM, jaringan penjualan B2B nasional, dan bisnis online.", accent: false },
      { eraEn: "3 YEARS AGO • IT SPIN-OFF", eraId: "3 TAHUN LALU • PERUSAHAAN IT", en: "Dedicated IT Company Established", id: "Pendirian Perusahaan IT Khusus", descEn: "Founded an in-house IT company to engineer sisMarket, sisMall, sisPet, sisCart O2O booking CRM, sisTV broadcasting, and EduSis e-learning.", descId: "Mendirikan perusahaan IT khusus untuk membangun platform sisMarket, sisMall, sisPet, CRM O2O sisCart, sisTV, dan e-learning EduSis.", accent: false },
      { eraEn: "2 YEARS AGO • AI & R&D", eraId: "2 TAHUN LALU • AI & R&D CENTER", en: "AI PetTech, Manufacturing & R&D Center", id: "Peluncuran AI PetTech, Manufaktur & R&D Center", descEn: "Full-scale launch of AI PetTech solutions, dedicated manufacturing operations, and our Pet Healthcare R&D Center (sisLab).", descId: "Peluncuran penuh solusi AI PetTech, fasilitas manufaktur mandiri, dan Pusat R&D Kesehatan Hewan (sisLab).", accent: true },
      { eraEn: "2026 & GLOBAL HORIZON", eraId: "2026 & EKSPANSI GLOBAL", en: "Global Multi-Brand & AI B2B Hub", id: "Pusat Multi-Brand & B2B AI Global", descEn: "Scaling 8 core SISTAR brands and 9 supply/tech pillars with sisPet Inc. (*sc- sistar company), PT. SISTAR Indonesia, and SISTAR Medix.", descId: "Mengakselerasi 8 brand utama SISTAR dan 9 pilar produk/AI bersama sisPet Inc. (*sc- sistar company), PT. SISTAR Indonesia & SISTAR Medix.", accent: true }
    ]
  };
})();