"use client"

import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { Send, Phone } from "lucide-react"

export function ContactSection() {
    const { register, handleSubmit, formState: { errors } } = useForm()

    const onSubmit = (data: any) => {
        // Simulate form submission or link to WhatsApp with data
        console.log(data)
        alert("문의가 접수되었습니다. (데모)")
    }

    // Phone Number Link
    const phoneUrl = "tel:050713992659"

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-black to-zinc-900 text-white relative">
            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left: Pricing & Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none" />

                    <h2 className="text-4xl font-bold mb-6">
                        <span className="text-cyan-400">29만원</span>으로 시작하는<br />
                        해외 영업팀 구축
                    </h2>

                    <ul className="space-y-4 mb-8 text-gray-300">
                        <li className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-cyan-400" />
                            WhatsApp 즉시 연결 시스템
                        </li>
                        <li className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-cyan-400" />
                            구글 상단 노출 SEO 최적화
                        </li>
                        <li className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-cyan-400" />
                            모바일 & PC 반응형 디자인
                        </li>
                        <li className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-cyan-400" />
                            영문 콘텐츠 기획 및 번역 지원
                        </li>
                    </ul>

                    <a
                        href={phoneUrl}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-cyan-500/20"
                    >
                        <Phone className="w-5 h-5" />
                        전화 상담 연결 (0507-1399-2659)
                    </a>
                </motion.div>

                {/* Right: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
                >
                    <h3 className="text-2xl font-bold mb-6">간편 문의</h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">회사명 / 담당자명</label>
                            <input
                                {...register("name", { required: true })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 text-white placeholder-white/20"
                                placeholder="예: (주)토타로 / 홍길동"
                            />
                            {errors.name && <span className="text-red-400 text-xs">필수 입력 항목입니다.</span>}
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-1">연락처</label>
                            <input
                                {...register("phone", { required: true })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 text-white"
                                placeholder="010-1234-5678"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-1">문의 내용</label>
                            <textarea
                                {...register("message")}
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500/50 text-white resize-none"
                                placeholder="수출 제품 종류나 궁금한 점을 적어주세요."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-white hover:bg-gray-200 text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                        >
                            <Send className="w-5 h-5" />
                            무료 상담 신청하기
                        </button>
                    </form>
                </motion.div>
            </div>

            {/* Floating Phone fixed button */}
            <a
                href={phoneUrl}
                className="fixed bottom-6 right-6 z-50 bg-cyan-500 hover:bg-cyan-600 p-4 rounded-full shadow-lg hover:shadow-cyan-500/50 transition-all animate-pulse"
                aria-label="Call Now"
            >
                <Phone className="w-8 h-8 text-white" />
            </a>
        </section>
    )
}
