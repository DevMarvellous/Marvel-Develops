import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/admin/', '/api/', '/start']

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: disallowed,
      },
    ],
    sitemap: 'https://marveldevelops.com/sitemap.xml',
    host: 'https://marveldevelops.com',
  }
}
