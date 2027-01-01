/* ==========================================================================
   DAZZLE Indonesia × sisPet Inc. (*sc- sistar company)
   Stage 3/20 — Consumer-First Global Header, Navigator (+Partnership) & Footer
   - Modeled after sispet.sistarcompany.com
   - Default Bahasa Indonesia (ID) with instant top-right ID | EN reactive toggle
   - No page-load auto-redirects; full support for both *.html and id__*.html
   ========================================================================== */
(function () {
  "use strict";

  function detectActiveRoute() {
    var explicit = document.body.getAttribute("data-dzr-page");
    if (explicit) return explicit;

    var seg = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html").toLowerCase();
    seg = seg.replace(/^id__/, "");
    if (!seg || seg === "dazzle") seg = "index.html";

    if (seg.indexOf("index") === 0) return "home";
    if (seg.indexOf("shop") === 0 || seg.indexOf("product") === 0 || seg.indexOf("brochure") === 0) return "products";
    if (seg.indexOf("pet-food") === 0) return "science";
    if (seg.indexOf("manufacturing") === 0 || seg.indexOf("introduction") === 0) return "facility";
    if (seg.indexOf("reviews") === 0) return "reviews";
    if (seg.indexOf("vision") === 0 || seg.indexOf("ecosystem") === 0 || seg.indexOf("ceo") === 0) return "ecosystem";
    if (seg.indexOf("b2b") === 0 || seg.indexOf("partnership") !== -1 || seg.indexOf("contact") === 0) return "partnership";
    return "home";
  }

  function renderGlobalShell() {
    if (!window.DZR) return;
    var tx  = DZR.tx;
    var cfg = DZR.config;
    var cur = DZR.getLang();
    var act = detectActiveRoute();

    ["dzr-global-header", "dzr-mobile-drawer", "dzr-global-footer", "dzr-wa-concierge"].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    /* WhatsApp Pre-filled Messages (Consumer First + Partnership) */
    var waConsumerNutrition = DZR.waLink(tx(
      "Halo Tim Nutrisi DAZZLE Indonesia (PT. SISTAR Indonesia), saya pemilik hewan peliharaan dan ingin berkonsultasi mengenai varian produk & takaran porsi DAZZLE.",
      "Hello DAZZLE Indonesia Nutrition Team (PT. SISTAR Indonesia), I am a pet parent and would like guidance on the right DAZZLE formula and daily portion."
    ));
    var waConsumerWhereToBuy = DZR.waLink(tx(
      "Halo DAZZLE Indonesia, mohon info pembelian produk resmi / kemasan trial 70g DAZZLE untuk anjing/kucing saya.",
      "Hello DAZZLE Indonesia, could you share how to get official DAZZLE products or 70g trial packs for my dog/cat?"
    ));
    var waPartnerInquiry = DZR.waLink(tx(
      "Halo PT. SISTAR Indonesia (sisPet Partnership Desk), kami tertarik menjalin kemitraan resmi DAZZLE (Pet Shop / Klinik Hewan / Salon / Distributor).",
      "Hello PT. SISTAR Indonesia (sisPet Partnership Desk), we would like to inquire about official DAZZLE Partnership terms (Pet Shop / Vet Clinic / Salon / Distributor)."
    ));

    /* 1. GLOBAL HEADER & CONSUMER NAVIGATOR (+ PARTNERSHIP MENU) */
    var hdr = document.createElement("header");
    hdr.id = "dzr-global-header";
    hdr.innerHTML =
      '<div class="dzr-topbar"><div class="dzr-topbar-inner">' +
        '<div class="dzr-top-left">' +
          '<span class="dzr-top-pill">' + tx("20+ THN KESEHATAN HEWAN • BEBAS BABI", "20+ YRS PET HEALTHCARE • PORK-FREE") + '</span>' +
          '<a href="../index.html"><span style="color:#FF8A1E;font-weight:800;">sis</span><span style="color:#38BDF8;font-weight:800;">Pet</span> Inc., *sc- sistar company</a>' +
          '<span class="dzr-top-sep">|</span>' +
          '<a href="' + cfg.domains.ptSistar + '" target="_blank" rel="noopener">PT. SISTAR Indonesia ↗</a>' +
        '</div>' +
        '<div class="dzr-top-right">' +
          '<a href="' + cfg.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com ↗</a>' +
          '<a href="' + cfg.domains.medix + '" target="_blank" rel="noopener">sistar-medix ↗</a>' +
          '<a href="../scarlettthecat/index.html">Scarlett the Cat ↗</a>' +
          '<a href="../foreveryoungdog/index.html">Forever-Young Dog ↗</a>' +
        '</div>' +
      '</div></div>' +

      '<div class="dzr-navbar">' +
        '<div class="dzr-brand-lockup">' +
          '<a class="dzr-sispet-link" href="../index.html" aria-label="sisPet pet healthcare">' +
            '<span class="dzr-sispet-top"><span class="wm-sis">sis</span><span class="wm-pet">Pet</span></span>' +
            '<span class="dzr-sispet-sub">pet healthcare</span>' +
          '</a>' +
          '<span class="dzr-brand-divider" aria-hidden="true"></span>' +
          '<a class="dzr-dazzle-home" href="./index.html">' +
            '<span class="dzr-dazzle-word">DAZZLE</span>' +
            '<span class="dzr-dazzle-tag">' + tx("NUTRISI KOREA • INDONESIA", "KOREAN PET NUTRITION") + '</span>' +
          '</a>' +
        '</div>' +

        '<nav class="dzr-gnb" aria-label="Consumer &amp; Partnership Navigation">' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "home" ? " is-active" : "") + '" href="./index.html">' + tx("Beranda", "Home") + '</a></div>' +

          '<div class="dzr-nav-item has-dropdown">' +
            '<a class="dzr-nav-link' + (act === "products" ? " is-active" : "") + '" href="./shop.html">' + tx("Produk (5) ▾", "Products (5) ▾") + '</a>' +
            '<div class="dzr-dropdown" role="menu">' +
              '<a class="dzr-dd-link" href="./shop.html">' +
                '<strong>' + tx("Semua Produk &amp; Panduan Pilih", "All 5 Formulas &amp; Finder") + '</strong>' +
                '<small>' + tx("3 Kibble Kering + 2 Soft Hand-Cook Fungsional", "3 Dry Extruded + 2 Functional Soft Formulas") + '</small>' +
              '</a>' +
              '<div class="dzr-dd-divider"></div>' +
              '<a class="dzr-dd-link" href="./product__dazzle-small-breed-dog-food.html">' +
                '<strong>01 • Dog Small Breed — Lamb &amp; Rice</strong>' +
                '<small>' + tx("Kibble Mikro 5mm • Sendi Patella • CP ≥28%", "5mm Micro-Kibble • Patella Care • CP ≥28%") + '</small>' +
              '</a>' +
              '<a class="dzr-dd-link" href="./product__dazzle-lamb-rice-dog-food.html">' +
                '<strong>02 • Dog All-Stage — Lamb &amp; Rice</strong>' +
                '<small>' + tx("Dental 7mm + Propolis • L-Karnitin • Ca:P 1,1:1", "7mm Dental + Propolis • L-Carnitine • 1.1:1 Ca:P") + '</small>' +
              '</a>' +
              '<a class="dzr-dd-link" href="./product__dry-food-cat-dazzle-all-life-stages.html">' +
                '<strong>03 • Cat All-Stage — Chicken &amp; Salmon</strong>' +
                '<small>' + tx("Proteksi Kemih FLUTD • CP ≥32% • Taurin &amp; Hairball", "FLUTD Urinary pH • CP ≥32% • Taurine &amp; Hairball") + '</small>' +
              '</a>' +
              '<a class="dzr-dd-link" href="./product__soft-dog-food-dazzle-tear-stain.html">' +
                '<strong>04 • Soft Gen-2 — Tear Stains (Mata)</strong>' +
                '<small>' + tx("Lembut 18% • Peptida Terhidrolisis • Dandelion", "18% Moist • Hydrolyzed Peptides • Dandelion") + '</small>' +
              '</a>' +
              '<a class="dzr-dd-link" href="./product__soft-dog-food-lamb-rice-all-life-stages.html">' +
                '<strong>05 • Soft Gen-2 — Bronchi (Pernapasan)</strong>' +
                '<small>' + tx("Lembut 18% • Luteolin Pir Korea &amp; Vit-U Kubis", "18% Moist • Korean Pear Luteolin &amp; Cabbage Vit-U") + '</small>' +
              '</a>' +
              '<div class="dzr-dd-divider"></div>' +
              '<a class="dzr-dd-link" href="./brochure.html">' +
                '<strong>' + tx("Brosur &amp; Kompendium Nutrisi Digital", "Digital Nutritional Compendium") + '</strong>' +
                '<small>' + tx("Ringkasan spesifikasi teknis siap cetak", "Printable technical specification guide") + '</small>' +
              '</a>' +
            '</div>' +
          '</div>' +

          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "science" ? " is-active" : "") + '" href="./pet-food.html">' + tx("Sains &amp; Nutrisi", "Nutrition Science") + '</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "facility" ? " is-active" : "") + '" href="./manufacturing-ingredients.html">' + tx("Fasilitas &amp; Kualitas", "Facility &amp; Quality") + '</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "reviews" ? " is-active" : "") + '" href="./reviews-community.html">' + tx("Ulasan Asia", "Asian Reviews") + '</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link' + (act === "ecosystem" ? " is-active" : "") + '" href="./vision-mission.html">' + tx("Ekosistem sisPet", "sisPet Ecosystem") + '</a></div>' +
          '<div class="dzr-nav-item"><a class="dzr-nav-link is-partnership' + (act === "partnership" ? " is-active" : "") + '" href="./b2b-partnership.html">Partnership</a></div>' +
        '</nav>' +

        '<div class="dzr-hdr-controls">' +
          '<div class="dzr-lang-pill" role="group" aria-label="Language Switcher">' +
            '<button type="button" class="dzr-lang-btn' + (cur === "id" ? " is-active" : "") + '" data-dzr-lang-btn="id" title="Bahasa Indonesia">ID</button>' +
            '<button type="button" class="dzr-lang-btn' + (cur === "en" ? " is-active" : "") + '" data-dzr-lang-btn="en" title="English">EN</button>' +
          '</div>' +
          '<button type="button" class="dzr-mob-btn" id="dzr-mob-toggle" aria-label="Toggle Menu">☰</button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(hdr, document.body.firstChild);

    /* 2. MOBILE SLIDE DRAWER */
    var drw = document.createElement("nav");
    drw.id = "dzr-mobile-drawer";
    drw.setAttribute("aria-label", "Mobile Navigation");
    drw.innerHTML =
      '<div class="dzr-mob-list">' +
        '<a href="./index.html"><span>' + tx("Beranda", "Home") + '</span><span>→</span></a>' +
        '<a href="./shop.html"><span>' + tx("Semua Produk (5 Formula)", "All Products (5 Formulas)") + '</span><span>→</span></a>' +
        '<a class="is-sub" href="./product__dazzle-small-breed-dog-food.html"><span>• Dog Small Breed 5mm</span><span>→</span></a>' +
        '<a class="is-sub" href="./product__dazzle-lamb-rice-dog-food.html"><span>• Dog All-Stage 7mm</span><span>→</span></a>' +
        '<a class="is-sub" href="./product__dry-food-cat-dazzle-all-life-stages.html"><span>• Cat Chicken &amp; Salmon (FLUTD)</span><span>→</span></a>' +
        '<a class="is-sub" href="./product__soft-dog-food-dazzle-tear-stain.html"><span>• Soft Gen-2 Tear Stains</span><span>→</span></a>' +
        '<a class="is-sub" href="./product__soft-dog-food-lamb-rice-all-life-stages.html"><span>• Soft Gen-2 Bronchi</span><span>→</span></a>' +
        '<a href="./pet-food.html"><span>' + tx("Sains &amp; Arsitektur Nutrisi", "Nutrition &amp; Bio-Science") + '</span><span>→</span></a>' +
        '<a href="./manufacturing-ingredients.html"><span>' + tx("Fasilitas HACCP Korea &amp; Kualitas", "Korean HACCP Facility &amp; Quality") + '</span><span>→</span></a>' +
        '<a href="./reviews-community.html"><span>' + tx("Ulasan Konsumen Asia (KR • VN • MY)", "Asian Pet-Parent Reviews") + '</span><span>→</span></a>' +
        '<a href="./vision-mission.html"><span>' + tx("Ekosistem 8 Brand &amp; 20 Thn sisPet", "8-Brand Ecosystem &amp; 20-Yr Story") + '</span><span>→</span></a>' +
        '<a href="./brochure.html"><span>' + tx("Brosur &amp; Kompendium Teknis", "Digital Technical Compendium") + '</span><span>→</span></a>' +
        '<a class="is-partner-mob" href="./b2b-partnership.html"><span>🤝 Partnership (Pet Shop • Klinik • Distributor)</span><span>→</span></a>' +
        '<a class="is-sub" href="./contact-us.html"><span>• ' + tx("Kontak &amp; Konsultasi Resmi", "Contact &amp; Inquiry Desk") + '</span><span>→</span></a>' +
      '</div>';
    hdr.insertAdjacentElement("afterend", drw);

    var mobBtn = document.getElementById("dzr-mob-toggle");
    if (mobBtn) {
      mobBtn.addEventListener("click", function () {
        var open = drw.classList.toggle("is-open");
        mobBtn.textContent = open ? "✕" : "☰";
      });
    }

    /* 3. GLOBAL FOOTER (Consumer Trust + Ecosystem + Dedicated Partnership Menu) */
    var ftr = document.createElement("footer");
    ftr.id = "dzr-global-footer";
    ftr.innerHTML =
      '<div class="dzr-ftr-grid">' +
        '<div class="dzr-ftr-col">' +
          '<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px;">' +
            '<span style="font-size:24px;font-weight:800;letter-spacing:-0.02em;"><span style="color:#FF7A00;">sis</span><span style="color:#38BDF8;">Pet</span></span>' +
            '<span style="color:#64748B;">×</span>' +
            '<strong style="font-size:20px;color:#FFFFFF;letter-spacing:0.04em;">DAZZLE</strong>' +
          '</div>' +
          '<div style="font-size:12.5px;font-weight:700;color:#93C5FD;margin-bottom:12px;">sisPet Inc., *sc- sistar company • PT. SISTAR Indonesia</div>' +
          '<p style="font-size:13.6px;line-height:1.75;color:#CBD5E1;margin:0;">' +
            tx(
              "Nutrisi fungsional anjing &amp; kucing dari fasilitas ruang bersih HACCP Korea dengan standar bahan baku murni (target 0% VBN, daya cerna pepsin tinggi, formulasi Bebas Babi, Sinbiotik 3 Galur, Boswellia + MSM, serta kemasan kedap NO AIR-HOLE). Diimpor resmi di Indonesia oleh PT. SISTAR Indonesia.",
              "Functional canine &amp; feline nutrition crafted in South Korean HACCP cleanroom facilities using high-purity raw materials (0% VBN target, high pepsin digestibility, Pork-Free formulation, 3-Strain Synbiotics, Boswellia + MSM, and NO AIR-HOLE barrier pouches). Officially imported in Indonesia by PT. SISTAR Indonesia."
            ) +
          '</p>' +
          '<div class="dzr-ftr-trust-badges">' +
            '<span class="dzr-ftr-badge">PORK-FREE FORMULA</span>' +
            '<span class="dzr-ftr-badge">KOREAN HACCP &amp; COA</span>' +
            '<span class="dzr-ftr-badge">NO AIR-HOLE BARRIER</span>' +
            '<span class="dzr-ftr-badge">RCEP ORIGIN</span>' +
          '</div>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("5 Formula &amp; Spesifikasi Teknis", "5 Formulas &amp; Technical Specs") + '</h4>' +
          '<ul class="dzr-ftr-links">' +
            '<li><a href="./shop.html">' + tx("Katalog Lengkap &amp; Pencari Produk", "Complete 5-Formula Lineup") + '</a></li>' +
            '<li><a href="./product__dazzle-small-breed-dog-food.html">01 • Dog Small Breed (5mm Micro)</a></li>' +
            '<li><a href="./product__dazzle-lamb-rice-dog-food.html">02 • Dog All-Stage (7mm Dental)</a></li>' +
            '<li><a href="./product__dry-food-cat-dazzle-all-life-stages.html">03 • Cat Chicken &amp; Salmon (FLUTD)</a></li>' +
            '<li><a href="./product__soft-dog-food-dazzle-tear-stain.html">04 • Soft Hand-Cook — Tear Stains</a></li>' +
            '<li><a href="./product__soft-dog-food-lamb-rice-all-life-stages.html">05 • Soft Hand-Cook — Bronchi</a></li>' +
            '<li><a href="./media-gallery.html">' + tx("🎬 Galeri Video &amp; Arsip Visual Lengkap", "🎬 Complete Video &amp; Visual Gallery") + '</a></li><li><a href="./brochure.html" style="color:#FDE68A;">' + tx("📄 Kompendium &amp; Brosur Nutrisi", "📄 Nutritional Compendium Brochure") + '</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("Panduan Pemilik Hewan &amp; Ekosistem", "Pet Parent Guide &amp; Ecosystem") + '</h4>' +
          '<ul class="dzr-ftr-links">' +
            '<li><a href="./pet-food.html">' + tx("Sains Nutrisi &amp; Biokimia Pakan", "Nutrition &amp; Biochemical Science") + '</a></li>' +
            '<li><a href="./manufacturing-ingredients.html">' + tx("Fasilitas Produksi, Bahan Baku &amp; COA", "Facility Capabilities, Purity &amp; COA") + '</a></li>' +
            '<li><a href="./reviews-community.html">' + tx("Ulasan Nyata Korea, Vietnam &amp; Malaysia", "Real Reviews: Korea, Vietnam &amp; Malaysia") + '</a></li>' +
            '<li><a href="./sistar-brands.html">' + tx("Portofolio 9 Brand Keluarga sisPet", "9-Brand sisPet Family Portfolio") + '</a></li><li><a href="./pettech-solutions.html">' + tx("Solusi Veteriner, Diagnostik &amp; AI Pet-Tech", "Vet, Diagnostics &amp; AI Pet-Tech") + '</a></li><li><a href="./vision-mission.html">' + tx("20 Thn Milestone &amp; Ekosistem O2O", "20-Yr Milestones &amp; O2O Ecosystem") + '</a></li>' +
            '<li><a href="' + cfg.domains.sispet + '" target="_blank" rel="noopener">sispet.sistarcompany.com ↗</a></li>' +
            '<li><a href="' + cfg.domains.sistar + '" target="_blank" rel="noopener">sistarcompany.com ↗</a></li>' +
            '<li><a href="' + cfg.domains.medix + '" target="_blank" rel="noopener">sistar-medix.sistarcompany.com ↗</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="dzr-ftr-col">' +
          '<h4>' + tx("Layanan Konsumen &amp; Partnership", "Consumer Care &amp; Partnership") + '</h4>' +
          '<ul class="dzr-ftr-links" style="margin-bottom:14px;">' +
            '<li><a href="./b2b-partnership.html" style="color:#7DD3FC;font-weight:800;">🤝 ' + tx("Partnership (Pet Shop / Klinik / Distributor)", "Partnership Program (Retail / Vet / Distributor)") + '</a></li>' +
            '<li><a href="./contact-us.html">' + tx("Meja Konsultasi &amp; Formulir Kontak", "Consultation &amp; Smart Contact Desk") + '</a></li>' +
            '<li><a href="' + cfg.domains.sistarFair + '" target="_blank" rel="noopener" style="color:#FDBA74;">★ SISTAR Fair Program ↗</a></li>' +
          '</ul>' +
          '<div style="font-size:13px;line-height:1.65;color:#E2E8F0;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:12px 14px;">' +
            '<strong><a href="' + cfg.domains.ptSistar + '" target="_blank" rel="noopener" style="color:#FFFFFF;text-decoration:none;">PT. SISTAR Indonesia ↗</a></strong><br>' +
            '<span style="color:#94A3B8;font-size:12px;">' + cfg.addressId + '</span><br>' +
            '<a href="' + waConsumerNutrition + '" target="_blank" rel="noopener" style="color:#86EFAC;font-weight:700;text-decoration:none;">💬 WA 1: ' + cfg.waMain.display + '</a><br>' +
            '<a href="' + DZR.waLink("Halo DAZZLE Indonesia", true) + '" target="_blank" rel="noopener" style="color:#BBF7D0;text-decoration:none;font-size:12.2px;">💬 WA 2: ' + cfg.waSub.display + '</a><br>' +
            '<a href="mailto:' + cfg.email + '" style="color:#FDE68A;text-decoration:none;font-weight:600;">✉ ' + cfg.email + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="dzr-ftr-bottom">' +
        '<span>© 2026 <strong>sisPet Inc., *sc- sistar company</strong> &amp; <strong>PT. SISTAR Indonesia</strong>. All Rights Reserved.</span>' +
        '<span>' + tx("DAZZLE® Indonesia — Pusat Informasi Nutrisi Pemilik Hewan &amp; Kemitraan Resmi", "DAZZLE® Indonesia — Official Pet Parent Nutrition &amp; Partnership Portal") + '</span>' +
      '</div>';

    document.body.appendChild(ftr);

    /* 4. FLOATING CONSUMER & PARTNERSHIP WHATSAPP CONCIERGE */
    var waBox = document.createElement("div");
    waBox.id = "dzr-wa-concierge";
    waBox.innerHTML =
      '<div class="dzr-wa-pop">' +
        '<div class="dzr-wa-hdr">' +
          '<strong>DAZZLE × sisPet Care Desk</strong>' +
          '<span>' + tx("Konsultasi Pemilik Hewan &amp; Partnership Resmi", "Pet Parent Nutrition Care &amp; Official Partnership") + '</span>' +
        '</div>' +
        '<div class="dzr-wa-body">' +
          '<a class="dzr-wa-item" href="' + waConsumerNutrition + '" target="_blank" rel="noopener">' +
            '<div><strong>🐾 ' + tx("Konsultasi Porsi &amp; Varian Pakan", "Ask Nutrition &amp; Daily Portion") + '</strong><small>' + tx("Untuk pemilik anjing &amp; kucing", "For dog &amp; cat parents") + ' • ' + cfg.waMain.display + '</small></div>' +
            '<span>→</span>' +
          '</a>' +
          '<a class="dzr-wa-item" href="' + waConsumerWhereToBuy + '" target="_blank" rel="noopener">' +
            '<div><strong>🎁 ' + tx("Info Pembelian &amp; Kemasan Trial 70g", "Where to Buy &amp; 70g Trial Pack") + '</strong><small>' + tx("Uji palatabilitas sebelum beli sak penuh", "Test palatability with 70g sachet") + '</small></div>' +
            '<span>→</span>' +
          '</a>' +
          '<a class="dzr-wa-item" href="' + waPartnerInquiry + '" target="_blank" rel="noopener" style="background:#F0F7FF;border-color:#BAE6FD;">' +
            '<div><strong style="color:#0284C7;">🤝 ' + tx("Kemitraan (Partnership)", "Official Partnership Desk") + '</strong><small>' + tx("Pet Shop • Klinik Hewan • Salon • Distributor", "Pet Shop • Vet Clinic • Salon • Distributor") + '</small></div>' +
            '<span>→</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="dzr-wa-fab" id="dzr-wa-trigger">💬 ' + tx("Tanya Nutrisi / WA", "Ask Nutrition / WA") + '</button>';

    document.body.appendChild(waBox);

    var waTrig = document.getElementById("dzr-wa-trigger");
    if (waTrig) {
      waTrig.addEventListener("click", function (ev) {
        ev.stopPropagation();
        waBox.classList.toggle("is-open");
      });
    }
    document.addEventListener("click", function (ev) {
      if (waBox && !waBox.contains(ev.target)) {
        waBox.classList.remove("is-open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderGlobalShell();
      if (window.DZR) DZR.onLangChange(renderGlobalShell);
    });
  } else {
    renderGlobalShell();
    if (window.DZR) DZR.onLangChange(renderGlobalShell);
  }

  window.DZR_SHELL = {
    render: renderGlobalShell
  };
})();