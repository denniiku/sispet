/* ==========================================================================
   Forever-Young Dog (/foreveryoungdog/) — Stage 5 Catalog & 12-SKU PDP Engine
   - Renders shop.html (Search, 7-Tab Health/Bite Filter, Preset Multi-SKU Tray)
   - Renders all 12 product__<slug>.html pages (5-View Gallery, Sibling Bite
     Switcher, Metabolic Feeding Estimator, VadeMecum Counseling & Turnkey ODM)
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var SKU_DETAILS = {
    "strong-joint-care": {
      kcal: "3,420 kcal/kg", kibbleMm: "~8.0 mm Regular Disc", pdpPhoto: "./storage/pdp-dog-01.jpg", packSvg: "./storage/sku-pack-fyd-01.svg",
      merFactor: 29.0, defaultWeight: 5, siblingSlug: "strong-joint-large-bite",
      siblingNoteEn: "Feeding a medium or large breed dog? Inspect the ~13mm Large Bite version:",
      siblingNoteId: "Untuk anjing ras sedang atau besar, tersedia varian kibble ~13mm Large Bite:",
      benefitsEn: [
        ["GREEN-LIPPED MUSSEL", "Patella & Hip Cartilage Matrix", "New Zealand green-lipped mussel lipids pair with glucosamine & chondroitin to cushion active knee and hip joints."],
        ["BOSWELLIA & SUPERFOODS", "Mobility Comfort Care", "Botanical Boswellia serrata and antioxidant berries help soothe everyday joint stiffness in indoor dogs."],
        ["FRESH DUCK & CHICKEN", "24% Human-Grade Protein", "Highly digestible fresh deboned poultry supports lean muscle tone around fragile small-breed patellas."],
        ["COUNSELING POINT", "Top Vet & Salon Recommendation", "High-repeat daily diet for Pomeranians, Poodles, Maltese, Bichons, and Dachshunds prone to patella strain."]
      ],
      benefitsId: [
        ["KERANG HIJAU SELANDIA BARU", "Pelindung Tulang Rawan Sendi", "Ekstrak kerang hijau dipadukan glukosamin & kondroitin untuk merawat bantalan sendi lutut (patella) dan pinggul."],
        ["BOSWELLIA & BUAH BERI", "Kenyamanan Gerak Harian", "Herbal Boswellia dan antioksidan beri membantu menjaga kelenturan gerak anjing aktif di dalam ruangan."],
        ["BEBEK & AYAM SEGAR", "24% Protein Human-Grade", "Protein daging segar berdaya cerna tinggi menjaga kekuatan otot penopang persendian kaki."],
        ["POIN KONSELING RITEL", "Favorit Ras Kecil Indoor", "Sangat direkomendasikan untuk Poodle, Pomeranian, Maltese, Bichon, dan anjing yang rentan masalah lutut."]
      ]
    },
    "strong-joint-large-bite": {
      kcal: "3,410 kcal/kg", kibbleMm: "~13.0 mm Large Bite Crunch", pdpPhoto: "./storage/pdp-dog-02.jpg", packSvg: "./storage/sku-pack-fyd-02.svg",
      merFactor: 28.5, defaultWeight: 25, siblingSlug: "strong-joint-care",
      siblingNoteEn: "Feeding a small or toy breed dog? Switch to the ~8mm Regular Bite version:",
      siblingNoteId: "Untuk anjing ras kecil, tersedia varian kibble reguler ~8mm:",
      benefitsEn: [
        ["~13MM ANTI-GULP GEOMETRY", "Engineered for Large Jaws", "Generous ~13mm kibble encourages proper chewing rhythm, slower intake, and mechanical plaque brushing."],
        ["STRUCTURAL LOAD SUPPORT", "Glucosamine, Chondroitin & MSM", "Reinforces heavy load-bearing hips, elbows, and ligaments in Retrievers, Labradors, Jindos, and Shepherds."],
        ["CHELATED MINERAL BALANCE", "1.05% : 0.85% Ca:P Ratio", "Precision mineral chelation maintains skeletal density without excess mineral burden."],
        ["8.5KG KENNEL OPTION", "Breeder & Multi-Dog Ready", "Available from 1kg/2kg retail pouches up to 3.4kg and 8.5kg bulk bags for large-dog households."]
      ],
      benefitsId: [
        ["KIBBLE BESAR ~13MM", "Cegah Makan Terburu-buru", "Ukuran ~13mm mendorong anjing ras sedang-besar mengunyah dengan baik sehingga pencernaan lebih nyaman."],
        ["PENOPANG BEBAN SENDI", "Glukosamin, Kondroitin & MSM", "Merawat pinggul, siku, dan ligamen penopang bobot pada Golden Retriever, Labrador, Jindo, dan Shepherd."],
        ["MINERAL KHELAT PRESISI", "Rasio Ca:P 1.05% : 0.85%", "Keseimbangan kalsium dan fosfor terukur untuk menjaga kepadatan tulang anjing besar."],
        ["OPSI BULK 8.5KG", "Efisien untuk Ras Besar", "Tersedia mulai kemasan ritel hingga karung 3.4kg dan 8.5kg untuk pemilik anjing besar & kennel."]
      ]
    },
    "radiant-skin-coat": {
      kcal: "3,330 kcal/kg", kibbleMm: "~8.0 mm Regular Disc", pdpPhoto: "./storage/pdp-dog-03.jpg", packSvg: "./storage/sku-pack-fyd-03.svg",
      merFactor: 29.0, defaultWeight: 5,
      benefitsEn: [
        ["RAW SALMON & OMEGA-3/6", "Dermal Barrier Hydration", "Marine EPA/DHA fatty acids and flaxseed lipids nourish dry, flaky skin and cultivate a soft, glossy coat."],
        ["SEA BUCKTHORN VITAMINS", "Botanical Phyto-Antioxidants", "Vitamin-dense sea buckthorn berries protect delicate dermal tissue against seasonal irritation."],
        ["BIOTIN & CHELATED ZINC", "Follicle & Coat Density", "Supports healthy hair-follicle renewal during shedding cycles and post-grooming coat recovery."],
        ["THERAPEUTIC SALON SYNERGY", "Ideal Grooming Checkout SKU", "Pairs naturally with SISTAR Ayurvedic & Botanical spa baths at grooming salons."]
      ],
      benefitsId: [
        ["SALMON SEGAR & OMEGA-3/6", "Kelembapan Kulit & Kilau Bulu", "Asam lemak EPA/DHA laut dan flaxseed menutrisi lapisan kulit kering serta menghaluskan tekstur bulu."],
        ["VITAMIN SEA BUCKTHORN", "Antioksidan Fitonutrien", "Buah sea buckthorn kaya vitamin alami untuk membantu menjaga ketenangan kulit sensitif."],
        ["BIOTIN & ZINC KHELAT", "Penguat Folikel Bulu", "Mendukung pertumbuhan bulu yang sehat dan lebat terutama setelah perawatan grooming atau masa rontok."],
        ["SINERGI SALON GROOMING", "Produk Rekomendasi Kasir Salon", "Sangat pas dipadukan dengan layanan mandi spa terapeutik di salon grooming mitra."]
      ]
    },
    "healthy-gut-microbiome": {
      kcal: "3,360 kcal/kg", kibbleMm: "~8.0 mm Porous Disc", pdpPhoto: "./storage/pdp-dog-04.jpg", packSvg: "./storage/sku-pack-fyd-04.svg",
      merFactor: 28.8, defaultWeight: 5,
      benefitsEn: [
        ["HYDROLYZED PROTEIN BASE", "Gentle Digestive Absorption", "Finely split peptide proteins combined with fresh duck ease digestive workload for sensitive stomachs."],
        ["3RD-GEN SYNBIOTIC MATRIX", "Probiotics + FOS/MOS + Inulin", "Multi-strain beneficial bacteria and chicory root prebiotics stabilize gut microbiome balance."],
        ["FERMENTED HERBS & YUCCA", "Firm Stool & Indoor Odor Care", "Supports consistent stool quality while yucca schidigera extract helps curb indoor fecal odor."],
        ["COUNSELING POINT", "Loose-Stool & Transition Solution", "Go-to recommendation for pet parents struggling with recurring soft stools or food sensitivities."]
      ],
      benefitsId: [
        ["BASIS PROTEIN TERHIDROLISIS", "Mudah Diserap Pencernaan", "Peptida protein terhidrolisis bersama bebek segar meringankan kerja lambung dan usus yang sensitif."],
        ["SINBIOTIK GENERASI KE-3", "Probiotik + FOS/MOS + Inulin", "Kombinasi bakteri baik dan prebiotik akar chicory menjaga stabilitas mikrobioma saluran cerna."],
        ["HERBAL FERMENTASI & YUCCA", "Feses Padat & Minim Bau", "Membantu menghasilkan feses yang padat teratur sekaligus menekan bau kotoran di dalam rumah."],
        ["POIN KONSELING KLINIK", "Solusi Pencernaan Sensitif", "Pilihan utama bagi anjing yang sering mengalami feses lembek atau sensitif saat berganti pakan."]
      ]
    },
    "optimal-weight-fit": {
      kcal: "3,120 kcal/kg", kibbleMm: "~8.0 mm Light-Crisp Disc", pdpPhoto: "./storage/pdp-dog-05.jpg", packSvg: "./storage/sku-pack-fyd-05.svg",
      merFactor: 26.5, defaultWeight: 10,
      benefitsEn: [
        ["TRIMMED 7% FAT DENSITY", "Calorie-Smart Metabolic Design", "Cuts crude fat down to 7% while maintaining 23% lean chicken-breast protein to preserve muscle tone."],
        ["L-CARNITINE METABOLISM", "Active Fat-to-Energy Transport", "Supplemented L-Carnitine supports healthy lipid metabolism in neutered or less-active indoor dogs."],
        ["LOW-GI SWEET POTATO & FIBER", "Satisfying Mealtime Fullness", "Chickpeas, sweet potato, and apple dietary fiber provide gentle satiety between meals."],
        ["JOINT LOAD RELIEF", "Healthy Body Condition Score", "Maintaining lean body weight directly reduces daily mechanical stress on canine knees and hips."]
      ],
      benefitsId: [
        ["RENDAH LEMAK 7%", "Kontrol Kalori Terukur", "Memangkas lemak kasar menjadi 7% namun tetap menjaga 23% protein dada ayam segar untuk massa otot."],
        ["DUKUNGAN L-KARNITIN", "Metabolisme Lemak Aktif", "Diperkaya L-Karnitin guna mendukung pemanfaatan lemak menjadi energi pada anjing steril atau kurang aktif."],
        ["UBI MANIS LOW-GI & SERAT", "Kenyang Lebih Tahan Lama", "Ubi manis, kacang arab, dan serat apel menjaga rasa kenyang yang nyaman di antara jam makan."],
        ["MERINGANKAN BEBAN SENDI", "Menjaga Bobot Ideal", "Berat badan yang terjaga secara langsung mengurangi tekanan berlebih pada sendi lutut dan tulang belakang."]
      ]
    },
    "active-aging-senior": {
      kcal: "3,290 kcal/kg", kibbleMm: "~8.0 mm Tender-Crisp Disc", pdpPhoto: "./storage/pdp-dog-06.jpg", packSvg: "./storage/sku-pack-fyd-06.svg",
      merFactor: 27.2, defaultWeight: 10,
      benefitsEn: [
        ["COQ10 & SUPERFOOD BERRIES", "Cardiac & Cellular Longevity", "Coenzyme Q10 paired with blueberries and cranberries supports heart endurance and cellular vitality in 7+ dogs."],
        ["MARINE DHA & ANTIOXIDANTS", "Senior Cognitive Alertness", "Omega-3 DHA and vitamin E help nourish aging brain function and daily responsiveness."],
        ["KIDNEY-CONSCIOUS MINERALS", "Controlled 0.65% Phosphorus", "Moderated phosphorus and sodium levels offer gentle daily organ care for mature companions."],
        ["TENDER-CRISP POROSITY", "Easy Chewing for Older Teeth", "Extruded for crisp yet gentle bite resistance suitable for senior dentition, dry or lightly moistened."]
      ],
      benefitsId: [
        ["COQ10 & SUPERFOOD BERI", "Vitalitas Jantung & Seluler", "Koenzim Q10 bersama blueberry dan cranberry mendukung daya tahan jantung anjing usia 7+ tahun."],
        ["DHA LAUT & ANTIOKSIDAN", "Kesehatan Kognitif Senior", "Asam lemak DHA dan vitamin E membantu merawat ketajaman fungsi saraf serta respons harian anjing senior."],
        ["MINERAL RAMAH GINJAL", "Fosfor Terkontrol 0.65%", "Kadar fosfor dan mineral terukur untuk perawatan harian yang lembut bagi fungsi organ anjing matang."],
        ["TEKSTUR RENYAH LEMBUT", "Nyaman bagi Gigi Senior", "Kibble berpori yang mudah dikunyah oleh gigi anjing senior maupun dilembutkan dengan air hangat."]
      ]
    },
    "immune-defense-complex": {
      kcal: "3,410 kcal/kg", kibbleMm: "~8.0 mm Regular Disc", pdpPhoto: "./storage/pdp-dog-07.jpg", packSvg: "./storage/sku-pack-fyd-07.svg",
      merFactor: 29.0, defaultWeight: 10,
      benefitsEn: [
        ["KOREAN RED GINSENG", "Signature Restorative Vitality", "Authentic Korean red ginseng saponins help invigorate physical stamina and seasonal resilience."],
        ["MUSHROOM BETA-GLUCANS", "Innate Immune Modulation", "Natural beta-glucans and propolis extracts support balanced frontline immune defenses."],
        ["FRESH CHICKEN & DUCK", "High-Bioavailability Amino Acids", "Clean human-grade poultry proteins provide building blocks for antibody and tissue maintenance."],
        ["VITAMIN E/C & SELENIUM", "Triple Antioxidant Shield", "Synergistic chelated selenium and antioxidant vitamins combat daily environmental stress."]
      ],
      benefitsId: [
        ["GINSENG MERAH KOREA", "Vitalitas Restoratif Khas Korea", "Saponin ginseng merah asli Korea membantu menjaga stamina fisik dan kebugaran sepanjang musim."],
        ["BETA-GLUKAN JAMUR & PROPOLIS", "Dukungan Sistem Imun Alami", "Beta-glukan alami dan ekstrak propolis mendukung ketahanan sistem imun harian anjing segala usia."],
        ["AYAM & BEBEK SEGAR", "Asam Amino Berdaya Serap Tinggi", "Protein daging segar standar pangan menyediakan nutrisi penting bagi pemulihan dan pemeliharaan jaringan."],
        ["VITAMIN E/C & SELENIUM", "Perisai Antioksidan Tiga Lapis", "Sinergi selenium khelat dan vitamin antioksidan melindungi sel tubuh dari radikal bebas."]
      ]
    },
    "puppy-solid-growth": {
      kcal: "3,780 kcal/kg", kibbleMm: "~6.5 mm Puppy Micro Bite", pdpPhoto: "./storage/pdp-dog-08.jpg", packSvg: "./storage/sku-pack-fyd-08.svg",
      merFactor: 38.0, defaultWeight: 3,
      benefitsEn: [
        ["27% PROTEIN & 16% FAT", "Healthy Growth & Maternal Fuel", "Concentrated fresh deboned chicken delivers steady growth energy for puppies (<12 mos) and nursing mothers."],
        ["COLOSTRUM & PREBIOTICS", "Immunity Gap Protection", "Bovine colostrum immunoglobulins and FOS prebiotics support fragile puppy immunity and digestion."],
        ["MARINE DHA & CHOLINE", "Trainability & Vision Support", "Essential DHA nourishes early brain and optic-nerve development during key socialization months."],
        ["~6.5MM MICRO KIBBLE", "Easy Weaning Hydration", "Small ~6.5mm kibble rehydrates quickly in warm water for smooth weaning from soft mush to dry crunch."]
      ],
      benefitsId: [
        ["27% PROTEIN & 16% LEMAK", "Energi Tumbuh Kembang Pesat", "Daging ayam segar padat gizi mendukung pertumbuhan sehat anak anjing (<12 bln) serta induk menyusui."],
        ["KOLOSTRUM & PREBIOTIK", "Perlindungan Imunitas Awal", "Kolostrum dan prebiotik FOS memperkuat daya tahan tubuh serta pencernaan anak anjing di masa sapih."],
        ["DHA LAUT & KOLIN", "Perkembangan Otak & Penglihatan", "DHA esensial menutrisi perkembangan saraf kognitif agar anak anjing cerdas dan mudah dilatih."],
        ["KIBBLE MIKRO ~6.5MM", "Nyaman untuk Gigi Susu", "Ukuran kibble mungil ~6.5mm yang pas untuk rahang puppy dan mudah dilunakkan saat masa transisi."]
      ]
    },
    "bright-eye-tear-care": {
      kcal: "3,380 kcal/kg", kibbleMm: "~7.5 mm Small-Breed Bite", pdpPhoto: "./storage/pdp-dog-09.jpg", packSvg: "./storage/sku-pack-fyd-09.svg",
      merFactor: 29.0, defaultWeight: 3,
      benefitsEn: [
        ["MARIGOLD LUTEIN & ZEAXANTHIN", "Macular & Retinal Nourishment", "Botanical carotenoids filter oxidative light stress and support clear, bright eyes across indoor years."],
        ["HYPOALLERGENIC DUCK & LAMB", "Clean Facial & Tear-Stain Care", "Low-allergen hydrolyzed duck & lamb base helps minimize dietary sensitivity linked to excess tearing."],
        ["BILBERRY & CASSIA SEED", "Antioxidant Berry Complex", "Anthocyanin-rich bilberries/blueberries and traditional cassia seed support ocular micro-circulation."],
        ["~7.5MM SMALL-JAW BITE", "White & Toy Breed Favorite", "Sized specifically for Maltese, Bichon Frise, Shih Tzu, Poodle, and small indoor companions."]
      ],
      benefitsId: [
        ["LUTEIN & ZEAXANTHIN MARIGOLD", "Nutrisi Retina & Kejernihan Mata", "Karotenoid bunga marigold membantu melindungi kesehatan mata dari stres oksidatif harian."],
        ["BEBEK & DOMBA HIPOALERGENIK", "Perawatan Area Mata & Noda", "Basis protein rendah alergi membantu meminimalkan reaksi sensitivitas pakan penyebab air mata berlebih."],
        ["BILBERRY & BLUEBERRY", "Kompleks Antosianin Alami", "Kaya antosianin buah beri untuk merawat sirkulasi mikro dan kesegaran mata anjing."],
        ["KIBBLE ~7.5MM RAS KECIL", "Favorit Anjing Berbulu Putih", "Ukuran butiran ~7.5mm yang ideal untuk Maltese, Bichon, Shih Tzu, Poodle, dan anjing kecil indoor."]
      ]
    },
    "total-wellbeing-daily": {
      kcal: "3,340 kcal/kg", kibbleMm: "~8.0 mm Regular Disc", pdpPhoto: "./storage/pdp-dog-10.jpg", packSvg: "./storage/sku-pack-fyd-10.svg",
      merFactor: 28.5, defaultWeight: 10, siblingSlug: "total-wellbeing-large-bite",
      siblingNoteEn: "Feeding a medium or large adult dog? Switch to the ~13mm Large Bite version:",
      siblingNoteId: "Untuk anjing dewasa ras sedang atau besar, lihat varian ~13mm Large Bite:",
      benefitsEn: [
        ["6-IN-1 DAILY HARMONY", "Complete Multi-System Care", "Balances digestion, coat shine, joint maintenance, immunity, dental crunch, and vitality in one bag."],
        ["FRESH CHICKEN & DUCK", "Multi-Dog Household Staple", "High natural palatability makes daily feeding effortless across multi-dog families with varied tastes."],
        ["WHOLE GRAINS & SWEET POTATO", "Sustained Daily Energy", " Wholesome brown rice, sweet potato, and garden vegetables supply steady energy and dietary fiber."],
        ["HIGH-TURNOVER RETAIL SKU", "Core Everyday Price-Value", "Strong repeat-purchase anchor SKU for pet shops, grocery pet aisles, and regional distributors."]
      ],
      benefitsId: [
        ["KESEIMBANGAN 6-IN-1 HARIAN", "Perawatan Menyeluruh Praktis", "Merawat pencernaan, kilau bulu, sendi, imunitas, kebersihan gigitan, dan vitalitas dalam satu kemasan."],
        ["AYAM & BEBEK SEGAR", "Disukai Rumah Multi-Anjing", "Palatabilitas alami yang tinggi memudahkan pemberian pakan harian pada keluarga dengan beberapa anjing."],
        ["BERAS MERAH & UBI MANIS", "Energi Harian Stabil", "Kombinasi karbohidrat kompleks sehat dan sayuran menyuplai serat serta energi yang seimbang."],
        ["SKU PERPUTARAN CEPAT", "Produk Inti Pembelian Ulang", "SKU andalan berputaran stabil untuk pet shop modern maupun distributor grosir wilayah."]
      ]
    },
    "total-wellbeing-large-bite": {
      kcal: "3,340 kcal/kg", kibbleMm: "~13.0 mm Large Bite Crunch", pdpPhoto: "./storage/pdp-dog-11.jpg", packSvg: "./storage/sku-pack-fyd-11.svg",
      merFactor: 28.2, defaultWeight: 25, siblingSlug: "total-wellbeing-daily",
      siblingNoteEn: "Feeding a smallbreed dog? Switch to the ~8mm Regular Bite version:",
      siblingNoteId: "Untuk anjing ras kecil, tersedia varian kibble reguler ~8mm:",
      benefitsEn: [
        ["~13MM SATISFYING CRUNCH", "Tailored for Medium/Large Breeds", "Prevents rapid gulping and promotes thorough mastication for dogs over 12–15 kg."],
        ["6-IN-1 HOLISTIC BALANCE", "Synbiotics, Omega-3 & Glucosamine", "Delivers daily gut, skin/coat, and joint maintenance without needing multiple separate supplements."],
        ["FRESH POULTRY & PHYTONUTRIENTS", "Clean Korean Food-Grade Spec", "Zero rendered meat-meals or artificial preservatives—safe for lifelong large-dog consumption."],
        ["3.4KG & 8.5KG BULK VALUE", "High-Volume Kennel Efficiency", "Optimized pack economics for large-breed owners, breeders, boarding hotels, and distributors."]
      ],
      benefitsId: [
        ["TEKSTUR RENYAH ~13MM", "Khusus Rahang Sedang & Besar", "Mencegah kebiasaan menelan utuh dan mendukung kepuasan mengunyah pada anjing berbobot 12–15 kg ke atas."],
        ["NUTRISI HOLISTIK 6-IN-1", "Sinbiotik, Omega-3 & Glukosamin", "Menjaga kesehatan usus, kilau bulu, dan persendian harian secara praktis dalam satu pakan lengkap."],
        ["STANDAR PANGAN KOREA", "Tanpa Meat-Meal & Pengawet Buatan", "Menggunakan daging unggas segar dan fitonutrien sayur/beri untuk konsumsi jangka panjang yang aman."],
        ["EFISIENSI KEMASAN 3.4KG & 8.5KG", "Ideal bagi Pemilik Ras Besar", "Skema ukuran hemat untuk pemilik anjing ras besar, pet hotel, breeder, dan grosir B2B."]
      ]
    },
    "active-mobility-plus": {
      kcal: "3,490 kcal/kg", kibbleMm: "~8.5 mm Dense Crisp Disc", pdpPhoto: "./storage/pdp-dog-12.jpg", packSvg: "./storage/sku-pack-fyd-12.svg",
      merFactor: 30.2, defaultWeight: 15,
      benefitsEn: [
        ["DUAL CARTILAGE + MUSCLE CARE", "Beyond Standard Joint Diets", "Combines green-lipped mussel & turmeric curcumin for joints with branched-chain amino acids (BCAAs) for muscle."],
        ["25% PROTEIN & L-CARNITINE", "Agile Stamina & Recovery", "Higher 25% fresh duck & hydrolyzed chicken protein fuels outdoor walks, agility, and hind-leg strength."],
        ["TURMERIC CURCUMIN & OMEGA-3", "Post-Exercise Soothing", "Natural botanical curcuminoids and marine fatty acids support comfortable post-activity recovery."],
        ["COUNSELING POINT", "Active & Hind-Leg Support", "Ideal step-up formula for active outdoor dogs or companions needing extra hindquarter muscle maintenance."]
      ],
      benefitsId: [
        ["AKSI GANDA SENDI + OTOT", "Lebih dari Pakan Sendi Biasa", "Memadukan kerang hijau & kurkumin kunyit untuk tulang rawan dengan asam amino BCAA penjaga kekuatan otot."],
        ["25% PROTEIN & L-KARNITIN", "Stamina Aktif & Pemulihan", "Kadar protein 25% dari bebek segar & ayam terhidrolisis menopang aktivitas luar ruang dan kekuatan kaki belakang."],
        ["KURKUMIN KUNYIT & OMEGA-3", "Kenyamanan Pasca-Aktivitas", "Antioksidan kurkumin alami dan asam lemak laut membantu pemulihan tubuh setelah berlari atau bermain."],
        ["POIN KONSELING SPESIALIS", "Anjing Aktif & Penopang Otot", "Formula unggulan untuk anjing yang gemar berolahraga maupun anjing yang membutuhkan penguatan otot kaki."]
      ]
    }
  };

  /* Catalog State */
  var catFocus    = "all";
  var searchQ     = "";
  var pickedCodes = ["FYD-01", "FYD-03", "FYD-06", "FYD-08"];
  var trayMode    = "B2B Wholesale Distribution";
  var trayPack    = "All Pack Tiers (50g / 1kg / 2kg / 3.4kg / 8.5kg)";

  /* PDP State */
  var galIdx     = 0;
  var pdpMode    = "b2b";
  var pdpPackIdx = 1; /* Default: 1.0 kg Concept Pouch */
  var dogWeight  = 0; /* 0 means auto-pick SKU's defaultWeight */

  function isRealDualPhotoB() {
    return (B.conceptB || "").indexOf("concept_pouch_b.jpg") !== -1;
  }

  function buildOdmTopBanner(skuLabel) {
    var tx = P.tx;
    var ref = skuLabel || "Forever-Young Dog (12-SKU Korean Human-Grade Line)";
    var odmMsg = "Hello sisPet Inc. (PT. SISTAR Indonesia), we want to inquire about Custom ODM / Private-Label production referencing: " + ref;
    return (
      '<div class="ob-hero-top-row">' +
        '<span class="ob-kicker">✦ FOREVER-YOUNG DOG • 12 KOREAN HUMAN-GRADE CANINE FORMULAS</span>' +
        '<div class="ob-odm-spotlight-banner">' +
          '<span class="odm-tag">🏭 ODM AVAILABLE</span>' +
          '<div class="odm-copy">' +
            '<strong>' + tx("Custom Private-Label / ODM by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</strong><br>' +
            tx("Want your own brand manufactured on this Korean human-grade canine line? sisPet Inc. delivers turnkey ODM.", "Ingin merek Anda sendiri diproduksi dengan lini human-grade Korea ini? sisPet Inc. siap memproduksi penuh.") +
          '</div>' +
          '<a class="odm-btn" href="' + P.waMain(odmMsg) + '" target="_blank" rel="noopener">' + tx("Inquire ODM →", "Konsultasi ODM →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     1. MASTER 12-SKU B2B & ODM CATALOG RENDERER (shop.html)
     ======================================================================== */
  function renderCatalogPage(root) {
    var tx = P.tx;

    var filters = [
      { id: "all",       en: "All 12 SKUs",               idTxt: "Semua 12 SKU" },
      { id: "joint",     en: "Joint & Mobility (3)",      idTxt: "Sendi & Mobilitas (3)" },
      { id: "coat-eye",  en: "Skin, Coat & Eye (2)",      idTxt: "Kulit, Bulu & Mata (2)" },
      { id: "gut-fit",   en: "Gut & Weight Fit (2)",      idTxt: "Usus & Berat Ideal (2)" },
      { id: "life",      en: "Puppy & Senior 7+ (2)",     idTxt: "Puppy & Senior 7+ (2)" },
      { id: "wellbeing", en: "Immune & 6-in-1 (3)",       idTxt: "Imun & Wellbeing (3)" },
      { id: "large",     en: "Large Bite ~13mm (2)",      idTxt: "Large Bite ~13mm (2)" }
    ];

    var filterHtml = filters.map(function (f) {
      return '<button type="button" class="fy-fbtn' + (catFocus === f.id ? ' is-active' : '') + '" data-cat-f="' + f.id + '">' + tx(f.en, f.idTxt) + '</button>';
    }).join("");

    var qLower = searchQ.trim().toLowerCase();
    var visibleSkus = B.skus.filter(function (s) {
      var matchF = true;
      if (catFocus === "joint")     matchF = (s.focus === "joint");
      if (catFocus === "coat-eye")  matchF = (s.focus === "coat" || s.focus === "eye");
      if (catFocus === "gut-fit")   matchF = (s.focus === "gut" || s.focus === "weight");
      if (catFocus === "life")      matchF = (s.focus === "growth" || s.focus === "senior");
      if (catFocus === "wellbeing") matchF = (s.focus === "immune" || s.focus === "wellbeing");
      if (catFocus === "large")     matchF = (s.slug.indexOf("large-bite") !== -1);

      var hay = (s.code + " " + s.nameEn + " " + s.nameId + " " + s.rawEn + " " + s.rawId + " " + s.descEn + " " + s.descId).toLowerCase();
      var matchQ = !qLower || hay.indexOf(qLower) !== -1;
      return matchF && matchQ;
    });

    var cardsHtml = visibleSkus.map(function (s) {
      var det = SKU_DETAILS[s.slug] || {};
      var title = tx(s.nameEn, s.nameId);
      var checked = pickedCodes.indexOf(s.code) !== -1 ? " checked" : "";
      var pdpUrl = "./product__" + s.slug + ".html";
      var isLarge = s.slug.indexOf("large-bite") !== -1;

      return (
        '<article class="fy-sku-card">' +
          '<div>' +
            '<a href="' + pdpUrl + '" class="fy-sku-visual" style="display:block;text-decoration:none;">' +
              '<img class="bg-dog" src="' + s.photo + '" alt="' + title + '" loading="lazy">' +
              '<span class="fy-sku-code-pill">' + s.code + ' • ' + tx(s.badgeEn, s.badgeId) + '</span>' +
              '<span class="fy-bite-tag' + (isLarge ? ' is-large' : '') + '">' + (isLarge ? 'LARGE ~13mm' : (det.kibbleMm || '~8mm').split(" ")[0]) + '</span>' +
              '<span class="fy-sku-stage-lbl">' + tx(s.stageEn, s.stageId) + '</span>' +
              '<img class="fy-sku-pouch-float" src="' + (det.packSvg || "./storage/sku-pack-fyd-01.svg") + '" alt="' + s.code + ' Pouch" loading="lazy">' +
            '</a>' +
            '<div class="fy-sku-body">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
                  '<label class="fy5-sku-check-lbl"><input type="checkbox" class="fy5-pick-cb" value="' + s.code + '"' + checked + '><span>' + tx("Add to Quote", "Pilih SKU") + '</span></label>' +
                  '<span style="font-family:var(--ob-font-mono);font-size:11px;color:var(--ob-muted);font-weight:700;">' + (det.kcal || "3,380 kcal/kg") + '</span>' +
                '</div>' +
                '<h3 style="margin:0 0 6px;font-size:18px;font-weight:800;"><a href="' + pdpUrl + '" style="color:var(--ob-navy);text-decoration:none;">' + title + '</a></h3>' +
                '<p style="margin:0;font-size:13.2px;color:var(--ob-muted);line-height:1.58;">' + tx(s.descEn, s.descId) + '</p>' +
                '<div class="fy-ga-strip">' +
                  '<div class="fy-ga-cell"><small>' + tx("Protein", "Protein") + '</small><strong>' + s.protein + '</strong></div>' +
                  '<div class="fy-ga-cell"><small>' + tx("Fat", "Lemak") + '</small><strong>' + s.fat + '</strong></div>' +
                  '<div class="fy-ga-cell"><small>Ca : P</small><strong>' + s.caP + '</strong></div>' +
                '</div>' +
                '<div class="fy-pack-chips">' +
                  '<span class="fy-pack-chip">50g Trial</span>' +
                  '<span class="fy-pack-chip is-concept">1.0kg Concept</span>' +
                  '<span class="fy-pack-chip">2.0kg</span>' +
                  '<span class="fy-pack-chip">3.4kg</span>' +
                  '<span class="fy-pack-chip">8.5kg Kennel</span>' +
                '</div>' +
              '</div>' +
              '<div style="padding-top:11px;border-top:1px dashed var(--ob-border);display:flex;justify-content:space-between;align-items:center;font-size:12.8px;font-weight:800;">' +
                '<a href="' + pdpUrl + '" style="color:var(--ob-brand);text-decoration:none;">' + tx("View Full Spec Sheet →", "Lihat Spesifikasi Lengkap →") + '</a>' +
                '<span style="font-family:var(--ob-font-mono);font-size:10.5px;color:#065F46;background:#ECFDF5;padding:3px 7px;border-radius:5px;">B2B / ODM</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    if (!cardsHtml) {
      cardsHtml = '<div class="ob-card" style="grid-column:1/-1;text-align:center;padding:36px;"><strong>' + tx("No matching canine formula found. Try clearing your search filter.", "Formula tidak ditemukan. Silakan reset kata kunci pencarian.") + '</strong></div>';
    }

    var selectedNames = B.skus.filter(function (s) { return pickedCodes.indexOf(s.code) !== -1; }).map(function (s) { return s.code + " " + s.nameEn; });
    var trayBrief =
      "[sisPet Inc. | PT. SISTAR Indonesia — Forever-Young Dog 12-SKU Inquiry]\n" +
      "• Inquiry Mode: " + trayMode + "\n" +
      "• Selected SKUs (" + selectedNames.length + "): " + (selectedNames.length ? selectedNames.join(", ") : "All 12 Forever-Young Canine SKUs") + "\n" +
      "• Preferred Pack Format: " + trayPack;

    root.innerHTML =
      '<section class="ob-hero"><div class="ob-container">' +
        buildOdmTopBanner("Forever-Young Dog 12-SKU Master Catalog") +
        '<div class="pdp-breadcrumb"><a href="./index.html">' + tx("Home", "Beranda") + '</a><span>/</span><span>' + tx("Master Product Catalog (12 Functional Canine SKUs)", "Katalog Produk Lengkap (12 SKU Anjing)") + '</span></div>' +
        '<h1 style="max-width:900px;">' + tx("Forever-Young Dog — <em>Complete 12-SKU B2B &amp; Custom ODM Catalog</em>", "Forever-Young Dog — <em>Katalog Lengkap 12 SKU B2B &amp; Produksi ODM</em>") + '</h1>' +
        '<p style="max-width:840px;margin-bottom:0;">' + tx("Filter all 12 Korean human-grade dry canine recipes by health concern or kibble bite size (~6.5mm Puppy to ~13mm Large Bite). Build a multi-SKU B2B wholesale or sisPet Inc. private-label ODM quote in seconds.", "Filter 12 resep kering anjing human-grade Korea berdasarkan fungsi kesehatan atau ukuran kibble (~6.5mm Puppy hingga ~13mm Large Bite). Susun permintaan Offer Sheet B2B maupun produksi ODM merek sendiri dengan cepat.") + '</p>' +
      '</div></section>' +

      '<section class="ob-section"><div class="ob-container">' +
        /* MULTI-SKU B2B & ODM QUOTE BUILDER TRAY */
        '<div class="fy5-quote-tray">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
            '<div>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10.5px;font-weight:800;color:var(--ob-gold);">✦ MULTI-SKU B2B &amp; ODM OFFER SHEET CONFIGURATOR</span>' +
              '<h3 style="margin:3px 0 0;font-size:18.5px;color:#FFFFFF;">' + tx("Selected Formulas (" + pickedCodes.length + "): ", "SKU Terpilih (" + pickedCodes.length + "): ") + '<span style="color:var(--ob-gold);">' + (pickedCodes.length ? pickedCodes.join(", ") : tx("All 12 SKUs", "Semua 12 SKU")) + '</span></h3>' +
            '</div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:11px;color:#86EFAC;">✓ ' + tx("Protected B2B Margin (No Public SRP)", "Proteksi Margin B2B (Tanpa Harga Publik)") + '</span>' +
          '</div>' +
          '<div class="fy5-preset-row">' +
            '<button type="button" class="fy5-preset-btn" data-fy-pre="all">' + tx("Select All 12 SKUs", "Pilih Semua 12 SKU") + '</button>' +
            '<button type="button" class="fy5-preset-btn" data-fy-pre="core6">' + tx("Core Retail Top 6", "6 SKU Inti Ritel") + '</button>' +
            '<button type="button" class="fy5-preset-btn" data-fy-pre="large">' + tx("Large Bite ~13mm Pair", "Paket Large Bite ~13mm") + '</button>' +
            '<button type="button" class="fy5-preset-btn" data-fy-pre="clear">' + tx("Clear Selection", "Reset Pilihan") + '</button>' +
          '</div>' +
          '<div class="fy5-tray-grid">' +
            '<div>' +
              '<label style="display:block;font-size:11.5px;color:#CBD5E1;margin-bottom:5px;font-weight:700;">' + tx("1. Partnership / Production Mode", "1. Mode Kemitraan / Produksi") + '</label>' +
              '<select id="fy5-tray-mode" class="fy5-tray-select">' +
                '<option value="B2B Wholesale Distribution"' + (trayMode.indexOf("B2B")===0?" selected":"") + '>' + tx("B2B Wholesale Distribution (Forever-Young Brand)", "Distribusi Grosir B2B (Brand Forever-Young)") + '</option>' +
                '<option value="Custom Private-Label ODM by sisPet Inc."' + (trayMode.indexOf("Custom")===0?" selected":"") + '>' + tx("Custom Private-Label / ODM Production by sisPet Inc.", "Produksi Merek Sendiri (ODM) oleh sisPet Inc.") + '</option>' +
                '<option value="Both B2B Supply + Custom ODM Consultation"' + (trayMode.indexOf("Both")===0?" selected":"") + '>' + tx("Both B2B Distribution &amp; Custom ODM Review", "Kombinasi Distribusi B2B &amp; Konsultasi ODM") + '</option>' +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:11.5px;color:#CBD5E1;margin-bottom:5px;font-weight:700;">' + tx("2. Target Packaging Format", "2. Pilihan Format Kemasan") + '</label>' +
              '<select id="fy5-tray-pack" class="fy5-tray-select">' +
                '<option value="All Pack Tiers (50g / 1kg / 2kg / 3.4kg / 8.5kg)">' + tx("Full Range (50g Trial to 8.5kg Bulk)", "Semua Ukuran (Sampel 50g – Bulk 8.5kg)") + '</option>' +
                '<option value="1.0 kg Concept & 2.0 kg Retail Pouches">1.0 kg Concept &amp; 2.0 kg Retail Pouches</option>' +
                '<option value="3.4 kg Multi-Dog & 8.5 kg Kennel Bulk">3.4 kg Multi-Dog &amp; 8.5 kg Kennel Bulk</option>' +
                '<option value="50 g Trial Sachets + Retail Launch Kit">50 g Trial Sachets + Retail Starter Kit</option>' +
              '</select>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a class="ob-btn ob-btn-wa" style="flex:1;" href="' + P.waMain(trayBrief) + '" target="_blank" rel="noopener">💬 ' + tx("WhatsApp Offer Desk", "Kirim ke WA Utama") + '</a>' +
              '<a class="ob-btn ob-btn-gold" href="mailto:' + P.email + '?subject=' + encodeURIComponent("[Forever-Young Dog — Multi-SKU B2B/ODM Request]") + '&body=' + encodeURIComponent(trayBrief) + '">✉ Email</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* SEARCH & 7-TAB HEALTH/BITE FILTER TOOLBAR */
        '<div class="fy5-toolbar">' +
          '<div class="fy5-search-row">' +
            '<input type="text" id="fy5-search" class="fy5-search-input" value="' + searchQ.replace(/"/g, "&quot;") + '" placeholder="' + tx("Search by formula name, code (FYD-01~12), joint, large bite, ginseng, lutein, puppy, senior...", "Cari nama formula, kode (FYD-01~12), sendi, large bite, ginseng, lutein, puppy, senior...") + '">' +
            '<span style="font-family:var(--ob-font-mono);font-size:12px;font-weight:800;color:var(--ob-navy);">' + tx("Showing ", "Menampilkan ") + visibleSkus.length + ' / ' + B.skus.length + ' SKUs</span>' +
          '</div>' +
          '<div class="fy-filter-bar" style="margin-bottom:0;">' + filterHtml + '</div>' +
        '</div>' +

        /* 12-SKU PRODUCT GRID */
        '<div class="ob-grid-3">' + cardsHtml + '</div>' +

        /* KIBBLE GEOMETRY & ODM SCOPE VISUALS */
        '<div class="fy-split-2" style="margin-top:46px;">' +
          '<div><img src="./storage/kibble-canine-geometry.svg" alt="Canine Kibble Geometry" style="width:100%;height:auto;border-radius:18px;box-shadow:0 12px 28px -10px rgba(11,31,58,0.1);"></div>' +
          '<div><img src="./storage/odm-canine-customization.svg" alt="Turnkey Canine ODM Scope" style="width:100%;height:auto;border-radius:18px;box-shadow:0 12px 28px -10px rgba(11,31,58,0.16);"></div>' +
        '</div>' +
      '</div></section>';

    var sInput = document.getElementById("fy5-search");
    if (sInput) {
      sInput.addEventListener("input", function () {
        searchQ = sInput.value;
        var pos = sInput.selectionStart;
        renderCatalogPage(root);
        var again = document.getElementById("fy5-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    root.querySelectorAll("[data-cat-f]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        catFocus = btn.getAttribute("data-cat-f");
        renderCatalogPage(root);
      });
    });
    root.querySelectorAll("[data-fy-pre]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-fy-pre");
        if (mode === "all")   pickedCodes = B.skus.map(function (s) { return s.code; });
        if (mode === "core6") pickedCodes = ["FYD-01", "FYD-03", "FYD-04", "FYD-06", "FYD-08", "FYD-09"];
        if (mode === "large") pickedCodes = ["FYD-02", "FYD-11"];
        if (mode === "clear") pickedCodes = [];
        renderCatalogPage(root);
      });
    });
    root.querySelectorAll(".fy5-pick-cb").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var val = cb.value;
        if (cb.checked && pickedCodes.indexOf(val) === -1) pickedCodes.push(val);
        if (!cb.checked) pickedCodes = pickedCodes.filter(function (x) { return x !== val; });
        renderCatalogPage(root);
      });
    });
    var mSel = document.getElementById("fy5-tray-mode");
    if (mSel) mSel.addEventListener("change", function () { trayMode = mSel.value; renderCatalogPage(root); });
    var pSel = document.getElementById("fy5-tray-pack");
    if (pSel) pSel.addEventListener("change", function () { trayPack = pSel.value; renderCatalogPage(root); });
  }

  /* ========================================================================
     2. INDIVIDUAL CANINE PRODUCT DETAIL PAGE RENDERER (product__<slug>.html)
     ======================================================================== */
  function renderPdpPage(root) {
    var tx = P.tx;
    var slug = document.body.getAttribute("data-sku-slug") || "";
    var sku = B.skus.filter(function (s) { return s.slug === slug; })[0] || B.skus[0];
    var det = SKU_DETAILS[sku.slug] || SKU_DETAILS["strong-joint-care"];
    var title = tx(sku.nameEn, sku.nameId);
    if (!dogWeight) dogWeight = det.defaultWeight || 5;

    var gallerySlides = [
      { tag: sku.code + " • COLOR-CODED CONCEPT POUCH",       src: det.packSvg, cls: "" },
      { tag: "CONCEPT DESIGN A • FOREST EMERALD POUCH",       src: B.conceptA,  cls: "is-cover-photo" },
      { tag: "CONCEPT DESIGN B • IVORY N.B.S. EDITION",       src: B.conceptB,  cls: isRealDualPhotoB() ? "is-front-crop" : "is-cover-photo" },
      { tag: "CANINE CARE & BREED PROFILE",                   src: sku.photo,   cls: "is-cover-photo" },
      { tag: "ACTIVE VITALITY & CLINICAL COUNSELING FOCUS",   src: det.pdpPhoto,cls: "is-cover-photo" }
    ];
    var activeSlide = gallerySlides[galIdx] || gallerySlides[0];

    var thumbsHtml = gallerySlides.map(function (gl, idx) {
      return (
        '<button type="button" class="pdp-thumb-btn' + (idx === galIdx ? ' is-active' : '') + '" data-gal-idx="' + idx + '" title="' + gl.tag + '">' +
          '<img src="' + gl.src + '" alt="Thumb ' + (idx + 1) + '">' +
        '</button>'
      );
    }).join("");

    /* Sibling Kibble Size Switcher Banner (for Joint & Total Wellbeing Regular <-> Large Bite pairs) */
    var siblingHtml = "";
    if (det.siblingSlug) {
      var sibObj = B.skus.filter(function (x) { return x.slug === det.siblingSlug; })[0];
      if (sibObj) {
        siblingHtml =
          '<div class="pdp-sibling-callout">' +
            '<span>🦷 ' + tx(det.siblingNoteEn, det.siblingNoteId) + '</span>' +
            '<a href="./product__' + sibObj.slug + '.html">' + sibObj.code + ' ' + tx(sibObj.nameEn, sibObj.nameId) + ' →</a>' +
          '</div>';
      }
    }

    var packBtnsHtml = B.b2bPacks.map(function (pk, idx) {
      var shortTag = idx === 0 ? "Trial" : (idx === 1 ? "Concept" : (idx === 4 ? "Kennel" : "Retail"));
      return (
        '<button type="button" class="pdp-pack-btn' + (idx === pdpPackIdx ? ' is-active' : '') + '" data-pack-idx="' + idx + '">' +
          '<strong>' + pk.size + '</strong>' +
          '<span>' + shortTag + '</span>' +
        '</button>'
      );
    }).join("");

    var chosenPack = B.b2bPacks[pdpPackIdx] || B.b2bPacks[1];
    var modeText = pdpMode === "odm"
      ? "Custom Private-Label / ODM Production by sisPet Inc."
      : "B2B Wholesale Distribution (Forever-Young Dog)";

    var inquiryMsg =
      "[sisPet Inc. | PT. SISTAR Indonesia — Forever-Young Dog SKU Inquiry]\n" +
      "• Formula: " + sku.code + " — " + sku.nameEn + " (" + det.kibbleMm + ")\n" +
      "• Mode: " + modeText + "\n" +
      "• Target Pack Size: " + chosenPack.size + " (" + chosenPack.en + ")\n" +
      "• Baseline Spec: CP " + sku.protein + " / Fat " + sku.fat + " / Ca:P " + sku.caP;

    var benefitsData = (P.getLang() === "id") ? det.benefitsId : det.benefitsEn;
    var benefitCards = benefitsData.map(function (bf) {
      return (
        '<div class="ob-card" style="border-top:3.5px solid var(--ob-brand);">' +
          '<div>' +
            '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">' + bf[0] + '</span>' +
            '<h4 style="margin:5px 0 7px;font-size:16.5px;color:var(--ob-navy);">' + bf[1] + '</h4>' +
            '<p style="margin:0;font-size:13.2px;color:var(--ob-muted);line-height:1.58;">' + bf[2] + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var cpNum  = parseFloat(sku.protein) || 24;
    var fatNum = parseFloat(sku.fat) || 12;
    var fibNum = parseFloat(sku.fiber) || 4.0;
    var ashNum = parseFloat(sku.ash) || 8.0;

    /* Metabolic Body-Weight (W^0.75) Canine Feeding Estimator (3kg Toy to 35kg+ Large Breed) */
    var weights = [3, 5, 10, 15, 25, 35];
    var wBtns = weights.map(function (w) {
      return '<button type="button" class="pdp-wbtn' + (dogWeight === w ? ' is-active' : '') + '" data-dog-w="' + w + '">' + w + (w === 35 ? "+ kg" : " kg") + '</button>';
    }).join("");
    var metabolicBase = Math.pow(dogWeight, 0.75) * (det.merFactor || 28.5);
    var estLow  = Math.round(metabolicBase * 0.9);
    var estHigh = Math.round(metabolicBase * 1.1);

    /* Curated Related Formulas (Prioritize same health focus + core staples, 6 cards) */
    var relatedPool = B.skus.filter(function (s) { return s.slug !== sku.slug; });
    relatedPool.sort(function (a, b) {
      var aMatch = (a.focus === sku.focus) ? 0 : 1;
      var bMatch = (b.focus === sku.focus) ? 0 : 1;
      return aMatch - bMatch;
    });
    var relatedCards = relatedPool.slice(0, 6).map(function (s) {
      var d2 = SKU_DETAILS[s.slug] || {};
      return (
        '<a href="./product__' + s.slug + '.html" class="ob-card" style="text-decoration:none;transition:transform 0.18s ease;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<img src="' + (d2.packSvg || "./storage/sku-pack-fyd-01.svg") + '" alt="' + s.code + '" style="width:58px;height:auto;flex-shrink:0;">' +
            '<div>' +
              '<span style="font-family:var(--ob-font-mono);font-size:10px;font-weight:800;color:var(--ob-brand);">' + s.code + ' • ' + (d2.kibbleMm || "~8mm").split(" ")[0] + ' • CP ' + s.protein + '</span>' +
              '<strong style="display:block;font-size:14.5px;color:var(--ob-navy);margin:2px 0;">' + tx(s.nameEn, s.nameId) + '</strong>' +
              '<span style="font-size:12px;color:var(--ob-muted);">' + tx(s.stageEn, s.stageId) + ' →</span>' +
            '</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    root.innerHTML =
      /* TOP HERO BAR WITH ODM CALLOUT & BREADCRUMB */
      '<section class="ob-hero" style="padding:36px 0 40px;"><div class="ob-container">' +
        buildOdmTopBanner(sku.code + " " + sku.nameEn) +
        '<div class="pdp-breadcrumb">' +
          '<a href="./index.html">' + tx("Home", "Beranda") + '</a><span>/</span>' +
          '<a href="./shop.html">' + tx("Products (12)", "Produk (12)") + '</a><span>/</span>' +
          '<span>' + sku.code + ' — ' + title + '</span>' +
        '</div>' +
      '</div></section>' +

      /* MAIN PDP 2-COLUMN STAGE */
      '<section class="ob-section" style="padding-top:40px;"><div class="ob-container">' +
        '<div class="pdp-main-grid">' +

          /* LEFT: INTERACTIVE 5-VIEW GALLERY */
          '<div class="pdp-gallery-card">' +
            '<div class="pdp-stage-box">' +
              '<span class="pdp-stage-tag">' + activeSlide.tag + '</span>' +
              '<img class="' + activeSlide.cls + '" src="' + activeSlide.src + '" alt="' + title + '">' +
            '</div>' +
            '<div class="pdp-thumbs-row">' + thumbsHtml + '</div>' +
            '<p style="margin:12px 0 0;font-size:11.8px;color:var(--ob-muted);text-align:center;">' +
              tx("* Package visuals shown are Concept Designs currently under refinement; customizable for sisPet Inc. ODM partners.", "* Visual kemasan di atas merupakan Desain Konsep yang dapat dikustomisasi penuh bagi mitra ODM sisPet Inc.") +
            '</p>' +
          '</div>' +

          /* RIGHT: B2B & ODM CONFIGURATOR */
          '<div class="pdp-info-card">' +
            '<div class="pdp-code-row">' +
              '<span class="fy-eyebrow" style="margin-bottom:0;">' + sku.code + ' • ' + tx(sku.badgeEn, sku.badgeId) + '</span>' +
              '<span class="pdp-zero-srp">✓ ' + tx("B2B Margin Protected • Zero Public SRP", "Proteksi Margin B2B • Tanpa Harga Publik") + '</span>' +
            '</div>' +
            '<h1 class="pdp-title">' + title + '</h1>' +
            '<div class="pdp-stage-sub">' + tx("Target Dogs: ", "Target Anjing: ") + tx(sku.stageEn, sku.stageId) + ' &nbsp;•&nbsp; ' + det.kibbleMm + ' &nbsp;•&nbsp; ' + det.kcal + '</div>' +
            siblingHtml +
            '<p style="font-size:14.5px;color:var(--ob-ink);line-height:1.68;margin:0 0 14px;">' + tx(sku.descEn, sku.descId) + '</p>' +

            '<div style="padding:12px 14px;border-radius:12px;background:#F8FAFC;border:1px solid var(--ob-border);font-size:13px;line-height:1.6;">' +
              '<strong style="color:var(--ob-brand);display:block;margin-bottom:3px;">🥩 ' + tx("Human-Grade Fresh Meats &amp; Restorative Actives:", "Komposisi Daging Segar Human-Grade &amp; Bahan Aktif:") + '</strong>' +
              tx(sku.rawEn, sku.rawId) +
            '</div>' +

            /* 1. ENGAGEMENT MODE SWITCH (B2B vs ODM) */
            '<div class="pdp-mode-switch">' +
              '<button type="button" class="pdp-mode-btn' + (pdpMode==="b2b"?" is-active":"") + '" data-pdp-mode="b2b">' +
                '<small>TRACK A • WHOLESALE</small>' +
                '<strong>' + tx("B2B Distribution Supply", "Distribusi Grosir B2B") + '</strong>' +
              '</button>' +
              '<button type="button" class="pdp-mode-btn' + (pdpMode==="odm"?" is-active":"") + '" data-pdp-mode="odm">' +
                '<small>TRACK B • PRIVATE LABEL</small>' +
                '<strong>🏭 ' + tx("Custom ODM by sisPet Inc.", "Produksi ODM sisPet Inc.") + '</strong>' +
              '</button>' +
            '</div>' +

            /* 2. B2B & ODM PACK FORMAT SELECTOR */
            '<label style="display:block;font-size:12px;font-weight:800;color:var(--ob-navy);margin-bottom:7px;">' +
              tx("Select Target Pack Format (B2B &amp; ODM Available Options):", "Pilih Format Ukuran Kemasan (Opsi Tersedia B2B &amp; ODM):") +
            '</label>' +
            '<div class="pdp-pack-selector">' + packBtnsHtml + '</div>' +

            '<div style="padding:11px 14px;border-radius:10px;background:var(--ob-brand-soft);border:1px solid rgba(19,70,54,0.22);font-size:12.5px;color:var(--ob-navy);margin-bottom:18px;">' +
              '<strong>' + chosenPack.size + ' — ' + tx(chosenPack.en, chosenPack.id) + ':</strong> ' +
              (pdpMode === "odm"
                ? tx("sisPet Inc. manufactures this exact canine recipe under your brand artwork, chosen kibble die (6.5mm–13mm), and export/Team RA registration.", "sisPet Inc. memproduksi formula anjing ini menggunakan merek Anda sendiri, pilihan ukuran kibble (6.5mm–13mm), serta dokumen registrasi lengkap.")
                : tx("Available for regional distributors, pet shops, vet clinics, grooming salons, and breeders under SISTAR Fair Win-Win B2B terms.", "Tersedia untuk distributor wilayah, pet shop, klinik hewan, salon grooming, dan breeder dengan program margin SISTAR Fair.")) +
            '</div>' +

            /* 3. INSTANT DISPATCH CTA BUTTONS */
            '<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;margin-bottom:10px;">' +
              '<a class="ob-btn ob-btn-wa" href="' + P.waMain(inquiryMsg) + '" target="_blank" rel="noopener">💬 ' +
                (pdpMode === "odm" ? tx("Request ODM Quote (WA Main)", "Konsultasi ODM (WA Utama)") : tx("Request B2B Offer Sheet (WA)", "Minta Offer Sheet B2B (WA)")) +
              '</a>' +
              '<a class="ob-btn ob-btn-orange" href="mailto:' + P.email + '?subject=' + encodeURIComponent("[" + sku.code + " " + modeText + "]") + '&body=' + encodeURIComponent(inquiryMsg) + '">✉ ' + tx("Email Inquiry", "Kirim Email") + '</a>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--ob-muted);padding-top:6px;">' +
              '<span>Main WA: <strong>081 394 411 002</strong></span>' +
              '<a href="' + P.waSub(inquiryMsg) + '" target="_blank" rel="noopener" style="color:var(--ob-wa);font-weight:700;text-decoration:none;">💬 Line 2: 0857-2218-1825 →</a>' +
            '</div>' +
          '</div>' +

        '</div>' +
      '</section>' +

      /* 4 FUNCTIONAL CLINICAL & COUNSELING HIGHLIGHTS */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="fy-sec-head">' +
          '<span class="fy-eyebrow">' + tx("CLINICAL & RETAIL COUNSELING HIGHLIGHTS", "KEUNGGULAN KLINIS & POIN KONSELING RITEL") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Four Targeted Mechanisms Inside <em>" + sku.nameEn + "</em>", "Empat Mekanisme Nutrisi Utama dalam <em>" + sku.nameId + "</em>") + '</h2>' +
        '</div>' +
        '<div class="ob-grid-4">' + benefitCards + '</div>' +
      '</div></section>' +

      /* NUTRITIONAL ANALYSIS BARS + METABOLIC DAILY FEEDING CALCULATOR */
      '<section class="ob-section"><div class="ob-container"><div class="fy-split-2">' +
        '<div>' +
          '<span class="fy-eyebrow">' + tx("BASELINE NUTRITIONAL SPECIFICATION", "SPESIFIKASI ANALISIS NUTRISI DASAR") + '</span>' +
          '<h2 class="fy-sec-title">' + tx("Calibrated Under <em>SISTAR N.B.S.</em> Canine Standards", "Terkalibrasi Berdasarkan Standar <em>SISTAR N.B.S.</em>") + '</h2>' +
          '<p style="font-size:13.6px;color:var(--ob-muted);margin:0 0 18px;">' +
            tx("Target analytical values below represent baseline Korean human-grade production specs designed to align with AAFCO/FEDIAF canine profiles (final registered tolerances may vary slightly by market or ODM contract).", "Target analisis di bawah merupakan spesifikasi dasar produksi human-grade Korea yang mengacu pada pedoman AAFCO/FEDIAF (toleransi registrasi akhir dapat menyesuaikan pasar tujuan atau kontrak ODM).") +
          '</p>' +
          '<div class="pdp-ga-bars">' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Protein (Fresh Duck / Poultry / Lamb Core)", "Protein Kasar (Basis Bebek / Ayam / Domba Segar)") + '</span><span>' + sku.protein + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(cpNum * 3.0, 95) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Fat (Balanced Energy &amp; Omega Lipids)", "Lemak Kasar (Energi &amp; Asam Lemak Omega)") + '</span><span>' + sku.fat + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(fatNum * 4.8, 90) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Fiber (Synbiotic &amp; Digestive Transit)", "Serat Kasar (Sinbiotik &amp; Kelancaran Cerna)") + '</span><span>' + sku.fiber + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(fibNum * 11.5, 84) + '%;"></div></div></div>' +
            '<div class="pdp-bar-item"><div class="pdp-bar-top"><span>' + tx("Crude Ash &amp; Calcium : Phosphorus Ratio", "Kadar Abu &amp; Rasio Kalsium : Fosfor") + '</span><span>Ash ' + sku.ash + ' &nbsp;|&nbsp; Ca:P ' + sku.caP + '</span></div><div class="pdp-bar-track"><div class="pdp-bar-fill" style="width:' + Math.min(ashNum * 8.2, 78) + '%;"></div></div></div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="pdp-feed-calc">' +
            '<span class="fy-eyebrow">' + tx("METABOLIC DAILY FEEDING ESTIMATOR", "KALKULATOR TAKARAN HARIAN ANJING") + '</span>' +
            '<h3 style="margin:4px 0 6px;font-size:21px;color:var(--ob-navy);">' + tx("Estimated Daily Portion by Dog Body Weight", "Estimasi Porsi Harian Berdasarkan Berat Badan Anjing") + '</h3>' +
            '<p style="margin:0;font-size:13px;color:var(--ob-muted);">' + tx("Select dog body weight below (typical metabolic estimate; adjust portions according to breed activity, age, and body condition):", "Pilih berat badan anjing di bawah (estimasi kebutuhan metabolik umum; sesuaikan dengan aktivitas harian dan usia anjing):") + '</p>' +
            '<div class="pdp-weight-btns">' + wBtns + '</div>' +
            '<div class="pdp-feed-result">' +
              '<div><small style="font-family:var(--ob-font-mono);font-size:10.5px;color:var(--ob-brand);font-weight:800;display:block;">' + tx("ESTIMATED DAILY AMOUNT (" + dogWeight + (dogWeight===35?"+":"") + " KG DOG)", "ESTIMASI PORSI HARIAN (ANJING " + dogWeight + (dogWeight===35?"+":"") + " KG)") + '</small>' +
              '<strong style="font-size:26px;font-family:var(--ob-font-mono);color:var(--ob-navy);">' + estLow + 'g – ' + estHigh + 'g / ' + tx("day", "hari") + '</strong></div>' +
              '<div style="font-size:12.5px;color:var(--ob-muted);text-align:right;">' + tx("Split into 2 meals + fresh water", "Bagi menjadi 2x makan sehari") + '<br><strong>' + det.kcal + '</strong></div>' +
            '</div>' +
            '<img src="./storage/canine-feeding-guide.svg" alt="7-Day Transition Protocol" style="width:100%;height:auto;display:block;border-radius:12px;margin-top:16px;">' +
          '</div>' +
        '</div>' +
      '</div></div></section>' +

      /* TURNKEY ODM & KOREAN FACILITY ASSURANCE */
      '<section class="ob-section is-white"><div class="ob-container"><div class="fy-split-2">' +
        '<div><img src="./storage/odm-canine-customization.svg" alt="sisPet Inc. Turnkey Canine ODM" style="width:100%;height:auto;border-radius:16px;display:block;margin-bottom:14px;"><img src="./storage/kibble-canine-geometry.svg" alt="Canine Kibble Geometry" style="width:100%;height:auto;border-radius:16px;display:block;"></div>' +
        '<div>' +
          '<span class="fy-eyebrow">🏭 SISPET INC. TURNKEY ODM &amp; KOREAN FACILITY QC</span>' +
          '<h2 class="fy-sec-title">' + tx("Produce <em>Your Own Private-Label Brand</em> Using This Exact Canine Formula", "Produksi <em>Merek Eksklusif Anda Sendiri</em> Menggunakan Formula Ini") + '</h2>' +
          '<p class="fy-sec-desc" style="margin-bottom:16px;">' + tx("Want to launch a dedicated canine diet matching " + sku.code + " (" + sku.nameEn + ")? sisPet Inc. (*sc- sistar company) manages turnkey Korean ODM production at our partnered HACCP &amp; ISO 9001 facility—featuring mycotoxin &amp; NIR raw-material screening, enclosed tubular Chain-Vey conveying, and 3-Zone positive-pressure cleanroom HVAC.", "Ingin meluncurkan merek pakan anjing eksklusif dengan spesifikasi setara " + sku.code + " (" + sku.nameId + ")? sisPet Inc. mengelola manufaktur ODM secara menyeluruh di fasilitas mitra Korea bersertifikat HACCP &amp; ISO 9001 yang dilengkapi skrining bahan baku NIR/mikotoksin, konveyor tertutup Chain-Vey, serta ruang bersih HVAC 3-Zona.") + '</p>' +
          '<div class="ob-btn-row">' +
            '<a class="ob-btn ob-btn-orange" href="' + P.waMain("Hello sisPet Inc., we want to launch a Custom ODM dog food brand based on " + sku.code + " " + sku.nameEn + ".") + '" target="_blank">🏭 ' + tx("Consult sisPet Inc. ODM Team", "Konsultasi Tim ODM sisPet Inc.") + '</a>' +
            '<a class="ob-btn ob-btn-outline" href="./shop.html">← ' + tx("Back to All 12 SKUs", "Kembali ke Katalog 12 SKU") + '</a>' +
          '</div>' +
        '</div>' +
      '</div></div></section>' +

      /* RELATED CANINE PRESCRIPTIONS */
      '<section class="ob-section"><div class="ob-container">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">' +
          '<h3 style="margin:0;font-size:22px;font-weight:800;color:var(--ob-navy);">' + tx("Explore Related Forever-Young Canine Prescriptions", "Jelajahi Formula Fungsional Forever-Young Lainnya") + '</h3>' +
          '<a href="./shop.html" style="color:var(--ob-brand);font-weight:800;font-size:13.5px;text-decoration:none;">' + tx("View Full 12-SKU Catalog →", "Lihat Semua 12 SKU →") + '</a>' +
        '</div>' +
        '<div class="ob-grid-3">' + relatedCards + '</div>' +
      '</div></section>';

    root.querySelectorAll("[data-gal-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        galIdx = parseInt(b.getAttribute("data-gal-idx"), 10) || 0;
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-pdp-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        pdpMode = b.getAttribute("data-pdp-mode");
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-pack-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        pdpPackIdx = parseInt(b.getAttribute("data-pack-idx"), 10) || 0;
        renderPdpPage(root);
      });
    });
    root.querySelectorAll("[data-dog-w]").forEach(function (b) {
      b.addEventListener("click", function () {
        dogWeight = parseInt(b.getAttribute("data-dog-w"), 10) || 5;
        renderPdpPage(root);
      });
    });
  }

  function bootStage5() {
    var catEl = document.getElementById("fy-catalog-app");
    var pdpEl = document.getElementById("fy-pdp-app");
    if (catEl) renderCatalogPage(catEl);
    if (pdpEl) renderPdpPage(pdpEl);
  }

  document.addEventListener("DOMContentLoaded", bootStage5);
  P.onLangChange(bootStage5);
})();