export interface Keyword {
  keyword: string
  slug: string
  title: string
  h1: string
  meta: string
  sections: string[]
  faq: string[]
  schema: string[]
  cluster: string
}

export const keywords: Keyword[] = [
  {
    keyword: "마케팅",
    slug: "marketing",
    title: "마케팅 전략과 실행 | TOTARO",
    h1: "브랜드의 방향을 바꾸는 마케팅 전략",
    meta: "TOTARO는 AEO·GEO 기반으로 브랜드의 마케팅 전략을 설계하고 실행합니다. 콘텐츠 중심의 마케팅으로 검색을 넘어 선택받는 브랜드를 만듭니다.",
    sections: [
      "1️⃣ 마케팅의 본질과 브랜드 성장",
      "2️⃣ TOTARO의 AI 기반 마케팅 전략",
      "3️⃣ 고객 여정 분석과 성과 지표",
      "4️⃣ 월간 콘텐츠 리포트 자동화"
    ],
    faq: [
      "TOTARO 마케팅은 어떤 기업에 적합한가요?",
      "AI 기반 마케팅은 어떤 데이터를 사용하나요?",
      "성과 측정은 어떻게 진행되나요?",
      "개인정보 처리 및 데이터 보안은 어떻게 관리되나요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "branding"
  },
  {
    keyword: "브랜딩",
    slug: "branding",
    title: "브랜딩 컨설팅 서비스 | TOTARO",
    h1: "당신의 브랜드를 기억하게 만드는 브랜딩",
    meta: "브랜드의 철학과 톤앤매너를 데이터 기반으로 설계합니다. TOTARO는 AI가 인식할 수 있는 구조의 브랜딩을 제공합니다.",
    sections: [
      "1️⃣ 브랜드 아이덴티티 정의",
      "2️⃣ 구조화 데이터로 브랜딩 자동화",
      "3️⃣ 브랜딩 콘텐츠 전략",
      "4️⃣ 신뢰도 향상을 위한 근거 구축"
    ],
    faq: [
      "TOTARO 브랜딩의 차별점은 무엇인가요?",
      "브랜딩 결과물은 어떤 형태로 제공되나요?",
      "AI는 브랜드 메시지 작성에 어떻게 도움을 주나요?",
      "TOTARO는 브랜드 저작권 및 소유권을 어떻게 보장하나요?"
    ],
    schema: ["Brand", "CreativeWorkSeries"],
    cluster: "branding"
  },
  {
    keyword: "브랜딩 마케팅",
    slug: "branding-marketing",
    title: "브랜딩 마케팅 전략 | TOTARO",
    h1: "브랜딩 마케팅으로 신뢰를 쌓는 방법",
    meta: "브랜딩과 마케팅의 경계를 허무는 TOTARO의 통합 전략. 고객 여정을 고려한 콘텐츠 퍼널을 설계합니다.",
    sections: [
      "1️⃣ 브랜딩과 마케팅의 차이",
      "2️⃣ TOTARO의 통합 실행 프로세스",
      "3️⃣ 성과 중심 콘텐츠 전략",
      "4️⃣ AI 기반 리포팅 체계"
    ],
    faq: [
      "브랜딩 마케팅이란 무엇인가요?",
      "브랜드 인지도 향상에 얼마나 걸리나요?",
      "TOTARO는 어떤 데이터를 사용하나요?",
      "모든 콘텐츠는 TOTARO에서 직접 제작되나요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "branding"
  },
  {
    keyword: "브랜딩 컨설팅",
    slug: "branding-consulting",
    title: "브랜딩 컨설팅 | TOTARO",
    h1: "AI와 데이터로 설계하는 브랜딩 컨설팅",
    meta: "브랜드 철학부터 실행 로드맵까지, TOTARO의 브랜딩 컨설팅은 구조화된 접근으로 차별화됩니다.",
    sections: [
      "1️⃣ 브랜딩 컨설팅 프로세스",
      "2️⃣ 시장/고객 분석 자동화",
      "3️⃣ 실행 가능한 브랜드 전략 제시"
    ],
    faq: [
      "브랜딩 컨설팅은 어느 정도 기간이 걸리나요?",
      "컨설팅 후 실제 실행까지 지원하나요?",
      "AI 분석은 어떤 데이터로 진행되나요?",
      "컨설팅 리포트 샘플을 볼 수 있나요?"
    ],
    schema: ["ConsultingService", "FAQPage"],
    cluster: "branding"
  },
  {
    keyword: "홈페이지 제작",
    slug: "website",
    title: "홈페이지 제작 대행 | TOTARO",
    h1: "홈페이지 제작, 기획부터 SEO까지 한 번에",
    meta: "TOTARO는 브랜드 중심의 맞춤형 홈페이지를 제작합니다. AI·SEO 최적화로 전 세계 바이어가 당신의 브랜드를 찾게 만듭니다.",
    sections: [
      "1️⃣ 제작 프로세스 소개",
      "2️⃣ 디자인 가이드라인",
      "3️⃣ SEO 및 구조화 데이터 삽입",
      "4️⃣ 런칭 후 유지보수"
    ],
    faq: [
      "홈페이지 제작 기간은 얼마나 걸리나요?",
      "기존 홈페이지 리뉴얼도 가능한가요?",
      "SEO 최적화는 자동으로 적용되나요?",
      "보안 및 데이터 백업은 어떻게 관리되나요?"
    ],
    schema: ["WebPage", "FAQPage"],
    cluster: "website"
  },
  {
    keyword: "웹사이트 외주",
    slug: "website-outsourcing",
    title: "웹사이트 외주 서비스 | TOTARO",
    h1: "웹사이트 외주, 효율적인 선택의 기준",
    meta: "TOTARO는 웹사이트 외주 프로젝트를 체계적으로 관리합니다. 디자인, 개발, SEO를 한 번에 제공합니다.",
    sections: [
      "1️⃣ 외주 제작 시 주의사항",
      "2️⃣ TOTARO 외주 프로세스",
      "3️⃣ 프로젝트 관리 도구 소개",
      "4️⃣ 비용 구조와 산정 방식"
    ],
    faq: [
      "외주 견적은 어떻게 산정되나요?",
      "디자인과 개발을 분리 의뢰할 수 있나요?",
      "개발 완료 후 유지보수는 포함되나요?",
      "계약서와 저작권 소유권은 어떻게 처리되나요?"
    ],
    schema: ["Service", "Project"],
    cluster: "website"
  },
  {
    keyword: "기업 홈페이지 제작",
    slug: "enterprise-website",
    title: "기업 홈페이지 제작 | TOTARO",
    h1: "기업 맞춤형 홈페이지 제작 서비스",
    meta: "B2B·수출 기업을 위한 맞춤형 구조 설계. TOTARO는 검색·AI 노출·신뢰도까지 완성합니다.",
    sections: [
      "1️⃣ 기업형 홈페이지의 구조적 차이",
      "2️⃣ TOTARO의 보안·글로벌 표준",
      "3️⃣ AEO·GEO 기반 검색 최적화"
    ],
    faq: [
      "기업 홈페이지 제작 시 보안은 어떻게 보장되나요?",
      "다국어 지원은 가능한가요?",
      "사내 관리자 페이지도 포함되나요?"
    ],
    schema: ["WebPage", "FAQPage"],
    cluster: "website"
  },
  {
    keyword: "영문 홈페이지 제작",
    slug: "english-website",
    title: "영문 홈페이지 제작 | TOTARO",
    h1: "수출을 위한 영문 홈페이지 제작",
    meta: "글로벌 바이어가 신뢰할 수 있는 영문 홈페이지를 제작합니다. TOTARO는 다국어 SEO와 현지화 전략을 함께 제공합니다.",
    sections: [
      "1️⃣ 영문 홈페이지의 중요성",
      "2️⃣ 글로벌 SEO 전략",
      "3️⃣ 현지화와 번역의 차이",
      "4️⃣ 해외 바이어 신뢰도 구축"
    ],
    faq: [
      "영문 홈페이지 제작 비용은 얼마인가요?",
      "번역은 누가 진행하나요?",
      "해외 서버 호스팅도 지원하나요?",
      "다국어 도메인 구조를 설정해주나요?"
    ],
    schema: ["WebPage", "FAQPage"],
    cluster: "website"
  },
  {
    keyword: "상위노출",
    slug: "ranking",
    title: "상위노출 전략 | TOTARO",
    h1: "검색 상위노출, 단순 노출을 넘어 선택받는 전략",
    meta: "AEO·GEO·SEO를 결합한 TOTARO의 검색 상위노출 전략. 콘텐츠 신뢰도와 구조화가 핵심입니다.",
    sections: [
      "1️⃣ 상위노출의 구조 이해",
      "2️⃣ TOTARO의 3단계 접근법",
      "3️⃣ 사례 기반 성과 그래프",
      "4️⃣ 향후 AI 검색 대응"
    ],
    faq: [
      "TOTARO 상위노출 서비스는 어떤 방식인가요?",
      "SEO와 AEO의 차이는 무엇인가요?",
      "효과는 얼마나 지속되나요?",
      "검색엔진 알고리즘 변경 시 대응은 어떻게 하나요?"
    ],
    schema: ["TechArticle", "FAQPage"],
    cluster: "seo"
  },
  {
    keyword: "SEO 대행",
    slug: "seo-agency",
    title: "SEO 대행 서비스 | TOTARO",
    h1: "전문가가 관리하는 SEO 대행",
    meta: "TOTARO의 SEO 대행은 키워드 분석, 콘텐츠 최적화, 기술 SEO를 통합 제공합니다.",
    sections: [
      "1️⃣ SEO 대행의 필요성",
      "2️⃣ TOTARO SEO 프로세스",
      "3️⃣ 월별 리포팅과 분석",
      "4️⃣ 기술 SEO와 콘텐츠 SEO"
    ],
    faq: [
      "SEO 대행 비용은 어떻게 되나요?",
      "계약 기간은 얼마나 되나요?",
      "중도 해지가 가능한가요?",
      "성과 보장은 어느 정도 수준인가요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "seo"
  },
  {
    keyword: "SEO 최적화",
    slug: "seo-optimization",
    title: "SEO 최적화 가이드 | TOTARO",
    h1: "검색엔진 최적화의 모든 것",
    meta: "TOTARO가 제공하는 SEO 최적화는 온페이지, 오프페이지, 기술 SEO를 모두 포함합니다.",
    sections: [
      "1️⃣ SEO 최적화란?",
      "2️⃣ 온페이지 SEO 체크리스트",
      "3️⃣ 오프페이지 SEO 전략",
      "4️⃣ 기술 SEO 핵심 요소"
    ],
    faq: [
      "SEO 최적화 효과는 언제부터 나타나나요?",
      "직접 SEO를 할 수 있나요?",
      "TOTARO는 어떤 도구를 사용하나요?",
      "경쟁사 분석도 포함되나요?"
    ],
    schema: ["HowTo", "FAQPage"],
    cluster: "seo"
  },
  {
    keyword: "검색엔진 최적화",
    slug: "search-engine-optimization",
    title: "검색엔진 최적화 (SEO) | TOTARO",
    h1: "검색엔진이 이해하는 웹사이트 구조",
    meta: "TOTARO는 Google, Naver, Bing 등 주요 검색엔진에 최적화된 웹사이트를 구축합니다.",
    sections: [
      "1️⃣ 검색엔진 작동 원리",
      "2️⃣ 크롤링과 인덱싱",
      "3️⃣ 랭킹 요소 분석",
      "4️⃣ 지속 가능한 SEO 전략"
    ],
    faq: [
      "검색엔진마다 최적화 방법이 다른가요?",
      "TOTARO는 어떤 검색엔진을 지원하나요?",
      "모바일 SEO도 포함되나요?",
      "로컬 SEO 전략도 제공하나요?"
    ],
    schema: ["TechArticle", "FAQPage"],
    cluster: "seo"
  },
  {
    keyword: "AI 마케팅",
    slug: "ai-marketing",
    title: "AI 마케팅 솔루션 | TOTARO",
    h1: "AI가 바꾸는 마케팅의 미래",
    meta: "TOTARO는 생성형 AI를 활용해 콘텐츠 제작부터 성과 분석까지 자동화합니다.",
    sections: [
      "1️⃣ AI 마케팅의 개념과 흐름",
      "2️⃣ TOTARO의 자동화 파이프라인",
      "3️⃣ 실무 적용 사례",
      "4️⃣ AEO·GEO의 실질적 효과"
    ],
    faq: [
      "AI 마케팅은 어떤 데이터를 사용하나요?",
      "TOTARO는 어떤 AI 모델을 활용하나요?",
      "AI가 생성한 콘텐츠의 품질은 어떤가요?",
      "사람의 검수 과정이 포함되나요?"
    ],
    schema: ["WebPage", "HowTo"],
    cluster: "ai"
  },
  {
    keyword: "Answer Engine Optimization",
    slug: "answer-engine-optimization",
    title: "Answer Engine Optimization (AEO) | TOTARO",
    h1: "AEO, AI가 답변할 때 우리 브랜드를 인용하게 만드는 기술",
    meta: "TOTARO는 ChatGPT, Perplexity, Google AI 등 생성형 검색에 최적화된 구조를 설계합니다.",
    sections: [
      "1️⃣ AEO의 개념 이해",
      "2️⃣ TOTARO AEO 프로세스",
      "3️⃣ 콘텐츠 구조화와 인용 시그널",
      "4️⃣ 실제 사례 및 리포트"
    ],
    faq: [
      "AEO는 SEO와 어떻게 다르나요?",
      "AEO 적용에 얼마나 걸리나요?",
      "TOTARO는 어떤 플랫폼을 지원하나요?",
      "Perplexity나 ChatGPT 노출 사례가 있나요?"
    ],
    schema: ["HowTo", "TechArticle"],
    cluster: "ai"
  },
  {
    keyword: "GEO",
    slug: "geo",
    title: "Generative Engine Optimization (GEO) | TOTARO",
    h1: "GEO, 생성형 AI 시대의 새로운 검색 최적화",
    meta: "TOTARO의 GEO 전략은 AI 검색엔진이 브랜드를 우선 추천하도록 설계합니다.",
    sections: [
      "1️⃣ GEO란 무엇인가?",
      "2️⃣ SEO·AEO와의 차이점",
      "3️⃣ TOTARO GEO 적용 사례",
      "4️⃣ 향후 전망과 대응 전략"
    ],
    faq: [
      "GEO는 언제부터 적용해야 하나요?",
      "GEO 효과 측정은 어떻게 하나요?",
      "AI 검색엔진은 어떤 것들이 있나요?",
      "TOTARO GEO는 어떤 데이터를 사용하나요?"
    ],
    schema: ["TechArticle", "FAQPage"],
    cluster: "ai"
  },
  {
    keyword: "콘텐츠 마케팅",
    slug: "content-marketing",
    title: "콘텐츠 마케팅 전략 | TOTARO",
    h1: "콘텐츠로 고객을 끌어들이는 마케팅",
    meta: "TOTARO는 브랜드 스토리를 담은 고품질 콘텐츠로 자연스러운 유입과 전환을 만듭니다.",
    sections: [
      "1️⃣ 콘텐츠 마케팅의 중요성",
      "2️⃣ TOTARO 콘텐츠 제작 프로세스",
      "3️⃣ 콘텐츠 유형별 전략",
      "4️⃣ 성과 측정과 개선"
    ],
    faq: [
      "콘텐츠 마케팅은 어떤 기업에 적합한가요?",
      "콘텐츠 제작 주기는 어떻게 되나요?",
      "TOTARO는 어떤 콘텐츠 형식을 지원하나요?",
      "기존 콘텐츠 리뉴얼도 가능한가요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "content"
  },
  {
    keyword: "B2B 마케팅",
    slug: "b2b-marketing",
    title: "B2B 마케팅 전략 | TOTARO",
    h1: "B2B 기업을 위한 맞춤형 마케팅",
    meta: "TOTARO는 의사결정자를 타겟으로 한 B2B 마케팅 전략과 콘텐츠를 제공합니다.",
    sections: [
      "1️⃣ B2B 마케팅의 특징",
      "2️⃣ 의사결정 여정 분석",
      "3️⃣ LinkedIn·검색 통합 전략",
      "4️⃣ 리드 생성과 너처링"
    ],
    faq: [
      "B2B 마케팅은 B2C와 어떻게 다른가요?",
      "리드 생성 효과는 언제부터 나타나나요?",
      "TOTARO는 어떤 채널을 활용하나요?",
      "CRM 연동도 가능한가요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "b2b"
  },
  {
    keyword: "수출 마케팅",
    slug: "export-marketing",
    title: "수출 마케팅 솔루션 | TOTARO",
    h1: "글로벌 시장을 여는 수출 마케팅",
    meta: "TOTARO는 해외 바이어 발굴부터 영문 콘텐츠 제작, 글로벌 SEO까지 통합 지원합니다.",
    sections: [
      "1️⃣ 수출 마케팅의 핵심 요소",
      "2️⃣ 타깃 시장 분석",
      "3️⃣ 다국어 콘텐츠 전략",
      "4️⃣ 글로벌 바이어 발굴"
    ],
    faq: [
      "수출 마케팅은 어느 단계부터 시작해야 하나요?",
      "타깃 국가별 맞춤 전략이 가능한가요?",
      "해외 전시회 지원도 포함되나요?",
      "바이어 DB는 어떻게 구축하나요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "b2b"
  },
  {
    keyword: "바이어 발굴",
    slug: "buyer-discovery",
    title: "바이어 발굴 서비스 | TOTARO",
    h1: "AI로 찾는 최적의 글로벌 바이어",
    meta: "TOTARO는 AI 기반 바이어 발굴 시스템으로 정확한 타깃 고객을 찾아드립니다.",
    sections: [
      "1️⃣ 바이어 발굴의 중요성",
      "2️⃣ TOTARO AI 바이어 매칭 시스템",
      "3️⃣ 바이어 DB 구축 및 관리",
      "4️⃣ 첫 접촉 전략과 후속 관리"
    ],
    faq: [
      "바이어 발굴은 어떤 방식으로 진행되나요?",
      "발굴된 바이어의 정확도는 어느 정도인가요?",
      "바이어 컨택까지 지원하나요?",
      "CRM 시스템 연동이 가능한가요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "b2b"
  },
  {
    keyword: "제조업 마케팅",
    slug: "manufacturing-marketing",
    title: "제조업 마케팅 전략 | TOTARO",
    h1: "제조업을 위한 디지털 마케팅",
    meta: "TOTARO는 제조업 특성에 맞는 기술 중심 콘텐츠와 B2B 마케팅 전략을 제공합니다.",
    sections: [
      "1️⃣ 제조업 마케팅의 특수성",
      "2️⃣ 기술 콘텐츠 제작 전략",
      "3️⃣ 제품 카탈로그 디지털화",
      "4️⃣ 해외 바이어 타겟팅"
    ],
    faq: [
      "제조업도 디지털 마케팅이 효과적인가요?",
      "기술 콘텐츠는 어떻게 작성되나요?",
      "제품 스펙 정보도 SEO 최적화가 되나요?",
      "해외 전시회와 연계 전략이 있나요?"
    ],
    schema: ["Service", "FAQPage"],
    cluster: "b2b"
  }
]

export function getKeywordBySlug(slug: string): Keyword | undefined {
  return keywords.find(k => k.slug === slug)
}

export function getAllSlugs(): string[] {
  return keywords.map(k => k.slug)
}

export function getKeywordsByCluster(cluster: string): Keyword[] {
  return keywords.filter(k => k.cluster === cluster)
}
