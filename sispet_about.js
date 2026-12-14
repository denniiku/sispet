/* ==========================================================================
   sispet.sistarcompany.com — Stage 6 20-Yr Heritage, Milestone & Ecosystem
   Connects sisPet Inc. (*sc- sistar company), PT. SISTAR Indonesia,
   sistarcompany.com, sistar-medix.sistarcompany.com & O2O Platforms
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SISPET_CORP_DATA;
  var CORP = window.SISPET_CORP;
  if (!DATA || !CORP) return;

  var COPY = {
    en: {
      heroKicker: "ABOUT SISPET INC., *SC- SISTAR COMPANY • PT. SISTAR INDONESIA",
      heroTitle: "20 Years Beloved — Dedicated to <em>Pet Healthcare, R&amp;D Manufacturing &amp; AI Commerce</em>",
      heroDesc: "Guided by SISTAR Company's founding philosophy ('Makes Meaningful Differences in Life'), we have spent two decades building nationwide animal healthcare distribution, ODM manufacturing, and specialized clinic/salon networks—now accelerated by our dedicated IT company (3 years ago) and AI PetTech, Manufacturing & R&D Center (2 years ago).",
      heroBtnMile: "20-Year Milestone Timeline",
      heroBtnGroup: "SISTAR Corporate Family",
      heroBtnMedix: "SISTAR Medix ↗",

      mileKicker: "01 • 20-YEAR TRANSFORMATION & V-SPIRAL MILESTONE",
      mileTitle: "Two Decades of Execution — <em>Leaping into the AI Pet-Tech Era</em>",
      mileDesc: "Rather than resting on 20 years of traditional distribution success, SISTAR proactively crossed the Innovation Window—investing in in-house software engineering, AI trading, and R&D manufacturing.",
      timeline: [
        {
          era: "PHASE 01 • 20+ YEARS FOUNDATION",
          badge: "20 Years Beloved",
          title: "Dedicated to Animal Healthcare, Distribution & ODM Origins",
          desc: "Established trusted multi-brand importation, veterinary hospital & pet shop supply networks, and early ODM/OEM product development across Korea, Indonesia, and regional markets. Built long-standing partnerships with respected veterinary biological, diagnostic, petfood, and grooming principals.",
          highlight: false
        },
        {
          era: "PHASE 02 • NATIONWIDE & O2O EXPANSION",
          badge: "Nationwide Network",
          title: "Multi-City Offline Coverage, IRUKA PetCare & Online Commerce",
          desc: "Expanded direct B2B coverage across key Indonesian commercial regions (Jabodetabek, Bandung, Semarang, Surabaya, Medan, Bali, Sulawesi) while scaling IRUKA PetCare Group (P.I.K., Grooming School, Pet Travel Indonesia) and launching curated day-delivery pet e-commerce (sisPet.id).",
          highlight: false
        },
        {
          era: "PHASE 03 • 3 YEARS AGO",
          badge: "IT Subsidiary Founded",
          title: "Establishment of Dedicated IT Engineering Company",
          desc: "Founded an independent in-house IT company to engineer proprietary commercial and O2O platforms—building sisMarket.id (B2B wholesale & group-buying), sisMall.id, sisCart + s-Quick (map-based store/salon booking & WA dispatch), sisTV.id live commerce, and EduSis e-learning.",
          highlight: true
        },
        {
          era: "PHASE 04 • 2 YEARS AGO",
          badge: "AI PetTech • Mfg • R&D",
          title: "Full-Scale Launch of AI PetTech, Manufacturing & R&D Center (sisLab)",
          desc: "Launched full-scale AI PetTech solutions, dedicated manufacturing operations, and our Pet Healthcare R&D Center—enabling scientific clinical/botanical/Ayurvedic formulations, Standardized Therapeutic Grooming protocols, and volume-wise AI trading.",
          highlight: true
        },
        {
          era: "PHASE 05 • 2026 & GLOBAL HORIZON",
          badge: "Global Brand & AI Hub",
          title: "sisPet Inc. (*sc- sistar company) — 8 Brands & 9 Supply Pillars",
          desc: "Operating as a full-spectrum multi-brand supplier, distributor, and co-development partner uniting 8 signature SISTAR brands (including Scarlett the Cat, Forever Young Dog, N.B.S., IruKa is Back & Dazzle) with cross-border B2B and ODM partners worldwide.",
          highlight: true
        }
      ],

      famKicker: "02 • CORPORATE GROUP & MEDICAL SYNERGY",
      famTitle: "The <em>SISTAR</em> Corporate &amp; Healthcare Architecture",
      famDesc: "sisPet Inc. operates within a tightly integrated corporate group uniting human/veterinary medical diagnostics, regional Indonesian headquarters, and brand-specific B2B portals.",
      entities: [
        {
          tag: "PARENT CORPORATE GROUP",
          name: "SISTAR Company (*SC)",
          domain: "sistarcompany.com",
          url: "https://sistarcompany.com",
          desc: "Group headquarters overseeing cross-border healthcare, bioscience, beauty, and animal wellness divisions across Korea, Indonesia, and global hubs under the mission 'Makes Meaningful Differences in Life'.",
          cta: "Visit sistarcompany.com ↗"
        },
        {
          tag: "INDONESIA OPERATIONAL HQ",
          name: "PT. SISTAR Indonesia",
          domain: "sistarcompany.com/pt-sistar-indonesia/",
          url: "https://sistarcompany.com/pt-sistar-indonesia/",
          desc: "Official Indonesian legal entity managing importation, Regulatory Affairs (Team RA), warehousing, Team CS/SCM logistics, and nationwide B2B sales teams serving clinics, pet shops, salons, and regional distributors.",
          cta: "View PT. SISTAR Indonesia ↗"
        },
        {
          tag: "MEDICAL & DIAGNOSTIC SISTER DIVISION",
          name: "SISTAR Medix",
          domain: "sistar-medix.sistarcompany.com",
          url: "https://sistar-medix.sistarcompany.com",
          desc: "Specialized medical devices, diagnostics, and healthcare division providing clinical technology, rapid POC diagnostic synergy, and quality assurance standards shared with sisPet Veterinary Diagnostics.",
          cta: "Visit sistar-medix ↗"
        },
        {
          tag: "DEDICATED SUPER-PREMIUM SUB-PORTAL",
          name: "DAZZLE Indonesia B2B Portal",
          domain: "sispet.sistarcompany.com/dazzle/",
          url: "/dazzle/",
          desc: "Live clinical & B2B merchandising showcase for DAZZLE 100% Korean Super-Premium Pet Nutrition (SAJO DONGAONE 70-Yr HACCP Plant, 100% Pork-Free, Small Breed 5mm, and 70g×150 trial system).",
          cta: "Open DAZZLE Portal →"
        }
      ],

      platKicker: "03 • PROPRIETARY DIGITAL, O2O & ACADEMY CONSTELLATION",
      platTitle: "Six Interconnected Platforms Built by Our <em>IT &amp; AI Division</em>",
      platDesc: "Designed under our 'Easy & Best' philosophy—operating independently by market focus while integrating seamlessly into one commercial ecosystem.",
      platforms: [
        ["B2B AI WHOLESALE", "sisMarket.id", "Volume-wise AI B2B trading, pallet/container procurement, and regional group-buying across Pet, PetClinic & Livestock."],
        ["DAY-DELIVERY PET MALL", "sisPet.id → sisMall.id", "Curated online shopping mall featuring Day Delivery, Smart-Buy story bundles, and Weekly Selected trend items."],
        ["MAP O2O BOOKING CRM", "sisCart + s-Quick", "Places partner Pet Shops & Grooming Salons on the digital map with instant WhatsApp order/appointment dispatch."],
        ["BROADCASTING & CELEBS", "sisTV.id (mall.sisTV.id)", "Video commerce & celebrity/influencer co-branded playlists converting viewers directly into brand & reseller sales."],
        ["ACADEMY & E-LEARNING", "EduSis & IruKa School", "Online/Zoom + offline grooming & veterinary counseling curriculum, licensing programs, and specialist certification."],
        ["PROFESSIONALS & LIFESTYLE", "sisMii.id & ILoveIruka.com", "Professional network, therapeutic grooming community, pet hotel/daycare, and Pet Travel Indonesia relocation services."]
      ],

      ethosKicker: "04 • OPERATING PRINCIPLES & SPECIALIZED TEAMS",
      ethosTitle: "Principled B2B Governance — <em>Why Partners Trust SISTAR for Decades</em>",
      ethosDesc: "Behind our brands and AI platforms stands a disciplined organization structured across Commercial Pet Biz, Team Iruka, Team Online/IT, Team RA (Regulatory Affairs), Team CS/SCM, and Finance.",
      ethos: [
        ["PRINCIPLE 01 • AGREEMENT INTEGRITY", "100% Agreement-Driven Trust", "Clear commercial terms, transparent payment & delivery commitments, and unwavering legal/regulatory compliance for sustainable long-term partnerships."],
        ["PRINCIPLE 02 • REGULATORY & QC", "Dedicated Team RA & sisLab R&D", "Complete export/import health certificates, accredited laboratory COAs, cold-chain validation, and Post-Market Survey (PMS) quality tracking."],
        ["PRINCIPLE 03 • POSITIVE SUPPLY CHAIN", "Synchronized Team CS, Forecast & Logistics", "Tightly coordinated rolling forecasts, warehousing, stock rotation, and local delivery upgrades so partners never suffer broken supply chains."],
        ["PRINCIPLE 04 • RELENTLESS UPGRADING", "Out-of-the-Box Thinking ('Easy & Best')", "Combining patient marathon persistence (WooGongYiSan) with continuous AI, product ODM, and channel marketing innovation."]
      ]
    },

    id: {
      heroKicker: "TENTANG SISPET INC., *SC- SISTAR COMPANY • PT. SISTAR INDONESIA",
      heroTitle: "20 Tahun Dipercaya — Dedikasi Penuh pada <em>Kesehatan Hewan, Manufaktur R&amp;D &amp; AI Commerce</em>",
      heroDesc: "Berlandaskan filosofi SISTAR Company ('Makes Meaningful Differences in Life'), kami telah membangun jaringan distribusi kesehatan hewan nasional, manufaktur ODM, serta ekosistem klinik/salon selama dua dekade—kini dipercepat oleh perusahaan IT khusus (3 tahun lalu) serta Pusat R&D, Manufaktur & AI PetTech (2 tahun lalu).",
      heroBtnMile: "Milestone 20 Tahun",
      heroBtnGroup: "Grup Korporasi SISTAR",
      heroBtnMedix: "SISTAR Medix ↗",

      mileKicker: "01 • TRANSFORMASI 20 TAHUN & KURVA INOVASI V-SPIRAL",
      mileTitle: "Dua Dekade Eksekusi Nyata — <em>Melompat ke Era AI Pet-Tech</em>",
      mileDesc: "Tidak berhenti pada keberhasilan distribusi konvensional selama 20 tahun, SISTAR melampaui jendela inovasi melalui pendirian perusahaan IT mandiri, perdagangan AI, dan fasilitas R&D manufaktur.",
      timeline: [
        {
          era: "FASE 01 • FONDASI 20+ TAHUN",
          badge: "20 Tahun Dipercaya",
          title: "Dedikasi Kesehatan Hewan, Jaringan Distribusi & Awal ODM",
          desc: "Membangun kepercayaan pasar melalui impor multi-brand, suplai rumah sakit hewan & pet shop, serta pengembangan produk ODM/OEM lintas Korea, Indonesia, dan regional bersama prinsipal vaksin, diagnostik, pakan, dan grooming ternama.",
          highlight: false
        },
        {
          era: "FASE 02 • EKSPANSI NASIONAL & O2O",
          badge: "Jaringan Nasional",
          title: "Cakupan Kota Utama Indonesia, IRUKA PetCare & Bisnis Online",
          desc: "Memperluas distribusi B2B langsung di Jabodetabek, Bandung, Semarang, Surabaya, Medan, Bali, hingga Sulawesi—seraya mengembangkan IRUKA PetCare Group (P.I.K., Sekolah Grooming, Pet Travel Indonesia) dan e-commerce sisPet.id.",
          highlight: false
        },
        {
          era: "FASE 03 • 3 TAHUN LALU",
          badge: "Pendirian Perusahaan IT",
          title: "Pendirian Perusahaan Teknologi Informasi (IT) Khusus",
          desc: "Mendirikan perusahaan IT mandiri untuk membangun infrastruktur digital internal: sisMarket.id (grosir B2B & group-buy), sisMall.id, sisCart + s-Quick (booking peta O2O toko/salon), live commerce sisTV.id, dan e-learning EduSis.",
          highlight: true
        },
        {
          era: "FASE 04 • 2 TAHUN LALU",
          badge: "AI PetTech • Mfg • R&D",
          title: "Peluncuran Penuh AI PetTech, Manufaktur & Pusat R&D (sisLab)",
          desc: "Merilis penuh solusi AI PetTech, lini manufaktur mandiri, dan Pusat R&D Kesehatan Hewan—menghadirkan formulasi klinis/botani/Ayurveda, standar protokol Therapeutic Grooming, serta sistem perdagangan volume berbasis AI.",
          highlight: true
        },
        {
          era: "FASE 05 • 2026 & HORISON GLOBAL",
          badge: "Rumah Brand & AI Hub",
          title: "sisPet Inc. (*sc- sistar company) — 8 Brand & 9 Pilar Suplai",
          desc: "Beroperasi sebagai pemasok multi-brand, distributor one-stop, dan mitra pengembangan produk yang menyatukan 8 brand utama SISTAR (Scarlett the Cat, Forever Young Dog, N.B.S., IruKa is Back, Dazzle, dll.) bagi mitra B2B & ODM global.",
          highlight: true
        }
      ],

      famKicker: "02 • GRUP KORPORASI & SINERGI MEDIS",
      famTitle: "Arsitektur Korporasi <em>SISTAR</em> &amp; Kesehatan Terpadu",
      famDesc: "sisPet Inc. tumbuh di dalam ekosistem grup korporasi yang menghubungkan teknologi medis manusia/veteriner, kantor pusat operasional Indonesia, dan portal brand B2B.",
      entities: [
        {
          tag: "INDUK GRUP KORPORASI",
          name: "SISTAR Company (*SC)",
          domain: "sistarcompany.com",
          url: "https://sistarcompany.com",
          desc: "Kantor pusat grup yang menaungi divisi kesehatan lintas negara, biosains, estetika, dan kesehatan hewan di Korea, Indonesia, serta jaringan global dengan visi 'Makes Meaningful Differences in Life'.",
          cta: "Kunjungi sistarcompany.com ↗"
        },
        {
          tag: "KANTOR PUSAT OPERASIONAL INDONESIA",
          name: "PT. SISTAR Indonesia",
          domain: "sistarcompany.com/pt-sistar-indonesia/",
          url: "https://sistarcompany.com/pt-sistar-indonesia/",
          desc: "Badan hukum resmi di Indonesia yang mengelola impor, perizinan regulasi (Team RA), pergudangan, logistik CS/SCM, serta tim penjualan B2B nasional untuk klinik, pet shop, salon, dan distributor.",
          cta: "Profil PT. SISTAR Indonesia ↗"
        },
        {
          tag: "DIVISI MEDIS & DIAGNOSTIK KLINIS",
          name: "SISTAR Medix",
          domain: "sistar-medix.sistarcompany.com",
          url: "https://sistar-medix.sistarcompany.com",
          desc: "Divisi alat kesehatan, diagnostik, dan biosains yang menciptakan sinergi teknologi rapid test POC serta standar mutu medis bersama lini Diagnostik Veteriner sisPet.",
          cta: "Kunjungi sistar-medix ↗"
        },
        {
          tag: "PORTAL KHUSUS BRAND SUPER-PREMIUM",
          name: "Portal B2B DAZZLE Indonesia",
          domain: "sispet.sistarcompany.com/dazzle/",
          url: "/dazzle/",
          desc: "Portal referensi klinis & B2B khusus DAZZLE 100% Nutrisi Hewan Super-Premium Korea (Pabrik SAJO DONGAONE HACCP 70+ Thn, 100% Pork-Free, Small Breed 5mm & sistem sampel 70g×150).",
          cta: "Buka Portal DAZZLE →"
        }
      ],

      platKicker: "03 • KONSTELASI PLATFORM DIGITAL, O2O & AKADEMI",
      platTitle: "Enam Platform Terpadu Karya <em>Divisi IT &amp; AI SISTAR</em>",
      platDesc: "Dirancang dengan prinsip 'Easy & Best'—kuat secara mandiri di masing-masing segmen pasar sekaligus terhubung dalam satu ekosistem komersial.",
      platforms: [
        ["GROSIR AI B2B", "sisMarket.id", "Perdagangan volume B2B berbasis AI, pengadaan palet/kontainer, dan group-buy regional untuk Pet, PetClinic & Livestock."],
        ["MAL ONLINE ANTAR CEPAT", "sisPet.id → sisMall.id", "Mal belanja online terkurasi dengan layanan Day Delivery, paket cerita Smart-Buy, dan produk tren Weekly Selected."],
        ["CRM BOOKING PETA O2O", "sisCart + s-Quick", "Menampilkan Pet Shop & Salon mitra di peta digital lengkap dengan penerusan pesanan/reservasi instan via WhatsApp."],
        ["PENYIARAN & SELEBRITAS", "sisTV.id (mall.sisTV.id)", "Video commerce & playlist kolaborasi selebritas/influencer yang mengarahkan penjualan langsung ke produk & mitra."],
        ["AKADEMI & E-LEARNING", "EduSis & IruKa School", "Kurikulum pelatihan grooming & konseling veteriner via online/Zoom + kelas praktik bersertifikat resmi."],
        ["PROFESIONAL & LIFESTYLE", "sisMii.id & ILoveIruka.com", "Jejaring profesional, komunitas therapeutic grooming, pet hotel/daycare, dan layanan relokasi Pet Travel Indonesia."]
      ],

      ethosKicker: "04 • PRINSIP TATA KELOLA & TIM SPESIALIS",
      ethosTitle: "Tata Kelola B2B Berprinsip — <em>Alasan Mitra Mempercayai SISTAR</em>",
      ethosDesc: "Di balik portofolio brand dan teknologi AI kami terdapat tim spesialis terstruktur: Komersial Pet Biz, Team Iruka, Team Online/IT, Team RA (Regulasi), Team CS/SCM, dan Finance.",
      ethos: [
        ["PRINSIP 01 • INTEGRITAS KONTRAK", "Kepercayaan Berbasis Perjanjian Resmi", "Ketentuan komersial yang jelas, komitmen pembayaran & pengiriman transparan, serta kepatuhan hukum penuh demi kemitraan jangka panjang."],
        ["PRINSIP 02 • REGULASI & MUTU", "Tim Khusus RA & Pusat R&D sisLab", "Kelengkapan sertifikat kesehatan ekspor/impor, uji lab COA terakreditasi, validasi rantai dingin, serta evaluasi kualitas pasca-pasar (PMS)."],
        ["PRINSIP 03 • RANTAI PASOK POSITIF", "Sinkronisasi Tim CS, Forecast & Logistik", "Koordinasi ketat perencanaan stok (forecast), pergudangan, dan peningkatan pengiriman lokal agar mitra tidak mengalami putus stok."],
        ["PRINSIP 04 • INOVASI BERKELANJUTAN", "Berpikir Kreatif & Konsisten ('Easy & Best')", "Memadukan ketekunan jangka panjang dengan pembaruan teknologi AI, pengembangan produk ODM, dan pemasaran agresif."]
      ]
    }
  };

  function renderPage() {
    var root = document.getElementById("corp-about-app");
    if (!root) return;

    var lang = CORP.getLang();
    var c = COPY[lang] || COPY.en;

    var timelineHtml = c.timeline.map(function (item) {
      return (
        '<div class="s6-mile-row' + (item.highlight ? " is-highlight" : "") + '">' +
          '<div>' +
            '<div class="s6-mile-year">' + item.era + '</div>' +
            '<span class="s6-mile-badge">' + item.badge + '</span>' +
          '</div>' +
          '<div>' +
            '<h3>' + item.title + '</h3>' +
            '<p>' + item.desc + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var entitiesHtml = c.entities.map(function (ent) {
      var isExt = ent.url.indexOf("http") === 0;
      var targetAttr = isExt ? ' target="_blank" rel="noopener"' : '';
      return (
        '<article class="s6-entity-card">' +
          '<div>' +
            '<span class="corp-chip is-highlight" style="margin-bottom:10px;display:inline-block;">' + ent.tag + '</span>' +
            '<h3 style="font-size:21px;font-weight:800;color:var(--corp-navy);margin:0 0 4px 0;">' + ent.name + '</h3>' +
            '<span class="s6-entity-domain">' + ent.domain + '</span>' +
            '<p style="font-size:14px;color:var(--corp-muted);line-height:1.65;margin:0 0 18px 0;">' + ent.desc + '</p>' +
          '</div>' +
          '<a class="corp-btn corp-btn-outline" href="' + ent.url + '"' + targetAttr + '>' + ent.cta + '</a>' +
        '</article>'
      );
    }).join("");

    var platHtml = c.platforms.map(function (pl) {
      return (
        '<div class="corp-card">' +
          '<div>' +
            '<span class="corp-chip">' + pl[0] + '</span>' +
            '<h3 style="margin-top:10px;">' + pl[1] + '</h3>' +
            '<p style="margin-bottom:0;">' + pl[2] + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var ethosHtml = c.ethos.map(function (et) {
      return (
        '<div class="s6-ethos-card">' +
          '<strong>' + et[0] + '</strong>' +
          '<h4>' + et[1] + '</h4>' +
          '<p>' + et[2] + '</p>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      /* 1. HERO WITH 20-YR V-SPIRAL GROWTH CURVE */
      '<section class="corp-hero corp-dark-surface">' +
        '<div class="corp-container">' +
          '<div class="corp-hero-grid">' +
            '<div>' +
              '<span class="corp-kicker-dark">✦ ' + c.heroKicker + '</span>' +
              '<h1>' + c.heroTitle + '</h1>' +
              '<p>' + c.heroDesc + '</p>' +
              '<div class="corp-btn-row">' +
                '<a class="corp-btn corp-btn-primary" href="#milestone-timeline">' + c.heroBtnMile + ' →</a>' +
                '<a class="corp-btn corp-btn-glass" href="#corporate-family">' + c.heroBtnGroup + '</a>' +
                '<a class="corp-btn corp-btn-wa" href="https://sistar-medix.sistarcompany.com" target="_blank" rel="noopener">' + c.heroBtnMedix + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="corp-dual-panel">' +
              '<img class="s6-diagram-img" src="/storage/corp/about-20yr-vspiral-growth.svg" alt="20-Year V-Spiral Innovation Curve">' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. 20-YEAR DETAILED MILESTONE TIMELINE */
      '<section id="milestone-timeline" class="corp-section">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker is-orange">' + c.mileKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.mileTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.mileDesc + '</p>' +
          '</div>' +
          '<div class="s6-mile-vertical">' + timelineHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* 3. SISTAR CORPORATE FAMILY & MEDIX ECOSYSTEM */
      '<section id="corporate-family" class="corp-section is-white">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker">' + c.famKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.famTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.famDesc + '</p>' +
          '</div>' +
          '<div class="corp-grid-2">' + entitiesHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* 4. DIGITAL, O2O & ACADEMY PLATFORM CONSTELLATION */
      '<section class="corp-section is-alt">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker is-orange">' + c.platKicker + '</span>' +
            '<h2 class="corp-sec-title">' + c.platTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.platDesc + '</p>' +
          '</div>' +
          '<div class="corp-grid-3">' + platHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* 5. OPERATING PRINCIPLES & GOVERNANCE (HIGH-CONTRAST DARK NAVY) */
      '<section class="corp-section is-dark corp-dark-surface">' +
        '<div class="corp-container">' +
          '<div class="corp-sec-header">' +
            '<span class="corp-kicker-dark">✦ ' + c.ethosKicker + '</span>' +
            '<h2 class="corp-sec-title" style="color:#FFFFFF !important;">' + c.ethosTitle + '</h2>' +
            '<p class="corp-sec-desc">' + c.ethosDesc + '</p>' +
          '</div>' +
          '<div class="corp-grid-2">' + ethosHtml + '</div>' +
          '<div class="corp-btn-row" style="margin-top:32px;">' +
            '<a class="corp-btn corp-btn-primary" href="./partnership.html">' + (lang === "id" ? "Jelajahi Program Kemitraan B2B →" : "Explore B2B & ODM Programs →") + '</a>' +
            '<a class="corp-btn corp-btn-wa" href="' + CORP.waLink("Hello sisPet Inc. (" + DATA.meta.indonesiaEntity + "), I would like to connect regarding corporate B2B / development collaboration.") + '" target="_blank" rel="noopener">💬 WhatsApp: 081 394 411 002</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  CORP.onLangChange(function () {
    renderPage();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderPage);
  } else {
    renderPage();
  }
})();