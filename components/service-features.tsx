"use client"

import { motion } from "framer-motion"
import { Globe, Zap, Smartphone, Search, MessageSquare, Layout } from "lucide-react"

const features = [
    {
        title: "Technical SEO 완벽 최적화",
        desc: "구글이 좋아하는 구조로 설계됩니다. 메타태그, 오픈그래프, 사이트맵 자동 생성으로 검색 노출 확률을 극대화합니다.",
        icon: Search,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        title: "Global CDN & 초고속 로딩",
        desc: "서울에서 접속하든 뉴욕에서 접속하든 빠릅니다. 이미지 최적화(WebP)와 코드 분할로 이탈률 0%에 도전합니다.",
        icon: Zap,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20"
    },
    {
        title: "100% 모바일 반응형",
        desc: "해외 바이어의 70%는 모바일로 첫 접속을 합니다. 어떤 기기에서도 완벽하게 깨지지 않는 디자인을 제공합니다.",
        icon: Smartphone,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    {
        title: "WhatsApp Direct System",
        desc: "복잡한 문의 폼 대신, 가장 강력한 메신저를 연결합니다. 클릭 한 번으로 바이어와 실시간 대화를 시작하세요.",
        icon: MessageSquare,
        color: "text-green-400",
        bg: "bg-green-500/10",
        border: "border-green-500/20"
    },
    {
        title: "전문 디자이너의 맞춤 디자인",
        desc: "평범한 템플릿이 아닙니다. 브랜드의 아이덴티티를 살린 전문적인 디자인으로 '신뢰할 수 있는 파트너'의 이미지를 심어줍니다.",
        icon: Layout,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20"
    },
    {
        title: "전 세계 어디서나 접속",
        desc: "글로벌 표준 웹 호환성을 준수합니다. 크롬, 사파리, 엣지 등 모든 브라우저에서 완벽하게 작동합니다.",
        icon: Globe,
        color: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/20"
    }
]

export function ServiceFeatures() {
    return (
        <section className="py-24 bg-black relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        단순한 홈페이지가 아닙니다.<br />
                        <span className="text-cyan-400">수출을 위한 강력한 무기</span>입니다.
                    </h2>
                    <p className="text-gray-400 text-lg">
                        29만원 Lite 패키지에 포함된 핵심 기능을 확인하세요.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`p-8 rounded-2xl border ${feature.border} ${feature.bg} backdrop-blur-sm group hover:scale-[1.02] transition-transform duration-300`}
                            >
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 bg-black/40 ${feature.color}`}>
                                    <Icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
