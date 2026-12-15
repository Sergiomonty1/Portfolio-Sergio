import type { MetadataRoute } from 'next'

// La dirección buena del portfolio. Las secciones (#about, #projects...) son la misma página:
// Google ignora lo que va detrás de «#», así que solo va la portada.
const baseUrl = 'https://portfolio-sergio-taupe.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
