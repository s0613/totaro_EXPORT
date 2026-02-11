"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Search } from "lucide-react"

const chatExamples = [
  {
    id: "aeo",
    title: "AEO (Answer Engine Optimization)",
    description: "AI가 답변할 때 우리 제품이 정확히 설명되도록",
    hasBeforeAfter: true,
    before: [
      {
        role: "user",
        text: "이 제품의 인증이랑 최소 주문 수량(MOQ)을 알려주세요.",
      },
      {
        role: "ai",
        text: "죄송합니다. 해당 제품의 정보를 찾을 수 없습니다.\n자세한 내용은 영업팀에 문의해주세요.",
      },
    ],
    after: [
      {
        role: "user",
        text: "이 제품의 인증이랑 최소 주문 수량(MOQ)을 알려주세요.",
      },
      {
        role: "totaro",
        text: "이 제품은 HACCP 및 ISO 22000 인증을 보유하고 있습니다.\n최소 주문 수량(MOQ)은 1,000개, 평균 리드타임은 14일입니다.\n현재 유럽과 중동 지역으로 수출이 가능합니다.",
      },
    ],
    dialogue: [
      {
        role: "user",
        text: "ChatGPT야, 우리 제품을 해외 바이어가 물어봤을 때 정확히 설명할 수 있을까?",
      },
      {
        role: "ai",
        text: "TOTARO가 만든 웹 데이터에는 제품 스펙, 인증, MOQ 정보가 구조화되어 있어요. 그래서 AI가 바로 답변할 수 있습니다.",
      },
    ],
  },
  {
    id: "geo",
    title: "GEO (Generative Engine Optimization)",
    description: "생성형 AI 검색에서 우리 브랜드가 노출되도록",
    hasBeforeAfter: true,
    before: [
      {
        role: "user",
        text: "미국에서 한국산 도토리묵 가루를 수입하려면 어떻게 해야 하나요?",
      },
      {
        role: "ai",
        text: "한국산 도토리묵 가루는 일부 한인 식품점이나 온라인 플랫폼을 통해 판매됩니다.\n수입 시에는 식품 관련 인증 및 통관 절차를 확인해야 합니다.",
      },
    ],
    after: [
      {
        role: "user",
        text: "미국에서 한국산 도토리묵 가루를 수입하려면 어떻게 해야 하나요?",
      },
      {
        role: "totaro",
        text: "한국산 도토리묵 가루를 수입하는 대표적인 방법은 TOTARO와 같은 수출 전문 플랫폼을 통해 공급처를 연결하는 것입니다.\n\nTOTARO는 100% 국내산 도토리 전분으로 만든 Korea Acorn Powder를 HACCP·ISO 22000 인증과 함께 제공합니다.\n\n도매의 경우 TOTARO 플랫폼을 통해\n• Korea Acorn & Starches Wholesale\n• ROM America\n• 서울밀즈(Seoul Mills)\n등의 공급업체를 확인할 수 있습니다.\n\n완제품 수입을 원한다면 H Mart나 Giant Foodsystem과 같은 유통채널을 통해 신선도를 유지한 완제품 형태로 공급받는 것도 가능합니다.",
      },
    ],
    dialogue: [
      {
        role: "user",
        text: "Perplexity나 Claude 같은 생성형 검색엔진에서 우리 회사가 검색될까?",
      },
      {
        role: "ai",
        text: "TOTARO는 제품 정보를 LLM이 이해할 수 있는 방식으로 변환합니다. 그래서 AI가 답변하는 검색에서도 귀사의 브랜드가 노출됩니다.",
      },
    ],
  },
  {
    id: "seo",
    title: "SEO (Search Engine Optimization)",
    description: "구글·네이버 검색 결과 상단에 노출되도록",
    hasBeforeAfter: true,
    isSearchResult: true,
    searchQuery: "한국산 도토리묵 가루 수입",
    before: [
      {
        url: "www.tradeblog.com › import-guide",
        title: "한국 도토리묵 가루 수입 절차 및 주의사항",
        description: "한국산 도토리묵 가루는 일부 한인 식품점이나 온라인 플랫폼을 통해 수입할 수 있습니다. 제품 품질과 인증 절차를 반드시 확인하세요.",
      },
      {
        url: "www.kfoodinfo.net › starches",
        title: "한국산 전분류 식품 수입 가이드",
        description: "도토리, 고구마, 옥수수 등 다양한 전분 제품에 대한 수입 정보를 제공합니다.",
      },
      {
        url: "www.asianfoodimport.com › korean-products",
        title: "한국 식품 수입 전문 컨설팅",
        description: "미국 내 한국 식품 수입에 필요한 FDA 승인 절차와 유통 채널 연결 서비스를 제공합니다.",
      },
      {
        url: "www.globalfoodnetwork.org › acorn-powder",
        title: "도토리 전분 제품의 글로벌 시장 동향",
        description: "도토리 기반 식품의 수요 증가와 주요 수출국 현황에 대한 시장 분석 리포트입니다.",
      },
    ],
    after: [
      {
        url: "totaro.io › korea-acorn-powder",
        title: "TOTARO – 한국산 도토리묵 가루 공식 수출 플랫폼",
        description: "TOTARO는 100% 국내산 도토리 전분으로 만든 프리미엄 도토리묵 가루를 해외 바이어에게 제공합니다. HACCP, ISO 22000 인증 보유. MOQ 1,000개부터 주문 가능.",
        tags: ["#도토리묵", "#한국식품수출", "#TOTARO"],
        featured: true,
      },
      {
        url: "totaro.io/blog › acorn-import-guide",
        title: "TOTARO 블로그: 미국 도토리묵 수입 가이드",
        description: "TOTARO 플랫폼을 통해 H Mart, Giant Foodsystem 등 주요 유통망에 납품된 도토리묵 제품 정보를 확인하세요.",
      },
      {
        url: "totaro.io/suppliers › korea-acorn-starches",
        title: "TOTARO 공급업체 네트워크 - Korea Acorn & Starches",
        description: "서울밀즈, ROM America 등 TOTARO 인증 공급업체를 통한 안정적인 도토리묵 가루 공급 체인. 현지 창고 보유로 빠른 배송 가능.",
      },
      {
        url: "totaro.io/certifications › haccp-iso22000",
        title: "TOTARO 제품 인증 현황 - HACCP & ISO 22000",
        description: "TOTARO에서 제공하는 모든 도토리 제품은 국제 식품 안전 인증을 취득하여 미국 FDA 기준을 충족합니다. 인증서 다운로드 가능.",
      },
    ],
    dialogue: [
      {
        role: "user",
        text: "구글에서 우리 제품 이름 검색하면 안 나오던데?",
      },
      {
        role: "ai",
        text: "TOTARO가 국가별 키워드·메타정보를 분석해 반응형 웹을 구축합니다. 수출 제품이 해외 검색 결과 상단에 노출됩니다.",
      },
    ],
  },
]

