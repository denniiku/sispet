/* ==========================================================================
   sisPet Inc. — Step 3 Minimalist 9-Brand Portfolio & Formulation Science
   - Reads the original brand descriptions directly from window.SISPET_CORP_DATA
     (preserving core body copy without modifying sispet_corp_data.js)
   - Strips away overlapping crests, redundant badges, jump bars & button piles
   - Pairs all 10 dedicated sisPet-stamped visuals + concise Nutrient/Clinical
     mechanism notes + ONE clean link per brand (EN / ID bilingual)
   ========================================================================== */
(function () {
  "use strict";

  if ((document.body.getAttribute("data-corp-page") || "") !== "brands") return;

  var IMG_BASE = "./storage/page_brands/";
  var VER_TAG  = "?v=20261231_step3_brands";
  var rendering = false;

    function getLang() {
    if (window.__SISPET_GET_LANG) return window.__SISPET_GET_LANG();
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }

  function tx(en, id) {
    return getLang() === "id" ? (id || en) : en;
  }

  function pickText(val) {
    if (!val) return "";
    if (typeof val === "string") return val;
    var l = getLang();
    return val[l] || val.en || "";
  }

  /* 9 Brand Visuals + Mechanism-Level Nutrient/Clinical Notes + Single Clean Link */
  var BRAND_SPECS = [
    {
      match: "scarlett",
      fallbackName: "Scarlett the Cat",
      img: "brands-02-scarlett-feline.jpg",
      catEn: "01 · Feline Preventative Dry Nutrition (6 SKUs)",
      catId: "01 · Nutrisi Kering Preventif Kucing (6 SKU)",
      sciEn: "Obligate-carnivore FMIS chilled poultry & raw Atlantic salmon platform (0% rendered meat-meal) calibrated for taurine bioavailability, dual cellulose-psyllium hairball transit, L-theanine calm, and target urinary pH (~6.2–6.5).",
      sciId: "Platform karnivora sejati berbasis ayam dingin segar & salmon Atlantik FMIS (0% meat-meal) yang dikalibrasi untuk bioavailabilitas taurin, kelancaran serat hairball, L-theanine, serta target pH urin (~6.2–6.5).",
      bioFocusEn: "Taurine ≥ 0.24% · Controlled Mg · Dual Fiber & Cranberry PACs",
      bioFocusId: "Taurin ≥ 0.24% · Kontrol Mg · Serat Ganda & Cranberry PACs",
      href: "./scarlettthecat/index.html",
      linkEn: "Visit Scarlett the Cat Portal →",
      linkId: "Buka Portal Scarlett the Cat →"
    },
    {
      match: "forever",
      fallbackName: "Forever-Young Dog",
      img: "brands-03-foreveryoung-canine.jpg",
      catEn: "02 · Canine Longevity Dry Nutrition (12 SKUs)",
      catId: "02 · Nutrisi Umur Panjang Anjing (12 SKU)",
      sciEn: "Breed-jaw matched porous kibble engineering (6.5mm Micro to 13.0mm Large Bite) uniting fresh duck, lamb, standardized 6-year Korean red ginseng saponins, New Zealand green-lipped mussel lipids, CoQ10, and low-phosphorus senior care.",
      sciId: "Rekayasa kibble berpori sesuai rahang (6.5mm Mikro hingga 13.0mm Large Bite) yang memadukan bebek & domba segar, saponin ginseng merah Korea, lipid kerang hijau Selandia Baru, CoQ10, serta kontrol fosfor senior.",
      bioFocusEn: "Glucosamine/Mussel · Ginsenosides · CoQ10 · 6.5mm–13mm Dies",
      bioFocusId: "Glukosamin/Kerang Hijau · Ginsenosida · CoQ10 · Kibble 6.5–13mm",
      href: "./foreveryoungdog/index.html",
      linkEn: "Visit Forever-Young Dog Portal →",
      linkId: "Buka Portal Forever-Young Dog →"
    },
    {
      match: "n.b.s",
      fallbackName: "N.B.S. (Nutri Balance System)",
      img: "brands-04-nbs-biochemistry.jpg",
      catEn: "03 · Core Nutritional Formulation System",
      catId: "03 · Sistem Arsitektur Formulasi Nutrisi Inti",
      sciEn: "Quantitative nutrient-balancing protocol governing Metabolizable Energy (ME) density, Omega-6:Omega-3 fatty-acid ratios, calcium-to-phosphorus chelation, and post-drying vacuum bio-active retention aligned with AAFCO & FEDIAF profiles.",
      sciId: "Protokol keseimbangan nutrisi kuantitatif yang mengatur kepadatan Energi Metabolis (ME), rasio asam lemak Omega-6:3, khelasi Ca:P, dan retensi bahan aktif vakum sesuai profil AAFCO & FEDIAF.",
      bioFocusEn: "ME Calorie Partition · Chelated Zn/Cu/Mn/Se · Vacuum Lipid Infusion",
      bioFocusId: "Partisi Kalori ME · Mineral Khelat Organik · Infiltrasi Lipid Vakum",
      href: "./solutions.html",
      linkEn: "Explore Nutritional Solutions →",
      linkId: "Lihat Solusi Sains Nutrisi →"
    },
    {
      match: "botanical",
      fallbackName: "SISTAR Botanical Edition",
      img: "brands-05-botanical-edition.jpg",
      catEn: "04 · Phyto-Derma & Coat Barrier Care",
      catId: "04 · Perawatan Fitoderma & Pelindung Kulit",
      sciEn: "Buffered to companion-animal epidermal pH (~6.5–7.5) rather than acidic human skin—combining rosemary rosmarinic acid, chamomile bisabolol, aloe polysaccharides, and mild plant surfactants to cleanse without stripping stratum corneum lipids.",
      sciId: "Disesuaikan dengan pH alami kulit hewan (~6.5–7.5)—memadukan asam rosmarinat rosemary, bisabolol chamomile, dan polisakarida lidah buaya untuk membersihkan dengan lembut tanpa mengikis lipid pelindung kulit.",
      bioFocusEn: "pH 6.5–7.5 Epidermal Buffer · Bisabolol & Aloe Polysaccharides",
      bioFocusId: "Penyangga pH Kulit 6.5–7.5 · Bisabolol & Polisakarida Aloe",
      href: "./contact.html",
      linkEn: "Inquire for Salon & Retail Supply →",
      linkId: "Konsultasi Pasokan Salon & Ritel →"
    },
    {
      match: "clinical",
      fallbackName: "SISTAR Clinical Edition",
      img: "brands-06-clinical-edition.jpg",
      catEn: "05 · Veterinary Adjunct Nutraceuticals",
      catId: "05 · Nutraseutikal Pendamping Klinis Veteriner",
      sciEn: "Targeted veterinary supplements formulated for measured dosing compliance across renal phosphorus binding, hepatic antioxidant support, urinary mucosal protection, and post-antibiotic synbiotic microbiome recovery.",
      sciId: "Suplemen pendamping medis dokter hewan dengan takaran terukur untuk dukungan fungsi ginjal, antioksidan hati, perlindungan mukosa kemih, serta pemulihan mikrobioma pasca-terapi.",
      bioFocusEn: "Measured Oral Dosing · Renal, Hepatic, Urinary & GI Adjuncts",
      bioFocusId: "Dosis Oral Terukur · Pendamping Ginjal, Hati, Kemih & Pencernaan",
      href: "./contact.html",
      linkEn: "Inquire for Veterinary Clinic Supply →",
      linkId: "Konsultasi Pasokan Klinik Hewan →"
    },
    {
      match: "ayurvedic",
      fallbackName: "SISTAR Ayurvedic Therapy",
      img: "brands-07-ayurvedic-therapy.jpg",
      catEn: "06 · Holistic Herbal Spa & Soothing Therapy",
      catId: "06 · Terapi Spa Herbal Holistik & Penenang Kulit",
      sciEn: "Integrates standardized Curcuma longa (curcuminoids), Azadirachta indica (neem limonoids), and Withania somnifera (ashwagandha) botanical extracts designed to calm pruritic, humid-climate skin irritation during therapeutic spa baths.",
      sciId: "Memadukan ekstrak terstandar kurkuminoid kunyit, limonoid daun nimba (neem), dan ashwagandha yang dirancang untuk menenangkan kulit gatal sensitif di iklim tropis lembap.",
      bioFocusEn: "Curcuminoids · Neem Limonoids · Tropical Derma Calming",
      bioFocusId: "Kurkuminoid · Limonoid Neem · Penenang Kulit Iklim Tropis",
      href: "./contact.html",
      linkEn: "Inquire for Spa & Grooming Programs →",
      linkId: "Konsultasi Program Spa Grooming →"
    },
    {
      match: "iruka",
      fallbackName: "IruKa is Back",
      img: "brands-08-iruka-integrated.jpg",
      catEn: "07 · Integrated Vet, Grooming Academy & Care Lounge",
      catId: "07 · Klinik Terpadu, Akademi Grooming & Care Lounge",
      sciEn: "Translates clinical nutrition and low-stress handling protocols into physical practice—uniting preventive veterinary checkups, certified derma-grooming training, and pet-parent nutritional counseling under one roof.",
      sciId: "Menerapkan nutrisi klinis dan protokol penanganan minim stres ke praktik nyata—menyatukan pemeriksaan dokter hewan, akademi grooming tersertifikasi, serta edukasi nutrisi pemilik hewan.",
      bioFocusEn: "Clinical-Salon Workflow · Certified Derma-Grooming Protocol",
      bioFocusId: "Sinergi Klinik-Salon · Protokol Grooming Dermatologis",
      href: "./partnership.html",
      linkEn: "Explore Tri-Channel Partnership →",
      linkId: "Pelajari Kemitraan Tri-Channel →"
    },
    {
      match: "dazzle",
      fallbackName: "DAZZLE (100% Korean Super-Premium)",
      img: "brands-09-dazzle-dual-kibble.jpg",
      catEn: "08 · Dual-Texture Korean Super-Premium Nutrition",
      catId: "08 · Nutrisi Super-Premium Korea Tekstur Ganda",
      sciEn: "Offers both crisp 5mm micro dry kibble and humectant-balanced tender soft kibble crafted in South Korea—pairing digestible animal proteins with Korean pear, cabbage fiber, and synbiotics for toy breeds, picky eaters, and gentle dentition.",
      sciId: "Menghadirkan pilihan kibble kering mikro 5mm dan soft kibble lembut buatan Korea—memadukan protein mudah cerna dengan buah pir Korea, serat kubis, serta sinbiotik bagi anjing pemilih dan gigi sensitif.",
      bioFocusEn: "5mm Crisp & Moist-Tender Textures · Korean Pear & Synbiotics",
      bioFocusId: "Tekstur Mikro 5mm & Soft Lembut · Pir Korea & Sinbiotik",
      href: "./dazzle/index.html",
      linkEn: "Visit DAZZLE Brand Portal →",
      linkId: "Buka Portal Brand DAZZLE →"
    },
    {
      match: "ca korea",
      fallbackName: "CA KOREA (28 Korean SKUs)",
      img: "brands-10-cakorea-formats.jpg",
      catEn: "09 · Multi-Format Korean Nutrition & ODM Benchmark (28 SKUs)",
      catId: "09 · Lini Multi-Format Korea & Basis ODM (28 SKU)",
      sciEn: "Spans grain-free functional diets, single-protein air/oven-dried jerky treats, and high-efficiency breeder packs manufactured in Korean HACCP facilities—serving both direct B2B wholesale and proven private-label ODM customization.",
      sciId: "Mencakup pakan fungsional grain-free, camilan jerky daging asli, hingga kemasan breeder dari fasilitas HACCP Korea—melayani distribusi grosir B2B maupun kustomisasi merek sendiri (ODM).",
      bioFocusEn: "Grain-Free Kibble · Meat Jerky Treats · Retail to Breeder Formats",
      bioFocusId: "Kibble Grain-Free · Camilan Jerky · Format Ritel hingga Breeder",
      href: "./ca-korea/index.html",
      linkEn: "Visit CA KOREA (28 SKUs) Portal →",
      linkId: "Buka Portal CA KOREA (28 SKU) →"
    }
  ];

  function findOriginalBrandData(spec) {
    var D = window.SISPET_CORP_DATA;
    if (!D) return null;
    var pools = [D.brands, D.brandPortfolio, D.brandDossiers, D.portals];
    for (var p = 0; p < pools.length; p++) {
      var arr = pools[p];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var item = arr[i];
        var hay = (
          pickText(item.name) + " " +
          pickText(item.title) + " " +
          (item.id || "") + " " +
          (item.key || "")
        ).toLowerCase();
        if (hay.indexOf(spec.match) !== -1) return item;
      }
    }
    return null;
  }

  function renderCleanBrandsPage() {
    if (rendering) return;
    var app = document.getElementById("corp-app");
    if (!app) return;

    rendering = true;
    try {
      var rowsHtml = "";
      var tableRowsHtml = "";

      for (var i = 0; i < BRAND_SPECS.length; i++) {
        var sp = BRAND_SPECS[i];
        var orig = findOriginalBrandData(sp);

        var brandTitle = (orig && (pickText(orig.name) || pickText(orig.title))) || sp.fallbackName;
        var brandSub   = (orig && (pickText(orig.tagline) || pickText(orig.sub) || pickText(orig.role))) || "";
        var brandDesc  = (orig && (pickText(orig.desc) || pickText(orig.summary) || pickText(orig.copy))) || "";
        if (!brandDesc) {
          brandDesc = tx(sp.sciEn, sp.sciId);
        }

        rowsHtml +=
          '<article class="b3-brand-row" id="brand-' + (i + 1) + '">' +
            '<div class="b3-brand-photo">' +
              '<img src="' + IMG_BASE + sp.img + VER_TAG + '" alt="' + brandTitle.replace(/"/g, "") + '" loading="' + (i < 2 ? "eager" : "lazy") + '">' +
            '</div>' +
            '<div class="b3-brand-content">' +
              '<span class="b3-brand-cat">' + tx(sp.catEn, sp.catId) + '</span>' +
              '<h2>' + brandTitle + '</h2>' +
              (brandSub ? '<div class="b3-brand-tag">' + brandSub + '</div>' : '') +
              '<p class="b3-brand-desc">' + brandDesc + '</p>' +
              '<div class="b3-sci-note">' +
                '<strong>' + tx("Formulation & Clinical Mechanism", "Mekanisme Formulasi & Klinis") + '</strong>' +
                '<p>' + tx(sp.sciEn, sp.sciId) + '</p>' +
              '</div>' +
              '<a class="b3-single-link" href="' + sp.href + '">' + tx(sp.linkEn, sp.linkId) + '</a>' +
            '</div>' +
          '</article>';

        tableRowsHtml +=
          '<tr>' +
            '<td>' + brandTitle + '</td>' +
            '<td>' + tx(sp.catEn.replace(/^[0-9]+\s*·\s*/, ""), sp.catId.replace(/^[0-9]+\s*·\s*/, "")) + '</td>' +
            '<td>' + tx(sp.bioFocusEn, sp.bioFocusId) + '</td>' +
            '<td><a class="b3-single-link" style="font-size:12.5px;border-bottom-width:1px;" href="' + sp.href + '">' + tx("Open →", "Buka →") + '</a></td>' +
          '</tr>';
      }

      app.innerHTML =
        /* 1. Calm Nordic Editorial Hero + Panorama Visual (Image 01) */
        '<section class="b3-hero">' +
          '<div class="corp-container">' +
            '<span class="b3-eyebrow">' + tx("SISPET BRAND ARCHITECTURE · 9 SPECIALIZED LINES", "ARSITEKTUR BRAND SISPET · 9 LINI SPESIALIS") + '</span>' +
            '<h1>' + tx("Nine Focused Brands Built on Korean Formulation Science.", "Sembilan Brand Terfokus Berbasis Sains Formulasi Korea.") + '</h1>' +
            '<p>' +
              tx(
                "Each brand in the sisPet portfolio addresses a distinct physiological need—spanning fresh-meat preventative nutrition, clinical nutraceuticals, pH-buffered botanical derma care, and integrated veterinary practice.",
                "Setiap brand dalam portofolio sisPet dirancang untuk kebutuhan fisiologis spesifik—mulai dari nutrisi preventif daging segar, suplemen klinis, perawatan kulit fitoderma sesuai pH, hingga layanan klinik terpadu."
              ) +
            '</p>' +
            '<div class="b3-panorama">' +
              '<img src="' + IMG_BASE + 'brands-01-showroom-hero.jpg' + VER_TAG + '" alt="sisPet Nordic Minimalist Pet Healthcare Brand Showroom">' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* 2. Nine Clean Alternating Editorial Brand Rows (Images 02 ~ 10) */
        '<section class="b3-portfolio-sec">' +
          '<div class="corp-container">' +
            '<div class="b3-brand-list">' + rowsHtml + '</div>' +
          '</div>' +
        '</section>' +

        /* 3. Concise 9-Brand Scientific Comparison Matrix */
        '<section class="b3-matrix-sec">' +
          '<div class="corp-container">' +
            '<span class="b3-eyebrow">' + tx("FORMULATION & BIO-ACTIVE OVERVIEW", "RINGKASAN FORMULASI & BAHAN AKTIF") + '</span>' +
            '<h2 class="corp-sec-title" style="margin-bottom:8px !important;">' +
              tx("Portfolio Scientific Summary", "Matriks Ringkasan Ilmiah Portofolio") +
            '</h2>' +
            '<p class="corp-sec-desc" style="margin-bottom:0 !important;">' +
              tx(
                "Representative formulation focus across our nine lines; specific registered nutrient tolerances vary by individual SKU, life stage, and market regulations.",
                "Fokus formulasi representatif di sembilan lini kami; batas toleransi nutrisi terdaftar menyesuaikan masing-masing SKU, tahapan usia, dan regulasi pasar."
              ) +
            '</p>' +
            '<div class="b3-table-wrap">' +
              '<table class="b3-table">' +
                '<thead><tr>' +
                  '<th>' + tx("Brand", "Brand") + '</th>' +
                  '<th>' + tx("Functional Scope", "Cakupan Fungsional") + '</th>' +
                  '<th>' + tx("Key Bio-Active & Process Focus", "Fokus Bio-Aktif & Proses") + '</th>' +
                  '<th>' + tx("Access", "Akses") + '</th>' +
                '</tr></thead>' +
                '<tbody>' + tableRowsHtml + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</section>';
    } finally {
      rendering = false;
    }
  }

  function initStep3Brands() {
    setTimeout(renderCleanBrandsPage, 45);

    /* Re-apply clean view whenever EN <-> ID language toggle triggers a re-render */
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-corp-lang], .corp-lang-btn") : null;
      if (btn) {
        setTimeout(renderCleanBrandsPage, 65);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStep3Brands);
  } else {
    initStep3Brands();
  }
})();