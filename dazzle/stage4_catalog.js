/* ==========================================================================
   [STAGE 4] DAZZLE SUPER-PREMIUM CATALOG, 5-SKU PDP DOSSIER & BROCHURE ENGINE
   - Covers:
     A) shop.html & all product-category*.html (+ id__ counterparts)
     B) All 5 Individual Product Pages (Small Breed 5mm, All-Stage Dog 7mm,
        All-Stage Cat Chicken & Salmon, Soft Tear Stains, Soft Bronchi/Lamb)
     C) brochure.html (both root /brochure.html and /dazzle/brochure.html)
   - Policy: 100% Non-Destructive Preservation + Strict Zero-Price Exposure
   ========================================================================== */
(function () {
  "use strict";

  var PAGES = {
    shop: "shop.html",
    brochure: "brochure.html",
    contact: "contact-us.html",
    ingred: "manufacturing-ingredients.html",
    smallBreed: "product__dazzle-small-breed-dog-food.html",
    allStageDog: "product__dazzle-lamb-rice-dog-food.html",
    catProd: "product__dry-food-cat-dazzle-all-life-stages.html",
    softTear: "product__soft-dog-food-dazzle-tear-stain.html",
    softBronchi: "product__soft-dog-food-lamb-rice-all-life-stages.html",
    dogDryCat: "product-category__dry-food__for-dogs.html",
    catDryCat: "product-category__dry-food__for-cats.html",
    softCat: "product-category__soft-food-gen-2.html"
  };

  var pathname = window.location.pathname || "";
  var inDazzleFolder = pathname.indexOf("/dazzle") !== -1;
  var basePrefix = inDazzleFolder ? "./" : "/dazzle/";
  var cleanPath = pathname.replace(/\/+$/, "");
  var currentFile = cleanPath.split("/").pop() || "index.html";
  if (currentFile === "" || currentFile.toLowerCase() === "dazzle") {
    currentFile = "index.html";
  } else if (currentFile.indexOf(".") === -1) {
    currentFile = currentFile + ".html";
  }

  var baseEn = currentFile.replace(/^id_+/, "");
  var urlParams = new URLSearchParams(window.location.search);
  var isId = /^id_+/.test(currentFile) || urlParams.get("lang") === "id";

  var cfg = window.SISPET_CONFIG || {};
  var wa1 = (cfg.whatsapp1 && cfg.whatsapp1.intl) ? cfg.whatsapp1.intl : "6285722181825";
  var wa2 = (cfg.whatsapp2 && cfg.whatsapp2.intl) ? cfg.whatsapp2.intl : "6281394411002";
  var wa1Disp = (cfg.whatsapp1 && cfg.whatsapp1.display) ? cfg.whatsapp1.display : "0857-2218-1825";
  var wa2Disp = (cfg.whatsapp2 && cfg.whatsapp2.display) ? cfg.whatsapp2.display : "081 394 411 002";
  var email = cfg.email || "sispet@sistarcompany.com";

  function linkTo(enFile) {
    if (isId && cfg.idFileMap && cfg.idFileMap[enFile]) {
      return basePrefix + cfg.idFileMap[enFile];
    }
    return isId ? (basePrefix + enFile + "?lang=id") : (basePrefix + enFile);
  }

  function waHref(num, msg) {
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  // 페이지 유형 판별: brochure | catalog | pdp
  var isBrochurePage = (baseEn === "brochure.html");
  var isCatalogPage  = (baseEn === "shop.html" || baseEn.indexOf("product-category") === 0);
  var isPdpPage      = (!isCatalogPage && baseEn.indexOf("product") === 0);

  if (!isBrochurePage && !isCatalogPage && !isPdpPage) return;

  /* ========================================================================
     5-SKU MASTER CLINICAL & MERCHANDISING DATABASE (EN + ID, ZERO PRICE)
     ======================================================================== */
  var DRY_PACKS_EN = [
    { unit: "1.50 Kg", sub: "Retail Zipper (NO AIR-HOLE)", role: "Core Retail Shelf Driver — Hermetically sealed NO AIR-HOLE barrier film & heavy-duty zip-lock protect 99.15% animal oil against Indonesia's tropical humidity and insects." },
    { unit: "15.00 Kg", sub: "Pro / Breeder Bulk Sack", role: "Loyalty & Professional Bulk — High-retention bulk sack for repeat multi-pet families, breeders, catteries, pet hotels, and veterinary clinic nutrition programs." },
    { unit: "70g × 150 EA (10.50 Kg)", sub: "B2B Sample Master Carton", role: "Store Sell-Out Trial Engine — 150 individual 70g sachets (10.50 Kg Net Wt) designed for first-visit trials, vet recovery testing, and grooming check-out gifts." }
  ];

  var DRY_PACKS_ID = [
    { unit: "1.50 Kg", sub: "Ritel Zipper (NO AIR-HOLE)", role: "Penggerak Utama Rak Ritel — Kemasan kedap udara NO AIR-HOLE & zip-lock tebal melindungi 99,15% minyak hewani dari kelembapan tropis Indonesia serta serangan semut/kutu." },
    { unit: "15.00 Kg", sub: "Karung Bulk Pro / Breeder", role: "Kemasan Loyalitas & Profesional — Solusi ideal bagi pemilik banyak hewan (multi-pet), breeder, cattery, pet hotel, dan program nutrisi klinik hewan." },
    { unit: "70g × 150 EA (10.50 Kg)", sub: "Karton Master Sampel B2B", role: "Mesin Konversi Pembeli Baru — Berisi 150 sachet trial @70g (Berat Bersih 10.50 Kg) untuk sampel pengunjung toko, tes nafsu makan di klinik, atau bonus grooming." }
  ];

  var SOFT_PACKS_EN = [
    { unit: "Functional Soft Pack", sub: "Low-Temp Slow-Baked", role: "High-Margin Clinic & Salon Specialty — Moist hand-cut cubes sealed with glycerin moisture-lock technology; zero kibble dust and effortless chewing for toy & senior dogs." },
    { unit: "B2B Clinic / Salon Box", sub: "Authorized Case Allocation", role: "Counseling-Driven Functional SKU — Positioned for veterinary tear-stain/airway consultations and premium pet spa retail counters." }
  ];

  var SOFT_PACKS_ID = [
    { unit: "Functional Soft Pack", sub: "Slow-Baked Lembap", role: "Produk Spesialis Klinik & Salon — Kubus lembut panggang suhu rendah dengan pengunci kelembapan alami; bebas debu remah dan sangat mudah dikunyah anjing kecil & senior." },
    { unit: "Alokasi Karton B2B", sub: "Suplai Mitra Resmi", role: "SKU Fungsional Berbasis Konseling — Dirancang untuk rekomendasi dokter hewan dan penjualan bernilai tambah di meja kasir salon grooming." }
  ];

  var SKU_DB = {
    DOG_SMALL_BREED: {
      tierTagEn: "SUPER-PREMIUM • SMALL BREED DEDICATED (5MM)",
      tierTagId: "SUPER-PREMIUM • KHUSUS SMALL BREED (5MM)",
      qm: [
        { lblEn: "Crude Protein", lblId: "Protein Kasar", val: "28.0% Min" },
        { lblEn: "Crude Fat", lblId: "Lemak Kasar", val: "15.0% Min" },
        { lblEn: "Kibble Size", lblId: "Ukuran Kibble", val: "5 mm Micro" }
      ],
      packsEn: DRY_PACKS_EN,
      packsId: DRY_PACKS_ID,
      ga: [
        { nameEn: "Crude Protein (Clean Lamb & Chicken)", nameId: "Protein Kasar (Domba & Ayam Bersih)", val: "28.0% Min", pct: 84 },
        { nameEn: "Crude Fat (99.15% Pure Animal Lipid)", nameId: "Lemak Kasar (99,15% Minyak Hewani Murni)", val: "15.0% Min", pct: 68 },
        { nameEn: "Calcium / Phosphorus Balance", nameId: "Keseimbangan Kalsium : Fosfor", val: "1.0% / 0.8% (Optimal)", pct: 75 },
        { nameEn: "Crude Fiber (Prebiotic & Beet Pulp)", nameId: "Serat Kasar (Prebiotik)", val: "4.0% Max", pct: 35 },
        { nameEn: "Moisture (Hermetic NO AIR-HOLE)", nameId: "Kadar Air (Segel Kedap)", val: "10.0% Max", pct: 40 }
      ],
      kibbleType: "5mm",
      kibbleTitleEn: "5 mm Precision Micro-Kibble vs 7 mm Standard",
      kibbleTitleId: "Kibble Mikro Presisi 5 mm vs Standar 7 mm",
      kibbleDescEn: "Specifically calibrated for Indonesia's urban indoor small & toy breeds (Poodle, Pomeranian, Shih Tzu, Maltese, Yorkshire, Chihuahua) and weaning puppies. Reduces jaw fatigue, prevents choking, and maximizes surface area for gastric enzyme digestion.",
      kibbleDescId: "Dikalibrasi khusus untuk anjing ras kecil/toy rumahan populer di Indonesia (Poodle, Pomeranian, Shih Tzu, Maltese, Chihuahua) serta puppy. Mudah dikunyah rahang mungil dan mempercepat pencernaan enzim lambung.",
      ingredEn: "Dehydrated Clean Lamb Meal, Dehydrated Chicken Meal, Rice, 99.15% Pure Animal Oil, Proprietary DAZZLE PREMIX (Natural Glutamic-Acid Umami), 3rd-Gen Triple Synbiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Prebiotic Oligosaccharides, Boswellia Serrata Extract, MSM (Methylsulfonylmethane), L-Carnitine, Bee Propolis, North American Yucca Schidigera Extract, Essential Vitamins & Chelated Minerals. [100% PORK-FREE]",
      ingredId: "Tepung Daging Domba Bersih (Dehydrated Lamb), Tepung Daging Ayam, Beras, 99,15% Minyak Hewani Murni, DAZZLE PREMIX (Umami Asam Glutamat Alami), Sinbiotik Generasi ke-3 (L. paracasei, B. bifidum, B. longum), Oligosakarida Prebiotik, Ekstrak Boswellia Serrata, MSM, L-Karnitin, Propolis Lebah, Ekstrak Yucca Amerika Utara, Vitamin & Mineral Esensial. [JAMINAN 100% PORK-FREE]",
      feeding: [
        ["1.0 – 2.5 Kg (Toy / Puppy)", "35 – 65 g / day", "2 – 3 Meals"],
        ["2.5 – 5.0 Kg (Small Adult)", "65 – 105 g / day", "2 Meals"],
        ["5.0 – 7.5 Kg (Active Small)", "105 – 145 g / day", "2 Meals"],
        ["7.5 – 10.0 Kg (Upper Small)", "145 – 180 g / day", "2 Meals"]
      ],
      vmEn: [
        ["IDEAL CUSTOMER TARGET", "Owners of picky indoor Toy Poodles, Pomeranians, Shih Tzus, Malteses, or puppies struggling with oversized conventional pellets or smelly indoor stools."],
        ["70g TRIAL CONVERSION SCRIPT", "“Try one 70g sachet tonight—notice the 5mm tiny kibble size and how eagerly your dog finishes the bowl thanks to natural Korean umami without salty thirst.”"],
        ["REPEAT MARGIN DRIVER", "Boswellia + MSM protects fragile small-breed knees (patella), while Yucca cuts apartment stool odor within days—locking in repeat 1.50 Kg & 15.00 Kg sales."]
      ],
      vmId: [
        ["TARGET PELANGGAN UTAMA", "Pemilik Poodle, Pomeranian, Shih Tzu, Maltese, Chihuahua, atau puppy yang pilih-pilih makan (picky eater), sulit mengunyah kibble besar, atau tinggal di dalam rumah."],
        ["TIPS KONVERSI SAMPEL 70g", "“Coba 1 sachet 70g malam ini—ukuran mikro 5mm-nya pas untuk mulut anjing kecil dan aroma daging alaminya langsung disukai sejak suapan pertama.”"],
        ["ALASAN PELANGGAN REPEAT ORDER", "Boswellia + MSM merawat sendi lutut (patella) anjing kecil dan ekstrak Yucca menekan bau kotoran di dalam ruangan dalam hitungan hari."]
      ]
    },

    DOG_ALL_STAGE: {
      tierTagEn: "SUPER-PREMIUM • ALL LIFE STAGE CANINE (7MM)",
      tierTagId: "SUPER-PREMIUM • ANJING SEMUA USIA (7MM)",
      qm: [
        { lblEn: "Crude Protein", lblId: "Protein Kasar", val: "28.0% Min" },
        { lblEn: "Crude Fat", lblId: "Lemak Kasar", val: "15.0% Min" },
        { lblEn: "Kibble Size", lblId: "Ukuran Kibble", val: "7 mm Dental" }
      ],
      packsEn: DRY_PACKS_EN,
      packsId: DRY_PACKS_ID,
      ga: [
        { nameEn: "Crude Protein (High Amino-Acid Lamb & Chicken)", nameId: "Protein Kasar (Domba & Ayam Kaya Asam Amino)", val: "28.0% Min", pct: 84 },
        { nameEn: "Crude Fat (99.15% Pure Animal Lipid)", nameId: "Lemak Kasar (99,15% Minyak Hewani Murni)", val: "15.0% Min", pct: 68 },
        { nameEn: "Balanced Calcium : Phosphorus Ratio", nameId: "Rasio Ideal Kalsium : Fosfor", val: "1 : 1 Optimal", pct: 88 },
        { nameEn: "Crude Fiber (Digestive Regularity)", nameId: "Serat Kasar (Kesehatan Cerna)", val: "4.0% Max", pct: 35 },
        { nameEn: "Moisture (18-Month Shelf Stability)", nameId: "Kadar Air (Stabil 18 Bulan)", val: "10.0% Max", pct: 40 }
      ],
      kibbleType: "7mm",
      kibbleTitleEn: "7 mm Structured Dental-Crunch Pellet (Reg. CCBFR0137)",
      kibbleTitleId: "Kibble Terstruktur 7 mm Dental-Crunch (Reg. CCBFR0137)",
      kibbleDescEn: "Engineered with a crisp cellular matrix that encourages mechanical chewing—naturally brushing away surface plaque and limiting tartar buildup while maintaining high energy density across puppies, adults, and seniors.",
      kibbleDescId: "Dirancang dengan kepadatan renyah 7mm yang mendorong anjing mengunyah sempurna—membantu mengikis plak gigi secara alami serta menyuplai energi seimbang untuk anjing muda, dewasa, maupun multi-anjing.",
      ingredEn: "Dehydrated Clean Lamb Meal, Dehydrated Chicken Meal, Rice, 99.15% Pure Animal Oil, DAZZLE PREMIX (Natural Umami), Natural 3rd-Gen Probiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Bifidobacterium longum), Boswellia Serrata, MSM, Bee Propolis, L-Carnitine, Lecithin, North American Yucca Extract, Balanced Vitamin & Mineral Premix. [100% PORK-FREE]",
      ingredId: "Tepung Daging Domba Pilihan, Tepung Daging Ayam, Beras, 99,15% Minyak Hewani Murni, DAZZLE PREMIX (Umami Alami), Probiotik Generasi ke-3 (L. paracasei, B. bifidum, B. longum), Boswellia Serrata, MSM, Propolis, L-Karnitin, Lesitin, Ekstrak Yucca Amerika Utara, Premiks Vitamin & Mineral Seimbang. [JAMINAN 100% PORK-FREE]",
      feeding: [
        ["5.0 – 10.0 Kg (Small-Medium)", "105 – 175 g / day", "2 Meals"],
        ["10.0 – 20.0 Kg (Medium Breed)", "175 – 295 g / day", "2 Meals"],
        ["20.0 – 30.0 Kg (Large Breed)", "295 – 400 g / day", "2 Meals"],
        ["30.0 – 40.0+ Kg (Giant / Breeder)", "400 – 510 g / day", "2 Meals"]
      ],
      vmEn: [
        ["IDEAL CUSTOMER TARGET", "Multi-dog households, medium-to-large breeds (Golden, Husky, French Bulldog, Beagle, Corgi), and professional breeders needing one complete All-Stage formula."],
        ["70g TRIAL CONVERSION SCRIPT", "“Compare the aroma and crunch against your current food—DAZZLE uses 99.15% pure animal oil and Korean 3rd-Gen synbiotics for firmer, low-odor stools.”"],
        ["15.00 Kg BULK UPSELL PATH", "Customers starting on the 1.50 Kg NO AIR-HOLE zipper bag rapidly graduate to the high-value 15.00 Kg sack for multi-dog convenience."]
      ],
      vmId: [
        ["TARGET PELANGGAN UTAMA", "Keluarga dengan banyak anjing (multi-dog), ras menengah-besar (Corgi, Beagle, French Bulldog, Golden, Husky), serta breeder profesional."],
        ["TIPS KONVERSI SAMPEL 70g", "“Bandingkan aroma daging aslinya—99,15% minyak hewani murni dan sinbiotik Korea membuat nafsu makan naik sekaligus feses lebih padat & minim bau.”"],
        ["JALUR UPSELL KE 15.00 Kg", "Pelanggan yang cocok dengan kemasan 1.50 Kg sangat mudah diarahkan menjadi pelanggan tetap karung 15.00 Kg untuk efisiensi bulanan."]
      ]
    },

    CAT_ALL_STAGE: {
      tierTagEn: "FELINE SUPER-PREMIUM • FLUTD & HAIRBALL SHIELD (32% CP)",
      tierTagId: "SUPER-PREMIUM KUCING • PERISAI FLUTD & HAIRBALL (32% CP)",
      qm: [
        { lblEn: "Crude Protein", lblId: "Protein Kasar", val: "32.0% Min" },
        { lblEn: "Crude Fat", lblId: "Lemak Kasar", val: "12.0% Min" },
        { lblEn: "Urinary Care", lblId: "Kesehatan Kemih", val: "FLUTD pH Shield" }
      ],
      packsEn: DRY_PACKS_EN,
      packsId: DRY_PACKS_ID,
      ga: [
        { nameEn: "Crude Protein (High-BV Chicken & Salmon)", nameId: "Protein Kasar (Ayam & Salmon High-BV)", val: "32.0% Min", pct: 92 },
        { nameEn: "Crude Fat (Marine Omega-3/6 & Animal Lipid)", nameId: "Lemak Kasar (Omega-3/6 Salmon & Ayam)", val: "12.0% Min", pct: 60 },
        { nameEn: "Urinary pH & Low-Sodium Calibration", nameId: "Kontrol pH Urin Sedikit Asam (Cegah FLUTD)", val: "Optimal Feline pH", pct: 94 },
        { nameEn: "Hairball & Anti-Constipation Fiber Matrix", nameId: "Matriks Serat Anti-Hairball & Anti-Sembelit", val: "Functional Fiber", pct: 80 },
        { nameEn: "Taurine, Cranberry, Blueberry & Propolis", nameId: "Taurin, Cranberry, Blueberry & Propolis", val: "Full Inclusion", pct: 90 }
      ],
      kibbleType: "triangle",
      kibbleTitleEn: "Precision Triangular Feline Kibble (Easy Tongue Pickup)",
      kibbleTitleId: "Kibble Segitiga Presisi Kucing (Mudah Diambil & Renyah)",
      kibbleDescEn: "Cats pick up food differently than dogs. The contoured triangular geometry allows brachycephalic (Persian, Exotic, British Shorthair) and domestic cats alike to grasp kibble effortlessly and crack it cleanly without gulping.",
      kibbleDescId: "Bentuk segitiga presisi memudahkan kucing berwajah datar (Persia, British Shorthair, Exotic) maupun kucing domestik mengambil butiran pakan dengan lidah dan mengunyahnya tanpa tersedak.",
      ingredEn: "Dehydrated Chicken Meal, Dehydrated Salmon Meal, Fish Oil (DHA/EPA Omega-3), Chicken Oil, Beet Pulp (Hairball Fiber), Cranberry, Blueberry, Essential Taurine, 3rd-Gen Synbiotics (Lactobacillus paracasei, Bifidobacterium bifidum, Oligosaccharides), Boswellia Serrata, MSM, Bee Propolis (Oral Care), North American Yucca Extract, Egg & Banana Powder, Low-Sodium Vitamin/Mineral Premix. [100% PORK-FREE]",
      ingredId: "Tepung Daging Ayam, Tepung Salmon Pilihan, Minyak Ikan (Omega-3 DHA/EPA), Minyak Ayam, Beet Pulp (Serat Hairball), Cranberry, Blueberry, Taurin Esensial, Sinbiotik Generasi ke-3 (L. paracasei, B. bifidum, Oligosakarida), Boswellia, MSM, Propolis (Kesehatan Gusi), Ekstrak Yucca Amerika Utara, Premiks Vitamin/Mineral Rendah Natrium. [JAMINAN 100% PORK-FREE]",
      feeding: [
        ["1.0 – 2.0 Kg (Kitten / Young Cat)", "30 – 45 g / day", "Free-Choice / 3×"],
        ["2.0 – 4.0 Kg (Indoor Adult Cat)", "45 – 65 g / day", "2 – 3 Meals"],
        ["4.0 – 6.0 Kg (Large Adult Cat)", "65 – 85 g / day", "2 Meals"],
        ["6.0+ Kg / Multi-Cat Cattery", "85 – 110 g / day", "2 Meals + Fresh Water"]
      ],
      vmEn: [
        ["#1 INDONESIA CAT MARKET DRIVER", "Indonesia's massive cat-loving community actively seeks 100% PORK-FREE Korean cat food that prevents urinary stones (FLUTD), shedding/hairballs, and litter-box odor."],
        ["70g TRIAL CONVERSION SCRIPT", "“Cats are the ultimate taste critics—give one 70g Chicken & Salmon pack and watch them respond to real salmon & DAZZLE umami without excessive salt.”"],
        ["5 PROVEN CLINICAL CLAIMS ON BAG", "1) FLUTD Urinary pH Care • 2) High-Utilization Lactobacillus • 3) Boswellia & MSM • 4) Hairball Sweep • 5) Propolis Oral Care + Yucca Odor Control."]
      ],
      vmId: [
        ["PENGGERAK UTAMA PASAR KUCING RI", "Pasar terbesar pet shop di Indonesia adalah pemilik kucing yang mencari pakan 100% PORK-FREE dengan perlindungan batu kemih (FLUTD), hairball, dan bau litter box."],
        ["TIPS KONVERSI SAMPEL 70g", "“Kucing sangat pemilih soal aroma—berikan 1 sachet 70g Chicken & Salmon ini; wangi salmon aslinya langsung memikat tanpa kandungan garam tinggi.”"],
        ["5 MANFAAT KLINIS DI KEMASAN", "1) Cegah FLUTD (Kontrol pH Urin) • 2) Lactobacillus Pencernaan • 3) Boswellia & MSM • 4) Hairball Care • 5) Propolis Mulut + Yucca Pengurang Bau."]
      ]
    },

    SOFT_TEAR: {
      tierTagEn: "2ND-GEN FUNCTIONAL SOFT HAND-COOK • TEAR STAIN SOLUTION",
      tierTagId: "SOFT FOOD FUNGSIONAL GEN-2 • SOLUSI NODA AIR MATA",
      qm: [
        { lblEn: "Base Protein", lblId: "Protein Dasar", val: "Hydrolyzed Lamb" },
        { lblEn: "Core Active", lblId: "Zat Aktif Utama", val: "Taraxasterol" },
        { lblEn: "Process Tech", lblId: "Teknologi", val: "Slow-Baked Soft" }
      ],
      packsEn: SOFT_PACKS_EN,
      packsId: SOFT_PACKS_ID,
      ga: [
        { nameEn: "Hydrolyzed Single-Animal Lamb Peptides", nameId: "Peptida Domba Terhidrolisis Hipoalergenik", val: "Allergy-Safe Base", pct: 90 },
        { nameEn: "Dandelion Extract (Taraxasterol Liver Detox)", nameId: "Ekstrak Dandelion (Taraxasterol Detoks Hati)", val: "Targeted Inclusion", pct: 88 },
        { nameEn: "Hyaluronic Acid + Omega-3 + L-Lysine", nameId: "Asam Hialuronat + Omega-3 + L-Lisin", val: "Ocular Hydration", pct: 85 },
        { nameEn: "Low-Temp Slow-Baked Moisture Lock", nameId: "Kelembapan Alami Slow-Baking (Bebas Debu)", val: "Moist Soft Cube", pct: 82 }
      ],
      kibbleType: "soft",
      kibbleTitleEn: "Low-Temperature Slow-Baked Hand-Cut Moist Cube",
      kibbleTitleId: "Kubus Lembut Hand-Cut Panggang Suhu Rendah",
      kibbleDescEn: "Unlike dry extruded treats or messy wet cans, slow baking preserves heat-sensitive botanical actives while Glycerin moisture-control keeps every cube tender, aromatic, and 100% crumble-free.",
      kibbleDescId: "Berbeda dari pakan kering keras maupun kaleng basah, pemanggangan lambat suhu rendah menjaga zat aktif herbal tetap utuh dengan tekstur empuk yang bisa diberikan sebagai pakan utama maupun topper fungsional.",
      ingredEn: "Hydrolyzed Clean Lamb Protein, Dandelion Extract (rich in Taraxasterol for hepatic porphyrin detoxification), Hyaluronic Acid, Marine Omega-3 Fatty Acids, L-Lysine, Natural Glycerin Freshness Coating, 3rd-Gen Digestive Support, Essential Vitamins & Minerals. [100% PORK-FREE]",
      ingredId: "Protein Domba Terhidrolisis (Hipoalergenik), Ekstrak Dandelion (kaya Taraxasterol untuk detoksifikasi hati penyebab noda porphyrin air mata), Asam Hialuronat, Omega-3, L-Lisin, Pelapis Kelembapan Alami, Vitamin & Mineral Esensial. [JAMINAN 100% PORK-FREE]",
      feeding: [
        ["1.0 – 3.0 Kg (White-Coat Toy Dogs)", "35 – 75 g / day (or 30% Topper)", "2 Meals"],
        ["3.0 – 6.0 Kg (Maltese / Bichon / Shih Tzu)", "75 – 125 g / day (or 30% Topper)", "2 Meals"],
        ["6.0 – 10.0 Kg (Small-Medium Sensitive)", "125 – 185 g / day", "2 Meals"]
      ],
      vmEn: [
        ["GROOMING SALON & VET GOLDMINE", "Every grooming salon sees Maltese, Bichon, White Poodle, and Shih Tzu clients frustrated by reddish tear stains. Surface wiping isn't enough—internal nutritional care closes the sale."],
        ["DUAL FEEDING FLEXIBILITY", "Can be sold as a 100% complete soft meal for picky/senior dogs OR mixed as a 25–30% functional topper over DAZZLE Small Breed 5mm Dry Food!"],
        ["ZERO DIRECT COMPETITION", "Positioned as an exclusive Korean 2nd-Gen soft functional diet—commanding premium clinical authority without price comparison wars."]
      ],
      vmId: [
        ["PRODUK EMAS SALON GROOMING & KLINIK", "Setiap hari salon grooming menangani Maltese, Bichon, Poodle Putih, dan Shih Tzu dengan masalah noda air mata merah. Perawatan nutrisi dari dalam ini sangat mudah direkomendasikan groomer."],
        ["FLEKSIBEL: PAKAN UTAMA ATAU TOPPER", "Dapat disajikan sebagai pakan lembut penuh untuk anjing pemilih/senior, ATAU dicampur 25–30% sebagai topper fungsional di atas DAZZLE Small Breed 5mm!"],
        ["KEUNGGULAN KOMPETITIF EKSKLUSIF", "Kategori pakan lembut fungsional generasi ke-2 Korea yang unik di pasar Indonesia—memberikan citra profesional bagi klinik dan pet shop Anda."]
      ]
    },

    SOFT_BRONCHI: {
      tierTagEn: "2ND-GEN FUNCTIONAL SOFT HAND-COOK • BRONCHI & RESPIRATORY",
      tierTagId: "SOFT FOOD FUNGSIONAL GEN-2 • PERNAPASAN & BRONKUS",
      qm: [
        { lblEn: "Base Protein", lblId: "Protein Dasar", val: "Hydrolyzed Lamb" },
        { lblEn: "Core Active", lblId: "Zat Aktif Utama", val: "Pear Luteolin" },
        { lblEn: "Process Tech", lblId: "Teknologi", val: "Slow-Baked Soft" }
      ],
      packsEn: SOFT_PACKS_EN,
      packsId: SOFT_PACKS_ID,
      ga: [
        { nameEn: "Hydrolyzed Single-Animal Lamb Peptides", nameId: "Peptida Domba Terhidrolisis Hipoalergenik", val: "Allergy-Safe Base", pct: 90 },
        { nameEn: "Korean Pear Extract (Flavonoid Luteolin)", nameId: "Ekstrak Buah Pir Korea (Luteolin Saluran Napas)", val: "Airway Soothing", pct: 92 },
        { nameEn: "Cabbage Extract (Mucosal Antioxidant Care)", nameId: "Ekstrak Kubis (Pelindung Mukosa & Antioksidan)", val: "Mucosal Shield", pct: 84 },
        { nameEn: "Soft Slow-Baked Texture (Senior & Toy Friendly)", nameId: "Tekstur Empuk Slow-Baked (Ramah Gigi Senior)", val: "Zero Kibble Dust", pct: 86 }
      ],
      kibbleType: "soft",
      kibbleTitleEn: "Dust-Free Moist Cube for Delicate Airways & Senior Teeth",
      kibbleTitleId: "Kubus Lembut Bebas Debu untuk Saluran Napas & Gigi Sensitif",
      kibbleDescEn: "Dry kibble dust can irritate sensitive airways during feeding. Slow-baked moist cubes eliminate airborne food dust completely while delivering soothing Korean Pear Luteolin.",
      kibbleDescId: "Remah debu pakan kering biasa dapat memicu batuk saat makan. Tekstur lembap bebas debu melindungi saluran napas sensitif sekaligus menyuplai Luteolin buah pir Korea.",
      ingredEn: "Hydrolyzed Clean Lamb Protein, Concentrated Korean Pear Extract (naturally rich in Luteolin & polyphenols for bronchial/tracheal comfort), Cabbage Extract (Vitamin U mucosal & antioxidant support), Natural Glycerin Moisture-Lock, Omega Fatty Acids, Balanced Vitamins & Minerals. [100% PORK-FREE]",
      ingredId: "Protein Domba Terhidrolisis, Ekstrak Buah Pir Korea Pekat (kaya Luteolin alami untuk menenangkan bronkus & trakea), Ekstrak Kubis (antioksidan pelindung mukosa), Pengunci Kelembapan Alami, Asam Lemak Omega, Vitamin & Mineral. [JAMINAN 100% PORK-FREE]",
      feeding: [
        ["1.0 – 3.0 Kg (Pomeranian / Chihuahua / Yorkshire)", "35 – 75 g / day (or 30% Topper)", "2 – 3 Small Meals"],
        ["3.0 – 6.0 Kg (Pug / French Bulldog / Senior Small)", "75 – 125 g / day (or 30% Topper)", "2 Meals"],
        ["6.0 – 10.0 Kg (Brachycephalic / Senior Dogs)", "125 – 185 g / day", "2 Meals"]
      ],
      vmEn: [
        ["VETERINARY TRACHEAL & SENIOR NICHE", "Pomeranians, Chihuahuas, Yorkshire Terriers, Pugs, French Bulldogs, and aging dogs frequently experience honking coughs or tracheal sensitivity in air-conditioned/urban homes."],
        ["KOREAN HERBAL CREDIBILITY", "Korean Pear (Luteolin) is globally recognized in Korean wellness for respiratory care—making the benefit instantly intuitive to Indonesian pet parents."],
        ["CROSS-SELL PAIRINGS", "Pair effortlessly with DAZZLE Small Breed 5mm Dry Food as a daily functional topper to boost basket value per customer."]
      ],
      vmId: [
        ["SOLUSI KHUSUS RAS KECIL, WAJAH DATAR & SENIOR", "Pomeranian, Chihuahua, Pug, French Bulldog, dan anjing senior sering mengalami sensitivitas tenggorokan/trakea atau batuk ringan di ruangan ber-AC."],
        ["KEKUATAN HERBAL PIR KOREA (LUTEOLIN)", "Buah Pir Korea terkenal secara ilmiah kaya Luteolin untuk menenangkan pernapasan—manfaat yang langsung mudah dipahami pemilik hewan di Indonesia."],
        ["STRATEGI BUNDLING TOKO", "Sangat efektif dijual berdampingan (cross-selling) dengan DAZZLE Small Breed 5mm Dry Food untuk meningkatkan nilai transaksi pelanggan."]
      ]
    }
  };

  function detectSkuKey(filename) {
    var f = (filename || "").toLowerCase();
    if (f.indexOf("soft") !== -1 && (f.indexOf("te") !== -1 || f.indexOf("stain") !== -1)) return "SOFT_TEAR";
    if (f.indexOf("soft") !== -1) return "SOFT_BRONCHI";
    if (f.indexOf("small-breed") !== -1 || f.indexOf("small_breed") !== -1) return "DOG_SMALL_BREED";
    if (f.indexOf("cat") !== -1) return "CAT_ALL_STAGE";
    return "DOG_ALL_STAGE";
  }

  function renderKibbleSvg(kibbleType) {
    if (kibbleType === "5mm") {
      return (
        '<svg width="210" height="86" viewBox="0 0 210 86" aria-hidden="true">' +
          '<circle cx="62" cy="40" r="15" fill="#6D4C3D" stroke="#B5853B" stroke-width="2.2"/>' +
          '<text x="62" y="75" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">5mm Small Breed</text>' +
          '<circle cx="150" cy="40" r="22" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="3 3"/>' +
          '<text x="150" y="75" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#64748B">7mm Standard</text>' +
        '</svg>'
      );
    }
    if (kibbleType === "7mm") {
      return (
        '<svg width="210" height="86" viewBox="0 0 210 86" aria-hidden="true">' +
          '<circle cx="105" cy="39" r="22" fill="#5D4037" stroke="#B5853B" stroke-width="2.2"/>' +
          '<text x="105" y="76" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">7mm Dental Crunch Pellet</text>' +
        '</svg>'
      );
    }
    if (kibbleType === "triangle") {
      return (
        '<svg width="210" height="86" viewBox="0 0 210 86" aria-hidden="true">' +
          '<path d="M105 14 L130 56 L80 56 Z" stroke-linejoin="round" stroke-width="5" stroke="#6D4C3D" fill="#6D4C3D"/>' +
          '<path d="M105 12 L132 57 L78 57 Z" stroke-linejoin="round" stroke-width="1.8" stroke="#B5853B" fill="none"/>' +
          '<text x="105" y="76" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">Triangular Feline Kibble</text>' +
        '</svg>'
      );
    }
    return (
      '<svg width="210" height="86" viewBox="0 0 210 86" aria-hidden="true">' +
        '<rect x="80" y="16" width="50" height="40" rx="10" fill="#7C3F2C" stroke="#B5853B" stroke-width="2.2"/>' +
        '<text x="105" y="76" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">Slow-Baked Moist Cube</text>' +
      '</svg>'
    );
  }

  /* ========================================================================
     A. CATALOG & CATEGORY PAGES ENHANCEMENT (shop.html & product-category*)
     ======================================================================== */
  function augmentCatalogPage() {
    if (document.getElementById("sp-s4-catalog-bar")) return;
    var mainRoot = document.getElementById("content") || document.getElementById("main") || document.body;

    var pills = [
      { label: isId ? "Semua Produk Impor" : "All Imported Lineup", file: PAGES.shop, active: baseEn === PAGES.shop, sb: false },
      { label: isId ? "★ Khusus Small Breed (5mm)" : "★ Small Breed Dedicated (5mm)", file: PAGES.smallBreed, active: false, sb: true },
      { label: isId ? "Dry Food — Anjing" : "Dry Food — For Dogs", file: PAGES.dogDryCat, active: baseEn.indexOf("for-dogs") !== -1 && baseEn.indexOf("soft") === -1, sb: false },
      { label: isId ? "Dry Food — Kucing (FLUTD)" : "Dry Food — For Cats (FLUTD)", file: PAGES.catDryCat, active: baseEn.indexOf("for-cats") !== -1, sb: false },
      { label: isId ? "Soft Food Fungsional Gen-2" : "2nd-Gen Soft Functional", file: PAGES.softCat, active: baseEn.indexOf("soft") !== -1, sb: false },
      { label: isId ? "Brosur Teknis B2B" : "B2B Technical Brochure", file: PAGES.brochure, active: false, sb: false }
    ];

    var pillsHtml = pills.map(function (p) {
      var cls = "sp-cat-pill" + (p.active ? " is-active" : "") + (p.sb ? " is-sb" : "");
      return '<a class="' + cls + '" href="' + linkTo(p.file) + '">' + p.label + '</a>';
    }).join("");

    var barWrap = document.createElement("div");
    barWrap.innerHTML =
      '<div id="sp-s4-catalog-bar" class="sp-s4-wrap">' +
        '<div class="sp-s4-container">' +
          '<div class="sp-cat-header-box">' +
            '<div class="sp-cat-top-row">' +
              '<div>' +
                '<span class="sp-cat-kicker">' + (isId ? "KATALOG RESMI B2B & REFERENSI KONSUMEN • PT. SISTAR INDONESIA" : "OFFICIAL B2B CATALOG & CONSUMER QUALITY REFERENCE • PT. SISTAR INDONESIA") + '</span>' +
                '<h2>' + (isId ? "Rangkaian Lengkap Pakan Super-Premium Korea DAZZLE" : "DAZZLE Korean Super-Premium Imported Lineup") + '</h2>' +
                '<p>' + (isId ? "Diproduksi oleh SAJO DONGAONE (HACCP) • 100% Pork-Free Guaranteed • Tersedia dalam kemasan 1.50 Kg, 15.00 Kg & Karton Sampel 70g×150 EA (10.50 Kg). Harga tidak ditampilkan secara publik demi menjaga margin mitra B2B." : "Crafted by SAJO DONGAONE (HACCP) • 100% Pork-Free Guaranteed • Available in 1.50 Kg, 15.00 Kg & 70g×150 EA (10.50 Kg) Sample Master Cartons. Strict Zero-Price public policy protects partner margins.") + '</p>' +
              '</div>' +
              '<a class="sp-cfg-btn-wa" style="flex:0 0 auto;" href="' + waHref(wa1, isId ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin meminta katalog & penawaran B2B resmi DAZZLE Super-Premium." : "Hello PT. SISTAR Indonesia (sisPet), I would like to request the official B2B wholesale terms for the DAZZLE Super-Premium catalog.") + '" target="_blank" rel="noopener">💬 ' + (isId ? "Minta Penawaran B2B" : "Request B2B Terms") + '</a>' +
            '</div>' +
            '<nav class="sp-cat-pills" aria-label="Product Category Quick Filter">' + pillsHtml + '</nav>' +
          '</div>' +
        '</div>' +
      '</div>';

    mainRoot.insertBefore(barWrap.firstElementChild, mainRoot.firstChild);

    // 기존 상품 카드(.product-small)마다 스펙 배지 비파괴 부착
    document.querySelectorAll(".product-small").forEach(function (card) {
      if (card.querySelector(".sp-grid-spec-strip")) return;
      var linkEl = card.querySelector("a[href]");
      var boxText = card.querySelector(".box-text");
      if (!linkEl || !boxText) return;

      var href = linkEl.getAttribute("href") || "";
      var skuKey = detectSkuKey(href);
      var mainSpec = "";
      var packSpec = "1.50 Kg • 15.00 Kg • 70g×150 (10.50 Kg)";

      if (skuKey === "DOG_SMALL_BREED") {
        mainSpec = isId ? "★ SMALL BREED 5MM • CP 28% | FAT 15%" : "★ SMALL BREED 5MM • CP 28% | FAT 15%";
      } else if (skuKey === "DOG_ALL_STAGE") {
        mainSpec = "ALL-STAGE 7MM • CP 28% | FAT 15%";
      } else if (skuKey === "CAT_ALL_STAGE") {
        mainSpec = isId ? "KUCING 32% CP • PERISAI FLUTD" : "FELINE 32% CP • FLUTD pH SHIELD";
      } else if (skuKey === "SOFT_TEAR") {
        mainSpec = isId ? "SOFT GEN-2 • NODA AIR MATA" : "2ND-GEN SOFT • TEAR STAIN DETOX";
        packSpec = isId ? "Slow-Baked Lembap • 100% Pork-Free" : "Slow-Baked Moist • 100% Pork-Free";
      } else {
        mainSpec = isId ? "SOFT GEN-2 • LUTEOLIN BRONKUS" : "2ND-GEN SOFT • PEAR LUTEOLIN BRONCHI";
        packSpec = isId ? "Slow-Baked Lembap • 100% Pork-Free" : "Slow-Baked Moist • 100% Pork-Free";
      }

      var strip = document.createElement("div");
      strip.className = "sp-grid-spec-strip sp-s4-wrap";
      strip.innerHTML =
        '<span class="sp-grid-spec-main">' + mainSpec + '</span>' +
        '<span class="sp-grid-spec-packs">' + packSpec + '</span>';
      boxText.appendChild(strip);
    });
  }

  /* ========================================================================
     B. INDIVIDUAL PRODUCT DETAIL PAGES (5-SKU Custom Clinical Dossier)
     ======================================================================== */
  function augmentPdpPage() {
    if (document.getElementById("sp-s4-pdp-dossier")) return;

    var skuKey = detectSkuKey(baseEn);
    var sku = SKU_DB[skuKey] || SKU_DB.DOG_ALL_STAGE;
    var packs = isId ? sku.packsId : sku.packsEn;

    var h1El = document.querySelector("h1.product-title, h1.entry-title, h1");
    var prodTitle = h1El ? h1El.textContent.trim() : "DAZZLE Super-Premium";

    // 1) 상단 우측 요약부(.product-info)의 기본 박스를 인터랙티브 3-Tier 포장 선택기로 업그레이드
    var prodSummary = document.querySelector(".product-info.summary, .summary.entry-summary, .product-main .product-info");
    if (prodSummary) {
      var stage1Box = prodSummary.querySelector(".sispet-pdp-cta-box");
      if (stage1Box) stage1Box.remove();

      var qmHtml = sku.qm.map(function (m) {
        return '<div class="sp-cfg-qm"><small>' + (isId ? m.lblId : m.lblEn) + '</small><strong>' + m.val + '</strong></div>';
      }).join("");

      var packBtnsHtml = packs.map(function (pk, idx) {
        return (
          '<button type="button" class="sp-pack-btn' + (idx === 0 ? " is-selected" : "") + '" data-pack-idx="' + idx + '">' +
            '<strong>' + pk.unit + '</strong>' +
            '<span>' + pk.sub + '</span>' +
          '</button>'
        );
      }).join("");

      function makeWaLinkForPack(packUnit) {
        var msg = isId
          ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan suplai B2B & ketersediaan stok untuk:\n• Produk: " + prodTitle + "\n• Kemasan: " + packUnit
          : "Hello PT. SISTAR Indonesia (sisPet), I would like to inquire about B2B supply & stock availability for:\n• Product: " + prodTitle + "\n• Pack Format: " + packUnit;
        return waHref(wa1, msg);
      }

      var cfgBox = document.createElement("div");
      cfgBox.className = "sp-pdp-configurator sp-s4-wrap";
      cfgBox.innerHTML =
        '<div class="sp-cfg-tier-badge">✦ ' + (isId ? sku.tierTagId : sku.tierTagEn) + '</div>' +
        '<div class="sp-cfg-quick-metrics">' + qmHtml + '</div>' +
        '<span class="sp-cfg-label">' + (isId ? "Pilih Format Kemasan Resmi B2B:" : "Select Official B2B Packaging Format:") + '</span>' +
        '<div class="sp-pack-selector" style="grid-template-columns:repeat(' + packs.length + ', 1fr);">' + packBtnsHtml + '</div>' +
        '<div class="sp-pack-role-note" id="sp-dynamic-pack-role">' + packs[0].role + '</div>' +
        '<div class="sp-zero-price-note">🔒 ' + (isId ? "Perlindungan Integritas Harga: Harga eceran (SRP) maupun harga grosir tidak diekspos secara publik demi melindungi margin Pet Shop, Klinik Hewan & Salon mitra." : "Channel Price Integrity: Public SRP & wholesale prices are strictly withheld online to protect authorized Pet Shop, Vet Clinic & Grooming Salon margins.") + '</div>' +
        '<div class="sp-cfg-ctas">' +
          '<a id="sp-dynamic-wa-cta" class="sp-cfg-btn-wa" href="' + makeWaLinkForPack(packs[0].unit) + '" target="_blank" rel="noopener">💬 ' + (isId ? "Tanya Suplai B2B (" + packs[0].unit + ")" : "Inquire B2B Supply (" + packs[0].unit + ")") + '</a>' +
          '<a class="sp-cfg-btn-brochure" href="' + linkTo(PAGES.brochure) + '">' + (isId ? "Brosur" : "Brochure") + '</a>' +
          '<a class="sp-cfg-btn-mail" href="mailto:' + email + '?subject=' + encodeURIComponent("DAZZLE B2B Inquiry: " + prodTitle) + '">✉ Email</a>' +
        '</div>';

      prodSummary.appendChild(cfgBox);

      var pBtns = cfgBox.querySelectorAll(".sp-pack-btn");
      var roleEl = cfgBox.querySelector("#sp-dynamic-pack-role");
      var waCtaEl = cfgBox.querySelector("#sp-dynamic-wa-cta");

      pBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.getAttribute("data-pack-idx"), 10) || 0;
          var chosen = packs[idx] || packs[0];
          pBtns.forEach(function (b) { b.classList.remove("is-selected"); });
          btn.classList.add("is-selected");
          if (roleEl) roleEl.textContent = chosen.role;
          if (waCtaEl) {
            waCtaEl.setAttribute("href", makeWaLinkForPack(chosen.unit));
            waCtaEl.textContent = "💬 " + (isId ? "Tanya Suplai B2B (" + chosen.unit + ")" : "Inquire B2B Supply (" + chosen.unit + ")");
          }
        });
      });
    }

    // 2) 하단 풀사이즈 임상 영양 차트 · 키블 스케일 · 전성분 · 일일 급여량 · 스태프 VadeMecum 도시에 삽입
    var gaRowsHtml = sku.ga.map(function (g) {
      return (
        '<div class="sp-ga-row">' +
          '<div class="sp-ga-head"><span>' + (isId ? g.nameId : g.nameEn) + '</span><span class="sp-ga-val">' + g.val + '</span></div>' +
          '<div class="sp-ga-track"><div class="sp-ga-fill" style="width:' + g.pct + '%;"></div></div>' +
        '</div>'
      );
    }).join("");

    var feedRowsHtml = sku.feeding.map(function (f) {
      return '<tr><td>' + f[0] + '</td><td><strong>' + f[1] + '</strong></td><td>' + f[2] + '</td></tr>';
    }).join("");

    var vmList = isId ? sku.vmId : sku.vmEn;
    var vmHtml = vmList.map(function (v) {
      return '<div class="sp-vm-item"><strong>' + v[0] + '</strong><span>' + v[1] + '</span></div>';
    }).join("");

    var dossierWrap = document.createElement("div");
    dossierWrap.innerHTML =
      '<div id="sp-s4-pdp-dossier" class="sp-s4-wrap">' +

        /* SECTION 1: GUARANTEED ANALYSIS & KIBBLE BIOMECHANICS */
        '<section class="sp-s4-sec is-alt">' +
          '<div class="sp-s4-container">' +
            '<span class="sp-s4-tag">' + (isId ? "DOKUMEN NUTRISI KLINIS • SAJO DONGAONE COA" : "CLINICAL NUTRITION DOSSIER • SAJO DONGAONE COA") + '</span>' +
            '<h2 class="sp-s4-title">' + (isId ? "Analisis Nutrisi Terjamin & Rekayasa Kibble" : "Guaranteed Analysis & Kibble Biomechanics") + '</h2>' +
            '<p class="sp-s4-sub">' + (isId ? "Diverifikasi setiap batch di fasilitas HACCP SAJO DONGAONE Dangjin, Korea Selatan dan Laboratorium Pakan Terakreditasi KFIA." : "Verified batch-by-batch at SAJO DONGAONE's HACCP Dangjin Plant in South Korea and accredited Korea Feed Ingredients Association (KFIA) laboratories.") + '</p>' +
            '<div class="sp-pdp-2col">' +
              '<div class="sp-dossier-card">' +
                '<h3 style="font-size:18px !important;font-weight:800 !important;margin:0 0 18px 0 !important;color:var(--sp-forest) !important;">' + (isId ? "Profil Nutrisi Super-Premium" : "Super-Premium Nutrient Profile") + '</h3>' +
                gaRowsHtml +
              '</div>' +
              '<div class="sp-dossier-card">' +
                '<div class="sp-kibble-showcase-box">' + renderKibbleSvg(sku.kibbleType) + '</div>' +
                '<h3 style="font-size:17.5px !important;font-weight:800 !important;margin:0 0 8px 0 !important;color:var(--sp-forest) !important;">' + (isId ? sku.kibbleTitleId : sku.kibbleTitleEn) + '</h3>' +
                '<p style="font-size:13.8px;line-height:1.62;color:var(--sp-muted);margin:0 0 14px 0;">' + (isId ? sku.kibbleDescId : sku.kibbleDescEn) + '</p>' +
                '<div style="padding-top:12px;border-top:1px dashed var(--sp-border);font-size:12.8px;line-height:1.58;color:var(--sp-ink);">' +
                  '<strong style="color:var(--sp-forest);">' + (isId ? "Komposisi Utama & Zat Aktif: " : "Key Composition & Functional Actives: ") + '</strong>' +
                  (isId ? sku.ingredId : sku.ingredEn) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* SECTION 2: DAILY FEEDING CALCULATOR & B2B STAFF VADEMECUM */
        '<section class="sp-s4-sec is-white">' +
          '<div class="sp-s4-container">' +
            '<span class="sp-s4-tag">' + (isId ? "PANDUAN TAKARAN HARIAN & VADEMECUM STAF TOKO" : "DAILY FEEDING PROTOCOL & RETAIL STAFF VADEMECUM") + '</span>' +
            '<h2 class="sp-s4-title">' + (isId ? "Takaran Harian & Panduan Konseling Penjualan B2B" : "Recommended Daily Feeding & B2B Store Counseling Guide") + '</h2>' +
            '<p class="sp-s4-sub">' + (isId ? "Gunakan tabel takaran di kiri untuk panduan pemilik hewan, dan kotak VadeMecum di kanan sebagai poin penjualan cepat bagi staf Pet Shop, Dokter Hewan, atau Groomer." : "Use the feeding chart on the left for pet parents, and the Staff VadeMecum on the right to empower Pet Shop associates, Veterinarians, and Groomers at the counter.") + '</p>' +
            '<div class="sp-pdp-2col">' +
              '<div class="sp-dossier-card">' +
                '<h3 style="font-size:18px !important;font-weight:800 !important;margin:0 0 14px 0 !important;color:var(--sp-forest) !important;">' + (isId ? "Tabel Rekomendasi Takaran Harian" : "Daily Feeding Recommendation Chart") + '</h3>' +
                '<table class="sp-feed-table">' +
                  '<thead><tr><th>' + (isId ? "Berat Badan" : "Pet Body Weight") + '</th><th>' + (isId ? "Takaran / Hari" : "Daily Amount") + '</th><th>' + (isId ? "Frekuensi" : "Frequency") + '</th></tr></thead>' +
                  '<tbody>' + feedRowsHtml + '</tbody>' +
                '</table>' +
                '<p style="font-size:12.2px;color:var(--sp-muted);margin:14px 0 0 0;line-height:1.55;">' +
                  (isId ? "* Lakukan transisi bertahap selama 5–7 hari saat berpindah dari pakan lama. Simpan kemasan di tempat sejuk & kering, kunci kembali zip-lock setelah dibuka, dan selalu sediakan air minum segar." : "* Transition gradually over 5–7 days when switching from previous food. Reseal the NO AIR-HOLE bag after opening, store in a cool dry area, and keep clean water available at all times.") +
                '</p>' +
              '</div>' +
              '<div class="sp-vademecum-box">' +
                '<div>' +
                  '<div class="sp-cat-kicker">B2B COUNSELING VADEMECUM • sisPet</div>' +
                  '<h3>' + (isId ? "Poin Konseling 30-Detik untuk Pet Shop, Klinik & Salon" : "30-Second Counter Pitch for Pet Shops, Vets & Salons") + '</h3>' +
                  vmHtml +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;">' +
                  '<a class="sp-cfg-btn-wa" href="' + waHref(wa1, (isId ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin memesan / menanyakan ketentuan mitra B2B untuk " : "Hello PT. SISTAR Indonesia (sisPet), I would like to inquire about B2B dealership terms for ") + prodTitle) + '" target="_blank" rel="noopener">💬 WhatsApp B2B (' + wa1Disp + ')</a>' +
                  '<a class="sp-cfg-btn-brochure" href="' + linkTo(PAGES.ingred) + '">' + (isId ? "Sertifikasi SAJO HACCP →" : "SAJO HACCP Credentials →") + '</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

      '</div>';

    var mainRoot = document.getElementById("content") || document.getElementById("main") || document.body;
    mainRoot.appendChild(dossierWrap.firstElementChild);
  }

  /* ========================================================================
     C. DIGITAL BROCHURE UPGRADE (brochure.html in root & /dazzle/)
     ======================================================================== */
  function augmentBrochurePage() {
    if (document.getElementById("sp-s4-brochure-appendix")) return;

    // 플로팅 PDF 저장 / 인쇄 버튼 추가 (@media print 시 자동 숨김)
    var tb = document.createElement("div");
    tb.id = "sp-s4-brochure-toolbar";
    tb.className = "sp-s4-wrap";
    tb.innerHTML =
      '<button type="button" class="sp-print-fab" onclick="window.print()">🖨 ' + (isId ? "Cetak / Simpan PDF B2B" : "Print / Save B2B PDF") + '</button>';
    document.body.appendChild(tb);

    // 인쇄 및 바이어 미팅에 최적화된 PT. SISTAR Indonesia 공식 9+2 SKU 마스터 스펙 시트 부착
    var app = document.createElement("div");
    app.id = "sp-s4-brochure-appendix";
    app.className = "sp-s4-wrap";
    app.innerHTML =
      '<div class="sp-brochure-sheet">' +
        '<div class="sp-brochure-hdr">' +
          '<div>' +
            '<span class="sp-s4-tag">OFFICIAL INDONESIA B2B TECHNICAL SPECIFICATION SHEET</span>' +
            '<h2 style="font-size:24px !important;font-weight:800 !important;color:var(--sp-forest) !important;margin:4px 0 !important;">DAZZLE Korean Super-Premium Pet Nutrition — Master Lineup</h2>' +
            '<div style="font-size:13px;color:var(--sp-muted);">Manufactured by <strong>SAJO DONGAONE Co., Ltd. (Dangjin HACCP Plant, Korea)</strong> • 100% Pork-Free Guaranteed • MAFRA Export Health Cert & KFIA Accredited COA</div>' +
          '</div>' +
          '<div style="text-align:right;font-size:12.5px;line-height:1.55;color:var(--sp-forest);">' +
            '<strong>PT. SISTAR Indonesia</strong><br>' +
            'sisPet Animal healthCare, *SC- sistarcompany<br>' +
            'WA: ' + wa1Disp + ' / ' + wa2Disp + '<br>' +
            'Email: ' + email +
          '</div>' +
        '</div>' +

        '<table class="sp-brochure-table">' +
          '<thead>' +
            '<tr>' +
              '<th>Product Lineup</th>' +
              '<th>Guaranteed Analysis & Kibble</th>' +
              '<th>Core Super-Premium Actives</th>' +
              '<th>Official Imported B2B Units (Net Wt)</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr style="background:#FBF5E8;">' +
              '<td><strong>DAZZLE DOG Lamb & Rice — Small Breed</strong><br><small style="color:#B5431B;font-weight:700;">★ Small Breed Dedicated</small></td>' +
              '<td style="font-family:var(--sp-font-mono);">CP 28.0% | Fat 15.0%<br><strong>5 mm Micro-Kibble</strong></td>' +
              '<td>99.15% Animal Oil, DAZZLE PREMIX Umami, Boswellia+MSM (Patella), 3rd-Gen 3-Strain Synbiotics, Yucca</td>' +
              '<td style="font-family:var(--sp-font-mono);font-weight:700;">• 1.50 Kg (NO AIR-HOLE)<br>• 15.00 Kg (Bulk)<br>• 70g × 150 EA = 10.50 Kg (SAMPLE)</td>' +
            '</tr>' +
            '<tr>' +
              '<td><strong>DAZZLE DOG Lamb & Rice — All Life Stage</strong></td>' +
              '<td style="font-family:var(--sp-font-mono);">CP 28.0% | Fat 15.0%<br><strong>7 mm Dental Pellet</strong></td>' +
              '<td>1:1 Ca:P Balance, L-Carnitine, Propolis, Boswellia+MSM, 3rd-Gen 3-Strain Synbiotics, Yucca</td>' +
              '<td style="font-family:var(--sp-font-mono);font-weight:700;">• 1.50 Kg (NO AIR-HOLE)<br>• 15.00 Kg (Bulk)<br>• 70g × 150 EA = 10.50 Kg (SAMPLE)</td>' +
            '</tr>' +
            '<tr>' +
              '<td><strong>DAZZLE CAT Chicken & Salmon — All Life Stage</strong><br><small style="color:#157347;font-weight:700;">★ FLUTD & Hairball Care</small></td>' +
              '<td style="font-family:var(--sp-font-mono);">CP 32.0% | Fat 12.0%<br><strong>Triangular Kibble</strong></td>' +
              '<td>Slightly Acidic Urinary pH (FLUTD Shield), Taurine, Cranberry, Blueberry, Hairball Fiber, Propolis, Yucca</td>' +
              '<td style="font-family:var(--sp-font-mono);font-weight:700;">• 1.50 Kg (NO AIR-HOLE)<br>• 15.00 Kg (Bulk)<br>• 70g × 150 EA = 10.50 Kg (SAMPLE)</td>' +
            '</tr>' +
            '<tr>' +
              '<td><strong>DAZZLE DOG Soft Hand Cook — Tear Stains</strong></td>' +
              '<td style="font-family:var(--sp-font-mono);">Hydrolyzed Lamb<br><strong>Slow-Baked Soft Cube</strong></td>' +
              '<td>Dandelion Extract (Taraxasterol Liver Detox), Hyaluronic Acid, Omega-3, L-Lysine</td>' +
              '<td style="font-family:var(--sp-font-mono);font-weight:700;">2nd-Gen Functional Soft Line</td>' +
            '</tr>' +
            '<tr>' +
              '<td><strong>DAZZLE DOG Soft Hand Cook — Bronchi</strong></td>' +
              '<td style="font-family:var(--sp-font-mono);">Hydrolyzed Lamb<br><strong>Slow-Baked Soft Cube</strong></td>' +
              '<td>Korean Pear Extract (Luteolin Respiratory Soothing), Cabbage Extract (Mucosal Care)</td>' +
              '<td style="font-family:var(--sp-font-mono);font-weight:700;">2nd-Gen Functional Soft Line</td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:12px;color:var(--sp-muted);">' +
          '<span>🔒 <strong>Confidential B2B Pricing Policy:</strong> Public retail/wholesale prices are strictly omitted to protect authorized partner margins across Indonesia.</span>' +
          '<span style="font-family:var(--sp-font-mono);color:var(--sp-forest);font-weight:700;">sispet.sistarcompany.com/dazzle</span>' +
        '</div>' +
      '</div>';

    var unifiedFooter = document.getElementById("sispet-unified-footer");
    if (unifiedFooter && unifiedFooter.parentNode) {
      unifiedFooter.parentNode.insertBefore(app, unifiedFooter);
    } else {
      document.body.appendChild(app);
    }
  }

  function initStage4() {
    if (isCatalogPage)  augmentCatalogPage();
    if (isPdpPage)      augmentPdpPage();
    if (isBrochurePage) augmentBrochurePage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStage4);
  } else {
    initStage4();
  }
})();