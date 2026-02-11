"use client"

import { useState } from "react"

const testimonials = [
  {
    id: 1,
    name: "김지훈",
    position: "스타트업 대표",
    company: "테크스타트업 A사",
    image: "👨‍💼",
    rating: 5,
    text: "TOTARO 팀 구독 서비스를 이용한 후 우리 브랜드의 온라인 노출이 3배 이상 증가했습니다. 특히 ChatGPT와 Perplexity에서 우리 서비스가 정확하게 소개되는 것을 보고 놀랐습니다.",
    results: ["검색 노출 300% 증가", "AI 검색엔진 답변 노출", "월 문의 200% 증가"],
    date: "2024-10"
  },
  {
    id: 2,
    name: "이서연",
    position: "마케팅 팀장",
    company: "중소 제조기업 B사",
    image: "👩‍💼",
    rating: 5,
    text: "전문 마케팅 팀을 고용하는 것보다 비용 효율적이면서도 더 좋은 결과를 얻었습니다. SEO부터 콘텐츠 제작까지 모두 맡길 수 있어서 업무 부담이 크게 줄었습니다.",
    results: ["마케팅 비용 40% 절감", "SEO 순위 1페이지 진입", "팀 업무 효율 향상"],
    date: "2024-09"
  },
  {
    id: 3,
    name: "박준호",
    position: "서비스 기획자",
    company: "IT 서비스 C사",
    image: "👨‍💻",
    rating: 5,
    text: "웹사이트 제작부터 운영까지 한 팀이 일관성있게 진행해주니 커뮤니케이션 비용이 거의 없었습니다. 월간 리포트도 명확해서 성과를 한눈에 볼 수 있었습니다.",
    results: ["프로젝트 일정 준수", "커뮤니케이션 비용 감소", "명확한 성과 리포팅"],
    date: "2024-11"
  },
  {
    id: 4,
    name: "최민지",
    position: "대표이사",
    company: "디자인 스튜디오 D사",
    image: "👩‍🎨",
    rating: 5,
    text: "AEO 최적화를 통해 AI 검색엔진에서 우리 포트폴리오가 정확하게 추천되기 시작했습니다. 덕분에 고품질 프로젝트 문의가 이전보다 2배 이상 늘었습니다.",
    results: ["프로젝트 문의 2배 증가", "AI 검색 노출 달성", "브랜드 인지도 상승"],
    date: "2024-10"
  },
]

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            고객 성공 사례
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            TOTARO와 함께 성장한 기업들의 실제 경험을 확인하세요
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="bg-background rounded-2xl p-8 md:p-12 border border-border shadow-lg">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Profile */}
              <div className="flex-shrink-0 text-center md:text-left">
                <div className="text-6xl mb-4 mx-auto md:mx-0 w-20 h-20 flex items-center justify-center bg-primary/10 rounded-full">
                  {testimonials[activeIndex].image}
                </div>
                <h3 className="font-bold text-lg text-foreground">
                  {testimonials[activeIndex].name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].position}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].company}
                </p>
                {/* Rating */}
                <div className="flex justify-center md:justify-start gap-1 mt-2">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                    <span key={i} className="text-yellow-500">★</span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-6">
                <p className="text-lg text-foreground leading-relaxed">
                  "{testimonials[activeIndex].text}"
                </p>

                {/* Results */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">주요 성과</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {testimonials[activeIndex].results.map((result, index) => (
                      <div
                        key={index}
                        className="px-4 py-3 bg-primary/10 rounded-lg border border-primary/20 text-center"
                      >
                        <p className="text-sm font-medium text-foreground">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date */}
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].date} 서비스 이용
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center gap-4 mb-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeIndex
                  ? "bg-primary w-8"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`후기 ${index + 1}번으로 이동`}
            />
          ))}
        </div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveIndex(index)}
              className={`p-6 rounded-lg border transition-all text-left ${
                index === activeIndex
                  ? "bg-primary/10 border-primary shadow-md"
                  : "bg-background border-border hover:border-primary/50"
              }`}
            >
              <div className="text-3xl mb-3">{testimonial.image}</div>
              <h4 className="font-semibold text-foreground mb-1">
                {testimonial.name}
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                {testimonial.company}
              </p>
              <p className="text-sm text-muted-foreground line-clamp-3">
                "{testimonial.text}"
              </p>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            당신도 TOTARO와 함께 성장하세요
          </p>
          <a
            href="/#contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            무료 상담 신청
          </a>
        </div>
      </div>
    </section>
  )
}
