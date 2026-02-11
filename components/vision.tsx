import { Card } from "@/components/ui/card"

const timeline = [
  { year: "2025", goal: "시범운영 3팀 완료, Studio MVP 런칭" },
  { year: "2026", goal: "구독기업 100개 확보, Ax 자동화 시스템 개발" },
  { year: "2028", goal: "TOTARO Ax 완성 및 일본·동남아 진출" },
]

export function Vision() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">비전과 로드맵</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              2028년, TOTARO Ax – 완전 자동화형 AI 수출 플랫폼
            </h2>
          </div>

          <div className="space-y-6">
            {timeline.map((item, index) => (
              <Card key={index} className="p-6 flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{item.year}</span>
                </div>
                <div className="flex-1 pt-4">
                  <p className="text-lg text-foreground leading-relaxed">{item.goal}</p>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-accent-surface border-accent/20">
            <p className="text-lg text-center text-foreground leading-relaxed">
              TOTARO는 AI가 콘텐츠를 만들고 바이어에 응답하며 데이터를 분석하는 'AI 수출 생태계'를 목표로 합니다.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
