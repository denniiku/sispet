/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 16/20 — 20-Year Milestones, CEO Stewardship & O2O Commercial Ecosystem
   Target Pages: vision-mission.html, ceo-message.html (& id__ counterparts)
   - Default Bahasa Indonesia (ID) + Instant top-right ID | EN toggle
   ========================================================================== */
(function () {
  "use strict";

  var ECOSYSTEM_ORIGINAL_IMAGES = ["./storage/img_0021.png", "./storage/img_0022.png", "./storage/img_0001.png", "./storage/img_0033.jpg", "./storage/img_0034.jpg", "./storage/img_0035.jpg", "./storage/img_0036.jpg", "./storage/img_0037.jpg", "./storage/img_0039.jpg", "./storage/img_0017.png", "../storage/page_about/about-01-campus-hero.jpg", "../storage/page_about/about-02-milestone-20yr.jpg", "../storage/page_about/about-03-milestone-3yr-it.jpg", "../storage/page_about/about-04-milestone-2yr-rnd.jpg", "../storage/page_about/about-05-sislab-mycotoxin-nir.jpg", "../storage/page_about/about-06-sislab-amino-lipid.jpg", "../storage/page_about/about-07-sislab-24mo-retention.jpg", "../storage/page_about/about-08-sistar-medix-synergy.jpg", "../storage/page_about/about-09-korea-indonesia-hub.jpg", "../storage/page_about/about-10-onehealth-longevity.jpg"];

  function isCeoRoute() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "").toLowerCase();
    return seg.indexOf("ceo-message") !== -1;
  }

  function renderEcosystemPage() {
    var root = document.getElementById("dzr-ecosystem-mount");
    if (!root || !window.DZR) return;
    var tx      = DZR.tx;
    var cfg     = DZR.config;
    var ceoMode = isCeoRoute();

    var origGalleryHtml = ECOSYSTEM_ORIGINAL_IMAGES.map(function (src, idx) {
      return (
        '<div class="dzr-eco-imgbox">' +
          '<img src="' + src + '" data-dzr-zoom="' + src + '" alt="sisPet &amp; DAZZLE Vision Milestone Archive ' + (idx + 1) + '" loading="lazy">' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* QUICK JUMP ANCHOR BAR */
      '<div class="dzr-home-jumpbar"><div class="dzr-jump-inner">' +
        '<span class="dzr-jump-label">' + tx("20 THN &amp; EKOSISTEM:", "20-YR &amp; ECOSYSTEM:") + '</span>' +
        '<a href="#eco-milestones">' + tx("01. Jejak 20+ Tahun Kesehatan Hewan", "01. 20+ Year Pet Healthcare Milestones") + '</a>' +
        '<a href="#eco-stewardship">' + tx("02. Filosofi &amp; Pesan Kepemimpinan (*SC)", "02. Executive Stewardship &amp; Vision") + '</a>' +
        '<a href="#eco-platforms">' + tx("03. 6 Platform Digital &amp; O2O (sisPet.id – sisTV)", "03. 6 Digital &amp; O2O Platforms") + '</a>' +
        '<a href="#eco-11cities">' + tx("04. Jaringan 11 Kota Indonesia &amp; Koridor Korea", "04. 11-City Indonesian Network") + '</a>' +
        '<a href="#eco-archive">' + tx("05. Arsip Visual Asli", "05. Original Visual Archive") + '</a>' +
      '</div></div>' +

      /* HERO: 3-TAB ECOSYSTEM SUITE NAV + 20-YEAR HERITAGE OVERVIEW (s4-02) */
      '<section class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          '<nav class="dzr-eco-suite-nav" aria-label="sisPet Ecosystem Pages">' +
            '<a href="./sistar-brands.html">' + tx("1. Portofolio 9 Brand sisPet", "1. 9-Brand Portfolio") + '</a>' +
            '<a href="./pettech-solutions.html">' + tx("2. Kategori Veteriner, AI &amp; Pet-Tech", "2. Vet, AI &amp; Pet-Tech Solutions") + '</a>' +
            '<a class="is-current" href="./vision-mission.html">' + tx("3. 20 Thn Milestone &amp; Platform O2O", "3. 20-Yr Milestones &amp; O2O Platforms") + '</a>' +
          '</nav>' +

          '<div class="dzr-split">' +
            '<div>' +
              '<span class="dzr-eyebrow">' +
                (ceoMode
                  ? tx("PESAN KEPEMIMPINAN &amp; KOMITMEN KUALITAS • SISPET INC. (*SC)", "EXECUTIVE STEWARDSHIP &amp; QUALITY PLEDGE • SISPET INC. (*SC)")
                  : tx("20+ TAHUN DEDIKASI KESEHATAN HEWAN • MAKES MEANINGFUL DIFFERENCES IN LIFE", "20+ YEARS BELOVED IN PET HEALTHCARE • MAKES MEANINGFUL DIFFERENCES IN LIFE")) +
              '</span>' +
              '<h1 class="dzr-h1">' +
                tx(
                  "Dua Dekade Membangun Kepercayaan Pemilik Hewan, Klinik, Salon &amp; Ekosistem Digital O2O di Indonesia",
                  "Two Decades Building Everyday Trust Across Indonesian Pet Homes, Clinics, Salons &amp; O2O Platforms"
                ) +
              '</h1>' +
              '<p class="dzr-lead">' +
                tx(
                  "Perjalanan sisPet Inc. (*sc- sistar company) dan PT. SISTAR Indonesia berakar pada lebih dari 20 tahun pengalaman nyata di industri kesehatan hewan—mulai dari distribusi klinik &amp; pet shop nasional, pembuatan produk ODM Korea, pendirian perusahaan IT internal, hingga peluncuran pusat R&amp;D, AI PetTech, dan ekosistem platform digital terintegrasi.",
                  "The journey behind sisPet Inc. (*sc- sistar company) and PT. SISTAR Indonesia spans more than 20 years of hands-on pet-healthcare execution—evolving from nationwide clinic and retail distribution and Korean ODM manufacturing into in-house IT engineering, AI PetTech, R&amp;D formulation, and integrated O2O commerce platforms."
                ) +
              '</p>' +
              '<div class="dzr-actions">' +
                '<a class="dzr-btn dzr-btn-primary" href="#eco-milestones">' + tx("Lihat Tonggak Sejarah 20 Tahun ↓", "Explore 20-Year Milestone Timeline ↓") + '</a>' +
                '<a class="dzr-btn dzr-btn-outline" href="#eco-platforms">' + tx("Jelajahi 6 Platform O2O sisPet.id ↓", "Inspect 6 O2O Digital Platforms ↓") + '</a>' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s04/s4-02-korean-clinical-rd-heritage.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-02-korean-clinical-rd-heritage.jpg" alt="20-Year Korean-Indonesian Pet Healthcare Heritage and R&amp;D Center">' +
              '<div class="dzr-visual-caption">' +
                '<strong>SISTARCOMPANY.COM • MAKES MEANINGFUL DIFFERENCES IN LIFE</strong>' +
                '<span>' + tx("20+ Thn Distribusi &amp; ODM • Divisi IT Internal • AI PetTech &amp; R&amp;D Center", "20+ Yrs Distribution &amp; ODM • In-House IT • AI PetTech &amp; R&amp;D Center") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 01: 4-ERA 20-YEAR MILESTONE TIMELINE */
      '<section id="eco-milestones" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("TONGGAK EVOLUSI 20+ TAHUN SISPET &amp; PT. SISTAR INDONESIA", "20+ YEAR EVOLUTION TIMELINE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Dari Distribusi Nasional &amp; ODM Korea Menuju Ekosistem AI PetTech Terintegrasi", "From Nationwide Distribution &amp; Korean ODM to an Integrated AI PetTech Ecosystem") +
          '</h2>' +

          '<div class="dzr-mile-grid">' +
            '<article class="dzr-mile-card">' +
              '<div>' +
                '<span class="dzr-mile-era">ERA 01 • 20+ YEARS HERITAGE</span>' +
                '<h3>' + tx("20+ Tahun Distribusi Kesehatan Hewan, ODM &amp; Jaringan Nasional", "20+ Years in Pet Healthcare, ODM &amp; Nationwide Sales") + '</h3>' +
                '<p>' + tx("Membangun jaringan distribusi lintas pulau di Indonesia untuk klinik dokter hewan, pet shop, salon grooming, dan bisnis peternakan, disertai pengalaman manufaktur ODM dan warisan layanan Iruka PetCare Group.", "Established multi-island Indonesian distribution serving veterinary clinics, specialty pet shops, grooming salons, and animal health partners alongside Korean ODM sourcing and Iruka PetCare operations.") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-mile-card">' +
              '<div>' +
                '<span class="dzr-mile-era">ERA 02 • DIGITAL FOUNDATION</span>' +
                '<h3>' + tx("Pendirian Perusahaan IT Internal &amp; Arsitektur E-Commerce", "Dedicated In-House IT Company &amp; Digital Commerce Stack") + '</h3>' +
                '<p>' + tx("Mendirikan kapabilitas rekayasa perangkat lunak internal untuk membangun sistem manajemen rantai pasok, CRM kemitraan, serta fondasi platform sisPet.id dan sisMarket.id.", "Established dedicated in-house IT engineering capabilities to build proprietary supply-chain tools, partner CRM workflows, and the digital architecture behind sisPet.id and sisMarket.id.") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-mile-card">' +
              '<div>' +
                '<span class="dzr-mile-era">ERA 03 • AI PETTECH &amp; R&amp;D</span>' +
                '<h3>' + tx("Peluncuran Penuh AI PetTech, Manufaktur &amp; Pusat R&amp;D (sisLab)", "Full-Scale AI PetTech, Manufacturing &amp; R&amp;D Center Launch") + '</h3>' +
                '<p>' + tx("Mengintegrasikan formulasi nutrisi berbasis sains (N.B.S., Scarlett, Forever-Young, DAZZLE), sinergi diagnostik medis sistar-medix, serta perdagangan cerdas berbasis AI dan sistem toko terdekat sisCart O2O.", "Launched full-scale AI PetTech, R&amp;D formulation (N.B.S., Scarlett, Forever-Young, DAZZLE), sistar-medix diagnostic synergy, and location-linked sisCart O2O retail enablement.") + '</p>' +
              '</div>' +
            '</article>' +

            '<article class="dzr-mile-card">' +
              '<div>' +
                '<span class="dzr-mile-era">ERA 04 • CONSUMER &amp; O2O TRUST</span>' +
                '<h3>' + tx("Standar Baru Transparansi Nutrisi Konsumen &amp; Ekosistem O2O", "Consumer-First Nutritional Transparency &amp; Unified O2O Ecosystem") + '</h3>' +
                '<p>' + tx("Menghadirkan DAZZLE langsung bagi pemilik hewan Indonesia dengan transparansi biokimia penuh, uji coba sachet 70g/40g, pengiriman batch segar Korea, serta integrasi bertahap menuju super-hub sisMall.id &amp; mall.sisTV.id.", "Bringing DAZZLE to Indonesian pet parents with transparent nutritional proof, 70g/40g single-meal trial access, fresh-batch Korean imports, and unified O2O shopping across sisPet.id, sisMall.id, and mall.sisTV.id.") + '</p>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 02: EXECUTIVE STEWARDSHIP & VISION MESSAGE (s4-09) */
      '<section id="eco-stewardship" class="dzr-section is-sage">' +
        '<div class="dzr-container">' +
          '<div class="dzr-split">' +
            '<div class="dzr-ceo-letter">' +
              '<span class="dzr-eyebrow is-orange">' + tx("KOMITMEN KEPEMIMPINAN • VISION &amp; STEWARDSHIP", "EXECUTIVE STEWARDSHIP &amp; CONSUMER PROMISE") + '</span>' +
              '<h2 class="dzr-h2" style="font-size:clamp(23px,2.5vw,31px);">' +
                tx("\"Makes Meaningful Differences in Life\" — Janji Kami pada Setiap Mangkuk Hewan Kesayangan Anda", "\"Makes Meaningful Differences in Life\" — Our Pledge Behind Every Bowl You Serve") +
              '</h2>' +
              '<blockquote class="dzr-ceo-quote">' +
                tx(
                  "\"Bagi kami, makanan hewan peliharaan bukan sekadar komoditas perdagangan—melainkan fondasi kesehatan harian bagi anggota keluarga yang tidak bisa berbicara sendiri ketika pakannya teroksidasi atau sulit dicerna.\"",
                  "\"To us, companion-animal nutrition is never just a trading commodity—it is the daily health foundation for a family member who cannot speak up when food is oxidized or poorly digested.\""
                ) +
              '</blockquote>' +
              '<p class="dzr-prose">' +
                tx(
                  "Selama lebih dari dua dekade melayani klinik dokter hewan, salon grooming, pet shop, dan keluarga pencinta hewan di Indonesia, kami menyaksikan langsung betapa besarnya perubahan yang dihasilkan oleh bahan baku bersih (standar target 0% VBN), keseimbangan mikrobioma usus, serta kemasan kedap NO AIR-HOLE yang tahan iklim tropis.",
                  "Across two decades working alongside Indonesian veterinarians, professional groomers, boutique pet shops, and devoted pet parents, we have seen firsthand how clean raw materials (0% VBN freshness targets), balanced gut synbiotics, and tropical NO AIR-HOLE barrier packaging support everyday vitality."
                ) +
              '</p>' +
              '<p class="dzr-prose" style="margin-bottom:0;">' +
                tx(
                  "Melalui PT. SISTAR Indonesia dan sisPet Inc. (*sc- sistar company), kami berkomitmen membuka seluruh data teknis, menyediakan sachet uji coba 70g &amp; 40g secara jujur, serta membangun ekosistem kemitraan yang sehat dan berkelanjutan.",
                  "Through PT. SISTAR Indonesia and sisPet Inc. (*sc- sistar company), we remain committed to publishing complete technical specifications, offering honest 70g &amp; 40g trial sachets, and nurturing a fair, enduring partnership ecosystem."
                ) +
              '</p>' +
              '<div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--dzr-border);font-size:13.5px;font-weight:800;color:var(--dzr-ink);">' +
                'sisPet Inc., *sc- sistar company &amp; PT. SISTAR Indonesia Stewardship Desk' +
              '</div>' +
            '</div>' +

            '<div class="dzr-visual-card">' +
              '<img src="./storage/rebuilt_s04/s4-09-ceo-executive-stewardship.jpg" data-dzr-zoom="./storage/rebuilt_s04/s4-09-ceo-executive-stewardship.jpg" alt="Executive Pet Healthcare Stewardship at sisPet Inc. and PT. SISTAR Indonesia" loading="lazy">' +
              '<div class="dzr-visual-caption">' +
                '<strong>PT. SISTAR INDONESIA • BANDUNG HQ</strong>' +
                '<span>' + tx("No. 3 Jl. Setrasari Kulon 1, Bandung • Tata Kelola Transparan", "No. 3 Jl. Setrasari Kulon 1, Bandung • Long-Term Consumer &amp; Partner Trust") + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 03: 6 DIGITAL & O2O PLATFORMS (sisPet.id, sisCart/s-Quick, sisMarket.id, sisMall.id, mall.sisTV.id, EduSis/Iruka Academy) */
      '<section id="eco-platforms" class="dzr-section is-white">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("ARSITEKTUR 6 PLATFORM DIGITAL &amp; O2O (*SC ECOSYSTEM)", "6 INTEGRATED DIGITAL, BROADCAST &amp; O2O PLATFORMS") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Mandiri di Setiap Kanal, Terintegrasi demi Kemudahan Pemilik Hewan &amp; Pertumbuhan Toko Mitra", "Independent Specialty Platforms Integrated for Pet-Parent Convenience &amp; Local Partner Growth") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Ekosistem komersial *SC dirancang agar pemilik hewan dapat berbelanja resmi dengan nyaman, sementara pet shop lokal, groomer bersertifikat, dan kreator/selebritas ikut bertumbuh bersama.",
              "Our commercial platform family is architected so pet parents enjoy convenient authentic access while neighborhood pet shops, certified groomers, and animal-loving creators grow together."
            ) +
          '</p>' +

          '<div class="dzr-plat-grid">' +
            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-or">sis</span><span class="pw-bl">Pet</span><span style="font-size:15px;color:#0284C7;">.id</span></div>' +
                '<div class="dzr-plat-tag">Day-Delivery Online PetShop &amp; Brand Story Hub</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Platform belanja resmi langsung bagi pemilik anjing &amp; kucing di Indonesia dengan fokus pengiriman cepat harian, cerita nutrisi mendalam setiap brand (DAZZLE, Scarlett, Forever-Young, NBS), serta akses mudah paket uji coba.",
                     "Official direct-to-pet-parent online pet shop featuring rapid day-delivery service, transparent brand nutrition stories, and easy access to DAZZLE 70g/40g trial packs.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="' + cfg.domains.sisPetId + '" target="_blank" rel="noopener">sisPet.id ↗</a>' +
            '</article>' +

            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-or">sisCart</span> <span class="pw-gn" style="font-size:16px;">+ s-Quick</span></div>' +
                '<div class="dzr-plat-tag">\"Shop Nearby\" Local O2O Map &amp; Instant Fulfilment</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Menghubungkan pencarian online pemilik hewan langsung ke pet shop atau klinik mitra resmi terdekat di peta ('One Shop on Map'), sehingga pelanggan menerima barang lebih cepat sambil mendukung omzet toko fisik lokal.",
                     "Connects online pet-parent orders to the nearest authorized neighborhood pet shop or clinic on the map—enabling rapid local fulfillment while driving traffic to physical partner stores.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="./b2b-partnership.html">' + tx("Info Toko Mitra sisCart →", "sisCart Partner Info →") + '</a>' +
            '</article>' +

            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-or">sisMarket</span><span style="font-size:15px;color:#0284C7;">.id</span></div>' +
                '<div class="dzr-plat-tag">Grosir • B2B Membership, GroupBuy &amp; Wholesale</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Portal pengadaan grosir berkeanggotaan tertutup bagi pet shop, klinik hewan, salon grooming, cattery/kennel, dan reseller—menawarkan skema GroupBuy dan Volume-Wise Deal dengan harga grosir terproteksi.",
                     "Closed-membership B2B wholesale procurement hub for pet shops, clinics, salons, breeders, and resellers—offering structured GroupBuy and Volume-Wise commercial tiers.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="' + cfg.domains.sisMarketId + '" target="_blank" rel="noopener">sisMarket.id ↗</a>' +
            '</article>' +

            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-or">sisMall</span><span style="font-size:15px;color:#0284C7;">.id</span></div>' +
                '<div class="dzr-plat-tag">Curated Multi-Category Online Shopping Mall</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Pusat perbelanjaan online terkurasi yang menyatukan berbagai lini bisnis gaya hidup, kesehatan, kecantikan (sisMii.id), dan perawatan hewan dari grup *SC dalam satu pengalaman belanja.",
                     "Curated multi-category online shopping destination progressively integrating *SC's pet healthcare, wellness, beauty (sisMii.id), and project collections under one roof.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="' + cfg.domains.sisMallId + '" target="_blank" rel="noopener">sisMall.id ↗</a>' +
            '</article>' +

            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-or">mall.sisTV</span><span style="font-size:15px;color:#0284C7;">.id</span></div>' +
                '<div class="dzr-plat-tag">SISTAR Broadcasting • Creator &amp; Celebrity Commerce</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Platform video edukasi, siaran langsung YouTube/SNS, dan kolaborasi toko khusus selebritas &amp; influencer pencinta hewan (termasuk edisi kemasan ODM khusus dan bagi hasil bersama sisPet.id).",
                     "Interactive video broadcasting, pet-care live streams, and dedicated celebrity/influencer storefronts featuring co-branded ODM editions and transparent revenue sharing.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="' + cfg.domains.sisTvId + '" target="_blank" rel="noopener">mall.sisTV.id ↗</a>' +
            '</article>' +

            '<article class="dzr-plat-card">' +
              '<div>' +
                '<div class="dzr-plat-word"><span class="pw-gn">EduSis</span> <span style="font-size:16px;color:#0F172A;">× IruKa School</span></div>' +
                '<div class="dzr-plat-tag">e-Learning, Groomer Certification &amp; Salon Career</div>' +
                '<p style="font-size:14px;line-height:1.72;color:var(--dzr-ink-body);margin:0 0 18px;">' +
                  tx("Kurikulum pelatihan digital (e-Learning + Zoom Live + praktik salon) dan program sertifikasi profesi groomer bersama asosiasi—mencetak groomer terlatih yang mampu memberi edukasi nutrisi &amp; estetika bulu.",
                     "Structured e-learning modules, live hands-on workshops, and professional groomer certification programs elevating salon service quality and pet-parent nutritional counseling.") +
                '</p>' +
              '</div>' +
              '<a class="dzr-btn dzr-btn-outline" style="width:100%;" href="./contact-us.html">' + tx("Tanya Program Akademi &amp; Lisensi →", "Inquire Academy &amp; Licensing →") + '</a>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 04: 11-CITY INDONESIAN COVERAGE & KOREA-INDONESIA CORRIDOR (s10-10) */
      '<section id="eco-11cities" class="dzr-section is-deep">' +
        '<div class="dzr-container">' +
          '<span class="dzr-eyebrow">' + tx("JANGKAUAN DISTRIBUSI &amp; LAYANAN NASIONAL PT. SISTAR INDONESIA", "NATIONWIDE INDONESIAN DISTRIBUTION &amp; FIELD COVERAGE") + '</span>' +
          '<h2 class="dzr-h2">' +
            tx("Berpusat di Bandung, Melayani 11 Koridor Kota Utama &amp; Pengiriman Nasional di Seluruh Indonesia", "Headquartered in Bandung, Serving 11 Key Indonesian Urban Nodes &amp; Multi-Island Logistics") +
          '</h2>' +
          '<p class="dzr-lead">' +
            tx(
              "Didukung tim komersial lapangan, divisi registrasi (Team RA), layanan pelanggan &amp; logistik (Team CS), serta kemitraan sub-distributor regional untuk menyalurkan batch segar DAZZLE bagi pemilik hewan dan toko mitra.",
              "Supported by regional sales teams, regulatory affairs (Team RA), procurement-logistics coordination (Team CS), and sub-distributor alliances connecting Korean fresh batches across Indonesia."
            ) +
          '</p>' +

          '<div class="dzr-city-grid" style="margin-bottom:36px;">' +
            '<div class="dzr-city-chip"><strong>BDG • HQ</strong><span>Bandung (PT. SISTAR HQ)</span></div>' +
            '<div class="dzr-city-chip"><strong>JKT</strong><span>DKI Jakarta Metro</span></div>' +
            '<div class="dzr-city-chip"><strong>BGR • TGR • BKS</strong><span>Bogor • Tangerang • Bekasi</span></div>' +
            '<div class="dzr-city-chip"><strong>SMR</strong><span>Semarang &amp; Jawa Tengah</span></div>' +
            '<div class="dzr-city-chip"><strong>SBY</strong><span>Surabaya &amp; Jawa Timur</span></div>' +
            '<div class="dzr-city-chip"><strong>BLI</strong><span>Bali &amp; Nusa Tenggara</span></div>' +
            '<div class="dzr-city-chip"><strong>MDN</strong><span>Medan &amp; Sumatera Utara</span></div>' +
            '<div class="dzr-city-chip"><strong>PTA / KLM</strong><span>Kalimantan Corridor</span></div>' +
            '<div class="dzr-city-chip"><strong>SLW</strong><span>Makassar &amp; Sulawesi</span></div>' +
          '</div>' +

          '<div class="dzr-visual-card">' +
            '<img src="./storage/rebuilt_s10/s10-10-six-region-indonesia-logistics-pano.jpg" data-dzr-zoom="./storage/rebuilt_s10/s10-10-six-region-indonesia-logistics-pano.jpg" alt="Six-Region Indonesian Pet Healthcare Distribution Panorama" loading="lazy">' +
            '<div class="dzr-visual-caption">' +
              '<strong>INDONESIA MULTI-ISLAND DISTRIBUTION NETWORK</strong>' +
              '<span>' + tx("Jabodetabek • Jawa Barat • Jawa Tengah • Jawa Timur • Bali • Sumatera • Kalimantan • Sulawesi", "Jabodetabek • West/Central/East Java • Bali • Sumatra • Kalimantan • Sulawesi") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SECTION 05: PRESERVED ORIGINAL ARCHIVE GALLERY & PARTNERSHIP BRIDGE */
      '<section id="eco-archive" class="dzr-section is-porcelain">' +
        '<div class="dzr-container">' +
          (ECOSYSTEM_ORIGINAL_IMAGES.length > 0
            ? '<div style="margin-bottom:44px;">' +
                '<span class="dzr-eyebrow">' + tx("ARSIP VISUAL VISI, MISI &amp; MILESTONE ASLI", "PRESERVED VISION, MISSION &amp; HERITAGE VISUAL ARCHIVE") + '</span>' +
                '<h2 class="dzr-h2">' + tx("Galeri Dokumentasi Visual Asli (Klik Gambar untuk Memperbesar)", "Original Heritage &amp; Vision Visuals Preserved Intact (Click to Zoom)") + '</h2>' +
                '<div class="dzr-eco-gallery" style="margin-top:20px;">' + origGalleryHtml + '</div>' +
              '</div>'
            : '') +

          '<div class="dzr-actions">' +
            '<a class="dzr-btn dzr-btn-primary" href="./b2b-partnership.html">🤝 ' + tx("Selanjutnya: Buka Halaman Partnership Resmi →", "Next: Open Official Partnership Program →") + '</a>' +
            '<a class="dzr-btn dzr-btn-orange" href="./shop.html">' + tx("Jelajahi 5 Formula DAZZLE →", "Browse 5 DAZZLE Formulas →") + '</a>' +
            '<a class="dzr-btn dzr-btn-outline" href="./contact-us.html">' + tx("Hubungi Tim Konsultasi →", "Contact Care &amp; Partnership Desk →") + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderEcosystemPage();
      if (window.DZR) DZR.onLangChange(renderEcosystemPage);
    });
  } else {
    renderEcosystemPage();
    if (window.DZR) DZR.onLangChange(renderEcosystemPage);
  }
})();