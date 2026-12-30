/* ==========================================================================
   sisPet Inc. — Minimalist Editorial Core (Step 3 Simpler Edition)
   - Strips decorative emojis from kickers, headings, buttons & footer links
   - Keeps core body paragraphs untouched while adding calm sentence breathing
   - Collapses multi-button piles in cards to 1 primary link (plus optional
     quiet toggle only where strictly needed)
   ========================================================================== */
(function () {
  "use strict";
  var busy = false;

  function getLang() {
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l === "id") return "id";
    try { if (localStorage.getItem("sispet_corp_lang") === "id") return "id"; } catch (e) {}
    return "en";
  }
  function tx(en, id) { return getLang() === "id" ? (id || en) : en; }

  /* Strip noisy promotional emojis outside main body <p> text */
  function stripDecorativeEmojis() {
    var targets = document.querySelectorAll(".corp-kicker, .ed-sci-kicker, .corp-btn, footer a, nav a");
    var emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}★✦]/gu;
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.children.length === 0 && el.textContent) {
        var cleaned = el.textContent.replace(emojiRe, "").replace(/\s{2,}/g, " ").trim();
        if (cleaned && cleaned !== el.textContent.trim()) {
          el.textContent = cleaned;
        }
      }
    }
  }

  /* Simplify Topbar Right Side to 1 Quiet Direct Link */
  function simplifyTopbar() {
    var topbar = document.querySelector(".corp-topbar");
    if (!topbar || topbar.getAttribute("data-ed-top3") === "1") return;
    var inner = topbar.querySelector(".corp-topbar-inner") || topbar.firstElementChild;
    if (inner && inner.children.length >= 2) {
      var rightBox = inner.children[1];
      rightBox.innerHTML = '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener" style="color:#CBD5E1;text-decoration:none;font-size:11.5px;">PT. SISTAR Indonesia ↗</a>';
    }
    topbar.setAttribute("data-ed-top3", "1");
  }

  /* Collapse 3+ button piles on generic pages to a single primary action */
  function simplifyCardActions() {
    var page = document.body.getAttribute("data-corp-page") || "";
    if (page === "brands") return; /* brands.html uses its own ultra-clean Step 3 renderer */

    var app = document.getElementById("corp-app");
    if (!app) return;

    var boxes = app.querySelectorAll("div");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.getAttribute("data-ed-act3") === "1") continue;
      if (box.closest("nav, header, footer, form, table, .c18-tabs, .corp-hero")) continue;

      var kids = box.children;
      if (kids.length < 3) continue;
      var allA = true;
      var hashCnt = 0;
      for (var k = 0; k < kids.length; k++) {
        if (kids[k].tagName !== "A") { allA = false; break; }
        if ((kids[k].getAttribute("href") || "").charAt(0) === "#") hashCnt++;
      }
      if (!allA) continue;
      if (hashCnt === kids.length) {
        /* Hide noisy multi-pill anchor jump bars */
        box.style.display = "none";
        box.setAttribute("data-ed-act3", "1");
        continue;
      }

      var primary = kids[0].cloneNode(true);
      box.innerHTML = "";
      box.className = "ed-clean-actions";
      box.appendChild(primary);
      box.setAttribute("data-ed-act3", "1");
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
    } finally {
      busy = false;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(runPass, 40); });
  } else {
    setTimeout(runPass, 40);
  }

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () { if (!busy) setTimeout(runPass, 45); });
    var attach = function () { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) attach(); else document.addEventListener("DOMContentLoaded", attach);
  }
})();