# TOTARO Export Web Maker

한국 제조·수출 기업을 위한 B2B 수출 웹사이트 제작 서비스 랜딩 페이지입니다.
14일 안에 WhatsApp 연동, Google SEO 최적화, 다국어 지원이 포함된 수출 전용 웹사이트를 제작합니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + Framer Motion
- **3D**: Three.js + react-three-fiber (지구본 애니메이션)
- **UI**: shadcn/ui (Radix UI 기반)
- **Form**: React Hook Form + Zod
- **Email**: Nodemailer (Gmail SMTP)
- **Deploy**: Vercel

## Getting Started

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev
```

### 환경 변수

이메일 기능을 위해 `.env.local`에 다음을 설정하세요:

```
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
```

## Project Structure

```
app/
├── page.tsx                  # 메인 랜딩 페이지
├── api/send-email/route.ts   # 이메일 전송 API
├── references/               # 레퍼런스 페이지
├── privacy/                  # 개인정보처리방침
├── terms/                    # 이용약관
├── robots.ts                 # SEO robots.txt
└── sitemap.ts                # SEO sitemap

components/
├── hero-section.tsx          # 3D 지구본 히어로
├── sales-logic.tsx           # 4단계 설득 로직
├── service-flow.tsx          # 서비스 프로세스 타임라인
├── service-features.tsx      # 서비스 기능 상세
├── reference-section.tsx     # 포트폴리오
├── team-section.tsx          # 팀 소개
├── contact-section.tsx       # 가격 및 문의
├── contact-form.tsx          # 문의 폼
└── ui/                       # shadcn/ui 컴포넌트

data/
├── brands.ts                 # 포트폴리오 데이터
├── keywords.ts               # SEO 키워드
└── seo-pages.json            # SEO 페이지 메타데이터
```

## Team

| 이름 | 역할 |
|------|------|
| 태준 | PM & AI Engineer |
| 승주 | Frontend Specialist |
| 준빈 | Backend & Cloud Architect |
| 상준 | Design Lead |
