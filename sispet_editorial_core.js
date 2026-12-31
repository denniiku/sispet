/* ==========================================================================
   sisPet Inc. — Editorial Core + Safe Image & Sky-Blue Contrast Guard (Hotfix)
   1) NEVER hides <img>, <picture>, <svg>, or any wrapper containing an image
      or CSS background-image: url(...)
   2) Strips ONLY dark gradient layers from background-image while preserving
      the underlying url(...) photo 100% intact
   3) Lossless paragraph breathing (never drops decimal numbers like 50g–8.5kg)
   4) Consistent #0284C7 blue styling on all primary CTA buttons of any width
   ========================================================================== */
(function () {
  "use strict";
  var busy = false;

  window.__SISPET_GET_LANG = function () {
    var act = document.querySelector("[data-corp-lang].is-active, .corp-lang-btn.is-active");
    if (act) {
      var code = (act.getAttribute("data-corp-lang") || act.textContent || "").trim().toLowerCase();
      if (code === "id") return "id";
      if (code === "en") return "en";
    }
    try {
      var saved = (localStorage.getItem("sispet_corp_lang") || localStorage.getItem("sispet_lang") || "").toLowerCase();
      if (saved === "id") return "id";
      if (saved === "en") return "en";
    } catch (e) {}
    var hl = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    return hl === "id" ? "id" : "en";
  };

  function parseRgb(str) {
    if (!str) return null;
    var m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/i);
    if (!m) return null;
    return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10), a: m[4] !== undefined ? parseFloat(m[4]) : 1.0 };
  }

  function luma(c) { return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; }

  /* Extract clean url(...) from a CSS background-image string if present */
  function extractCssUrl(bgStr) {
    if (!bgStr || bgStr === "none") return null;
    var matches = bgStr.match(/url\([^)]+\)/gi);
    if (!matches || matches.length === 0) return null;
    return matches[matches.length - 1];
  }

  function nodeHasBgUrl(node) {
    if (!node || node.nodeType !== 1) return false;
    var inl = (node.style && (node.style.backgroundImage || node.style.background)) || "";
    if (inl.indexOf("url(") !== -1) return true;
    var cs = window.getComputedStyle(node);
    return !!(cs && cs.backgroundImage && cs.backgroundImage.indexOf("url(") !== -1);
  }

  /* Returns true if node IS a visual media element OR contains any descendant image / bg-url */
  function containsVisualMedia(node) {
    if (!node || node.nodeType !== 1) return false;
    var t = node.tagName;
    if (t === "IMG" || t === "PICTURE" || t === "SOURCE" || t === "SVG" || t === "CANVAS" || t === "VIDEO") return true;
    if (nodeHasBgUrl(node)) return true;
    if (node.querySelector && node.querySelector("img, picture, svg, canvas, video")) return true;
    var all = node.querySelectorAll ? node.querySelectorAll("*") : [];
    for (var i = 0; i < all.length; i++) {
      if (nodeHasBgUrl(all[i])) return true;
    }
    return false;
  }

  /* Clean ONLY non-visual text/pill overlays inside dedicated photo banners while preserving ALL images */
  function cleanBannerOverlaysSafely() {
    var app = document.getElementById("corp-app");
    if (!app) return;

    /* A. Strip dark gradient layers from any element that has BOTH gradient AND url(...), keeping url(...)! */
    var allNodes = app.querySelectorAll("*");
    for (var n = 0; n < allNodes.length; n++) {
      var el = allNodes[n];
      var cs = window.getComputedStyle(el);
      var bgImg = (el.style && el.style.backgroundImage) || (cs && cs.backgroundImage) || "";
      if (bgImg.indexOf("url(") !== -1 && bgImg.indexOf("gradient") !== -1) {
        var cleanUrl = extractCssUrl(bgImg);
        if (cleanUrl) {
          el.style.setProperty("background-image", cleanUrl, "important");
          el.style.setProperty("background-size", "cover", "important");
          el.style.setProperty("background-position", "center", "important");
          el.style.setProperty("background-repeat", "no-repeat", "important");
          el.style.setProperty("background-color", "#E0F2FE", "important");
        }
      }
    }

    /* B. Inside dedicated card photo headers, relocate any title below and hide ONLY pure text/badge overlays */
    var banners = app.querySelectorAll(".portal-sc-banner, .brand-photo-header, .corp-card-photo, .corp-photo-wrap, .kf-photo, .cat-photo, .ms-photo");
    for (var b = 0; b < banners.length; b++) {
      var banner = banners[b];
      var kids = Array.prototype.slice.call(banner.children);
      for (var k = 0; k < kids.length; k++) {
        var child = kids[k];

        /* NEVER hide a child that IS an image or CONTAINS images (e.g. 4-package strip <div> or <a><img></a>)! */
        if (containsVisualMedia(child)) {
          child.style.removeProperty("display");
          /* If this wrapper has both images AND floating text pills inside it, hide only non-visual pill children */
          var subKids = Array.prototype.slice.call(child.children);
          for (var sk = 0; sk < subKids.length; sk++) {
            if (!containsVisualMedia(subKids[sk])) {
              var subH = (subKids[sk].tagName === "H2" || subKids[sk].tagName === "H3" || subKids[sk].tagName === "H4")
                ? subKids[sk]
                : (subKids[sk].querySelector ? subKids[sk].querySelector("h2, h3, h4") : null);
              if (subH && banner.nextElementSibling && !banner.nextElementSibling.querySelector("h2, h3, h4, .ed-relocated-card-title")) {
                var hNew = document.createElement("h3");
                hNew.className = "ed-relocated-card-title";
                hNew.textContent = (subH.textContent || "").replace(/\s+/g, " ").trim();
                if (hNew.textContent) banner.nextElementSibling.insertBefore(hNew, banner.nextElementSibling.firstChild);
              }
              subKids[sk].style.setProperty("display", "none", "important");
            }
          }
          continue;
        }

        /* Child has ZERO images: relocate any heading to card body below, then hide the overlay badge/scrim */
        var heading = (child.tagName === "H2" || child.tagName === "H3" || child.tagName === "H4")
          ? child
          : (child.querySelector ? child.querySelector("h2, h3, h4") : null);

        if (heading && banner.nextElementSibling) {
          var bodyBox = banner.nextElementSibling;
          if (!bodyBox.querySelector("h2, h3, h4, .ed-relocated-card-title")) {
            var cleanH3 = document.createElement("h3");
            cleanH3.className = "ed-relocated-card-title";
            cleanH3.textContent = (heading.textContent || "").replace(/\s+/g, " ").trim();
            if (cleanH3.textContent) {
              bodyBox.insertBefore(cleanH3, bodyBox.firstChild);
            }
          }
        }
        child.style.setProperty("display", "none", "important");
      }
    }
  }

  function getEffectiveBg(el) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      var cs = window.getComputedStyle(cur);
      var bg = parseRgb(cs.backgroundColor);
      if (bg && bg.a >= 0.65) return bg;
      if (cs.backgroundImage && cs.backgroundImage !== "none" && cs.backgroundImage.indexOf("gradient") !== -1 && cs.backgroundImage.indexOf("url(") === -1) {
        if (cs.backgroundImage.indexOf("15, 23, 42") !== -1 || cs.backgroundImage.indexOf("11, 31, 58") !== -1 || cs.backgroundImage.indexOf("7, 20, 38") !== -1) {
          return { r: 12, g: 26, b: 48, a: 1 };
        }
        return { r: 224, g: 242, b: 254, a: 1 };
      }
      cur = cur.parentElement;
    }
    return { r: 248, g: 250, b: 252, a: 1 };
  }

  function enforceSkyBlueAndContrast() {
    var scopes = document.querySelectorAll("header, main, footer");
    for (var s = 0; s < scopes.length; s++) {
      var all = scopes[s].querySelectorAll("*");
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        var tag = el.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "IMG" || tag === "PICTURE" || tag === "SVG" || tag === "PATH") continue;
        if (el.id === "corp-pkg-lightbox" || el.closest("#corp-pkg-lightbox")) continue;

        var cs = window.getComputedStyle(el);
        if (cs.display === "none") continue;

        /* CRITICAL: If this element has a background-image url(...), NEVER overwrite its background! */
        if (nodeHasBgUrl(el)) continue;

        var bg = parseRgb(cs.backgroundColor);
        var hasDarkGrad = cs.backgroundImage && cs.backgroundImage.indexOf("url(") === -1 && (
          cs.backgroundImage.indexOf("11, 31, 58") !== -1 ||
          cs.backgroundImage.indexOf("7, 20, 38") !== -1 ||
          cs.backgroundImage.indexOf("15, 23, 42") !== -1
        );

        var isDarkNavyBg = hasDarkGrad || (bg && bg.a >= 0.7 && bg.r < 42 && bg.g < 65 && bg.b < 110 && luma(bg) < 62);
        if (isDarkNavyBg) {
          /* Any button or link CTA (regardless of width!) gets crisp #0284C7 primary blue */
          var isInteractiveBtn = (tag === "BUTTON" || tag === "A" || (el.offsetHeight < 54 && el.offsetWidth < 360));
          if (isInteractiveBtn) {
            el.style.setProperty("background", "#0284C7", "important");
            el.style.setProperty("border-color", "#0284C7", "important");
            el.style.setProperty("color", "#FFFFFF", "important");
            continue;
          } else {
            el.style.setProperty("background-color", "#E0F2FE", "important");
            if (hasDarkGrad) {
              el.style.setProperty("background-image", "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)", "important");
            }
            el.style.setProperty("border-color", "#7DD3FC", "important");
            el.style.setProperty("color", "#0F172A", "important");
          }
        }

        if (el.classList.contains("sp-wm-sis") || el.classList.contains("sp-wm-pet")) continue;
        if (el.closest("a.corp-btn-primary, a.corp-btn-orange, button.corp-btn-primary, .br9-print-btn, .ct8-chip.is-on, .s4-rfq-toggle.is-picked")) continue;

        var effBg = getEffectiveBg(el);
        var bgL = luma(effBg);
        var fg = parseRgb(cs.color);
        if (!fg) continue;
        var fgL = luma(fg);

        if (bgL > 165 && fgL > 132) {
          if (tag === "A" || tag === "SMALL" || tag === "CODE") {
            el.style.setProperty("color", "#0369A1", "important");
          } else if (tag === "H1" || tag === "H2" || tag === "H3" || tag === "H4" || tag === "STRONG" || tag === "B" || tag === "TH") {
            el.style.setProperty("color", "#0F172A", "important");
          } else {
            el.style.setProperty("color", "#1E3A5F", "important");
          }
        }
      }
    }
  }

  function simplifyTopbar() {
    var topbar = document.querySelector(".corp-topbar");
    if (!topbar || topbar.getAttribute("data-ed-top7") === "1") return;
    var inner = topbar.querySelector(".corp-topbar-inner") || topbar.firstElementChild;
    if (inner && inner.children.length >= 2) {
      inner.children[1].innerHTML = '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener" style="color:#0369A1;font-weight:700;text-decoration:none;font-size:11.5px;">PT. SISTAR Indonesia ↗</a>';
    }
    topbar.setAttribute("data-ed-top7", "1");
  }

  function stripDecorativeEmojis() {
    var targets = document.querySelectorAll(".corp-kicker, .ed-sci-kicker, .corp-btn, footer a, nav a");
    var emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}★✦]/gu;
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.children.length === 0 && el.textContent) {
        var cleaned = el.textContent.replace(emojiRe, "").replace(/\s{2,}/g, " ").trim();
        if (cleaned && cleaned !== el.textContent.trim()) el.textContent = cleaned;
      }
    }
  }

  /* Lossless sentence breathing — preserves 100% of characters including decimals like 50g–8.5kg */
  function enhanceParagraphBreathing() {
    var app = document.getElementById("corp-app");
    if (!app) return;
    var paras = app.querySelectorAll("p");
    for (var i = 0; i < paras.length; i++) {
      var p = paras[i];
      if (p.getAttribute("data-ed-breath2") === "1") continue;
      p.setAttribute("data-ed-breath2", "1");
      if (p.children.length > 0) { p.classList.add("ed-para-rich"); continue; }

      var rawTxt = (p.textContent || "").trim();
      if (rawTxt.length < 185) continue;

      /* Split ONLY after [lowercase/digit/)/%] + [.!?] + whitespace + [Capital letter] */
      var marked = rawTxt.replace(/([a-z0-9)%\]"”][.!?])\s+([A-Z])/g, "$1\u0000$2");
      var parts = marked.split("\u0000");
      if (parts.length < 2) continue;

      p.innerHTML = "";
      for (var g = 0; g < parts.length; g++) {
        var sp = document.createElement("span");
        sp.className = "ed-para-seg";
        sp.textContent = parts[g];
        p.appendChild(sp);
      }
    }
  }

  function syncFooterBrochureLabel() {
    var ftr = document.getElementById("corp-footer") || document.querySelector("footer");
    if (!ftr) return;
    var isId = window.__SISPET_GET_LANG() === "id";
    var label = isId ? "Kompendium & Brosur (PDF)" : "Executive Compendium (PDF)";
    var existing = ftr.querySelector("a[href*='brochure.html']");
    if (existing) {
      existing.textContent = label;
    } else {
      var firstUl = ftr.querySelector("ul");
      if (firstUl) {
        var li = document.createElement("li");
        li.setAttribute("data-ed-brochure-ftr", "1");
        li.innerHTML = '<a href="./brochure.html">' + label + '</a>';
        firstUl.appendChild(li);
      }
    }
  }

  function runPass() {
    if (busy) return;
    busy = true;
    try {
      simplifyTopbar();
      cleanBannerOverlaysSafely();
      stripDecorativeEmojis();
      enhanceParagraphBreathing();
      enforceSkyBlueAndContrast();
      syncFooterBrochureLabel();
    } finally {
      busy = false;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(runPass, 45); });
  } else {
    setTimeout(runPass, 45);
  }

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () { if (!busy) setTimeout(runPass, 50); });
    var attach = function () { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) attach(); else document.addEventListener("DOMContentLoaded", attach);
  }
})();