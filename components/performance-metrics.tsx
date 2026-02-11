"use client"

import { useState } from "react"

const metrics = [
  {
    category: "검색 성과",
    data: [
      { label: "평균 검색 순위 상승", value: "7.2단계", change: "+250%", description: "주요 키워드 기준" },
      { label: "AI 검색엔진 노출", value: "95%", change: "+95%", description: "ChatGPT, Perplexity 등" },
      { label: "오가닉 트래픽 증가", value: "평균 180%", change: "+180%", description: "3개월 평균" },
    ]
  },
  {
    category: "비즈니스 성과",
    data: [
      { label: "문의 전환율", value: "평균 3.2배", change: "+220%", description: "서비스 이용 후" },
      { label: "프로젝트 성공률", value: "98%", change: "유지", description: "고객 만족도 기준" },
      { label: "평균 ROI", value: "385%", change: "+285%", description: "6개월 기준" },
    ]
  },
  {
    category: "기술 성과",
    data: [
      { label: "페이지 로딩 속도", value: "0.8초", change: "-65%", description: "모바일 기준" },
      { label: "Core Web Vitals", value: "100점", change: "+35점", description: "Google 평가" },
      { label: "SEO 점수", value: "평균 92점", change: "+42점", description: "Lighthouse 기준" },
    ]
  },
  {
    category: "운영 효율",
    data: [
      { label: "마케팅 비용 절감", value: "평균 45%", change: "-45%", description: "전담팀 대비" },
      { label: "프로젝트 일정 준수", value: "96%", change: "+26%", description: "외주 대비" },
      { label: "커뮤니케이션 시간", value: "70% 감소", change: "-70%", description: "월 평균" },
    ]
  },
]

const caseStudies = [
  {
    company: "스타트업 A사",
    industry: "IT 서비스",
    challenge: "신규 브랜드 인지도 제로 상태",
    solution: "AEO·GEO·SEO 통합 최적화",
    results: [
      "3개월만에 구글 1페이지 진입",
      "AI 검색엔진 정확도 100% 달성",
      "월 문의 0→50건 증가"
    ],
    period: "3개월"
  },
  {
    company: "제조기업 B사",
    industry: "제조/수출",
    challenge: "글로벌 바이어 유입 부족",
    solution: "다국어 SEO + B2B 마케팅",
    results: [
      "해외 유입 500% 증가",
      "영문 키워드 상위 10위권",
      "수출 문의 월 30건 달성"
    ],
    period: "6개월"
  },
]

export function PerformanceMetrics() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            검증된 성과
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            데이터로 입증된 TOTARO의 실제 성과를 확인하세요
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {metrics.map((metric, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                index === activeCategory
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {metric.category}
            </button>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {metrics[activeCategory].data.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-muted/50 to-background rounded-2xl border border-border hover:border-primary/50 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.change.startsWith("+")
                        ? "bg-green-100 text-green-700"
                        : item.change.startsWith("-") && item.label.includes("절감")
                        ? "bg-green-100 text-green-700"
                        : item.change.startsWith("-")
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.change}
                  </span>
                </div>
                <div className="text-4xl font-bold text-primary">
                  {item.value}
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="max-w-6xl mx-auto space-y-8">
          <h3 className="text-2xl font-bold text-center mb-8">실제 사례</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="p-8 bg-muted/30 rounded-2xl border border-border"
              >
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-2">
                        {study.company}
                      </h4>
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                        {study.industry}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {study.period}
                    </span>
                  </div>

                  {/* Challenge */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2">과제</h5>
                    <p className="text-sm text-muted-foreground">{study.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2">솔루션</h5>
                    <p className="text-sm text-muted-foreground">{study.solution}</p>
                  </div>

                  {/* Results */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-3">성과</h5>
                    <ul className="space-y-2">
                      {study.results.map((result, resultIndex) => (
                        <li
                          key={resultIndex}
                          className="flex items-start gap-2 text-sm"
                        >
                          <span className="text-green-500 flex-shrink-0">✓</span>
                          <span className="text-foreground">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Notice */}
        <div className="mt-16 p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-2xl border border-primary/20 max-w-4xl mx-auto">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold text-foreground">
              투명한 성과 측정
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              모든 성과 지표는 Google Analytics, Search Console, 그리고 제3자 검증 툴을 통해 측정됩니다.
              <br />
              월간 리포트로 실시간 성과를 확인하실 수 있습니다.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <span className="px-4 py-2 bg-background border border-border rounded-lg text-sm">
                Google Analytics 4
              </span>
              <span className="px-4 py-2 bg-background border border-border rounded-lg text-sm">
                Search Console
              </span>
              <span className="px-4 py-2 bg-background border border-border rounded-lg text-sm">
                Lighthouse
              </span>
              <span className="px-4 py-2 bg-background border border-border rounded-lg text-sm">
                Schema Validator
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
