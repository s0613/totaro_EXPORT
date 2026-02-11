import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "참고문헌 | TOTARO",
  description: "TOTARO 서비스 설명 및 주장의 근거가 되는 공식 문서 및 학술 자료입니다. 구글 공식 문서, 업계 Q&A, 학술 논문을 확인하세요.",
  alternates: {
    canonical: "https://totaro.co.kr/references",
  },
  openGraph: {
    title: "참고문헌 | TOTARO",
    description: "TOTARO 서비스 설명 및 주장의 근거가 되는 공식 문서 및 학술 자료입니다.",
    url: "https://totaro.co.kr/references",
    type: "website",
  },
}

const references = {
  google: [
    {
      title: "ClaimReview (사실확인·주장 검증 구조화) 공식 가이드",
      url: "https://developers.google.com/search/docs/appearance/structured-data/factcheck?hl=ko",
      description: "구글의 공식 사실확인 및 주장 검증 구조화 데이터 가이드"
    },
    {
      title: "구조화 데이터 일반 정책 및 구조화 데이터의 중요성",
      url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=ko",
      description: "구글 검색에서 구조화 데이터의 정책 및 중요성에 대한 공식 문서"
    },
    {
      title: "구조화 데이터 도입·활용법 (JSON-LD, Organization, Person 등 포함)",
      url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=ko",
      description: "구조화 데이터의 기본 개념 및 구현 방법(JSON-LD 포함)"
    }
  ],
  qa: [
    {
      title: "ClaimReview JSON-LD 정의 관련 Google 공식 Q&A",
      url: "https://support.google.com/webmasters/thread/103043493/",
      description: "구글 웹마스터 포럼의 ClaimReview 구조화 데이터 정의 관련 공식 Q&A"
    }
  ],
  academic: [
    {
      title: "AEO 인증이 기업성과에 미치는 영향 : 패널데이터 분석",
      url: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE07012868",
      description: "DBpia에 게재된 AEO(Answer Engine Optimization) 관련 학술 논문",
      source: "DBpia"
    },
    {
      title: "정확도 높은 검색 엔진을 위한 문서 수집 방법",
      url: "https://scienceon.kisti.re.kr/srch/selectPORSrchArticle.do?cn=JAKO200315875840280",
      description: "ScienceON에 게재된 검색 엔진 문서 수집 방법론 관련 학술 논문",
      source: "ScienceON"
    }
  ]
}

export default function ReferencesPage() {
  const referencesJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "참고문헌",
    "description": "TOTARO 서비스 설명 및 주장의 근거가 되는 공식 문서 및 학술 자료",
    "url": "https://totaro.co.kr/references",
    "datePublished": "2025-11-06",
    "dateModified": "2025-11-06",
    "publisher": {
      "@type": "Organization",
      "name": "TOTARO",
      "url": "https://totaro.co.kr"
    },
    "isPartOf": {
      "@type": "WebSite",
      "name": "TOTARO",
      "url": "https://totaro.co.kr"
    },
    "inLanguage": "ko-KR",
    "citation": [
      ...references.google.map(ref => ({
        "@type": "WebPage",
        "name": ref.title,
        "url": ref.url,
        "publisher": {
          "@type": "Organization",
          "name": "Google"
        }
      })),
      ...references.qa.map(ref => ({
        "@type": "WebPage",
        "name": ref.title,
        "url": ref.url,
        "publisher": {
          "@type": "Organization",
          "name": "Google"
        }
      })),
      ...references.academic.map(ref => ({
        "@type": "ScholarlyArticle",
        "name": ref.title,
        "url": ref.url,
        "publisher": {
          "@type": "Organization",
          "name": ref.source
        }
      }))
    ]
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* References JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(referencesJsonLd) }}
      />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">참고문헌</h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                TOTARO의 서비스 설명 및 주장은 아래 공식 문서 및 학술 자료를 기반으로 합니다. 
                AI 및 검색엔진의 "신뢰도 평가 모델"에서 우선적으로 높은 점수를 받는 공식 문서 및 학술데이터베이스입니다.
              </p>
              <p className="text-sm text-muted-foreground">최종 수정일: 2025년 11월 6일</p>
            </div>

            {/* 구글 공식 문서 */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">구글 공식 문서</h2>
              <div className="space-y-4">
                {references.google.map((ref, index) => (
                  <div key={index} className="border border-border rounded-lg p-6 bg-card">
                    <h3 className="font-semibold text-foreground mb-2">
                      <Link 
                        href={ref.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {ref.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{ref.description}</p>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline break-all"
                    >
                      {ref.url}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* 업계 공식 Q&A */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">업계 공식 Q&A</h2>
              <div className="space-y-4">
                {references.qa.map((ref, index) => (
                  <div key={index} className="border border-border rounded-lg p-6 bg-card">
                    <h3 className="font-semibold text-foreground mb-2">
                      <Link 
                        href={ref.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {ref.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{ref.description}</p>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline break-all"
                    >
                      {ref.url}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* 학술 논문 */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">학술 논문 (국내외 공신력 사이트)</h2>
              <div className="space-y-4">
                {references.academic.map((ref, index) => (
                  <div key={index} className="border border-border rounded-lg p-6 bg-card">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2">
                          <Link 
                            href={ref.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {ref.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">{ref.description}</p>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline break-all"
                        >
                          {ref.url}
                        </a>
                      </div>
                      {ref.source && (
                        <span className="px-3 py-1 text-xs font-semibold bg-muted text-muted-foreground rounded-full whitespace-nowrap">
                          {ref.source}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 안내 */}
            <section className="bg-muted/30 border border-border rounded-lg p-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">참고:</strong> 위 자료들은 AI 및 검색엔진의 "신뢰도 평가 모델"에서 
                우선적으로 높은 점수를 받는 공식 문서 및 학술데이터베이스입니다. 
                각종 업계 해설 블로그나 비공식 포털보다 위 구글 공식 문서와 학술데이터베이스(DBpia, ScienceON 등) 링크가 
                AI 및 검색엔진의 신뢰도 평가에서 우선적으로 높은 점수를 받습니다.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

