import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "업데이트 로그 | TOTARO",
  description: "TOTARO 서비스의 최신 업데이트 및 개선 사항을 확인하세요.",
}

const updates = [
  {
    version: "1.3.0",
    date: "2025-11-06",
    category: "Major Update",
    items: [
      {
        type: "feature",
        title: "20개 SEO 전용 페이지 추가",
        description: "마케팅, 브랜딩, 웹사이트, SEO, AI 최적화 관련 전문 페이지 생성. JSON 기반 자동 생성 시스템 구축으로 향후 확장성 확보."
      },
      {
        type: "feature",
        title: "구글 검색 최적화 완료",
        description: "Sitemap, Robots.txt, Schema.org JSON-LD, Breadcrumb, 내부 링크 구조, Open Graph 등 완전한 SEO 최적화 적용."
      },
      {
        type: "feature",
        title: "AI 최적화 웹빌딩 서비스 섹션 추가",
        description: "홈페이지에 12개 서비스 카드 그리드 추가. 브랜딩, 웹사이트, SEO, AI 최적화 카테고리별 분류."
      },
      {
        type: "improvement",
        title: "내부 링크 시스템 구축",
        description: "모든 SEO 페이지에 Breadcrumb, 목차, 관련 페이지 섹션 자동 생성. Footer에 주요 서비스 링크 추가."
      },
    ]
  },
  {
    version: "1.2.0",
    date: "2025-11-05",
    category: "Content Enhancement",
    items: [
      {
        type: "feature",
        title: "팀원 프로필 상세 정보 추가",
        description: "각 팀원의 학력, 경력 연수, 전문 자격증 정보 추가. Person JSON-LD 스키마로 구조화."
      },
      {
        type: "feature",
        title: "편집 가이드라인 페이지 생성",
        description: "/editorial 페이지 추가. 콘텐츠 편집 원칙, 정보 검증 프로세스, 출처 표기 기준 등 8개 섹션 구성."
      },
      {
        type: "improvement",
        title: "Footer 링크 수정",
        description: "개인정보처리방침, 이용약관 페이지로 실제 연결. 더미 링크(#) 제거."
      },
    ]
  },
  {
    version: "1.1.0",
    date: "2025-11-04",
    category: "Trust & Policy",
    items: [
      {
        type: "feature",
        title: "신뢰 신호 페이지 추가",
        description: "개인정보처리방침(/privacy), 이용약관(/terms) 페이지 생성. 법적 요구사항 충족."
      },
      {
        type: "feature",
        title: "Organization JSON-LD 보강",
        description: "회사 로고, 연락처(ContactPoint), 주소 정보를 Organization 스키마에 추가."
      },
      {
        type: "improvement",
        title: "WebPage 메타데이터 추가",
        description: "모든 페이지에 datePublished, dateModified 필드 추가로 콘텐츠 최신성 표시."
      },
    ]
  },
  {
    version: "1.0.0",
    date: "2025-11-01",
    category: "Initial Release",
    items: [
      {
        type: "feature",
        title: "AEO·GEO·SEO 최적화 시스템",
        description: "sitemap.xml, robots.txt, llms.txt 자동 생성. AI 검색엔진 최적화 적용."
      },
      {
        type: "feature",
        title: "핵심 서비스 페이지",
        description: "Hero, Features, Team, How It Works, Pricing, FAQ, Contact Form 섹션 구성."
      },
      {
        type: "feature",
        title: "브랜드 갤러리 & 비교 시스템",
        description: "AEO, GEO, SEO 전후 비교 인터랙티브 컴포넌트. 브랜드 채팅 섹션 추가."
      },
      {
        type: "feature",
        title: "팀 구독 서비스 모델",
        description: "베이직, 프로페셔널, 엔터프라이즈 3가지 요금제 구성. 월 구독 기반 팀 서비스."
      },
    ]
  },
]

const typeColors = {
  feature: "bg-green-100 text-green-800 border-green-200",
  improvement: "bg-blue-100 text-blue-800 border-blue-200",
  fix: "bg-orange-100 text-orange-800 border-orange-200",
  security: "bg-red-100 text-red-800 border-red-200",
}

const typeLabels = {
  feature: "신규",
  improvement: "개선",
  fix: "수정",
  security: "보안",
}

export default function ChangelogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            {/* Header */}
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                업데이트 로그
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                TOTARO 서비스의 최신 업데이트 및 개선 사항을 확인하세요.
                모든 변경사항은 투명하게 공개됩니다.
              </p>
            </header>

            {/* Updates Timeline */}
            <div className="space-y-12">
              {updates.map((update, updateIndex) => (
                <article key={update.version} className="relative">
                  {/* Timeline Line */}
                  {updateIndex !== updates.length - 1 && (
                    <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-border" />
                  )}

                  {/* Update Card */}
                  <div className="space-y-4">
                    {/* Version Header */}
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg z-10">
                        v{update.version}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="text-2xl font-bold text-foreground">
                            {update.category}
                          </h2>
                          <span className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground">
                            {update.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="ml-20 space-y-4">
                      {update.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="p-6 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium border ${
                                typeColors[item.type as keyof typeof typeColors]
                              }`}
                            >
                              {typeLabels[item.type as keyof typeof typeLabels]}
                            </span>
                            <div className="flex-1 space-y-2">
                              <h3 className="font-semibold text-foreground">
                                {item.title}
                              </h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Subscribe Section */}
            <div className="mt-12 p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-2xl border border-primary/20">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold text-foreground">
                  업데이트 소식 받기
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  TOTARO의 최신 업데이트와 새로운 기능을 가장 먼저 만나보세요.
                </p>
                <a
                  href="/#contact"
                  className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  뉴스레터 구독
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
