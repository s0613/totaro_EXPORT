"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/totarohero.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-12">
          {/* Main Title */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-balance text-white">
              맞춤형 전담팀을
              <br />
              <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent">
                구독하세요.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium max-w-3xl mx-auto leading-[1.4] text-balance text-white">
              당신의 브랜드를 함께 키우는 팀이,
              <br className="hidden sm:block" />
              오늘 바로 투입됩니다.
            </p>
          </div>

          {/* Description */}
          <div className="space-y-4 pt-4">
            <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-pretty text-white">
              우리는 브랜드의 방향에 맞춰 움직이는 전담 실행팀입니다.
            </p>
            <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-pretty text-white">
              기획부터 운영, 마케팅까지 — 한 팀으로 연결해드립니다.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex justify-center pt-8">
            <Button
              size="lg"
              asChild
              className="w-auto px-10 py-6 text-lg font-semibold bg-white text-black hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition-all hover:scale-105"
            >
              <a href="/TotaroIR.pdf" target="_blank" rel="noopener noreferrer">회사 소개서 다운로드</a>
            </Button>
          </div>

          {/* Visual Keywords */}
          <div className="pt-12">
            <p className="text-sm sm:text-base md:text-lg font-medium text-center text-white/70">
              낮과 밤, 우리는 브랜드의 모든 순간을 함께합니다.
            </p>
          </div>
        </div>
      </div>

    </section>
  )
}
