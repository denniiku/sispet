/* ==========================================================================
   sisPet Inc. — Universal Pure Minimalist Runtime (Root + All 4 Sub-Portals)
   1) Removes ALL link-indicating arrows across links, buttons & menus
   2) Hides ALL tags, pills, badges & extra labels sitting ON TOP OF images
      using both DOM container inspection and geometric bounding-box overlap,
      while NEVER hiding any actual image, multi-bag strip, or bg-url banner
   ========================================================================== */
(function () {
  "use strict";

  var running = false;

  /* Comprehensive Unicode arrow detectors */
  var DIAG_ARROW_RE = /[\t ]*(?:[\u2196-\u2199\u2924-\u2926\u2B00-\u2B03\u2B08-\u2B0B][\uFE0E\uFE0F]?|\uD83E[\uDC54-\uDC57\uDC64-\uDC67])/g;
  var ANY_ARROW_RE  = /(?:[\u2190-\u21FF\u2794-\u27BF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF][\uFE0E\uFE0F]?|\uD83E[\uDC00-\uDCFF])/;
  var ALL_ARROW_G   = /[\t ]*(?:[\u2190-\u21FF\u2794-\u27BF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF][\uFE0E\uFE0F]?|\uD83E[\uDC00-\uDCFF])[\t ]*/g;
  var ARROW_ONLY_RE = /^(?:[\s\u2190-\u21FF\u2794-\u27BF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF\uFE0E\uFE0F\u00BB\u203A]|->|<-)+$/;
  var LEAD_TRAIL_ASCII_RE = /(?:^[\t ]*(?:<-|->|\u00BB|\u203A)[\t ]*|[\t ]*(?:->|<-|\u00BB|\u203A)[\t ]*$)/g;

  function hasBgUrl(el) {
    if (!el || el.nodeType !== 1) return false;
    var inl = (el.style && (el.style.backgroundImage || el.style.background)) || "";
    if (inl.indexOf("url(") !== -1) return true;
    var cs = window.getComputedStyle(el);
    return !!(cs && cs.backgroundImage && cs.backgroundImage.indexOf("url(") !== -1);
  }

  function extractLastUrl(bgStr) {
    if (!bgStr || bgStr === "none") return null;
    var m = bgStr.match(/url\([^)]+\)/gi);
    return (m && m.length > 0) ? m[m.length - 1] : null;
  }

  /* True if node IS visual media or CONTAINS visual media (ignores tiny <=28px badge icon SVGs) */
  function hasVisualMedia(node) {
    if (!node || node.nodeType !== 1) return false;
    var t = node.tagName;
    if (t === "IMG" || t === "PICTURE" || t === "SOURCE" || t === "VIDEO" || t === "CANVAS") return true;
    if (t === "SVG") {
      var r = node.getBoundingClientRect();
      return (r.width >= 64 || r.height >= 64);
    }
    if (hasBgUrl(node)) return true;
    if (node.querySelector && node.querySelector("img, picture, video, canvas")) return true;
    if (node.querySelectorAll) {
      var svgs = node.querySelectorAll("svg");
      for (var s = 0; s < svgs.length; s++) {
        var sr = svgs[s].getBoundingClientRect();
        if (sr.width >= 64 || sr.height >= 64) return true;
      }
      var kids = node.querySelectorAll("*");
      for (var i = 0; i < kids.length; i++) {
        if (hasBgUrl(kids[i])) return true;
      }
    }
    return false;
  }

  function isProtectedChrome(el) {
    if (!el || !el.closest) return true;
    return !!el.closest(
      "header, nav, footer, #corp-header, #corp-footer, #corp-mobile-drawer, #corp-wa-widget, " +
      "#ob-unified-header, #ob-mob-drawer, #ob-wa-widget, #sp-header, .ca-header, [data-ca-gnb], " +
      "#corp-pkg-lightbox, .lightbox, [role='dialog'], form, table"
    );
  }

  /* PART A: Strip ALL link arrows everywhere in the DOM */
  function removeAllLinkArrows() {
    if (!document.body) return;

    /* 1. Strip diagonal external-link arrows (↗) from every visible text node on the page */
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var tn;
    while ((tn = walker.nextNode())) {
      var pTag = tn.parentElement ? tn.parentElement.tagName : "";
      if (pTag === "SCRIPT" || pTag === "STYLE" || pTag === "TEXTAREA" || pTag === "PRE") continue;
      var val = tn.nodeValue;
      if (val && DIAG_ARROW_RE.test(val)) {
        DIAG_ARROW_RE.lastIndex = 0;
        var nextVal = val.replace(DIAG_ARROW_RE, "");
        if (nextVal !== val) tn.nodeValue = nextVal;
      }
    }

    /* 2. Strip all arrow glyphs, ASCII ->, arrow spans & ::before/::after inside all links and buttons */
    var clickables = document.body.querySelectorAll("a, button, [role='button'], summary");
    for (var i = 0; i < clickables.length; i++) {
      var el = clickables[i];

      /* Check ::after and ::before on the link/button AND its inline children */
      var toCheckPseudo = [el];
      var subEls = el.querySelectorAll("span, i, em, strong, b, small");
      for (var p = 0; p < subEls.length; p++) toCheckPseudo.push(subEls[p]);

      for (var c = 0; c < toCheckPseudo.length; c++) {
        var node = toCheckPseudo[c];
        var ca = window.getComputedStyle(node, "::after");
        if (ca && ca.content && ca.content !== "none" && (ANY_ARROW_RE.test(ca.content) || ca.content.indexOf("->") !== -1 || ca.content.indexOf("\u00BB") !== -1)) {
          node.classList.add("sp-no-after");
        }
        var cb = window.getComputedStyle(node, "::before");
        if (cb && cb.content && cb.content !== "none" && (ANY_ARROW_RE.test(cb.content) || cb.content.indexOf("->") !== -1)) {
          node.classList.add("sp-no-before");
        }
      }

      /* Hide child spans that contain ONLY an arrow (e.g. <span>↗</span> or <span>→</span>) */
      for (var k = 0; k < subEls.length; k++) {
        var kd = subEls[k];
        if (kd.children.length === 0) {
          var kt = (kd.textContent || "").trim();
          if (kt && ARROW_ONLY_RE.test(kt)) {
            kd.textContent = "";
            kd.style.setProperty("display", "none", "important");
          }
        }
      }

      /* Clean text nodes inside the link/button */
      var lw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
      var ln;
      while ((ln = lw.nextNode())) {
        var lv = ln.nodeValue;
        if (!lv) continue;
        if (!ANY_ARROW_RE.test(lv) && lv.indexOf("->") === -1 && lv.indexOf("<-") === -1 && lv.indexOf("\u00BB") === -1 && lv.indexOf("\u203A") === -1) continue;
        ALL_ARROW_G.lastIndex = 0;
        var cl = lv.replace(LEAD_TRAIL_ASCII_RE, "").replace(ALL_ARROW_G, " ").replace(/\s{2,}/g, " ");
        /* Trim trailing space if this is the last text in the link */
        if (!ln.nextSibling) cl = cl.replace(/\s+$/, "");
        if (!ln.previousSibling) cl = cl.replace(/^\s+/, "");
        if (cl !== lv) ln.nodeValue = cl;
      }
    }
  }

  /* Helper: Preserve card heading below photo before hiding an image overlay */
  function rescueCardHeadingIfNeeded(overlayEl, imageContainer) {
    if (!overlayEl || !imageContainer) return;
    var h = (overlayEl.tagName === "H2" || overlayEl.tagName === "H3" || overlayEl.tagName === "H4")
      ? overlayEl
      : (overlayEl.querySelector ? overlayEl.querySelector("h2, h3, h4") : null);
    if (!h) return;
    var bodySibling = imageContainer.nextElementSibling;
    if (bodySibling && !bodySibling.querySelector("h1, h2, h3, h4, .ed-relocated-card-title")) {
      var cleanTitle = (h.textContent || "").replace(/\s+/g, " ").trim();
      if (cleanTitle) {
        var h3 = document.createElement("h3");
        h3.className = "ed-relocated-card-title";
        h3.style.cssText = "margin:0 0 10px 0;font-size:20px;font-weight:800;color:#0F172A;line-height:1.3;";
        h3.textContent = cleanTitle;
        bodySibling.insertBefore(h3, bodySibling.firstChild);
      }
    }
  }

  /* PART B: Remove ALL tags, badges, pills & extra labels sitting ON TOP OF images */
  function removeAllImageOverlayTags() {
    if (!document.body) return;

    var mediaRects = [];

    /* 1. Collect all visible content <img> elements and CSS background-image photo boxes */
    var allEls = document.body.querySelectorAll("img, div, a, figure, header.brand-photo-header");
    for (var i = 0; i < allEls.length; i++) {
      var m = allEls[i];
      if (isProtectedChrome(m)) continue;

      var isImg = (m.tagName === "IMG");
      var isBgPhoto = (!isImg && hasBgUrl(m));
      if (!isImg && !isBgPhoto) continue;

      /* Strip dark gradient layers combined with background-image url(...) while preserving url(...) */
      if (isBgPhoto) {
        var csBg = window.getComputedStyle(m).backgroundImage || "";
        if (csBg.indexOf("url(") !== -1 && csBg.indexOf("gradient") !== -1) {
          var onlyUrl = extractLastUrl(csBg);
          if (onlyUrl) {
            m.style.setProperty("background-image", onlyUrl, "important");
            m.style.setProperty("background-size", "cover", "important");
            m.style.setProperty("background-position", "center", "important");
          }
        }
      }

      var r = m.getBoundingClientRect();
      if (r.width >= 72 && r.height >= 54) {
        mediaRects.push({ el: m, rect: r });
      }

      /* Structural clean inside dedicated tight photo frame (contains no body <p>, <ul>, <table>, <form>) */
      var frame = isImg ? m.parentElement : m;
      if (frame && !isProtectedChrome(frame) && !frame.querySelector("p, ul, ol, table, form")) {
        var fRect = frame.getBoundingClientRect();
        if (fRect.height > 0 && fRect.height <= Math.max(r.height + 56, 380)) {
          var fKids = Array.prototype.slice.call(frame.children);
          for (var fk = 0; fk < fKids.length; fk++) {
            var ch = fKids[fk];
            if (hasVisualMedia(ch)) continue; /* NEVER hide an image or wrapper containing images! */
            rescueCardHeadingIfNeeded(ch, frame);
            ch.setAttribute("data-sp-hidden-img-tag", "1");
            ch.style.setProperty("display", "none", "important");
          }
        }
      }
    }

    if (mediaRects.length === 0) return;

    /* 2. Geometric Overlap Pass: catch ANY position:absolute tag/pill/badge floating over any image rect
          (even when placed as a sibling outside the image wrapper, e.g. '6 CAT SKUS + ODM' blue capsules!) */
    var candidates = document.body.querySelectorAll("span, div, small, strong, b, em, label, p, a");
    for (var c = 0; c < candidates.length; c++) {
      var cand = candidates[c];
      if (cand.getAttribute("data-sp-hidden-img-tag") === "1") continue;
      if (isProtectedChrome(cand)) continue;
      if (hasVisualMedia(cand)) continue; /* NEVER hide any element containing an image! */

      var cs = window.getComputedStyle(cand);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      if (cs.position !== "absolute") continue;

      /* Skip full editorial text blocks (ones containing paragraphs + buttons like legacy hero copy) */
      if (cand.querySelector && cand.querySelector("p, table, form, ul, input, select")) continue;
      if (cand.tagName === "A" && (cand.classList.contains("corp-btn") || cand.classList.contains("ob-btn") || cand.classList.contains("vc_btn3"))) continue;

      var cr = cand.getBoundingClientRect();
      if (cr.width <= 0 || cr.height <= 0) continue;

      var txt = (cand.textContent || "").trim();
      var isEmptyScrim = (txt === "" && cand.children.length === 0);
      var isBadgeSized = (cr.height <= 86 && cr.width <= 460);
      if (!isEmptyScrim && !isBadgeSized) continue;

      var candArea = cr.width * cr.height;
      for (var mr = 0; mr < mediaRects.length; mr++) {
        var ir = mediaRects[mr].rect;
        var ix0 = Math.max(cr.left, ir.left);
        var iy0 = Math.max(cr.top, ir.top);
        var ix1 = Math.min(cr.right, ir.right);
        var iy1 = Math.min(cr.bottom, ir.bottom);

        if (ix1 > ix0 && iy1 > iy0) {
          var interArea = (ix1 - ix0) * (iy1 - iy0);
          if (interArea / candArea >= 0.50) {
            rescueCardHeadingIfNeeded(cand, mediaRects[mr].el.parentElement);
            cand.setAttribute("data-sp-hidden-img-tag", "1");
            cand.style.setProperty("display", "none", "important");
            break;
          }
        }
      }
    }
  }

  function runMinimalPolish() {
    if (running) return;
    running = true;
    try {
      removeAllLinkArrows();
      removeAllImageOverlayTags();
    } finally {
      running = false;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      runMinimalPolish();
      setTimeout(runMinimalPolish, 80);
      setTimeout(runMinimalPolish, 260);
    });
  } else {
    runMinimalPolish();
    setTimeout(runMinimalPolish, 80);
    setTimeout(runMinimalPolish, 260);
  }

  window.addEventListener("load", runMinimalPolish);

  if (window.MutationObserver) {
    var timer = null;
    var obs = new MutationObserver(function () {
      if (running) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(runMinimalPolish, 45);
    });
    var attach = function () {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) attach();
    else document.addEventListener("DOMContentLoaded", attach);
  }
})();