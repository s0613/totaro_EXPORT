"use client"

import { motion } from "framer-motion"
import { Search, PenTool, Database, Rocket, CheckCircle } from "lucide-react"

const steps = [
    {
        step: "01",
        title: "STEP 1. 자료 전달 & 분석 (1~3일)",
        subtitle: "사장님은 자료만 주세요",
        desc: "회사 소개서와 사진만 주시면, 전 세계 바이어들이 찾는 '황금 키워드'를 저희가 뽑아냅니다.",
        icon: Search,
    },
    {
        step: "02",
        title: "STEP 2. 기획 및 디자인 (4~7일)",
        subtitle: "가장 신뢰받는 모습으로",
        desc: "템플릿이 아닙니다. 기업의 로고와 컬러를 반영하고, 핵심 정보(인증/스펙)가 가장 먼저 보이도록 설계합니다.",
        icon: PenTool,
    },
    {
        step: "03",
        title: "STEP 3. 정보의 자산화 (8~10일)",
        subtitle: "흩어진 서류의 웹사이트화",
        desc: "MOQ, 리드타임 등 파편화된 서류 데이터를 바이어가 한눈에 보기 편한 '웹 콘텐츠'로 변환합니다.",
        icon: Database,
    },
    {
        step: "04",
        title: "STEP 4. 최적화 & 연동 (11~13일)",
        subtitle: "전 세계 1초 로딩 & 연결",
        desc: "구글 검색에 등록하고, 문의가 오면 이메일과 메신저(WhatsApp)로 동시에 연결되도록 구축합니다.",
        icon: Rocket,
    },
    {
        step: "05",
        title: "STEP 5. 최종 런칭 (14일)",
        subtitle: "글로벌 무인 영업소 개점",
        desc: "최종 검수를 마치면 사장님만의 24시간 무인 영업소가 가동됩니다. 운영 매뉴얼도 함께 제공합니다.",
        icon: CheckCircle,
    },
]

export function ServiceFlow() {
    return (
        <section id="process" className="py-24 bg-zinc-900 border-t border-white/10 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold mb-4">
                        Service Flow
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        데이터 분석부터 판매까지<br />
                        <span className="text-cyan-400">5단계 원스톱 솔루션</span>
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        복잡한 수출 과정을 가장 단순하게 압축했습니다.<br className="hidden md:block" />
                        이제 사장님은 '결과'만 확인하세요.
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto space-y-12">
                    {steps.map((item, index) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex flex-col md:flex-row gap-8 md:gap-12 bg-zinc-800/30 border border-white/5 p-8 md:p-12 rounded-[2.5rem] hover:border-cyan-500/30 transition-all hover:bg-white/[0.02] items-start"
                            >
                                {/* Step Number & Icon */}
                                <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-6 md:w-32 relative">
                                    <div className="w-16 h-16 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-white/5 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-500 shadow-lg group-hover:shadow-cyan-500/20 z-10 relative bg-zinc-900">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10" />
                                    </div>
                                    <div className="font-mono text-cyan-500/50 text-2xl md:text-3xl font-bold md:mt-2 z-10">
                                        {item.step}
                                    </div>
                                    {/* Connectivity Line */}
                                    {index !== steps.length - 1 && (
                                        <div className="absolute left-[2rem] md:left-[3rem] top-[6rem] md:top-[8rem] bottom-[-5rem] md:bottom-[-6rem] w-px bg-gradient-to-b from-cyan-500/20 to-transparent hidden md:block border-l border-dashed border-white/10" />
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex-grow pt-2">
                                    <div className="flex flex-col gap-2 mb-4">
                                        <span className="text-cyan-500 font-semibold tracking-wide uppercase text-sm md:text-base">
                                            {item.title}
                                        </span>
                                        <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                                            {item.subtitle}
                                        </h3>
                                    </div>

                                    <p className="text-xl text-gray-400 leading-relaxed text-pretty font-light">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
