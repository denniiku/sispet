# Operational & AI Upgrade Playbook — sisPet x DAZZLE Indonesia

> **문서 지위 (Operational Constitution):** 개발자 및 AI 에이전트는 모든 코드 수정 전 `prd.md`, `techstack.md`, `skill.md`, `design-skill.md` 4대 헌법을 반드시 숙독하고 아래 8대 철칙을 준수해야 한다.

---

## 1. 8대 절대 수칙 (8 Ironclad Rules)

1. **[철칙 1] 가격·SRP 절대 노출 금지:** 어떤 페이지나 스크립트에도 SRP, 도매가, 할인율, `Rp`, `IDR`, `KRW`, `USD` 금액을 적지 마라. 가격 관련 요소는 즉시 숨기거나 `"Request Official B2B Partner Terms via WhatsApp"`으로 대체하라.
2. **[철칙 2] 기존 콘텐츠 삭제 금지 (보존 후 추가 보강):** 기존 HTML 파일의 원본 이미지, 배너, 텍스트 블록을 지우지 마라. 새로운 섹션은 기존 섹션 사이 또는 하단에 비파괴적으로 추가(Augment)하라.
3. **[철칙 3] Super-Premium 영양 등급 일관성:** DAZZLE을 단순 사료로 서술하지 말고 반드시 **Super-Premium Holistic & Functional Pet Nutrition** (사조동아원 당진 HACCP, 99.15% 동물성 오일, DAZZLE PREMIX, 3세대 3종 신바이오틱스, 보스웰리아+MSM, 100% Pork-Free, NO AIR-HOLE) 기준으로 서술하라.
4. **[철칙 4] Small Breed 전용 라인업 강조:** 네비게이션, 카탈로그, B2B 제안 영역에서 **Small Breed 전용(5mm 마이크로 키블)** 제품을 일반 전연령(7mm)과 명확히 구분해 부각하라.
5. **[철칙 5] 정확한 3-Tier 포장 중량 표기:** 건사료 3종 포장 단위는 항상 **`1.50 Kg`**, **`15.00 Kg`**, **`70g × 150 EA (10.50 Kg) [SAMPLE BOX]`** 규격 기준으로 정확히 표기하라.
6. **[철칙 6] 단일 `sisPet` 아이덴티티:** 헤더·풋터·컨택트는 오직 `PT. SISTAR Indonesia` (`sisPet Animal healthCare, *SC- sistarcompany`) 하나만 노출하라.
7. **[철칙 7] 디자인 헌법(`design-skill.md`) 준수:** 원색 남용이나 조잡한 기본 박스 UI를 금지하고 `design-skill.md`에 정의된 CSS 변수와 타이포그래피 위계를 사용하라.
8. **[철칙 8] UTF-8 No BOM & 캐시 버스팅:** 모든 파일은 UTF-8 (No BOM)으로 저장하고 정적 자산 수정 시 버전 파라미터(`?v=...`)를 갱신한 뒤 `denniiku/sispet`으로 Push하라.

---

## 2. 5단계 업그레이드 실행 체크리스트

- [x] **Stage 1:** 4대 헌법 수립 + `super_premium_data.js` 구축 + Zero-Price Shield + 글로벌 디자인 리스킨(`sispet_shell.css/.js`)
- [x] **Stage 2:** `index.html` / `id_index.html` 메인 페이지 내 Super-Premium 영양 과학·Small Breed·사조동아원·3단 패키징 섹션 비파괴 증강
- [ ] **Stage 3:** `introduction.html`, `manufacturing-ingredients.html`, `vision-mission.html` (+ `id_`) 제조사 권위·한국 정부 검역/COA·원료 해부도 보강
- [ ] **Stage 4:** `shop.html`, 전 품목 `product_*.html` (+ `id_`), `brochure.html` 상세 영양 차트·키블 가이드·포장 규격 탭·매장 셀링 포인트 보강
- [ ] **Stage 5:** B2B 파트너십 전용 허브 & SKU 선택형 스마트 인콰이어리 데스크(`contact-us.html` / `id_`) 완성 및 최종 QA