# MUJIGAE (무지개 온천천카페거리점) 모바일 주문 웹앱 🍔🍝

> **"부산에서 가장 가까운 일본"** — 온천천에서 즐기는 수제버거와 파스타, 일본 소도시 감성의 스마트 모바일 주문 서비스

본 프로젝트는 부산 동래구 온천천카페거리에 위치한 수제버거 & 파스타 전문점 **“무지개 온천천카페거리점(MUJIGAE)”**의 매장 픽업 및 배달 주문을 위한 모바일 퍼스트 웹 서비스입니다.

---

## 1. 프로젝트 주요 기능

- **브랜드 비주얼 & 일본 감성 UI**: 크림 베이지(#F7F1E7), 우드 브라운(#8A5A3B), 다크 그린(#214E3A), 웜 오렌지(#D97841) 조합의 차분하고 아늑한 레트로 디자인.
- **카테고리별 수제버거·파스타 메뉴판**: 가로 스크롤 탭 (전체, 수제버거, 파스타, 산도빵, 사이드, 음료), 메뉴 및 재료 검색, 4가지 정렬 방식(인기순, 가격낮은순, 가격높은순, 신메뉴순).
- **상세 커스텀 옵션 계산기**:
  - 수제버거 옵션: 세트 선택(단품, 감자튀김, 음료 세트), 토핑 추가(패티 +4,000원, 체다치즈 +1,500원, 베이컨 +2,000원, 아보카도 +2,500원), 재료 제외 선택(양파, 토마토, 피클), 소스 조절.
  - 파스타 옵션: 맵기 선택(기본, 덜 맵게, 더 맵게), 면 추가(+2,000원), 새우 추가(+3,000원), 치즈 추가(+1,500원).
  - 실시간 옵션 합산 가격 및 필수 옵션 선택 검증.
- **스마트 장바구니 & 고정 하단 바**: 옵션별 개별 품목 관리, 수량 조절, 단일/전체 삭제, 로컬스토리지 자동 보존.
- **쿠폰 및 프로모션 엔진**:
  - `MUJIGAE1000`: 전 메뉴 1,000원 할인
  - `PICKUP2000`: 픽업 주문 전용 2,000원 할인
  - `WELCOME10`: 첫 주문 10% 감사 할인
- **매장 픽업 & 배달 주문 시스템**:
  - 픽업 주문: 희망 날짜, 최소 30분 이후 15분 단위 시간 슬롯 선택, 피크타임 마감 처리, 카운터 방문 안내.
  - 배달 주문: 배달 가능 지역 검증(안락동, 명장동, 낙민동, 수안동, 연산동 일부, 온천동 일부), 최소 주문금액(15,000원) 체크, 공동현관 출입방법 및 라이더 요청사항 입력.
- **결제 방식 UI**:
  - 매장 픽업: 매장 카드결제, 계좌이체, 온라인 결제 준비 중.
  - 배달 주문: 만나서 카드결제, 계좌이체, 온라인 결제 준비 중.
- **주문 완료 & 실시간 상태 조회**:
  - 자동 주문번호 생성 (예: `MJG-20260727-001`).
  - 5단계 실시간 타임라인 (주문 접수 → 주문 확인 → 조리 중 → 준비 완료 → 완료).
  - 주문번호 또는 휴대전화 번호 뒤 4자리로 즉시 조회 가능 (데모 데이터 포함).
- **점주 관리자 화면 (`/admin`)**:
  - 초기 데모 비밀번호: `mujigae2026`
  - 신규 주문 수신 및 실시간 상태 변경 (접수, 조리 중, 준비 완료 등).
  - 메뉴 실시간 품절(Sold-out) 설정.
  - 오늘 주문 건수 및 매출 합계 통계.
  - 주문 데이터 JSON 파일 내보내기 기능.

---

## 2. 개발 환경 및 시작 방법

### 개발 기술 스택
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (Custom Palette & Typography)
- **Icons**: Lucide React
- **Animations**: Motion

### 로컬 실행 방법

1. **의존성 패키지 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```
   브라우저에서 `http://localhost:3000` 접속

3. **프로덕션 빌드 및 타입 검사**
   ```bash
   npm run build
   ```

---

## 3. GitHub 업로드 및 Vercel 배포 방법

### A. GitHub 저장소 업로드 방법

1. GitHub에서 새로운 저장소(Repository) 생성: `mujigae-order`
2. 로컬 터미널에서 저장소 연결 및 푸시:
   ```bash
   git init
   git add .
   git commit -m "feat: Initial commit for MUJIGAE Mobile Order Web App"
   git branch -M main
   git remote add origin https://github.com/사용자아이디/mujigae-order.git
   git push -u origin main
   ```

### B. Vercel 배포 방법

1. [Vercel 공식 사이트](https://vercel.com) 로그인 후 **"Add New"** → **"Project"** 클릭.
2. 연동된 GitHub 계정에서 `mujigae-order` 저장소 **Import**.
3. Framework Preset: **Vite** 선택 (또는 Build Command `npm run build`, Output Directory `dist` 확인).
4. **Deploy** 버튼을 클릭하면 약 1분 이내 배포 완료.

---

## 4. 환경 변수 설정 위치

`.env.example` 파일을 참고하여 프로젝트 루트에 `.env` 파일 생성을 권장합니다.

```env
# Supabase 연동 시 (추후)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# 토스페이먼츠 연동 시 (추후)
VITE_TOSS_CLIENT_KEY=your-toss-client-key
```

---

## 5. 실제 운영 전 필수 변경 및 확장 가이드

### 1) 점주 관리자 비밀번호 변경 (`src/components/admin/AdminView.tsx`)
현재 데모용으로 비밀번호가 `mujigae2026`으로 설정되어 있습니다. 실제 운영 전 Supabase Auth 또는 OAuth 인증 서비스로 교체하십시오.

### 2) 메뉴 사진 교체 방법 (`src/data/menu.ts`)
`INITIAL_MENU_ITEMS` 배열에서 각 메뉴의 `image` 필드를 매장에서 직접 촬영한 수제버거/파스타 고화질 이미지 URL 또는 `public/images/` 내부 파일 경로로 교체하면 됩니다.

### 3) 매장 정보 및 영업시간 변경 (`src/data/store.ts`)
`DEFAULT_STORE_INFO` 객체의 전화번호(`phone`), 영업시간(`businessHoursText`), 주소(`address`), 네이버 지도 링크(`naverMapUrl`)를 최신 정보로 변경합니다.

### 4) Supabase 데이터베이스 연결 연동 (`src/lib/supabaseAdapter.ts`)
프로젝트는 `SupabaseAdapter` 서비스 레이어로 추상화되어 있습니다.
1. `@supabase/supabase-js` 설치 (`npm install @supabase/supabase-js`).
2. `src/lib/supabaseAdapter.ts` 파일 내부 주석에 기재된 SQL DDL 문을 Supabase SQL Editor에 실행하여 테이블(`menus`, `orders`, `order_items`)을 생성.
3. `storage.ts` 호출 부분을 `supabase.from('orders')` 쿼리로 스위칭하면 즉시 클라우드 데이터베이스로 작동합니다.

### 5) PG 온라인 결제 모듈 연결 위치 (`src/payment/`)
- **토스페이먼츠**: `src/payment/tossPayments.ts`
- **포트원**: `src/payment/portone.ts`
해당 인터페이스 서비스 내부의 `requestPayment` 함수에 SDK 코드를 삽입하여 결제 승인 요청을 처리할 수 있습니다.

---

## 6. 라이선스 및 문의

- **상호명**: 무지개 온천천카페거리점 (MUJIGAE)
- **주소**: 부산 동래구 온천천로471번가길 38, 안락동 1층 무지개
- **전화번호**: 0507-1422-3277
