import type { MetadataRoute } from 'next'
import { keywords } from '@/data/keywords'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://totaro.co.kr' // 배포 후 실제 도메인으로 유지
  const now = new Date()

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`,         lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/privacy`,  lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`,    lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/editorial`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${base}/references`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/changelog`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ]

  // SEO pages - dynamically generated from keywords data
  const seoPageUrls: MetadataRoute.Sitemap = keywords.map((page) => ({
    url: `${base}/${page.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9, // Higher priority for keyword pages
  }))

  return [...staticPages, ...seoPageUrls]
}
