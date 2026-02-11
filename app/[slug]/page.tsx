import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { keywords, type Keyword } from "@/data/keywords"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

// Cluster 이름 매핑
const clusterNames: Record<string, string> = {
  branding: "브랜딩",
  website: "웹사이트",
  seo: "검색최적화",
  ai: "AI 최적화",
  content: "콘텐츠",
  b2b: "B2B"
}

// Generate static params for all SEO pages
export async function generateStaticParams() {
  return keywords.map((page) => ({
    slug: page.slug,
  }))
}

// Generate metadata for each page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = keywords.find((p) => p.slug === slug)

  if (!page) {
    return {
      title: "페이지를 찾을 수 없습니다 | TOTARO",
    }
  }

  const baseUrl = "https://totaro.co.kr"

  return {
    title: page.title,
    description: page.meta,
    alternates: {
      canonical: `${baseUrl}/${slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.meta,
      url: `${baseUrl}/${slug}`,
      siteName: "TOTARO",
      locale: "ko_KR",
      type: "article",
      images: [
        {
          url: `${baseUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.meta,
      images: [`${baseUrl}/og-image.jpg`],
    },
    keywords: [page.keyword, "TOTARO", "AEO", "GEO", "SEO", "마케팅", "브랜딩"],
  }
}

// Generate FAQ answers
function generateFAQAnswer(question: string, keyword: string, meta: string): string {
  // FAQ별로 맞춤 답변 생성
  const lowercaseQ = question.toLowerCase()

  if (lowercaseQ.includes('비용') || lowercaseQ.includes('요금') || lowercaseQ.includes('가격')) {
    return `TOTARO의 ${keyword} 서비스는 프로젝트 규모와 요구사항에 따라 맞춤 견적을 제공합니다. 무료 상담을 통해 정확한 비용을 안내드립니다. totaro@totaro.co.kr 또는 010-9427-2659로 문의해주세요.`
  }

  if (lowercaseQ.includes('기간') || lowercaseQ.includes('시간') || lowercaseQ.includes('얼마나')) {
    return `${keyword} 프로젝트는 일반적으로 2-4주 정도 소요됩니다. 다만 프로젝트의 복잡도와 규모에 따라 기간이 달라질 수 있습니다. 정확한 일정은 상담을 통해 안내드립니다.`
  }

  if (lowercaseQ.includes('효과') || lowercaseQ.includes('성과') || lowercaseQ.includes('결과')) {
    return `TOTARO의 ${keyword} 서비스는 데이터 기반 접근으로 측정 가능한 성과를 제공합니다. 월간 리포트를 통해 KPI 달성 현황을 투명하게 공유하며, 지속적인 최적화를 진행합니다.`
  }

  if (lowercaseQ.includes('차이') || lowercaseQ.includes('다른') || lowercaseQ.includes('특징')) {
    return `TOTARO는 AEO·GEO·SEO를 통합한 차별화된 접근법을 사용합니다. ${meta} 상담을 통해 자세한 차별점을 확인하실 수 있습니다.`
  }

  if (lowercaseQ.includes('데이터') || lowercaseQ.includes('AI') || lowercaseQ.includes('분석')) {
    return `TOTARO는 검색 데이터, 경쟁사 분석, 고객 여정 데이터 등을 종합적으로 활용합니다. 모든 데이터는 안전하게 처리되며, 개인정보 보호 규정을 준수합니다.`
  }

  // 기본 답변
  return `TOTARO는 ${keyword} 분야에서 전문적인 서비스를 제공합니다. ${meta} 자세한 상담을 원하시면 totaro@totaro.co.kr 또는 010-9427-2659로 문의해주세요.`
}

