/* ==========================================================================
   DAZZLE Indonesia — Reproduction Stage 3/3 Renderer
   Covers: shop.html, 7 category routes, brochure.html & all 5 Technical PDPs
   ========================================================================== */
(function () {
  "use strict";

  var S3_ASSETS = {
    "pdp1_pack": "./storage/clean_v2/pdp1_pack.png",
    "pdp2_pack": "./storage/clean_v2/pdp2_pack.png",
    "pdp3_pack": "./storage/clean_v2/pdp3_pack.png",
    "pdp4_pack": "./storage/clean_v2/pdp4_pack.png",
    "pdp5_pack": "./storage/clean_v2/pdp5_pack.png",
    "shop_hero": "./storage/clean_v2/shop_hero.png",
    "shop_card1": "./storage/clean_v2/shop_card1.jpg",
    "shop_card2": "./storage/clean_v2/shop_card2.png",
    "shop_card3": "./storage/clean_v2/shop_card3.png",
    "shop_card4": "./storage/clean_v2/shop_card4.png",
    "shop_card5": "./storage/clean_v2/shop_card5.png",
    "shop_kib_5mm": "./storage/clean_v2/shop_kib_5mm.png",
    "shop_kib_7mm": "./storage/clean_v2/shop_kib_7mm.png",
    "shop_kib_cat": "./storage/clean_v2/shop_kib_cat.png",
    "shop_kib_soft": "./storage/clean_v2/shop_kib_soft.png",
    "shop_transition": "./storage/clean_v2/shop_transition.png",
    "shop_packs": "./storage/clean_v2/shop_packs.png",
    "brochure_hero": "./storage/clean_v2/brochure_hero.png",
    "pdp1_s1": "./storage/clean_v2/pdp1_s1.png",
    "pdp1_s2": "./storage/clean_v2/pdp1_s2.png",
    "pdp1_s3": "./storage/clean_v2/pdp1_s3.png",
    "pdp1_s4": "./storage/clean_v2/pdp1_s4.png",
    "pdp1_s5": "./storage/clean_v2/pdp1_s5.png",
    "pdp2_s1": "./storage/clean_v2/pdp2_s1.png",
    "pdp2_s2": "./storage/clean_v2/pdp2_s2.png",
    "pdp2_s3": "./storage/clean_v2/pdp2_s3.png",
    "pdp2_s4": "./storage/clean_v2/pdp2_s4.png",
    "pdp2_s5": "./storage/clean_v2/pdp2_s5.png",
    "pdp3_s1": "./storage/clean_v2/pdp3_s1.png",
    "pdp3_s2": "./storage/clean_v2/pdp3_s2.png",
    "pdp3_s3": "./storage/clean_v2/pdp3_s3.png",
    "pdp3_s4": "./storage/clean_v2/pdp3_s4.png",
    "pdp3_s5": "./storage/clean_v2/pdp3_s5.png",
    "pdp4_s1": "./storage/clean_v2/pdp4_s1.png",
    "pdp4_s2": "./storage/clean_v2/pdp4_s2.png",
    "pdp4_s3": "./storage/clean_v2/pdp4_s3.png",
    "pdp4_s4": "./storage/clean_v2/pdp4_s4.png",
    "pdp5_s1": "./storage/clean_v2/pdp5_s1.png",
    "pdp5_s2": "./storage/clean_v2/pdp5_s2.png",
    "pdp5_s3": "./storage/clean_v2/pdp5_s3.png",
    "pdp5_s4": "./storage/clean_v2/pdp5_s4.png"
  };

  var KR_SHEETS = {
    small5mm:    ["./storage/clean_v2/pdp1_kr01.png", "./storage/clean_v2/pdp1_kr02.jpg", "./storage/clean_v2/pdp1_kr03.jpg", "./storage/clean_v2/pdp1_kr04.jpg"],
    all7mm:      ["./storage/clean_v2/pdp2_kr01.jpg", "./storage/clean_v2/pdp2_kr02.jpg", "./storage/clean_v2/pdp2_kr03.jpg", "./storage/clean_v2/pdp2_kr04.jpg", "./storage/clean_v2/pdp2_kr05.jpg", "./storage/clean_v2/pdp2_kr06.jpg", "./storage/clean_v2/pdp2_kr07.jpg", "./storage/clean_v2/pdp2_kr08.jpg", "./storage/clean_v2/pdp2_kr09.jpg", "./storage/clean_v2/pdp2_kr10.jpg", "./storage/clean_v2/pdp2_kr11.png", "./storage/clean_v2/pdp2_kr12.jpg", "./storage/clean_v2/pdp2_kr13.jpg", "./storage/clean_v2/pdp2_kr14.jpg", "./storage/clean_v2/pdp2_kr15.jpg", "./storage/clean_v2/pdp2_kr16.png", "./storage/clean_v2/pdp2_kr17.jpg", "./storage/clean_v2/pdp2_kr18.jpg", "./storage/clean_v2/pdp2_kr19.jpg"],
    catflutd:    [],
    softtear:    [],
    softbronchi: []
  };

  var S3_ORIG = {
    "shop.html": { en: [], id: [] },
    "product__dazzle-small-breed-dog-food.html": { en: [], id: [] },
    "product__dazzle-lamb-rice-dog-food.html": { en: [], id: [] },
    "product__dry-food-cat-dazzle-all-life-stages.html": { en: [], id: [] },
    "product__soft-dog-food-dazzle-tear-stain.html": { en: [], id: [] },
    "product__soft-dog-food-lamb-rice-all-life-stages.html": { en: [], id: [] }
  };

  function s3Fig(slotKey, altTxt) {
    var src = S3_ASSETS[slotKey] || "";
    if (!src) return "";
    var cls = (src.toLowerCase().indexOf(".png") !== -1) ? ' class="is-png"' : '';
    return '<figure class="dz-figure"><img' + cls + ' src="' + src + '" data-dz-zoom="' + src + '" alt="' + (altTxt || "DAZZLE") + '" loading="lazy"></figure>';
  }

  function s3OrigCopyHtml(routeKey) {
    var D = window.DZC;
    var entry = S3_ORIG[routeKey];
    if (!entry) return "";
    var arr = (D && D.getLang() === "en") ? entry.en : entry.id;
    if (!arr || !arr.length) arr = entry.en || [];
    return arr.map(function (p) { return '<p class="dz-p">' + p + '</p>'; }).join("");
  }

  var PRODUCTS = {
    small5mm: {
      key: "small5mm",
      route: "product__dazzle-small-breed-dog-food.html",
      catGroup: "dog_dry",
      species: "dog",
      isSoft: false,
      navLabel: "01 · Dog Small Breed (5mm)",
      packSlot: "pdp1_pack",
      cardSlot: "shop_card1",
      kickerId: "Anjing Ras Kecil & Toy · Lamb & Rice · 5,0 mm",
      kickerEn: "Small & Toy Breed Dog · Lamb & Rice · 5.0 mm",
      titleId: "DAZZLE Dog Small Breed — Lamb & Rice (Kibble Mikro 5mm & Perawatan Sendi Patella)",
      titleEn: "DAZZLE Dog Small Breed — Lamb & Rice (5mm Micro-Kibble & Patella Joint Care)",
      leadId: "Dirancang khusus untuk anatomi rahang mungil dan laju metabolisme cepat anjing ras kecil di bawah 10 kg (Maltese, Toy Poodle, Pomeranian, Shih Tzu, Bichon, Chihuahua, Yorkshire Terrier). Butiran mikro 5,0 mm memperluas bidang kontak enzim lambung sekitar 40% dibanding kibble 7 mm, memadukan domba Australia Bebas Babi, infusi 99,15% minyak hewani DAZZLE PREMIX, Boswellia + MSM untuk sendi lutut patella, Sinbiotik 3 Galur, serta Yucca 60%.",
      leadEn: "Precision-engineered for the petite jaws and rapid metabolic turnover of small and toy breeds under 10 kg (Maltese, Toy Poodle, Pomeranian, Shih Tzu, Bichon, Chihuahua, Yorkshire Terrier). The 5.0 mm micro-kibble expands gastric enzyme surface contact by roughly 40% compared with 7 mm pellets—uniting Pork-Free Australian lamb, 99.15% animal-oil DAZZLE PREMIX, Boswellia + MSM patella support, 3-Strain Synbiotics, and 60% Yucca.",
      me: 3428,
      defaultWt: 3.5,
      defaultFac: 1.6,
      ga: [
        { lblId: "Protein Kasar", lblEn: "Crude Protein", val: "≥ 28.0%", sub: "31.1% Dry Matter" },
        { lblId: "Lemak Kasar",   lblEn: "Crude Fat",     val: "≥ 15.0%", sub: "16.7% Dry Matter" },
        { lblId: "Serat / Abu",   lblEn: "Fiber / Ash",   val: "≤ 4.0 / 9.0%", sub: "Moisture ≤ 10%" },
        { lblId: "Kalsium : Fosfor", lblEn: "Ca : P Ratio", val: "1.25 : 1", sub: "Ca ≥1.0% · P ≥0.8%" },
        { lblId: "Est. Energi (ME)", lblEn: "Modeled ME", val: "~3,428", sub: "kcal/kg (Mod. Atwater)" },
        { lblId: "Ukuran Kibble", lblEn: "Kibble Size",   val: "5.0 mm", sub: "Micro-Porous Disc" }
      ],
      sections: [
        {
          slot: "pdp1_s1",
          kickId: "Ergonomi Rahang & Pencernaan Puppy", kickEn: "Toy-Jaw Ergonomics & Puppy Rehydration",
          hId: "Mengapa Diameter Mikro 5,0 mm Membantu Pencernaan Ras Kecil & Anak Anjing Lepas Sapih",
          hEn: "Why 5.0 mm Micro-Geometry Aids Toy-Breed Chewing & Weaning Puppies",
          pId: "Anjing ras kecil yang menelan butiran besar utuh tanpa dikunyah sering mengalami muntah regurgitasi dan kembung. Secara geometris, kibble 5,0 mm memberikan rasio luas permukaan terhadap volume (SA/V) hampir 40% lebih tinggi dibanding kibble 7,0 mm sehingga cairan lambung meresap cepat. Untuk puppy usia 2–3 bulan, pori mikro 5,0 mm juga melunak merata dalam 3–5 menit menggunakan air hangat suam-suam kuku (40–45°C).",
          pEn: "Toy dogs that swallow oversized pellets whole frequently experience post-meal regurgitation. Geometrically, a 5.0 mm kibble provides nearly 40% greater surface-area-to-volume ratio than a 7.0 mm pellet for rapid gastric enzyme penetration—and softens evenly within 3–5 minutes in lukewarm water (40–45°C) for 2–3 month weaning puppies."
        },
        {
          slot: "pdp1_s2",
          kickId: "Protein Domba Bersih & Kelezatan Alami", kickEn: "Pork-Free Lamb & 99.15% PREMIX Umami",
          hId: "Domba Australia Bebas Babi, Beras Putih Matang & Infusi Vakum 99,15% DAZZLE PREMIX",
          hEn: "Pork-Free Australian Lamb, Gelatinized White Rice & 99.15% Vacuum-Infused PREMIX",
          pId: "Menggunakan sumber protein domba Australia dan unggas rendah abu (target kesegaran 0% VBN) yang lembut bagi kulit sensitif, dipadukan pati beras putih matang. Proses infusi vakum 99,15% minyak hewani DAZZLE PREMIX dan asam amino fermentasi PROTAM menembus hingga ke inti kibble agar anjing pemilih tetap lahap tanpa garam berlebih.",
          pEn: "Crafted with Pork-Free Australian lamb and low-ash Korean poultry (0% VBN freshness standard) gentle on sensitive skin, paired with thoroughly gelatinized white rice. Rotary vacuum infusion draws 99.15% pure animal lipids and fermented PROTAM amino umami deep into the kibble core to appeal to finicky toy breeds without high sodium."
        },
        {
          slot: "pdp1_s3",
          kickId: "Perlindungan Sendi Lutut Ras Kecil", kickEn: "Toy-Breed Patella & Cartilage Care",
          hId: "Nutrisi Sendi Harian Boswellia Serrata (AKBA) + MSM untuk Lutut Patella yang Aktif",
          hEn: "Daily Boswellia Serrata (AKBA) + Organic Sulfur MSM for Toy-Breed Kneecaps",
          pId: "Pomeranian, Toy Poodle, Maltese, dan Chihuahua di rumah berlantai keramik licin memiliki kerentanan pada sendi tempurung lutut (Medial Patellar Luxation). DAZZLE mengintegrasikan ekstrak resin Boswellia serrata dan sulfur organik MSM langsung di dalam pakan harian untuk merawat kenyamanan tulang rawan dan ligamen sejak dini.",
          pEn: "Pomeranians, Toy Poodles, Maltese, and Chihuahuas living on smooth indoor tile floors place daily stress on delicate patellar grooves. DAZZLE integrates Boswellia serrata resin extract and organic sulfur MSM directly into their daily meals to nourish articular cartilage and ligament resilience."
        },
        {
          slot: "pdp1_s4",
          kickId: "Kenyamanan Rumah & Apartemen", kickEn: "Indoor Stool Firmness & Odor Control",
          hId: "Sinbiotik Generasi ke-3 (3 Galur) & 60% Saponin Yucca Pereduksi Bau Amonia",
          hEn: "3rd-Generation Triple Synbiotics & 60% Yucca Saponins for Cleaner Indoor Living",
          pId: "Tiga galur bakteri baik (L. paracasei, B. bifidum, B. longum) yang dilapisi setelah pendinginan bekerja bersama serat prebiotik untuk menghasilkan feses padat yang mudah dibersihkan dari pee-pad, sementara ekstrak Yucca schidigera 60% membantu mengikat amonia volatil di ruangan ber-AC.",
          pEn: "Post-cooling L. paracasei, B. bifidum, and B. longum probiotics ferment prebiotic fibers to support firm, easy-pickup stools on indoor pads while 60% North American Yucca saponins help bind volatile fecal ammonia."
        }
      ],
      ingredients: [
        ["01 · Primary Protein", "Domba Australia & Unggas Murni", "Australian Lamb & Low-Ash Poultry", "Sumber asam amino esensial Bebas Babi dengan target 0% VBN dan daya cerna pepsin tinggi.", "Pork-Free essential amino acids meeting 0% VBN freshness targets and high pepsin digestibility."],
        ["02 · Gentle Energy", "Beras Putih Terjelatinisasi", "Gelatinized White Rice", "Karbohidrat ramah lambung yang dimasak HTST untuk energi stabil dan kualitas feses padat.", "Stomach-friendly carbohydrate cooked via HTST for steady energy and well-formed stools."],
        ["03 · Core Palatability", "99,15% Minyak Hewani PREMIX", "99.15% Animal-Lipid PREMIX", "Infusi vakum ke inti pori kibble memberikan aroma gurih alami tanpa permukaan berminyak.", "Vacuum-infused deep into kibble pores for lasting savory appeal and clean dry-touch fingers."],
        ["04 · Free Amino Umami", "Kompleks Fermentasi PROTAM", "Fermented PROTAM Complex", "Menyuplai >12% L-Lysine bebas dan asam glutamat alami yang cepat diserap vili usus halus.", "Supplies >12% free L-Lysine and natural glutamate absorbed rapidly across the small intestine."],
        ["05 · Patella & Cartilage", "Boswellia Serrata (AKBA) + MSM", "Boswellia Serrata + MSM", "Sinergi fitonutrien penenang sendi dan sulfur organik penyusun kolagen tulang rawan lutut.", "Synergistic botanical joint comfort and bioavailable sulfur supporting patellar cartilage."],
        ["06 · Coat & Skin", "Minyak Ikan Laut (EPA & DHA)", "Marine Omega-3 (EPA & DHA)", "Menutrisi lapisan pelindung kulit serta menjaga kelembutan bulu panjang ras toy.", "Nourishes epidermal lipid barriers and lustrous coat quality in indoor toy breeds."],
        ["07 · Gut Microbiome", "Sinbiotik 3 Galur Pasca-Pendinginan", "3-Strain Post-Cooling Synbiotics", "L. paracasei, B. bifidum, dan B. longum mendukung keseimbangan mikroflora dan imunitas usus.", "L. paracasei, B. bifidum, and B. longum supporting balanced gut flora and mucosal immunity."],
        ["08 · Indoor Odor Care", "60% Ekstrak Yucca Schidigera", "60% Yucca Schidigera Extract", "Membantu menekan pembentukan gas amonia feses di dalam rumah dan kamar ber-AC.", "Helps curb volatile fecal ammonia odor in air-conditioned apartments and homes."],
        ["09 · Natural Protection", "Tokoferol Campuran (Vitamin E)", "Mixed Tocopherols (Vitamin E)", "Menjaga kesegaran asam lemak secara alami tanpa pengawet sintetis BHA, BHT, atau Ethoxyquin.", "Preserves lipid freshness naturally without synthetic BHA, BHT, or Ethoxyquin."]
      ],
      weights: [1.5, 2.5, 3.5, 5.0, 7.5, 10.0],
      packs: [
        { code: "70g Single-Meal Trial Sachet", tagId: "Uji Coba 1 Porsi", tagEn: "Single-Meal Trial", nameId: "70g Sachet Uji Coba", nameEn: "70g Trial Sachet", descId: "Cukup untuk ~1 hari makan anjing 2,5 kg. Uji respons lahap di rumah sebelum membeli kemasan besar.", descEn: "Roughly 1 full day of meals for a 2.5 kg toy dog. Test appetite at home before buying a full pouch." },
        { code: "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch", tagId: "Kemasan Utama Rumah", tagEn: "Household Favorite", nameId: "1,50 Kg Top-Zipper Pouch", nameEn: "1.50 Kg Top-Zipper Pouch", descId: "Cukup ~18–23 hari untuk anjing 3 kg. Dilengkapi ritsleting kedap NO AIR-HOLE penjaga kerenyahan.", descEn: "Lasts ~18–23 days for a 3 kg dog. Resealable NO AIR-HOLE top zipper locks out tropical humidity." },
        { code: "15.00 Kg Multi-Dog One-Way Air-Valve Sack", tagId: "Multi-Anjing & Kennel", tagEn: "Multi-Dog & Breeder", nameId: "15,00 Kg Air-Valve Sack", nameEn: "15.00 Kg Air-Valve Sack", descId: "Ekonomis untuk pemilik banyak anjing kecil, pet hotel, & breeder dengan katup satu arah anti-lembap.", descEn: "High-value sack for multi-dog homes, pet hotels, and breeders with a humidity-blocking one-way valve." }
      ]
    },

    all7mm: {
      key: "all7mm",
      route: "product__dazzle-lamb-rice-dog-food.html",
      catGroup: "dog_dry",
      species: "dog",
      isSoft: false,
      navLabel: "02 · Dog All-Stage (7mm)",
      packSlot: "pdp2_pack",
      cardSlot: "shop_card2",
      kickerId: "Anjing Semua Usia · Lamb & Rice · 7,0 mm",
      kickerEn: "All Life Stages Dog · Lamb & Rice · 7.0 mm",
      titleId: "DAZZLE Dog All-Stage — Lamb & Rice (Matriks Dental 7mm, Propolis & L-Karnitin)",
      titleEn: "DAZZLE Dog All-Stage — Lamb & Rice (7mm Dental Matrix, Bee Propolis & L-Carnitine)",
      leadId: "Satu formula lengkap bebas babi untuk keluarga pemilik beragam ras dan usia anjing—mulai dari puppy masa pertumbuhan hingga anjing dewasa aktif seperti Beagle, Corgi, Shiba Inu, French Bulldog, Husky, dan Golden Retriever. Menggabungkan kibble berpori 7,0 mm penyapu plak lunak, bioflavonoid Propolis lebah, L-Karnitin pembakar lemak otot, rasio mineral rangka Ca:P 1,10:1, serta Boswellia + MSM.",
      leadEn: "One complete Pork-Free nutritional standard for multi-dog households from growing puppies to active adult companions (Beagle, Corgi, Shiba Inu, French Bulldog, Husky, Golden Retriever). Unites an aerated 7.0 mm plaque-wiping dental matrix, natural Bee Propolis flavonoids, L-Carnitine lean-muscle metabolism, balanced 1.10:1 Ca:P skeletal mineralization, and Boswellia + MSM.",
      me: 3360,
      defaultWt: 12.0,
      defaultFac: 1.5,
      ga: [
        { lblId: "Protein Kasar", lblEn: "Crude Protein", val: "≥ 28.0%", sub: "31.1% Dry Matter" },
        { lblId: "Lemak Kasar",   lblEn: "Crude Fat",     val: "≥ 14.0%", sub: "15.6% Dry Matter" },
        { lblId: "Serat / Abu",   lblEn: "Fiber / Ash",   val: "≤ 4.0 / 10.0%", sub: "Moisture ≤ 10%" },
        { lblId: "Kalsium : Fosfor", lblEn: "Ca : P Ratio", val: "1.10 : 1", sub: "Ca ≥1.1% · P ≥1.0%" },
        { lblId: "Est. Energi (ME)", lblEn: "Modeled ME", val: "~3,360", sub: "kcal/kg (Mod. Atwater)" },
        { lblId: "Ukuran Kibble", lblEn: "Kibble Size",   val: "7.0 mm", sub: "Dental-Shear Matrix" }
      ],
      sections: [
        {
          slot: "pdp2_s1",
          kickId: "Mekanika Kunyah & Kebersihan Mulut", kickEn: "7.0 mm Dental Crunch & Bee Propolis",
          hId: "Gesekan Mekanis Kibble Berpori 7,0 mm Bersinergi dengan Bioflavonoid Propolis Lebah",
          hEn: "Aerated 7.0 mm Tooth-Wiping Porosity Paired with Natural Bee Propolis Flavonoids",
          pId: "Diameter 7,0 mm dirancang agar anjing sedang dan besar menggunakan gigi gerahamnya untuk mengunyah, menghasilkan efek sapuan lembut pada permukaan plak lunak sebelum mengeras menjadi karang gigi—didukung ekstrak Propolis lebah alami yang merawat kebersihan gusi dan kesegaran napas.",
          pEn: "Calibrated at 7.0 mm to encourage proper carnassial molar chewing rather than gulping, creating gentle mechanical wiping across soft plaque while natural Bee Propolis bioflavonoids support gingival comfort and fresher breath."
        },
        {
          slot: "pdp2_s2",
          kickId: "Nutrisi Lintas Usia (All Life Stages)", kickEn: "Multi-Generation Lamb & PROTAM Pantry",
          hId: "Praktis untuk Rumah Multi-Anjing: Domba Australia Bebas Babi & Kompleks Asam Amino PROTAM",
          hEn: "Streamlined Multi-Dog Feeding: Pork-Free Australian Lamb & Fermented PROTAM",
          pId: "Memelihara dua atau tiga anjing berbeda usia kini jauh lebih praktis. Kandungan ≥28,0% protein (31,1% Bahan Kering) dari domba Australia, unggas rendah abu Korea, dan asam amino bebas PROTAM memenuhi standar pertumbuhan puppy sekaligus menjaga massa otot anjing dewasa.",
          pEn: "Feeding households with multiple dogs of different ages becomes effortless. Delivering ≥28.0% crude protein (31.1% Dry Matter) from Pork-Free Australian lamb, clean Korean poultry, and fermented PROTAM amino acids, it supports puppy growth and adult maintenance alike."
        },
        {
          slot: "pdp2_s3",
          kickId: "Metabolisme Otot & Mineralisasi Tulang", kickEn: "L-Carnitine Muscle & 1.10:1 Ca:P Bone Balance",
          hId: "L-Karnitin untuk Massa Otot Ramping & Rasio Kalsium-Fosfor Presisi 1,10 : 1",
          hEn: "L-Carnitine Fat-to-Energy Transport & Balanced 1.10 : 1 Skeletal Mineralization",
          pId: "L-Karnitin membantu transportasi asam lemak rantai panjang ke mitokondria otot agar anjing dewasa dan anjing pasca-steril tetap bugar, sementara rasio Ca:P 1,10:1 (Ca ≥1,1%, P ≥1,0%) menopang mineralisasi tulang puppy ras sedang-besar secara seimbang.",
          pEn: "Dietary L-Carnitine shuttles fatty acids into muscle mitochondria to help maintain lean body condition in indoor or neutered dogs, while a tight 1.10:1 Ca:P ratio supports steady skeletal development in growing puppies."
        },
        {
          slot: "pdp2_s4",
          kickId: "Sendi Penopang Beban & Kesegaran Sak 15 Kg", kickEn: "Weight-Bearing Joints & Fresh Multi-Dog Supply",
          hId: "Perlindungan Sendi Panggul-Lutut Boswellia + MSM & Kenyamanan Pencernaan Sinbiotik",
          hEn: "Hip & Stifle Cartilage Care via Boswellia + MSM Alongside Triple Synbiotics",
          pId: "Anjing berberat 10–35+ kg menumpukan beban besar pada sendi panggul dan lutut saat berlari. Asupan harian Boswellia serrata + MSM menjaga kelenturan tulang rawan, sedangkan Sinbiotik 3 Galur dan Yucca 60% menjaga feses padat serta halaman rumah lebih bebas bau.",
          pEn: "Medium and large dogs place substantial load on hip and stifle joints during daily exercise. Integrated Boswellia serrata + MSM supports joint mobility while 3-Strain Synbiotics and 60% Yucca promote firm, low-odor stools."
        }
      ],
      ingredients: [
        ["01 · Primary Protein", "Domba Australia & Unggas Rendah Abu", "Australian Lamb & Clean Poultry", "31,1% protein Bahan Kering Bebas Babi untuk otot kuat dari fase puppy hingga dewasa.", "31.1% Dry-Matter Pork-Free animal protein supporting lean muscle across all life stages."],
        ["02 · Oral Bio-Active", "Ekstrak Propolis Lebah Alami", "Natural Bee Propolis Extract", "Kaya flavonoid alami untuk mendukung kesehatan jaringan gusi bersinergi dengan kibble 7mm.", "Supplies natural bioflavonoids supporting gum hygiene alongside 7.0 mm mechanical crunch."],
        ["03 · Lean Metabolism", "L-Karnitin Fungsional", "Functional L-Carnitine", "Mendukung konversi lemak menjadi energi otot pada anjing rumahan maupun anjing aktif.", "Assists mitochondrial fatty-acid oxidation to help maintain an athletic, lean physique."],
        ["04 · Skeletal Balance", "Kalsium & Fosfor Seimbang (1,10:1)", "Balanced Calcium & Phosphorus", "Rasio mineral presisi Ca ≥1,1% : P ≥1,0% untuk kepadatan tulang dan gigi yang sehat.", "Calibrated 1.10:1 mineral ratio supporting healthy puppy bone growth and adult teeth."],
        ["05 · Savory Infusion", "99,15% Minyak Hewani & PROTAM", "99.15% PREMIX & Fermented PROTAM", "Infusi vakum umami alami yang menjaga nafsu makan tetap stabil hingga dasar sak 15 Kg.", "Vacuum-infused natural umami sustaining eager appetite down to the last scoop."],
        ["06 · Hip & Stifle Care", "Boswellia Serrata (AKBA) + MSM", "Boswellia Serrata + MSM", "Merawat bantalan tulang rawan sendi penopang beban pada ras sedang dan besar.", "Supports articular cartilage comfort across weight-bearing hips, elbows, and stifles."],
        ["07 · Digestive Energy", "Beras Putih & Serat Prebiotik", "Gelatinized Rice & Prebiotics", "Sumber energi mudah cerna yang lembut bagi lambung dan menopang bakteri menguntungkan.", "Highly digestible carbohydrate energy fueling beneficial hindgut microbiota."],
        ["08 · Gut Immunity", "Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics", "L. paracasei, B. bifidum, dan B. longum pasca-pendinginan untuk stabilitas feses.", "Post-cooling L. paracasei, B. bifidum, and B. longum supporting consistent stool quality."],
        ["09 · Odor & Freshness", "Yucca 60% & Tokoferol Vitamin E", "60% Yucca & Natural Tocopherols", "Mengurangi bau amonia feses serta menjaga lemak tetap segar tanpa pengawet BHA/BHT.", "Curbs fecal ammonia odor while protecting lipids naturally without synthetic BHA/BHT."]
      ],
      weights: [5.0, 10.0, 15.0, 22.0, 30.0, 40.0],
      packs: [
        { code: "70g Single-Meal Trial Sachet", tagId: "Uji Nafsu Makan", tagEn: "Palatability Trial", nameId: "70g Sachet Uji Coba", nameEn: "70g Trial Sachet", descId: "Uji langsung kerenyahan kibble 7mm dan aroma PREMIX pada anjing Anda sebelum membeli kemasan penuh.", descEn: "Test 7.0 mm dental crunch and natural PREMIX aroma with your dog before buying a full bag." },
        { code: "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch", tagId: "Kemasan Harian Segar", tagEn: "Fresh Zipper Pouch", nameId: "1,50 Kg Top-Zipper Pouch", nameEn: "1.50 Kg Top-Zipper Pouch", descId: "Praktis disimpan dan mudah dibawa bepergian dengan segel ritsleting atas NO AIR-HOLE.", descEn: "Convenient everyday storage with a heavy-duty resealable NO AIR-HOLE top zipper." },
        { code: "15.00 Kg Multi-Dog One-Way Air-Valve Sack", tagId: "Nilai Hemat Multi-Anjing", tagEn: "Multi-Dog & Kennel Value", nameId: "15,00 Kg Air-Valve Sack", nameEn: "15.00 Kg Air-Valve Sack", descId: "Pilihan hemat untuk anjing ras sedang-besar, keluarga multi-anjing, kennel, dan pet hotel.", descEn: "Economical format for medium-large breeds, multi-dog families, kennels, and boarding hotels." }
      ]
    },

    catflutd: {
      key: "catflutd",
      route: "product__dry-food-cat-dazzle-all-life-stages.html",
      catGroup: "cat_dry",
      species: "cat",
      isSoft: false,
      navLabel: "03 · Cat Chicken & Salmon (FLUTD)",
      packSlot: "pdp3_pack",
      cardSlot: "shop_card3",
      kickerId: "Kucing Semua Usia · Chicken & Salmon · FLUTD Care",
      kickerEn: "All-Stage Feline · Chicken & Salmon · FLUTD Care",
      titleId: "DAZZLE Cat All-Stage — Chicken & Salmon (32% Protein Bebas Babi, pH Kemih FLUTD & Hairball)",
      titleEn: "DAZZLE Cat All-Stage — Chicken & Salmon (32% Pork-Free Protein, FLUTD Urinary pH & Hairball)",
      leadId: "Nutrisi karnivora sejati dari ruang bersih HACCP Korea dengan formulasi Bebas Babi (tanpa lard maupun porcine digest). Menghadirkan ≥32,0% protein kasar (35,6% Bahan Kering) dari unggas rendah abu & salmon Atlantik dalam bentuk segitiga 3-sisi yang mudah diangkat lidah kucing—mendukung rentang target pH urin sedikit asam (6,2–6,4) + Cranberry untuk perlindungan kemih FLUTD, Taurin esensial mata-jantung, serat selulosa pendorong hairball, serta Yucca 60% pereduksi bau kotak pasir.",
      leadEn: "True obligate-carnivore nutrition from Korean HACCP cleanrooms crafted Pork-Free (no lard or porcine digest). Delivers ≥32.0% crude protein (35.6% Dry Matter) from low-ash poultry and Atlantic salmon in an easy-pickup 3-lobe triangle—supporting a target slightly acidic urinary pH window (6.2–6.4) + Cranberry for FLUTD care, essential Taurine, hairball cellulose transit, and 60% Yucca litter-box odor control.",
      me: 3378,
      defaultWt: 4.2,
      defaultFac: 1.2,
      ga: [
        { lblId: "Protein Karnivora", lblEn: "Carnivore Protein", val: "≥ 32.0%", sub: "35.6% Dry Matter" },
        { lblId: "Lemak & EPA/DHA",   lblEn: "Fat & Marine Omega", val: "≥ 14.0%", sub: "15.6% Dry Matter" },
        { lblId: "Serat Hairball / Abu", lblEn: "Cellulose / Ash", val: "≤ 4.0 / 9.5%", sub: "Moisture ≤ 10%" },
        { lblId: "Target pH Kemih",   lblEn: "Target Urinary pH", val: "6.2 – 6.4", sub: "Ca:P 1.22:1 · FLUTD" },
        { lblId: "Est. Energi (ME)",  lblEn: "Modeled ME",        val: "~3,378", sub: "kcal/kg (Mod. Atwater)" },
        { lblId: "Bentuk Kibble",     lblEn: "Feline Geometry",   val: "3-Lobe", sub: "Sublingual Triangle" }
      ],
      sections: [
        {
          slot: "pdp3_s1",
          kickId: "Ergonomi Lidah Kucing Persia & Domestik", kickEn: "3-Lobe Sublingual Tongue Pickup",
          hId: "Mengapa Geometri Segitiga 3-Sisi Lebih Mudah Diangkat Lidah Kucing dibanding Pelet Bulat Licin",
          hEn: "Why a 3-Lobe Triangle Assists Feline Tongue Prehension Better Than Rolling Round Pellets",
          pId: "Kucing—terutama ras berwajah datar yang populer di Indonesia seperti Persia, Exotic Shorthair, dan British Shorthair—mengambil makanan kering menggunakan permukaan lidahnya. Butiran bulat licin mudah menggelinding keluar mangkuk, sedangkan segitiga 3-sisi DAZZLE memberi sudut sangkut yang nyaman diangkat lidah sekaligus memicu gigitan pemecah plak.",
          pEn: "Cats—particularly flat-faced breeds such as Persians, Exotic Shorthairs, and British Shorthairs—pick up dry food with their tongue papillae. Unlike round pellets that roll away across the dish, DAZZLE's 3-lobe triangle offers tactile edges for clean tongue pickup and crisp molar cracking."
        },
        {
          slot: "pdp3_s2",
          kickId: "Kesehatan Saluran Kemih Bawah (FLUTD)", kickEn: "FLUTD Urinary pH 6.2–6.4 & Cranberry PACs",
          hId: "Mendukung Kelarutan Mineral Struvite pada Rentang Target pH Urin 6,2–6,4 Bersama Cranberry",
          hEn: "Supporting Struvite Mineral Solubility Within a Target Urinary pH 6.2–6.4 Window",
          pId: "Kucing memiliki refleks haus alami yang rendah sehingga urinnya cenderung pekat. Pakan tinggi tepung nabati pembentuk basa mudah menaikkan pH urin di atas 6,8 yang memicu kristal struvite. DAZZLE memanfaatkan asam amino sulfur alami dari 32% protein hewani, kontrol abu mineral (Ca:P 1,22:1), PAC Tipe-A buah Cranberry, serta rasa umami rendah garam yang mendorong kucing minum air lebih rutin.",
          pEn: "Cats inherit desert water-conservation physiology with naturally concentrated urine. DAZZLE leverages natural sulfur amino acids from 32% animal-rich protein, controlled mineral ash (Ca:P 1.22:1), Cranberry Type-A PACs, and low-sodium umami hydration to support a healthy slightly acidic target urinary pH window of 6.2–6.4."
        },
        {
          slot: "pdp3_s3",
          kickId: "Protein Bebas Babi & Taurin Esensial", kickEn: "35.6% DM Pork-Free Carnivore & Taurine",
          hId: "Unggas Rendah Abu Korea, EPA/DHA Salmon Atlantik (Formulasi Bebas Babi) & Taurin Mata-Jantung",
          hEn: "Pork-Free Korean Poultry, Atlantic Salmon Omega-3 & Essential Retinal-Cardiac Taurine",
          pId: "Memberikan rasa tenang bagi keluarga di Indonesia: bebas lemak babi maupun porcine digest, menyuplai 35,6% protein Bahan Kering kaya asam lemak laut EPA/DHA untuk kelembutan bulu panjang, serta diperkaya asam amino sulfonat Taurin yang esensial bagi fungsi retina mata dan otot jantung kucing.",
          pEn: "Peace of mind for Indonesian cat homes: formulated without porcine fats or digests, delivering 35.6% Dry-Matter protein rich in marine EPA/DHA for silky coats alongside fortified Taurine essential for feline retinal vision and myocardial health."
        },
        {
          slot: "pdp3_s4",
          kickId: "Manajemen Hairball & Kotak Pasir Segar", kickEn: "Hairball Cellulose & Litter-Box Odor Care",
          hId: "Serat Selulosa Pendorong Gumpalan Bulu (Hairball) & Yucca 60% untuk Kotak Pasir Ruang AC",
          hEn: "Insoluble Cellulose Guiding Swallowed Fur via Stool & 60% Yucca Freshening Litter Boxes",
          pId: "Serat selulosa murni tak larut bekerja lembut mengikat helai bulu yang tertelan saat kucing menjilati tubuh (grooming) agar keluar alami bersama gerak peristaltik feses dan mengurangi muntah hairball—sementara Sinbiotik 3 Galur dan saponin Yucca 60% membantu menekan bau amonia tajam pada kotak pasir indoor.",
          pEn: "Purified insoluble cellulose fiber gently sweeps ingested grooming fur through intestinal peristalsis to help reduce hairball vomiting, while 3-Strain Synbiotics and 60% Yucca saponins curb pungent ammonia odor in indoor litter boxes."
        }
      ],
      ingredients: [
        ["01 · Carnivore Base", "Unggas Murni Rendah Abu (Pork-Free)", "Korean Low-Ash Poultry Meal", "Target CP >63–67%, abu tulang terkendali <15%, dan standar kesegaran 0% VBN yang ramah kemih.", "Targeted at >63–67% CP, controlled bone-ash <15%, and 0% VBN freshness standard."],
        ["02 · Marine Omega-3", "Salmon Atlantik & Minyak Ikan", "Atlantic Salmon & Marine Lipids", "Kaya EPA dan DHA alami untuk merawat kilau lembut bulu Persia, Ragdoll, dan Shorthair.", "Supplies marine EPA and DHA fatty acids nourishing silky coats and healthy skin."],
        ["03 · Vision & Heart", "Taurin Esensial Kucing", "Essential Feline Taurine", "Asam amino esensial bagi kucing untuk mendukung fungsi retina mata, otot jantung, dan empedu.", "Indispensable feline sulfonic amino acid safeguarding night vision and cardiac contractility."],
        ["04 · Bladder Hygiene", "Buah Cranberry (PAC Tipe-A)", "Whole Cranberry (Type-A PACs)", "Fitonutrien urotelium yang bersinergi dengan pengendalian target pH urin sedikit asam 6,2–6,4.", "Urothelial phytonutrients working in synergy with target slightly acidic urinary pH 6.2–6.4."],
        ["05 · Hairball Transit", "Serat Selulosa Pembersih Bulu", "Purified Insoluble Cellulose", "Membantu menyapu bulu tertelan melewati saluran cerna secara alami lewat jalur feses.", "Gently guides swallowed grooming fur out through normal intestinal transit."],
        ["06 · Hydration Umami", "99,15% PREMIX & Fermentasi PROTAM", "99.15% PREMIX & PROTAM", "Aroma gurih alami kesukaan kucing pemilih yang sekaligus mendorong minum air tanpa garam tinggi.", "Natural savory umami appealing to finicky cats while encouraging voluntary water drinking."],
        ["07 · Agile Jumping", "Boswellia Serrata (AKBA) + MSM", "Boswellia Serrata + MSM", "Menutrisi bantalan sendi kucing aktif maupun kucing senior saat melompat dari cat-tree.", "Supports supple joint cartilage in active indoor jumpers and aging senior cats."],
        ["08 · Gut Flora", "Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics", "L. paracasei, B. bifidum, dan B. longum pasca-pendinginan menjaga pencernaan stabil.", "Post-cooling probiotics plus prebiotics supporting firm stools during diet transitions."],
        ["09 · Litter-Box Odor", "60% Ekstrak Yucca Schidigera", "60% Yucca Schidigera", "Membantu mengikat amonia volatil pada feses sehingga kotak pasir di dalam rumah lebih segar.", "Helps bind volatile fecal ammonia for fresher indoor apartment litter boxes."]
      ],
      weights: [1.5, 2.5, 3.5, 4.5, 5.5, 7.0],
      packs: [
        { code: "70g Single-Serve Feline Trial Sachet", tagId: "Uji Kucing Pemilih", tagEn: "Picky-Cat Proof", nameId: "70g Sachet Uji Coba", nameEn: "70g Trial Sachet", descId: "Sekitar ~1 hari porsi kucing 4 kg. Uji respons kucing Anda sebelum membuka pouch 1,50 Kg.", descEn: "Roughly 1 full day of meals for a 4 kg cat. Test picky-cat approval before opening a full bag." },
        { code: "1.50 Kg Resealable NO AIR-HOLE Top-Zipper Pouch", tagId: "Favorit Kucing Indoor", tagEn: "Indoor Cat Staple", nameId: "1,50 Kg Top-Zipper Pouch", nameEn: "1.50 Kg Top-Zipper Pouch", descId: "Cukup ~20–24 hari untuk 1 kucing dewasa steril. Segel ritsleting NO AIR-HOLE mengunci aroma salmon.", descEn: "Lasts ~20–24 days for 1 indoor cat. NO AIR-HOLE top zipper keeps salmon & PREMIX aroma fresh." },
        { code: "15.00 Kg Multi-Cat / Cattery One-Way Air-Valve Sack", tagId: "Rumah Multi-Kucing & Cattery", tagEn: "Multi-Cat & Cattery", nameId: "15,00 Kg Cattery Valve Sack", nameEn: "15.00 Kg Cattery Valve Sack", descId: "Hemat untuk keluarga pemilik 3–8 ekor kucing, cattery, dan cat hotel dengan katup anti-lembap.", descEn: "High-value format for 3–8 cat households, catteries, and boarding hotels with a one-way degassing valve." }
      ]
    },

    softtear: {
      key: "softtear",
      route: "product__soft-dog-food-dazzle-tear-stain.html",
      catGroup: "dog_soft",
      species: "dog",
      isSoft: true,
      navLabel: "04 · Soft Dog — Tear Stains",
      packSlot: "pdp4_pack",
      cardSlot: "shop_card4",
      kickerId: "Soft Hand-Cook Gen-2 · Kelembapan ≤18% · Noda Air Mata",
      kickerEn: "2nd-Gen Soft Hand-Cook · ≤18% Moisture · Tear Stains",
      titleId: "DAZZLE Soft Dog Food — Tear Stains (Peptida Terhidrolisis, Dandelion & Asam Hialuronat)",
      titleEn: "DAZZLE Soft Dog Food — Tear Stains (Hydrolyzed Peptides, Western Dandelion & Hyaluronic Acid)",
      leadId: "Mengelap bulu wajah setiap hari sering belum cukup menghentikan noda merah karat pada Maltese, Bichon, Poodle putih, dan Pomeranian karena pemicu utamanya berasal dari reaksi alergi protein utuh (IgE) serta oksidasi zat besi-porfirin di air mata. Dipanggang perlahan pada suhu rendah hingga tekstur empuk ≤18% tanpa gula tambahan, DAZZLE Soft Tear Stains menggabungkan peptida hewani terhidrolisis Bebas Babi, ekstrak Dandelion Barat, Asam Hialuronat, L-Lysine, dan Omega-3 di dalam 4 pouch kedap @200g.",
      leadEn: "Wiping facial fur every morning often falls short of stopping rust-brown tear streaks on white Maltese, Bichons, Toy Poodles, and Pomeranians because the triggers originate internally from intact-protein IgE reactions and iron-porphyrin tear oxidation. Slow-baked to a pillowy ≤18% moisture bite with no added sugar, DAZZLE Soft Tear Stains unites Pork-Free low-molecular hydrolyzed peptides, Western Dandelion, Hyaluronic Acid, L-Lysine, and Omega-3 across 4 individually sealed 200g inner pouches.",
      me: 2950,
      defaultWt: 3.5,
      defaultFac: 1.5,
      ga: [
        { lblId: "Peptida Protein", lblEn: "Peptide Protein", val: "≥ 22.0%", sub: "26.8% Dry Matter" },
        { lblId: "Lemak & Omega-3", lblEn: "Fat & Omega-3",   val: "≥ 10.0%", sub: "12.2% Dry Matter" },
        { lblId: "Kelembapan Empuk", lblEn: "Tender Moisture", val: "≤ 18.0%", sub: "Glycerin Lock · No Sugar" },
        { lblId: "Serat / Abu",     lblEn: "Fiber / Ash",     val: "≤ 4.0 / 8.0%", sub: "Ca:P 1.29:1 (0.9/0.7)" },
        { lblId: "Est. Energi (ME)", lblEn: "Modeled ME",     val: "~2,950", sub: "kcal/kg (Mod. Atwater)" },
        { lblId: "Kemasan Dalam",   lblEn: "Inner Freshness", val: "200g × 4", sub: "4 Sealed Foil Packs" }
      ],
      sections: [
        {
          slot: "pdp4_s1",
          kickId: "Sains Porfirin & Fitoterapi 3-Jalur", kickEn: "Porphyrin Care via Dandelion, HA & L-Lysine",
          hId: "Merawat Kejernihan Area Mata dari Dalam: Ekstrak Dandelion Barat, Asam Hialuronat & Omega-3",
          hEn: "3-Pathway Internal Periocular Care: Western Dandelion, Hyaluronic Acid & Marine Omega-3",
          pId: "Noda cokelat kemerahan disebabkan oleh molekul pembawa zat besi (porfirin) dalam air mata berlebih yang teroksidasi cahaya matahari. Ekstrak Dandelion Barat (taraxasterol) menopang pembuangan metabolit normal lewat empedu-feses, sementara Asam Hialuronat, L-Lysine, dan Omega-3 menjaga kelembapan lapisan air mata (tear film) agar permukaan mata tetap nyaman.",
          pEn: "Reddish-brown streaks form when iron-bearing porphyrins in overflow tears oxidize under daylight. Western Dandelion extract supports normal hepatic-biliary clearance, while Hyaluronic Acid, L-Lysine, and marine Omega-3 nourish tear-film stability to soothe dry-eye reflex tearing."
        },
        {
          slot: "pdp4_s2",
          kickId: "Peptida Rendah IgE & Ramah Gigi Senior", kickEn: "Hydrolyzed Peptides & Gentle ≤18% Bite",
          hId: "Peptida Terhidrolisis Molekul Rendah & Tekstur Empuk ≤18% Tanpa Sirup Gula",
          hEn: "Low-Molecular Hydrolyzed Peptides & Zero-Sugar ≤18% Tenderness for Toy & Senior Jaws",
          pId: "Pemecahan protein hewani Bebas Babi secara enzimatik menjadi peptida kecil membantu mengurangi pelepasan histamin IgE yang sering mempersempit saluran pembuangan air mata (nasolakrimal). Dipanggang lembut tanpa gula tambahan menggunakan gliserin nabati kualitas pangan, kubus ini nyaman dikunyah anjing senior bergigi sensitif tanpa perlu direndam air.",
          pEn: "Enzymatically cleaving Pork-Free animal proteins into low-molecular peptides helps reduce IgE histamine swelling along narrow tear ducts. Slow-baked without added sugar using food-grade vegetable glycerin, the tender cubes chew comfortably for aging seniors and toy breeds alike."
        },
        {
          slot: "pdp4_s3",
          kickId: "Fleksibilitas Pakan Utama atau Topper 50:50", kickEn: "Complete Meal or 50:50 Functional Topper",
          hId: "Sajikan 100% Utuh atau Campur 50:50 di Atas Kibble Mikro 5mm",
          hEn: "Serve as a 100% Complete Diet or Blend 50:50 Over Small Breed 5mm Kibble",
          pId: "Dapat diberikan sebagai makanan utama lengkap setiap hari, maupun dicampur 50% kalori bersama DAZZLE Dog Small Breed 5mm untuk menggabungkan tekstur renyah pembersih gigi dengan nutrisi pencerah area mata—memperpanjang masa pakai 1 boks 800g hingga sekitar 22 hari untuk anjing 2,5 kg.",
          pEn: "Feed as a complete sole meal or mix 50:50 calorically over DAZZLE Small Breed 5mm kibble to combine dental crunch with targeted ocular care—extending one 800g box to roughly 22 days for a 2.5 kg dog."
        },
        {
          slot: "pdp4_s4",
          kickId: "4 × 200g Pouch Aluminium Kedap", kickEn: "4 × 200g Individually Sealed Inner Pouches",
          hId: "Tetap Empuk hingga Takaran Terakhir berkat 4 Pouch Dalam @200g NO AIR-HOLE",
          hEn: "Protected Freshness via Four Individually Sealed 200g Inner Foil Packs",
          pId: "Berbeda dari pakan lembut kantong besar 1 kg yang mudah mengering terkena angin AC atau lembap setelah dibuka, setiap boks 800g DAZZLE membagi isi ke dalam 4 pouch aluminium @200g tersegel independen (~2–4 hari pakai per pouch) sehingga pouch lainnya tetap tersegel segar.",
          pEn: "Unlike single 1 kg soft bags that dry out in AC rooms or absorb tropical humidity early, every 800g DAZZLE box divides into four independently heat-sealed 200g foil pouches so unopened portions stay fresh."
        }
      ],
      ingredients: [
        ["01 · Hypoallergenic Base", "Peptida Hewani Terhidrolisis", "Hydrolyzed Animal Peptides", "Protein Bebas Babi yang dipecah menjadi peptida kecil guna membantu menekan alergi IgE pemicu epifora.", "Pork-Free proteins cleaved into low-molecular peptides helping lower IgE triggers behind watery eyes."],
        ["02 · Hepatic Clearance", "Ekstrak Dandelion Barat", "Western Dandelion Extract", "Kaya taraxasterol & polifenol pendukung fungsi hati-empedu agar metabolit porfirin terbuang normal.", "Supplies taraxasterol and polyphenols supporting normal biliary clearance of porphyrin metabolites."],
        ["03 · Tear-Film Moisture", "Asam Hialuronat (Hyaluronic Acid)", "Bioavailable Hyaluronic Acid", "Menjaga kelembapan alami permukaan kornea untuk meredam iritasi mata kering reaktif.", "Helps nourish tear-film viscosity and calm dry-eye surface sensitivity."],
        ["04 · Mucosal Immunity", "L-Lysine & Kompleks PROTAM", "L-Lysine & Fermented PROTAM", "Asam amino esensial murni penopang ketahanan mukosa konjungtiva sekaligus rasa gurih alami.", "Fermentation-derived L-Lysine supporting periocular mucosal defense and natural savory taste."],
        ["05 · White-Coat Luster", "Omega-3 Laut (EPA & DHA)", "Marine Omega-3 (EPA & DHA)", "Menenangkan kemerahan lipatan kulit bawah mata dan menutrisi kilau bulu putih.", "Calms damp facial-fold sensitivity while nourishing bright, lustrous coat quality."],
        ["06 · Zero-Sugar Lock", "Gliserin Nabati Kualitas Pangan", "Food-Grade Vegetable Glycerin", "Mengunci kelembapan empuk ≤18% secara stabil tanpa sirup gula maupun propilen glikol.", "Stabilizes pillowy ≤18% tenderness without added sucrose, corn syrup, or propylene glycol."],
        ["07 · Toy-Breed Kneecaps", "Boswellia Serrata (AKBA) + MSM", "Boswellia Serrata + MSM", "Perlindungan sendi lutut patella harian bagi Maltese, Bichon, Toy Poodle, dan Pomeranian.", "Integrated daily cartilage and ligament care for delicate toy-breed kneecaps."],
        ["08 · Gut Balance", "Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics", "Mendukung keseimbangan imun pencernaan (GALT) serta konsistensi feses padat.", "Supports gut-associated immune balance and clean, well-formed indoor stools."],
        ["09 · Odor & Stability", "Yucca 60% & Tokoferol Alami", "60% Yucca & Mixed Tocopherols", "Mengikat amonia feses di dalam ruangan dan melindungi lipid secara alami tanpa BHA/BHT.", "Binds indoor fecal ammonia and preserves lipids naturally with Vitamin E tocopherols."]
      ],
      weights: [1.5, 2.5, 3.5, 4.5, 6.0, 8.5],
      packs: [
        { code: "40g Single-Serve Soft Tear Stains Trial Pack", tagId: "Uji Tekstur Empuk", tagEn: "Soft Bite Trial", nameId: "40g Soft Trial Sachet", nameEn: "40g Soft Trial Sachet", descId: "Uji langsung respons anjing pemilih atau anjing senior mengunyah kubus lembut ≤18% ini.", descEn: "Let picky toy dogs or fragile-toothed seniors test the tender ≤18% bite at home first." },
        { code: "800g Box (4 × 200g Individually Sealed Inner Pouches)", tagId: "Boks Utama 4 Pouch", tagEn: "4×200g Sealed Box", nameId: "800g Box (200g × 4)", nameEn: "800g Box (200g × 4)", descId: "4 pouch kedap @200g menjaga kesegaran tekstur empuk di iklim tropis untuk program harian.", descEn: "Four hermetic 200g foil packs preserve softness in tropical humidity for daily ocular care." },
        { code: "50:50 Ocular Bundle (Soft Tear Stains 800g + Small Breed 5mm 1.50 Kg)", tagId: "Paket Kombinasi 50:50", tagEn: "50:50 Topper Pairing", nameId: "Combo 800g Soft + 1,5 Kg 5mm", nameEn: "Combo 800g Soft + 1.5 Kg 5mm", descId: "Pasangan favorit pemilik Maltese/Bichon/Poodle: kibble mikro 5mm + topper lembut noda air mata.", descEn: "Popular Maltese/Bichon/Poodle pairing: crisp 5mm micro-kibble topped with ocular soft cubes." }
      ]
    },

    softbronchi: {
      key: "softbronchi",
      route: "product__soft-dog-food-lamb-rice-all-life-stages.html",
      catGroup: "dog_soft",
      species: "dog",
      isSoft: true,
      navLabel: "05 · Soft Dog — Bronchi",
      packSlot: "pdp5_pack",
      cardSlot: "shop_card5",
      kickerId: "Soft Hand-Cook Gen-2 · Kelembapan ≤18% · Saluran Napas",
      kickerEn: "2nd-Gen Soft Hand-Cook · ≤18% Moisture · Airway Care",
      titleId: "DAZZLE Soft Dog Food — Bronchi (Luteolin Buah Pir Korea, Vit-U Kubis & Domba Terhidrolisis)",
      titleEn: "DAZZLE Soft Dog Food — Bronchi (Korean Pear Luteolin, Cabbage Vit-U & Hydrolyzed Lamb)",
      leadId: "Anjing ras toy dan anjing senior (Pomeranian, Yorkshire Terrier, Chihuahua, Pug, Toy Poodle) sering terbatuk saat bersemangat, tidur di kamar ber-AC dingin, atau tersedak serbuk remah kibble kering yang keras. Dipanggang lambat menjadi kubus kohesif lembut ≤18% yang minim debu remah dan tanpa gula tambahan, DAZZLE Soft Bronchi memadukan sari Buah Pir Korea (kaya flavon Luteolin), Kubis segar (Vitamin U), peptida domba terhidrolisis Bebas Babi, serta Boswellia + MSM dalam 4 pouch kedap @200g.",
      leadEn: "Toy breeds and aging dogs (Pomeranians, Yorkshire Terriers, Chihuahuas, Pugs, Toy Poodles) often experience honking tracheal coughs when excited, resting in dry air-conditioned rooms, or inhaling brittle crumbs from hard dry kibble. Slow-baked into cohesive, low-dust ≤18%-moisture cubes with no added sugar, DAZZLE Soft Bronchi unites Korean Pear flavone Luteolin, fresh Cabbage Vitamin U, Pork-Free hydrolyzed lamb peptides, and Boswellia + MSM across 4 sealed 200g inner pouches.",
      me: 2950,
      defaultWt: 3.2,
      defaultFac: 1.45,
      ga: [
        { lblId: "Peptida Domba", lblEn: "Lamb Peptides", val: "≥ 22.0%", sub: "26.8% Dry Matter" },
        { lblId: "Lemak Terukur", lblEn: "Balanced Fat",  val: "≥ 10.0%", sub: "12.2% DM (Lean Chest)" },
        { lblId: "Tekstur Minim Debu", lblEn: "Low-Dust Bite", val: "≤ 18.0%", sub: "Glycerin Lock · No Sugar" },
        { lblId: "Serat / Abu",   lblEn: "Fiber / Ash",   val: "≤ 4.0 / 8.0%", sub: "Ca:P 1.29:1 (0.9/0.7)" },
        { lblId: "Est. Energi (ME)", lblEn: "Modeled ME", val: "~2,950", sub: "kcal/kg (Mod. Atwater)" },
        { lblId: "Fitonutrien Aktif", lblEn: "Botanicals", val: "Luteolin", sub: "Korean Pear + Vit-U" }
      ],
      sections: [
        {
          slot: "pdp5_s1",
          kickId: "Fitonutrien Pernapasan Tradisional Korea", kickEn: "Korean Pear Luteolin & Cabbage Vitamin-U",
          hId: "Ketenangan Mukosa Saluran Napas: Flavon Luteolin Buah Pir Korea & Vitamin U Kubis Segar",
          hEn: "Soothing Airway & Pharyngeal Mucosa: Korean Pear Luteolin + Fresh Cabbage Vitamin-U",
          pId: "Dalam ilmu gizi Korea, sari Buah Pir Korea (Pyrus pyrifolia) dikenal kaya polifenol dan flavon Luteolin yang merawat kelembapan serta ketenangan selaput lendir tenggorokan dan bronkus. Dipadukan ekstrak Kubis segar penyuplai Vitamin U (S-methylmethionine) untuk melindungi epitel faring sekaligus menenangkan lambung anjing senior yang kerap menelan udara saat terengah-engah.",
          pEn: "In Korean food science, Korean Pear (Pyrus pyrifolia) is prized for natural polyphenols and the flavone Luteolin supporting bronchial mucosal moisture and calm. Paired with fresh Cabbage supplying Vitamin U (S-methylmethionine), it nurtures both pharyngeal lining comfort and gastric mucosal integrity."
        },
        {
          slot: "pdp5_s2",
          kickId: "Kubus Kohesif Minim Remah & Tanpa Gula", kickEn: "Low-Dust ≤18% Slow Baking & Lean Weight",
          hId: "Mengurangi Risiko Tersedak Remah Kering & Menjaga Berat Rongga Dada Tetap Ideal (~2.950 kkal/kg)",
          hEn: "Minimizing Inhaled Dry Crumbs at Mealtime While Supporting Lean Thoracic Weight",
          pId: "Saat makan terburu-buru, serpihan kering dari pelet keras mudah terhirup ke faring dan memicu batuk beruntun. Kubus lembut ≤18% DAZZLE tidak mudah hancur berdebu sehingga proses menelan lebih tenang—sementara kepadatan kalori moderat tanpa gula tambahan membantu menjaga berat badan tetap ramping agar lemak dada tidak menekan batang tenggorok (trakea).",
          pEn: "Eager eaters often aspirate dry dust from hard pellets, triggering coughing fits at the bowl. DAZZLE's cohesive ≤18% cubes compress cleanly without airborne crumbs, while moderate zero-sugar energy density (~2,950 kcal/kg) helps keep chest weight lean for easier breathing."
        },
        {
          slot: "pdp5_s3",
          kickId: "Domba Terhidrolisis & Struktur Tulang Rawan", kickEn: "Hydrolyzed Lamb Peptides & Cartilage Matrix",
          hId: "Peptida Domba Rendah IgE Bersama Boswellia Serrata (AKBA) + Sulfur Organik MSM",
          hEn: "Low-kDa Hydrolyzed Lamb Peptides Paired with Boswellia AKBA & MSM Cartilage Precursors",
          pId: "Basis domba dan protein hewani Bebas Babi yang dihidrolisis menjadi molekul rendah membantu menekan pembengkakan histamin pada mukosa sensitif, sedangkan Boswellia serrata dan MSM menyumbangkan prekursor glikosaminoglikan penyusun jaringan tulang rawan di seluruh tubuh anjing senior.",
          pEn: "Pork-Free hydrolyzed lamb peptides help lower dietary histamine congestion along sensitive airways, while integrated Boswellia serrata and organic sulfur MSM supply structural precursors supporting connective cartilage tissues."
        },
        {
          slot: "pdp5_s4",
          kickId: "4 × 200g Pouch Kedap & Udara Kamar Bersih", kickEn: "4×200g Sealed Packs & Clean Indoor Air",
          hId: "4 Pouch Aluminium @200g Tersegel Rapat + Yucca 60% Penjaga Udara Kamar Tetap Segar",
          hEn: "Four Sealed 200g Foil Pouches + 60% Yucca Keeping Bedroom Air Free of Ammonia",
          pId: "Uap gas amonia dari kotoran di dalam kamar tertutup dapat mengiritasi saluran napas anjing sensitif. Kombinasi daya cerna tinggi, Sinbiotik 3 Galur, dan Yucca 60% membantu menjaga udara ruangan tetap segar, sementara 4 pouch kedap @200g memastikan setiap sajian tetap empuk.",
          pEn: "Volatile ammonia rising from indoor waste pads can irritate delicate airways. High peptide digestibility, 3-Strain Synbiotics, and 60% Yucca keep indoor air cleaner, while four sealed 200g inner pouches preserve tenderness."
        }
      ],
      ingredients: [
        ["01 · Airway Flavonoid", "Ekstrak Buah Pir Korea (Luteolin)", "Korean Pear Extract (Luteolin)", "Kaya flavon Luteolin alami untuk merawat kelembapan dan ketenangan mukosa trakea-bronkus.", "Supplies natural flavone Luteolin and polyphenols soothing delicate airway mucosa."],
        ["02 · Mucosal Shield", "Kubis Segar (Vitamin U)", "Fresh Cabbage (Vitamin U)", "Mengandung S-methylmethionine penopang integritas lapisan mukosa tenggorokan dan lambung.", "Delivers S-methylmethionine supporting protective pharyngeal and gastric epithelium."],
        ["03 · Low-kDa Lamb", "Peptida Domba Terhidrolisis", "Hydrolyzed Lamb Peptides", "Protein Bebas Babi berberat molekul rendah yang mudah diserap dan ramah alergi IgE.", "Pork-Free low-molecular lamb peptides gentle on mucosal histamine reactivity."],
        ["04 · Cartilage Matrix", "Boswellia Serrata (AKBA) + MSM", "Boswellia Serrata + MSM", "Mendukung kesehatan sendi lutut sekaligus suplai sulfur pembentuk jaringan tulang rawan.", "Supports articular joint comfort and connective cartilage glycosaminoglycans."],
        ["05 · Savory Immunity", "PROTAM Fermentasi & L-Lysine", "Fermented PROTAM & L-Lysine", "Asam amino bebas penopang pertahanan mukosa pernapasan dan kelezatan umami rendah garam.", "Free L-amino acids supporting respiratory mucosal resilience and low-sodium palatability."],
        ["06 · Tissue Comfort", "Omega-3 Laut (EPA & DHA)", "Marine Omega-3 (EPA & DHA)", "Asam lemak laut esensial untuk keseimbangan jaringan lunak serta kelembutan kulit dan bulu.", "Essential marine lipids supporting balanced tissue comfort and supple coat shine."],
        ["07 · Low-Dust Bite", "Gliserin Nabati Pangan (Tanpa Gula)", "Food-Grade Vegetable Glycerin", "Mengunci tekstur kohesif ≤18% tanpa serbuk remah pengiritasi tenggorokan dan tanpa gula.", "Maintains cohesive, low-dust ≤18% softness without throat-irritating crumbs or added sugar."],
        ["08 · Gut-Immune Axis", "Sinbiotik Generasi ke-3 (3 Galur)", "3rd-Gen Triple Synbiotics", "L. paracasei, B. bifidum, dan B. longum mendukung keseimbangan imun mukosa sistemik.", "Post-cooling triple probiotics supporting gut-mucosal immune harmony."],
        ["09 · Clean Room Air", "Yucca 60% & Tokoferol Vitamin E", "60% Yucca & Natural Tocopherols", "Menekan uap gas amonia feses di kamar ber-AC agar udara napas anjing tetap bersih.", "Curbs volatile indoor fecal ammonia so bedroom air stays gentle on sensitive airways."]
      ],
      weights: [1.5, 2.5, 3.5, 5.0, 7.5, 10.0],
      packs: [
        { code: "40g Single-Serve Soft Bronchi Trial Pack", tagId: "Uji Kunyah Tenang", tagEn: "Calm Swallow Trial", nameId: "40g Soft Trial Sachet", nameEn: "40g Soft Trial Sachet", descId: "Amati langsung betapa tenangnya anjing Pomeranian/Yorkie/Senior Anda mengunyah kubus minim debu ini.", descEn: "See how calmly your Pomeranian, Yorkie, Pug, or Senior dog chews these low-dust tender cubes." },
        { code: "800g Box (4 × 200g Individually Sealed Inner Pouches)", tagId: "Boks Utama 4 Pouch", tagEn: "4×200g Sealed Box", nameId: "800g Box (200g × 4)", nameEn: "800g Box (200g × 4)", descId: "4 pouch aluminium @200g menjaga kelembapan ≤18% tidak mengeras di kamar ber-AC.", descEn: "Four sealed 200g foil pouches keep ≤18% tenderness fresh in air-conditioned homes." },
        { code: "Dual Soft Toy-Breed Care (Soft Bronchi 800g + Soft Tear Stains 800g)", tagId: "Paket Ganda Senior & Toy", tagEn: "Dual Soft Care Pair", nameId: "Combo Bronchi + Tear Stains", nameEn: "Combo Bronchi + Tear Stains", descId: "Pilihan favorit pemilik ras toy & anjing senior untuk perawatan saluran napas sekaligus area mata.", descEn: "Popular pairing for toy and senior dogs needing both gentle airway comfort and ocular care." }
      ]
    }
  };

  var PRODUCT_LIST = [PRODUCTS.small5mm, PRODUCTS.all7mm, PRODUCTS.catflutd, PRODUCTS.softtear, PRODUCTS.softbronchi];

  function initialShopFilter(route) {
    if (route.indexOf("for-cats") !== -1) return "cat_dry";
    if (route.indexOf("soft-food") !== -1) return "dog_soft";
    if (route.indexOf("dry-food__for-dogs") !== -1) return "dog_dry";
    if (route.indexOf("dry-food") !== -1) return "all_dry";
    if (route.indexOf("for-dogs") !== -1) return "all_dog";
    return "all";
  }

  var shopFilter = "";

  function renderCatalog(mount, route) {
    var D = window.DZC, tx = D.tx;
    if (!shopFilter) shopFilter = initialShopFilter(route);

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Katalog Resmi DAZZLE Indonesia", "Official DAZZLE Product Lineup") + '</span>' +
          '<h1 class="dz-h1">' + tx("Lima Formula Fungsional Ruang Bersih Korea untuk Anjing dan Kucing", "Five Cleanroom Korean Functional Formulas for Dogs and Cats") + '</h1>' +
          '<p class="dz-lead">' + tx("Seluruh formula dirancang Bebas Babi, diawetkan secara alami dengan tokoferol Vitamin E, serta dikemas menggunakan teknologi penghalang kelembapan tropis NO AIR-HOLE—mulai dari sachet uji coba 70g/40g hingga kemasan rumah tangga dan sak 15,00 Kg.", "Every recipe is formulated Pork-Free, naturally preserved with Vitamin E tocopherols, and sealed inside tropical NO AIR-HOLE barrier packaging—spanning 70g/40g single-meal trial packs, household pouches, and 15.00 Kg air-valve sacks.") + '</p>' +
          s3OrigCopyHtml("shop.html") +
          '<div class="dz-btns">' +
            '<a class="dz-btn dz-btn-dark" href="#shop-list">' + tx("Pilih Produk", "Browse Formulas") + '</a>' +
            '<a class="dz-btn dz-btn-line" href="./brochure.html">' + tx("Buka Brosur Cetak", "Printable Brochure") + '</a>' +
          '</div>' +
        '</div>' +
        s3Fig("shop_hero", "DAZZLE 5 Functional Formulas") +
      '</div></div></section>' +

      '<section id="shop-list" class="dz-sec is-alt"><div class="dz-wrap">' +
        '<div class="dz-tabs">' +
          '<button type="button" class="dz-tab" data-sf="all">' + tx("Semua Produk (5)", "All Formulas (5)") + '</button>' +
          '<button type="button" class="dz-tab" data-sf="dog_dry">' + tx("Anjing Kibble Kering (2)", "Dog Dry Kibble (2)") + '</button>' +
          '<button type="button" class="dz-tab" data-sf="cat_dry">' + tx("Kucing FLUTD (1)", "Cat FLUTD (1)") + '</button>' +
          '<button type="button" class="dz-tab" data-sf="dog_soft">' + tx("Anjing Soft ≤18% (2)", "Dog Soft ≤18% (2)") + '</button>' +
          '<button type="button" class="dz-tab" data-sf="all_dog">' + tx("Semua Anjing (4)", "All Dog Formulas (4)") + '</button>' +
        '</div>' +
        '<div class="dz-grid-3" id="shop-cards-mount"></div>' +
      '</div></section>' +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Rekayasa Ukuran &amp; Tekstur Butiran", "Kibble &amp; Soft-Cube Geometry") + '</span>' +
        '<h2 class="dz-h2">' + tx("Empat Geometri Presisi Sesuai Anatomi Rahang &amp; Cara Makan", "Four Distinct Bite Geometries Matched to Jaw &amp; Tongue Mechanics") + '</h2>' +
        '<div class="dz-grid-4" style="margin-top:32px;">' +
          '<div class="dz-card"><div>' + (S3_ASSETS.shop_kib_5mm ? '<div class="dz-card-media"><img src="' + S3_ASSETS.shop_kib_5mm + '" data-dz-zoom="' + S3_ASSETS.shop_kib_5mm + '" alt="5mm Micro Kibble" loading="lazy"></div>' : '') + '<h3 class="dz-h3">5.0 mm Micro Disc</h3><p class="dz-p" style="font-size:14.2px;">' + tx("Bidang kontak enzim +40% lebih luas untuk anjing ras kecil &lt;10 kg dan puppy lepas sapih.", "Exposes +40% enzyme surface ratio for toy breeds &lt;10 kg and weaning puppies.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (S3_ASSETS.shop_kib_7mm ? '<div class="dz-card-media"><img src="' + S3_ASSETS.shop_kib_7mm + '" data-dz-zoom="' + S3_ASSETS.shop_kib_7mm + '" alt="7mm Dental Matrix" loading="lazy"></div>' : '') + '<h3 class="dz-h3">7.0 mm Dental Matrix</h3><p class="dz-p" style="font-size:14.2px;">' + tx("Struktur berpori pemicu kunyahan geraham penyapu plak lunak bersama Propolis lebah.", "Aerated crunch encouraging molar chewing and soft-plaque wiping alongside Bee Propolis.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (S3_ASSETS.shop_kib_cat ? '<div class="dz-card-media"><img src="' + S3_ASSETS.shop_kib_cat + '" data-dz-zoom="' + S3_ASSETS.shop_kib_cat + '" alt="3-Lobe Feline Triangle" loading="lazy"></div>' : '') + '<h3 class="dz-h3">3-Lobe Feline Triangle</h3><p class="dz-p" style="font-size:14.2px;">' + tx("Mudah diangkat lidah kucing Persia berwajah datar maupun kucing domestik tanpa menggelinding.", "Tactile 3-lobe edges assist tongue pickup for flat-faced Persians and shorthair cats.") + '</p></div></div>' +
          '<div class="dz-card"><div>' + (S3_ASSETS.shop_kib_soft ? '<div class="dz-card-media"><img src="' + S3_ASSETS.shop_kib_soft + '" data-dz-zoom="' + S3_ASSETS.shop_kib_soft + '" alt="18% Soft Hand-Cook Cube" loading="lazy"></div>' : '') + '<h3 class="dz-h3">≤18% Soft Cube</h3><p class="dz-p" style="font-size:14.2px;">' + tx("Dipanggang lembut tanpa gula; minim serbuk debu dan ramah bagi gigi anjing senior.", "Zero-sugar slow-baked tender cubes; low dust and effortless on fragile senior teeth.") + '</p></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap"><div class="dz-split">' +
        s3Fig("shop_transition", "7-Day Gradual Microbiome Transition") +
        '<div>' +
          '<span class="dz-kicker">' + tx("Panduan Transisi Pakan 7 Hari", "7-Day Gentle Gut Transition") + '</span>' +
          '<h2 class="dz-h2">' + tx("Cara Beralih ke DAZZLE dengan Nyaman bagi Mikrobioma Usus", "Switching Smoothly to DAZZLE Over Seven Days") + '</h2>' +
          '<p class="dz-p">' + tx("Enzim pencernaan dan bakteri baik usus membutuhkan waktu sekitar satu minggu untuk beradaptasi dengan kepadatan protein bersih dan Sinbiotik DAZZLE:", "Digestive enzymes and gut microbiota adapt best over a calm seven-day blending schedule:") + '</p>' +
          '<ul class="dz-list">' +
            '<li><strong>' + tx("Hari 1 – 2:", "Days 1 – 2:") + '</strong> 25% DAZZLE + 75% ' + tx("pakan lama", "previous food") + '</li>' +
            '<li><strong>' + tx("Hari 3 – 4:", "Days 3 – 4:") + '</strong> 50% DAZZLE + 50% ' + tx("pakan lama", "previous food") + '</li>' +
            '<li><strong>' + tx("Hari 5 – 6:", "Days 5 – 6:") + '</strong> 75% DAZZLE + 25% ' + tx("pakan lama", "previous food") + '</li>' +
            '<li><strong>' + tx("Hari 7+:", "Day 7 Onward:") + '</strong> 100% DAZZLE</li>' +
          '</ul>' +
        '</div>' +
      '</div></div></section>';

    function drawShopCards() {
      var list = PRODUCT_LIST.filter(function (p) {
        if (shopFilter === "all") return true;
        if (shopFilter === "all_dry") return !p.isSoft;
        if (shopFilter === "all_dog") return p.species === "dog";
        return p.catGroup === shopFilter;
      });
      document.querySelectorAll("[data-sf]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-sf") === shopFilter); });
      var box = document.getElementById("shop-cards-mount");
      if (!box) return;
      box.innerHTML = list.map(function (p) {
        var imgSrc = S3_ASSETS[p.cardSlot] || S3_ASSETS[p.packSlot] || "";
        var pngCls = (imgSrc.toLowerCase().indexOf(".png") !== -1) ? ' class="is-png"' : '';
        var media  = imgSrc ? '<div class="dz-card-media"><img' + pngCls + ' src="' + imgSrc + '" data-dz-zoom="' + imgSrc + '" alt="' + tx(p.titleId, p.titleEn) + '" loading="lazy"></div>' : '';
        var formats = p.isSoft ? "40g · 800g (200g×4)" : "70g · 1.50 Kg · 15.00 Kg";
        return (
          '<article class="dz-card">' +
            '<div>' +
              media +
              '<span class="dz-kicker">' + tx(p.kickerId, p.kickerEn) + '</span>' +
              '<h3 class="dz-h3">' + tx(p.titleId, p.titleEn) + '</h3>' +
              '<p class="dz-p" style="font-size:14.5px;">' + tx(p.leadId, p.leadEn) + '</p>' +
              '<p style="font-family:var(--dz-mono);font-size:12.5px;color:#6B7280;margin:14px 0 0;">' + p.ga[0].val + ' CP · ' + p.ga[1].val + ' Fat · ~' + p.me + ' kcal/kg<br>' + formats + '</p>' +
            '</div>' +
            '<div class="dz-btns" style="margin-top:20px;"><a class="dz-btn dz-btn-dark" style="width:100%;" href="./' + p.route + '">' + tx("Buka Spesifikasi Lengkap", "Open Full Dossier") + '</a></div>' +
          '</article>'
        );
      }).join("");
      D.bindZoom(box);
    }

    mount.querySelectorAll("[data-sf]").forEach(function (b) {
      b.addEventListener("click", function () { shopFilter = b.getAttribute("data-sf"); drawShopCards(); });
    });
    drawShopCards();
  }

  function renderBrochure(mount) {
    var D = window.DZC, tx = D.tx;
    var rows = PRODUCT_LIST.map(function (p) {
      var fmt = p.isSoft ? "40g / 800g (200g×4)" : "70g / 1.50 Kg / 15.00 Kg";
      return '<tr><td><strong><a href="./' + p.route + '" style="color:#111827;text-decoration:none;">' + p.navLabel + '</a></strong></td><td class="dz-num">' + p.ga[0].val + ' (' + p.ga[0].sub.split(" ")[0] + ')</td><td class="dz-num">' + p.ga[1].val + '</td><td class="dz-num">' + p.ga[3].val + '</td><td class="dz-num">~' + p.me + ' kcal/kg</td><td>' + fmt + '</td></tr>';
    }).join("");

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap"><div class="dz-split">' +
        '<div>' +
          '<span class="dz-kicker">' + tx("Ringkasan Teknis &amp; Brosur Cetak A4", "Printable Nutrition Compendium") + '</span>' +
          '<h1 class="dz-h1">' + tx("Kompendium Spesifikasi 5 Formula DAZZLE Indonesia", "DAZZLE Indonesia 5-Formula Nutritional Specification Sheet") + '</h1>' +
          '<p class="dz-lead">' + tx("Dokumen ringkas bagi pemilik hewan, dokter hewan, groomer, dan mitra pet shop untuk memeriksa perbandingan analisis terjamin, Bahan Kering (DM), kepadatan energi metabolik, serta kontak resmi PT. SISTAR Indonesia.", "Concise technical reference for pet parents, veterinarians, groomers, and retail partners summarizing Guaranteed Analysis, Dry Matter (DM) conversions, modeled energy density, and official PT. SISTAR Indonesia contact channels.") + '</p>' +
          '<div class="dz-btns dz-no-print">' +
            '<button type="button" class="dz-btn dz-btn-dark" id="dz-print-btn">' + tx("Cetak / Simpan sebagai PDF", "Print / Save as PDF") + '</button>' +
            '<a class="dz-btn dz-btn-line" href="./shop.html">' + tx("Kembali ke Katalog", "Back to Catalog") + '</a>' +
          '</div>' +
        '</div>' +
        s3Fig("brochure_hero", "DAZZLE Technical Brochure") +
      '</div></div></section>' +

      '<section class="dz-sec is-alt"><div class="dz-wrap">' +
        '<h2 class="dz-h2">' + tx("Tabel Master Analisis Nutrisi &amp; Format Kemasan", "Master Nutritional &amp; Packaging Matrix") + '</h2>' +
        '<p class="dz-p">' + tx("Nilai Bahan Kering (DM) dan energi metabolik (ME) dimodelkan melalui persamaan Modified Atwater dari spesifikasi terjamin.", "Dry Matter (DM) and Metabolizable Energy (ME) figures are modeled via Modified Atwater from guaranteed analysis specifications.") + '</p>' +
        '<div class="dz-table-box" style="margin-top:22px;"><table class="dz-table">' +
          '<thead><tr><th>Formula</th><th>Protein (As-Fed / DM)</th><th>Fat</th><th>Ca : P / pH</th><th>Modeled ME</th><th>' + tx("Kemasan NO AIR-HOLE", "NO AIR-HOLE Formats") + '</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table></div>' +
        '<div class="dz-grid-3" style="margin-top:32px;">' +
          '<div class="dz-stat-card"><small>' + tx("Fasilitas Manufaktur", "Manufacturing") + '</small><strong>HACCP Korea</strong><span>' + tx("Jalur ruang bersih tertutup &amp; COA bulanan", "Closed-loop cleanroom &amp; monthly accredited COA") + '</span></div>' +
          '<div class="dz-stat-card"><small>' + tx("Standar Bahan Baku", "Ingredient Standard") + '</small><strong>Pork-Free</strong><span>' + tx("Target 0% VBN, tanpa BHA/BHT, tanpa gula tambahan", "0% VBN freshness target, no BHA/BHT, no added sugar") + '</span></div>' +
          '<div class="dz-stat-card"><small>' + tx("Importir Resmi Indonesia", "Indonesia Principal") + '</small><strong>PT. SISTAR</strong><span>' + D.cfg.address + ' · WA ' + D.cfg.waMainDisplay + '</span></div>' +
        '</div>' +
      '</div></section>';

    var pBtn = document.getElementById("dz-print-btn");
    if (pBtn) pBtn.addEventListener("click", function () { window.print(); });
  }

  function resolvePdpObject(route) {
    if (route.indexOf("small-breed") !== -1) return PRODUCTS.small5mm;
    if (route.indexOf("dazzle-lamb-rice-dog") !== -1) return PRODUCTS.all7mm;
    if (route.indexOf("cat") !== -1) return PRODUCTS.catflutd;
    if (route.indexOf("tear-stain") !== -1) return PRODUCTS.softtear;
    if (route.indexOf("bronchi") !== -1 || route.indexOf("soft-dog-food-lamb-rice") !== -1) return PRODUCTS.softbronchi;
    return null;
  }

  var pdpCalcState = { wt: 0, cnt: 1, fac: 0, mode: "sole", packIdx: 1 };

  function renderPdp(mount, p) {
    var D = window.DZC, tx = D.tx;
    if (!pdpCalcState.wt || pdpCalcState.key !== p.key) {
      pdpCalcState.key = p.key;
      pdpCalcState.wt  = p.defaultWt;
      pdpCalcState.cnt = (p.species === "cat") ? 2 : 1;
      pdpCalcState.fac = p.defaultFac;
      pdpCalcState.mode = "sole";
      pdpCalcState.packIdx = 1;
    }

    var switcherHtml = '<nav class="dz-pdp-nav" aria-label="Product Switcher">' +
      PRODUCT_LIST.map(function (item) {
        return '<a href="./' + item.route + '"' + (item.key === p.key ? ' class="is-current"' : '') + '>' + item.navLabel + '</a>';
      }).join("") +
    '</nav>';

    var gaHtml = '<div class="dz-ga-grid">' + p.ga.map(function (g) {
      return '<div class="dz-ga-box"><small>' + tx(g.lblId, g.lblEn) + '</small><strong>' + g.val + '</strong><span>' + g.sub + '</span></div>';
    }).join("") + '</div>';

    var secsHtml = p.sections.map(function (s, idx) {
      var altCls = (idx % 2 === 0) ? " is-alt" : "";
      var textCol =
        '<div>' +
          '<span class="dz-kicker">' + tx(s.kickId, s.kickEn) + '</span>' +
          '<h2 class="dz-h2">' + tx(s.hId, s.hEn) + '</h2>' +
          '<p class="dz-p">' + tx(s.pId, s.pEn) + '</p>' +
        '</div>';
      var imgCol = s3Fig(s.slot, tx(s.hId, s.hEn));
      return '<section class="dz-sec' + altCls + '"><div class="dz-wrap"><div class="dz-split">' + ((idx % 2 === 0) ? (imgCol + textCol) : (textCol + imgCol)) + '</div></div></section>';
    }).join("");

    var ingHtml = p.ingredients.map(function (ig) {
      return '<div class="dz-ing-item"><small>' + ig[0] + '</small><h3>' + tx(ig[1], ig[2]) + '</h3><p>' + tx(ig[3], ig[4]) + '</p></div>';
    }).join("");

    var tblHead = p.isSoft
      ? '<tr><th>' + tx("Berat Badan", "Body Weight") + '</th><th>RER</th><th>' + tx("100% Soft Harian", "100% Sole Soft") + '</th><th>' + tx("Senior / Ramping", "Senior / Lean") + '</th><th>' + tx("Mode Topper 50:50 (Soft + Dry 5mm)", "50:50 Mix (Soft + Dry 5mm)") + '</th><th>' + tx("Durasi Boks 800g (100% / Topper)", "800g Box (Sole / Topper)") + '</th></tr>'
      : '<tr><th>' + tx("Berat Badan", "Body Weight") + '</th><th>RER</th><th>' + (p.species === "cat" ? tx("Kitten (2,2×)", "Kitten (2.2×)") : tx("Puppy / Muda (2,0×)", "Puppy / Young (2.0×)")) + '</th><th>' + tx("Dewasa Normal", "Normal Adult") + '</th><th>' + tx("Senior / Steril", "Senior / Neutered") + '</th><th>' + tx("Durasi Pouch 1,50 Kg", "1.50 Kg Pouch Days") + '</th></tr>';

    var tblRows = p.weights.map(function (w) {
      var rer = 70.0 * Math.pow(w, 0.75);
      if (p.isSoft) {
        var gSole = Math.round((rer * p.defaultFac) / (p.me / 1000.0));
        var gSen  = Math.round((rer * 1.2) / (p.me / 1000.0));
        var gTopS = Math.round((rer * p.defaultFac * 0.5) / (p.me / 1000.0));
        var gTopD = Math.round((rer * p.defaultFac * 0.5) / (3428.0 / 1000.0));
        return '<tr><td><strong>' + w.toFixed(1) + ' Kg</strong></td><td class="dz-num">~' + Math.round(rer) + ' kcal</td><td class="dz-num">~' + gSole + ' g</td><td>~' + gSen + ' g</td><td class="dz-num">~' + gTopS + 'g Soft + ~' + gTopD + 'g Dry</td><td>~' + (800.0/gSole).toFixed(1) + ' / ~' + (800.0/gTopS).toFixed(1) + ' ' + tx("hari", "days") + '</td></tr>';
      } else {
        var gYng = Math.round((rer * (p.species === "cat" ? 2.2 : 2.0)) / (p.me / 1000.0));
        var gAdl = Math.round((rer * p.defaultFac) / (p.me / 1000.0));
        var gFit = Math.round((rer * (p.species === "cat" ? 1.0 : 1.25)) / (p.me / 1000.0));
        return '<tr><td><strong>' + w.toFixed(1) + ' Kg</strong></td><td class="dz-num">~' + Math.round(rer) + ' kcal</td><td>~' + gYng + ' g</td><td class="dz-num">~' + gAdl + ' g</td><td>~' + gFit + ' g</td><td>~' + (1500.0/gAdl).toFixed(1) + ' ' + tx("hari", "days") + '</td></tr>';
      }
    }).join("");

    var krArr = KR_SHEETS[p.key] || [];
    var krSectionHtml = krArr.length ? (
      '<section class="dz-sec"><div class="dz-wrap">' +
        '<div style="max-width:880px;margin:0 auto;">' +
          '<span class="dz-kicker">' + tx("Lembar Informasi Resmi Pasar Domestik Korea", "Official Korean Domestic Product Specification Sheets") + '</span>' +
          '<h2 class="dz-h2">' + tx("Infografis Detail Asli Korea (Ukuran Penuh)", "Full-Resolution Korean Product Detail Sheets") + '</h2>' +
          '<p class="dz-p">' + tx("Ditampilkan dalam ukuran asli agar setiap diagram bahan dan tabel spesifikasi dari edisi Korea dapat diperiksa dengan jelas.", "Presented at full natural width so every ingredient diagram and specification chart from the South Korean release can be inspected clearly.") + '</p>' +
        '</div>' +
        '<div class="dz-kr-sheet-stack">' +
          krArr.map(function (u, i) { return '<img src="' + u + '" data-dz-zoom="' + u + '" alt="' + p.navLabel + ' Korean Official Detail Sheet ' + (i + 1) + '" loading="lazy">'; }).join("") +
        '</div>' +
      '</div></section>'
    ) : '';

    var calcSecondColVisual = (!p.isSoft && S3_ASSETS[p.key === "small5mm" ? "pdp1_s5" : (p.key === "all7mm" ? "pdp2_s5" : "pdp3_s5")])
      ? s3Fig(p.key === "small5mm" ? "pdp1_s5" : (p.key === "all7mm" ? "pdp2_s5" : "pdp3_s5"), p.navLabel + " Packaging Formats")
      : '<div><span class="dz-kicker">' + tx("Tabel Acuan Porsi Harian", "Modeled Daily Feeding Guide") + '</span><h3 class="dz-h3">' + tx("Panduan Gram Harian Berdasarkan Berat Metabolik", "Daily Gram Reference by Body Weight") + '</h3><p class="dz-p" style="font-size:14.5px;">' + tx("Dimodelkan dari rumus NRC (70 × BB^0,75) pada ~" + p.me + " kkal/kg. Takaran aktual umumnya disesuaikan sekitar ±15% menurut tingkat aktivitas, usia, dan kondisi tubuh masing-masing hewan, disertai air minum bersih.", "Modeled via NRC (70 × BW^0.75) at ~" + p.me + " kcal/kg. Typical daily portions adjust by roughly ±15% for individual activity and body condition alongside fresh water.") + '</p></div>';

    mount.innerHTML =
      '<section class="dz-sec"><div class="dz-wrap">' +
        switcherHtml +
        '<div class="dz-split">' +
          '<div>' +
            '<span class="dz-kicker">' + tx(p.kickerId, p.kickerEn) + '</span>' +
            '<h1 class="dz-h1">' + tx(p.titleId, p.titleEn) + '</h1>' +
            '<p class="dz-lead">' + tx(p.leadId, p.leadEn) + '</p>' +
            s3OrigCopyHtml(p.route) +
            '<div class="dz-btns">' +
              '<a class="dz-btn dz-btn-dark" href="#pdp-calc">' + tx("Kalkulator Porsi &amp; Kemasan", "Portion &amp; Pack Calculator") + '</a>' +
              '<a class="dz-btn dz-btn-line" href="#pdp-packs">' + tx("Pilih Ukuran Kemasan", "Choose Pack Format") + '</a>' +
            '</div>' +
          '</div>' +
          s3Fig(p.packSlot, tx(p.titleId, p.titleEn)) +
        '</div>' +
        gaHtml +
      '</div></section>' +

      secsHtml +

      '<section class="dz-sec"><div class="dz-wrap">' +
        '<span class="dz-kicker">' + tx("Transparansi Komposisi", "Functional Ingredient Anatomy") + '</span>' +
        '<h2 class="dz-h2">' + tx("Peran Biologis Sembilan Komponen Inti di Dalam Formula Ini", "Biological Role of Every Core Component in This Recipe") + '</h2>' +
        '<div class="dz-ing-grid">' + ingHtml + '</div>' +
      '</div></section>' +

      '<section id="pdp-calc" class="dz-sec is-alt"><div class="dz-wrap">' +
        '<div class="dz-split" style="margin-bottom:52px;">' +
          '<div class="dz-panel">' +
            '<span class="dz-kicker">' + tx("Kalkulator Takaran &amp; Durasi Kemasan", "Daily Portion &amp; Pack-Life Calculator") + '</span>' +
            '<h3 class="dz-h3">' + tx("Hitung Estimasi Gram Harian Hewan Anda", "Estimate Daily Grams &amp; Pack Duration") + '</h3>' +
            '<div class="dz-grid-3" style="gap:12px;margin-top:16px;">' +
              '<div class="dz-field"><label for="pd-wt">' + tx("Berat Rata-Rata (Kg)", "Weight (Kg)") + '</label><input type="number" id="pd-wt" min="0.5" max="65" step="0.2" value="' + pdpCalcState.wt + '"></div>' +
              (p.isSoft
                ? '<div class="dz-field"><label for="pd-md">' + tx("Cara Saji", "Serving Mode") + '</label><select id="pd-md"><option value="sole">' + tx("100% Soft Penuh", "100% Sole Soft") + '</option><option value="topper">' + tx("50:50 + Dry 5mm", "50:50 + Dry 5mm") + '</option></select></div>'
                : '<div class="dz-field"><label for="pd-cn">' + tx("Jumlah Hewan", "Pet Count") + '</label><input type="number" id="pd-cn" min="1" max="40" step="1" value="' + pdpCalcState.cnt + '"></div>') +
              '<div class="dz-field"><label for="pd-fc">' + tx("Profil Aktivitas", "Life Profile") + '</label><select id="pd-fc">' +
                (p.species === "cat"
                  ? '<option value="2.2">' + tx("Kitten (2,2×)", "Kitten (2.2×)") + '</option><option value="1.2">' + tx("Indoor Steril (1,2×)", "Indoor Steril (1.2×)") + '</option><option value="1.4">' + tx("Dewasa Aktif (1,4×)", "Active Adult (1.4×)") + '</option><option value="1.0">' + tx("Jaga Berat (1,0×)", "Weight Fit (1.0×)") + '</option>'
                  : '<option value="2.0">' + tx("Puppy (2,0×)", "Puppy (2.0×)") + '</option><option value="' + p.defaultFac + '">' + tx("Dewasa Normal (" + p.defaultFac + "×)", "Normal Adult (" + p.defaultFac + "×)") + '</option><option value="1.25">' + tx("Senior / Steril (1,25×)", "Senior / Fit (1.25×)") + '</option>') +
              '</select></div>' +
            '</div>' +
            '<div class="dz-res-grid" id="pd-calc-out"></div>' +
          '</div>' +
          calcSecondColVisual +
        '</div>' +

        '<p class="dz-p" style="margin-bottom:18px;">' + tx("Tabel di bawah dimodelkan dari rumus NRC (70 × BB^0,75) pada ~" + p.me + " kkal/kg; sesuaikan sekitar ±15% berdasarkan aktivitas dan kondisi tubuh individu.", "The chart below is modeled via NRC (70 × BW^0.75) at ~" + p.me + " kcal/kg; typical feeding varies by ±15% depending on individual activity and body condition.") + '</p>' +
        '<div class="dz-table-box" style="margin-bottom:52px;"><table class="dz-table">' +
          '<thead>' + tblHead + '</thead>' +
          '<tbody>' + tblRows + '</tbody>' +
        '</table></div>' +

        '<div id="pdp-packs">' +
          '<span class="dz-kicker">' + tx("Pilihan Format Kemasan NO AIR-HOLE", "Official NO AIR-HOLE Pack Formats") + '</span>' +
          '<h3 class="dz-h3">' + tx("Pilih Ukuran Kemasan untuk Konsultasi Pembelian atau Partnership", "Select a Pack Size for Purchase Availability or Partnership Inquiry") + '</h3>' +
          '<div class="dz-pack-grid">' +
            p.packs.map(function (pk, idx) {
              return (
                '<button type="button" class="dz-pack-btn' + (idx === pdpCalcState.packIdx ? ' is-selected' : '') + '" data-pk-idx="' + idx + '">' +
                  '<small>' + tx(pk.tagId, pk.tagEn) + '</small>' +
                  '<strong>' + tx(pk.nameId, pk.nameEn) + '</strong>' +
                  '<span>' + tx(pk.descId, pk.descEn) + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
          '<div class="dz-btns">' +
            '<a class="dz-btn dz-btn-dark" id="pd-wa-buy" href="#" target="_blank" rel="noopener">' + tx("Tanya Ketersediaan Kemasan Ini via WhatsApp", "Inquire About This Pack via WhatsApp") + '</a>' +
            '<a class="dz-btn dz-btn-line" href="' + D.cfg.sisPetIdUrl + '" target="_blank" rel="noopener">sisPet.id</a>' +
            '<a class="dz-btn dz-btn-line" href="./b2b-partnership.html">Partnership</a>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      krSectionHtml;

    function updPdpCalc() {
      var out = document.getElementById("pd-calc-out");
      if (!out) return;
      var rer = 70.0 * Math.pow(Math.max(0.4, pdpCalcState.wt), 0.75);
      var der = rer * pdpCalcState.fac;

      if (p.isSoft && pdpCalcState.mode === "topper") {
        var gS = Math.max(8, Math.round((der * 0.5) / (p.me / 1000.0)));
        var gD = Math.max(8, Math.round((der * 0.5) / (3428.0 / 1000.0)));
        out.innerHTML =
          '<div class="dz-res-item"><small>' + tx("Soft / Hari (50%)", "Soft / Day (50%)") + '</small><strong>~' + gS + ' g</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("+ Dry 5mm / Hari (50%)", "+ Dry 5mm / Day (50%)") + '</small><strong>~' + gD + ' g</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi 1 Pouch 200g", "One 200g Inner Pack") + '</small><strong>~' + (200.0/gS).toFixed(1) + ' ' + tx("hari", "days") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi Boks 800g", "Full 800g Box") + '</small><strong>~' + (800.0/gS).toFixed(1) + ' ' + tx("hari", "days") + '</strong></div>';
      } else if (p.isSoft) {
        var gSole = Math.max(15, Math.round(der / (p.me / 1000.0)));
        out.innerHTML =
          '<div class="dz-res-item"><small>' + tx("Porsi 100% Soft / Hari", "100% Soft / Day") + '</small><strong>~' + gSole + ' g</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Kalori Harian", "Modeled DER") + '</small><strong>~' + Math.round(der) + ' kcal</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi 1 Pouch 200g", "One 200g Inner Pack") + '</small><strong>~' + (200.0/gSole).toFixed(1) + ' ' + tx("hari", "days") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi Boks 800g", "Full 800g Box") + '</small><strong>~' + (800.0/gSole).toFixed(1) + ' ' + tx("hari", "days") + '</strong></div>';
      } else {
        var r = D.calc(pdpCalcState.wt, pdpCalcState.fac, p.me, pdpCalcState.cnt);
        out.innerHTML =
          '<div class="dz-res-item"><small>' + tx("Porsi / Ekor", "Portion / Pet") + '</small><strong>~' + r.gramsOne + ' g</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Total (" + pdpCalcState.cnt + " Ekor)", "Total (" + pdpCalcState.cnt + ")") + '</small><strong>~' + r.gramsTotal + ' g / ' + tx("hari", "day") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi Pouch 1,50 Kg", "1.50 Kg Pouch") + '</small><strong>~' + r.d1500 + ' ' + tx("hari", "days") + '</strong></div>' +
          '<div class="dz-res-item"><small>' + tx("Durasi Sak 15,00 Kg", "15.00 Kg Sack") + '</small><strong>~' + r.d15k + ' ' + tx("hari", "days") + '</strong></div>';
      }
    }

    function updPackWa() {
      var chosen = p.packs[pdpCalcState.packIdx] || p.packs[0];
      document.querySelectorAll("[data-pk-idx]").forEach(function (b) {
        b.classList.toggle("is-selected", parseInt(b.getAttribute("data-pk-idx"), 10) === pdpCalcState.packIdx);
      });
      var waEl = document.getElementById("pd-wa-buy");
      if (waEl) {
        waEl.href = D.waUrl(tx(
          "Halo DAZZLE Indonesia (PT. SISTAR Indonesia), saya ingin menanyakan produk " + p.titleId + " — Kemasan: " + chosen.code,
          "Hello DAZZLE Indonesia (PT. SISTAR Indonesia), I would like to inquire about " + p.titleEn + " — Pack: " + chosen.code
        ));
      }
    }

    var wIn = document.getElementById("pd-wt"), cIn = document.getElementById("pd-cn"), mIn = document.getElementById("pd-md"), fIn = document.getElementById("pd-fc");
    if (wIn) wIn.addEventListener("input", function () { var v = parseFloat(wIn.value); if (!isNaN(v) && v >= 0.4) { pdpCalcState.wt = v; updPdpCalc(); } });
    if (cIn) cIn.addEventListener("input", function () { var c = parseInt(cIn.value,10); if (!isNaN(c) && c >= 1) { pdpCalcState.cnt = c; updPdpCalc(); } });
    if (mIn) { mIn.value = pdpCalcState.mode; mIn.addEventListener("change", function () { pdpCalcState.mode = mIn.value; updPdpCalc(); }); }
    if (fIn) { fIn.value = String(pdpCalcState.fac); fIn.addEventListener("change", function () { pdpCalcState.fac = parseFloat(fIn.value) || p.defaultFac; updPdpCalc(); }); }

    mount.querySelectorAll("[data-pk-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        pdpCalcState.packIdx = parseInt(b.getAttribute("data-pk-idx"), 10) || 0;
        updPackWa();
      });
    });

    updPdpCalc();
    updPackWa();
  }

  function mountStage3App() {
    var mount = document.getElementById("dz-clean-s3-mount");
    if (!mount || !window.DZC) return;
    var r = window.DZC.route();

    if (r === "brochure.html") {
      renderBrochure(mount);
    } else if (r === "shop.html" || r.indexOf("product-category__") === 0) {
      renderCatalog(mount, r);
    } else {
      var pdp = resolvePdpObject(r);
      if (pdp) renderPdp(mount, pdp);
    }
    window.DZC.bindZoom(mount);
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountStage3App();
    if (window.DZC) window.DZC.onLang(mountStage3App);
  });
})();