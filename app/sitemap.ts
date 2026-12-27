import type { MetadataRoute } from 'next'

const paths = ['', '/saip-uncle', '/why-saip-uncle', '/area-guide', '/process', '/faq', '/area/gangbuk', '/area/incheon', '/area/anyang', '/area/ilsan']

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `https://lod.ai.kr${p}`, lastModified: '2026-12-28' }))
}