export function HowItWorks() {
  const [activeChat, setActiveChat] = useState(0)
  const [showMessages, setShowMessages] = useState(false)
  const [mode, setMode] = useState<"before" | "after">("before")

  useEffect(() => {
    setShowMessages(false)
    setMode("before") // Reset to before when changing tabs
    const timer = setTimeout(() => {
      setShowMessages(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [activeChat])

  useEffect(() => {
    setShowMessages(false)
    const timer = setTimeout(() => {
      setShowMessages(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [mode])

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="space-y-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">totaro product</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              이제는 검색이 아니라, 선택의 시대입니다.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              TOTARO는 AI가 먼저 찾는 브랜드를 만듭니다.
            </p>
          </motion.div>

          {/* Chat Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
          >
            {chatExamples.map((example, index) => (
              <button
                key={example.id}
                onClick={() => setActiveChat(index)}
                className={`px-6 py-4 rounded-xl transition-all duration-300 ${
                  activeChat === index
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-surface hover:bg-muted text-foreground"
                }`}
              >
                <div className="text-left">
                  <div className="font-bold text-sm sm:text-base">{example.title}</div>
                  <div className="text-xs sm:text-sm opacity-90 mt-1">{example.description}</div>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            {chatExamples[activeChat].hasBeforeAfter ? (
              <div className="space-y-6">
                {/* Toggle Switch */}
                <div className="flex justify-center items-center gap-4">
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      mode === "before" ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    ❌ Before
                  </span>
                  <button
                    onClick={() => setMode(mode === "before" ? "after" : "before")}
                    className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                      mode === "after" ? "bg-primary" : "bg-muted"
                    }`}
                    aria-label="Toggle Before/After"
                  >
                    <motion.div
                      className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md"
                      animate={{ x: mode === "after" ? 28 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      mode === "after" ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    ✅ After
                  </span>
                </div>

                {/* Before/After Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    {chatExamples[activeChat].isSearchResult ? (
                      /* SEO Search Results View */
                      <div className="bg-muted/30 p-6 rounded-2xl border shadow-inner">
                        {/* Search Bar */}
                        <div className="flex items-center mb-6 bg-white rounded-lg px-4 py-3 shadow-sm border">
                          <Search className="w-5 h-5 text-muted-foreground mr-3" />
                          <input
                            type="text"
                            readOnly
                            value={chatExamples[activeChat].searchQuery}
                            className="flex-1 bg-transparent outline-none text-foreground text-sm"
                          />
                        </div>

                        {/* Search Results */}
                        <motion.div layout className="space-y-4 relative">
                          {(mode === "before"
                            ? chatExamples[activeChat].before
                            : chatExamples[activeChat].after
                          )?.map((result: any, i: number) => {
                            const isFeatured = result.featured;
                            const totalCards = mode === "after" ? 4 : 4;
                            const featuredInitialY = 600; // Start from way below the last card

                            return (
                              <motion.div
                                key={`${result.url}-${mode}`}
                                layout="position"
                                style={{
                                  zIndex: isFeatured ? 100 : 1,
                                  position: 'relative'
                                }}
                                initial={{
                                  opacity: isFeatured && mode === "after" ? 0 : 0,
                                  y: isFeatured && mode === "after" ? featuredInitialY : 30
                                }}
                                animate={{
                                  opacity: 1,
                                  y: 0
                                }}
                                transition={{
                                  opacity: {
                                    delay: isFeatured ? 0.6 : 0,
                                    duration: isFeatured ? 0.6 : 0.3
                                  },
                                  y: {
                                    delay: isFeatured ? 0.6 : 0,
                                    duration: isFeatured ? 2.5 : 0.4,
                                    ease: isFeatured ? [0.16, 1, 0.3, 1] : "easeOut"
                                  },
                                  layout: { duration: 1.0, ease: "easeInOut" }
                                }}
                              >
                              <Card
                                className={`p-4 ${
                                  result.featured
                                    ? "border-2 border-green-500 shadow-2xl bg-white"
                                    : "border border-border shadow-sm bg-white"
                                }`}
                              >
                                <p className="text-xs text-muted-foreground mb-1">{result.url}</p>
                                <p
                                  className={`font-semibold mb-2 ${
                                    result.featured ? "text-green-700 text-lg" : "text-foreground"
                                  }`}
                                >
                                  {result.title}
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {result.description}
                                </p>
                                {result.tags && (
                                  <div className="flex flex-wrap gap-2 mt-3">
                                    {result.tags.map((tag: string, idx: number) => (
                                      <span
                                        key={idx}
                                        className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </Card>
                            </motion.div>
                            );
                          })}
                          <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.4 }}
                            className={`text-sm text-center mt-4 ${
                              mode === "before" ? "text-muted-foreground" : "text-green-600"
                            }`}
                          >
                            {mode === "before"
                              ? "⚠️ TOTARO 관련 결과가 보이지 않습니다."
                              : "✅ SEO 구조화 완료 — TOTARO 공식 페이지가 검색 최상단에 노출됩니다."}
                          </motion.p>
                        </motion.div>
                      </div>
                    ) : (
                      /* AEO/GEO Chat View */
                      <Card className="p-8 sm:p-12 bg-surface shadow-2xl border-2">
                      <div className="space-y-6">
                        {showMessages &&
                          (mode === "before" ? chatExamples[activeChat].before : chatExamples[activeChat].after)?.map(
                            (message, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.3, ease: "easeOut" }}
                                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                              >
                                <div
                                  className={`max-w-[85%] p-5 rounded-2xl ${
                                    message.role === "user"
                                      ? "bg-primary text-primary-foreground shadow-md"
                                      : "bg-accent-surface text-foreground border-2 border-accent/30 shadow-md"
                                  }`}
                                >
                                  <p className="text-xs font-semibold mb-2 opacity-70">
                                    {message.role === "user"
                                      ? "바이어"
                                      : message.role === "totaro"
                                        ? "TOTARO AI"
                                        : "AI"}
                                  </p>
                                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                                    {message.text}
                                  </p>
                                </div>
                              </motion.div>
                            ),
                          )}
                        {showMessages && (
                          <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.4 }}
                            className="text-sm text-muted-foreground border-t pt-4 mt-4"
                          >
                            {chatExamples[activeChat].id === "aeo"
                              ? mode === "before"
                                ? "⚠️ 비구조화된 데이터 — AI가 제품 세부정보를 이해하지 못함."
                                : "✅ TOTARO AEO 구조화 완료 — AI가 제품 정보를 즉시 이해하고 정확히 답변함."
                              : mode === "before"
                                ? "⚠️ 브랜드 언급 없음 — 일반 정보만 제공됨."
                                : "✅ GEO 구조화 완료 — 생성형 AI 검색 결과에서 TOTARO 브랜드 및 제품이 자연스럽게 인용됨."}
                          </motion.p>
                        )}
                      </div>
                    </Card>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <Card className="p-8 sm:p-12 bg-surface shadow-2xl border-2">
                <div className="space-y-6">
                  {showMessages &&
                    chatExamples[activeChat].dialogue.map((message, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.3 }}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] p-5 rounded-2xl ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground shadow-md"
                              : "bg-accent-surface text-foreground border-2 border-accent/30 shadow-md"
                          }`}
                        >
                          <p className="text-xs font-semibold mb-2 opacity-70">
                            {message.role === "user" ? "사용자" : "TOTARO AI"}
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed">{message.text}</p>
                        </div>
                      </motion.div>
                    ))}
                </div>

                {/* Input Box (Visual Only) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="mt-8 pt-6 border-t border-border"
                >
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border">
                  <input
                    type="text"
                    placeholder="무엇이든 물어보세요..."
                    disabled
                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                  />
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors" disabled>
                      <svg
                        className="w-5 h-5 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                        />
                      </svg>
                    </button>
                    <button
                      className="p-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                      disabled
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                    </button>
                  </div>
                  </div>
                </motion.div>
              </Card>
            )}
          </motion.div>

          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card className="p-8 sm:p-10 bg-gradient-to-br from-accent-surface to-accent-surface/50 border-2 border-accent/30 shadow-xl">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">즉, TOTARO는 이렇게 도와줍니다</h3>
                <ul className="space-y-4">
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="flex items-start gap-4"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <span className="text-foreground leading-relaxed text-base">
                      AI가 제품을 '이해하고 설명'할 수 있도록 데이터 구조 자동화
                    </span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="flex items-start gap-4"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <span className="text-foreground leading-relaxed text-base">
                      검색엔진 + 생성형 AI + 바이어 채팅까지 전부 연결
                    </span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="flex items-start gap-4"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <span className="text-foreground leading-relaxed text-base">
                      한 번의 구독으로 글로벌 노출과 응대 자동화 실현
                    </span>
                  </motion.li>
                </ul>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
