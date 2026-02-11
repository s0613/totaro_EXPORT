"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Globe, Megaphone, Bot, Palette } from "lucide-react"

const businessFields = [
  {
    id: "webbuilder",
    name: "웹빌더",
    icon: Globe,
    title: "AI 웹빌더",
    subtitle: "데이터로 설계하고, 신뢰로 만듭니다.",
    description: "TOTARO의 AI 웹빌더는 산업별 키워드와 시장 데이터를 분석해 AI 코더 송승주가 직접 설계하는 구매유도형 웹사이트 빌더입니다.",
    features: [
      "AI 코더 / 창업가 송승주 — Next.js·Spring Boot·AWS 기반 풀스택 개발자",
      "예비창업패키지·정부지원사업 선정 — 딥테크·AI 분야에서 기술력 검증 및 수상 다수",
      "Trynic — 패션 AI 영상 생성 플랫폼 (창업경진대회 최우수상 · 기업가정신재단상)",
      "Totaload — 중고차 수출 인증 SaaS (한국 중고차 수출 해커톤 대상)",
      "MediVu — 의료 AI 판독 솔루션(기획) — 병원 연동·개인정보 보호 문제를 AI로 해결",
      "기술로 브랜드를 설계합니다. AI를 비즈니스 전략의 언어로 번역합니다."
    ]
  },
  {
    id: "marketing",
    name: "마케팅",
    icon: Megaphone,
    title: "AI 마케팅 자동화",
    subtitle: "개인화된 마케팅으로 고객 전환율 극대화",
    description: "TOTARO의 AI 마케팅 솔루션은 수출 제조기업의 특성을 분석하여 맞춤형 마케팅 전략을 자동으로 수립합니다. 바이어의 구매 패턴과 시장 트렌드를 실시간으로 분석하여 최적의 마케팅 채널과 콘텐츠를 제안합니다. 다국어 마케팅 콘텐츠 자동 생성부터 SNS 운영, 이메일 캠페인까지 모든 마케팅 활동을 통합 관리하여 효율성을 극대화합니다.",
    features: ["바이어 행동 패턴 분석", "다국어 마케팅 콘텐츠 자동 생성", "SNS 및 이메일 캠페인 자동화", "시장 트렌드 실시간 분석", "바이어 세그멘테이션 및 타겟팅", "마케팅 ROI 실시간 추적"]
  },
  {
    id: "ai",
    name: "AI",
    icon: Bot,
    title: "AI 솔루션",
    subtitle: "비즈니스 맞춤형 AI 서비스 구축",
    description: "TOTARO의 AI 솔루션은 제조업 특화 데이터를 학습하여 기업의 업무 프로세스를 혁신적으로 개선합니다. 제품 사양서 자동 번역, 바이어 문의 자동 분류 및 응답, 수요 예측 모델링 등 다양한 AI 기술을 활용합니다. 특히 수출 제조기업의 복잡한 업무 프로세스를 이해하여 맞춤형 자동화 시스템을 구축하여 업무 효율성을 극대화합니다.",
    features: ["제품 사양서 자동 번역", "바이어 문의 자동 분류 및 응답", "수요 예측 및 재고 관리", "품질 검사 자동화", "바이어 매칭 알고리즘", "업무 프로세스 최적화"]
  },
  {
    id: "design",
    name: "디자인",
    icon: Palette,
    title: "AI 디자인 스튜디오",
    subtitle: "브랜드 아이덴티티에 맞는 디자인 자동 생성",
    description: "TOTARO의 AI 디자인 스튜디오는 수출 제조기업의 브랜드 가이드라인을 학습하여 글로벌 시장에 어필할 수 있는 디자인을 자동으로 생성합니다. 제품 카탈로그, 브로셔, 웹사이트 UI/UX부터 바이어 프레젠테이션 자료까지 모든 디자인 요소를 일관성 있게 제작합니다. 각 국가별 디자인 트렌드와 문화적 특성을 반영하여 현지화된 디자인을 제공하여 글로벌 바이어의 관심을 끌 수 있습니다.",
    features: ["브랜드 아이덴티티 자동 생성", "제품 카탈로그 및 브로셔 제작", "웹사이트 UI/UX 디자인", "바이어 프레젠테이션 자료 제작", "국가별 디자인 트렌드 분석", "다국어 디자인 현지화"]
  }
]

export function Features() {
  const [selectedField, setSelectedField] = useState("webbuilder")

  const currentField = businessFields.find(field => field.id === selectedField)

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="space-y-12">
          {/* 헤더 섹션 */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground">
              혼자 하지 마세요. 당신의 브랜드엔 팀이 필요합니다.
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground">
              TOTARO Boosters — 브랜드를 함께 키우는 전담 팀을 구독하세요.
            </p>
          </div>

          {/* 메인 콘텐츠 영역 */}
          <div className="grid lg:grid-cols-12 gap-8">
            {/* 왼쪽 네비게이션 */}
            <div className="lg:col-span-3 flex flex-col space-y-3">
              {businessFields.map((field) => {
                const Icon = field.icon
                const isSelected = selectedField === field.id
                
                return (
                  <Button
                    key={field.id}
                    variant={isSelected ? "default" : "outline"}
                    className="w-auto px-1.5 py-6 justify-start"
                    onClick={() => setSelectedField(field.id)}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    <span className="text-xs sm:text-sm md:text-base font-medium">{field.name}</span>
                  </Button>
                )
              })}
            </div>

            {/* 오른쪽 상세 내용 */}
            <div className="lg:col-span-9">
              {currentField && (
                <Card className="p-8 bg-muted/30 border-border">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                        {currentField.title}
                      </h3>
                      <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-foreground">
                        {currentField.subtitle}
                      </p>
                    </div>
                    
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
                      {currentField.description}
                    </p>

                    <div className="space-y-3">
                      {currentField.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <span className="text-primary mt-1">✓</span>
                          <span className="text-xs sm:text-sm md:text-base text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
