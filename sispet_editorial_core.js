/* ==========================================================================
   sisPet Inc. — Non-Destructive Editorial UX & Link Declutter Engine (Step 1)
   1) Preserves 100% of original text & URLs (zero deletion)
   2) Compacts topbar secondary link strings into a clean Ecosystem dropdown
   3) Organizes 3+ competing action buttons inside cards into 1 Primary CTA +
      a sleek "Quick Links (N) ▾" drawer
   4) Adds comfortable visual breathing intervals inside dense prose paragraphs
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

  function tx(en, id) {
    return getLang() === "id" ? (id || en) : en;
  }

  /* 1. Compact Crowded Topbar Right Links into a Clean Dropdown */
  function declutterTopbar() {
    var hdr = document.querySelector("header");
    if (!hdr) return;
    var topbar = hdr.querySelector(".corp-topbar");
    if (!topbar || topbar.getAttribute("data-ed-top-clean") === "1") return;

    var inner = topbar.querySelector(".corp-topbar-inner") || topbar.firstElementChild;
    if (!inner || inner.children.length < 2) return;

    var rightBox = inner.children[1];
    var links = Array.prototype.slice.call(rightBox.querySelectorAll("a"));
    if (links.length < 3) {
      topbar.setAttribute("data-ed-top-clean", "1");
      return;
    }

    var primaryLink = links[0].cloneNode(true);
    var menuItemsHtml = "";
    for (var i = 1; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href") || "#";
      var target = a.getAttribute("target") ? ' target="' + a.getAttribute("target") + '" rel="noopener"' : "";
      var label = (a.textContent || "").replace(/\s+/g, " ").trim();
      menuItemsHtml += '<a href="' + href + '"' + target + '><span>' + label + '</span><span>↗</span></a>';
    }

    var wrap = document.createElement("div");
    wrap.className = "ed-top-eco-wrap";
    wrap.appendChild(primaryLink);

    var dd = document.createElement("details");
    dd.className = "ed-top-dropdown";
    dd.innerHTML =
      '<summary>' + tx("Ecosystem & Portals", "Ekosistem & Portal") + ' (' + (links.length - 1) + ') ▾</summary>' +
      '<div class="ed-top-menu-panel">' + menuItemsHtml + '</div>';
    wrap.appendChild(dd);

    rightBox.innerHTML = "";
    rightBox.appendChild(wrap);
    topbar.setAttribute("data-ed-top-clean", "1");

    document.addEventListener("click", function (ev) {
      if (!dd.contains(ev.target)) dd.removeAttribute("open");
    });
  }

  /* 2. Organize Multi-Button Clutter Inside Cards (Keep 1 Primary CTA + Clean Drawer) */
  function declutterCardLinkClusters() {
    var app = document.getElementById("corp-app");
    if (!app) return;
    var page = document.body.getAttribute("data-corp-page") || "";

    var candidates = app.querySelectorAll("div");
    for (var i = 0; i < candidates.length; i++) {
      var box = candidates[i];
      if (box.getAttribute("data-ed-links-clean") === "1") continue;
      if (box.closest("nav, header, footer, form, table, .c18-tabs, .ed-links-drawer, .ed-sci-section")) continue;
      if (page === "contact" && box.closest("#corp-contact-builder, .contact-builder")) continue;

      /* Only inspect leaf link-row containers whose direct children are all <a> tags */
      var kids = box.children;
      if (kids.length < 3) continue;

      var allAnchors = true;
      for (var k = 0; k < kids.length; k++) {
        if (kids[k].tagName !== "A") {
          allAnchors = false;
          break;
        }
      }
      if (!allAnchors) continue;

      /* Skip anchor jump-bars (e.g. #scarlett, #dazzle filter pills at page top) */
      var hashCount = 0;
      for (var h = 0; h < kids.length; h++) {
        var hr = kids[h].getAttribute("href") || "";
        if (hr.charAt(0) === "#") hashCount++;
      }
      if (hashCount === kids.length) continue;

      /* Keep Primary CTA (first link), group remaining 2+ links into a sleek drawer */
      var anchors = Array.prototype.slice.call(kids);
      var primary = anchors[0].cloneNode(true);

      /* Deduplicate exact identical href+label inside the secondary list */
      var seen = {};
      var pKey = (primary.getAttribute("href") || "") + "||" + (primary.textContent || "").trim();
      seen[pKey] = true;

      var drawerLinks = [];
      for (var m = 1; m < anchors.length; m++) {
        var item = anchors[m];
        var hrefVal = item.getAttribute("href") || "#";
        var txtVal = (item.textContent || "").replace(/\s+/g, " ").trim();
        var key = hrefVal + "||" + txtVal;
        if (seen[key]) continue;
        seen[key] = true;

        var cleanA = document.createElement("a");
        cleanA.className = "ed-drawer-item";
        cleanA.setAttribute("href", hrefVal);
        if (item.getAttribute("target")) {
          cleanA.setAttribute("target", item.getAttribute("target"));
          cleanA.setAttribute("rel", "noopener");
        }
        cleanA.textContent = txtVal.replace(/[→↗]+$/g, "").trim();
        drawerLinks.push(cleanA);
      }

      if (drawerLinks.length < 2) {
        box.setAttribute("data-ed-links-clean", "1");
        continue;
      }

      box.innerHTML = "";
      box.classList.add("ed-clean-actions");
      box.appendChild(primary);

      var drawer = document.createElement("details");
      drawer.className = "ed-links-drawer";
      var sum = document.createElement("summary");
      sum.textContent = tx("Quick Links", "Tautan Cepat") + " (" + drawerLinks.length + ") ▾";
      drawer.appendChild(sum);

      var pop = document.createElement("div");
      pop.className = "ed-links-popover";
      for (var d = 0; d < drawerLinks.length; d++) {
        pop.appendChild(drawerLinks[d]);
      }

      /* Place popover cleanly inside the action container below the buttons when opened */
      box.appendChild(drawer);
      box.appendChild(pop);
      pop.style.display = "none";

      (function (detEl, popEl) {
        detEl.addEventListener("toggle", function () {
          popEl.style.display = detEl.open ? "grid" : "none";
        });
      })(drawer, pop);

      box.setAttribute("data-ed-links-clean", "1");
    }
  }

  /* 3. Add Breathing Room to Long Dense Paragraphs Without Modifying Any Word */
  function enhanceParagraphBreathing() {
    var app = document.getElementById("corp-app");
    if (!app) return;

    var paras = app.querySelectorAll("p");
    for (var i = 0; i < paras.length; i++) {
      var p = paras[i];
      if (p.getAttribute("data-ed-breath") === "1") continue;
      p.setAttribute("data-ed-breath", "1");

      if (p.children.length > 0) {
        p.classList.add("ed-para-rich");
        continue;
      }

      var txt = p.textContent || "";
      if (txt.length < 195) continue;

      /* Split only at clear sentence boundaries while keeping exact characters intact */
      var parts = txt.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
      if (!parts || parts.length < 2) continue;

      /* Group into readable 1-2 sentence breaths */
      var groups = [];
      var buf = "";
      for (var s = 0; s < parts.length; s++) {
        buf += parts[s];
        if (buf.length >= 115 || s === parts.length - 1) {
          groups.push(buf);
          buf = "";
        }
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

  function runEditorialPass() {
    if (busy) return;
    busy = true;
    try {
      declutterTopbar();
      declutterCardLinkClusters();
      enhanceParagraphBreathing();
    } finally {
      busy = false;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(runEditorialPass, 35);
    });
  } else {
    setTimeout(runEditorialPass, 35);
  }

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () {
      if (!busy) setTimeout(runEditorialPass, 40);
    });
    var attach = function () {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) attach();
    else document.addEventListener("DOMContentLoaded", attach);
  }
})();