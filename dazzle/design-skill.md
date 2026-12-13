# Frontend Design Skill Constitution (`design-skill.md`)

> **문서 지위 (Aesthetic & UI Engineering Constitution):** 본 문서는 온라인 표준 **Anthropic `frontend-design/SKILL.md`** 및 **Vercel `web-design-guidelines/SKILL.md`**의 설계 철학을 미국 Super-Premium 펫푸드 브랜드(Open Farm, Farmina, Fromm)의 에디토리얼 문법과 결합한 디자인 헌법이다.

---

## 1. 디자인 디렉션: "Korean Super-Premium Clinical & Botanical Atelier"

* **핵심 인상:** 바이어(펫샵·동물병원 대표)가 접속한 첫 3초 안에 **"검증된 대기업 제조 기반 + 수의학·영양학적 정밀함 + 매장에 진열하고 싶은 하이엔드 브랜드 품격"**을 동시에 느끼게 한다.
* **Anti-Slop (금지 패턴):**
  * 차갑고 흔한 IT 스타트업용 순수 네이비/보라색 그라데이션 도배 금지.
  * 형광 초록·원색 주황·원색 파랑이 한 화면에서 충돌하는 저가형 쇼핑몰 배너 스타일 금지.
  * 여백 없이 빽빽한 줄글 나열 및 투박한 기본 테이블 테두리 금지.

---

## 2. 공식 컬러 토큰 (Color System Variables)

* **Canvas & Surfaces (따뜻하고 청결한 포슬린 베이스):**
  * `--sp-canvas`: `#FAF8F4` (Warm Alabaster — 제품 패키지와 반려동물 사진을 가장 고급스럽게 받쳐주는 배경)
  * `--sp-surface`: `#FFFFFF` (Pure Porcelain Card)
  * `--sp-surface-alt`: `#F3EFE6` (Soft Oat Sand — 영양 데이터·스펙 비교 섹션 구분용)
  * `--sp-border`: `#E5DFD3` (Warm Hairline Border)
* **Primary Brand & Clinical Authority (보태니컬 포레스트 & 옵시디언):**
  * `--sp-forest`: `#10281F` (Deep Botanical Forest — 자연 원료, `100% Pork-Free`, 한국 임상 영양의 권위)
  * `--sp-forest-mid`: `#1B4332` (Secondary Botanical Accent)
  * `--sp-ink`: `#161D1A` (Primary Editorial Text — 순수 `#000` 대신 깊이감 있는 차콜 잉크)
  * `--sp-muted`: `#52605A` (Secondary Body Copy — WCAG AA 명암비 충족)
* **Super-Premium & Action Accents (절제된 골드 & 시스타 테라코타):**
  * `--sp-gold`: `#B5853B` / `--sp-gold-bg`: `#FBF5E8` (Super-Premium 등급 배지, 사조동아원 HACCP·검역 인증 씰, Small Breed 5mm 포인트)
  * `--sp-terracotta`: `#D4572A` / `--sp-terracotta-dark`: `#B5431B` (`*SC- sistarcompany` 헤리티지를 품격 있게 정제한 Primary B2B CTA 전용 컬러)
  * `--sp-whatsapp`: `#157347` (정제된 에메랄드 그린 — WhatsApp 비즈니스 상담 전용)

---

## 3. 3단 타이포그래피 아키텍처 (Typography Hierarchy)

1. **Display & Headlines (`--sp-font-sans`: `'Plus Jakarta Sans'`, sans-serif):**
   * 인도네시아와 글로벌 모던 브랜드에서 모두 높은 신뢰와 친숙도를 주는 기하학적 산세리프.
   * Weight `700~800`, Letter-spacing `-0.025em`, `clamp()` 유동 스케일 적용.
2. **Editorial Luxury Accent (`--sp-font-serif`: `'Fraunces'`, Georgia, serif):**
   * *"Super-Premium Nutrition"*, *"Crafted in Korea"* 등 핵심 키워드 강조에만 제한적으로 사용하여 에디토리얼 품격 부여.
3. **Clinical Data & Specs (`--sp-font-mono`: `'JetBrains Mono'`, monospace):**
   * `PROTEIN 28%`, `ANIMAL FAT 99.15%`, `5MM MICRO-KIBBLE`, `70g × 150EA (10.50 Kg)`, `COA / HACCP` 등 정량 스펙 표기에 적용하여 과학적 신뢰도 극대화.

---

## 4. 컴포넌트 & 레이아웃 엔지니어링 규칙

* **Single Unified Frosted Header:** 상단 28px 딥 포레스트 공식 수입원 트러스트 바와 68px 웜 포슬린 글래스(`backdrop-filter: blur(14px)`) GNB가 하나로 결합된 단일 `sisPet` 헤더를 사용하여 기존 페이지의 밝은 히어로 사진과 이질감 없이 연결한다.
* **Bento Spec Cards:** 모든 추가 보강 섹션은 `border-radius: 18px`, `1px solid var(--sp-border)`, 은은한 다층 그림자(`0 10px 30px -10px rgba(16, 40, 31, 0.07)`)를 가진 벤토 그리드 카드로 설계한다.
* **Touch & Accessibility:** 모바일 버튼 최소 높이 `44px`, 포커스 링 명확화, `@media print` 인쇄 시 내비게이션·플로팅 버튼 자동 숨김을 필수 적용한다.

## 5. Specificity & Contrast Guardrail
- Never apply #main h1..h4 { color: ... !important; } globally, as it overrides white text inside dark forest (#10281F) hero cards and original dark banners.
- All dark forest surfaces must enforce #FFFFFF on headings, #FDE68A on <em> / eyebrows, and #EDF4F0 on body/list items.
