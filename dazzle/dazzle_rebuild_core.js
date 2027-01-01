/* ==========================================================================
   DAZZLE Indonesia — Clean Consumer Core & Contextual Content Weaver (V2.1)
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "dzr_lang_pref";
  var listeners   = [];

  var CONFIG = {
    defaultLang: "id",
    brandName: "DAZZLE",
    division: "sisPet Inc., *sc- sistar company",
    importerId: "PT. SISTAR Indonesia",
    addressId: "No. 3 Jl. Setrasari Kulon 1, Bandung, Indonesia",
    email: "sispet@sistarcompany.com",
    waMain: { display: "081 394 411 002", intl: "6281394411002" },
    waSub:  { display: "0857-2218-1825", intl: "6285722181825" },
    domains: {
      sistar: "https://sistarcompany.com",
      ptSistar: "https://sistarcompany.com/pt-sistar-indonesia/",
      sispet: "https://sispet.sistarcompany.com",
      medix: "https://sistar-medix.sistarcompany.com",
      sistarFair: "https://proposal.sistarcompany.com/sistar-fair/",
      sisPetId: "https://sispet.id",
      sisMarketId: "https://sismarket.id",
      sisMallId: "https://sismall.id",
      sisTvId: "https://mall.sistv.id"
    },
    videos: {
      brandMainEmbed: "https://www.youtube.com/embed/wC9QEFcQPN8",
      brandShortsEmbed: "https://www.youtube.com/embed/D8mCKuIfeig",
      krTop10CompareEmbed: "https://www.youtube.com/embed/PETSk3cTBBE"
    }
  };

  function detectInitialLang() {
    try {
      var sp = new URLSearchParams(window.location.search || "");
      var qLang = (sp.get("lang") || "").toLowerCase();
      if (qLang === "id" || qLang === "en") {
        try { localStorage.setItem(STORAGE_KEY, qLang); } catch (e1) {}
        return qLang;
      }
    } catch (e2) {}
    try {
      var saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "id" || saved === "en") return saved;
    } catch (e3) {}
    return "id";
  }

  var currentLang = detectInitialLang();

  function stripArrows(str) {
    if (typeof str !== "string") return str;
    return str.replace(/\s*[↗→↓←▾▸▶]\s*/g, " ").replace(/\s{2,}/g, " ").trim();
  }

  function tx(idText, enText) {
    return (currentLang === "en")
      ? ((typeof enText === "string" && enText.length > 0) ? enText : idText)
      : ((typeof idText === "string" && idText.length > 0) ? idText : enText);
  }

  function currentCanonicalFile() {
    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html").toLowerCase();
    seg = seg.replace(/^id__/, "");
    if (!seg || seg === "dazzle") seg = "index.html";
    if (seg.indexOf(".html") === -1) seg = seg + ".html";
    if (seg === "product__dazzle-cat-chicken-salmon.html") seg = "product__dry-food-cat-dazzle-all-life-stages.html";
    if (seg === "product__soft-dog-food-dazzle-bronchi.html") seg = "product__soft-dog-food-lamb-rice-all-life-stages.html";
    return seg;
  }

  function resolveImgUrl(src) {
    if (!src) return src;
    if (window.location.protocol.indexOf("http") === 0) {
      var p = window.location.pathname || "";
      if (p === "/dazzle" && src.indexOf("./storage/") === 0) {
        return "/dazzle/" + src.substring(2);
      }
    }
    return src;
  }

  function cleanAndWeaveContextualDom(scope) {
    var root = scope || document;

    root.querySelectorAll(".dzr-home-jumpbar, .dzr-visual-caption, .dzr-brand-tier, .dzr-sol-code").forEach(function (el) {
      el.remove();
    });

    root.querySelectorAll(".dzr-orig-gallery, .dzr-fac-gallery, .dzr-sci-gallery, .dzr-rev-gallery, .dzr-shop-gallery, .dzr-pdp-gallery, .dzr-part-gallery").forEach(function (gal) {
      var parentBlock = gal.parentElement;
      if (parentBlock && parentBlock.tagName === "DIV" && parentBlock.querySelectorAll("h2, h3").length <= 1) {
        parentBlock.remove();
      } else {
        gal.remove();
      }
    });

    document.querySelectorAll("a, button").forEach(function (el) {
      if (el.children.length === 0 && el.textContent && /[↗→↓←▾▸▶]/.test(el.textContent)) {
        el.textContent = stripArrows(el.textContent);
      } else {
        for (var i = 0; i < el.childNodes.length; i++) {
          var nd = el.childNodes[i];
          if (nd.nodeType === 3 && nd.nodeValue && /[↗→↓←▾▸▶]/.test(nd.nodeValue)) {
            nd.nodeValue = nd.nodeValue.replace(/[↗→↓←▾▸▶]/g, "");
          }
        }
      }
    });

    var ctx = window.DAZZLE_ORIGINAL_CONTEXT;
    var pageKey = currentCanonicalFile();
    var pageData = (ctx && ctx.pages && ctx.pages[pageKey]) ? ctx.pages[pageKey] : null;

    var mainMount = document.querySelector("main.dzr-app");
    if (mainMount && pageData && !document.getElementById("dzr-woven-original-sections") && pageKey !== "introduction.html" && pageKey !== "ceo-message.html") {
      var validSecs = (pageData.sections || []).filter(function (s) {
        var txt = (currentLang === "en" ? s.pEn : s.pId) || s.pEn || s.pId || "";
        return txt.length > 35 && s.img && s.img.length > 4;
      }).slice(0, 6);

      if (validSecs.length === 0 && pageData.images && pageData.images.length > 0 && pageKey.indexOf("product__") === 0) {
        validSecs.push({
          hId: "Kemasan & Spesifikasi Asli DAZZLE",
          hEn: "Authentic DAZZLE Product Packaging & Overview",
          pId: ((pageData.sections && pageData.sections[0] && pageData.sections[0].pId) ? pageData.sections[0].pId : "Kemasan kedap udara NO AIR-HOLE asli dari fasilitas produksi ruang bersih HACCP Korea Selatan, menjaga kesegaran aroma minyak hewani DAZZLE PREMIX dan potensi sinbiotik di iklim tropis."),
          pEn: ((pageData.sections && pageData.sections[0] && pageData.sections[0].pEn) ? pageData.sections[0].pEn : "Authentic NO AIR-HOLE barrier packaging sealed at our South Korean HACCP cleanroom facility, preserving natural DAZZLE PREMIX aroma and synbiotic freshness in tropical climates."),
          img: pageData.images[0]
        });
      }

      if (validSecs.length > 0) {
        var wovenSec = document.createElement("section");
        wovenSec.id = "dzr-woven-original-sections";
        wovenSec.className = "dzr-section dzr-orig-context-sec";

        var blocksHtml = validSecs.map(function (s, idx) {
          var hTxt = (currentLang === "en" ? s.hEn : s.hId) || s.hEn || s.hId || "";
          var pTxt = (currentLang === "en" ? s.pEn : s.pId) || s.pEn || s.pId || "";
          var parasHtml = pTxt.split("\n\n").map(function (para) {
            return '<p class="dzr-prose">' + para + '</p>';
          }).join("");
          var imgUrl = resolveImgUrl(s.img);
          var textCol = '<div>' + (hTxt ? '<h2 class="dzr-h2">' + hTxt + '</h2>' : '') + parasHtml + '</div>';
          var imgCol  = '<div class="dzr-visual-card"><img src="' + imgUrl + '" data-dzr-zoom="' + imgUrl + '" alt="DAZZLE Nutrition" loading="lazy"></div>';

          return (
            '<div class="dzr-orig-block">' +
              '<div class="dzr-split">' +
                ((idx % 2 === 0) ? (textCol + imgCol) : (imgCol + textCol)) +
              '</div>' +
            '</div>'
          );
        }).join("");

        wovenSec.innerHTML = '<div class="dzr-container">' + blocksHtml + '</div>';

        var allSecs = mainMount.querySelectorAll(":scope > section");
        if (pageKey.indexOf("product__") === 0 && allSecs.length >= 2) {
          mainMount.insertBefore(wovenSec, allSecs[1]);
        } else if (allSecs.length >= 2) {
          mainMount.insertBefore(wovenSec, allSecs[allSecs.length - 1]);
        } else {
          mainMount.appendChild(wovenSec);
        }
      }
    }

    root.querySelectorAll("img").forEach(function (im) {
      var s = im.getAttribute("src");
      if (s) im.setAttribute("src", resolveImgUrl(s));
    });
  }

  function applyDomTranslations(rootEl) {
    var scope = rootEl || document;
    document.documentElement.setAttribute("lang", currentLang);

    scope.querySelectorAll("[data-dzr-id]").forEach(function (el) {
      var idVal = el.getAttribute("data-dzr-id") || "";
      var enVal = el.getAttribute("data-dzr-en") || idVal;
      var chosen = (currentLang === "en") ? enVal : idVal;
      if (el.getAttribute("data-dzr-html") === "1") {
        el.innerHTML = chosen;
      } else {
        el.textContent = stripArrows(chosen);
      }
    });

    document.querySelectorAll("[data-dzr-lang-btn]").forEach(function (btn) {
      var bLang = btn.getAttribute("data-dzr-lang-btn");
      btn.classList.toggle("is-active", bLang === currentLang);
    });
  }

  function setLang(nextLang) {
    var norm = (nextLang === "en") ? "en" : "id";
    currentLang = norm;
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}

    var oldWoven = document.getElementById("dzr-woven-original-sections");
    if (oldWoven) oldWoven.remove();

    applyDomTranslations(document);
    listeners.forEach(function (fn) {
      try { fn(currentLang); } catch (err) {}
    });
    cleanAndWeaveContextualDom(document);
    bindZoomImages(document);
  }

  function onLangChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  function waLink(message, useSecondary) {
    var num = useSecondary ? CONFIG.waSub.intl : CONFIG.waMain.intl;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message || "");
  }

  function calcMetabolicRation(weightKg, factor, meKcalPerKg, count) {
    var bw  = Math.max(0.4, parseFloat(weightKg) || 4.0);
    var fac = Math.max(0.7, parseFloat(factor) || 1.4);
    var me  = Math.max(2000, parseFloat(meKcalPerKg) || 3380);
    var cnt = Math.max(1, parseInt(count, 10) || 1);

    var rer      = 70.0 * Math.pow(bw, 0.75);
    var der      = rer * fac;
    var gramsOne = Math.max(15, Math.round(der / (me / 1000.0)));
    var gramsTot = gramsOne * cnt;

    return {
      rerKcal: Math.round(rer),
      derKcal: Math.round(der),
      gramsPerPet: gramsOne,
      gramsTotal: gramsTot,
      days70g:   (70.0 / gramsTot).toFixed(1),
      days200g:  (200.0 / gramsTot).toFixed(1),
      days800g:  (800.0 / gramsTot).toFixed(1),
      days1500g: (1500.0 / gramsTot).toFixed(1),
      days15kg:  (15000.0 / gramsTot).toFixed(1)
    };
  }

  function ensureLightbox() {
    var lb = document.getElementById("dzr-lightbox");
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = "dzr-lightbox";
    lb.innerHTML = '<img id="dzr-lightbox-img" src="" alt="DAZZLE Visual">';
    lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
    document.body.appendChild(lb);
    return lb;
  }

  function openLightbox(src) {
    if (!src) return;
    var lb = ensureLightbox();
    document.getElementById("dzr-lightbox-img").src = resolveImgUrl(src);
    lb.classList.add("is-open");
  }

  function bindZoomImages(rootEl) {
    var scope = rootEl || document;
    cleanAndWeaveContextualDom(scope);
    scope.querySelectorAll("[data-dzr-zoom]").forEach(function (img) {
      if (img.getAttribute("data-dzr-zoom-bound") === "1") return;
      img.setAttribute("data-dzr-zoom-bound", "1");
      img.addEventListener("click", function () {
        openLightbox(img.getAttribute("data-dzr-zoom") || img.getAttribute("src"));
      });
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-dzr-lang-btn]") : null;
    if (btn) {
      ev.preventDefault();
      setLang(btn.getAttribute("data-dzr-lang-btn"));
    }
  });

  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG") {
      var step = parseInt(t.getAttribute("data-dzr-fb") || "0", 10);
      var fbs = (window.DAZZLE_ORIGINAL_CONTEXT && window.DAZZLE_ORIGINAL_CONTEXT.verifiedFallbacks) || [];
      if (step === 0 && fbs.length > 0) {
        t.setAttribute("data-dzr-fb", "1");
        t.src = resolveImgUrl(fbs[0]);
      } else if (step === 1) {
        t.setAttribute("data-dzr-fb", "2");
        t.style.display = "none";
      }
    }
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("dzr-body");
    applyDomTranslations(document);
    bindZoomImages(document);
  });

  window.DZR = {
    config: CONFIG,
    getLang: function () { return currentLang; },
    setLang: setLang,
    tx: tx,
    applyDom: applyDomTranslations,
    onLangChange: onLangChange,
    waLink: waLink,
    calcRation: calcMetabolicRation,
    openLightbox: openLightbox,
    bindZoom: bindZoomImages
  };
})();