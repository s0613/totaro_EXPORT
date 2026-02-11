import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Export Web Maker by TOTARO | 수출 전문 웹사이트 솔루션",
  description: "89만원으로 시작하는 해외 영업팀. 3D 디자인과 WhatsApp 자동화로 바이어를 사로잡는 수출 전용 웹사이트를 제작해드립니다.",
  generator: "Totaro Export Web Maker",
  openGraph: {
    title: "Export Web Maker - 사장님은 제품만 만드세요",
    description: "바이어는 수출메이커가 찾아옵니다. 안티-그래비티 디자인과 즉시 상담 기능 탑재.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
