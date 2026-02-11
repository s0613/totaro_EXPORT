"use client"

import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "TOTARO는 어떤 서비스인가요?",
    answer: "TOTARO는 수출 제조기업을 위한 AI 전문팀 구독 서비스입니다. AEO·GEO·SEO 최적화 웹빌더, AI 콘텐츠 제작, 바이어 발굴과 CRM 자동화를 한 번에 제공하여 해외 진출을 위한 모든 과정을 대행합니다."
  },
  {
    question: "AI 팀 구독 서비스는 어떻게 작동하나요?",
    answer: "월 260만원의 구독료로 전문 AI 팀이 귀하의 수출 마케팅을 전담합니다. 웹사이트 구축부터 콘텐츠 제작, 바이어 발굴, CRM 관리까지 모든 과정을 AI 기술로 자동화하여 효율성을 극대화합니다."
  },
  {
    question: "웹빌더는 어떤 기능을 제공하나요?",
    answer: "드래그 앤 드롭 인터페이스로 쉽게 웹사이트를 구축할 수 있으며, 다국어 자동 번역, 제품 카탈로그 자동 생성, AEO·GEO·SEO 최적화, 바이어 문의 폼 자동 연동, 실시간 성과 분석 대시보드 등 수출에 특화된 기능들을 제공합니다."
  },
  {
    question: "AI 콘텐츠 제작은 어떤 것들을 포함하나요?",
    answer: "제품 사양서, 마케팅 자료, 브로셔, 영상 콘텐츠 등을 AI가 자동으로 제작합니다. 다국어 지원과 현지화를 통해 각 국가별 바이어에게 맞춤형 콘텐츠를 제공하며, 월 30건의 콘텐츠를 기본으로 제공합니다."
  },
  {
    question: "바이어 발굴과 CRM 자동화는 어떻게 이루어지나요?",
    answer: "AI가 시장 트렌드를 분석하여 잠재 바이어를 발굴하고, 바이어 행동 패턴을 분석하여 맞춤형 마케팅을 진행합니다. CRM 시스템을 통해 바이어와의 모든 상호작용을 자동으로 관리하고 추적합니다."
  },
  {
    question: "서비스 도입 기간은 얼마나 걸리나요?",
    answer: "초기 설정 및 웹사이트 구축은 2-3주 정도 소요되며, 이후 정기적인 콘텐츠 제작과 바이어 발굴 활동이 시작됩니다. 첫 달부터 성과를 확인할 수 있으며, 월간 성과 리포트를 통해 진행 상황을 모니터링할 수 있습니다."
  },
  {
    question: "기존 웹사이트가 있어도 이용할 수 있나요?",
    answer: "네, 가능합니다. 기존 웹사이트를 TOTARO의 AI 웹빌더로 마이그레이션하거나, 기존 사이트에 AI 기능을 추가할 수 있습니다. 또한 기존 사이트와 연동하여 바이어 발굴 및 CRM 기능을 활용할 수도 있습니다."
  },
  {
    question: "다른 언어로 서비스를 받을 수 있나요?",
    answer: "현재 한국어를 기본으로 제공하며, 다국어 콘텐츠 제작과 현지화 서비스를 통해 영어, 중국어, 일본어, 스페인어 등 주요 수출 대상국 언어로 서비스를 제공합니다."
  },
  {
    question: "성과 측정은 어떻게 이루어지나요?",
    answer: "월간 성과 리포트를 통해 웹사이트 트래픽, 바이어 문의 수, 콘텐츠 성과, 마케팅 ROI 등 주요 지표를 분석하여 제공합니다. 실시간 대시보드를 통해 언제든지 현재 성과를 확인할 수 있습니다."
  },
  {
    question: "계약 기간과 해지 조건은 어떻게 되나요?",
    answer: "최소 계약 기간은 3개월이며, 월 단위로 해지 가능합니다. 해지 시 30일 전 사전 통보를 원칙으로 하며, 진행 중인 프로젝트는 완료 후 정상적으로 인수인계됩니다."
  },
  {
    question: "추가 비용이 발생하나요?",
    answer: "기본 구독료(월 260만원) 외에는 별도 비용이 없습니다. 다만 콘텐츠 확장 옵션(월 100만원)을 선택하시면 더 많은 고급 콘텐츠와 마케팅 서비스를 받으실 수 있습니다."
  },
  {
    question: "지원이 필요한 경우 어떻게 연락하나요?",
    answer: "전용 고객 지원팀이 24시간 대기하고 있으며, 이메일, 전화, 온라인 채팅을 통해 언제든지 문의하실 수 있습니다. 또한 월 1회 정기 미팅을 통해 서비스 개선사항을 논의합니다."
  }
]

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    )
  }

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">자주 묻는 질문</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              궁금한 점이 있으시다면
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              TOTARO 서비스에 대한 자주 묻는 질문들을 모았습니다. 
              더 자세한 문의사항이 있으시면 언제든 연락해 주세요.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden bg-card"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold text-foreground pr-4">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "h-5 w-5 text-muted-foreground transition-transform duration-200 flex-shrink-0",
                      openItems.includes(index) && "rotate-180"
                    )}
                  />
                </button>
                {openItems.includes(index) && (
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <p className="text-muted-foreground mb-4">
              더 궁금한 점이 있으시나요?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              문의하기
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
