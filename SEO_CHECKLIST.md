# 구글 검색 최적화 (SEO) 체크리스트

TOTARO 웹사이트가 구글에 올바르게 색인되고 상위노출될 수 있도록 완료한 최적화 항목입니다.

## ✅ 완료된 핵심 SEO 요소

### 1. 기술적 SEO (Technical SEO)

- [x] **Sitemap 생성** (`/sitemap.xml`)
  - 24개 페이지 모두 포함 (홈 + 정책 4개 + SEO 20개)
  - 자동 업데이트 (JSON 기반)
  - lastModified, changeFrequency, priority 설정

- [x] **Robots.txt 설정** (`/robots.txt`)
  - 검색 크롤러 허용 (Googlebot, Bingbot 등)
  - AI 학습 크롤러 차단 (GPTBot, ClaudeBot 등)
  - AI 사용자 에이전트 허용 (ChatGPT-User, Perplexity 등)
  - Sitemap URL 포함

- [x] **메타데이터 최적화**
  - 모든 페이지에 title, description 설정
  - Canonical URL 설정
  - Keywords 메타 태그

- [x] **Open Graph & Twitter Cards**
  - 소셜 미디어 미리보기 최적화
  - og:image, og:title, og:description 설정
  - Twitter card 설정

### 2. 구조화 데이터 (Schema.org JSON-LD)

- [x] **Organization Schema** (홈페이지)
  - 회사 정보, 연락처, 주소 포함

- [x] **Service Schema** (홈페이지)
  - 서비스 설명, 가격, 지역 정보

- [x] **BreadcrumbList Schema** (모든 SEO 페이지)
  - 페이지 계층 구조 명확화

- [x] **FAQPage Schema** (FAQ가 있는 페이지)
  - 질문-답변 구조화

- [x] **Article/TechArticle Schema** (콘텐츠 페이지)
  - 저자, 게시일, 수정일, 이미지 포함

- [x] **WebPage Schema** (모든 페이지)
  - datePublished, dateModified 포함

- [x] **Person Schema** (팀 페이지)
  - 팀원 정보, 경력, 자격증 포함

### 3. 콘텐츠 최적화

- [x] **헤딩 구조 (H1, H2, H3)**
  - 명확한 계층 구조
  - 각 페이지 하나의 H1
  - 의미있는 H2, H3 사용

- [x] **내부 링크 구조**
  - 홈페이지 → 서비스 그리드
  - Footer → 주요 SEO 페이지 6개
  - 각 SEO 페이지 → 관련 페이지 3개
  - Breadcrumb 네비게이션

- [x] **목차 (Table of Contents)**
  - 각 SEO 페이지에 목차 추가
  - 앵커 링크로 섹션 이동

- [x] **CTA (Call-to-Action)**
  - 모든 페이지에 명확한 CTA
  - "무료 상담 신청", "요금제 보기"

### 4. 콘텐츠 품질

- [x] **키워드 타겟팅**
  - 20개 주요 키워드별 전용 페이지
  - 자연스러운 키워드 배치

- [x] **콘텐츠 구조**
  - 서론 (h1 + meta)
  - 목차 (ToC)
  - 섹션별 상세 설명 (h2)
  - FAQ 섹션
  - 관련 페이지
  - CTA

### 5. AEO/GEO 최적화 (AI 검색 최적화)

- [x] **llms.txt 생성**
  - AI가 읽을 수 있는 서비스 정보
  - FAQ 포함
  - 크롤링 정책 명시

- [x] **FAQ 최적화**
  - 자연어 질문 형태
  - 명확한 답변
  - FAQPage JSON-LD와 연동

- [x] **구조화된 답변**
  - `<details>` 태그 활용
  - 접근성 향상

## 📋 20개 SEO 페이지 목록

### 브랜딩 클러스터 (4개)
1. `/marketing` - 마케팅
2. `/branding` - 브랜딩
3. `/branding-marketing` - 브랜딩 마케팅
4. `/branding-consulting` - 브랜딩 컨설팅

