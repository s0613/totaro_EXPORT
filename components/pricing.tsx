import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "AI 팀 구독 (Standard)",
    price: { amount: 2600000, currency: "KRW", period: "월" },
    highlighted: true,
    features: ["AEO·GEO·SEO 웹빌더", "제품 콘텐츠 30건/월", "바이어 발굴 & CRM 자동화", "월간 성과 리포트"],
    cta: { label: "도입 문의", href: "#contact" },
  },
  {
    name: "콘텐츠 확장 옵션",
    price: { amount: 1000000, currency: "KRW", period: "월", type: "add-on" },
    highlighted: false,
    features: ["다국어 영상/이미지 고급 제작", "유튜브/링크드인 운영 보조", "A/B 실험 및 추천 강화"],
    cta: { label: "상담 예약", href: "#contact" },
  },
  {
    name: "SaaS (2026 예정)",
    price: { amount: 1500000, currency: "KRW", period: "월" },
    highlighted: false,
    features: ["TOTARO Studio 대시보드", "자동 최적화 & 리포트", "팀 구독 하이브리드 선택"],
    cta: null,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <p className="text-xs sm:text-sm md:text-base font-semibold text-primary uppercase tracking-wide">요금제</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              한 번의 구독으로 전 과정을 대행합니다
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">*VAT 별도 / 파일럿 기간 특별 조건 적용 가능</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`p-8 space-y-6 relative ${
                  plan.highlighted ? "border-primary shadow-lg ring-2 ring-primary/20" : ""
                }`}
              >
                {plan.highlighted && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">추천</Badge>}
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                      ₩{(plan.price.amount / 10000).toFixed(0)}만
                    </span>
                    <span className="text-sm sm:text-base text-muted-foreground">/ {plan.price.period}</span>
                  </div>
                  {plan.price.type === "add-on" && <p className="text-xs sm:text-sm text-muted-foreground">(추가 옵션)</p>}
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm md:text-base text-foreground">
                      <span className="text-primary mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.cta && (
                  <Button asChild variant={plan.highlighted ? "default" : "outline"} className="w-full">
                    <a href={plan.cta.href}>{plan.cta.label}</a>
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
