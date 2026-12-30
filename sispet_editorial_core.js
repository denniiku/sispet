/* ==========================================================================
   sisPet Inc. — Minimalist Editorial Core + Sky-Blue Contrast Guard (Step 4)
   1) Converts any remaining inline dark-navy backgrounds to Bright Sky-Blue
   2) Audits text-vs-background luminance across header, main & footer so ZERO
      white/yellow/pale text ever blends into bright sky-blue or white surfaces
   3) Strips decorative emojis outside body paragraphs & keeps calm breathing
   ========================================================================== */
(function () {
  "use strict";
  var busy = false;

  function parseRgb(str) {
    if (!str) return null;
    var m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/i);
    if (!m) return null;
    return {
      r: parseInt(m[1], 10),
      g: parseInt(m[2], 10),
      b: parseInt(m[3], 10),
      a: m[4] !== undefined ? parseFloat(m[4]) : 1.0
    };
  }

  function luma(c) {
    return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  }

  function getEffectiveBg(el) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      var cs = window.getComputedStyle(cur);
      var bg = parseRgb(cs.backgroundColor);
      if (bg && bg.a >= 0.65) return bg;
      if (cs.backgroundImage && cs.backgroundImage !== "none" && cs.backgroundImage.indexOf("gradient") !== -1) {
        /* All our theme gradients are now bright sky-blue (#E0F2FE ~ #BAE6FD) */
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
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "IMG" || tag === "SVG" || tag === "PATH") continue;
        if (el.id === "corp-pkg-lightbox" || el.closest("#corp-pkg-lightbox")) continue;

        var cs = window.getComputedStyle(el);
        var bg = parseRgb(cs.backgroundColor);
        var hasDarkGrad = cs.backgroundImage && (
          cs.backgroundImage.indexOf("11, 31, 58") !== -1 ||
          cs.backgroundImage.indexOf("7, 20, 38") !== -1 ||
          cs.backgroundImage.indexOf("15, 23, 42") !== -1
        );

        /* A. Convert any remaining dark-navy background block into Bright Sky-Blue */
        var isDarkNavyBg = hasDarkGrad || (bg && bg.a >= 0.7 && bg.r < 42 && bg.g < 65 && bg.b < 110 && luma(bg) < 62);
        if (isDarkNavyBg) {
          var isSmallControl = (tag === "BUTTON" || tag === "A" || el.offsetHeight < 50) && el.offsetWidth < 340;
          if (isSmallControl) {
            el.style.setProperty("background", "#0EA5E9", "important");
            el.style.setProperty("border-color", "#0284C7", "important");
            el.style.setProperty("color", "#FFFFFF", "important");
            continue;
          } else {
            el.style.setProperty("background", "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)", "important");
            el.style.setProperty("border-color", "#7DD3FC", "important");
            el.style.setProperty("color", "#0F172A", "important");
          }
        }

        /* B. Prevent light-on-light unreadable text anywhere on bright sky-blue or white surfaces */
        if (el.classList.contains("sp-wm-sis") || el.classList.contains("sp-wm-pet")) continue;

        var effBg = getEffectiveBg(el);
        var bgL = luma(effBg);
        var fg = parseRgb(cs.color);
        if (!fg) continue;
        var fgL = luma(fg);

        /* If surface is light/bright sky-blue (bgL > 165) and text is pale/white/yellow (fgL > 132) */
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
    if (!topbar || topbar.getAttribute("data-ed-top4") === "1") return;
    var inner = topbar.querySelector(".corp-topbar-inner") || topbar.firstElementChild;
    if (inner && inner.children.length >= 2) {
      inner.children[1].innerHTML = '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener" style="color:#0369A1;font-weight:700;text-decoration:none;font-size:11.5px;">PT. SISTAR Indonesia ↗</a>';
    }
    topbar.setAttribute("data-ed-top4", "1");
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

  function simplifyCardActions() {
    var page = document.body.getAttribute("data-corp-page") || "";
    if (page === "brands" || page === "solutions" || page === "proposals") return;
    var app = document.getElementById("corp-app");
    if (!app) return;
    var boxes = app.querySelectorAll("div");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.getAttribute("data-ed-act4") === "1") continue;
      if (box.closest("nav, header, footer, form, table, .c18-tabs, .corp-hero")) continue;
      var kids = box.children;
      if (kids.length < 3) continue;
      var allA = true, hashCnt = 0;
      for (var k = 0; k < kids.length; k++) {
        if (kids[k].tagName !== "A") { allA = false; break; }
        if ((kids[k].getAttribute("href") || "").charAt(0) === "#") hashCnt++;
      }
      if (!allA) continue;
      if (hashCnt === kids.length) {
        box.style.display = "none";
        box.setAttribute("data-ed-act4", "1");
        continue;
      }
      var primary = kids[0].cloneNode(true);
      box.innerHTML = "";
      box.className = "ed-clean-actions";
      box.appendChild(primary);
      box.setAttribute("data-ed-act4", "1");
    }
  }

  function enhanceParagraphBreathing() {
    var app = document.getElementById("corp-app");
    if (!app) return;
    var paras = app.querySelectorAll("p");
    for (var i = 0; i < paras.length; i++) {
      var p = paras[i];
      if (p.getAttribute("data-ed-breath") === "1") continue;
      p.setAttribute("data-ed-breath", "1");
      if (p.children.length > 0) { p.classList.add("ed-para-rich"); continue; }
      var txt = p.textContent || "";
      if (txt.length < 200) continue;
      var parts = txt.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
      if (!parts || parts.length < 2) continue;
      var groups = [], buf = "";
      for (var s = 0; s < parts.length; s++) {
        buf += parts[s];
        if (buf.length >= 120 || s === parts.length - 1) { groups.push(buf); buf = ""; }
      }
      if (groups.length < 2) continue;
      p.innerHTML = "";
      for (var g = 0; g < groups.length; g++) {
        var sp = document.createElement("span");
        sp.className = "ed-para-seg";
        sp.textContent = groups[g];
        p.appendChild(sp);
      }
    }
  }

  function runPass() {
    if (busy) return;
    busy = true;
    try {
      simplifyTopbar();
      stripDecorativeEmojis();
      simplifyCardActions();
      enhanceParagraphBreathing();
      enforceSkyBlueAndContrast();
    } finally {
      busy = false;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(runPass, 50); });
  } else {
    setTimeout(runPass, 50);
  }

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () { if (!busy) setTimeout(runPass, 55); });
    var attach = function () { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) attach(); else document.addEventListener("DOMContentLoaded", attach);
  }
})();