// sitemap.xml at oriz.in/blog/tech/sitemap.xml. robots.txt is served by the oriz.in root site.
import { buildSitemap } from '@chirag127/oriz-seo';
import type { MetadataRoute } from 'next';
import { siteData } from '@/lib/data';
import { inCategory } from '@/lib/listing';
import { routePath } from '@/lib/routes';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const { posts, routes, bySlug } = siteData();
  const pages = routes
    .filter((route) => route.kind !== 'category' || inCategory(posts, route.category).length > 0)
    .map((route) => {
      const path = routePath(route).slice(1);
      if (route.kind === 'post') {
        return { path, lastModified: bySlug.get(route.slug)?.frontmatter.updated };
      }
      return { path };
    });
  return buildSitemap([...pages, { path: 'glossary/' }], { baseUrl: SITE_URL });
}
