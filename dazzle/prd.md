# PRD (Product Requirements Document) — sisPet x DAZZLE Indonesia Portal

> **문서 지위:** 본 문서는 `sispet.sistarcompany.com/dazzle` 웹사이트의 비즈니스 목적, 브랜드 위계, 정보 구조(IA), 전환 동선을 정의하는 **최상위 기획 헌법(Constitution)**이다. 향후 모든 페이지 수정과 기능 업그레이드는 본 문서의 원칙을 따른다.

---

## 1. 프로젝트 개요 및 목적 (Executive Summary)

* **서비스 URL:** `https://sispet.sistarcompany.com/dazzle/`
* **타겟 시장:** 인도네시아 전역 (Indonesia Nationwide)
* **핵심 목적 (B2B2C 투트랙 전략):**
  1. **Primary (B2B 파트너십 & 유통 확장):** 인도네시아 현지 펫샵(Pet Shop), 동물병원(Vet Clinic), 그루밍 살롱(Pet Salon), 온·오프라인 리셀러 및 지역 서브 디스트리뷰터를 대상으로 제품 신뢰도를 입증하고 즉각적인 도매·입점 문의(WhatsApp / Email) 및 브로셔 열람을 유도한다.
  2. **Secondary (B2C 최종 소비자 레퍼런스):** 일반 반려인(Pet Owners)이 DAZZLE 전 제품의 원료, 영양학적 강점(DAZZLE PREMIX, 휴먼그레이드, HACCP 공정)을 공식적으로 확인하고 신뢰할 수 있는 브랜드 쇼케이스 역할을 수행한다.

---

## 2. 브랜드 및 기업 위계 (Corporate & Brand Hierarchy)

웹사이트의 모든 UI/UX는 아래 위계를 명확히 반영하되, **헤더·풋터·컨택트의 주체는 오직 `sisPet` 하나로 통일**한다.

* **모기업 (Parent Group):** `*SC- sistarcompany` (`https://sistarcompany.com`)
* **인도네시아 현지 법인 (Official Importer):** `PT. SISTAR Indonesia`
* **펫 사업 부문 (Operating Brand & Host):** `sisPet Animal healthCare` (`https://sispet.sistarcompany.com`)
* **수입·유통 제품 브랜드 (Product Lineup):** `DAZZLE` (100% Korean Premium Pet Food — 전 품목 공식 수입·유통)

---

## 3. 단일 아이덴티티 및 컨택트 표준 (Single Source of Truth)

### 3.1 UI 단일화 원칙
* **단일 헤더 (Single Header):** 기존 제조사 헤더를 완전히 배제하고 `sisPet Animal healthCare` 통합 헤더 1개만 노출한다.
* **단일 풋터 (Single Footer):** 제조사 및 테마 기본 풋터를 제거하고 `PT. SISTAR Indonesia / sisPet Animal healthCare` 공식 풋터 1개만 노출한다.
* **단일 컨택트 (Single Contact Desk):** 타 국가(한국, 베트남, 말레이시아, 태국 등) 연락처는 일절 표기하지 않으며 아래 인도네시아 공식 정보만 표기한다.

### 3.2 공식 연락처 및 도메인 레지스트리
* **법인명:** PT. SISTAR Indonesia
* **사업부 표기:** sisPet Animal healthCare, *SC- sistarcompany
* **공식 웹사이트 생태계:**
  * DAZZLE 쇼케이스: `https://sispet.sistarcompany.com/dazzle`
  * sisPet 허브: `https://sispet.sistarcompany.com`
  * 모기업 본사: `https://sistarcompany.com`
* **공식 WhatsApp 비즈니스:**
  * Line 1: `0857-2218-1825` (국제 표준 링크: `https://wa.me/6285722181825`)
  * Line 2: `081 394 411 002` (국제 표준 링크: `https://wa.me/6281394411002`)
* **공식 이메일:** `sispet@sistarcompany.com`
* **소셜 네트워크(SNS) 정책:** 인도네시아 전용 공식 SNS 계정 개설 전까지 기존 SNS 아이콘 링크를 유지하며, 추후 현지 계정 생성 시 중앙 설정(`SISPET_CONFIG.socials`)에서 일괄 교체한다.

---

## 4. 수입 제품 범위 및 다국어 정책

* **제품 범위 (Full Pet Food Lineup):**
  * Dry Dog Food (전연령 양고기&쌀, 소형견 전용 등 건사료 라인업)
  * Dry Cat Food (전연령 치킨&연어 등 고양이 건사료 라인업)
  * Soft Dog Food 2nd-Gen (눈물자국 개선, 기관지·호흡기 케어 등 기능성 소프트 사료 라인업)
  * **제외 항목:** 펫푸드와 무관한 뷰티 사업부(`dazzle-beauty`) 및 임시 페이지(`auto-draft`)는 영구 제외한다.
* **언어 정책 (Language Policy):**
  * **기본 언어 (Default):** 영어 (`EN`) — B2B 전문성 및 글로벌 스탠다드 전달
  * **보조 언어 (Toggle):** 인도네시아어 (`ID`, Bahasa Indonesia) — 상단 헤더의 단일 `EN | ID` 토글을 통해 즉시 전환