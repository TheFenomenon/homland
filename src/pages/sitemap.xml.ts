import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site';
import { PROPERTIES } from '../data/properties';

export const GET: APIRoute = () => {
  const staticPages = ['', '/about/', '/properties/', '/contact/', '/privacy-policy/'];
  const propertyPages = PROPERTIES.map((p) => `/properties/${p.slug}/`);
  const allPaths = [...staticPages, ...propertyPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (path) => `  <url>
    <loc>${new URL(path, SITE_CONFIG.seo.siteUrl).toString()}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};