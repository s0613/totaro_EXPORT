"use client"

import { motion } from "framer-motion"
import { Globe } from "@/components/ui/globe"

export function HeroSection() {
  return (
    <section className="relative w-full h-[100vh] overflow-hidden bg-black text-white">
      {/* Background with Interactive Globe */}
      <div className="absolute top-[-10%] md:top-[10%] left-[-20%] md:left-[30%] w-[140%] md:w-[80%] h-[140%] md:h-[80%] z-0 pointer-events-none opacity-100 mix-blend-screen">
        <Globe />
        {/* Overlay to add depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/40 pointer-events-none" />
      </div>

      {/* Floating UI Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <h2 className="text-cyan-400 font-bold tracking-wider text-sm md:text-base uppercase mb-2">
            Global Reach Connect
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg leading-tight">
            <span className="block">해외 영업의 시작,</span>
            <span className="block mt-2">전 세계 누구에게나 보여지는 <span className="text-cyan-400">웹사이트</span>입니다.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-300 text-lg md:text-xl max-w-2xl mb-10 text-balance drop-shadow-md"
        >
          복잡한 서류보다 먼저, 바이어가 언제든 접속할 수 있는 <br className="hidden md:block" />
          '온라인 본부'를 구축하세요.
        </motion.p>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/50 rounded-full font-semibold text-lg backdrop-blur-sm transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:shadow-[0_0_40px_rgba(0,242,255,0.5)]"
          >
            29만원으로 나만의 웹사이트 만들기
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-sm">Scroll Down</span>
      </motion.div>
    </section>
  )
}
