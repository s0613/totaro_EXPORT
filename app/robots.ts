import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const host = 'https://totaro.co.kr'
  return {
    sitemap: [`${host}/sitemap.xml`],
    rules: [
      // 기본 정책
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/admin', '/private', '/drafts'] },

      // 검색엔진(허용)
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Googlebot-Image', allow: '/' },
      { userAgent: 'Googlebot-Video', allow: '/' },
      { userAgent: 'Googlebot-News', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'Applebot', allow: '/' },
      { userAgent: 'Amazonbot', allow: '/' },

      // 학습 옵트아웃(허용/차단은 정책에 따라 변경 가능)
      { userAgent: 'Google-Extended',   disallow: '/' },   // Google 학습 확장
      { userAgent: 'Applebot-Extended', disallow: '/' },   // Apple 학습 확장

      // OpenAI
      { userAgent: 'GPTBot',        disallow: '/' },       // 모델 학습 크롤러
      { userAgent: 'OAI-SearchBot', allow: '/' },          // 검색/조회용
      { userAgent: 'ChatGPT-User',  allow: '/' },          // 사용자 요청형 페처

      // Anthropic
      { userAgent: 'ClaudeBot',   disallow: '/' },         // 모델 학습 크롤러
      { userAgent: 'Claude-User', allow: '/' },            // 사용자 요청형 페처

      // Perplexity
      { userAgent: 'PerplexityBot',  allow: '/' },
      { userAgent: 'Perplexity-User', allow: '/' },        // 일부 시나리오에서 robots 미준수 가능성, WAF로 보완

      // 공용 크롤러(학습 데이터 경로로 자주 쓰이는 크롤러 차단)
      { userAgent: 'CCBot',      disallow: '/' },          // Common Crawl
      { userAgent: 'anthropic-ai', disallow: '/' },        // 구형 Anthropic
      { userAgent: 'cohere-ai',  disallow: '/' },
      { userAgent: 'Bytespider', disallow: '/' },          // ByteDance(TikTok)
      { userAgent: 'Diffbot',    disallow: '/' },
      { userAgent: 'FacebookBot', disallow: '/' },
      { userAgent: 'ImagesiftBot', disallow: '/' },
      { userAgent: 'Omgilibot',  disallow: '/' },
      { userAgent: 'Scrapy',     disallow: '/' },
    ],
  }
}