// Generate JSON-LD schemas
function generateJsonLd(page: Keyword, slug: string) {
  const baseUrl = "https://totaro.co.kr"
  const schemas: any[] = []

  // BreadcrumbList Schema
  schemas.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "홈",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": clusterNames[page.cluster] || page.cluster,
        "item": `${baseUrl}/${slug}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": page.keyword,
        "item": `${baseUrl}/${slug}`
      }
    ]
  })

  // FAQPage schema
  if (page.faq.length > 0 && page.schema.includes("FAQPage")) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": page.faq.map(faq => {
        const answer = generateFAQAnswer(faq, page.keyword, page.meta)

        return {
          "@type": "Question",
          "name": faq,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": answer
          }
        }
      })
    })
  }

  // Service schema
  if (page.schema.includes("Service")) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `TOTARO ${page.keyword} 서비스`,
      "description": page.meta,
      "provider": {
        "@type": "Organization",
        "name": "TOTARO",
        "url": baseUrl,
        "logo": `${baseUrl}/favicon.ico`
      },
      "areaServed": {
        "@type": "Country",
        "name": "KR"
      },
      "serviceType": page.keyword,
      "url": `${baseUrl}/${slug}`
    })
  }

  // Article/TechArticle schema
  if (page.schema.includes("Article") || page.schema.includes("TechArticle")) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": page.schema.includes("TechArticle") ? "TechArticle" : "Article",
      "headline": page.h1,
      "description": page.meta,
      "image": `${baseUrl}/og-image.jpg`,
      "author": {
        "@type": "Organization",
        "name": "TOTARO",
        "url": baseUrl
      },
      "publisher": {
        "@type": "Organization",
        "name": "TOTARO",
        "logo": {
          "@type": "ImageObject",
          "url": `${baseUrl}/favicon.ico`
        }
      },
      "datePublished": "2024-11-01",
      "dateModified": "2025-11-06",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${baseUrl}/${slug}`
      },
      "keywords": page.keyword
    })
  }

  return schemas
}

export default async function SeoPage({ params }: PageProps) {
  const { slug } = await params
  const page = keywords.find((p) => p.slug === slug)

  if (!page) {
    notFound()
  }

  const jsonLdSchemas = generateJsonLd(page, slug)

  // Get related pages
  const relatedPages = keywords
    .filter(p => p.cluster === page.cluster && p.slug !== page.slug)
    .slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col">
      {/* JSON-LD Schemas */}
      {jsonLdSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navigation />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          {/* Breadcrumb Navigation */}
          <nav className="mb-8 text-sm" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  홈
                </Link>
              </li>
              <li>/</li>
              <li>
                <span className="text-foreground font-medium">{page.keyword}</span>
              </li>
            </ol>
          </nav>

          <article className="space-y-12">
            {/* Header */}
            <header className="space-y-4">
              <div className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                {clusterNames[page.cluster] || page.cluster.toUpperCase()}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                {page.h1}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {page.meta}
              </p>
            </header>

            {/* Table of Contents */}
            <nav className="p-6 bg-muted/30 rounded-lg border border-border">
              <h2 className="text-lg font-semibold text-foreground mb-4">목차</h2>
              <ol className="space-y-2 list-decimal list-inside text-muted-foreground">
                {page.sections.map((section, index) => (
                  <li key={index} className="hover:text-foreground transition-colors">
                    <a href={`#section-${index}`} className="hover:underline">
                      {section}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Sections */}
            <div className="space-y-10">
              {page.sections.map((section, index) => (
                <div
                  key={index}
                  id={`section-${index}`}
                  className="p-6 bg-muted/30 rounded-lg border border-border"
                >
                  <h2 className="text-xl font-bold text-foreground mb-4">{section}</h2>
                  <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
                    <p>TOTARO의 {page.keyword} 서비스는 {page.meta}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            {page.faq.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">자주 묻는 질문</h2>
                <div className="space-y-4">
                  {page.faq.map((question, index) => {
                    const answer = generateFAQAnswer(question, page.keyword, page.meta)

                    return (
                      <details
                        key={index}
                        className="group p-6 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
                      >
                        <summary className="cursor-pointer font-semibold text-foreground flex items-center justify-between">
                          <span>{question}</span>
                          <span className="text-primary group-open:rotate-180 transition-transform">
                            ▼
                          </span>
                        </summary>
                        <div className="mt-4 text-muted-foreground leading-relaxed">
                          <p>{answer}</p>
                        </div>
                      </details>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Related Pages */}
            {relatedPages.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">관련 서비스</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {relatedPages.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/${related.slug}`}
                      className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-md transition-all group"
                    >
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                        {related.keyword}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {related.meta}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* CTA Section */}
            <section className="mt-12 p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-2xl border border-primary/20">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold text-foreground">
                  {page.keyword} 서비스가 필요하신가요?
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  TOTARO 팀이 당신의 브랜드를 위한 맞춤형 전략을 제안합니다.
                  지금 바로 상담을 신청하세요.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link
                    href="/#contact"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    무료 상담 신청
                  </Link>
                  <Link
                    href="/#pricing"
                    className="px-8 py-3 border border-border rounded-lg font-semibold hover:border-primary transition-colors"
                  >
                    요금제 보기
                  </Link>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  )
}
