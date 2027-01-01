/* ==========================================================================
   DAZZLE Indonesia — Clean Core, Language Engine (ID Default / EN Toggle) &
   Global Header/Footer (Bar 1: sisPet, Bar 2: DAZZLE Official Logo Only)
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "dz_clean_lang";
  var hooks    = [];

  var ASSETS = {
    logo: "./storage/clean_v2/dazzle_logo.png",
    "home_hero": "./storage/clean_v2/home_hero.jpg",
    "home_prod1": "./storage/clean_v2/home_prod1.png",
    "home_prod2": "./storage/clean_v2/home_prod2.png",
    "home_prod3": "./storage/clean_v2/home_prod3.png",
    "home_prod4": "./storage/clean_v2/home_prod4.png",
    "home_prod5": "./storage/clean_v2/home_prod5.png",
    "home_facility": "./storage/clean_v2/home_facility.png",
    "home_purity": "./storage/clean_v2/home_purity.png",
    "home_premix": "./storage/clean_v2/home_premix.png",
    "home_synbiotic": "./storage/clean_v2/home_synbiotic.png",
    "home_joint": "./storage/clean_v2/home_joint.png",
    "home_barrier": "./storage/clean_v2/home_barrier.png",
    "home_orig1": "./storage/clean_v2/home_orig1.webp",
    "intro_hero": "./storage/clean_v2/intro_hero.jpg",
    "intro_sec1": "./storage/clean_v2/intro_sec1.jpg",
    "intro_sec2": "./storage/clean_v2/intro_sec2.jpg",
    "vis_hero": "./storage/clean_v2/vis_hero.jpg",
    "vis_sec1": "./storage/clean_v2/vis_sec1.jpg",
    "vis_sec2": "./storage/clean_v2/vis_sec2.jpg",
    "ceo_hero": "./storage/clean_v2/ceo_hero.jpg",
    "ceo_sec1": "./storage/clean_v2/ceo_sec1.png",
    "fac_hero": "./storage/clean_v2/fac_hero.jpg",
    "fac_nir": "./storage/clean_v2/fac_nir.webp",
    "fac_extrude": "./storage/clean_v2/fac_extrude.png",
    "fac_vacuum": "./storage/clean_v2/fac_vacuum.png",
    "fac_postcool": "./storage/clean_v2/fac_postcool.png",
    "fac_xray": "./storage/clean_v2/fac_xray.png",
    "fac_noairhole": "./storage/clean_v2/fac_noairhole.png",
    "fac_coa": "./storage/clean_v2/fac_coa.png",
    "fac_orig1": "./storage/clean_v2/fac_orig1.jpg",
    "sci_hero": "./storage/clean_v2/sci_hero.jpg",
    "sci_pept1": "./storage/clean_v2/sci_pept1.png",
    "sci_umami": "./storage/clean_v2/sci_umami.png",
    "sci_gut": "./storage/clean_v2/sci_gut.png",
    "sci_flutd": "./storage/clean_v2/sci_flutd.jpg",
    "sci_yucca": "./storage/clean_v2/sci_yucca.jpg",
    "sci_softphyto": "./storage/clean_v2/sci_softphyto.png",
    "sci_orig1": "./storage/clean_v2/sci_orig1.jpg",
    "rev_hero": "./storage/clean_v2/rev_hero.png",
    "rev_clinic": "./storage/clean_v2/rev_clinic.png",
    "rev_salon": "./storage/clean_v2/rev_salon.png",
    "rev_trial70": "./storage/clean_v2/rev_trial70.png",
    "part_hero": "./storage/clean_v2/part_hero.png",
    "part_retail": "./storage/clean_v2/part_retail.png",
    "part_vet": "./storage/clean_v2/part_vet.png",
    "part_salon": "./storage/clean_v2/part_salon.png",
    "part_supply": "./storage/clean_v2/part_supply.png",
    "cnt_hero": "./storage/clean_v2/cnt_hero.png"
  };

  var ORIG_COPY = {
    "index.html": { en: ["Treat your dog to a delicious meal here", "Treat your cat to a delicious meal here", "Give real nutrition with DAZZLE pet food for real health", "DAZZLE Pet Food: Premium Nutrition for Your Furry Family", "At DAZZLE Pet Food , we believe pets are family members who deserve the finest care. Our products are scientifically developed by South Korean experts, using a premium ingredient list to ensure health and longevity from the very first kibble.", "We select real ingredients for real nutrition, tailoring kibble sizes to suit every age. Our unique formula creates an irresistible flavor that stimulates the appetite, providing “health and longevity” in every bag. Trusted by hospitals, training schools, and pet spas across South Korea, DAZZLE Pet Food is the ultimate investment in your pet’s happy life."], id: ["Treat your dog to a delicious meal here", "Treat your cat to a delicious meal here", "Give real nutrition with DAZZLE pet food for real health", "DAZZLE Pet Food: Premium Nutrition for Your Furry Family", "At DAZZLE Pet Food , we believe pets are family members who deserve the finest care. Our products are scientifically developed by South Korean experts, using a premium ingredient list to ensure health and longevity from the very first kibble.", "We select real ingredients for real nutrition, tailoring kibble sizes to suit every age. Our unique formula creates an irresistible flavor that stimulates the appetite, providing “health and longevity” in every bag. Trusted by hospitals, training schools, and pet spas across South Korea, DAZZLE Pet Food is the ultimate investment in your pet’s happy life."] },
    "introduction.html": { en: ["Beyond Science It’s Just DAZZLE", "Dazzle Co., Ltd. is a company specializing in premium dog and cat food products from South Korea. The company’s food products focus on improving the health of pets, even those who are newly recovered from illness, helping them live healthier and longer lives.", "DAZZLE PREMIX: The best palatability, developed by DAZZLE", "At Dazzle, we use a nutritional premix as a core component of our pet food formulas. By naturally enhancing glutamic acid levels, the recipe intensifies umami flavor—delivering 3–4 times greater palatability than standard dry food. This gentle, savory taste also encourages pets to feel thirstier and drink more water, without relying on high sodium content.", "Non-human-grade ingredients: At Dazzle, we only use ingredients fit for human consumption.", "Empty fillers: Meaningless toppings that provide a false sense of fullness with zero nutritional value."], id: ["Beyond Science It’s Just DAZZLE", "Dazzle Co., Ltd. is a company specializing in premium dog and cat food products from South Korea. The company’s food products focus on improving the health of pets, even those who are newly recovered from illness, helping them live healthier and longer lives.", "DAZZLE PREMIX: The best palatability, developed by DAZZLE", "At Dazzle, we use a nutritional premix as a core component of our pet food formulas. By naturally enhancing glutamic acid levels, the recipe intensifies umami flavor—delivering 3–4 times greater palatability than standard dry food. This gentle, savory taste also encourages pets to feel thirstier and drink more water, without relying on high sodium content.", "Non-human-grade ingredients: At Dazzle, we only use ingredients fit for human consumption.", "Empty fillers: Meaningless toppings that provide a false sense of fullness with zero nutritional value."] },
    "vision-mission.html": { en: ["Beyond Science It’s Just DAZZLE", "To become a trusted pet food brand that helps dogs and cats live healthy, happy, and energetic lives every day.", "Because Dazzle’s product does not stop at providing food, Dazzle wishes to become a seller of health for pets, helping them always be healthy, happy, and closely bonded with the family long-term.", "To create high-quality meals for dogs and cats, carefully researched to meet their nutritional and health needs.", "Pet Nutrition Philosophy – 3 Commitments of Dazzle:", "Provide all the necessary natural nutrients for pets, creating a complete diet with a balanced nutritional ratio."], id: ["Beyond Science It’s Just DAZZLE", "To become a trusted pet food brand that helps dogs and cats live healthy, happy, and energetic lives every day.", "Because Dazzle’s product does not stop at providing food, Dazzle wishes to become a seller of health for pets, helping them always be healthy, happy, and closely bonded with the family long-term.", "To create high-quality meals for dogs and cats, carefully researched to meet their nutritional and health needs.", "Pet Nutrition Philosophy – 3 Commitments of Dazzle:", "Provide all the necessary natural nutrients for pets, creating a complete diet with a balanced nutritional ratio."] },
    "ceo-message.html": { en: ["“We don’t just make pet food. We raise the bar for the world.”", "At DAZZLE, our mission is simple: a world where every pet lives a healthier, happier life. We believe in one non-negotiable standard—if it isn’t good enough for a human to eat, it is not good enough for our pets. We are here to challenge the status quo of the global pet industry and redefine what quality truly means. We don’t follow standards; we set them."], id: ["“We don’t just make pet food. We raise the bar for the world.”", "At DAZZLE, our mission is simple: a world where every pet lives a healthier, happier life. We believe in one non-negotiable standard—if it isn’t good enough for a human to eat, it is not good enough for our pets. We are here to challenge the status quo of the global pet industry and redefine what quality truly means. We don’t follow standards; we set them."] },
    "manufacturing-ingredients.html": { en: ["Science-Based Nutrition Foundation:", "At Dazzle, we believe that every high-quality nutritional product begins with carefully selected ingredients. Therefore, Dazzle’s pet food products for dogs and cats are developed on a science-based nutrition foundation, with a strict ingredient control process to ensure optimal nutritional value, safety, and digestibility for pets.", "Dazzle’s nutritional formula combines high-quality animal proteins such as chicken, ocean fish, and salmon with natural grains, vegetables, and antioxidant-rich fruits, providing balanced energy, supporting digestion, and strengthening the immune system. In addition, the formula is enriched with functional ingredients such as Taurine, Boswellia, MSM, Yucca extract, and 3rd generation Probiotics, helping balance the gut microbiome and support overall health for dogs and cats.", "Supplying High-Quality Raw Materials for Production:", "Beyond developing nutritious pet food, Dazzle also supplies premium raw materials for the animal feed and pet food manufacturing industry. We are proud to collaborate exclusively with two reputable manufacturers from Korea: Charmfre and Daesang. Through these partnerships, Dazzle is able to provide stable, nutrient-rich ingredients that meet international quality standards.", "Charmfre Chicken Meal – A Premium Protein Source:"], id: ["Science-Based Nutrition Foundation:", "At Dazzle, we believe that every high-quality nutritional product begins with carefully selected ingredients. Therefore, Dazzle’s pet food products for dogs and cats are developed on a science-based nutrition foundation, with a strict ingredient control process to ensure optimal nutritional value, safety, and digestibility for pets.", "Dazzle’s nutritional formula combines high-quality animal proteins such as chicken, ocean fish, and salmon with natural grains, vegetables, and antioxidant-rich fruits, providing balanced energy, supporting digestion, and strengthening the immune system. In addition, the formula is enriched with functional ingredients such as Taurine, Boswellia, MSM, Yucca extract, and 3rd generation Probiotics, helping balance the gut microbiome and support overall health for dogs and cats.", "Supplying High-Quality Raw Materials for Production:", "Beyond developing nutritious pet food, Dazzle also supplies premium raw materials for the animal feed and pet food manufacturing industry. We are proud to collaborate exclusively with two reputable manufacturers from Korea: Charmfre and Daesang. Through these partnerships, Dazzle is able to provide stable, nutrient-rich ingredients that meet international quality standards.", "Charmfre Chicken Meal – A Premium Protein Source:"] },
    "pet-food.html": { en: ["For pet food, we use premium ingredients and real fresh meat to provide 100% animal-based protein, bringing real nutrition to dogs and cats, and stimulating your pet’s appetite.", "Why we always emphasize “High Digestibility”?", "In addition to protein from real meat, we also add essential vitamins A, B, C, D, and E from vegetables such as tomatoes, beetroot, and more, ensuring that your pets develop healthily down to the smallest organs.", "We also include Yucca extract to support digestion, improve stool quality, and reduce unpleasant odors.", "Our nutritional ingredients come from high-quality Australian lamb, salmon, and real chicken, ensuring that dogs and cats receive the essential nutrients they need—especially protein and healthy fats.", "Lamb is easy to digest and less likely to cause allergies, making it an excellent alternative for dogs that are sensitive to chicken."], id: ["For pet food, we use premium ingredients and real fresh meat to provide 100% animal-based protein, bringing real nutrition to dogs and cats, and stimulating your pet’s appetite.", "Why we always emphasize “High Digestibility”?", "In addition to protein from real meat, we also add essential vitamins A, B, C, D, and E from vegetables such as tomatoes, beetroot, and more, ensuring that your pets develop healthily down to the smallest organs.", "We also include Yucca extract to support digestion, improve stool quality, and reduce unpleasant odors.", "Our nutritional ingredients come from high-quality Australian lamb, salmon, and real chicken, ensuring that dogs and cats receive the essential nutrients they need—especially protein and healthy fats.", "Lamb is easy to digest and less likely to cause allergies, making it an excellent alternative for dogs that are sensitive to chicken."] },
    "contact-us.html": { en: ["Monday – Friday 8:00am – 5:00pm", "Contact Number: 070-8080-5561 E-mail: kighk1122@gmail.com", "B1-104, Seoul Forest Korea IT Center, 26, Seongsuil-ro 12-gil, Seongdong-gu, Seoul, South Korea.", "Company Name: DAZZLE VIETNAM", "Contact Number: 088-666-03-12 E-mail: dazzlepetfood.vn@gmail.com", "No. 31, Street No. 7, Gia Hoa Residential Area, 523 Do Xuan Hop Street, Phuoc Long Ward, Ho Chi Minh City, Vietnam."], id: ["Monday – Friday 8:00am – 5:00pm", "Contact Number: 070-8080-5561 E-mail: kighk1122@gmail.com", "B1-104, Seoul Forest Korea IT Center, 26, Seongsuil-ro 12-gil, Seongdong-gu, Seoul, South Korea.", "Company Name: DAZZLE VIETNAM", "Contact Number: 088-666-03-12 E-mail: dazzlepetfood.vn@gmail.com", "No. 31, Street No. 7, Gia Hoa Residential Area, 523 Do Xuan Hop Street, Phuoc Long Ward, Ho Chi Minh City, Vietnam."] }
  };

  var CFG = {
    waMainDisplay: "081 394 411 002",
    waMainIntl: "6281394411002",
    waSubDisplay: "0857-2218-1825",
    waSubIntl: "6285722181825",
    email: "sispet@sistarcompany.com",
    address: "No. 3 Jl. Setrasari Kulon 1, Bandung, Indonesia",
    sispetUrl: "https://sispet.sistarcompany.com",
    ptSistarUrl: "https://sistarcompany.com/pt-sistar-indonesia/",
    sistarUrl: "https://sistarcompany.com",
    sisPetIdUrl: "https://sispet.id",
    sisMallUrl: "https://sismall.id",
    sisTvUrl: "https://mall.sistv.id",
    vidMain: "https://www.youtube.com/embed/wC9QEFcQPN8",
    vidShorts: "https://www.youtube.com/embed/D8mCKuIfeig",
    vidCompare: "https://www.youtube.com/embed/PETSk3cTBBE"
  };

  function initLang() {
    try {
      var q = (new URLSearchParams(window.location.search || "").get("lang") || "").toLowerCase();
      if (q === "id" || q === "en") {
        try { localStorage.setItem(LANG_KEY, q); } catch (e1) {}
        return q;
      }
    } catch (e2) {}
    try {
      var s = (localStorage.getItem(LANG_KEY) || "").toLowerCase();
      if (s === "id" || s === "en") return s;
    } catch (e3) {}
    return "id";
  }

  var lang = initLang();

  function tx(idStr, enStr) {
    return (lang === "en") ? (enStr || idStr || "") : (idStr || enStr || "");
  }

  function waUrl(msg, secondary) {
    var n = secondary ? CFG.waSubIntl : CFG.waMainIntl;
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || "");
  }

  function figHtml(slotKey, altText) {
    var src = ASSETS[slotKey] || "";
    if (!src) return "";
    var pngCls = (src.toLowerCase().indexOf(".png") !== -1) ? ' class="is-png"' : '';
    return '<figure class="dz-figure"><img' + pngCls + ' src="' + src + '" data-dz-zoom="' + src + '" alt="' + (altText || "DAZZLE Pet Food") + '" loading="lazy"></figure>';
  }

  function calcPortion(weightKg, factor, meKcalKg, count) {
    var bw  = Math.max(0.5, parseFloat(weightKg) || 4.0);
    var fac = Math.max(0.8, parseFloat(factor) || 1.4);
    var me  = Math.max(2200, parseFloat(meKcalKg) || 3380);
    var cnt = Math.max(1, parseInt(count, 10) || 1);
    var rer = 70.0 * Math.pow(bw, 0.75);
    var der = rer * fac;
    var g1  = Math.max(15, Math.round(der / (me / 1000.0)));
    var gT  = g1 * cnt;
    return {
      rer: Math.round(rer),
      der: Math.round(der),
      gramsOne: g1,
      gramsTotal: gT,
      d70:   (70.0 / gT).toFixed(1),
      d200:  (200.0 / gT).toFixed(1),
      d800:  (800.0 / gT).toFixed(1),
      d1500: (1500.0 / gT).toFixed(1),
      d15k:  (15000.0 / gT).toFixed(1)
    };
  }

  function routeFile() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html").toLowerCase().replace(/^id__/, "");
    if (!seg || seg === "dazzle") seg = "index.html";
    if (seg.indexOf(".html") === -1) seg += ".html";
    return seg;
  }

  function activeNavGroup() {
    var f = routeFile();
    if (f === "index.html") return "home";
    if (f === "introduction.html" || f === "vision-mission.html" || f === "ceo-message.html" || f === "manufacturing-ingredients.html") return "about";
    if (f === "pet-food.html") return "nutrition";
    if (f === "shop.html" || f === "brochure.html" || f.indexOf("product") === 0) return "products";
    if (f === "reviews-community.html") return "reviews";
    if (f === "b2b-partnership.html") return "partnership";
    if (f === "contact-us.html") return "contact";
    return "home";
  }

  function bindZoom(scope) {
    var root = scope || document;
    var modal = document.getElementById("dz-zoom");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "dz-zoom";
      modal.innerHTML = '<img id="dz-zoom-img" src="" alt="DAZZLE">';
      modal.addEventListener("click", function () { modal.classList.remove("is-open"); });
      document.body.appendChild(modal);
    }
    root.querySelectorAll("[data-dz-zoom]").forEach(function (im) {
      if (im.getAttribute("data-zb") === "1") return;
      im.setAttribute("data-zb", "1");
      im.addEventListener("click", function () {
        document.getElementById("dz-zoom-img").src = im.getAttribute("data-dz-zoom") || im.src;
        modal.classList.add("is-open");
      });
    });
  }

  function renderShell() {
    var act = activeNavGroup();
    ["dz-header", "dz-drawer", "dz-footer", "dz-wa", "dzr-global-header", "dzr-mobile-drawer", "dzr-global-footer", "dzr-wa-concierge"].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var waParent = waUrl(tx("Halo DAZZLE Indonesia, saya ingin berkonsultasi mengenai pakan DAZZLE untuk hewan peliharaan saya.", "Hello DAZZLE Indonesia, I would like nutrition guidance on DAZZLE for my pet."));
    var waBiz    = waUrl(tx("Halo PT. SISTAR Indonesia (Partnership Desk), kami ingin menanyakan program kemitraan resmi DAZZLE.", "Hello PT. SISTAR Indonesia (Partnership Desk), we would like to inquire about DAZZLE Partnership."));

    var hdr = document.createElement("header");
    hdr.id = "dz-header";
    hdr.innerHTML =
      '<div class="dz-bar1"><div class="dz-bar1-in">' +
        '<a class="dz-sis-mark" href="' + CFG.sispetUrl + '"><span class="o">sis</span><span class="b">Pet</span></a>' +
        '<div class="dz-bar1-right">' +
          '<a href="' + CFG.ptSistarUrl + '" target="_blank" rel="noopener">PT. SISTAR Indonesia</a>' +
          '<a href="' + CFG.sistarUrl + '" target="_blank" rel="noopener">sistarcompany.com</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="dz-bar2">' +
        '<a class="dz-logo" href="./index.html" aria-label="DAZZLE"><img src="' + ASSETS.logo + '" alt="DAZZLE"></a>' +
        '<nav class="dz-nav" aria-label="Main Menu">' +
          '<div class="dz-nav-item"><a class="dz-nav-link' + (act === "home" ? " is-active" : "") + '" href="./index.html">' + tx("Beranda", "Home") + '</a></div>' +
          '<div class="dz-nav-item has-sub">' +
            '<a class="dz-nav-link' + (act === "about" ? " is-active" : "") + '" href="./introduction.html">' + tx("Tentang DAZZLE", "About DAZZLE") + '</a>' +
            '<div class="dz-subnav">' +
              '<a href="./introduction.html">' + tx("Cerita &amp; Filosofi DAZZLE", "Brand Introduction") + '</a>' +
              '<a href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas Bahan", "Facility &amp; Ingredients") + '</a>' +
              '<a href="./vision-mission.html">' + tx("Visi &amp; Misi", "Vision &amp; Mission") + '</a>' +
              '<a href="./ceo-message.html">' + tx("Pesan CEO", "CEO Message") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dz-nav-item"><a class="dz-nav-link' + (act === "nutrition" ? " is-active" : "") + '" href="./pet-food.html">' + tx("Nutrisi", "Nutrition") + '</a></div>' +
          '<div class="dz-nav-item has-sub">' +
            '<a class="dz-nav-link' + (act === "products" ? " is-active" : "") + '" href="./shop.html">' + tx("Produk", "Products") + '</a>' +
            '<div class="dz-subnav">' +
              '<a href="./shop.html">' + tx("Semua Produk DAZZLE", "All DAZZLE Products") + '</a>' +
              '<a href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed — Lamb &amp; Rice</a>' +
              '<a href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage — Lamb &amp; Rice</a>' +
              '<a href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat All-Stage — Chicken &amp; Salmon</a>' +
              '<a href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Dog Food — Tear Stains</a>' +
              '<a href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Dog Food — Bronchi</a>' +
              '<a href="./brochure.html">' + tx("Brosur Nutrisi", "Digital Brochure") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dz-nav-item"><a class="dz-nav-link' + (act === "reviews" ? " is-active" : "") + '" href="./reviews-community.html">' + tx("Ulasan", "Reviews") + '</a></div>' +
          '<div class="dz-nav-item"><a class="dz-nav-link' + (act === "partnership" ? " is-active" : "") + '" href="./b2b-partnership.html">Partnership</a></div>' +
          '<div class="dz-nav-item"><a class="dz-nav-link' + (act === "contact" ? " is-active" : "") + '" href="./contact-us.html">' + tx("Kontak", "Contact") + '</a></div>' +
        '</nav>' +
        '<div class="dz-controls">' +
          '<div class="dz-lang" role="group" aria-label="Language">' +
            '<button type="button" class="' + (lang === "id" ? "is-active" : "") + '" data-dz-lang="id">ID</button>' +
            '<button type="button" class="' + (lang === "en" ? "is-active" : "") + '" data-dz-lang="en">EN</button>' +
          '</div>' +
          '<button type="button" class="dz-burger" id="dz-burger-btn" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var drw = document.createElement("nav");
    drw.id = "dz-drawer";
    drw.innerHTML =
      '<a href="./index.html">' + tx("Beranda", "Home") + '</a>' +
      '<a href="./introduction.html">' + tx("Tentang DAZZLE", "About DAZZLE") + '</a>' +
      '<a class="sub" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas Bahan", "Facility &amp; Ingredients") + '</a>' +
      '<a class="sub" href="./vision-mission.html">' + tx("Visi &amp; Misi", "Vision &amp; Mission") + '</a>' +
      '<a class="sub" href="./ceo-message.html">' + tx("Pesan CEO", "CEO Message") + '</a>' +
      '<a href="./pet-food.html">' + tx("Nutrisi", "Nutrition") + '</a>' +
      '<a href="./shop.html">' + tx("Produk", "Products") + '</a>' +
      '<a class="sub" href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed (5mm)</a>' +
      '<a class="sub" href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage (7mm)</a>' +
      '<a class="sub" href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat Chicken &amp; Salmon</a>' +
      '<a class="sub" href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Tear Stains</a>' +
      '<a class="sub" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Bronchi</a>' +
      '<a href="./reviews-community.html">' + tx("Ulasan", "Reviews") + '</a>' +
      '<a href="./b2b-partnership.html">Partnership</a>' +
      '<a href="./contact-us.html">' + tx("Kontak", "Contact") + '</a>';
    hdr.insertAdjacentElement("afterend", drw);

    var bBtn = document.getElementById("dz-burger-btn");
    if (bBtn) {
      bBtn.addEventListener("click", function () {
        var op = drw.classList.toggle("is-open");
        bBtn.textContent = op ? "✕" : "☰";
      });
    }

    var ftr = document.createElement("footer");
    ftr.id = "dz-footer";
    ftr.innerHTML =
      '<div class="dz-ftr-grid">' +
        '<div class="dz-ftr-col">' +
          '<img src="' + ASSETS.logo + '" alt="DAZZLE" style="height:32px;width:auto;margin-bottom:14px;display:block;">' +
          '<p style="font-size:14px;line-height:1.8;margin:0;color:#4B5563;">' +
            tx("Nutrisi fungsional anjing dan kucing dari fasilitas ruang bersih HACCP Korea Selatan. Diimpor dan dikelola secara resmi di Indonesia oleh PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company).", "Functional dog and cat nutrition crafted in South Korean HACCP cleanroom facilities. Officially imported and stewarded in Indonesia by PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company).") +
          '</p>' +
        '</div>' +
        '<div class="dz-ftr-col">' +
          '<h4>' + tx("Produk DAZZLE", "Products") + '</h4>' +
          '<ul>' +
            '<li><a href="./shop.html">' + tx("Semua Produk", "All Products") + '</a></li>' +
            '<li><a href="./product__dazzle-small-breed-dog-food.html">Dog Small Breed (5mm)</a></li>' +
            '<li><a href="./product__dazzle-lamb-rice-dog-food.html">Dog All-Stage (7mm)</a></li>' +
            '<li><a href="./product__dry-food-cat-dazzle-all-life-stages.html">Cat Chicken &amp; Salmon</a></li>' +
            '<li><a href="./product__soft-dog-food-dazzle-tear-stain.html">Soft Dog Food — Tear Stains</a></li>' +
            '<li><a href="./product__soft-dog-food-lamb-rice-all-life-stages.html">Soft Dog Food — Bronchi</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="dz-ftr-col">' +
          '<h4>' + tx("Tentang &amp; Nutrisi", "About &amp; Nutrition") + '</h4>' +
          '<ul>' +
            '<li><a href="./introduction.html">' + tx("Cerita DAZZLE", "Brand Introduction") + '</a></li>' +
            '<li><a href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Bahan Baku", "Facility &amp; Ingredients") + '</a></li>' +
            '<li><a href="./pet-food.html">' + tx("Sains Nutrisi", "Nutrition Science") + '</a></li>' +
            '<li><a href="./reviews-community.html">' + tx("Ulasan Konsumen", "Customer Reviews") + '</a></li>' +
            '<li><a href="./vision-mission.html">' + tx("Visi &amp; Misi", "Vision &amp; Mission") + '</a></li>' +
            '<li><a href="./b2b-partnership.html">Partnership</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="dz-ftr-col">' +
          '<h4>' + tx("Kontak Resmi", "Official Contact") + '</h4>' +
          '<ul>' +
            '<li><strong style="color:#111827;">PT. SISTAR Indonesia</strong></li>' +
            '<li style="font-size:13.5px;">' + CFG.address + '</li>' +
            '<li><a href="' + waParent + '" target="_blank" rel="noopener">WhatsApp: ' + CFG.waMainDisplay + '</a></li>' +
            '<li><a href="mailto:' + CFG.email + '">' + CFG.email + '</a></li>' +
            '<li><a href="./b2b-partnership.html">Partnership</a> · <a href="./contact-us.html">' + tx("Kontak", "Contact") + '</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="dz-ftr-base">' +
        '<span>© 2026 DAZZLE Indonesia · PT. SISTAR Indonesia (sisPet Inc., *sc- sistar company)</span>' +
        '<span><a href="' + CFG.sispetUrl + '" style="color:#6B7280;text-decoration:none;">sispet.sistarcompany.com</a></span>' +
      '</div>';
    document.body.appendChild(ftr);

    var wa = document.createElement("div");
    wa.id = "dz-wa";
    wa.innerHTML =
      '<div class="dz-wa-menu">' +
        '<a href="' + waParent + '" target="_blank" rel="noopener"><strong>' + tx("Konsultasi Pemilik Hewan", "Pet Parent Nutrition Care") + '</strong><small>WhatsApp ' + CFG.waMainDisplay + '</small></a>' +
        '<a href="' + waBiz + '" target="_blank" rel="noopener"><strong>Partnership</strong><small>' + tx("Pet Shop, Klinik, Salon &amp; Distributor", "Pet Shop, Vet Clinic, Salon &amp; Distributor") + '</small></a>' +
      '</div>' +
      '<button type="button" class="dz-wa-btn" id="dz-wa-btn">WhatsApp</button>';
    document.body.appendChild(wa);

    document.getElementById("dz-wa-btn").addEventListener("click", function (e) {
      e.stopPropagation();
      wa.classList.toggle("is-open");
    });
    document.addEventListener("click", function (e) {
      if (wa && !wa.contains(e.target)) wa.classList.remove("is-open");
    });
  }

  function setLang(next) {
    lang = (next === "en") ? "en" : "id";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.documentElement.setAttribute("lang", lang);
    renderShell();
    hooks.forEach(function (fn) { try { fn(lang); } catch (err) {} });
    bindZoom(document);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-dz-lang]") : null;
    if (b) {
      e.preventDefault();
      setLang(b.getAttribute("data-dz-lang"));
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.setAttribute("lang", lang);
    renderShell();
    bindZoom(document);
  });

  window.DZC = {
    cfg: CFG,
    assets: ASSETS,
    orig: ORIG_COPY,
    tx: tx,
    getLang: function () { return lang; },
    setLang: setLang,
    onLang: function (fn) { if (typeof fn === "function") hooks.push(fn); },
    waUrl: waUrl,
    fig: figHtml,
    calc: calcPortion,
    route: routeFile,
    bindZoom: bindZoom
  };
  window.DZR = {
    config: {
      addressId: CFG.address, email: CFG.email,
      waMain: { display: CFG.waMainDisplay, intl: CFG.waMainIntl },
      waSub:  { display: CFG.waSubDisplay,  intl: CFG.waSubIntl },
      domains: { sispet: CFG.sispetUrl, ptSistar: CFG.ptSistarUrl, sistar: CFG.sistarUrl, sisPetId: CFG.sisPetIdUrl, sisMallId: CFG.sisMallUrl, sisTvId: CFG.sisTvUrl, sistarFair: "https://proposal.sistarcompany.com/sistar-fair/" },
      videos: { brandMainEmbed: CFG.vidMain, brandShortsEmbed: CFG.vidShorts, krTop10CompareEmbed: CFG.vidCompare }
    },
    getLang: function () { return lang; },
    setLang: setLang,
    tx: tx,
    onLangChange: function (fn) { if (typeof fn === "function") hooks.push(fn); },
    waLink: waUrl,
    calcRation: function (w, f, m, c) {
      var r = calcPortion(w, f, m, c);
      return { rerKcal: r.rer, derKcal: r.der, gramsPerPet: r.gramsOne, gramsTotal: r.gramsTotal, days70g: r.d70, days200g: r.d200, days800g: r.d800, days1500g: r.d1500, days15kg: r.d15k };
    },
    bindZoom: bindZoom
  };
})();