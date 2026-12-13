# Tech Stack & Architecture — sisPet x DAZZLE Indonesia Portal

> **문서 지위:** 본 문서는 `C:\projects\sispet` 로컬 저장소와 `sispet.sistarcompany.com/dazzle` 배포 환경의 기술 스택, 디렉토리 구조, 렌더링 메커니즘을 규정한 **기술 헌법(Technical Constitution)**이다.

---

## 1. 핵심 기술 스택 (Core Stack)

* **Frontend Core:** Static HTML5, Modern CSS3 (Custom Variables, Flexbox/Grid), Vanilla JavaScript (ES6+)
* **Architecture Pattern:** **Centralized Shell Injection Pattern** (30여 개의 정적 HTML 파일을 일일이 하드코딩하지 않고, 루트의 `/sispet_shell.css` 및 `/sispet_shell.js`가 단일 헤더·풋터·플로팅 위젯·B2B 전환 카드를 동적으로 주입 및 제어)
* **Localization Engine:**
  * 파일 기반 라우팅: 영문 `<slug>.html` <-> 인니어 `id_<slug>.html` (또는 `id__<slug>.html`) 자동 감지 양방향 매핑
  * 런타임 번역 보강: `/translations_id.js` 사전 매칭 및 `sispet_shell.js` 내장 UI 다국어(`EN`/`ID`) 딕셔너리
* **Form & Conversion Backend:** **100% Serverless Deep-Link Dispatch** (백엔드 PHP 서버 없이 WhatsApp `wa.me` API 프리필 메시지 및 `mailto:` 프로토콜로 즉각 리드 전송)
* **Source Control & CI/CD:**
  * Local Workspace: `C:\projects\sispet`
  * Remote Repository: GitHub `denniiku/sispet`
  * Hosting & Edge CDN: **Cloudflare Pages** (`git push` 시 `sispet.sistarcompany.com` 자동 빌드·배포)

---

## 2. 디렉토리 및 파일 구조 (Directory Layout)

~~~text
C:\projects\sispet\                 # GitHub (denniiku/sispet) 루트 = sispet.sistarcompany.com
├── index.html                      # sisPet 루트 랜딩/진입점
├── brochure.html                   # 디지털 브로셔 (루트 접근용)
├── sispet_shell.css                # [핵심] 단일 헤더/풋터/위젯/반응형 스타일 & 레거시 테마 숨김
├── sispet_shell.js                 # [핵심] SSOT 설정(SISPET_CONFIG), GNB/풋터 주입, EN/ID 라우터, 링크 보정
├── dazzle_petfood_data.js          # 제품 구조화 데이터 (브로셔 및 카탈로그 연동)
├── translations_id.js              # 인도네시아어 번역 데이터 사전
├── storage\                        # 공용 미디어/스토리지 자산
└── dazzle\                         # sispet.sistarcompany.com/dazzle/ 메인 디렉토리
    ├── prd.md                      # [헌법 1] 비즈니스 & 제품 요구사항 정의서
    ├── techstack.md                # [헌법 2] 기술 스택 & 아키텍처 명세서
    ├── skill.md                    # [헌법 3] 운영·유지보수 & AI 작업 지침서
    ├── index.html / id_*index.html # 메인 홈 (EN / ID)
    ├── contact-us.html             # PT. SISTAR Indonesia 전용 컨택트 & B2B 문의 데스크 (EN)
    ├── id_*contact-us.html         # PT. SISTAR Indonesia 전용 컨택트 & B2B 문의 데스크 (ID)
    ├── brochure.html               # DAZZLE 공식 디지털 브로셔
    ├── shop.html / id_*shop.html   # 전 품목 카탈로그
    ├── introduction.html / ...     # 브랜드 소개 및 DAZZLE PREMIX 과학
    ├── vision-mission.html / ...   # 비전 및 미션
    ├── manufacturing-ingredients...# 휴먼그레이드 원료 및 HACCP 제조 공정
    ├── product-category_*.html     # 카테고리별(건사료 강아지/고양이, 소프트사료 2세대) 목록
    ├── product_*.html              # 개별 제품 상세 스펙 페이지 (EN / ID)
    ├── assets\                     # 정적 CSS/JS/폰트 자산
    └── storage\                    # 제품 및 배너 이미지 자산
~~~

---

## 3. 레거시 제어 및 성능/캐시 정책

1. **레거시 Flatsome DOM 억제:** `sispet_shell.css`에서 `header#header`, `.header-wrapper`, `#top-bar`, `#main-menu`, `footer#footer`, `.footer-wrapper`를 `!important`로 완전 비활성화하여 이중 헤더와 회색 상단 여백을 원천 차단한다.
2. **외부 도메인 이탈 방지 (Link Guard):** 정적 크롤링 원본에 남아 있는 `dazzlepetfood.com` 내부 앵커 클릭을 `sispet_shell.js`가 런타임에 감지하여 로컬 `/dazzle/` 경로로 안전하게 리다이렉트한다.
3. **Cloudflare 캐시 버스팅:** `sispet_shell.css?v=...` 및 `sispet_shell.js?v=...` 쿼리 스트링을 통해 배포 즉시 최신 UI가 반영되도록 관리한다.
4. **인쇄 최적화 (`@media print`):** `brochure.html` 등에서 PDF 저장 및 인쇄 시 고정 헤더·풋터·플로팅 WhatsApp 버튼이 자동으로 숨겨진다.