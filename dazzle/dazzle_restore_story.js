/* ==========================================================================
   DAZZLE Indonesia — Dedicated Authentic Brand Story (introduction.html) &
   CEO Message (ceo-message.html) Contextual Renderer
   ========================================================================== */
(function () {
  "use strict";

  function renderAuthenticStoryPage() {
    var root = document.getElementById("dzr-story-mount");
    if (!root || !window.DZR) return;
    var tx  = DZR.tx;
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "").toLowerCase().replace(/^id__/, "");
    var isCeo = (seg.indexOf("ceo-message") !== -1);

    var ctx = window.DAZZLE_ORIGINAL_CONTEXT || {};
    var pKey = isCeo ? "ceo-message.html" : "introduction.html";
    var pData = (ctx.pages && ctx.pages[pKey]) ? ctx.pages[pKey] : { images: [], sections: [] };
    var lang = DZR.getLang();

    var heroImg = isCeo
      ? "./storage/rebuilt_s04/s4-09-ceo-executive-stewardship.jpg"
      : "./storage/rebuilt_s04/s4-01-vision-editorial-hero.jpg";

    var heroHtml = isCeo ? (
      '<section class="dzr-section">' +
        '<div class="dzr-container"><div class="dzr-split">' +
          '<div>' +
            '<span class="dzr-eyebrow">' + tx("PESAN KEPEMIMPINAN DAZZLE", "CEO MESSAGE") + '</span>' +
            '<h1 class="dzr-h1">' + tx("Janji Kejujuran Nutrisi untuk Anggota Keluarga Berbulu yang Anda Cintai", "A Promise of Honest Nutrition for Your Beloved Companion") + '</h1>' +
            '<p class="dzr-lead">' + tx("Setiap mangkuk pakan menentukan kualitas hidup, kilau bulu, kenyamanan pencernaan, dan kebahagiaan harian anjing serta kucing Anda. DAZZLE lahir di Korea Selatan dari keyakinan sederhana: buatlah makanan hewan dengan disiplin bahan baku yang sama bersihnya dengan makanan yang kita percaya di rumah sendiri.", "Every bowl shapes the daily vitality, coat health, digestive comfort, and longevity of your dog or cat. DAZZLE was founded in South Korea on a straightforward conviction: craft companion-animal nutrition with uncompromising ingredient purity and cleanroom care.") + '</p>' +
            '<p class="dzr-prose">' + tx("Bersama PT. SISTAR Indonesia dan sisPet Inc., kami menghadirkan standar ruang bersih HACCP Korea, formulasi Bebas Babi, pengujian COA bulanan, serta kemasan kedap NO AIR-HOLE agar setiap butir tiba dalam keadaan segar di tangan pemilik hewan Indonesia.", "Together with PT. SISTAR Indonesia and sisPet Inc., we bring South Korean HACCP cleanroom engineering, Pork-Free formulations, monthly accredited COA verification, and NO AIR-HOLE tropical barrier packaging directly to Indonesian pet parents.") + '</p>' +
          '</div>' +
          '<div class="dzr-visual-card"><img src="' + heroImg + '" data-dzr-zoom="' + heroImg + '" alt="DAZZLE CEO Message"></div>' +
        '</div></div>' +
      '</section>'
    ) : (
      '<section class="dzr-section">' +
        '<div class="dzr-container"><div class="dzr-split">' +
          '<div>' +
            '<span class="dzr-eyebrow">' + tx("TENTANG DAZZLE PET FOOD", "BRAND INTRODUCTION") + '</span>' +
            '<h1 class="dzr-h1">' + tx("Nutrisi Fungsional Korea yang Mengutamakan Kesehatan Nyata Anjing &amp; Kucing", "Korean Functional Pet Nutrition Crafted Around Visible Everyday Health") + '</h1>' +
            '<p class="dzr-lead">' + tx("DAZZLE menggabungkan ilmu gizi hewan pendamping modern Korea dengan bahan baku murni berdaya cerna tinggi—dirancang bukan sekadar untuk mengenyangkan, melainkan untuk merawat pencernaan, sendi, saluran kemih kucing, kebersihan area mata, dan saluran pernapasan secara harian.", "DAZZLE unites modern Korean companion-animal nutritional science with high-digestibility raw ingredients—formulated not merely to fill the bowl, but to support digestion, joints, feline urinary health, clean periocular fur, and gentle breathing every day.") + '</p>' +
            '<div class="dzr-actions">' +
              '<a class="dzr-btn dzr-btn-primary" href="./shop.html">' + tx("Lihat Produk DAZZLE", "Explore DAZZLE Products") + '</a>' +
              '<a class="dzr-btn dzr-btn-outline" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Bahan Baku", "Facility &amp; Ingredients") + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="dzr-visual-card"><img src="' + heroImg + '" data-dzr-zoom="' + heroImg + '" alt="DAZZLE Brand Introduction"></div>' +
        '</div></div>' +
      '</section>'
    );

    var origBlocks = (pData.sections || []).filter(function (s) {
      var body = (lang === "en" ? s.pEn : s.pId) || s.pEn || s.pId || "";
      return body.length > 25;
    });

    var origSecsHtml = origBlocks.map(function (s, idx) {
      var hTxt = (lang === "en" ? s.hEn : s.hId) || s.hEn || s.hId || "";
      var pTxt = (lang === "en" ? s.pEn : s.pId) || s.pEn || s.pId || "";
      var pHtml = pTxt.split("\n\n").map(function (p) { return '<p class="dzr-prose">' + p + '</p>'; }).join("");
      var imgCandidate = s.img || ((pData.images && pData.images.length > idx) ? pData.images[idx] : "");

      if (imgCandidate) {
        var tCol = '<div>' + (hTxt ? '<h2 class="dzr-h2">' + hTxt + '</h2>' : '') + pHtml + '</div>';
        var iCol = '<div class="dzr-visual-card"><img src="' + imgCandidate + '" data-dzr-zoom="' + imgCandidate + '" alt="DAZZLE Story" loading="lazy"></div>';
        return '<section class="dzr-section"><div class="dzr-container"><div class="dzr-split">' + ((idx % 2 === 0) ? (iCol + tCol) : (tCol + iCol)) + '</div></div></section>';
      }
      return '<section class="dzr-section"><div class="dzr-container" style="max-width:820px;">' + (hTxt ? '<h2 class="dzr-h2">' + hTxt + '</h2>' : '') + pHtml + '</div></section>';
    }).join("");

    root.innerHTML = heroHtml + origSecsHtml;
    DZR.bindZoom(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderAuthenticStoryPage();
      if (window.DZR) DZR.onLangChange(renderAuthenticStoryPage);
    });
  } else {
    renderAuthenticStoryPage();
    if (window.DZR) DZR.onLangChange(renderAuthenticStoryPage);
  }
})();