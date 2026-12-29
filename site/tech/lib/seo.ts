// Metadata and breadcrumb helpers on top of @chirag127/seo. Paths here are site paths without the base path.
import { type BreadcrumbItem, buildMetadata, type SiteConfig } from '@chirag127/oriz-seo';
import type { Metadata } from 'next';
import { absoluteUrl, ORIGIN, SITE, SITE_URL, withBase } from './site.ts';

export const SEO_SITE: SiteConfig = {
  name: SITE.name,
  url: SITE_URL,
  tagline: SITE.tagline,
  description: SITE.description,
  locale: SITE.locale,
  defaultOgImage: 'og-default.png',
  icons: { icon: [{ url: withBase('/favicon.svg'), type: 'image/svg+xml' }] },
  manifest: false,
};

export interface PageMetaInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly type?: 'website' | 'article';
  readonly noindex?: boolean;
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
  readonly keywords?: readonly string[];
}

export function pageMetadata(input: PageMetaInput): Metadata {
  return buildMetadata({
    site: SEO_SITE,
    page: {
      title: input.title,
      description: input.description,
      path: withBase(input.path),
      type: input.type ?? 'website',
      noindex: input.noindex,
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      authors: input.type === 'article' ? [SITE.author] : undefined,
      keywords: input.keywords,
    },
  });
}

/** One breadcrumb step. `href` is a site path, or an absolute URL when `external` is set. */
export interface Crumb {
  readonly title: string;
  readonly href: string;
  readonly external?: boolean;
}

/** Oriz > Blog > Tech, the start of every trail. */
export function rootCrumbs(): Crumb[] {
  return [
    { title: 'Oriz', href: `${ORIGIN}/`, external: true },
    { title: 'Blog', href: `${ORIGIN}/blog/`, external: true },
    { title: 'Tech', href: '/' },
  ];
}

export function crumbsToJsonLdItems(crumbs: readonly Crumb[]): BreadcrumbItem[] {
  return crumbs.map((crumb) => ({
    name: crumb.title,
    url: crumb.external ? crumb.href : absoluteUrl(crumb.href),
  }));
}
