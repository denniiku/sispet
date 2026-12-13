/* ==========================================================================
   [STAGE 3] DAZZLE BRAND, SAJO MANUFACTURING, INGREDIENTS & VISION ENGINE
   Pages Augmented (EN + ID):
     1) introduction.html
     2) manufacturing-ingredients.html
     3) vision-mission.html
     4) pet-food.html
   Policy: Non-Destructive Preservation + Strict Zero-Price Exposure
   ========================================================================== */
(function () {
  "use strict";

  var PAGES = {
    intro: "introduction.html",
    ingred: "manufacturing-ingredients.html",
    vision: "vision-mission.html",
    petfood: "pet-food.html",
    smallBreed: "product__dazzle-small-breed-dog-food.html",
    allStageDog: "product__dazzle-lamb-rice-dog-food.html",
    catProd: "product-category__dry-food.html",
    softDog: "product-category__soft-food-gen-2.html",
    shop: "shop.html",
    brochure: "brochure.html",
    contact: "contact-us.html"
  };

  var cleanPath = (window.location.pathname || "").replace(/\/+$/, "");
  var currentFile = cleanPath.split("/").pop() || "";
  if (currentFile.indexOf(".") === -1 && currentFile !== "") {
    currentFile = currentFile + ".html";
  }

  var baseEn = currentFile.replace(/^id_+/, "");
  var targetMap = {};
  targetMap[PAGES.intro]   = "intro";
  targetMap[PAGES.ingred]  = "ingred";
  targetMap[PAGES.vision]  = "vision";
  targetMap[PAGES.petfood] = "petfood";

  var pageType = targetMap[baseEn];
  if (!pageType) return;

  var urlParams = new URLSearchParams(window.location.search);
  var isId = /^id_+/.test(currentFile) || urlParams.get("lang") === "id";
  var cfg = window.SISPET_CONFIG || {};
  var wa1 = (cfg.whatsapp1 && cfg.whatsapp1.intl) ? cfg.whatsapp1.intl : "6285722181825";
  var wa1Disp = (cfg.whatsapp1 && cfg.whatsapp1.display) ? cfg.whatsapp1.display : "0857-2218-1825";

  function linkTo(enFile) {
    if (isId && cfg.idFileMap && cfg.idFileMap[enFile]) {
      return "./" + cfg.idFileMap[enFile];
    }
    return isId ? ("./" + enFile + "?lang=id") : ("./" + enFile);
  }

  function waHref(msg) {
    return "https://wa.me/" + wa1 + "?text=" + encodeURIComponent(msg);
  }

  var CHAPTERS = isId ? [
    { key: "intro",   num: "01", label: "Kisah Brand & Sains PREMIX", file: PAGES.intro },
    { key: "ingred",  num: "02", label: "Pabrik SAJO HACCP & Bahan Baku", file: PAGES.ingred },
    { key: "vision",  num: "03", label: "Visi Klinis & Kemitraan B2B", file: PAGES.vision },
    { key: "petfood", num: "04", label: "Matriks Nutrisi Super-Premium", file: PAGES.petfood }
  ] : [
    { key: "intro",   num: "01", label: "Brand Story & PREMIX Science", file: PAGES.intro },
    { key: "ingred",  num: "02", label: "SAJO HACCP Plant & Ingredients", file: PAGES.ingred },
    { key: "vision",  num: "03", label: "Clinical Vision & B2B Charter", file: PAGES.vision },
    { key: "petfood", num: "04", label: "Super-Premium Nutrition Matrix", file: PAGES.petfood }
  ];

  function buildChapterBarHtml() {
    var links = CHAPTERS.map(function (ch) {
      var cls = "sp-chap-link" + (ch.key === pageType ? " is-current" : "");
      return '<a class="' + cls + '" href="' + linkTo(ch.file) + '"><span class="sp-chap-num">' + ch.num + '</span><span>' + ch.label + '</span></a>';
    }).join("");

    return (
      '<div id="sp-s3-chapter-bar" class="sp-s3-wrap">' +
        '<div class="sp-s3-container">' +
          '<nav class="sp-chap-nav" aria-label="Brand and Science Chapters">' + links + '</nav>' +
        '</div>' +
      '</div>'
    );
  }

  function buildCtaBanner(title, desc, waMessage) {
    return (
      '<div class="sp-s3-cta-banner">' +
        '<div>' +
          '<div class="sp-s3-kicker">PT. SISTAR INDONESIA • sisPet Animal healthCare (*SC- sistarcompany)</div>' +
          '<h3>' + title + '</h3>' +
          '<p>' + desc + '</p>' +
        '</div>' +
        '<div class="sp-s3-btns">' +
          '<a class="sp-s3-btn-wa" href="' + waHref(waMessage) + '" target="_blank" rel="noopener">💬 WhatsApp B2B (' + wa1Disp + ')</a>' +
          '<a class="sp-s3-btn-terra" href="' + linkTo(PAGES.smallBreed) + '">' + (isId ? "Lihat Small Breed 5mm" : "Small Breed 5mm") + '</a>' +
          '<a class="sp-s3-btn-outline" href="' + linkTo(PAGES.brochure) + '">' + (isId ? "Brosur Teknis →" : "Technical Brochure →") + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     PAGE 1: INTRODUCTION (Brand Story, Korean Vet Heritage & DAZZLE PREMIX)
     ======================================================================== */
  function renderIntroModules() {
    var hero = isId ? {
      kicker: "BAB 01 • HERITAGE SUPER-PREMIUM KOREA",
      title: "Dari Rumah Sakit Hewan & Pet Spa Korea ke <em>Standar Super-Premium</em> Indonesia",
      desc: "DAZZLE dikembangkan melalui riset ilmiah spesialis nutrisi hewan Korea Selatan—dipercaya oleh klinik veteriner, sekolah pelatihan anjing, dan spa hewan profesional sebelum dihadirkan secara resmi di Indonesia oleh PT. SISTAR Indonesia.",
      stats: [
        ["3–4×", "Kelezatan Alami DAZZLE PREMIX"],
        ["99,15%", "Kemurnian Minyak Hewani"],
        ["3rd-GEN", "Sinbiotik Tahan Asam Lambung"],
        ["100%", "Jaminan Murni Pork-Free"]
      ]
    } : {
      kicker: "CHAPTER 01 • KOREAN SUPER-PREMIUM HERITAGE",
      title: "From Korean Veterinary Hospitals & Pet Spas to Indonesia's <em>Super-Premium</em> Standard",
      desc: "Developed through scientific research by Korean animal nutrition specialists, DAZZLE earned its reputation inside veterinary hospitals, dog training schools, and premium pet spas in Korea—now officially imported by PT. SISTAR Indonesia.",
      stats: [
        ["3–4×", "Natural Umami Palatability"],
        ["99.15%", "Pure Animal Oil Coating"],
        ["3rd-GEN", "Acid-Surviving Synbiotics"],
        ["100%", "Pork-Free Guaranteed"]
      ]
    };

    var promises = isId ? [
      ["JANJI 01 • HOLISTIC BALANCE", "Nutrisi Seimbang Secara Alami", "Rasio protein bernilai biologis tinggi (28% Anjing / 32% Kucing), asam amino esensial, dan Kalsium:Fosfor 1:1 yang dirancang untuk vitalitas harian maupun masa pemulihan."],
      ["JANJI 02 • CLINICAL FORMULATION", "Standar Formulasi Spesialis Korea", "Menggabungkan fitonutrien fungsional seperti Boswellia + MSM, Propolis, L-Karnitin, Luteolin Pir Korea, dan Dandelion Taraxasterol dalam takaran terukur."],
      ["JANJI 03 • MICROBIOME SHIELD", "Probiotik Sinbiotik Generasi ke-3", "Tiga strain bakteri baik tahan asam lambung (L. paracasei, B. bifidum, B. longum) bersinergi dengan prebiotik dan Yucca untuk pencernaan sehat dan kotoran minim bau."]
    ] : [
      ["PROMISE 01 • HOLISTIC BALANCE", "Naturally Balanced Super-Premium Nutrition", "High biological-value proteins (28% Canine / 32% Feline), complete amino-acid profiles, and calibrated 1:1 Ca:P mineral balance engineered for daily vitality and post-illness recovery."],
      ["PROMISE 02 • CLINICAL FORMULATION", "Korean Specialist-Formulated Standards", "Integrates veterinary nutraceuticals—Boswellia + MSM, Bee Propolis, L-Carnitine, Korean Pear Luteolin, and Dandelion Taraxasterol—into daily holistic meals."],
      ["PROMISE 03 • MICROBIOME SHIELD", "3rd-Generation Triple Synbiotics", "Three acid-resistant probiotic strains (L. paracasei, B. bifidum, B. longum) paired with prebiotic oligosaccharides and Yucca extract for superior gut immunity and odor control."]
    ];

    var steps = isId ? [
      ["MEKANISME 01", "Bebas Perisa Kimia Generik (71,4%)", "Tidak menggunakan perisa semprot generik yang dipakai mayoritas pabrik pakan konvensional sehingga hewan tidak mengalami kejenuhan aroma."],
      ["MEKANISME 02", "Umami Asam Glutamat Alami", "DAZZLE PREMIX mengaktifkan reseptor rasa umami alami pada lidah anjing dan kucing tanpa perlu menambahkan garam (natrium) berlebih."],
      ["MEKANISME 03", "99,15% Minyak Hewani Murni", "Pelapisan vakum lemak hewani murni mengunci aroma daging asli sekaligus meningkatkan penyerapan vitamin larut lemak (A, D, E, K)."],
      ["MEKANISME 04", "Hidrasi Alami & Konversi Repeat Order", "Mendorong hewan minum air secara sehat (penting untuk ginjal & saluran kemih) serta menghasilkan tingkat lahap tinggi sejak sampel 70g pertama."]
    ] : [
      ["MECHANISM 01", "Breaking the 71.4% Generic Trap", "Eliminates the off-the-shelf chemical flavor spray shared by 71.4% of conventional feed mills—ending mealtime aroma fatigue in indoor pets."],
      ["MECHANISM 02", "Natural Glutamic-Acid Umami", "Proprietary DAZZLE PREMIX stimulates natural meat-umami taste receptors on canine and feline tongues without relying on excess sodium."],
      ["MECHANISM 03", "99.15% Pure Animal Oil Lock", "Vacuum-infused 99.15% pure animal lipid coating delivers authentic meat aroma and maximizes fat-soluble vitamin bioavailability."],
      ["MECHANISM 04", "Voluntary Hydration & Store Repeat Rate", "Naturally encourages healthy water intake for renal/urinary wellness while turning first-time 70g sachet trials into loyal 1.50 Kg & 15.00 Kg buyers."]
    ];

    var heroHtml = buildHeroBox(hero);
    var pCards = promises.map(function (p) {
      return '<div class="sp-s3-card"><div class="sp-s3-card-num">' + p[0] + '</div><h3>' + p[1] + '</h3><p>' + p[2] + '</p></div>';
    }).join("");
    var sCards = steps.map(function (s) {
      return '<div class="sp-s3-card"><div class="sp-s3-card-num">' + s[0] + '</div><h4>' + s[1] + '</h4><p>' + s[2] + '</p></div>';
    }).join("");

    var bodyHtml =
      '<div id="sp-s3-deep-modules" class="sp-s3-wrap">' +
        '<section class="sp-s3-sec is-alt">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">' + (isId ? "TIGA PILAR SUPER-PREMIUM" : "THREE SUPER-PREMIUM PILLARS") + '</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Tiga Janji Klinis DAZZLE di <em>Setiap Mangkuk</em>" : "Three Clinical Promises in <em>Every DAZZLE Meal</em>") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Fondasi kualitas yang membuat DAZZLE direkomendasikan oleh praktisi kesehatan hewan dan pet shop premium." : "The nutritional foundation that earned DAZZLE placement across professional veterinary clinics, training centers, and specialty pet retailers.") + '</p>' +
            '</div>' +
            '<div class="sp-s3-grid-3">' + pCards + '</div>' +
          '</div>' +
        '</section>' +
        '<section class="sp-s3-sec is-white">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">DAZZLE PREMIX BIOCHEMISTRY</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Sains di Balik Kelezatan <em>3–4× Lebih Tinggi</em> Tanpa Garam Berlebih" : "The Science Behind <em>3–4× Higher Palatability</em> Without Excess Sodium") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Kelezatan sejati berasal dari kemurnian asam amino dan lemak hewani, bukan semprotan perisa buatan." : "True Super-Premium palatability comes from amino-acid umami and pure animal lipids—not synthetic flavor masks.") + '</p>' +
            '</div>' +
            '<div class="sp-s3-grid-4">' + sCards + '</div>' +
            buildCtaBanner(
              isId ? "Uji Langsung Kelezatan DAZZLE di Pet Shop atau Klinik Anda" : "Test DAZZLE's 3–4× Palatability in Your Store or Vet Clinic",
              isId ? "Hubungi tim sisPet untuk informasi Karton Master Sampel 70g × 150 EA (10.50 Kg) dan persyaratan kemitraan B2B resmi." : "Ask our Indonesia B2B desk about 70g × 150 EA (10.50 Kg) Sample Master Cartons and protected partner supply terms.",
              isId ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin mengetahui lebih lanjut mengenai Brand DAZZLE & program sampel B2B 70g×150." : "Hello PT. SISTAR Indonesia (sisPet), I would like to learn more about DAZZLE Super-Premium & the 70g×150 B2B sample program."
            ) +
          '</div>' +
        '</section>' +
      '</div>';

    return { hero: heroHtml, body: bodyHtml };
  }

  /* ========================================================================
     PAGE 2: MANUFACTURING & INGREDIENTS (SAJO Plant + Open-Farm Explorer)
     ======================================================================== */
  function renderIngredModules() {
    var hero = isId ? {
      kicker: "BAB 02 • MANUFAKTUR SAJO DONGAONE & TRANSPARANSI BAHAN",
      title: "Diproduksi oleh <em>SAJO DONGAONE</em> Korea (70+ Tahun) — Teruji Lab & Tersertifikasi Ekspor",
      desc: "Setiap butir DAZZLE diproduksi di Pabrik Pakan HACCP SAJO DONGAONE Dangjin, Korea Selatan, diverifikasi melalui uji COA Laboratorium Terakreditasi KFIA, dan dilengkapi Sertifikat Kesehatan Ekspor MAFRA untuk Indonesia.",
      stats: [
        ["70+ THN", "Warisan Industri SAJO Group"],
        ["HACCP", "Pabrik Pakan Dangjin Korea"],
        ["KFIA COA", "Uji Lab Pakan Terakreditasi"],
        ["MAFRA HC", "Karantina Resmi ke Indonesia"]
      ]
    } : {
      kicker: "CHAPTER 02 • SAJO DONGAONE MANUFACTURING & INGREDIENT ANATOMY",
      title: "Crafted by <em>SAJO DONGAONE</em> (70+ Yrs Heritage) — Lab-Certified for Indonesia",
      desc: "Every bag of DAZZLE is produced at SAJO DONGAONE's HACCP-certified Dangjin Feed Plant in South Korea, verified by Korea Feed Ingredients Association (KFIA) accredited laboratory COA, and cleared under Republic of Korea MAFRA Export Health Certificates.",
      stats: [
        ["70+ YRS", "SAJO Group Milling Heritage"],
        ["HACCP", "Dangjin Certified Feed Plant"],
        ["KFIA COA", "Accredited Institute Analysis"],
        ["MAFRA HC", "Official Indonesia Quarantine"]
      ]
    };

    var qc = isId ? [
      ["STEP 01 • RAW QUARANTINE", "Seleksi Bahan Baku & Bebas Babi", "Pemeriksaan ketat mikotoksin, logam berat, angka peroksida lemak, serta verifikasi 100% Pork-Free, bebas antibiotik, dan bebas hormon sebelum masuk lini produksi."],
      ["STEP 02 • PRECISION COOKING", "Ekstrusi 5mm/7mm & Slow Baking", "Kontrol suhu & tekanan presisi untuk kibble mikro 5mm (Small Breed), 7mm (All-Stage), segitiga (Kucing), serta pemanggangan suhu rendah untuk Soft Hand-Cook."],
      ["STEP 03 • VACUUM COATING", "Infusi Vakum 99,15% Minyak Hewani", "Penyerapan merata minyak hewani murni, umami alami DAZZLE PREMIX, vitamin, dan 3-strain sinbiotik hingga ke inti kibble tanpa merusak probiotik aktif."],
      ["STEP 04 • DUAL COA & SEAL", "Uji Lab Ganda & Segel NO AIR-HOLE", "Pengujian harian lab internal SAJO + uji standar KFIA (Protein, Lemak, Ca, P, Kadar Air) sebelum dikemas kedap udara tanpa lubang udara (NO AIR-HOLE)."]
    ] : [
      ["STEP 01 • RAW QUARANTINE", "Raw Material & Pork-Free Screening", "Strict incoming quarantine testing for mycotoxins, heavy metals, lipid oxidation, and 100% Pork-Free / Antibiotic-Free / Hormone-Free purity prior to batching."],
      ["STEP 02 • PRECISION COOKING", "5mm / 7mm Extrusion & Slow Baking", "Computer-calibrated extrusion for 5mm Small Breed, 7mm All-Stage, and Feline Triangular kibbles—plus gentle low-temp slow baking for Soft Hand-Cook cubes."],
      ["STEP 03 • VACUUM COATING", "99.15% Pure Animal Oil Vacuum Infusion", "Core-deep vacuum coating locks in 99.15% pure animal oil, DAZZLE PREMIX umami, and heat-sensitive 3rd-Gen live synbiotics without thermal degradation."],
      ["STEP 04 • DUAL COA & SEAL", "Dual Lab COA & NO AIR-HOLE Barrier", "Daily SAJO in-house lab testing + accredited KFIA standard feed analysis (Protein, Fat, Ca, P, Moisture) followed by hermetic NO AIR-HOLE tropical sealing."]
    ];

    var ingredients = isId ? [
      { cat: "protein", catLbl: "Protein Bersih", origin: "Australia / Clean Grade", name: "Daging Domba Pilihan (Lamb)", active: "Asam Amino Esensial Lengkap & L-Karnitin Alami", desc: "Sumber protein hipoalergenik kaya zat besi dan zinc dengan kecernaan tinggi untuk menjaga otot tanpa memicu alergi kulit.", used: "Dog Small Breed 5mm • Dog All-Stage 7mm • Soft Line" },
      { cat: "protein", catLbl: "Protein Bersih", origin: "Marine & Poultry Grade", name: "Salmon Segar & Daging Ayam", active: "32% High-BV Protein • DHA & EPA Omega-3/6", desc: "Kombinasi protein hewani bernilai biologis tinggi dan asam lemak esensial untuk kilau bulu, imunitas, dan perkembangan otak.", used: "Cat Chicken & Salmon • Dog Lamb & Rice" },
      { cat: "protein", catLbl: "Lipid Murni", origin: "99,15% Kemurnian", name: "99,15% Minyak Hewani & DAZZLE PREMIX", active: "Asam Glutamat Umami Alami + Lipid Hewani", desc: "Menghadirkan kelezatan alami 3–4× lipat dan meningkatkan penyerapan nutrisi tanpa ketergantungan pada garam atau perisa kimia generik.", used: "Seluruh Lini Produk DAZZLE" },
      { cat: "clinical", catLbl: "Sendi & Tulang", origin: "Nutraseutikal Klinis", name: "Boswellia Serrata + MSM", active: "Asam Boswellic + Methylsulfonylmethane", desc: "Sinergi herbal anti-inflamasi dan sulfur organik untuk melindungi tulang rawan sendi serta mencegah masalah patella pada anjing kecil.", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "clinical", catLbl: "Saluran Kemih", origin: "Perlindungan Feline", name: "Cranberry, Blueberry & Taurin", active: "Proanthocyanidins (PACs) + Kontrol pH Urin", desc: "Menjaga pH urin kucing sedikit asam yang optimal dan mencegah penempelan bakteri guna membantu mencegah batu kemih (FLUTD).", used: "Cat Chicken & Salmon All-Stage" },
      { cat: "clinical", catLbl: "Mulut & Metabolisme", origin: "Bio-Aktif Alami", name: "Propolis Lebah + L-Karnitin", active: "Flavonoid Antimikroba + Pembakar Lemak Seluler", desc: "Propolis membantu menjaga kesehatan gusi dan napas segar, sedangkan L-Karnitin mencegah obesitas pada hewan rumahan (indoor).", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "gut", catLbl: "Mikrobioma", origin: "3-Strain Tahan Asam", name: "Sinbiotik Generasi ke-3", active: "L. paracasei • B. bifidum • B. longum + Prebiotik", desc: "Dirancang bertahan melewati asam lambung menuju usus untuk memperkuat imunitas pencernaan, kualitas feses padat, dan anti-sembelit.", used: "Seluruh Lini Dry Food DAZZLE" },
      { cat: "gut", catLbl: "Kontrol Bau", origin: "Amerika Utara", name: "Ekstrak Yucca Schidigera", active: "Saponin Steroid Pengikat Amonia", desc: "Mengikat gas amonia dan hidrogen sulfida di saluran pencernaan sehingga bau kotoran di dalam rumah dan litter box berkurang drastis.", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "gut", catLbl: "Serat Cerna", origin: "Serat Fungsional", name: "Beet Pulp & Matriks Anti-Hairball", active: "Serat Larut & Tidak Larut Seimbang", desc: "Membantu mendorong gumpalan bulu (hairball) keluar secara alami melalui feses pada kucing serta menutrisi bakteri baik usus.", used: "Cat Chicken & Salmon • Dog Line" },
      { cat: "botanical", catLbl: "Botani Gen-2", origin: "Fitonutrien Korea", name: "Ekstrak Dandelion & Asam Hialuronat", active: "Taraxasterol (Detoks Hati) + L-Lisin", desc: "Membantu detoksifikasi metabolisme hati dan kelembapan jaringan mata dari dalam untuk mengurangi noda air mata kecokelatan.", used: "DAZZLE Soft Hand-Cook — Tear Stains" },
      { cat: "botanical", catLbl: "Botani Gen-2", origin: "Fitonutrien Korea", name: "Ekstrak Buah Pir Korea", active: "Luteolin & Polifenol Penenang Saluran Napas", desc: "Bahan herbal tradisional Korea kaya Luteolin untuk menenangkan iritasi bronkus, trakea, dan mendukung pernapasan anjing ras kecil/senior.", used: "DAZZLE Soft Hand-Cook — Bronchi" },
      { cat: "botanical", catLbl: "Botani Gen-2", origin: "Fitonutrien Korea", name: "Ekstrak Kubis & Domba Terhidrolisis", active: "Vitamin U Mukosa + Peptida Hipoalergenik", desc: "Protein domba yang dipecah menjadi molekul kecil untuk menekan reaksi alergi, dipadukan ekstrak kubis pelindung mukosa.", used: "DAZZLE Soft Hand-Cook — Bronchi & Tear Stains" }
    ] : [
      { cat: "protein", catLbl: "Clean Protein", origin: "Australian / Clean Grade", name: "Dehydrated Clean Lamb", active: "Complete Essential Amino Acids & Natural Carnitine", desc: "Highly digestible, hypoallergenic red-meat protein rich in bioavailable iron and zinc—supporting lean muscle without skin irritation.", used: "Dog Small Breed 5mm • Dog All-Stage 7mm • Soft Line" },
      { cat: "protein", catLbl: "Clean Protein", origin: "Marine & Poultry Grade", name: "Salmon & Dehydrated Chicken", active: "32% High-BV Protein • Marine DHA & EPA Omega-3/6", desc: "High biological-value dual protein matrix supplying essential fatty acids for lustrous coat shine, immunity, and cognitive vitality.", used: "Cat Chicken & Salmon • Dog Lamb & Rice" },
      { cat: "protein", catLbl: "Pure Lipid", origin: "99.15% Purity", name: "99.15% Pure Animal Oil & DAZZLE PREMIX", active: "Natural Glutamic-Acid Umami + Pure Animal Lipids", desc: "Unlocks 3–4× natural palatability and fat-soluble vitamin absorption with zero reliance on excess salt or generic chemical flavorings.", used: "All DAZZLE Super-Premium Formulas" },
      { cat: "clinical", catLbl: "Joints & Patella", origin: "Clinical Nutraceutical", name: "Boswellia Serrata + MSM", active: "Boswellic Acids + Organic Sulfur (MSM)", desc: "Synergistic botanical resin and joint-building sulfur protect articular cartilage and help prevent patella wear in active indoor pets.", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "clinical", catLbl: "Urinary FLUTD", origin: "Feline Clinical Shield", name: "Cranberry, Blueberry & Taurine", active: "A-Type Proanthocyanidins + Urinary pH Control", desc: "Maintains a slightly acidic feline urinary pH with calibrated low-sodium minerals to help prevent urinary crystals and FLUTD.", used: "Cat Chicken & Salmon All-Stage" },
      { cat: "clinical", catLbl: "Oral & Metabolic", origin: "Natural Bio-Actives", name: "Bee Propolis + L-Carnitine", active: "Antimicrobial Flavonoids + Cellular Fat Transport", desc: "Propolis supports healthy gums and oral immunity, while L-Carnitine converts dietary fat into energy to prevent indoor obesity.", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "gut", catLbl: "Microbiome", origin: "3 Acid-Stable Strains", name: "3rd-Gen Triple Synbiotics", active: "L. paracasei • B. bifidum • B. longum + Prebiotics", desc: "Engineered to survive harsh gastric acid and colonize the intestine—enhancing nutrient digestibility, stool firmness, and regularity.", used: "All DAZZLE Extruded Dry Formulas" },
      { cat: "gut", catLbl: "Odor Shield", origin: "North America", name: "North American Yucca Extract", active: "Steroidal Saponins (Ammonia Binding)", desc: "Naturally binds ammonia and volatile odor compounds inside the digestive tract—visibly reducing indoor stool and litter-box smell.", used: "Dog Small Breed • Dog All-Stage • Cat All-Stage" },
      { cat: "gut", catLbl: "Digestive Fiber", origin: "Functional Prebiotic", name: "Beet Pulp & Hairball Fiber Matrix", active: "Balanced Soluble & Insoluble Dietary Fiber", desc: "Gently sweeps ingested hair through the feline digestive tract to prevent hairballs and constipation while feeding beneficial gut flora.", used: "Cat Chicken & Salmon • Dog Line" },
      { cat: "botanical", catLbl: "2nd-Gen Botanical", origin: "Korean Phytonutrient", name: "Dandelion Extract & Hyaluronic Acid", active: "Taraxasterol (Hepatic Detox) + L-Lysine", desc: "Targets the root metabolic cause of reddish tear porphyrins through gentle liver support and ocular tissue hydration.", used: "DAZZLE Soft Hand-Cook — Tear Stains" },
      { cat: "botanical", catLbl: "2nd-Gen Botanical", origin: "Korean Phytonutrient", name: "Korean Pear Extract", active: "Luteolin & Respiratory Flavonoids", desc: "Traditional Korean respiratory superfood rich in Luteolin to soothe delicate bronchial airways and trachea in toy and senior dogs.", used: "DAZZLE Soft Hand-Cook — Bronchi" },
      { cat: "botanical", catLbl: "2nd-Gen Botanical", origin: "Korean Phytonutrient", name: "Cabbage Extract & Hydrolyzed Lamb", active: "Mucosal Vitamin U + Low-Molecular Peptides", desc: "Hydrolyzed lamb minimizes dietary allergen triggers while cabbage antioxidants protect sensitive mucosal linings.", used: "DAZZLE Soft Hand-Cook — Bronchi & Tear Stains" }
    ];

    var qcCards = qc.map(function (q) {
      return '<div class="sp-s3-card"><div class="sp-s3-card-num">' + q[0] + '</div><h4>' + q[1] + '</h4><p>' + q[2] + '</p></div>';
    }).join("");

    var ingCards = ingredients.map(function (ing) {
      return (
        '<div class="sp-ing-card" data-ing-cat="' + ing.cat + '">' +
          '<div>' +
            '<div class="sp-ing-top">' +
              '<span class="sp-ing-cat">' + ing.catLbl + '</span>' +
              '<span class="sp-ing-origin">' + ing.origin + '</span>' +
            '</div>' +
            '<h4>' + ing.name + '</h4>' +
            '<div class="sp-ing-active">✦ ' + ing.active + '</div>' +
            '<p>' + ing.desc + '</p>' +
          '</div>' +
          '<div class="sp-ing-used">' + ing.used + '</div>' +
        '</div>'
      );
    }).join("");

    var bodyHtml =
      '<div id="sp-s3-deep-modules" class="sp-s3-wrap">' +
        '<section class="sp-s3-sec is-alt">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">SAJO DONGAONE DANGJIN PLANT • 4-STEP QC</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Protokol Manufaktur Tertutup <em>4-Tahap HACCP</em> & Uji Lab Ganda" : "4-Step Closed-Loop <em>HACCP Manufacturing</em> & Dual-Lab Verification") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Standar keamanan pangan dari grup industri pakan & tepung terkemuka Korea Selatan—menjamin konsistensi setiap karung yang tiba di Indonesia." : "Enterprise-grade feed safety from one of South Korea's most established milling & nutrition groups—guaranteeing batch-to-batch consistency for Indonesian partners.") + '</p>' +
            '</div>' +
            '<div class="sp-s3-grid-4">' + qcCards + '</div>' +
          '</div>' +
        '</section>' +

        '<section class="sp-s3-sec is-white">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">' + (isId ? "TRANSPARANSI 100% BAHAN AKTIF" : "100% INGREDIENT TRANSPARENCY") + '</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Eksplorasi Anatomi <em>12 Bahan Fungsional</em> Super-Premium" : "Interactive Anatomy of <em>12 Super-Premium</em> Functional Ingredients") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Klik kategori di bawah untuk memeriksa asal kualitas, senyawa bio-aktif, dan manfaat klinis setiap komponen." : "Filter by nutritional role below to inspect ingredient grade, active compounds, and targeted clinical outcomes.") + '</p>' +
            '</div>' +
            '<div class="sp-ing-filters" role="tablist">' +
              '<button type="button" class="sp-ing-fbtn is-active" data-ing-filter="all">' + (isId ? "Semua Bahan Aktif (12)" : "All Functional Actives (12)") + '</button>' +
              '<button type="button" class="sp-ing-fbtn" data-ing-filter="protein">' + (isId ? "Protein & Lipid Hewani" : "Clean Proteins & 99.15% Lipid") + '</button>' +
              '<button type="button" class="sp-ing-fbtn" data-ing-filter="clinical">' + (isId ? "Sendi, Mulut & FLUTD" : "Joint, Oral & Feline FLUTD") + '</button>' +
              '<button type="button" class="sp-ing-fbtn" data-ing-filter="gut">' + (isId ? "Sinbiotik Gen-3 & Bau" : "3rd-Gen Gut & Odor Shield") + '</button>' +
              '<button type="button" class="sp-ing-fbtn" data-ing-filter="botanical">' + (isId ? "Fitonutrien Soft Gen-2" : "2nd-Gen Soft Botanicals") + '</button>' +
            '</div>' +
            '<div class="sp-ing-grid">' + ingCards + '</div>' +
            buildCtaBanner(
              isId ? "Butuh Dokumen Spesifikasi Teknis / COA untuk Evaluasi Klinik atau Toko?" : "Need Official Technical Dossiers for Your Vet Clinic or Retail Chain?",
              isId ? "PT. SISTAR Indonesia menyediakan informasi sertifikasi resmi (COA KFIA, Sertifikat Kesehatan MAFRA, CFS) bagi mitra B2B terverifikasi." : "PT. SISTAR Indonesia supports verified B2B accounts with complete Korean regulatory credentials (KFIA COA, MAFRA Health Cert, CFS & COO).",
              isId ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan dokumen spesifikasi/kemitraan B2B produk DAZZLE produksi SAJO DONGAONE." : "Hello PT. SISTAR Indonesia (sisPet), I would like B2B technical specifications and partnership details for SAJO DONGAONE-manufactured DAZZLE."
            ) +
          '</div>' +
        '</section>' +
      '</div>';

    return { hero: buildHeroBox(hero), body: bodyHtml };
  }

  /* ========================================================================
     PAGE 3: VISION & MISSION (Clinical Philosophy & PT. SISTAR B2B Charter)
     ======================================================================== */
  function renderVisionModules() {
    var hero = isId ? {
      kicker: "BAB 03 • VISI NUTRISI & PIAGAM KEMITRAAN B2B INDONESIA",
      title: "<em>“Makes Meaningful Differences in Life”</em> — Sinergi Klinis & Pertumbuhan Mitra B2B",
      desc: "Memadukan filosofi DAZZLE (“Menghadirkan nutrisi lebih sehat dan aman demi masa depan hewan kesayangan”) dengan ekosistem kesehatan hewan PT. SISTAR Indonesia (sisPet Animal healthCare, *SC- sistarcompany).",
      stats: [
        ["ZERO", "Ekspos Harga Publik / Anti-Dumping"],
        ["B2B2C", "Sinergi Klinik, Salon & Pet Shop"],
        ["3-TIER", "70g×150 • 1.50Kg • 15.00Kg"],
        ["LONG-TERM", "Suplai Resmi Berkelanjutan"]
      ]
    } : {
      kicker: "CHAPTER 03 • CLINICAL VISION & INDONESIA B2B CHARTER",
      title: "<em>“Makes Meaningful Differences in Life”</em> — Clinical Wellness & Protected B2B Growth",
      desc: "Uniting DAZZLE's founding mission (“Supplying healthier and safer Super-Premium nutrition for the dazzling future of pets”) with PT. SISTAR Indonesia's (*SC- sistarcompany) nationwide pet healthcare ecosystem.",
      stats: [
        ["ZERO", "Public Price Dumping Policy"],
        ["B2B2C", "Vet, Salon & Pet Shop Synergy"],
        ["3-TIER", "70g×150 • 1.50Kg • 15.00Kg"],
        ["DIRECT", "Principal-to-Importer MOU"]
      ]
    };

    var charter = isId ? [
      ["PRINSIP B2B 01", "Perlindungan Mutlak Integritas Harga & Margin", "Kami tidak menampilkan SRP maupun harga grosir secara terbuka di publik demi melindungi Pet Shop dan Klinik Hewan mitra dari perang diskon liar di marketplace."],
      ["PRINSIP B2B 02", "Ekosistem Konseling Klinik & Salon Grooming", "Formula fungsional DAZZLE (Small Breed 5mm, FLUTD Care, Soft Tear Stains & Bronchi) dirancang agar mudah direkomendasikan oleh dokter hewan dan groomer profesional."],
      ["PRINSIP B2B 03", "Sistem Akuisisi Sampel 70g × 150 EA (10.50 Kg)", "Membantu mitra toko membangun basis pelanggan loyal dengan cepat melalui program trial sachet 70g sebelum naik ke kemasan ritel 1.50 Kg dan bulk 15.00 Kg."]
    ] : [
      ["B2B CHARTER 01", "Strict Price & Margin Integrity (Zero Dumping)", "Zero public SRP or wholesale price exposure online ensures authorized Pet Shops, Vet Clinics, and Regional Distributors enjoy sustainable, protected profitability."],
      ["B2B CHARTER 02", "Vet Clinic & Therapeutic Grooming Synergy", "Targeted clinical formulations (Small Breed 5mm patella care, Feline FLUTD pH shield, Soft Tear Stains & Bronchi) empower vets and professional groomers during pet owner counseling."],
      ["B2B CHARTER 03", "70g × 150 EA (10.50 Kg) Trial-to-Loyalty Engine", "Equips brick-and-mortar and curated online partners with dedicated 70g trial sachets that convert picky indoor pets into recurring 1.50 Kg and 15.00 Kg customers."]
    ];

    var cCards = charter.map(function (ch) {
      return '<div class="sp-s3-card"><div class="sp-s3-card-num">' + ch[0] + '</div><h3>' + ch[1] + '</h3><p>' + ch[2] + '</p></div>';
    }).join("");

    var bodyHtml =
      '<div id="sp-s3-deep-modules" class="sp-s3-wrap">' +
        '<section class="sp-s3-sec is-alt">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">PT. SISTAR INDONESIA • PARTNER COMMITMENT</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Piagam Kemitraan Jangka Panjang <em>sisPet Animal healthCare</em>" : "The <em>sisPet Animal healthCare</em> Long-Term B2B Partnership Charter") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Kami membangun bisnis berkelanjutan berdasarkan kepercayaan perjanjian resmi, kualitas Super-Premium yang konsisten, dan keberhasilan penjualan mitra." : "Built on sustainable commercial principles: authentic Korean clinical quality, disciplined channel management, and measurable sell-out support for Indonesian partners.") + '</p>' +
            '</div>' +
            '<div class="sp-s3-grid-3">' + cCards + '</div>' +
            buildCtaBanner(
              isId ? "Mari Bangun Distribusi Super-Premium di Kota Anda Bersama sisPet" : "Grow Your Pet Shop, Clinic, or Regional Territory with PT. SISTAR Indonesia",
              isId ? "Diskusikan peluang kemitraan resmi untuk Jakarta/Jabodetabek, Bandung, Surabaya, Bali, Medan, Semarang, dan kota lainnya." : "Inquire today for authorized retail, clinic, grooming salon, or regional sub-distribution opportunities across Indonesia.",
              isId ? "Halo PT. SISTAR Indonesia (sisPet), saya tertarik mendiskusikan kemitraan B2B jangka panjang DAZZLE di wilayah saya." : "Hello PT. SISTAR Indonesia (sisPet), I would like to discuss long-term B2B dealership opportunities for DAZZLE in my city."
            ) +
          '</div>' +
        '</section>' +
      '</div>';

    return { hero: buildHeroBox(hero), body: bodyHtml };
  }

  /* ========================================================================
     PAGE 4: PET-FOOD ARCHITECTURE (Complete Technical Matrix & 7-Day Protocol)
     ======================================================================== */
  function renderPetFoodModules() {
    var hero = isId ? {
      kicker: "BAB 04 • ARSITEKTUR PRODUK & PANDUAN TRANSISI NUTRISI",
      title: "Matriks Spesifikasi Lengkap <em>Seluruh Lini Impor</em> DAZZLE Super-Premium",
      desc: "Ringkasan teknis untuk pemilik Pet Shop, Dokter Hewan, dan Pemilik Hewan—mencakup Small Breed khusus 5mm, All-Stage Dog 7mm, Cat FLUTD Care 32% Protein, hingga 2nd-Gen Soft Hand-Cook.",
      stats: [
        ["5 LINI", "Rangkaian Lengkap Pet Food Impor"],
        ["5mm / 7mm", "Presisi Kibble Anjing Kecil & Umum"],
        ["32% / 28%", "Protein Hewani Super-Premium"],
        ["18 BLN", "Masa Simpan Segel NO AIR-HOLE"]
      ]
    } : {
      kicker: "CHAPTER 04 • COMPLETE TECHNICAL MATRIX & FEEDING PROTOCOL",
      title: "Master Specification Matrix of All Imported <em>DAZZLE Super-Premium</em> Lines",
      desc: "An at-a-glance clinical and merchandising reference for Pet Shop buyers, Veterinarians, and Pet Parents—covering Small Breed 5mm, All-Stage Dog 7mm, Cat FLUTD 32% CP, and 2nd-Gen Soft Hand-Cook.",
      stats: [
        ["5 FORMULAS", "Full Imported Pet Food Lineup"],
        ["5mm / 7mm", "Tailored Canine Kibble Geometry"],
        ["32% / 28%", "Super-Premium Crude Protein"],
        ["18 MOS", "NO AIR-HOLE Hermetic Shelf Life"]
      ]
    };

    var rows = isId ? [
      [true,  "<strong>DAZZLE DOG Lamb & Rice — Small Breed</strong><br><span class='sp-mono-badge'>KHUSUS RAS KECIL</span>", "Puppy & Anjing Ras Kecil / Toy", "<strong>CP 28,0%</strong><br>Fat 15,0%", "<strong>5 mm</strong><br>Micro-Kibble", "DAZZLE PREMIX, 99,15% Animal Oil, Boswellia+MSM (Patella), Sinbiotik Gen-3, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.smallBreed],
      [false, "<strong>DAZZLE DOG Lamb & Rice — All Life Stage</strong>", "Puppy, Dewasa & Senior (Semua Ras)", "<strong>CP 28,0%</strong><br>Fat 15,0%", "<strong>7 mm</strong><br>Dental Pellet", "Ca:P 1:1, L-Karnitin, Propolis, Boswellia+MSM, Sinbiotik Gen-3, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.allStageDog],
      [false, "<strong>DAZZLE CAT Chicken & Salmon — All Life Stage</strong><br><span class='sp-mono-badge'>FLUTD & HAIRBALL</span>", "Kitten, Kucing Dewasa & Senior", "<strong>CP 32,0%</strong><br>Fat 12,0%", "<strong>Segitiga</strong><br>Feline Kibble", "Kontrol pH Urin FLUTD, Taurin, Cranberry, Blueberry, Serat Hairball, Sinbiotik, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.catProd],
      [false, "<strong>DAZZLE DOG Soft Hand Cook — Tear Stains</strong><br><span class='sp-mono-badge'>2ND-GEN SOFT</span>", "Anjing dengan Noda Air Mata / Sensitif", "Domba Terhidrolisis<br>Slow-Baked", "Kubus Lembut<br>Bebas Debu", "Ekstrak Dandelion (Taraxasterol Detoks Hati), Asam Hialuronat, Omega-3, L-Lisin", "<span class='sp-mono-badge'>Functional Soft Pack</span>", PAGES.softDog],
      [false, "<strong>DAZZLE DOG Soft Hand Cook — Bronchi</strong><br><span class='sp-mono-badge'>2ND-GEN SOFT</span>", "Perawatan Saluran Napas / Ras Kecil & Senior", "Domba Terhidrolisis<br>Slow-Baked", "Kubus Lembut<br>Bebas Debu", "Ekstrak Pir Korea (Luteolin Saluran Napas) + Ekstrak Kubis (Antioksidan Mukosa)", "<span class='sp-mono-badge'>Functional Soft Pack</span>", PAGES.softDog]
    ] : [
      [true,  "<strong>DAZZLE DOG Lamb & Rice — Small Breed</strong><br><span class='sp-mono-badge'>SMALL BREED DEDICATED</span>", "Small / Toy Breeds & Puppies", "<strong>CP 28.0%</strong><br>Fat 15.0%", "<strong>5 mm</strong><br>Micro-Kibble", "DAZZLE PREMIX, 99.15% Animal Oil, Boswellia+MSM (Patella), 3rd-Gen Synbiotics, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.smallBreed],
      [false, "<strong>DAZZLE DOG Lamb & Rice — All Life Stage</strong>", "Puppies, Adults & Seniors (All Breeds)", "<strong>CP 28.0%</strong><br>Fat 15.0%", "<strong>7 mm</strong><br>Dental Pellet", "1:1 Ca:P Ratio, L-Carnitine, Propolis, Boswellia+MSM, 3rd-Gen Synbiotics, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.allStageDog],
      [false, "<strong>DAZZLE CAT Chicken & Salmon — All Life Stage</strong><br><span class='sp-mono-badge'>FLUTD & HAIRBALL</span>", "Kittens, Adult & Senior Cats", "<strong>CP 32.0%</strong><br>Fat 12.0%", "<strong>Triangular</strong><br>Feline Kibble", "Slightly Acidic Urinary pH (FLUTD Care), Taurine, Cranberry, Blueberry, Hairball Fiber, Yucca", "<span class='sp-mono-badge'>1.50 Kg</span><span class='sp-mono-badge'>15.00 Kg</span><span class='sp-mono-badge'>70g×150 (10.50 Kg)</span>", PAGES.catProd],
      [false, "<strong>DAZZLE DOG Soft Hand Cook — Tear Stains</strong><br><span class='sp-mono-badge'>2ND-GEN SOFT</span>", "Tear-Stain & Allergy-Sensitive Dogs", "Hydrolyzed Lamb<br>Slow-Baked", "Hand-Cut<br>Moist Cube", "Dandelion Extract (Taraxasterol Liver Detox), Hyaluronic Acid, Omega-3, L-Lysine", "<span class='sp-mono-badge'>Functional Soft Pack</span>", PAGES.softDog],
      [false, "<strong>DAZZLE DOG Soft Hand Cook — Bronchi</strong><br><span class='sp-mono-badge'>2ND-GEN SOFT</span>", "Tracheal / Respiratory Care (Toy & Senior)", "Hydrolyzed Lamb<br>Slow-Baked", "Hand-Cut<br>Moist Cube", "Korean Pear Extract (Luteolin Airway Soothing) + Cabbage Extract (Mucosal Care)", "<span class='sp-mono-badge'>Functional Soft Pack</span>", PAGES.softDog]
    ];

    var trs = rows.map(function (r) {
      return (
        '<tr' + (r[0] ? ' class="is-sb-highlight"' : '') + '>' +
          '<td><a href="' + linkTo(r[7]) + '" style="color:var(--sp-forest);text-decoration:none;">' + r[1] + '</a></td>' +
          '<td>' + r[2] + '</td>' +
          '<td style="font-family:var(--sp-font-mono);font-size:12.5px;">' + r[3] + '</td>' +
          '<td style="font-family:var(--sp-font-mono);font-size:12.5px;">' + r[4] + '</td>' +
          '<td>' + r[5] + '</td>' +
          '<td>' + r[6] + '</td>' +
        '</tr>'
      );
    }).join("");

    var trans = isId ? [
      ["HARI 1 – 2", "25%", "25% DAZZLE + 75% Pakan Lama"],
      ["HARI 3 – 4", "50%", "50% DAZZLE + 50% Pakan Lama"],
      ["HARI 5 – 6", "75%", "75% DAZZLE + 25% Pakan Lama"],
      ["HARI 7+", "100%", "100% DAZZLE Super-Premium"]
    ] : [
      ["DAY 1 – 2", "25%", "25% DAZZLE + 75% Previous Food"],
      ["DAY 3 – 4", "50%", "50% DAZZLE + 50% Previous Food"],
      ["DAY 5 – 6", "75%", "75% DAZZLE + 25% Previous Food"],
      ["DAY 7+", "100%", "100% DAZZLE Super-Premium"]
    ];

    var transHtml = trans.map(function (t) {
      return (
        '<div class="sp-trans-step">' +
          '<div class="sp-trans-day">' + t[0] + '</div>' +
          '<strong style="font-family:var(--sp-font-mono);font-size:22px;color:var(--sp-forest);">' + t[1] + ' DAZZLE</strong>' +
          '<div class="sp-trans-bar"><div class="sp-trans-fill" style="width:' + t[1] + ';"></div></div>' +
          '<div style="font-size:12.5px;color:var(--sp-muted);font-weight:600;">' + t[2] + '</div>' +
        '</div>'
      );
    }).join("");

    var bodyHtml =
      '<div id="sp-s3-deep-modules" class="sp-s3-wrap">' +
        '<section class="sp-s3-sec is-alt">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">MASTER SPECIFICATION SHEET (ZERO PUBLIC PRICE)</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Perbandingan Teknis <em>5 Formulasi Resmi</em> DAZZLE" : "Side-by-Side Technical Comparison of All <em>5 Imported Formulas</em>") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? " Seluruh lini produk 100% Pork-Free, bebas antibiotik, dan diproduksi dengan standar kontrol kualitas SAJO DONGAONE Korea." : "Every formula is 100% Pork-Free Guaranteed, antibiotic-free, and backed by SAJO DONGAONE HACCP & KFIA COA verification.") + '</p>' +
            '</div>' +
            '<div class="sp-matrix-wrap">' +
              '<table class="sp-matrix-table">' +
                '<thead>' +
                  '<tr>' +
                    '<th>' + (isId ? "Lini Produk" : "Product Formula") + '</th>' +
                    '<th>' + (isId ? "Target Hewan" : "Target Species") + '</th>' +
                    '<th>' + (isId ? "Analisis Utama" : "Key Analysis") + '</th>' +
                    '<th>' + (isId ? "Kibble" : "Geometry") + '</th>' +
                    '<th>' + (isId ? "Bahan Aktif Fungsional" : "Clinical Functional Actives") + '</th>' +
                    '<th>' + (isId ? "Kemasan Resmi B2B" : "Official B2B Pack Units") + '</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' + trs + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="sp-s3-sec is-white">' +
          '<div class="sp-s3-container">' +
            '<div class="sp-s3-head">' +
              '<span class="sp-s3-tag">OFFICIAL FEEDING & TROPICAL STORAGE PROTOCOL (SPEC CCBFR0137)</span>' +
              '<h2 class="sp-s3-title">' + (isId ? "Panduan Transisi Pakan <em>5–7 Hari</em> yang Aman bagi Pencernaan" : "Veterinary <em>5-to-7 Day</em> Gentle Microbiome Transition Guide") + '</h2>' +
              '<p class="sp-s3-lead">' + (isId ? "Sangat cocok digunakan staf Pet Shop saat menyerahkan sampel 70g kepada pelanggan baru. Simpan kemasan di tempat sejuk & kering, rapat kembali zip-lock setelah dibuka, dan selalu sediakan air minum bersih." : "Ideal guidance for Pet Shop staff when handing out 70g trial sachets. Always reseal the NO AIR-HOLE zipper bag in a cool, dry place away from direct sunlight and provide clean drinking water.") + '</p>' +
            '</div>' +
            '<div class="sp-s3-grid-4">' + transHtml + '</div>' +
            buildCtaBanner(
              isId ? "Siap Memesan Rangkaian Produk DAZZLE untuk Toko atau Klinik Anda?" : "Ready to Stock the Complete DAZZLE Super-Premium Lineup?",
              isId ? "Hubungi PT. SISTAR Indonesia untuk katalog B2B lengkap, ketentuan kemitraan resmi, dan ketersediaan stok." : "Contact PT. SISTAR Indonesia for confidential B2B wholesale terms, SKU mix recommendations, and immediate stock availability.",
              isId ? "Halo PT. SISTAR Indonesia (sisPet), saya ingin menanyakan suplai B2B rangkaian produk DAZZLE Super-Premium." : "Hello PT. SISTAR Indonesia (sisPet), I would like B2B supply details for the full DAZZLE Super-Premium pet food lineup."
            ) +
          '</div>' +
        '</section>' +
      '</div>';

    return { hero: buildHeroBox(hero), body: bodyHtml };
  }

  function buildHeroBox(h) {
    var st = h.stats.map(function (s) {
      return '<div class="sp-s3-stat"><strong>' + s[0] + '</strong><span>' + s[1] + '</span></div>';
    }).join("");

    return (
      '<div id="sp-s3-exec-ribbon" class="sp-s3-hero-ribbon sp-s3-wrap">' +
        '<div class="sp-s3-container">' +
          '<div class="sp-s3-hero-box">' +
            '<div>' +
              '<span class="sp-s3-kicker">' + h.kicker + '</span>' +
              '<h2>' + h.title + '</h2>' +
              '<p>' + h.desc + '</p>' +
            '</div>' +
            '<div class="sp-s3-hero-stats">' + st + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function mountStage3() {
    if (document.getElementById("sp-s3-deep-modules")) return;

    var mainRoot = document.getElementById("content") || document.getElementById("main") || document.body;

    var payload = null;
    if (pageType === "intro")   payload = renderIntroModules();
    if (pageType === "ingred")  payload = renderIngredModules();
    if (pageType === "vision")  payload = renderVisionModules();
    if (pageType === "petfood") payload = renderPetFoodModules();
    if (!payload) return;

    // 1) 상단 챕터 네비게이션 바 & 챕터 요약 리본을 기존 페이지 최상단(또는 첫 배너 직후)에 비파괴 삽입
    var chapWrap = document.createElement("div");
    chapWrap.innerHTML = buildChapterBarHtml();
    var chapNode = chapWrap.firstElementChild;

    var heroWrap = document.createElement("div");
    heroWrap.innerHTML = payload.hero;
    var heroNode = heroWrap.firstElementChild;

    mainRoot.insertBefore(chapNode, mainRoot.firstChild);

    var firstBanner = mainRoot.querySelector(":scope > section, :scope > .section, :scope > .page-header-excerpt, :scope > .banner");
    if (firstBanner && firstBanner.parentNode) {
      firstBanner.insertAdjacentElement("afterend", heroNode);
    } else {
      chapNode.insertAdjacentElement("afterend", heroNode);
    }

    // 2) 기존 페이지 원본 본문 하단에 심층 검증 모듈 비파괴 추가
    var bodyWrap = document.createElement("div");
    bodyWrap.innerHTML = payload.body;
    var bodyNode = bodyWrap.firstElementChild;
    mainRoot.appendChild(bodyNode);

    // 3) 원료 탐색기 인터랙티브 필터 바인딩 (manufacturing-ingredients 페이지)
    var filterBtns = bodyNode.querySelectorAll(".sp-ing-fbtn");
    var ingCards   = bodyNode.querySelectorAll(".sp-ing-card");
    if (filterBtns.length > 0) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var f = btn.getAttribute("data-ing-filter");
          filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
          ingCards.forEach(function (card) {
            if (f === "all" || card.getAttribute("data-ing-cat") === f) {
              card.classList.remove("is-hidden");
            } else {
              card.classList.add("is-hidden");
            }
          });
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountStage3);
  } else {
    mountStage3();
  }
})();