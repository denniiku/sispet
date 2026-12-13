/* ==========================================================================
   [STAGE 2] DAZZLE SUPER-PREMIUM HOMEPAGE AUGMENTATION ENGINE (EN / ID)
   - Non-Destructive: Preserves all original homepage images, sliders & blocks
   - Strict Zero-Price / Zero-SRP Compliance
   - Interactive Kibble Engineering Tabs (Small Breed 5mm Spotlight)
   ========================================================================== */
(function () {
  "use strict";

  var PAGES = {
    smallBreed: "product__dazzle-small-breed-dog-food.html",
    allStageDog: "product__dazzle-lamb-rice-dog-food.html",
    catProd: "product-category__dry-food.html",
    softTear: "product__soft-dog-food-dazzle-tear-stain.html",
    softBronchi: "product__soft-dog-food-lamb-rice-all-life-stages.html",
    ingredients: "manufacturing-ingredients.html",
    intro: "introduction.html",
    shop: "shop.html",
    brochure: "brochure.html",
    contact: "contact-us.html"
  };

  var cleanPath = (window.location.pathname || "").replace(/\/+$/, "");
  var currentFile = cleanPath.split("/").pop() || "index.html";
  if (currentFile === "" || currentFile.toLowerCase() === "dazzle") {
    currentFile = "index.html";
  } else if (currentFile.indexOf(".") === -1) {
    currentFile = currentFile + ".html";
  }

  // 오직 dazzle 메인 홈페이지(index.html / id_index.html / id__index.html)에서만 실행
  var baseCheck = currentFile.replace(/^id_+/, "");
  if (baseCheck !== "index.html") return;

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
      return "./" + cfg.idFileMap[enFile];
    }
    return isId ? ("./" + enFile + "?lang=id") : ("./" + enFile);
  }

  function waHref(num, msg) {
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  // 기존 페이지에 이미 로드된 실제 제품 이미지를 비파괴적으로 탐색하여 탭과 연동
  function harvestProductImage(keywords) {
    var imgs = document.querySelectorAll("#main img[src]");
    for (var i = 0; i < imgs.length; i++) {
      var src = (imgs[i].getAttribute("src") || "");
      var alt = (imgs[i].getAttribute("alt") || "");
      var hay = (src + " " + alt).toLowerCase();
      for (var k = 0; k < keywords.length; k++) {
        if (hay.indexOf(keywords[k]) !== -1 && hay.indexOf("logo") === -1 && hay.indexOf("flag") === -1) {
          return src;
        }
      }
    }
    return "";
  }

  var COPY = {
    en: {
      execEyebrow: "OFFICIAL INDONESIA IMPORTER • PT. SISTAR INDONESIA (sisPet)",
      execTitle: "Korean <em>Super-Premium</em> Clinical Nutrition — Engineered for High-Trust B2B Retail",
      execSub: "Manufactured at SAJO DONGAONE's 70-year HACCP facility in South Korea. 100% Pork-Free Guaranteed, fortified with 3rd-Gen Triple Synbiotics, Boswellia + MSM, and dedicated 5mm Small Breed precision—backed by strict partner margin protection across Indonesia.",
      execBtnB2B: "Apply for B2B Dealership",
      execBtnSB: "Small Breed 5mm Formula",
      execBtnBrochure: "View Technical Brochure",
      m1Num: "99.15%", m1Lbl: "Pure Animal Fat & Umami", m1Note: "3–4× natural palatability via DAZZLE PREMIX",
      m2Num: "100%", m2Lbl: "Pork-Free Guaranteed", m2Note: "0% Antibiotics • 0% Added Hormones",
      m3Num: "5 mm", m3Lbl: "Small Breed Dedicated", m3Note: "Micro-kibble for urban indoor toy breeds",
      m4Num: "0% Air-Hole", m4Lbl: "Tropical Freshness Lock", m4Note: "1.50Kg • 15.00Kg • 70g×150 Sample Box",

      s1Kicker: "01 • NUTRITIONAL DIFFERENTIATION",
      s1Title: "Why Pets Reject Generic Kibble — And Instantly Choose <em>DAZZLE</em>",
      s1Desc: "Korean market analysis of 14 feed manufacturers revealed a critical industry flaw: 71.4% use the exact same generic chemical palatant. DAZZLE breaks commodity fatigue with clinical Super-Premium science.",
      palStatLabel: "MARKET COMMODITIZATION CRISIS",
      palTitle: "of conventional pet foods rely on identical generic flavorings",
      palBody: "When every bag smells and tastes identical, picky indoor dogs and cats quickly lose appetite. DAZZLE replaces synthetic coatings with proprietary DAZZLE PREMIX (natural glutamic-acid umami) and 99.15% pure animal oil—stimulating 3–4× higher appetite and voluntary water intake without high sodium.",
      palQuote: "“For Pet Shops & Vet Clinics, visible first-bowl palatability means immediate conversion from a 70g trial sachet to a 1.50 Kg or 15.00 Kg repeat customer.”",
      thCrit: "Nutritional Standard",
      thConv: "Conventional / Basic Pet Food",
      thDaz: "DAZZLE Super-Premium (Korea)",
      compRows: [
        ["Palatability Engine", "Generic shared palatant (71.4% market overlap) or excess salt", "Proprietary DAZZLE PREMIX (Natural Umami) + 99.15% Pure Animal Oil"],
        ["Gut & Odor Microbiome", "Basic single-strain yeast or no live protection", "Acid-Resistant 3rd-Gen Triple Synbiotics + North American Yucca"],
        ["Joint, Oral & Urinary", "Minimal functional actives in daily diets", "Boswellia + MSM (Joints), Propolis (Oral), L-Carnitine & Feline FLUTD pH Control"],
        ["Small Breed Precision", "One-size-fits-all large pellets hard for toy jaws", "Dedicated 5mm Micro-Kibble (Small Breed) + 7mm Dental Kibble (All-Stage)"],
        ["Indonesia Climate & Halal Sensitivity", "Pinhole air vents prone to humidity spoilage & insect entry", "100% PORK-FREE Guaranteed + Hermetic NO AIR-HOLE Barrier Packaging"],
        ["Channel Price Policy", "Uncontrolled online price wars eroding store profit", "Strict Zero-Dumping Channel Integrity by PT. SISTAR Indonesia"]
      ],

      s2Kicker: "02 • SUPER-PREMIUM LINEUP & KIBBLE ENGINEERING",
      s2Title: "Precision Formulations — Highlighting <em>Small Breed 5mm</em> & Feline FLUTD Care",
      s2Desc: "Select each imported lineup below to inspect Guaranteed Analysis, actual kibble geometry, clinical benefits, and B2B packaging configurations.",
      tab1: "Dog • Small Breed", tab1Pill: "5MM DEDICATED",
      tab2: "Dog • All Life Stage", tab2Pill: "7MM CRUNCH",
      tab3: "Cat • Chicken & Salmon", tab3Pill: "32% CP • FLUTD",
      tab4: "2nd-Gen Soft Functional", tab4Pill: "TEAR & BRONCHI",
      gaProt: "Crude Protein", gaFat: "Crude Fat", gaKibble: "Kibble / Form",
      btnViewDetail: "Inspect Full Product Page",
      btnInquireSku: "Request B2B Supply via WhatsApp",

      formulas: [
        {
          badge: "INDONESIA URBAN BEST-FIT • SMALL BREED DEDICATED",
          title: "DAZZLE DOG Lamb & Rice — Small Breed (5mm)",
          target: "Tailored for Toy & Small Indoor Breeds (Poodle, Pomeranian, Shih Tzu, Maltese, Chihuahua) & Puppies",
          prot: "28.0% Min", fat: "15.0% Min", kib: "5 mm Micro-Kibble",
          svgLabel: "5 mm Precision Micro-Kibble (Actual Easy-Chew Geometry)",
          bullets: [
            "Ultra-fine 5mm micro-kibble engineered for delicate small jaws, effortless chewing, and rapid gastric breakdown",
            "High amino-acid density from clean dehydrated lamb & chicken + 99.15% animal oil to fuel high small-breed metabolism",
            "Boswellia Serrata + MSM actively supports patella (knee) cartilage and joint mobility in active indoor toy dogs",
            "3rd-Gen Triple Synbiotics (L. paracasei, B. bifidum, B. longum) + North American Yucca drastically cut indoor stool odor"
          ],
          packs: ["1.50 Kg Retail Zipper", "15.00 Kg Pro/Breeder Sack", "70g × 150 EA (10.50 Kg) Sample Box"],
          page: PAGES.smallBreed,
          kw: ["small-breed", "small_breed"],
          waMsg: "Hello PT. SISTAR Indonesia (sisPet), I would like B2B partnership & stock information for DAZZLE DOG Lamb & Rice Small Breed (5mm)."
        },
        {
          badge: "COMPLETE HOLISTIC CANINE • ALL LIFE STAGE",
          title: "DAZZLE DOG Lamb & Rice — All Life Stage (7mm)",
          target: "Formulated for Growing Puppies, Active Adults, and Senior Dogs across All Breeds",
          prot: "28.0% Min", fat: "15.0% Min", kib: "7 mm Dental Pellet",
          svgLabel: "7 mm Structured Crunch Kibble (Natural Plaque Brushing)",
          bullets: [
            "7mm structured density encourages thorough chewing action to naturally reduce dental plaque and tartar buildup",
            "Optimal 1:1 Calcium-to-Phosphorus ratio + L-Carnitine supports strong skeletal frame and lean muscle without obesity",
            "Proprietary DAZZLE PREMIX umami delivers 3–4× palatability while encouraging healthy hydration",
            "Fortified with Boswellia + MSM, Oral Propolis, 3rd-Gen Triple Synbiotics, and Yucca Schidigera extract"
          ],
          packs: ["1.50 Kg Retail Zipper", "15.00 Kg Pro/Breeder Sack", "70g × 150 EA (10.50 Kg) Sample Box"],
          page: PAGES.allStageDog,
          kw: ["lamb-rice-dog"],
          waMsg: "Hello PT. SISTAR Indonesia (sisPet), I would like B2B partnership & stock information for DAZZLE DOG Lamb & Rice All Life Stage (7mm)."
        },
        {
          badge: "OBLIGATE CARNIVORE SUPER-PREMIUM • FLUTD & HAIRBALL SHIELD",
          title: "DAZZLE CAT Chicken & Salmon — All Life Stage",
          target: "Formulated for Kittens, Adult Cats & Senior Cats (Ideal for Indoor & Multi-Cat Homes)",
          prot: "32.0% Min", fat: "12.0% Min", kib: "Triangular Kibble",
          svgLabel: "Precision Triangular Feline Kibble (Easy Pickup & Crunch)",
          bullets: [
            "32.0% high biological-value Chicken & Salmon protein rich in Omega-3/6, essential Taurine, Cranberry & Blueberry",
            "Scientifically balances urinary pH at a slightly acidic level with controlled low-sodium minerals to help prevent FLUTD",
            "Natural dietary fiber matrix + Triple Synbiotics promote smooth hairball elimination and prevent feline constipation",
            "Boswellia + MSM for agile joints, Propolis for sensitive gums, and Yucca extract for clean indoor litter boxes"
          ],
          packs: ["1.50 Kg Retail Zipper", "15.00 Kg Cattery Bulk Sack", "70g × 150 EA (10.50 Kg) Sample Box"],
          page: PAGES.catProd,
          kw: ["dry-food-cat", "cat-dazzle"],
          waMsg: "Hello PT. SISTAR Indonesia (sisPet), I would like B2B partnership & stock information for DAZZLE CAT Chicken & Salmon All Life Stage."
        },
        {
          badge: "2ND-GENERATION KOREAN FUNCTIONAL SOFT HAND-COOK",
          title: "DAZZLE DOG Soft Hand Cook — Tear Stains & Bronchi",
          target: "Targeted Clinical Functional Soft Diets for Tear-Stain Detox & Respiratory Care (Puppies, Toy Breeds & Seniors)",
          prot: "Hydrolyzed Lamb", fat: "Slow-Baked Moist", kib: "Hand-Cut Soft Cube",
          svgLabel: "Low-Temp Slow-Baked Moist Cube (Zero Dust • High Absorption)",
          bullets: [
            "Low-temperature slow baking & glycerin moisture-lock preserve heat-sensitive phytonutrients with zero kibble dust",
            "TEAR STAINS Formula: Dandelion Extract (Taraxasterol for liver detox), Hyaluronic Acid, Omega-3 & L-Lysine for clear eyes",
            "BRONCHI Formula: Korean Pear Extract (Luteolin for airway & tracheal soothing) + Cabbage Extract for mucosal protection",
            "Single-source hydrolyzed lamb base minimizes food allergies—creating an exclusive high-margin functional category for clinics & salons"
          ],
          packs: ["Soft Tear Stains Functional", "Soft Bronchi Functional", "100% Pork-Free • Vet & Salon Exclusive Appeal"],
          page: PAGES.softTear,
          kw: ["soft-dog-food"],
          waMsg: "Hello PT. SISTAR Indonesia (sisPet), I would like B2B information on DAZZLE 2nd-Gen Soft Hand Cook (Tear Stains & Bronchi)."
        }
      ],

      s3Kicker: "03 • CLINICAL NUTRACEUTICAL ANATOMY",
      s3Title: "Six Veterinary-Grade Functional Actives in <em>Every Bowl</em>",
      s3Desc: "Inspired by leading global holistic standards, every DAZZLE recipe is transparent about why each functional ingredient is included—and what we strictly exclude.",
      nutras: [
        ["MICROBIOME • 3 STRAINS", "3rd-Gen Triple Synbiotics", "Combines acid-surviving Lactobacillus paracasei, Bifidobacterium bifidum, and Bifidobacterium longum with prebiotic oligosaccharides for superior gut immunity."],
        ["MOBILITY & CARTILAGE", "Boswellia Serrata + MSM", "Natural anti-inflammatory botanical resin paired with organic sulfur (MSM) to cushion patella cartilage and prevent early joint degeneration."],
        ["URINARY & ANTIOXIDANT", "FLUTD pH Shield & Berries", "Cranberry, Blueberry, Taurine, and calibrated mineral balance maintain slightly acidic feline urine to help guard against urinary stones (FLUTD)."],
        ["ORAL & METABOLIC CARE", "Propolis + L-Carnitine", "Natural bee Propolis supports oral & gum hygiene while L-Carnitine converts fat into clean cellular energy to prevent indoor pet obesity."],
        ["INDOOR ODOR CONTROL", "North American Yucca", "Premium Yucca Schidigera saponins bind ammonia compounds in the digestive tract—dramatically reducing indoor stool and litter-box odor."],
        ["2ND-GEN BOTANICALS", "Pear Luteolin & Dandelion", "Traditional Korean phytonutrients in our Soft Hand-Cook line target tracheal/bronchial comfort (Luteolin) and tear-stain liver detox (Taraxasterol)."]
      ],
      zeroTitle: "CLEAN-LABEL 5-ZERO CHARTER",
      zeros: ["100% PORK-FREE GUARANTEED", "0% ANTIBIOTICS", "0% GROWTH HORMONES", "0% GENERIC CHEMICAL PALATANTS", "0% AIR-HOLE OXIDATION"],

      s4Kicker: "04 • MANUFACTURING AUTHORITY & EXPORT COMPLIANCE",
      s4Title: "Crafted at <em>SAJO DONGAONE</em> (70+ Yrs Heritage) — Fully Certified for Indonesia",
      s4Desc: "B2B partners never have to worry about inconsistent OEM quality or customs risks. DAZZLE is produced by one of South Korea's most respected publicly established feed & milling groups and imported legally by PT. SISTAR Indonesia.",
      sajoHeading: "SAJO DONGAONE Co., Ltd. — Dangjin HACCP Feed Plant",
      sajoBody: "Located in Chungcheongnam-do, South Korea, the Dangjin facility operates a 4-Step Closed-Loop Quality Control protocol—combining daily in-house laboratory testing with independent Korea Feed Ingredients Association (KFIA) accredited analysis.",
      qcSteps: [
        ["STEP 01", "Raw Material Quarantine", "Strict screening for mycotoxins, heavy metals, Pork-Free purity, and freshness before silo entry."],
        ["STEP 02", "Precision Extrusion & Baking", "Calibrated 5mm / 7mm / Triangular extrusion & low-temp slow baking for optimal starch gelatinization."],
        ["STEP 03", "Vacuum Nutrient Coating", "99.15% pure animal oil, DAZZLE PREMIX umami, and heat-sensitive synbiotics coated evenly."],
        ["STEP 04", "Dual COA & Hermetic Sealing", "Lot-by-lot KFIA/in-house COA verification followed by NO AIR-HOLE nitrogen/barrier packaging."]
      ],
      certs: [
        ["MAFRA HEALTH CERT", "Korea Ministry of Agriculture Export Health Certificate", "Official Republic of Korea veterinary quarantine & health certification issued specifically for export to Indonesia."],
        ["KFIA ACCREDITED COA", "Accredited Feed Research Institute Certificate of Analysis", "Verified Crude Protein, Crude Fat, Calcium, Phosphorus, moisture, and microbiological safety per production lot."],
        ["KOREA GOV CFS & COO", "Certificate of Free Sales & RCEP Origin Compliance", "Certified by Chungcheongnam-do Provincial Government as freely sold in Korea with full Certificate of Origin traceability."],
        ["OFFICIAL INDONESIA MOU", "DAZZLE Co., Ltd. × PT. SISTAR Indonesia Partnership", "Direct principal-to-importer supply chain ensuring authentic stock freshness and long-term market commitment."]
      ],

      s5Kicker: "05 • B2B RETAIL GROWTH & 3-TIER PACKAGING SYSTEM",
      s5Title: "Built to Sell Out in Your Store — With <em>Zero Public Price Exposure</em>",
      s5Desc: "We protect independent Pet Shops, Vet Clinics, Grooming Salons, and Regional Distributors. No SRP or wholesale pricing is ever exposed publicly online—preserving healthy partner margins while driving rapid customer conversion through our 3-Tier SKU architecture.",
      tiers: [
        {
          tag: "TIER 01 • CUSTOMER ACQUISITION ENGINE",
          weight: "70g × 150 EA",
          subWeight: "Master Box Net Wt: 10.50 Kg (SAMPLE)",
          title: "Trial & Store Sell-Out Sample Carton",
          desc: "Eliminate buyer hesitation without discounting full bags. Ideal for first-time pet shop visitors, vet post-recovery trials, and grooming salon check-out gifts—converting 3–4× palatability into immediate repeat buyers.",
          skus: ["✓ CAT Chicken & Salmon (70g×150 = 10.50 Kg)", "✓ DOG Lamb & Rice Small Breed (70g×150 = 10.50 Kg)", "✓ DOG Lamb & Rice All-Stage (70g×150 = 10.50 Kg)"],
          featured: true
        },
        {
          tag: "TIER 02 • CORE RETAIL SHELF DRIVER",
          weight: "1.50 Kg",
          subWeight: "Hermetic Zipper Bag • NO AIR-HOLE",
          title: "Super-Premium Retail Flagship Pack",
          desc: "High-turnover retail format engineered for Indonesia's humid climate. Hermetically sealed NO AIR-HOLE barrier film and heavy-duty zip-lock prevent oil rancidity and pest intrusion on store shelves.",
          skus: ["✓ CAT Chicken & Salmon — 1.50 Kg", "✓ DOG Lamb & Rice Small Breed (5mm) — 1.50 Kg", "✓ DOG Lamb & Rice All-Stage (7mm) — 1.50 Kg"],
          featured: false
        },
        {
          tag: "TIER 03 • LOYALTY & PROFESSIONAL BULK",
          weight: "15.00 Kg",
          subWeight: "Heavy-Duty Multi-Wall Professional Sack",
          title: "Breeder, Cattery & Multi-Pet Bulk Pack",
          desc: "Designed for repeat multi-pet households, professional breeders, catteries, boarding hotels, and clinic nutrition programs seeking consistent Korean Super-Premium performance.",
          skus: ["✓ CAT Chicken & Salmon — 15.00 Kg", "✓ DOG Lamb & Rice Small Breed (5mm) — 15.00 Kg", "✓ DOG Lamb & Rice All-Stage (7mm) — 15.00 Kg"],
          featured: false
        }
      ],
      closeTitle: "Ready to Open an Authorized DAZZLE Super-Premium Account?",
      closeDesc: "Connect directly with PT. SISTAR Indonesia (sisPet Animal healthCare, *SC- sistarcompany) for confidential B2B wholesale terms, 70g×150 sample carton allocation, staff product knowledge support, and regional dealership opportunities.",
      closeWa1: "WhatsApp B2B 1 (" + wa1Disp + ")",
      closeWa2: "WhatsApp B2B 2 (" + wa2Disp + ")",
      closeContact: "Open B2B Inquiry Form"
    },

    id: {
      execEyebrow: "IMPORTIR RESMI INDONESIA • PT. SISTAR INDONESIA (sisPet)",
      execTitle: "Nutrisi Klinis <em>Super-Premium</em> Korea — Dirancang untuk Pertumbuhan Mitra B2B",
      execSub: "Diproduksi di pabrik HACCP SAJO DONGAONE Korea Selatan (70+ tahun pengalaman). Jaminan 100% Bebas Babi (Pork-Free), Sinbiotik Generasi ke-3, Boswellia + MSM, serta varian khusus Small Breed 5mm—dengan perlindungan margin mitra yang ketat di seluruh Indonesia.",
      execBtnB2B: "Daftar Mitra Resmi B2B",
      execBtnSB: "Khusus Small Breed 5mm",
      execBtnBrochure: "Lihat Brosur Teknis",
      m1Num: "99,15%", m1Lbl: "Minyak Hewani Murni & Umami", m1Note: "Kelezatan alami 3–4× via DAZZLE PREMIX",
      m2Num: "100%", m2Lbl: "Jaminan Pork-Free", m2Note: "0% Antibiotik • 0% Hormon Tambahan",
      m3Num: "5 mm", m3Lbl: "Khusus Small Breed", m3Note: "Kibble mikro untuk anjing ras kecil rumahan",
      m4Num: "0% Air-Hole", m4Lbl: "Kemasan Kedap Iklim Tropis", m4Note: "1.50Kg • 15.00Kg • Box Sampel 70g×150",

      s1Kicker: "01 • DIFERENSIASI NUTRISI SUPER-PREMIUM",
      s1Title: "Mengapa Hewan Cepat Bosan Pakan Biasa — Namun Langsung Menyukai <em>DAZZLE</em>",
      s1Desc: "Riset terhadap 14 produsen pakan mengungkap fakta penting: 71,4% merek menggunakan perisa kimia generik yang persis sama. DAZZLE mematahkan kejenuhan rasa tersebut melalui sains nutrisi Super-Premium Korea.",
      palStatLabel: "KRISIS KESERAGAMAN PERISA PASAR",
      palTitle: "pakan konvensional memakai perisa generik yang seragam",
      palBody: "Ketika aroma dan rasa pakan seragam, anjing dan kucing rumahan mudah kehilangan nafsu makan. DAZZLE menggantinya dengan DAZZLE PREMIX eksklusif (umami asam glutamat alami) dan 99,15% minyak hewani murni—meningkatkan nafsu makan 3–4× lebih tinggi serta mendorong minum air secara alami tanpa kelebihan natrium.",
      palQuote: "“Bagi Pet Shop & Klinik Hewan, kelezatan nyata sejak mangkuk pertama mempercepat konversi dari sachet sampel 70g menjadi pembelian rutin kemasan 1.50 Kg dan 15.00 Kg.”",
      thCrit: "Standar Kualitas",
      thConv: "Pakan Konvensional / Standar",
      thDaz: "DAZZLE Super-Premium (Korea)",
      compRows: [
        ["Teknologi Kelezatan (Palatability)", "Perisa generik seragam (71,4% tumpang tindih pasar) atau tinggi garam", "DAZZLE PREMIX Eksklusif (Umami Alami) + 99,15% Minyak Hewani Murni"],
        ["Mikrobioma Usus & Bau Kotoran", "Ragi tunggal standar atau tanpa pelindung asam lambung", "Sinbiotik Generasi ke-3 (3 Strain Tahan Asam) + Yucca Amerika Utara"],
        ["Sendi, Mulut & Saluran Kemih", "Minim bahan aktif fungsional pada pakan harian", "Boswellia + MSM (Sendi), Propolis (Mulut), L-Karnitin & Kontrol pH Urin FLUTD"],
        ["Presisi Anjing Ras Kecil", "Ukuran kibble besar seragam yang sulit dikunyah ras toy", "Varian Khusus Small Breed 5mm Mikro + All-Stage 7mm Dental Crunch"],
        ["Iklim Indonesia & Keamanan Pork-Free", "Lubang udara kecil rentan lembap, tengik, dan masuk semut/kutu", "Jaminan 100% PORK-FREE + Kemasan Kedap Udara NO AIR-HOLE"],
        ["Kebijakan Harga & Margin Mitra", "Perang harga bebas di marketplace yang merusak margin toko", "Perlindungan Integritas Harga & Jalur Resmi oleh PT. SISTAR Indonesia"]
      ],

      s2Kicker: "02 • LINI SUPER-PREMIUM & REKAYASA KIBBLE",
      s2Title: "Formulasi Presisi — Menonjolkan <em>Small Breed 5mm</em> & Perlindungan FLUTD Kucing",
      s2Desc: "Pilih setiap lini produk resmi di bawah ini untuk memeriksa Analisis Nutrisi Terjamin, ukuran nyata kibble, manfaat klinis, dan kemasan B2B.",
      tab1: "Anjing • Small Breed", tab1Pill: "KHUSUS 5MM",
      tab2: "Anjing • All Life Stage", tab2Pill: "7MM CRUNCH",
      tab3: "Kucing • Chicken & Salmon", tab3Pill: "32% CP • FLUTD",
      tab4: "Soft Food Fungsional Gen-2", tab4Pill: "MATA & BRONKUS",
      gaProt: "Protein Kasar", gaFat: "Lemak Kasar", gaKibble: "Ukuran / Bentuk",
      btnViewDetail: "Lihat Halaman Detail Produk",
      btnInquireSku: "Tanya Suplai B2B via WhatsApp",

      formulas: [
        {
          badge: "IDEAL UNTUK ANJING RUMAHAN INDONESIA • KHUSUS SMALL BREED",
          title: "DAZZLE DOG Lamb & Rice — Small Breed (5mm)",
          target: "Dirancang Khusus untuk Anjing Ras Kecil / Toy (Poodle, Pomeranian, Shih Tzu, Maltese, Chihuahua) & Puppy",
          prot: "28,0% Min", fat: "15,0% Min", kib: "5 mm Kibble Mikro",
          svgLabel: "Kibble Mikro Presisi 5 mm (Mudah Dikunyah Rahang Kecil)",
          bullets: [
            "Kibble mikro 5mm khusus rahang mungil, sangat mudah dikunyah, lembut ditelan, dan cepat diserap pencernaan",
            "Kepadatan asam amino tinggi dari daging domba & ayam bersih + 99,15% minyak hewani untuk metabolisme aktif ras kecil",
            "Boswellia Serrata + MSM membantu melindungi tulang rawan tempurung lutut (patella) yang rawan pada anjing kecil",
            "Sinbiotik Generasi ke-3 (L. paracasei, B. bifidum, B. longum) + Yucca Amerika Utara menekan bau kotoran di dalam rumah"
          ],
          packs: ["1.50 Kg Ritel Zipper", "15.00 Kg Karung Pro/Breeder", "70g × 150 EA (10.50 Kg) Karton Sampel"],
          page: PAGES.smallBreed,
          kw: ["small-breed", "small_breed"],
          waMsg: "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan kemitraan B2B untuk DAZZLE DOG Lamb & Rice Small Breed (5mm)."
        },
        {
          badge: "NUTRISI HOLISTIK LENGKAP ANJING • ALL LIFE STAGE",
          title: "DAZZLE DOG Lamb & Rice — All Life Stage (7mm)",
          target: "Diformulasikan untuk Puppy, Anjing Dewasa Aktif, hingga Senior dari Berbagai Ras",
          prot: "28,0% Min", fat: "15,0% Min", kib: "7 mm Dental Pellet",
          svgLabel: "Kibble Terstruktur 7 mm (Membantu Mengikis Plak Gigi)",
          bullets: [
            "Tekstur kibble 7mm mendorong gerakan mengunyah optimal untuk membantu mengurangi penumpukan plak dan karang gigi",
            "Rasio Kalsium:Fosfor 1:1 ideal + L-Karnitin menjaga kekuatan tulang dan massa otot tanpa memicu obesitas",
            "Umami alami DAZZLE PREMIX memberikan kelezatan 3–4× lipat sekaligus merangsang kebiasaan minum air yang sehat",
            "Diperkaya Boswellia + MSM, Propolis mulut, Sinbiotik Generasi ke-3, serta ekstrak Yucca Schidigera"
          ],
          packs: ["1.50 Kg Ritel Zipper", "15.00 Kg Karung Pro/Breeder", "70g × 150 EA (10.50 Kg) Karton Sampel"],
          page: PAGES.allStageDog,
          kw: ["lamb-rice-dog"],
          waMsg: "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan kemitraan B2B untuk DAZZLE DOG Lamb & Rice All Life Stage (7mm)."
        },
        {
          badge: "SUPER-PREMIUM KARNIVORA SEJATI • PERLINDUNGAN FLUTD & HAIRBALL",
          title: "DAZZLE CAT Chicken & Salmon — All Life Stage",
          target: "Diformulasikan untuk Kitten, Kucing Dewasa & Senior (Sangat Cocok untuk Kucing Indoor)",
          prot: "32,0% Min", fat: "12,0% Min", kib: "Kibble Segitiga",
          svgLabel: "Kibble Segitiga Presisi Kucing (Mudah Diambil & Renyah)",
          bullets: [
            "32,0% protein Ayam & Salmon bernilai biologis tinggi, kaya Omega-3/6, Taurin esensial, Cranberry & Blueberry",
            "Menjaga pH urin sedikit asam yang optimal dengan mineral rendah natrium guna membantu mencegah batu kemih (FLUTD)",
            "Matriks serat alami + Sinbiotik 3-Strain melancarkan pengeluaran gumpalan bulu (hairball) dan mencegah sembelit",
            "Boswellia + MSM untuk kelincahan sendi, Propolis untuk kesehatan gusi, dan ekstrak Yucca untuk mengurangi bau litter box"
          ],
          packs: ["1.50 Kg Ritel Zipper", "15.00 Kg Karung Bulk Cattery", "70g × 150 EA (10.50 Kg) Karton Sampel"],
          page: PAGES.catProd,
          kw: ["dry-food-cat", "cat-dazzle"],
          waMsg: "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan kemitraan B2B untuk DAZZLE CAT Chicken & Salmon All Life Stage."
        },
        {
          badge: "PAKAN LEMBUT FUNGSIONAL KOREA GENERASI KE-2 (SOFT HAND-COOK)",
          title: "DAZZLE DOG Soft Hand Cook — Tear Stains & Bronchi",
          target: "Nutrisi Fungsional Lembut untuk Noda Air Mata & Pernapasan (Puppy, Ras Kecil & Anjing Senior)",
          prot: "Domba Terhidrolisis", fat: "Slow-Baked Lembap", kib: "Kubus Lembut Hand-Cut",
          svgLabel: "Kubus Lembut Panggang Suhu Rendah (Tanpa Remah Debu)",
          bullets: [
            "Teknologi pemanggangan lambat suhu rendah (slow baking) menjaga nutrisi aktif tetap utuh dengan tekstur empuk tanpa debu",
            "Varian TEAR STAINS: Ekstrak Dandelion (Taraxasterol detoksifikasi hati), Asam Hialuronat, Omega-3 & L-Lisin untuk kebersihan area mata",
            "Varian BRONCHI: Ekstrak Buah Pir Korea (Luteolin menenangkan saluran napas/trakea) + Ekstrak Kubis pelindung mukosa",
            "Berbasis protein domba terhidrolisis hipoalergenik—produk unggulan bernilai tinggi untuk Klinik Hewan & Salon Grooming"
          ],
          packs: ["Soft Tear Stains Fungsional", "Soft Bronchi Fungsional", "100% Pork-Free • Daya Tarik Eksklusif Klinik & Salon"],
          page: PAGES.softTear,
          kw: ["soft-dog-food"],
          waMsg: "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan informasi B2B untuk DAZZLE 2nd-Gen Soft Hand Cook (Tear Stains & Bronchi)."
        }
      ],

      s3Kicker: "03 • ANATOMI NUTRASEUTIKAL KLINIS",
      s3Title: "Enam Bahan Aktif Fungsional Kelas Veteriner di <em>Setiap Sajian</em>",
      s3Desc: "Mengacu pada standar holistik tertinggi dunia, setiap resep DAZZLE transparan mengenai fungsi ilmiah bahan aktifnya—serta bahan yang tegas kami larang.",
      nutras: [
        ["MIKROBIOMA • 3 STRAIN", "Sinbiotik Generasi ke-3", "Kombinasi Lactobacillus paracasei, Bifidobacterium bifidum, dan Bifidobacterium longum tahan asam lambung bersama prebiotik oligosakarida."],
        ["SENDI & TULANG RAWAN", "Boswellia Serrata + MSM", "Ekstrak herbal anti-inflamasi alami dipadukan dengan sulfur organik (MSM) untuk merawat sendi dan mencegah degenerasi tulang rawan dini."],
        ["SALURAN KEMIH & ANTIOKSIDAN", "Perisai pH FLUTD & Buah Beri", "Cranberry, Blueberry, Taurin, dan keseimbangan mineral menjaga pH urin kucing tetap ideal guna membantu mencegah gangguan kemih (FLUTD)."],
        ["MULUT & METABOLISME", "Propolis + L-Karnitin", "Propolis lebah alami mendukung kebersihan rongga mulut, sementara L-Karnitin mengubah lemak menjadi energi agar hewan tetap ideal."],
        ["KONTROL BAU RUANGAN", "Yucca Amerika Utara", "Saponin alami Yucca Schidigera mengikat amonia di saluran cerna—secara nyata mengurangi bau kotoran anjing maupun kotak pasir kucing."],
        ["FITONUTRIEN KOREA GEN-2", "Luteolin Pir & Dandelion", "Ekstrak botani tradisional Korea pada lini Soft Hand-Cook menenangkan saluran pernapasan (Luteolin) dan membantu detoks noda air mata (Taraxasterol)."]
      ],
      zeroTitle: "PIAGAM CLEAN-LABEL 5-ZERO",
      zeros: ["JAMINAN 100% PORK-FREE", "0% ANTIBIOTIK", "0% HORMON PERTUMBUHAN", "0% PERISA KIMIA GENERIK", "0% LUBANG UDARA (ANTI-OKSIDASI)"],

      s4Kicker: "04 • OTORITAS MANUFAKTUR & DOKUMEN EKSPOR RESMI",
      s4Title: "Diproduksi oleh <em>SAJO DONGAONE</em> (70+ Tahun) — Tersertifikasi Lengkap untuk Indonesia",
      s4Desc: "Mitra B2B tidak perlu khawatir soal konsistensi kualitas pabrik maupun legalitas impor. DAZZLE diproduksi oleh grup industri pakan ternama Korea Selatan dan diimpor secara resmi oleh PT. SISTAR Indonesia.",
      sajoHeading: "SAJO DONGAONE Co., Ltd. — Pabrik Pakan HACCP Dangjin, Korea",
      sajoBody: "Fasilitas Dangjin menjalankan protokol Kontrol Kualitas Tertutup 4-Tahap—menggabungkan pengujian laboratorium internal setiap hari dengan sertifikasi analisis independen dari Korea Feed Ingredients Association (KFIA).",
      qcSteps: [
        ["TAHAP 01", "Karantina Bahan Baku", "Seleksi ketat bebas mikotoksin, logam berat, kemurnian 100% Pork-Free, dan kesegaran bahan sebelum masuk produksi."],
        ["TAHAP 02", "Ekstrusi Presisi & Slow Baking", "Pencetakan presisi kibble 5mm / 7mm / Segitiga serta pemanggangan suhu rendah untuk kecernaan nutrisi maksimal."],
        ["TAHAP 03", "Pelapisan Nutrisi Vakum", "Pelapisan merata 99,15% minyak hewani murni, umami DAZZLE PREMIX, vitamin, dan sinbiotik aktif."],
        ["TAHAP 04", "Uji Ganda COA & Segel Kedap", "Verifikasi COA setiap lot produksi dilanjutkan pengemasan kedap udara NO AIR-HOLE siap ekspor."]
      ],
      certs: [
        ["MAFRA HEALTH CERT", "Sertifikat Kesehatan Ekspor Kementerian Pertanian Korea", "Dokumen karantina & kesehatan hewan resmi Pemerintah Republik Korea yang diterbitkan khusus untuk ekspor ke Indonesia."],
        ["KFIA ACCREDITED COA", "Certificate of Analysis Laboratorium Pakan Terakreditasi", "Pengujian terverifikasi untuk Protein Kasar, Lemak Kasar, Kalsium, Fosfor, kadar air, dan keamanan mikrobiologi per batch."],
        ["CFS & COO PEMERINTAH", "Certificate of Free Sales & Asal Barang Resmi (RCEP)", "Disahkan oleh Pemerintah Provinsi Chungcheongnam-do sebagai produk berkualitas yang dijual bebas di Korea Selatan."],
        ["MOU RESMI INDONESIA", "Kemitraan DAZZLE Co., Ltd. × PT. SISTAR Indonesia", "Jalur suplai langsung prinsipal-ke-importir yang menjamin keaslian produk, kesegaran stok, dan komitmen jangka panjang."]
      ],

      s5Kicker: "05 • MESIN PENJUALAN TOKO (SELL-OUT) & 3-TIER KEMASAN B2B",
      s5Title: "Dirancang Cepat Terjual di Toko Anda — Dengan <em>Perlindungan Harga Mutlak</em>",
      s5Desc: "Kami melindungi Pet Shop, Klinik Hewan, Salon Grooming, dan Distributor Regional. Tidak ada harga eceran maupun harga grosir yang diekspos secara publik di website—menjaga margin sehat mitra sekaligus mempercepat penjualan lewat sistem kemasan 3-Tier.",
      tiers: [
        {
          tag: "TIER 01 • MESIN AKUISISI PELANGGAN BARU",
          weight: "70g × 150 EA",
          subWeight: "Berat Bersih Master Box: 10.50 Kg (SAMPLE)",
          title: "Karton Master Sampel & Trial Toko",
          desc: "Hilangkan keraguan pembeli baru tanpa perlu perang diskon. Sangat efektif untuk trial pengunjung pet shop, tes nafsu makan di klinik hewan, atau bonus layanan grooming—mengubah kelezatan 3–4× menjadi pembeli tetap.",
          skus: ["✓ CAT Chicken & Salmon (70g×150 = 10.50 Kg)", "✓ DOG Lamb & Rice Small Breed (70g×150 = 10.50 Kg)", "✓ DOG Lamb & Rice All-Stage (70g×150 = 10.50 Kg)"],
          featured: true
        },
        {
          tag: "TIER 02 • PENGGERAK UTAMA RAK RITEL",
          weight: "1.50 Kg",
          subWeight: "Kemasan Zipper Kedap • NO AIR-HOLE",
          title: "Kemasan Ritel Utama Super-Premium",
          desc: "Ukuran ritel dengan perputaran cepat yang dirancang khusus menghadapi kelembapan tropis Indonesia. Segel kedap NO AIR-HOLE dan zip-lock tebal mencegah ketengikan minyak serta serangan semut/kutu di rak toko.",
          skus: ["✓ CAT Chicken & Salmon — 1.50 Kg", "✓ DOG Lamb & Rice Small Breed (5mm) — 1.50 Kg", "✓ DOG Lamb & Rice All-Stage (7mm) — 1.50 Kg"],
          featured: false
        },
        {
          tag: "TIER 03 • KEMASAN BULK LOYALITAS & PROFESIONAL",
          weight: "15.00 Kg",
          subWeight: "Karung Profesional Multi-Lapis Kuat",
          title: "Kemasan Bulk Breeder, Cattery & Multi-Hewan",
          desc: "Solusi ekonomis berkualitas tinggi bagi pemilik banyak hewan (multi-pet), breeder profesional, cattery, pet hotel, serta program nutrisi klinik hewan.",
          skus: ["✓ CAT Chicken & Salmon — 15.00 Kg", "✓ DOG Lamb & Rice Small Breed (5mm) — 15.00 Kg", "✓ DOG Lamb & Rice All-Stage (7mm) — 15.00 Kg"],
          featured: false
        }
      ],
      closeTitle: "Siap Membuka Kemitraan Resmi DAZZLE Super-Premium?",
      closeDesc: "Hubungi langsung tim PT. SISTAR Indonesia (sisPet Animal healthCare, *SC- sistarcompany) untuk penawaran B2B tertutup, alokasi karton sampel 70g×150, materi edukasi staf toko, dan peluang distribusi wilayah.",
      closeWa1: "WhatsApp B2B 1 (" + wa1Disp + ")",
      closeWa2: "WhatsApp B2B 2 (" + wa2Disp + ")",
      closeContact: "Buka Formulir Kemitraan B2B"
    }
  };

  var c = isId ? COPY.id : COPY.en;

  function kibbleSvg(index) {
    if (index === 0) {
      // 5mm Micro-Kibble vs 7mm dotted reference
      return (
        '<svg width="160" height="84" viewBox="0 0 160 84" aria-hidden="true">' +
          '<circle cx="48" cy="42" r="15" fill="#6D4C3D" stroke="#B5853B" stroke-width="2"/>' +
          '<circle cx="44" cy="38" r="3" fill="#8D6E63" opacity="0.6"/>' +
          '<text x="48" y="74" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">5mm Small</text>' +
          '<circle cx="114" cy="42" r="22" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<text x="114" y="74" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#64748B">7mm Std</text>' +
        '</svg>'
      );
    }
    if (index === 1) {
      // 7mm Structured Dental Pellet
      return (
        '<svg width="160" height="84" viewBox="0 0 160 84" aria-hidden="true">' +
          '<circle cx="80" cy="39" r="22" fill="#5D4037" stroke="#B5853B" stroke-width="2"/>' +
          '<circle cx="74" cy="33" r="4" fill="#795548" opacity="0.65"/>' +
          '<text x="80" y="76" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">7mm Dental Pellet</text>' +
        '</svg>'
      );
    }
    if (index === 2) {
      // Triangular Feline Kibble
      return (
        '<svg width="160" height="84" viewBox="0 0 160 84" aria-hidden="true">' +
          '<path d="M80 15 L104 56 L56 56 Z" stroke-linejoin="round" stroke-width="5" stroke="#6D4C3D" fill="#6D4C3D"/>' +
          '<path d="M80 13 L106 57 L54 57 Z" stroke-linejoin="round" stroke-width="1.6" stroke="#B5853B" fill="none"/>' +
          '<text x="80" y="76" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">Triangular Cat</text>' +
        '</svg>'
      );
    }
    // Soft Hand-Cook Moist Cube
    return (
      '<svg width="160" height="84" viewBox="0 0 160 84" aria-hidden="true">' +
        '<rect x="57" y="18" width="46" height="38" rx="9" fill="#7C3F2C" stroke="#B5853B" stroke-width="2"/>' +
        '<path d="M65 28 Q80 23 95 28" stroke="#A96851" stroke-width="2" fill="none"/>' +
        '<text x="80" y="75" text-anchor="middle" font-size="11" font-family="monospace" fill="#10281F" font-weight="700">Moist Hand-Cut</text>' +
      '</svg>'
    );
  }

  function buildExecDeckHtml() {
    var b2bWaMsg = isId
      ? "Halo PT. SISTAR Indonesia (sisPet), saya tertarik mendaftar sebagai mitra resmi B2B DAZZLE Super-Premium."
      : "Hello PT. SISTAR Indonesia (sisPet), I would like to apply for an authorized DAZZLE Super-Premium B2B partnership.";

    return (
      '<section id="sp-s2-exec-deck" class="sp-s2-wrap" aria-label="Super-Premium Executive Summary">' +
        '<div class="sp-s2-container">' +
          '<div class="sp-exec-card">' +
            '<div class="sp-exec-top">' +
              '<div>' +
                '<div class="sp-eyebrow-gold">' + c.execEyebrow + '</div>' +
                '<h2 class="sp-exec-title">' + c.execTitle + '</h2>' +
                '<p class="sp-exec-sub">' + c.execSub + '</p>' +
                '<div class="sp-exec-actions">' +
                  '<a class="sp-btn-terra" href="' + waHref(wa1, b2bWaMsg) + '" target="_blank" rel="noopener">💬 ' + c.execBtnB2B + '</a>' +
                  '<a class="sp-btn-glass" href="' + linkTo(PAGES.smallBreed) + '">✦ ' + c.execBtnSB + '</a>' +
                  '<a class="sp-btn-glass" href="' + linkTo(PAGES.brochure) + '">' + c.execBtnBrochure + ' →</a>' +
                '</div>' +
              '</div>' +
              '<div class="sp-exec-metrics">' +
                '<div class="sp-metric-tile">' +
                  '<div class="sp-metric-num">' + c.m1Num + '</div>' +
                  '<div class="sp-metric-lbl">' + c.m1Lbl + '</div>' +
                  '<div class="sp-metric-note">' + c.m1Note + '</div>' +
                '</div>' +
                '<div class="sp-metric-tile">' +
                  '<div class="sp-metric-num">' + c.m2Num + '</div>' +
                  '<div class="sp-metric-lbl">' + c.m2Lbl + '</div>' +
                  '<div class="sp-metric-note">' + c.m2Note + '</div>' +
                '</div>' +
                '<div class="sp-metric-tile">' +
                  '<div class="sp-metric-num">' + c.m3Num + '</div>' +
                  '<div class="sp-metric-lbl">' + c.m3Lbl + '</div>' +
                  '<div class="sp-metric-note">' + c.m3Note + '</div>' +
                '</div>' +
                '<div class="sp-metric-tile">' +
                  '<div class="sp-metric-num">' + c.m4Num + '</div>' +
                  '<div class="sp-metric-lbl">' + c.m4Lbl + '</div>' +
                  '<div class="sp-metric-note">' + c.m4Note + '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function buildShowcaseHtml() {
    // 1) Comparison Rows
    var compRowsHtml = c.compRows.map(function (r) {
      return (
        '<tr>' +
          '<td class="sp-crit">' + r[0] + '</td>' +
          '<td class="sp-conv">' + r[1] + '</td>' +
          '<td class="sp-daz">✦ ' + r[2] + '</td>' +
        '</tr>'
      );
    }).join("");

    // 2) Formula Panels
    var panelsHtml = c.formulas.map(function (f, idx) {
      var realImg = harvestProductImage(f.kw);
      var imgHtml = realImg
        ? '<img class="sp-harvested-img" src="' + realImg + '" alt="' + f.title + '" loading="lazy">'
        : '';

      var bulletsHtml = f.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join("");
      var packsHtml = f.packs.map(function (p) { return '<span class="sp-pack-pill">' + p + '</span>'; }).join("");

      return (
        '<div class="sp-formula-panel' + (idx === 0 ? " is-active" : "") + '" data-fp-index="' + idx + '">' +
          '<div>' +
            '<span class="sp-fp-badge">' + f.badge + '</span>' +
            '<h3 class="sp-fp-title">' + f.title + '</h3>' +
            '<p class="sp-fp-target">' + f.target + '</p>' +
            '<div class="sp-ga-bars">' +
              '<div class="sp-ga-box"><small>' + c.gaProt + '</small><strong>' + f.prot + '</strong></div>' +
              '<div class="sp-ga-box"><small>' + c.gaFat + '</small><strong>' + f.fat + '</strong></div>' +
              '<div class="sp-ga-box"><small>' + c.gaKibble + '</small><strong>' + f.kib + '</strong></div>' +
            '</div>' +
            '<ul class="sp-fp-list">' + bulletsHtml + '</ul>' +
            '<div class="sp-exec-actions">' +
              '<a class="sp-btn-wa-solid" href="' + waHref(wa1, f.waMsg) + '" target="_blank" rel="noopener">💬 ' + c.btnInquireSku + '</a>' +
              '<a class="sp-btn-terra" href="' + linkTo(f.page) + '">' + c.btnViewDetail + ' →</a>' +
            '</div>' +
          '</div>' +
          '<div class="sp-kibble-stage">' +
            '<div class="sp-kibble-visual-row">' +
              imgHtml +
              '<div class="sp-kibble-svg-box">' +
                kibbleSvg(idx) +
              '</div>' +
            '</div>' +
            '<div class="sp-kibble-caption">' + f.svgLabel + '</div>' +
            '<div class="sp-pack-row-inline">' + packsHtml + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    // 3) Nutraceutical Cards
    var nutraHtml = c.nutras.map(function (n) {
      return (
        '<div class="sp-nutra-card">' +
          '<div class="sp-nutra-tag">' + n[0] + '</div>' +
          '<h4>' + n[1] + '</h4>' +
          '<p>' + n[2] + '</p>' +
        '</div>'
      );
    }).join("");

    var zeroChipsHtml = c.zeros.map(function (z) {
      return '<span class="sp-zero-chip">✓ ' + z + '</span>';
    }).join("");

    // 4) SAJO QC & Export Certs
    var qcHtml = c.qcSteps.map(function (q) {
      return (
        '<div class="sp-qc-step">' +
          '<div class="sp-qc-num">' + q[0] + '</div>' +
          '<strong>' + q[1] + '</strong>' +
          '<span>' + q[2] + '</span>' +
        '</div>'
      );
    }).join("");

    var certsHtml = c.certs.map(function (ct) {
      return (
        '<div class="sp-cert-row">' +
          '<span class="sp-cert-code">' + ct[0] + '</span>' +
          '<div class="sp-cert-body"><strong>' + ct[1] + '</strong><span>' + ct[2] + '</span></div>' +
        '</div>'
      );
    }).join("");

    // 5) 3-Tier Packaging Cards
    var tiersHtml = c.tiers.map(function (tr) {
      var skusHtml = tr.skus.map(function (s) { return '<li>' + s + '</li>'; }).join("");
      return (
        '<div class="sp-tier-card' + (tr.featured ? " is-featured" : "") + '">' +
          '<div class="sp-nutra-tag">' + tr.tag + '</div>' +
          '<div class="sp-tier-weight">' + tr.weight + '</div>' +
          '<div style="font-family:var(--sp-font-mono);font-size:11.5px;color:var(--sp-terracotta);font-weight:700;margin-bottom:10px;">' + tr.subWeight + '</div>' +
          '<h4>' + tr.title + '</h4>' +
          '<p>' + tr.desc + '</p>' +
          '<ul class="sp-sku-checklist">' + skusHtml + '</ul>' +
        '</div>'
      );
    }).join("");

    var generalB2BMsg = isId
      ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin berdiskusi mengenai kemitraan resmi B2B & alokasi sampel 70g×150 DAZZLE Super-Premium."
      : "Hello PT. SISTAR Indonesia (sisPet), I would like to discuss B2B partnership terms & 70g×150 sample box allocation for DAZZLE Super-Premium.";

    return (
      '<div id="sp-s2-flagship-showcase" class="sp-s2-wrap">' +

        /* MODULE 1: PALATABILITY & MARKET COMPARISON */
        '<section class="sp-s2-section is-alt">' +
          '<div class="sp-s2-container">' +
            '<div class="sp-sec-head">' +
              '<span class="sp-sec-kicker">' + c.s1Kicker + '</span>' +
              '<h2 class="sp-sec-title">' + c.s1Title + '</h2>' +
              '<p class="sp-sec-desc">' + c.s1Desc + '</p>' +
            '</div>' +
            '<div class="sp-pal-grid">' +
              '<div class="sp-pal-insight">' +
                '<div>' +
                  '<div class="sp-eyebrow-gold">' + c.palStatLabel + '</div>' +
                  '<div class="sp-pal-bigstat">71.4%</div>' +
                  '<h3>' + c.palTitle + '</h3>' +
                  '<p>' + c.palBody + '</p>' +
                '</div>' +
                '<div class="sp-pal-quote">' + c.palQuote + '</div>' +
              '</div>' +
              '<div class="sp-comp-table-wrap">' +
                '<table class="sp-comp-table">' +
                  '<thead>' +
                    '<tr>' +
                      '<th>' + c.thCrit + '</th>' +
                      '<th>' + c.thConv + '</th>' +
                      '<th class="is-dazzle">' + c.thDaz + '</th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' + compRowsHtml + '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* MODULE 2: INTERACTIVE KIBBLE & SMALL BREED 5MM SELECTOR */
        '<section class="sp-s2-section">' +
          '<div class="sp-s2-container">' +
            '<div class="sp-sec-head">' +
              '<span class="sp-sec-kicker">' + c.s2Kicker + '</span>' +
              '<h2 class="sp-sec-title">' + c.s2Title + '</h2>' +
              '<p class="sp-sec-desc">' + c.s2Desc + '</p>' +
            '</div>' +
            '<div class="sp-tabs-bar" role="tablist">' +
              '<button type="button" class="sp-tab-btn is-active" data-tab-target="0">' + c.tab1 + ' <span class="sp-tab-pill">' + c.tab1Pill + '</span></button>' +
              '<button type="button" class="sp-tab-btn" data-tab-target="1">' + c.tab2 + ' <span class="sp-tab-pill">' + c.tab2Pill + '</span></button>' +
              '<button type="button" class="sp-tab-btn" data-tab-target="2">' + c.tab3 + ' <span class="sp-tab-pill">' + c.tab3Pill + '</span></button>' +
              '<button type="button" class="sp-tab-btn" data-tab-target="3">' + c.tab4 + ' <span class="sp-tab-pill">' + c.tab4Pill + '</span></button>' +
            '</div>' +
            panelsHtml +
          '</div>' +
        '</section>' +

        /* MODULE 3: 6 CLINICAL NUTRACEUTICALS & 5-ZERO CHARTER */
        '<section class="sp-s2-section is-white">' +
          '<div class="sp-s2-container">' +
            '<div class="sp-sec-head">' +
              '<span class="sp-sec-kicker">' + c.s3Kicker + '</span>' +
              '<h2 class="sp-sec-title">' + c.s3Title + '</h2>' +
              '<p class="sp-sec-desc">' + c.s3Desc + '</p>' +
            '</div>' +
            '<div class="sp-nutra-grid">' + nutraHtml + '</div>' +
            '<div class="sp-zero-banner">' +
              '<div class="sp-zero-title">✦ ' + c.zeroTitle + '</div>' +
              '<div class="sp-zero-chips">' + zeroChipsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* MODULE 4: SAJO DONGAONE 70-YR PLANT & INDONESIA EXPORT VAULT */
        '<section class="sp-s2-section is-alt">' +
          '<div class="sp-s2-container">' +
            '<div class="sp-sec-head">' +
              '<span class="sp-sec-kicker">' + c.s4Kicker + '</span>' +
              '<h2 class="sp-sec-title">' + c.s4Title + '</h2>' +
              '<p class="sp-sec-desc">' + c.s4Desc + '</p>' +
            '</div>' +
            '<div class="sp-mfg-layout">' +
              '<div class="sp-sajo-panel">' +
                '<span class="sp-fp-badge">SAJO DONGAONE • DANGJIN PLANT, KOREA</span>' +
                '<h3 class="sp-fp-title" style="font-size:21px !important;">' + c.sajoHeading + '</h3>' +
                '<p class="sp-sec-desc" style="font-size:14px;">' + c.sajoBody + '</p>' +
                '<div class="sp-qc-steps">' + qcHtml + '</div>' +
                '<div style="margin-top:20px;">' +
                  '<a class="sp-btn-terra" href="' + linkTo(PAGES.ingredients) + '">' + (isId ? "Pelajari Pabrik & Bahan Baku →" : "Explore Manufacturing & Ingredients →") + '</a>' +
                '</div>' +
              '</div>' +
              '<div class="sp-cert-vault">' + certsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* MODULE 5: 3-TIER B2B PACKAGING & STORE SELL-OUT ENGINE (ZERO PRICE) */
        '<section class="sp-s2-section">' +
          '<div class="sp-s2-container">' +
            '<div class="sp-sec-head">' +
              '<span class="sp-sec-kicker">' + c.s5Kicker + '</span>' +
              '<h2 class="sp-sec-title">' + c.s5Title + '</h2>' +
              '<p class="sp-sec-desc">' + c.s5Desc + '</p>' +
            '</div>' +
            '<div class="sp-tier3-grid">' + tiersHtml + '</div>' +
            '<div class="sp-b2b-closing-bar">' +
              '<div class="sp-b2b-closing-text">' +
                '<div class="sp-eyebrow-gold">PT. SISTAR INDONESIA • sisPet Animal healthCare (*SC- sistarcompany)</div>' +
                '<h3>' + c.closeTitle + '</h3>' +
                '<p>' + c.closeDesc + '</p>' +
              '</div>' +
              '<div class="sp-exec-actions">' +
                '<a class="sp-btn-wa-solid" href="' + waHref(wa1, generalB2BMsg) + '" target="_blank" rel="noopener">💬 ' + c.closeWa1 + '</a>' +
                '<a class="sp-btn-wa-solid" href="' + waHref(wa2, generalB2BMsg) + '" target="_blank" rel="noopener">💬 ' + c.closeWa2 + '</a>' +
                '<a class="sp-btn-terra" href="' + linkTo(PAGES.contact) + '">' + c.closeContact + ' →</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

      '</div>'
    );
  }

  function mountStage2Homepage() {
    if (document.getElementById("sp-s2-flagship-showcase")) return;

    var mainRoot = document.getElementById("content") || document.getElementById("main") || document.body;

    // 1) 기존 첫 번째 히어로 섹션 바로 아래에 Executive Authority Deck 비파괴 삽입
    var firstHeroSection = mainRoot.querySelector(":scope > section, :scope > .section, :scope > .banner, :scope > .slider-wrapper");
    var execWrapper = document.createElement("div");
    execWrapper.innerHTML = buildExecDeckHtml();
    var execNode = execWrapper.firstElementChild;

    if (firstHeroSection && firstHeroSection.parentNode) {
      firstHeroSection.insertAdjacentElement("afterend", execNode);
    } else {
      mainRoot.insertBefore(execNode, mainRoot.firstChild);
    }

    // 2) 기존 홈페이지 콘텐츠 끝부분(단일 sisPet 풋터 직전)에 5대 플래그십 모듈 비파괴 삽입
    var showcaseWrapper = document.createElement("div");
    showcaseWrapper.innerHTML = buildShowcaseHtml();
    var showcaseNode = showcaseWrapper.firstElementChild;

    var unifiedFooter = document.getElementById("sispet-unified-footer");
    if (mainRoot !== document.body) {
      mainRoot.appendChild(showcaseNode);
    } else if (unifiedFooter && unifiedFooter.parentNode) {
      unifiedFooter.parentNode.insertBefore(showcaseNode, unifiedFooter);
    } else {
      document.body.appendChild(showcaseNode);
    }

    // 3) 인터랙티브 탭 이벤트 바인딩
    var tabBtns = showcaseNode.querySelectorAll(".sp-tab-btn");
    var panels  = showcaseNode.querySelectorAll(".sp-formula-panel");
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetIdx = btn.getAttribute("data-tab-target");
        tabBtns.forEach(function (b) { b.classList.remove("is-active"); });
        panels.forEach(function (p) {
          if (p.getAttribute("data-fp-index") === targetIdx) {
            p.classList.add("is-active");
          } else {
            p.classList.remove("is-active");
          }
        });
        btn.classList.add("is-active");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountStage2Homepage);
  } else {
    mountStage2Homepage();
  }
})();