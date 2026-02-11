import Link from "next/link"

const services = [
  {
    name: "브랜드 전략 수립",
    slug: "branding",
    icon: "🎯",
    desc: "브랜드 아이덴티티부터 메시지 전략까지"
  },
  {
    name: "마케팅 플랜",
    slug: "marketing",
    icon: "📊",
    desc: "타겟 고객 분석 및 콘텐츠 전략 설계"
  },
  {
    name: "웹사이트 제작",
    slug: "website",
    icon: "💻",
    desc: "반응형 디자인 + 개발 + 배포"
  },
  {
    name: "SEO 최적화",
    slug: "seo-optimization",
    icon: "🔍",
    desc: "구글 검색 상위노출 + 구조화 데이터"
  },
  {
    name: "AEO/GEO 적용",
    slug: "aeo",
    icon: "⚙️",
    desc: "ChatGPT, Perplexity AI 검색 최적화"
  },
  {
    name: "콘텐츠 제작",
    slug: "branding-marketing",
    icon: "✍️",
    desc: "블로그, 랜딩페이지, 소셜미디어 콘텐츠"
  },
  {
    name: "성과 분석",
    slug: "ai-marketing",
    icon: "📈",
    desc: "Google Analytics 연동 및 월간 리포트"
  },
  {
    name: "운영 지원",
    slug: "website-outsourcing",
    icon: "🛠️",
    desc: "유지보수, 업데이트, 기술 지원"
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            한 달 안에 받아볼 수 있는 서비스
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            한번에 받아 볼 수 있는 서비스
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/${service.slug}`}
              className="relative p-6 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all group overflow-hidden"
            >
              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Hover Arrow */}
              <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">자세히 보기</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Timeline Visual */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-2xl border border-primary/20">
            <div className="text-center space-y-6">
              <h3 className="text-xl font-bold text-foreground">
                작업 프로세스
              </h3>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                    1
                  </div>
                  <p className="text-sm font-medium text-foreground">브랜드 전략</p>
                  <p className="text-xs text-muted-foreground">아이덴티티 수립</p>
                </div>
                <div className="hidden md:block text-2xl text-primary">→</div>
                <div className="flex-1">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                    2
                  </div>
                  <p className="text-sm font-medium text-foreground">웹사이트 제작</p>
                  <p className="text-xs text-muted-foreground">디자인 + 개발</p>
                </div>
                <div className="hidden md:block text-2xl text-primary">→</div>
                <div className="flex-1">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                    3
                  </div>
                  <p className="text-sm font-medium text-foreground">SEO 최적화</p>
                  <p className="text-xs text-muted-foreground">검색엔진 등록</p>
                </div>
                <div className="hidden md:block text-2xl text-primary">→</div>
                <div className="flex-1">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                    4
                  </div>
                  <p className="text-sm font-medium text-foreground">AI 최적화</p>
                  <p className="text-xs text-muted-foreground">AEO + GEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/#contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            무료 상담 신청하기
          </Link>
        </div>
      </div>
    </section>
  )
}
