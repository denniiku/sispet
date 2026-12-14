# Tech Stack & Non-Destructive Architecture — sisPet x DAZZLE Portal

> **문서 지위 (Technical Constitution):** 본 문서는 기존 웹페이지 자산을 100% 보존하면서 Super-Premium 데이터와 UI/UX를 증강하는 기술 아키텍처 명세서이다.

---

## 1. 아키텍처 핵심 패러다임: Non-Destructive Layering

기존 정적 HTML(`dazzle/*.html`)을 파괴하거나 덮어쓰지 않고 3개의 중앙 레이어로 기능과 디자인을 증강한다.

1. **Data Layer (`/dazzle/super_premium_data.js`):**
   * `window.DAZZLE_SUPER_PREMIUM` 전역 객체에 영문(`en`)·인도네시아어(`id`) 양방향 제품 스펙, 보증성분, 9개 코어 SKU 규격(`1.50 Kg`, `15.00 Kg`, `70g × 150 EA = 10.50 Kg`), 사조동아원 제조사 및 한국 정부 검역·인증 데이터를 보관한다. (**가격 필드 0개**)
   * 루트의 기존 `/dazzle_petfood_data.js` 및 `/translations_id.js`와 충돌 없이 공존하여 기존 `brochure.html` 호환성을 100% 보장한다.
2. **Design & Harmonization Layer (`/sispet_shell.css`):**
   * `design-skill.md` 토큰에 기반한 CSS Custom Properties 정의.
   * 레거시 중복 헤더·풋터·장바구니·가격 태그(`.price`, `.woocommerce-Price-amount`) 원천 비활성화.
   * 기존 Flatsome 본문 영역(`#main`, `.section`, `.product-small`, `.product-main`)의 타이포그래피, 카드 곡률, 그림자, 여백을 자동으로 에디토리얼 럭셔리 톤으로 리스킨(Reskin)한다.
3. **Orchestration & Injection Layer (`/sispet_shell.js`):**
   * 단일 `sisPet` 헤더(Small Breed 5mm 전용 퀵링크 포함), Super-Premium 인증 리본, 단일 `sisPet` 풋터, 듀얼 WhatsApp 컨시어지 위젯 주입.
   * 폴더 실스캔 기반 `idFileMap` 1:1 매핑으로 404 없는 `EN | ID` 언어 토글 제공.
   * 런타임 가격 문자열 스캐너(`scrubAnyPrices`)로 우발적인 가격/통화 노출을 이중 차단.

---

## 2. 배포 파이프라인 (CI/CD)

* **Local Repository:** `C:\projects\sispet`
* **GitHub Remote:** `https://github.com/denniiku/sispet.git`
* **Edge Deployment:** Cloudflare Pages (`sispet.sistarcompany.com` 자동 배포, `?v=YYYYMMDD_sN` 쿼리 캐시 버스팅 적용)

## 3. 5-Stage Upgrade Modules Inventory
- super_premium_data.js (Stage 1 Master Bilingual Data)
- stage2_home.css/.js (Stage 2 Flagship Home Science & Kibble Tabs)
- stage3_science.css/.js (Stage 3 SAJO Plant & 12-Ingredient Explorer)
- stage4_catalog.css/.js (Stage 4 Catalog, 5-SKU PDP Dossiers & Print Brochure)
- stage5_b2b.css, 2b-partnership.html, contact-us.html (Stage 5 B2B Dealership Hub & Smart SKU Inquiry Desk)


## 3. 5-Stage Upgrade Modules Inventory
- super_premium_data.js (Stage 1 Master Bilingual Data)
- stage2_home.css/.js (Stage 2 Flagship Home Science & Kibble Tabs)
- stage3_science.css/.js (Stage 3 SAJO Plant & 12-Ingredient Explorer)
- stage4_catalog.css/.js (Stage 4 Catalog, 5-SKU PDP Dossiers & Print Brochure)
- stage5_b2b.css, 2b-partnership.html, contact-us.html (Stage 5 B2B Dealership Hub & Smart SKU Inquiry Desk)
