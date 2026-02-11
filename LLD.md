# 상세 설계서 (LLD) - Export Web Maker (수출 랜딩페이지 솔루션)
**프로젝트명:** Export Web Maker
**일자:** 2026-02-09
**상태:** 승인된 초안

## 1. 시스템 아키텍처 및 기술 스택
*   **프레임워크:** React 18+ 또는 Next.js (SEO 성능 최적화를 위해 권장).
*   **스타일링:** Tailwind CSS (빠르고 일관된 디자인 적용을 위한 유틸리티 CSS).
*   **애니메이션:** Framer Motion ('둥둥 떠다니는' 부유 효과 및 부드러운 전환 구현).
*   **3D 통합:** `@splinetool/react-spline` (히어로 섹션의 3D 지구본 배경).
*   **아이콘:** Lucide React & Font-Awesome (B2B 신뢰감을 주는 아이콘).

## 2. 컴포넌트 구조 (Component Breakdown)
### C1. 레이아웃 (Layout - MainWrapper)
*   **Navbar (상단바):** 화면 상단 고정, 뒤가 비치는 반투명 유리 효과 (Glassmorphism).
*   **Footer (하단바):** 회사 정보, 법적 고지, SNS 링크.

### C2. 히어로 섹션 (Hero Section)
*   **SplineScene:** iframe (`https://my.spline.design/earthdayandnight...`) + 로고 가리기 처리.
*   **Content:** 슬로건 ("사장님은 제품만 만드세요...") + Floating Animation.

### C3. 설득 논리 (Sales Logic) [NEW]
*   **구성:** 4단계 설득 논리 (Gap -> Bridge -> Speed -> ROI)를 2x2 그리드 카드로 시각화.
*   **Design:** 각 카드별 아이콘(Lucide React)과 그라데이션 배경, Hover 효과.

### C4. 서비스 프로세스 (Service Flow)
*   **ProcessSteps:** Step 1(시장분석) ~ Step 5(무인운영)를 시각적인 타임라인 또는 카드 형태로 배치하여 서비스의 흐름을 먼저 설명.
*   **FlowChart:** 마우스 오버 시 각 단계가 강조되는 인터랙티브 다이어그램.

### C5. 레퍼런스 (References)
*   **PortfolioGrid:** 제작 사례 썸네일 그리드. 클릭 시 모달 또는 새 탭으로 예시 사이트 이동.
*   **MockupSlider:** 타겟 기기(모바일/PC) 목업 이미지를 활용한 자동 슬라이드.

### C6. 팀 소개 (Who Makes It)
*   **Title:** "누가 만드는가? (Who Makes It?)"
*   **Subtitle:** "한 명의 비용으로, 한 팀의 역량을."
*   **Interaction:** 멤버 카드 클릭 시 포트폴리오(외부 링크)로 이동. Hover 시 확대 효과.
*   **Data:**
    *   태준 (Link: v0-portfolio...)
    *   승주 (Link: songseungju.dev)
    *   준빈 (Link: v0-portfolio...)
    *   상준 (Link: sangjune-portfolio...)

### C7. 문의하기 (Contact)
*   **PricingCard:** "Lite 패키지 89만원" 강조 카드.
*   **ContactForm:** 고객 정보(업체명, 연락처) 수집.
*   **FloatingWhatsApp:** 365일 24시간 연결 가능한 상담 버튼.

## 3. 상세 기능 설계

### A. 플로팅 인터랙션 (Framer Motion 로직)
```javascript
// 부유 효과 예시 코드
const floatingAnim = {
  y: [0, -15, 0], // 위로 15px 올라갔다가 다시 제자리로
  transition: {
    duration: 4, // 4초 동안
    repeat: Infinity, // 무한 반복
    ease: "easeInOut" // 부드럽게 시작하고 끝남
  }
};
```

### B. WhatsApp API 연동
*   **URL 형식:** `https://wa.me/{전화번호}?text={인코딩된_메시지}`
*   **로직:** `전화번호`는 설정 파일에서 불러오고, `인코딩된_메시지`는 고객이 문의 폼에 입력한 내용을 미리 채워줌.

### C. SEO 데이터 스키마
*   **robots.txt & sitemap.xml:** 검색 엔진 로봇이 사이트를 잘 긁어가도록 자동 생성.
*   **JSON-LD:** 구글이 제품(`Product`)과 회사(`Organization`) 정보를 잘 이해하도록 구조화된 데이터 적용.

## 4. 데이터 모델 (Data Schema)
*   **프로젝트 설정 (ProjectConfig):**
    ```json
    {
      "title": "Export Web Maker - Premium Korean Supplier",
      "companyName": "토타로 (TOTARO)",
      "whatsAppNumber": "문자열 (전화번호)",
      "themeColor": "문자열 (테마 컬러)",
      "products": [] // 제품 목록 배열
    }
    ```

## 5. 배포 및 성능 전략
*   **호스팅:** Vercel / Netlify (전 세계 어디서든 빠른 접속을 위한 글로벌 CDN).
*   **최적화:**
    *   이미지는 WebP 포맷 사용.
    *   3D Spline 장면과 무거운 이미지는 화면에 보일 때 로딩하는 '지연 로딩(Lazy loading)' 기법 사용.