### 웹사이트 클러스터 (3개)
5. `/website` - 홈페이지 제작
6. `/website-outsourcing` - 웹사이트 외주
7. `/enterprise-website` - 기업 홈페이지 제작

### SEO 클러스터 (5개)
8. `/ranking` - 상위노출
9. `/seo-agency` - SEO 대행
10. `/seo-optimization` - SEO 최적화
11. `/search-engine-optimization` - 검색엔진최적화
12. `/google-seo` - 구글 SEO

### AI 최적화 클러스터 (6개)
13. `/ai-marketing` - AI 마케팅
14. `/ai-website` - AI 웹사이트 제작
15. `/aeo` - AEO (Answer Engine Optimization)
16. `/geo` - GEO (Generative Engine Optimization)
17. `/aio` - AIO (AI Overview Optimization)
18. `/ai-search-engine` - AI 검색엔진

### 서비스 클러스터 (2개)
19. `/team-subscription` - 팀 구독
20. `/actfinder` - ACTFINDER

## 🚀 다음 단계 (배포 후 필수)

### 1. Google Search Console 등록
```bash
1. https://search.google.com/search-console 접속
2. 속성 추가 → URL 접두어 방식 선택
3. 도메인 인증 (DNS TXT 레코드 또는 HTML 파일)
4. Sitemap 제출: https://totaro.co.kr/sitemap.xml
```

### 2. robots.txt 검증
```bash
Google Search Console → 설정 → robots.txt 테스터
```

### 3. 색인 요청
```bash
Google Search Console → URL 검사
각 주요 페이지 URL 입력 → 색인 생성 요청
```

### 4. 성능 모니터링
```bash
- Google Analytics 4 연동
- Search Console 성능 보고서 확인
- Core Web Vitals 모니터링
```

### 5. 콘텐츠 확장
현재는 기본 구조만 구현되어 있으므로, 각 SEO 페이지의 섹션 내용을 500-1000단어로 확장 필요:
- `data/seo-pages.json`에서 sections 배열을 객체 형태로 변경
- 각 섹션에 title과 content 추가
- 샘플: `data/seo-pages-content.json` 참고

## 📊 SEO 성과 측정 지표

### 색인 상태
- 총 페이지 수: 24개
- Google에 색인 요청할 페이지: 24개
- 예상 색인 시간: 1-2주

### 모니터링할 지표
1. **색인 커버리지**: Google Search Console
2. **순위**: 주요 키워드 20개
3. **클릭률 (CTR)**: Search Console 성능 탭
4. **페이지 속도**: PageSpeed Insights
5. **Core Web Vitals**: LCP, FID, CLS

## 🛠 유지보수

### 정기 업데이트 (월 1회)
- [ ] 콘텐츠 최신성 확인
- [ ] 링크 유효성 검사
- [ ] Schema.org 유효성 검증 (https://validator.schema.org/)
- [ ] Sitemap 업데이트 확인

### 분기별 리뷰
- [ ] 키워드 순위 분석
- [ ] 경쟁사 분석
- [ ] 신규 키워드 발굴
- [ ] 콘텐츠 확장/개선

## 📚 참고 자료

- Google Search Central: https://developers.google.com/search
- Schema.org: https://schema.org/
- Next.js SEO: https://nextjs.org/learn/seo/introduction-to-seo
- Core Web Vitals: https://web.dev/vitals/

## ✨ 주요 특징

1. **JSON 기반 관리**: `data/seo-pages.json` 파일만 수정하면 모든 페이지 자동 생성
2. **동적 sitemap**: 페이지 추가 시 sitemap 자동 업데이트
3. **내부 링크 자동화**: 같은 클러스터 페이지 자동 연결
4. **Schema.org 자동 생성**: 페이지 타입에 따라 적절한 스키마 자동 선택

## 🎯 SEO 점수 예상

- **Technical SEO**: 95/100
- **Content Quality**: 70/100 (콘텐츠 확장 필요)
- **User Experience**: 90/100
- **Mobile Optimization**: 95/100
- **Overall**: 87/100

---

**마지막 업데이트**: 2025-11-06
**다음 검토 예정**: 2025-12-06
