/* ==========================================================================
   sisPet Inc. (*sc- sistar company) — Buyer-Meeting & ODM Deal-Closer Module
   1) Injects Original Initial Reference Image right into the FIRST description
      paragraph block at the top of EVERY page (Overview, Formulas, ODM, Contact, 18 PDPs)
   2) Appends deep US-benchmark sections: Ingredient Traceability & Digestibility,
      14/30/90-Day Feeding Outcomes, Retail Sell-Out & Shelf Playbook,
      3 ODM Contract Models (Hybrid Brand+ODM Deal), and 8-Item Buyer/ODM FAQ
   ========================================================================== */
(function () {
  "use strict";
  var B = window.ODM_BRAND_DATA;
  var P = window.ODM_PORTAL;
  if (!B || !P) return;

  var isCat = (B.theme === "cat");
  var busy  = false;

  function openZoom(src, caption) {
    var lb = document.getElementById("dg-pkg-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "dg-pkg-lightbox";
      lb.innerHTML = '<img id="dg-lb-img" src="" alt="Zoom"><div class="lb-cap" id="dg-lb-cap"></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    }
    document.getElementById("dg-lb-img").src = src;
    document.getElementById("dg-lb-cap").textContent = (caption || "") + "  (Click anywhere to close)";
    lb.classList.add("is-open");
  }

  function bindMpZoom(root) {
    root.querySelectorAll("[data-mp-zoom]").forEach(function (el) {
      if (el.getAttribute("data-mp-bound")) return;
      el.setAttribute("data-mp-bound", "1");
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openZoom(el.getAttribute("data-mp-zoom"), el.getAttribute("data-mp-cap"));
      });
    });
  }

  /* ------------------------------------------------------------------------
     A. FIRST-PARAGRAPH INITIAL REFERENCE IMAGE INJECTOR (ALL PAGES)
     ------------------------------------------------------------------------ */
  function enhanceFirstParagraphWithOriginalImage() {
    var tx = P.tx;
    var pageType = document.body.getAttribute("data-ob-page") || "home";
    var skuSlug  = document.body.getAttribute("data-sku-slug") || "";

    /* 1) Individual Product Pages (product__*.html): First rationale/description paragraph */
    if (skuSlug) {
      var specCol = document.querySelector(".dg-pdp-spec");
      if (!specCol || specCol.querySelector(".mp-first-para-box")) return;
      var rationaleBox = specCol.querySelector("div[style*='border-left:4px']");
      if (!rationaleBox) return;

      var skuObj = B.skus.filter(function (s) { return s.slug === skuSlug; })[0] || B.skus[0];
      /* Pair initial concept pouch / initial SKU reference photo */
      var initImg = skuObj.photo || "./storage/orig_concept_a.jpg";
      var pEl = rationaleBox.querySelector("p");
      if (!pEl) return;

      var wrapper = document.createElement("div");
      wrapper.className = "mp-first-para-box is-light-surface";
      wrapper.innerHTML =
        '<div>' + rationaleBox.innerHTML + '</div>' +
        '<div class="mp-init-ref-card" data-mp-zoom="' + initImg + '" data-mp-cap="' + skuObj.code + ' — Initial Product & Concept Visual Reference">' +
          '<img src="' + initImg + '" alt="Initial Reference Visual">' +
          '<small>✦ ' + tx("INITIAL VISUAL REF", "REFERENSI VISUAL AWAL") + '</small>' +
          '<span>' + tx("Target Pet &amp; Concept Ref 🔍", "Referensi Konsep Awal 🔍") + '</span>' +
        '</div>';
      rationaleBox.replaceWith(wrapper);
      bindMpZoom(wrapper);
      return;
    }

    /* 2) Overview, Formulas, ODM/Facility & Contact Hero First Paragraph */
    var hero = document.querySelector(".ob-hero");
    if (!hero || hero.querySelector(".mp-first-para-box")) return;
    var firstP = hero.querySelector("h1 + p");
    if (!firstP) return;

    var refImg = "./storage/orig_concept_a.jpg";
    var refTagEn = "INITIAL CONCEPT REF A";
    var refTagId = "KONSEP AWAL A";
    var refSubEn = "Heritage Concept Visual 🔍";
    var refSubId = "Visual Konsep Awal 🔍";

    if (pageType === "shop" || pageType === "story") {
      refImg = "./storage/orig_concept_b.jpg";
      refTagEn = "INITIAL N.B.S. CONCEPT REF";
      refTagId = "KONSEP AWAL N.B.S.";
    } else if (pageType === "facility" || pageType === "odm") {
      refImg = "./storage/orig_concept_a.jpg";
      refTagEn = "ORIGINAL BRAND & ODM REF";
      refTagId = "REFERENSI KONSEP ODM";
    } else if (pageType === "contact") {
      refImg = "./storage/editorial/editorial-vet-shelf.png";
      refTagEn = "RETAIL & CLINIC SHELF REF";
      refTagId = "REFERENSI DISPLAY RAK";
      refSubEn = "Clinic & Boutique Display 🔍";
      refSubId = "Simulasi Rak Klinik/Toko 🔍";
    }

    var heroWrap = document.createElement("div");
    heroWrap.className = "mp-first-para-box";
    heroWrap.innerHTML =
      '<div></div>' +
      '<div class="mp-init-ref-card" data-mp-zoom="' + refImg + '" data-mp-cap="' + B.brandName + ' — Initial Heritage Concept & Product Reference">' +
        '<img src="' + refImg + '" alt="Initial Brand Concept Reference">' +
        '<small>✦ ' + tx(refTagEn, refTagId) + '</small>' +
        '<span>' + tx(refSubEn, refSubId) + '</span>' +
      '</div>';

    firstP.parentNode.insertBefore(heroWrap, firstP);
    heroWrap.firstChild.appendChild(firstP);
    bindMpZoom(heroWrap);
  }

  /* ------------------------------------------------------------------------
     B. OVERVIEW PAGE EXPANSION (US Ingredient Science, Timeline, Sell-Out, FAQ)
     ------------------------------------------------------------------------ */
  function buildFaqHtml() {
    var tx = P.tx;
    var faqs = [
      [
        tx("1. Can we distribute your brand AND develop our own Private-Label ODM simultaneously?", "1. Bisakah kami mendistribusikan brand ini sekaligus membuat merek ODM sendiri?"),
        tx("Yes. Many key regional partners adopt our Hybrid Dealership + ODM Track: launching Scarlett the Cat & Forever-Young Dog immediately for fast shelf revenue while co-developing exclusive private-label SKUs with sisPet Inc. on the same Korean cleanroom line.", "Ya. Banyak mitra utama memilih Jalur Hibrida: memasarkan Scarlett the Cat & Forever-Young Dog secara langsung untuk perputaran kas cepat sembari mengembangkan SKU merek sendiri (ODM) bersama sisPet Inc.")
      ],
      [
        tx("2. How does Korean FMIS fresh-meat extrusion differ from conventional meat-meal kibble?", "2. Apa keunggulan ekstrusi daging segar FMIS dibanding tepung meat-meal biasa?"),
        tx("Conventional dry foods often rely on high-heat rendered by-product powders. Our partnered Korean plant injects chilled food-grade deboned meats directly into twin-screw extruders with potable water, avoiding double thermal denaturation and supporting high amino-acid digestibility and natural palatability.", "Pakan konvensional umumnya memakai bubuk meat-meal pemanasan berulang. Pabrik mitra Korea kami menginjeksi daging segar dingin langsung ke ekstruder twin-screw sehingga daya cerna asam amino dan kelezatan alaminya terjaga.")
      ],
      [
        tx("3. How are tropical humidity, fat oxidation, and shelf life managed for export?", "3. Bagaimana ketahanan kemasan terhadap kelembapan tropis dan masa simpan?"),
        tx("Finished kibble is preserved naturally with mixed tocopherols (Vitamin E) & rosemary, water activity (Aw) is strictly monitored, and bags use multi-layer high-barrier aluminum/VMPET laminates (NO AIR-HOLE design) supporting a typical 18-month sealed shelf life.", "Kibble diawetkan secara alami dengan tokoferol (Vitamin E), kontrol aktivitas air (Aw), serta kemasan berlapis aluminium/VMPET kedap udara tanpa lubang (NO AIR-HOLE) untuk masa simpan standar sekitar 18 bulan.")
      ],
      [
        tx("4. What packaging sizes and kibble geometries can be ordered for B2B or ODM?", "4. Ukuran kemasan dan ukuran kibble apa saja yang tersedia untuk B2B maupun ODM?"),
        tx("We offer 50g nitrogen-flushed trial sachets, 1.0kg / 2.0kg / 3.4kg Flat-Bottom 8-Side Seal zipper pouches, and 8.5kg Quad-Seal breeder/cattery sacks—paired with 6.0mm Kitten, 6.5mm Puppy, 7.5mm Small, 8.0–8.5mm Regular, and 13.0mm Large Bite dies.", "Tersedia sachet sampel 50g, pouch zipper Flat-Bottom 1.0kg / 2.0kg / 3.4kg, hingga karung Quad-Seal 8.5kg—dengan pilihan cetakan kibble 6.0mm hingga 13.0mm Large Bite.")
      ],
      [
        tx("5. How are wholesale partner margins protected against online price dumping?", "5. Bagaimana proteksi margin mitra B2B terhadap perang harga online?"),
        tx("sisPet Inc. and PT. SISTAR Indonesia enforce a strict Zero Public Price policy on B2B portals, authorized channel agreements, territorial distribution options, and SISTAR Fair 6-month slow-stock exchange support.", "sisPet Inc. dan PT. SISTAR Indonesia menerapkan disiplin Tanpa Harga Publik di portal B2B, opsi eksklusivitas wilayah, serta program tukar stok 6 bulan sesuai ketentuan kemitraan.")
      ],
      [
        tx("6. What export & import regulatory documents are provided by Team RA?", "6. Dokumen regulasi ekspor dan impor apa saja yang disiapkan oleh Team RA?"),
        tx("Every commercial shipment is supported by batch Certificates of Analysis (COA), HACCP & ISO 9001 factory credentials, Korean MAFRA Veterinary Quarantine Health Certificates, Certificates of Origin, and destination import registration assistance.", "Setiap pengapalan didukung dokumen COA per batch, sertifikat HACCP & ISO 9001, Sertifikat Kesehatan Karantina Pemerintah Korea (MAFRA), Surat Keterangan Asal, dan pendampingan izin impor.")
      ],
      [
        tx("7. Can we evaluate palatability and stool quality with pilot samples before signing?", "7. Bisakah kami menguji sampel palatabilitas dan kualitas feses sebelum kontrak?"),
        tx("Yes. Qualified B2B buyers and ODM prospects can request sample kits (including 50g trial sachets and target kibble sizes) along with Two-Bowl intake test benchmarks during commercial discussions.", "Ya. Calon mitra B2B dan ODM terverifikasi dapat meminta paket sampel uji (termasuk sachet 50g dan ukuran kibble sasaran) untuk evaluasi penerimaan rasa dan kualitas feses.")
      ],
      [
        tx("8. How quickly can a custom Private-Label ODM brand launch?", "8. Berapa lama estimasi waktu peluncuran merek ODM eksklusif kami?"),
        tx("Adapting one of our 18 pre-validated Korean human-grade base recipes significantly shortens R&D validation; total timeline typically depends on packaging film printing (digital vs. rotogravure) and destination country import registration schedules.", "Menggunakan basis dari 18 formula human-grade teruji kami memangkas waktu R&D secara signifikan; total jadwal menyesuaikan pencetakan film kemasan serta proses registrasi izin edar negara tujuan.")
      ]
    ];

    return faqs.map(function (fq, idx) {
      return '<details class="mp-faq-item"' + (idx < 2 ? ' open' : '') + '><summary>' + fq[0] + '</summary><p>' + fq[1] + '</p></details>';
    }).join("");
  }

  function injectOverviewExpansions(ovRoot) {
    if (!ovRoot || document.getElementById("mp-overview-deep")) return;
    var tx = P.tx;

    var ingTitleEn = isCat
      ? "Human-Grade Culinary Transparency — <em>Why Obligate Carnivores Thrive on Fresh Meat</em>"
      : "Human-Grade Longevity Pantry — <em>Fresh Duck, Lamb, Red Ginseng &amp; Green Mussel</em>";
    var ingTitleId = isCat
      ? "Transparansi Bahan Human-Grade — <em>Mengapa Kucing Membutuhkan Daging Segar Asli</em>"
      : "Bahan Segar Umur Panjang — <em>Bebek, Domba, Ginseng Merah Korea &amp; Kerang Hijau</em>";

    var edSec = document.createElement("div");
    edSec.id = "mp-overview-deep";
    edSec.innerHTML =
      /* SECTION A: US CLEAN-LABEL INGREDIENT TRACEABILITY & DIGESTIBILITY */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="mp-ed-split">' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("US CLEAN-LABEL BENCHMARK • INGREDIENT TRACEABILITY &amp; BIO-AVAILABILITY", "STANDAR CLEAN-LABEL AS • TRANSPARANSI BAHAN &amp; DAYA CERNA") + '</span>' +
            '<h2 class="dg-title">' + tx(ingTitleEn, ingTitleId) + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:14px;">' +
              tx("Leading North American and Korean pet nutrition studies consistently show that protein source quality matters as much as crude percentage. By injecting chilled human-grade meats directly via FMIS twin-screw extrusion (0% rendered meat-meal) and vacuum-infusing delicate lipids post-drying, our formulas deliver clean amino-acid assimilation and high first-bowl acceptance.", "Studi nutrisi hewan modern menunjukkan bahwa kualitas sumber protein sama pentingnya dengan persentase angka kasar. Dengan menginjeksi daging segar kualitas pangan melalui ekstrusi FMIS (0% meat-meal) serta peresapan vakum minyak omega pasca-pengeringan, formula kami memberikan daya serap tinggi dan kelezatan alami.") +
            '</p>' +
            '<div class="mp-metric-pillars">' +
              '<div class="mp-mpillar"><strong>' + tx("High Apparent Digestibility", "Daya Cerna Nutrisi Tinggi") + '</strong><p>' + tx("Clean fresh muscle meat &amp; hydrolyzed peptides minimize undigested colonic residue—resulting in compact, firmer, lower-odor indoor stools.", "Daging segar &amp; peptida terhidrolisis meminimalkan sisa tak tercerna—menghasilkan feses padat dan minim bau.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("Vacuum-Protected Bio-Actives", "Bahan Aktif Terlindungi Vakum") + '</strong><p>' + tx("Marine EPA/DHA oils, 3rd-gen synbiotics, and functional extracts are infused after thermal drying to preserve biological potency.", "Minyak ikan EPA/DHA, sinbiotik Gen-3, dan ekstrak aktif diresapkan setelah pengeringan agar tidak rusak oleh panas.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("Low-GI &amp; Mineral Precision", "Karbohidrat Low-GI &amp; Mineral Presisi") + '</strong><p>' + tx("Sweet potato, lentils/brown rice, and chelated Ca:P minerals support steady glycemic energy and long-term organ comfort.", "Ubi manis, karbohidrat kompleks sehat, dan mineral khelat Ca:P menjaga kestabilan energi serta fungsi organ.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>' + tx("NIR &amp; Mycotoxin Screened", "Terskrining Uji NIR &amp; Mikotoksin") + '</strong><p>' + tx("Every inbound raw batch is screened for proximate nutrients, aflatoxins, and lipid Peroxide/Acid Values (POV/AV) prior to production.", "Setiap batch bahan baku diuji nutrisi NIR, bebas mikotoksin, dan kesegaran lemak (POV/AV) sebelum diproduksi.") + '</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="mp-ed-photo" data-mp-zoom="./storage/editorial/editorial-ingredients.png" data-mp-cap="' + B.brandName + ' — Human-Grade Fresh Raw Ingredient Pantry & Kibble">' +
            '<img src="./storage/editorial/editorial-ingredients.png" alt="Fresh Human-Grade Ingredients" loading="lazy">' +
            '<span class="mp-ed-cap">🔍 ' + tx("Human-Grade Fresh Inputs &amp; Precision Kibble (Click to Zoom)", "Bahan Segar Human-Grade &amp; Presisi Kibble (Perbesar)") + '</span>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      /* SECTION B: 14 / 30 / 90-DAY VISIBLE FEEDING OUTCOMES TIMELINE */
      '<section class="ob-section"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("CLINICAL COUNSELING TIMELINE • WHAT PET PARENTS OBSERVE", "TIMELINE PERUBAHAN NUTRISI • PANDUAN KONSELING PELANGGAN") + '</span>' +
        '<h2 class="dg-title">' + tx("Measurable Daily Wellness Progression — <em>Day 14 → Day 30 → Day 90</em>", "Tahapan Manfaat Kesehatan Harian — <em>Hari ke-14 → Hari ke-30 → Hari ke-90</em>") + '</h2>' +
        '<p class="dg-desc">' + tx("Individual responses vary by age, breed, and baseline diet, yet structured retail and clinic follow-ups typically track three progressive milestones that drive strong repeat bag purchases.", "Respons tiap hewan menyesuaikan usia dan kondisi awal, namun pemantauan rutin di klinik dan pet shop umumnya menunjukkan tiga tahapan manfaat pendorong repeat-order.") + '</p>' +
        '<div class="mp-timeline-3">' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 01 • DAY 7 – 14</span><h4>' + tx("Palatability &amp; Stool Firmness", "Nafsu Makan &amp; Kualitas Feses") + '</h4><p>' + tx("Enthusiastic bowl acceptance from natural fresh-meat aroma, smooth 7-day microbiome transition, firmer stool consistency, and noticeably reduced indoor fecal odor.", "Penerimaan rasa yang lahap dari aroma daging segar asli, transisi pencernaan mulus, feses lebih padat teratur, serta bau kotoran berkurang.") + '</p></div>' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 02 • DAY 30</span><h4>' + tx(isCat ? "Coat Gloss, Hairball &amp; Urinary Calm" : "Skin Barrier, Coat Sheen &amp; Eye Clarity", isCat ? "Kilau Bulu, Hairball &amp; Kenyamanan Kemih" : "Kelembapan Kulit, Kilau Bulu &amp; Area Mata") + '</h4><p>' + tx(isCat ? "Epidermal renewal reflects marine Omega-3/6 &amp; biotin intake with softer fur, smoother hairball passage via stool, and balanced indoor urinary habits." : "Asupan Omega-3/6, biotin, dan peptida hipoalergenik mendukung kulit yang lebih tenang, bulu lembut berkilau, serta area sekitar mata yang lebih bersih.", isCat ? "Regenerasi kulit dan bulu menampilkan tekstur bulu lebih halus, kelancaran pengeluaran hairball, serta kebiasaan kemih yang nyaman." : "Kulit lebih lembap bebas ketombe, bulu tampak berkilau, serta kebersihan bulu di sekitar mata terjaga.") + '</p></div>' +
          '<div class="mp-time-card"><span class="mp-time-badge">PHASE 03 • DAY 60 – 90+</span><h4>' + tx("Body Condition, Mobility &amp; Vitality", "Postur Ideal, Kelenturan Sendi &amp; Vitalitas") + '</h4><p>' + tx("Sustained lean muscle tone, target body-condition score, supple joint/jumping mobility, and resilient seasonal immunity—anchoring long-term brand loyalty.", "Massa otot tetap padat dengan berat badan ideal, kelenturan gerak sendi yang nyaman, serta daya tahan tubuh prima sepanjang musim.") + '</p></div>' +
        '</div>' +
      '</div></section>' +

      /* SECTION C: VET CLINIC & RETAIL SELL-OUT PLAYBOOK + HYBRID ODM CLOSER */
      '<section class="ob-section is-white"><div class="ob-container">' +
        '<div class="mp-ed-split" style="margin-bottom:44px;">' +
          '<div class="mp-ed-photo" data-mp-zoom="./storage/editorial/editorial-vet-shelf.png" data-mp-cap="Veterinary Clinic Retail Corner & Specialty Pet Boutique Merchandising">' +
            '<img src="./storage/editorial/editorial-vet-shelf.png" alt="Veterinary Clinic & Boutique Retail Shelf" loading="lazy">' +
            '<span class="mp-ed-cap">🔍 ' + tx("Vet Clinic &amp; Boutique Shelf Merchandising + 50g Trial Display", "Simulasi Display Rak Klinik Hewan &amp; Pet Shop + Boks Sampel 50g") + '</span>' +
          '</div>' +
          '<div>' +
            '<span class="dg-eyebrow">' + tx("FOR B2B BUYERS &amp; RETAIL CHAINS • SELL-OUT &amp; MARGIN ARCHITECTURE", "STRATEGI PENJUALAN MITRA B2B • PERPUTARAN RAK &amp; PROTEKSI MARGIN") + '</span>' +
            '<h2 class="dg-title">' + tx("Engineered to Sell Off Your Shelves — <em>Protected Margins &amp; 50g Trial Conversion</em>", "Dirancang Cepat Terjual di Rak — <em>Margin Terlindungi &amp; Konversi Sampel 50g</em>") + '</h2>' +
            '<p class="dg-desc" style="margin-bottom:14px;">' +
              tx("We don't merely ship pallets—we equip distributors, pet shop chains, veterinary clinics, and grooming salons with a complete commercial sell-out system.", "Kami tidak sekadar mengirim barang—kami membekali distributor, jaringan pet shop, klinik hewan, dan salon dengan sistem pendorong penjualan nyata.") +
            '</p>' +
            '<div class="mp-metric-pillars">' +
              '<div class="mp-mpillar"><strong>1. 50g Trial → 2kg Repeat Funnel</strong><p>' + tx("Nitrogen-flushed 50g counter trial sachets eliminate pet-parent hesitation and convert picky pets into recurring 1kg/2kg/3.4kg buyers.", "Sachet sampel 50g menghilangkan keraguan konsumen baru dan mempercepat konversi ke pembelian rutin kemasan 1kg–3.4kg.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>2. Zero Public Price Dumping</strong><p>' + tx("Strict wholesale price integrity with no public B2C discounting on our B2B portals—safeguarding bricks-and-mortar retail profitability.", "Disiplin harga pasar tanpa ekspos harga obral publik—melindungi margin keuntungan toko fisik dan distributor.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>3. VadeMecum Staff Counseling</strong><p>' + tx("Clear condition-coded packaging &amp; 1-page staff cheat sheets turn store staff and vet nurses into confident nutrition advisors.", "Kemasan berkode fungsi jelas &amp; panduan ringkas VadeMecum memudahkan staf toko dan klinik memberi rekomendasi tepat.") + '</p></div>' +
              '<div class="mp-mpillar"><strong>4. 6-Mo Exchange &amp; Fair Rebates</strong><p>' + tx("Backed by SISTAR Fair 3-Card volume rebates, scheduled RPF delivery, and structured 6-month slow-SKU exchange protection.", "Didukung program rabat volume SISTAR Fair, pengiriman rutin RPF, dan perlindungan tukar stok 6 bulan terstruktur.") + '</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* 3 COMMERCIAL CONTRACT MODELS (BRAND + HYBRID + ODM) */
        '<span class="dg-eyebrow">💼 EXECUTIVE PARTNERSHIP &amp; ODM CONTRACT MODELS</span>' +
        '<h2 class="dg-title">' + tx("Three Commercial Pathways — <em>Buy Our Brand, Commission ODM, or Combine Both</em>", "Tiga Model Kontrak Bisnis — <em>Distribusi Brand, Produksi ODM, atau Kombinasi Hibrida</em>") + '</h2>' +
        '<div class="mp-deal-models">' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 01 • IMMEDIATE REVENUE</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Authorized Brand Distribution", "Distribusi Resmi Brand Kami") + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Stock Scarlett the Cat (6 SKUs) &amp; Forever-Young Dog (12 SKUs) immediately with regional territory options, 50g trial kits, and SISTAR Fair margin tiers.", "Pasarkan lini Scarlett (6 SKU) &amp; Forever-Young (12 SKU) segera dengan dukungan sampel 50g, proteksi wilayah, dan margin berlapis SISTAR Fair.") + '</p></div><a class="ob-btn ob-btn-outline" style="margin-top:16px;" href="./contact-us.html?mode=b2b">' + tx("Request B2B Wholesale Terms →", "Minta Offer Sheet Grosir B2B →") + '</a></div>' +
          '<div class="mp-model-card is-hybrid-featured"><div><span class="ob-kicker" style="margin-bottom:8px;">★ MODEL 02 • RECOMMENDED FOR KEY PARTNERS</span><h3 style="margin:4px 0 8px;font-size:21px;">' + tx("Hybrid Deal: Brand Supply + Exclusive Private-Label ODM", "Kontrak Hibrida: Distribusi Brand + Merek Eksklusif ODM") + '</h3><p style="font-size:13.6px;opacity:0.94;">' + tx("Generate immediate cash flow and test local flavor velocity with our ready brands today, while sisPet Inc. simultaneously produces your own exclusive private-label brand on our top-performing Korean formulas.", "Raih omzet langsung hari ini melalui distribusi brand kami sembari sisPet Inc. memproduksi merek eksklusif (Private-Label ODM) milik perusahaan Anda di lini pabrik Korea yang sama.") + '</p></div><a class="ob-btn ob-btn-gold" style="margin-top:16px;" href="./contact-us.html?mode=both">' + tx("Propose Hybrid Brand + ODM Deal →", "Ajukan Kontrak Hibrida B2B + ODM →") + '</a></div>' +
          '<div class="mp-model-card"><div><span class="dg-eyebrow">MODEL 03 • 100% YOUR BRAND</span><h3 style="margin:4px 0 8px;font-size:20px;color:var(--ob-navy);">' + tx("Turnkey Korean Private-Label ODM", "Manufaktur Penuh Merek Sendiri (ODM)") + '</h3><p style="font-size:13.5px;color:var(--ob-muted);">' + tx("Select from 18 proven human-grade bases or custom-formulate with sisLab. Choose kibble dies (6mm–13mm), US pouch architecture (50g–8.5kg), and full Team RA export/import licensing.", "Pilih dari 18 basis formula teruji atau kustomisasi bersama sisLab—lengkap pilihan kibble (6mm–13mm), desain kemasan (50g–8.5kg), dan dokumen ekspor-impor Team RA.") + '</p></div><a class="ob-btn ob-btn-orange" style="margin-top:16px;" href="./manufacturing-facility.html#odm-turnkey">' + tx("Inspect ODM Engineering Specs →", "Lihat Spesifikasi Pabrik ODM →") + '</a></div>' +
        '</div>' +
      '</div></section>' +

      /* SECTION D: 8-ITEM BUYER & ODM FAQ */
      '<section class="ob-section"><div class="ob-container">' +
        '<span class="dg-eyebrow">' + tx("EXECUTIVE DUE DILIGENCE • FREQUENTLY ASKED BUYER &amp; ODM QUESTIONS", "TANYA JAWAB EKSEKUTIF • PERTANYAAN UMUM MITRA B2B &amp; ODM") + '</span>' +
        '<h2 class="dg-title">' + tx("Key Answers for <em>Commercial Buyers, Vet Directors &amp; Private-Label Founders</em>", "Jawaban Lengkap bagi <em>Importir, Jaringan Ritel, Klinik &amp; Pemilik Brand ODM</em>") + '</h2>' +
        '<div class="mp-faq-list">' + buildFaqHtml() + '</div>' +
      '</div></section>';

    ovRoot.appendChild(edSec);
    bindMpZoom(edSec);
  }

  /* ------------------------------------------------------------------------
     C. FORMULAS HUB EXPANSION (sisLab NIR R&D Visual Strip)
     ------------------------------------------------------------------------ */
  function injectFormulasLabBanner(fmRoot) {
    if (!fmRoot || document.getElementById("mp-formulas-lab")) return;
    var tx = P.tx;
    var firstSec = fmRoot.querySelector("section.ob-section");
    if (!firstSec) return;

    var labSec = document.createElement("section");
    labSec.id = "mp-formulas-lab";
    labSec.className = "ob-section is-white";
    labSec.style.padding = "42px 0";
    labSec.innerHTML =
      '<div class="ob-container"><div class="mp-ed-split">' +
        '<div class="mp-ed-photo" data-mp-zoom="./storage/editorial/editorial-nbs-lab.png" data-mp-cap="sisLab & Partnered Korean QA Lab — NIR Spectrometer & Kibble Porosity Inspection">' +
          '<img src="./storage/editorial/editorial-nbs-lab.png" alt="NIR Nutritional Quality Lab" loading="lazy">' +
          '<span class="mp-ed-cap">🔍 ' + tx("NIR Proximate Scan &amp; Kibble Porosity QA Lab (Click to Zoom)", "Laboratorium Uji Nutrisi NIR &amp; Porositas Kibble (Perbesar)") + '</span>' +
        '</div>' +
        '<div>' +
          '<span class="dg-eyebrow">N.B.S. NUTRITIONAL BIO-ENGINEERING • AAFCO &amp; FEDIAF ALIGNED</span>' +
          '<h2 class="dg-title" style="font-size:clamp(21px,2.4vw,29px);">' + tx(" Precision Macro-Calorie Split, Amino Acids &amp; <em>Micro-Porous Kibble Density</em>", "Presisi Distribusi Kalori, Asam Amino &amp; <em>Kepadatan Kibble Berpori</em>") + '</h2>' +
          '<p class="dg-desc">' + tx("Every batch undergoes Near-Infrared (NIR) nutrient verification, moisture/water-activity (Aw) checks, and digital cross-section microscopy—confirming uniform internal micro-porosity so digestive enzymes penetrate rapidly and vacuum-coated oils reach the core without surface greasiness.", "Setiap batch melewati pemindaian nutrisi NIR, uji aktivitas air (Aw), dan mikroskopi penampang kibble—memastikan pori-pori internal merata agar mudah dicerna enzim lambung dan minyak omega meresap sempurna tanpa permukaan berminyak.") + '</p>' +
        '</div>' +
      '</div></div>';

    firstSec.parentNode.insertBefore(labSec, firstSec);
    bindMpZoom(labSec);
  }

  /* ------------------------------------------------------------------------
     D. KOREAN ODM & FACILITY EXPANSION (Cleanroom Extruder + 5-Bag Caliper Kit + Hybrid Table)
     ------------------------------------------------------------------------ */
  function injectOdmVisualShowcase(odRoot) {
    if (!odRoot || document.getElementById("mp-odm-visual-duo")) return;
    var tx = P.tx;
    var heroSec = odRoot.querySelector(".ob-hero");
    if (!heroSec) return;

    var duoSec = document.createElement("section");
    duoSec.id = "mp-odm-visual-duo";
    duoSec.className = "ob-section";
    duoSec.style.paddingBottom = "24px";
    duoSec.innerHTML =
      '<div class="ob-container">' +
        '<div class="ob-grid-2">' +
          '<div class="mp-ed-photo" data-mp-zoom="./storage/editorial/editorial-cleanroom.png" data-mp-cap="South Korean HACCP & ISO 9001 Cleanroom — FMIS Twin-Screw Extruder & Enclosed Chain-Vey">' +
            '<img src="./storage/editorial/editorial-cleanroom.png" alt="Korean Cleanroom Extruder and Chain-Vey" loading="lazy">' +
            '<span class="mp-ed-cap">🔍 ' + tx("Korean HACCP Cleanroom: FMIS Twin-Screw Extruder &amp; Chain-Vey", "Ruang Bersih HACCP Korea: Ekstruder FMIS &amp; Pipa Chain-Vey") + '</span>' +
          '</div>' +
          '<div class="mp-ed-photo" data-mp-zoom="./storage/editorial/editorial-odm-kit.png" data-mp-cap="Turnkey ODM Packaging Structures (50g to 8.5kg) & 6mm–13mm Kibble Die Calibration">' +
            '<img src="./storage/editorial/editorial-odm-kit.png" alt="5 ODM Pouch Formats and Kibble Caliper Kit" loading="lazy">' +
            '<span class="mp-ed-cap">🔍 ' + tx("5 ODM Barrier Formats (50g–8.5kg) &amp; 6mm–13mm Die Calibration", "5 Struktur Kemasan ODM (50g–8.5kg) &amp; Kalibrasi Kibble 6mm–13mm") + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    heroSec.insertAdjacentElement("afterend", duoSec);

    var faqAppend = document.createElement("section");
    faqAppend.className = "ob-section is-white";
    faqAppend.innerHTML =
      '<div class="ob-container">' +
        '<span class="dg-eyebrow">🏭 CONTRACT MANUFACTURING DUE DILIGENCE • ODM FAQ</span>' +
        '<h2 class="dg-title">' + tx("Technical &amp; Commercial Questions for <em>Private-Label ODM Clients</em>", "Tanya Jawab Teknis &amp; Komersial <em>Kontrak Produksi ODM</em>") + '</h2>' +
        '<div class="mp-faq-list">' + buildFaqHtml() + '</div>' +
      '</div>';
    odRoot.appendChild(faqAppend);

    bindMpZoom(duoSec);
  }

  function runMeetingProEnhancements() {
    if (busy) return;
    busy = true;
    try {
      enhanceFirstParagraphWithOriginalImage();
      injectOverviewExpansions(document.getElementById("dg-overview-app"));
      injectFormulasLabBanner(document.getElementById("dg-formulas-app"));
      injectOdmVisualShowcase(document.getElementById("dg-odm-app"));
    } finally {
      busy = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(runMeetingProEnhancements, 40);
    ["dg-overview-app", "dg-formulas-app", "dg-pdp-app", "dg-odm-app", "ob-contact-app"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && window.MutationObserver) {
        var obs = new MutationObserver(function () {
          if (!busy) setTimeout(runMeetingProEnhancements, 25);
        });
        obs.observe(el, { childList: true });
      }
    });
  });

  P.onLangChange(function () {
    setTimeout(runMeetingProEnhancements, 50);
  });
})();