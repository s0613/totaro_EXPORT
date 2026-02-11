"use client"

import { motion } from "framer-motion"
import { SearchX, Globe, Zap, TrendingUp, CheckCircle2 } from "lucide-react"

const logicSteps = [
    {
        icon: SearchX,
        title: "현실의 벽 (The Gap)",
        subtitle: "바이어는 서류보다 '사이트'부터 찾습니다.",
        points: [
            "검색되지 않으면 '없는 회사' 취급을 받습니다.",
            "명함 한 장으로는 바이어의 신뢰를 얻을 수 없습니다.",
            "PDF는 잠들어 있지만, 웹사이트는 24시간 깨어 있습니다."
        ],
        gradient: "from-red-500/20 to-orange-500/20",
        borderColor: "border-red-500/20",
        iconColor: "text-red-400"
    },
    {
        icon: Globe,
        title: "해결의 열쇠 (The Bridge)",
        subtitle: "모든 정보를 담은 '디지털 본부'",
        points: [
            "사장님은 자료만 주십시오. 전문 디자이너가 완성합니다.",
            "기업의 정체성을 담아 '확실한 파트너'임을 증명합니다.",
            "플랫폼 종속 없이, 온전한 '내 땅(자사 사이트)'을 갖습니다."
        ],
        gradient: "from-blue-500/20 to-cyan-500/20",
        borderColor: "border-cyan-500/20",
        iconColor: "text-cyan-400"
    },
    {
        icon: Zap,
        title: "결정적 한 방 (The Speed)",
        subtitle: "문의는 이메일, 상담은 메신저로 즉시 연결",
        points: [
            "바이어가 사이트에서 바로 사장님 폰으로 연락합니다.",
            "서류 오가는 시간 없이, 궁금할 때 답하면 계약이 됩니다.",
            "사무실 밖에서도 실시간 글로벌 소통이 가능합니다."
        ],
        gradient: "from-yellow-500/20 to-amber-500/20",
        borderColor: "border-yellow-500/20",
        iconColor: "text-yellow-400"
    },
    {
        icon: TrendingUp,
        title: "압도적 가치 (The ROI)",
        subtitle: "29만 원으로 갖는 전 세계 24시간 무인 영업소",
        points: [
            "사장님 대신 밤낮없이 일하는 고퀄리티 웹사이트.",
            "한 번 구축하면 사라지지 않는 '디지털 자산'이 됩니다.",
            "영업사원 1명 채용보다 100배 저렴한 확실한 투자입니다."
        ],
        gradient: "from-green-500/20 to-emerald-500/20",
        borderColor: "border-green-500/20",
        iconColor: "text-green-400"
    }
]

export function SalesLogic() {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        왜 지금 당장 구축해야 할까요?
                    </h2>
                    <p className="text-gray-400 text-lg">
                        수출 웹사이트는 선택이 아닌 <span className="text-cyan-400 font-semibold">생존 전략</span>입니다.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {logicSteps.map((step, index) => {
                        const Icon = step.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`p-8 rounded-3xl border ${step.borderColor} bg-gradient-to-br ${step.gradient} backdrop-blur-sm relative overflow-hidden group hover:bg-white/[0.03] transition-colors`}
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                                    <Icon size={120} />
                                </div>

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 rounded-2xl bg-black/50 flex items-center justify-center mb-6 border border-white/10 ${step.iconColor}`}>
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-300 font-medium mb-6 text-lg">
                                        {step.subtitle}
                                    </p>

                                    <ul className="space-y-3">
                                        {step.points.map((point, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-400">
                                                <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${step.iconColor}`} />
                                                <span className="leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
