# Operational & AI Maintenance Skill Guide — sisPet x DAZZLE Indonesia

> **문서 지위:** 본 문서는 개발자 또는 AI 코딩 에이전트(Cursor, Claude Code, Gemini 등)가 본 프로젝트를 수정·업그레이드할 때 반드시 준수해야 하는 **실무 작업 헌법(Operational Playbook)**이다. 작업 착수 전 반드시 `prd.md`, `techstack.md`, `skill.md` 3개 파일을 먼저 읽어야 한다.

---

## 1. 절대 불변 수칙 (7 Golden Rules)

1. **단일 헤더·풋터 유지:** 어떤 경우에도 기존 워드프레스 Flatsome 헤더(`#header`)나 풋터(`#footer`)를 다시 활성화하거나 두 개의 네비게이션 바를 노출하지 마라. 오직 `sispet_shell.js`가 렌더링하는 `sisPet` 헤더·풋터만 존재해야 한다.
2. **연락처 하드코딩 금지:** 전화번호, WhatsApp 번호, 이메일, SNS 주소를 HTML 파일에 개별 하드코딩하지 마라. 반드시 루트 `sispet_shell.js` 최상단의 `window.SISPET_CONFIG` 객체에서 중앙 관리하라.
3. **타 국가 지사 노출 금지:** 한국 본사 제조사 주소, 베트남·말레이시아·태국 대리점 연락처를 절대 복원하지 마라. 인도네시아 공식 주체는 오직 **PT. SISTAR Indonesia (`sisPet Animal healthCare, *SC- sistarcompany`)** 하나뿐이다.
4. **비-펫푸드 및 더미 파일 복원 금지:** `dazzle-beauty` 및 `auto-draft` 관련 HTML 파일을 다시 생성하거나 메뉴에 연결하지 마라.
5. **먹통 서버 폼 방치 금지:** Cloudflare Pages는 정적 호스팅이므로 PHP 기반 Contact Form 7(`.wpcf7`)이나 우커머스 장바구니(`?add-to-cart=`)가 작동하지 않는다. 모든 전환 버튼은 WhatsApp 딥링크(`https://wa.me/62...`), `mailto:sispet@sistarcompany.com`, 또는 공식 스토어 링크로 연결하라.
6. **EN 메인 + ID 페어링 준수:** 기본 진입 언어는 영어(`EN`)이며, 신규 페이지 추가 시 영문 파일과 인도네시아어 접두어 파일 쌍을 유지하거나 `?lang=id` 상태 토글을 지원하라.
7. **UTF-8 (No BOM) 인코딩 준수:** PowerShell 또는 스크립트로 파일을 저장할 때 반드시 **UTF-8 without BOM** 인코딩을 사용하여 문자 깨짐을 방지하라.

---

## 2. 주요 변경 시나리오별 표준 작업 절차 (SOP)

### SOP 1. 인도네시아 공식 SNS 계정 개설 후 링크 업데이트
1. `C:\projects\sispet\sispet_shell.js` 파일을 연다.
2. 최상단 `SISPET_CONFIG.socials` 블록의 `instagram`, `facebook`, `tiktok`, `youtube` URL만 새 인도네시아 계정 URL로 변경한다.

### SOP 2. WhatsApp 번호 또는 이메일/주소 변경
1. `C:\projects\sispet\sispet_shell.js` 내 `SISPET_CONFIG`의 `whatsapp1`, `whatsapp2`, `email` 항목을 수정한다.
2. 인도네시아 로컬 번호 `08xx-...`를 WhatsApp 링크로 변환할 때는 맨 앞의 `0`을 국가번호 `62`로 치환하고 하이픈·공백을 제거한다 (예: `0857-2218-1825` -> `6285722181825`).

### SOP 3. 온라인 구매처(Shopee / Tokopedia / sisPet.id / sisMarket.id) 연결
1. 소비자 직구몰(`sisPet.id`) 또는 도매몰(`sisMarket.id`), 현지 마켓플레이스 입점이 완료되면 `SISPET_CONFIG`에 스토어 URL을 추가하고 제품 상세 CTA 박스에 버튼을 노출한다.

### SOP 4. 캐시 갱신 및 Cloudflare Pages 배포
~~~powershell
Set-Location C:\projects\sispet
git status
git add -A
git commit -m "chore(dazzle): update configuration and content"
git push
~~~