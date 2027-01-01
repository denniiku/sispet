/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 7/20 — Multi-Country Asian Consumer Reviews, Blogs & Video Proof Hub
   Target Pages: reviews-community.html & id__reviews-community.html
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   - Grounded in public sources across South Korea, Vietnam, Malaysia,
     Thailand, and Indonesia (PT. SISTAR Indonesia)
   ========================================================================== */
(function () {
  "use strict";

  var REVIEW_ORIGINAL_IMAGES = ["./storage/img_0001.png", "./storage/img_0033.jpg", "./storage/img_0034.jpg", "./storage/img_0035.jpg", "./storage/img_0036.jpg", "./storage/img_0037.jpg", "./storage/img_0039.jpg", "./storage/img_0065.png", "./storage/img_0066.png", "./storage/img_0067.png", "./storage/img_0068.png", "./storage/img_0069.png", "./storage/img_0002.jpg", "./storage/img_0004.jpg", "./storage/img_0006.jpg", "./storage/img_0007.jpg", "./storage/img_0008.jpg", "./storage/img_0009.jpg", "./storage/img_0010.jpg"];

  var REVIEWS_DB = [
    {
      country: "kr",
      flagId: "🇰🇷 KOREA SELATAN • BLOG PENGUJI PAKAN",
      flagEn: "🇰🇷 SOUTH KOREA • PET-PARENT BLOG REVIEW",
      rating: "★★★★★ Picky-Dog Trial",
      titleId: "\"Kibble 5mm Seenak Camilan — Anjing Kecil Pemilih Makan Langsung Menghabiskan Sampel\"",
      titleEn: "\"Treat-Like 5mm Kibble — Picky Small Dog Cleared the Sample Bowl\"",
      excerptId: "Ulasan blog pemilik anjing ras kecil di Korea (terindeks pada platform analitik blog PandaRank) menguji sampel DAZZLE Dog Small Breed Lamb & Rice untuk anjing yang kerap menolak pakan kering biasa. Penulis menyoroti ukuran kibble 5mm yang kecil, aroma gurih alami tanpa bau tengik, serta pencernaan yang nyaman berkat kombinasi domba, beras, dan sinbiotik.",
      excerptEn: "Korean small-breed owner blog reviews (indexed on the PandaRank blog analytics platform) documented trial feedings of DAZZLE Small Breed Lamb & Rice with fussy indoor dogs. Reviewers highlighted the petite 5mm bite size, savory aroma without greasy rancidity, and comfortable digestion supported by lamb, rice, and synbiotics.",
      tags: ["#입짧은강아지 (PickyDog)", "#민감장강아지사료 (SensitiveGut)", "#신바이오틱스 (Synbiotics)", "#간식같은사료 (TreatLike)"],
      sourceLabel: "Korean Blog Index (PandaRank) • Small Breed 5mm",
      sourceUrl: "https://dazzlepetfood.com/ko/product/%eb%8c%80%ec%a6%90-%ec%82%ac%eb%a3%8c-%ec%96%91%ea%b3%a0%ea%b8%b0-%ec%8c%80-%ec%86%8c%ed%98%95%EA%B2%AC%EC%9A%A9/"
    },
    {
      country: "kr",
      flagId: "🇰🇷 KOREA SELATAN • RETAIL SPESIALIS & KLINIK/SPA",
      flagEn: "🇰🇷 SOUTH KOREA • SPECIALTY RETAIL, HOSPITALS & SPAS",
      rating: "★ MD Recommended Pick",
      titleId: "Terpilih sebagai 'MD Recommended Pick' di FDM (Familia de Mascotas) & Jaringan Rumah Sakit/Spa Korea",
      titleEn: "Featured as 'MD Recommended Pick' on FDM Specialty Mall & Used Across Korean Vet Hospitals/Spas",
      excerptId: "Di pusat belanja spesialis hewan Korea Familia de Mascotas (FDM), DAZZLE Small Breed Puppy dan All-Stage Lamb & Rice ditampilkan pada kategori MD Recommended dengan sorotan utama: probiotik pencernaan, penguatan sendi, dan palatabilitas tinggi. Di Korea Selatan, DAZZLE juga dipasok ke jaringan rumah sakit hewan, sekolah pelatihan anjing, dan pet spa.",
      excerptEn: "On Korean specialty pet boutique Familia de Mascotas (FDM), both DAZZLE Small Breed and All-Stage Lamb & Rice appear under MD Recommended Picks highlighting probiotics, joint support, and high palatability—reflecting DAZZLE's presence across South Korean animal hospitals, training schools, and pet spas.",
      tags: ["FDM MD Pick", "Korean Vet Hospitals", "Training Schools & Pet Spas", "1.5Kg & 15Kg"],
      sourceLabel: "Familia de Mascotas Korea (familiademascotas.co.kr)",
      sourceUrl: "https://familiademascotas.co.kr/"
    },
    {
      country: "kr",
      flagId: "🇰🇷 KOREA SELATAN • KOMUNITAS ANAKAN (MEONGNYANGBOGAM)",
      flagEn: "🇰🇷 SOUTH KOREA • PUPPY COMMUNITY (MONG-SENG / MEONGNYANGBOGAM)",
      rating: "★ Puppy & Sensitive-Skin Note",
      titleId: "Pengalaman Anakan Adopsi Baru (Air Hangat) & Panduan Jujur untuk Anjing Sensitif Noda Mata/Gatal",
      titleEn: "Newly Adopted Puppy Rehydration Experience & Candid Guidance for Tear/Itch-Sensitive Dogs",
      excerptId: "Di komunitas aplikasi hewan Korea MeongNyangBogam (mongseng.io), pemilik Maltipoo & Pomeranian usia 2–3 bulan berbagi pengalaman bahwa anak anjing mereka terbiasa makan DAZZLE Lamb & Rice sejak masa adopsi karena mudah dilunakkan dengan air hangat. Catatan nutrisi transparan: apabila anjing individu memiliki sensitivitas garuk telinga atau noda air mata terhadap protein utuh, disarankan beralih ke varian DAZZLE Soft Gen-2 Tear Stains berbahan peptida terhidrolisis rendah IgE.",
      excerptEn: "On Korea's MeongNyangBogam (mongseng.io) community, owners of 2–3 month Maltipoo and Pomeranian puppies note that nurseries frequently start puppies on DAZZLE Lamb & Rice because the porous 5mm kibble softens easily in warm water. Candid nutritional note: if an individual dog exhibits ear itching or tear-staining on intact dry proteins, stepping up to DAZZLE 2nd-Gen Soft Tear Stains (low-kDa hydrolyzed peptides) is recommended.",
      tags: ["2–3 Mo Puppy Starter", "Warm-Water Rehydration", "Honest Sensitivity Guide", "Hydrolyzed Soft Upgrade"],
      sourceLabel: "MeongNyangBogam Community (mongseng.io)",
      sourceUrl: "https://www.mongseng.io/"
    },
    {
      country: "vn",
      flagId: "🇻🇳 VIETNAM • SHOPEE OFFICIAL STORE (5,0★)",
      flagEn: "🇻🇳 VIETNAM • SHOPEE OFFICIAL STORE (5.0★ RATING)",
      rating: "★ 5.0 / 5.0 Official Shop",
      titleId: "Toko Resmi 'Dazzle - Pet food cho sức khỏe' di Shopee Vietnam Mencatat Rating 5,0★ pada 9 SKU",
      titleEn: "Official 'Dazzle - Pet food cho sức khỏe' Shopee Vietnam Store Lists 5.0★ Ratings Across 9 SKUs",
      excerptId: "Pada toko resmi Shopee Vietnam (shopee.vn/dazzlepetfood), sembilan SKU yang tampil—mulai dari sachet uji coba [70G] Dog Lamb & Rice, [70G] Cat Chicken & Salmon, sachet [40g] Soft Hỗ Trợ Mắt Ố Vàng (Tear Stains) & Hỗ Trợ Hô Hấp (Bronchi), hingga kemasan [800g], [1.5kg], dan [15kg]—menunjukkan rating 5,0 bintang dengan fokus pada pencernaan, kontrol hairball kucing, kilau bulu, dan kesehatan sendi.",
      excerptEn: "On Shopee Vietnam's official store (shopee.vn/dazzlepetfood), the nine listed SKUs—including [70G] Dog Lamb & Rice, [70G] Cat Chicken & Salmon, [40g] Soft Tear-Stain & Respiratory trial packs, [800g] soft boxes, [1.5kg] pouches, and [15kg] cattery sacks—display 5.0-star ratings, highlighting digestion, hairball control, coat sheen, and joint care.",
      tags: ["Shopee.vn 5.0★", "70g & 40g Trial Packs", "Hỗ Trợ Mắt Ố Vàng (Tear)", "Hỗ Trợ Hô Hấp (Bronchi)"],
      sourceLabel: "Shopee Vietnam Official (shopee.vn/dazzlepetfood)",
      sourceUrl: "https://shopee.vn/dazzlepetfood"
    },
    {
      country: "vn",
      flagId: "🇻🇳 VIETNAM • TIKTOK SHOP & BUDAYA UJI COBA 70G",
      flagEn: "🇻🇳 VIETNAM • TIKTOK SHOP & 70G TRIAL-FIRST CULTURE",
      rating: "★ 4.9 – 5.0 Marketplace",
      titleId: "Model Kepercayaan 'Uji Sachet 70g Sebelum Buka Sak 1,5 Kg' & Hạt Pha Nước (Rehidrasi Anak Anjing)",
      titleEn: "\"Test the 70g Sachet Before Opening the 1.5 Kg Bag\" & Vietnam's 'Dòng Hạt Pha Nước' Puppy Method",
      excerptId: "Di Vietnam (berpusat di Phuoc Long Ward, Ho Chi Minh City serta toko spesialis di Shopee & TikTok Shop), DAZZLE diminati karena dua kebiasaan praktis: (1) pemilik kucing & anjing menguji paket kecil 70g terlebih dahulu sebelum membuka segel kemasan 1,5kg, dan (2) varian Small Breed dikenal sebagai 'Dòng hạt Pha Nước'—kibble berpori yang cepat menyerap air hangat menjadi bubur lembut untuk puppy masa sapih.",
      excerptEn: "Supported from Ho Chi Minh City (Phuoc Long Ward) across Shopee and TikTok Shop listings, DAZZLE resonates with Vietnamese pet parents for two practical habits: (1) testing single-meal 70g sachets before unsealing the 1.5kg main bag, and (2) using Small Breed 5mm as 'Dòng hạt Pha Nước'—an aerated kibble that absorbs warm water smoothly for weaning puppies.",
      tags: ["1.5kg + 70g Trial Bundle", "Dòng Hạt Pha Nước", "TikTok Shop VN", "Ho Chi Minh Hub"],
      sourceLabel: "DAZZLE Vietnam & TikTok Shop VN",
      sourceUrl: "https://dazzlepetfood.com/vi/product/hat-dazzle-cho-cho-vi-cuu-va-gao/"
    },
    {
      country: "my",
      flagId: "🇲🇾 MALAYSIA & 🇹🇭 THAILAND • REKAM JEJAK IMPORTIR 45+ TAHUN",
      flagEn: "🇲🇾 MALAYSIA & 🇹🇭 THAILAND • 45+ YEAR VETERAN DISTRIBUTOR PROOF",
      rating: "★ 568 Recorded Shipments",
      titleId: "Diwakili oleh Agritech Enterprise Malaysia (Berdiri 1979 di Selangor) & JT International Bangkok",
      titleEn: "Represented by Malaysia's Agritech Enterprise (Est. 1979, Selangor) & Bangkok's JT International",
      excerptId: "Di Malaysia—pasar tropis dengan kelembapan serupa Indonesia—DAZZLE diwakili oleh Agritech Enterprise Sdn. Bhd. (berdiri sejak 1979 di Kota Damansara, Petaling Jaya, Selangor), perusahaan kesehatan hewan dengan data perdagangan publik 568 pengapalan impor dari pemasok nutrisi & veteriner Korea dan Eropa, berdampingan dengan hub Thailand di Sukhumvit, Bangkok.",
      excerptEn: "In Malaysia—an equatorial market sharing Indonesia's high humidity—DAZZLE is represented by Agritech Enterprise Sdn. Bhd. (established 1979 in Kota Damansara, Selangor), an animal-health importer with 568 recorded import shipments across South Korean and global pet-care suppliers, alongside Thailand's hub in Wattana, Bangkok.",
      tags: ["Agritech Malaysia (Est. 1979)", "Kota Damansara Selangor", "JT International Bangkok", "Tropical Market"],
      sourceLabel: "DAZZLE Global Regional Directory",
      sourceUrl: "https://dazzlepetfood.com/contact-us/"
    },
    {
      country: "id",
      flagId: "🇮🇩 INDONESIA • IMPORTIR RESMI PT. SISTAR INDONESIA",
      flagEn: "🇮🇩 INDONESIA • OFFICIAL PRINCIPAL PT. SISTAR INDONESIA",
      rating: "★ 20+ Yrs Pet Healthcare",
      titleId: "Hadir Resmi di Indonesia melalui PT. SISTAR Indonesia (Bandung) dengan Standar Batch Segar & Sachet Trial",
      titleEn: "Officially in Indonesia via PT. SISTAR Indonesia (Bandung) with Fresh-Batch & 70g/40g Trial Access",
      excerptId: "Tercantum langsung dalam direktori regional resmi DAZZLE (No. 3, Jl. Setrasari Kulon 1, Bandung • +62-81-394-411-002), PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) menghadirkan pendekatan uji coba transparan 70g/40g dari Korea dan Vietnam bagi pemilik anjing & kucing Indonesia—didukung pengalaman 20+ tahun di bidang kesehatan hewan, klinik, salon grooming, dan ekosistem digital sisPet.id.",
      excerptEn: "Listed directly on DAZZLE's official regional directory (No. 3, Jl. Setrasari Kulon 1, Bandung • +62-81-394-411-002), PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company) brings Korea and Vietnam's transparent 70g/40g trial approach to Indonesian pet parents—backed by 20+ years in animal healthcare, clinics, grooming salons, and the sisPet.id digital ecosystem.",
      tags: ["PT. SISTAR Indonesia", "Bandung Official HQ", "Fresh-Batch Import", "70g & 40g Trial Ready"],
      sourceLabel: "PT. SISTAR Indonesia Official Profile",
      sourceUrl: "https://sistarcompany.com/pt-sistar-indonesia/"
    }
  ];

  var QA_LIST = [
    {
      qId: "1. Kucing atau anjing saya sangat pemilih makan (picky eater). Bagaimana cara terbaik mencoba DAZZLE?",
      qEn: "1. My dog or cat is a picky eater. What is the recommended way to test DAZZLE at home?",
      aId: "Mulailah dengan sachet uji coba satu porsi 70g (kibble kering) atau 40g (Soft Hand-Cook 18%) menggunakan metode 'Uji Dua Mangkuk' (Two-Bowl Test): letakkan 20–30 gram pakan lama di mangkuk kiri dan 20–30 gram DAZZLE di mangkuk kanan tanpa dicampur pada suapan pengenalan pertama. Infusi vakum 99,15% minyak hewani DAZZLE PREMIX dan asam glutamat alami mengaktifkan reseptor umami T1R1/T1R3 tanpa garam tinggi. Setelah hewan menyukai aromanya, lakukan pencampuran bertahap 7 hari (25% → 50% → 75% → 100%) agar mikrobioma usus beradaptasi nyaman.",
      aEn: "Start with a single-serve 70g dry sachet or 40g Soft Hand-Cook pack using a calm Two-Bowl introduction: place 20–30g of their current food in one dish and 20–30g of DAZZLE beside it so your pet can smell the 99.15% vacuum-infused animal-oil DAZZLE PREMIX freely. Once initial palatability is confirmed, blend gradually over 7 days (25% → 50% → 75% → 100%) so gut flora adapt smoothly."
    },
    {
      qId: "2. Mengapa pemilik anak anjing di Korea & Vietnam menyukai metode 'Pha Nước' (melunakkan kibble 5mm dengan air hangat)?",
      qEn: "2. Why do puppy owners in Korea and Vietnam use warm-water rehydration ('Pha Nước') with Small Breed 5mm?",
      aId: "Berbeda dari kibble padat keras yang bagian tengahnya tetap keras meski direndam, kibble 5mm DAZZLE diekstrusi membentuk pori-pori mikro seluler. Tuangkan air hangat suam-suam kuku (sekitar 40–45°C, hindari air mendidih agar probiotik Sinbiotik 3 Galur tetap terlindungi) selama 3–5 menit—butiran melunak merata sambil melepaskan aroma kaldu umami alami bagi anak anjing usia 2–4 bulan atau anjing senior.",
      aEn: "Unlike dense pellets that stay hard at the core, DAZZLE's 5mm micro-kibble features an aerated cellular interior. Adding lukewarm water (around 40–45°C—avoid boiling water so post-cooling 3-Strain Synbiotics remain protected) for 3–5 minutes softens the kibble evenly while releasing a savory umami broth suited for 2–4 month weaning puppies or seniors."
    },
    {
      qId: "3. Anjing bulu putih saya (Maltese / Bichon / Poodle) punya noda air mata cokelat kemerahan. Pilih Dry 5mm atau Soft Tear Stains?",
      qEn: "3. My white-coated dog (Maltese / Bichon / Toy Poodle) has reddish-brown tear stains. Should I choose Dry 5mm or Soft Tear Stains?",
      aId: "Untuk perawatan harian anjing kecil tanpa riwayat alergi kulit menonjol, Dog Small Breed 5mm (berbasis domba Australia Bebas Babi) sudah sangat bersih. Namun, bila anjing Anda memiliki riwayat garuk telinga/wajah atau noda porfirin membandel, pilih DAZZLE Soft Gen-2 Tear Stains secara penuh (100%) atau sebagai kombinasi topper 50:50—karena menggunakan peptida terhidrolisis molekul rendah (membantu mengurangi reaktivitas alergi IgE) ditambah ekstrak Dandelion Barat (taraxasterol) dan Asam Hialuronat.",
      aEn: "For everyday maintenance without pronounced food allergies, Dog Small Breed 5mm (Pork-Free Australian lamb base) provides clean daily nutrition. If your dog shows active facial/ear itching or persistent reddish-brown porphyrin staining, choose DAZZLE 2nd-Gen Soft Tear Stains (100% sole diet or 50:50 topper), formulated with low-molecular hydrolyzed peptides alongside Western Dandelion taraxasterol and Hyaluronic Acid."
    },
    {
      qId: "4. Bagaimana cara memastikan produk DAZZLE yang saya beli di Indonesia adalah produk asli & batch segar?",
      qEn: "4. How can I check that the DAZZLE bag I buy in Indonesia is authentic and from a fresh Korean batch?",
      aId: "Periksa tiga penanda utama: (1) kemasan tersegel rapat dengan konstruksi NO AIR-HOLE (tanpa lubang jarum tusukan; memiliki ritsleting atas pada 1,50 Kg, 4 pouch dalam @200g pada Soft 800g, atau katup satu arah bulat pada sak 15,00 Kg), (2) tercetak kode lot & tanggal kedaluwarsa produksi Korea yang jelas, serta (3) diperoleh melalui jaringan resmi PT. SISTAR Indonesia (sisPet.id, sisMall.id, mall.sisTV.id, atau Pet Shop & Klinik Hewan mitra resmi). Anda dapat mengirim foto kode batch ke WhatsApp resmi kami di 081 394 411 002 untuk konfirmasi.",
      aEn: "Check three markers: (1) intact NO AIR-HOLE barrier packaging (built without pin-perforations; top-zipper on 1.50 Kg, four sealed 200g inner pouches inside 800g Soft boxes, or a round one-way valve on 15.00 Kg sacks), (2) clear Korean production lot and expiry coding, and (3) purchase through PT. SISTAR Indonesia's authorized channels (sisPet.id, sisMall.id, mall.sisTV.id, or partner clinics and pet shops). You can message a photo of any batch code to our Care Desk at +62 813-9441-1002."
    }
  ];

  var activeCountry = "all";
  var checkedSteps  = { c1: true, c2: false, c3: false, c4: false };

  function renderFilteredReviews() {
    var grid = document.getElementById("dzr-ev-cards-mount");
    if (!grid || !window.DZR) return;
    var tx = DZR.tx;

    var items = REVIEWS_DB.filter(function (r) {
      return (activeCountry === "all") || (r.country === activeCountry);
    });

    grid.innerHTML = items.map(function (r) {
      var tagsHtml = r.tags.map(function (t) { return '<span class="dzr-ev-tag">' + t + '</span>'; }).join("");
      return (
        '<article class="dzr-ev-card">' +
          '<div>' +
            '<div class="dzr-ev-top">' +
              '<span class="dzr-ev-flag">' + tx(r.flagId, r.flagEn) + '</span>' +
              '<span class="dzr-ev-rating">' + r.rating + '</span>' +
            '</div>' +
            '<h3 class="dzr-h3" style="font-size:19.5px;">' + tx(r.titleId, r.titleEn) + '</h3>' +
            '<div class="dzr-ev-excerpt">' + tx(r.excerptId, r.excerptEn) + '</div>' +
            '<div class="dzr-ev-tags">' + tagsHtml + '</div>' +
          '</div>' +
          '<div class="dzr-ev-foot">' +
            '<span><strong>' + tx("Sumber:", "Source:") + '</strong> ' + r.sourceLabel + '</span>' +
            '<a href="' + r.sourceUrl + '" target="_blank" rel="noopener">' + tx("Verifikasi Sumber ↗", "Verify Source ↗") + '</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    document.querySelectorAll("[data-dzr-country]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-dzr-country") === activeCountry);
    });
  }

  function updateChecklistSummary() {
    var el = document.getElementById("dzr-trial-score-msg");
    if (!el || !window.DZR) return;
    var cnt = 0;
    Object.keys(checkedSteps).forEach(function (k) { if (checkedSteps[k]) cnt++; });
    el.textContent = DZR.tx(
      "Status Evaluasi Rumah Anda: " + cnt + " / 4 indikator terpenuhi — " + (cnt >= 3 ? "Anjing/kucing Anda menunjukkan respons positif untuk lanjut ke kemasan rutin 1,50 Kg / 800g!" : "Centang setiap indikator selama 48 jam pengujian sachet 70g / 40g di rumah."),
      "Your Home Trial Progress: " + cnt + " / 4 indicators checked — " + (cnt >= 3 ? "Your pet shows positive compatibility to step up to a regular 1.50 Kg / 800g pack!" : "Tick each observation across your 48-hour 70g / 40g home trial.")
    );
  }

  function renderReviewsPage() {
    var root = document.getElementById("dzr-reviews-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;

    var qaHtml = QA_LIST.map(function (item, idx) {
      return (
        '<div class="dzr-qa-item' + (idx === 0 ? " is-open" : "") + '">' +
          '<button type="button" class="dzr-qa-q">' +
            '<span>' + tx(item.qId, item.qEn) + '</span>' +
            '<span class="dzr-qa-icon" style="color:var(--dzr-pet-sky-dk);font-family:var(--dzr-font-mono);">' + (idx === 0 ? "−" : "+") + '</span>' +
          '</button>' +
          '<div class="dzr-qa-a">' + tx(item.aId, item.aEn) + '</div>' +
        '</div>'
      );
    }).join("");

    var origGalleryHtml = REVIEW_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-rev-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="DAZZLE Community &amp; Product Visual Archive ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK JUMP ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("BUKTI KONSUMEN ASIA:", "ASIAN SOCIAL PROOF:") + '</span>' +
        '<a href="#rev-feed">' + tx("01. Ulasan Blog &amp; E-Commerce (KR • VN • MY • ID)", "01. Blog &amp; Marketplace Reviews") + '</a>' +
        '<a href="#rev-clinical">' + tx("02. Klinik Hewan, Sekolah Pelatihan &amp; Spa", "02. Vet Hospitals, Training &amp; Spas") + '</a>' +
        '<a href="#rev-cinema">' + tx("03. 3 Video Resmi &amp; Komparasi Top-10 Korea", "03. 3 Videos &amp; Korean Top-10 Compare") + '</a>' +
        '<a href="#rev-trial-guide">' + tx("04. Ceklis Uji 48 Jam Sachet 70g di Rumah", "04. 48-Hr Home Trial Checklist") + '</a>' +
        '<a href="#rev-5nations">' + tx("05. Direktori Resmi 5 Negara Asia", "05. 5-Nation Asian Directory") + '</a>' +
        '<a href="#rev-qa">' + tx("06. Tanya-Jawab Jujur Pemilik Hewan", "06. Honest Pet-Parent Q&amp;A") + '</a>' +
      '</div></div>' +

      /* HERO: MULTI-COUNTRY ASIAN SOCIAL PROOF (rebuilt_s04/s4-08) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' + tx("ULASAN PEMILIK HEWAN ASIA • KOREA • VIETNAM • MALAYSIA • INDONESIA", "ASIAN PET-PARENT PROOF • KOREA • VIETNAM • MALAYSIA • INDONESIA") + '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Diulas Pemilik Hewan di Korea, Meraih Rating 5,0★ di Shopee Vietnam &amp; Kini Resmi di Indonesia",
                  "Reviewed by Korean Pet Bloggers, Rated 5.0★ on Shopee Vietnam &amp; Officially Supported in Indonesia"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Kepercayaan tumbuh dari pengalaman nyata pemilik anjing dan kucing di iklim dan gaya hidup serupa. Kami merangkum catatan blog komunitas Korea, rating toko resmi e-commerce Vietnam, rekam jejak importir Malaysia sejak 1979, serta panduan uji coba transparan di rumah.",
                  "Confidence grows from real experiences shared by fellow dog and cat parents across Asia. Here we compile South Korean community blog observations, official Vietnamese marketplace ratings, veteran Malaysian distribution credentials, and transparent home-trial guidance."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#rev-feed">' + tx("Filter Ulasan per Negara ↓", "Filter Reviews by Country ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#rev-cinema">' + tx("Tonton 3 Video &amp; Komparasi Korea ↓", "Watch 3 Videos &amp; Korean Comparison ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s04/s4-08-trial-70g-palatability-ritual.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-08-trial-70g-palatability-ritual.jpg" alt="70g Single-Serve Palatability Trial Ritual with Dog and Cat Parents">' +
              '<div class="dzr-visual-caption">' +
                '<strong>70G &amp; 40G TRANSPARENT TRIAL CULTURE</strong>' +
                '<span>' + tx("Uji Kelezatan &amp; Kualitas Feses 48 Jam Sebelum Membuka Sak Penuh", "Test Appetite &amp; 48-Hour Stool Quality Before Opening a Full Bag") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* 4 SOCIAL PROOF BENCHMARK KPIS */
          '<div class="dzr-grid-4" style="margin-top:52px;">' +
            '<div class="dzr-kpi-box"><small>SHOPEE VIETNAM OFFICIAL</small><strong>5.0 / 5.0 ★</strong><span>' + tx("Rating produk pada 9 SKU toko resmi VN", "Product rating across 9 official VN store SKUs") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>KOREA SPECIALTY CHANNELS</small><strong>Klinik &amp; Spa</strong><span>' + tx("RS Hewan, sekolah pelatihan, pet spa &amp; FDM MD Pick", "Animal hospitals, training schools, spas &amp; FDM Pick") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>MALAYSIA PARTNER TRACK</small><strong>Est. 1979</strong><span>' + tx("Agritech Enterprise Selangor (568 pengapalan impor)", "Agritech Enterprise Selangor (568 import shipments)") + '</span></div>' +
            '<div class="dzr-kpi-box"><small>INDONESIA OFFICIAL HUB</small><strong>PT. SISTAR</strong><span>' + tx("20+ thn kesehatan hewan • Bandung (+62-81-394-411-002)", "20+ yrs pet healthcare • Bandung official care desk") + '</span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: FILTERABLE MULTI-COUNTRY REVIEW & BLOG EVIDENCE CARDS */
      '<section id="rev-feed" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("REFERENSI PUBLIK TERVERIFIKASI LINTAS NEGARA", "PUBLICLY VERIFIABLE MULTI-COUNTRY REFERENCES") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Jelajahi Catatan Blog, E-Commerce &amp; Komunitas Pemilik Hewan Berdasarkan Negara", "Explore Pet-Parent Blogs, Marketplace Ratings &amp; Community Feedback by Country") +
          '</h2>' +
          '<p class="dzr-prose">' +
            tx(
              "Setiap kartu di bawah merangkum pengamatan konsumen dan menyediakan tautan langsung ke sumber publik terkait agar Anda dapat memeriksanya secara terbuka.",
              "Each card summarizes documented consumer and channel observations with a direct outbound link to the corresponding public platform or directory."
            ) +
          '</p>' +

          '<div class="dzr-country-filters" role="tablist">' +
            '<button type="button" class="dzr-country-btn is-active" data-dzr-country="all">' + tx("🌏 Semua Negara (7)", "🌏 All Countries (7)") + '</button>' +
            '<button type="button" class="dzr-country-btn" data-dzr-country="kr">🇰🇷 Korea Selatan (3)</button>' +
            '<button type="button" class="dzr-country-btn" data-dzr-country="vn">🇻🇳 Vietnam (2)</button>' +
            '<button type="button" class="dzr-country-btn" data-dzr-country="my">🇲🇾 Malaysia &amp; 🇹🇭 Thailand (1)</button>' +
            '<button type="button" class="dzr-country-btn" data-dzr-country="id">🇮🇩 Indonesia Resmi (1)</button>' +
          '</div>' +

          '<div class="dzr-ev-grid" id="dzr-ev-cards-mount"></div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: WHY KOREAN VET CLINICS, GROOMING SPAS & TRAINING SCHOOLS RECOMMEND DAZZLE (s4-04, s4-06, s10-02) */
      '<section id="rev-clinical" class="dzr-section is-sky">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("PENGAMATAN LAPANGAN • KLINIK HEWAN, SALON GROOMING &amp; PET SHOP", "FIELD OBSERVATIONS • VET CLINICS, GROOMING SPAS &amp; SPECIALTY SHOPS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("3 Alasan Profesional Kesehatan &amp; Perawatan Hewan di Korea Merekomendasikan DAZZLE", "3 Reasons Animal Hospitals, Grooming Spas &amp; Specialty Boutiques Trust DAZZLE") +
          '</h2>' +

          '<div class="dzr-grid-3" style="margin-top:30px;">' +
            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s04/s4-04-korea-vet-clinic-counseling.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-04-korea-vet-clinic-counseling.jpg" alt="Korean Veterinary Clinic Nutritional Counseling" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">01 • KLINIK &amp; MASA PEMULIHAN</span>' +
                '<h3 class="dzr-h3">' + tx("Nafsu Makan Cepat Pulih Tanpa Garam Berlebih", "Appetite Recovery Without High-Sodium Tricks") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Hewan yang baru pulih dari perawatan atau stres lingkungan kerap menolak makan. Aroma asam glutamat alami DAZZLE PREMIX (3–4× palatabilitas umami) membantu memancing nafsu makan dan hidrasi air minum secara lembut.",
                     "Pets recovering from stress or minor procedures often refuse dry diets. DAZZLE PREMIX's natural glutamic umami (3–4× palatability boost) gently encourages eating and voluntary water drinking without heavy sodium.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-06-therapeutic-salon-k9-trust.jpg" alt="Therapeutic Pet Grooming Spa Coat and Tear-Free Care" loading="lazy"></div>' +
                '<span class="dzr-eyebrow is-orange">02 • PET SPA &amp; SALON GROOMING</span>' +
                '<h3 class="dzr-h3">' + tx("Kilau Bulu Omega-3 &amp; Bulu Wajah Lebih Bersih", "Visible Omega-3 Coat Sheen &amp; Cleaner Periocular Fur") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Groomer profesional memperhatikan perubahan kelembutan bulu ketika anjing/kucing mendapat EPA/DHA salmon murni, asam amino sulfur, serta perawatan internal noda air mata dari Soft Gen-2 Tear Stains.",
                     "Professional groomers notice softer coat texture and cleaner facial fur when pets receive marine EPA/DHA lipids, sulfur amino acids, and internal porphyrin care from 2nd-Gen Soft Tear Stains.") +
                '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-card">' +
              '<div>' +
                '<div class="dzr-visual-card" style="margin-bottom:18px;"><img src="./storage/rebuilt_s10/s10-02-petshop-70g-countertop-conversion.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-02-petshop-70g-countertop-conversion.jpg" alt="Pet Shop 70g Single-Meal Trial Handover" loading="lazy"></div>' +
                '<span class="dzr-eyebrow">03 • SEKOLAH PELATIHAN &amp; HOTEL</span>' +
                '<h3 class="dzr-h3">' + tx("Feses Padat Mudah Dibersihkan &amp; Minim Bau Amonia", "Firm Scoopable Stools &amp; Lower Indoor Ammonia Odor") + '</h3>' +
                '<p class="dzr-prose" style="font-size:14.2px;">' +
                  tx("Di sekolah pelatihan anjing dan hotel cattery, Sinbiotik 3 Galur + Yucca 60% membantu menjaga konsistensi feses tetap padat dan mengurangi bau tajam di ruang tertutup.",
                     "Across canine training schools and boarding catteries, 3-Strain Synbiotics plus 60% Yucca schidigera saponins help keep stools firm while curbing indoor odor.") +
                '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: TRIPLE VIDEO CINEMA — OFFICIAL BRAND FILM, OFFICIAL SHORTS & KOREAN TOP-10 COMPARISON */
      '<section id="rev-cinema" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("GALERI VIDEO LENGKAP • KANAL RESMI &amp; REFERENSI KOREA", "COMPLETE VIDEO SHOWCASE • OFFICIAL FILMS &amp; KOREAN BENCHMARK") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Tonton 3 Video DAZZLE: Film Nutrisi Resmi, Klip Tekstur Shorts &amp; Komparasi Pakan Kering Korea", "Watch All 3 Videos: Official Brand Film, Texture Shorts &amp; Korean Dry-Food Comparison") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Seluruh referensi video dari kanal resmi DAZZLE dan riset pasar Korea disatukan di bawah ini.",
              "All video links from DAZZLE's official channel and Korean market coverage are embedded below for direct viewing."
            ) +
          '</p>' +

          '<div class="dzr-grid-3">' +
            '<div class="dzr-video-card">' +
              '<div class="dzr-video-ratio">' +
                '<iframe src="' + cfg.videos.brandMainEmbed + '" title="DAZZLE Official Brand Film" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div class="dzr-visual-caption">' +
                '<strong>01 • FILM RESMI @DAZZLEPETFOOD</strong>' +
                '<span><a href="https://www.youtube.com/watch?v=wC9QEFcQPN8" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;text-decoration:none;">Buka di YouTube ↗</a></span>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-video-card">' +
              '<div class="dzr-video-ratio">' +
                '<iframe src="' + cfg.videos.brandShortsEmbed + '" title="DAZZLE Official YouTube Shorts" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div class="dzr-visual-caption">' +
                '<strong>02 • OFFICIAL SHORTS (TEKSTUR)</strong>' +
                '<span><a href="https://www.youtube.com/shorts/D8mCKuIfeig" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;text-decoration:none;">Buka Shorts ↗</a></span>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-video-card">' +
              '<div class="dzr-video-ratio">' +
                '<iframe src="' + cfg.videos.krTop10CompareEmbed + '" title="Korean Top 10 Dry Dog Food Comparison" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div class="dzr-visual-caption">' +
                '<strong>03 • KOMPARASI TOP-10 KOREA</strong>' +
                '<span><a href="https://www.youtube.com/watch?v=PETSk3cTBBE" target="_blank" rel="noopener" style="color:var(--dzr-pet-sky-dk);font-weight:700;text-decoration:none;">Buka di YouTube ↗</a></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: INTERACTIVE 48-HOUR HOME TRIAL & 7-DAY TRANSITION CHECKLIST (rebuilt_s05/s5-08) */
      '<section id="rev-trial-guide" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow is-orange">' + tx("PANDUAN PRAKTIS UJI COBA DI RUMAH", "INTERACTIVE 48-HOUR HOME TRIAL CHECKLIST") + '</span>' +
              '<h2 class="dzr-h2">' +
                tx("4 Hal yang Perlu Anda Amati Saat Menguji Sachet 70g / 40g DAZZLE pada Anjing atau Kucing Anda", "4 Simple Observations When Testing a 70g / 40g DAZZLE Trial Pack at Home") +
              '</h2>' +
              '<p class="dzr-prose">' +
                tx(
                  "Ikuti langkah evaluasi praktis yang populer di kalangan pemilik hewan di Korea dan Vietnam. Centang indikator berikut saat mencoba sachet pertama di rumah:",
                  "Follow the practical evaluation used by pet parents in Korea and Vietnam. Tick each box as you observe your pet over the first 48 hours:"
                ) +
              '</p>' +

              '<label class="dzr-trial-check' + (checkedSteps.c1 ? " is-checked" : "") + '">' +
                '<input type="checkbox" data-dzr-tchk="c1"' + (checkedSteps.c1 ? " checked" : "") + '>' +
                '<div><strong>' + tx("1. Respons Mengendus &amp; Lahap Pertama (Menit ke-1)", "1. Immediate Sniff &amp; First-Bite Enthusiasm (Minute 1)") + '</strong><div style="font-size:13.3px;color:var(--dzr-ink-muted);margin-top:3px;">' + tx("Aroma alami 99,15% minyak hewani DAZZLE PREMIX menarik perhatian tanpa bau amis menyengat.", "Natural 99.15% animal-oil DAZZLE PREMIX attracts interest without fishy or rancid odor.") + '</div></div>' +
              '</label>' +

              '<label class="dzr-trial-check' + (checkedSteps.c2 ? " is-checked" : "") + '">' +
                '<input type="checkbox" data-dzr-tchk="c2"' + (checkedSteps.c2 ? " checked" : "") + '>' +
                '<div><strong>' + tx("2. Kemudahan Mengunyah Tanpa Tersedak", "2. Comfortable Chewing &amp; Clean Bowl Pickup") + '</strong><div style="font-size:13.3px;color:var(--dzr-ink-muted);margin-top:3px;">' + tx("Kibble 5mm / 7mm / Segitiga Kucing / Kubus Lembut 18% pas dengan rahang dan minim serbuk debu.", "5mm, 7mm, Feline Triangle, or 18% Soft Cubes match jaw size cleanly with minimal bowl spillage.") + '</div></div>' +
              '</label>' +

              '<label class="dzr-trial-check' + (checkedSteps.c3 ? " is-checked" : "") + '">' +
                '<input type="checkbox" data-dzr-tchk="c3"' + (checkedSteps.c3 ? " checked" : "") + '>' +
                '<div><strong>' + tx("3. Keinginan Minum Air Putih yang Sehat", "3. Healthy Voluntary Water Drinking After Meals") + '</strong><div style="font-size:13.3px;color:var(--dzr-ink-muted);margin-top:3px;">' + tx("Rasa gurih asam glutamat alami mendukung hidrasi saluran kemih (terutama penting bagi kucing indoor).", "Savory glutamic umami naturally supports healthy water intake—especially helpful for indoor cats.") + '</div></div>' +
              '</label>' +

              '<label class="dzr-trial-check' + (checkedSteps.c4 ? " is-checked" : "") + '">' +
                '<input type="checkbox" data-dzr-tchk="c4"' + (checkedSteps.c4 ? " checked" : "") + '>' +
                '<div><strong>' + tx("4. Feses Padat Rapi (Grade 2,0–2,5) &amp; Bau Berkurang (24–48 Jam)", "4. Firm Well-Formed Stools (Grade 2.0–2.5) &amp; Milder Odor (24–48 Hrs)") + '</strong><div style="font-size:13.3px;color:var(--dzr-ink-muted);margin-top:3px;">' + tx("Sinbiotik 3 Galur + saponin Yucca 60% menghasilkan feses mudah diserok dan minim bau amonia.", "3-Strain Synbiotics + 60% Yucca saponins support easy-pickup stools and fresher indoor air.") + '</div></div>' +
              '</label>' +

              '<div id="dzr-trial-score-msg" style="margin-top:14px;padding:13px 16px;border-radius:12px;background:#FFFFFF;border:1.5px solid var(--dzr-border-sky);font-size:13.5px;font-weight:700;color:var(--dzr-pet-sky-dk);"></div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s05/s5-08-7day-microbiome-transition-bowls.jpg" data-dzr-zoom="./storage/rebuilt_s05/s5-08-7day-microbiome-transition-bowls.jpg" alt="7-Day Gradual Microbiome Feeding Transition Bowls" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>7-DAY MICROBIOME TRANSITION PROTOCOL</strong>' +
                '<span>' + tx("Hari 1–2 (25%) → Hari 3–4 (50%) → Hari 5–6 (75%) → Hari 7+ (100%)", "Days 1–2 (25%) → Days 3–4 (50%) → Days 5–6 (75%) → Day 7+ (100%)") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: VERIFIED 5-NATION ASIAN FOOTPRINT & OFFICIAL DIRECTORY (s4-10) */
      '<section id="rev-5nations" class="dzr-section is-deep">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("JEJAK INTERNASIONAL RESMI DAZZLE DI 5 NEGARA ASIA", "VERIFIED 5-COUNTRY ASIAN PRESENCE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Jaringan Resmi Korea, Vietnam, Malaysia, Thailand &amp; Indonesia", "Backed by an Established 5-Nation Asian Network Anchored in Indonesia by PT. SISTAR") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Berikut adalah lima pusat operasional dan distribusi regional DAZZLE di Asia yang terdaftar pada direktori internasional resmi.",
              "Below are DAZZLE's five regional hubs across East and Southeast Asia listed on the official international directory."
            ) +
          '</p>' +

          '<div class="dzr-hub-grid" style="margin-bottom:36px;">' +
            '<div class="dzr-hub-card"><small>01 • SOUTH KOREA HQ</small><strong>DAZZLE Co., Ltd.</strong><p>Seoul Forest Korea IT Center, Seongsuil-ro 12-gil, Seongdong-gu, Seoul + Korean HACCP Cleanroom Plant.</p></div>' +
            '<div class="dzr-hub-card"><small>02 • VIETNAM HUB</small><strong>DAZZLE Vietnam</strong><p>Gia Hoa Residential Area, 523 Do Xuan Hop St., Phuoc Long Ward, Ho Chi Minh City • Shopee Official 5.0★.</p></div>' +
            '<div class="dzr-hub-card"><small>03 • MALAYSIA HUB</small><strong>Agritech Enterprise Sdn. Bhd.</strong><p>Est. 1979 • Jalan Teknologi 3/5A, Kota Damansara, Petaling Jaya, Selangor (568 recorded import shipments).</p></div>' +
            '<div class="dzr-hub-card"><small>04 • THAILAND HUB</small><strong>JT International Corp.</strong><p>Sukhumvit Soi 13, North Klongtoey, Wattana, Bangkok 10110 • Specialty retail &amp; pet care distribution.</p></div>' +
            '<div class="dzr-hub-card is-id-hq"><small>05 • INDONESIA OFFICIAL HQ</small><strong>PT. SISTAR Indonesia</strong><p>sisPet Inc. (*sc) • No. 3 Jl. Setrasari Kulon 1, Bandung, West Java • WA: 081 394 411 002.</p></div>' +
          '</div>' +

          '<div class="dzr-visual-card">' +
            '<img src="./storage/rebuilt_s04/s4-10-korea-indonesia-corridor-pano.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-10-korea-indonesia-corridor-pano.jpg" alt="Korea to Southeast Asia &amp; Indonesia Official Pet Nutrition Corridor" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>KOREA → SOUTHEAST ASIA &amp; INDONESIA SUPPLY CORRIDOR</strong>' +
              '<span>' + tx("Standar Kualitas Pasar Domestik Korea (CFS) • Eksportir RCEP • Importir Resmi PT. SISTAR Indonesia", "Domestic Korean Free-Sale Standard (CFS) • RCEP Certified Origin • Official Importer PT. SISTAR Indonesia") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 06: HONEST PET-PARENT Q&A + PRESERVED ORIGINAL ARCHIVE GALLERY */
      '<section id="rev-qa" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TANYA-JAWAB TRANSPARAN PEMILIK ANJING &amp; KUCING", "TRANSPARENT PET-PARENT Q&amp;A") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Jawaban Jujur atas Pertanyaan yang Paling Sering Ditanyakan Sebelum Membeli", "Candid Answers to Common Questions Pet Parents Ask Before Switching") +
          '</h2>' +

          '<div style="max-width:920px;margin:28px 0 56px;">' + qaHtml + '</div>' +

          (REVIEW_ORIGINAL_IMAGES.length > 0
            ? '<div>' +
                '<h3 class="dzr-h3" style="margin-bottom:8px;">' + tx("Galeri Visual Produk &amp; Arsip Komunitas DAZZLE (Klik untuk Memperbesar)", "Preserved DAZZLE Product &amp; Lifestyle Archive Gallery (Click to Zoom)") + '</h3>' +
                '<p style="font-size:14px;color:var(--dzr-ink-muted);margin:0 0 20px;">' + tx("Foto-foto asli repositori DAZZLE dipertahankan lengkap untuk referensi visual Anda.", "Original visual assets from our DAZZLE repository preserved with click-to-zoom clarity.") + '</p>' +
                '<div class="dzr-rev-gallery" style="margin-bottom:40px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          '<div class="dzr-actions">' +
            '<a class="dzr-btn dzr-btn-primary" href="./shop.html">' + tx("Selanjutnya: Jelajahi Katalog Lengkap 5 Formula DAZZLE →", "Next: Browse Complete 5-Formula Catalog →") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="' + DZR.waLink(tx("Halo Tim Nutrisi DAZZLE Indonesia, saya sudah membaca halaman Ulasan Asia dan ingin menanyakan kemasan trial 70g/40g untuk hewan saya.", "Hello DAZZLE Indonesia Nutrition Team, after reading the Asian Reviews page I would like to ask about 70g/40g trial packs for my pet.")) + '" target="_blank" rel="noopener">💬 ' + tx("Minta Info Trial 70g/40g via WhatsApp", "Ask About 70g/40g Trial Packs (WA)") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    root.querySelectorAll("[data-dzr-country]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCountry = btn.getAttribute("data-dzr-country") || "all";
        renderFilteredReviews();
      });
    });

    root.querySelectorAll("[data-dzr-tchk]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var k = chk.getAttribute("data-dzr-tchk");
        checkedSteps[k] = !!chk.checked;
        var lbl = chk.closest ? chk.closest(".dzr-trial-check") : null;
        if (lbl) lbl.classList.toggle("is-checked", !!chk.checked);
        updateChecklistSummary();
      });
    });

    root.querySelectorAll(".dzr-qa-q").forEach(function (qBtn) {
      qBtn.addEventListener("click", function () {
        var wrapItem = qBtn.parentElement;
        var openNow  = wrapItem.classList.toggle("is-open");
        var iconEl   = qBtn.querySelector(".dzr-qa-icon");
        if (iconEl) iconEl.textContent = openNow ? "−" : "+";
      });
    });

    renderFilteredReviews();
    updateChecklistSummary();
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderReviewsPage();
      if (window.DZR) DZR.onLangChange(renderReviewsPage);
    });
  } else {
    renderReviewsPage();
    if (window.DZR) DZR.onLangChange(renderReviewsPage);
  }
})();