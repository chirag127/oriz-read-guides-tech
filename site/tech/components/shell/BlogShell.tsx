'use client';

import type { PagefindModule, SiteNav } from '@chirag127/layout';
import { OrizPageFrame } from '@chirag127/oriz-shell/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH, SITE } from '@/lib/site';

type PagefindWithOptions = PagefindModule & { options?: (options: object) => Promise<void> };

let pending: Promise<PagefindModule> | undefined;

/** Loads the Pagefind bundle on first search. Pagefind stores URLs without the base path, so baseUrl adds it. */
function loadPagefind(): Promise<PagefindModule> {
  pending ??= (async () => {
    const url = `${BASE_PATH}/pagefind/pagefind.js`;
    const mod = (await import(/* webpackIgnore: true */ url)) as PagefindWithOptions;
    await mod.options?.({ baseUrl: `${BASE_PATH}/` });
    await mod.init?.();
    return mod;
  })().catch((error: unknown) => {
    pending = undefined;
    throw error;
  });
  return pending;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    TE
  </span>
);

interface BlogShellProps {
  readonly nav: SiteNav;
  readonly footerCategories: readonly { title: string; href: string }[];
  readonly children: ReactNode;
}

/** Client wrapper around the oriz-kit shell: current path, next/link and the Pagefind search. */
export function BlogShell({ nav, footerCategories, children }: BlogShellProps) {
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  return (
    <div className="oriz-shell">
    <OrizPageFrame
      sidebar={{
        label: nav.label,
        items: [...(nav.items ?? []), ...(nav.bottomItems ?? [])].map((item) => ({
          label: item.title,
          href: item.href,
        })),
        groups: nav.groups?.map((group) => ({
          label: group.title,
          collapsible: true,
          open: group.defaultOpen,
          items: group.items.map((item) => ({ label: item.title, href: item.href })),
        })),
      }}
      currentPath={pathname}
      linkComponent={Link}
      header={{
        name: SITE.name,
        homeHref: '/',
        brandIcon: BRAND_ICON,
        searchLabel: 'Search tech guides',
        search: {
          loadPagefind,
          placeholder: 'Search tech guides…',
          onNavigate: (url) => {
            if (/^(?:https?:)?\/\//.test(url)) {
              window.location.assign(url);
            } else {
              const local = url === BASE_PATH || url.startsWith(`${BASE_PATH}/`)
                ? url.slice(BASE_PATH.length) || '/'
                : url;
              router.push(local);
            }
          },
        },
      }}
      footer={{
        name: SITE.name,
        blurb: SITE.description,
        columns: [
          { title: 'Topics', items: footerCategories.slice(0, 4).map((item) => ({ label: item.title, href: item.href })) },
          { title: 'More topics', items: footerCategories.slice(4).map((item) => ({ label: item.title, href: item.href })) },
          {
            title: 'Oriz',
            items: [
              { label: 'All blogs', href: 'https://oriz.in/blog/' },
              { label: 'Free tools', href: 'https://oriz.in/tools/' },
              { label: 'Glossary', href: '/glossary/' },
              { label: 'Privacy', href: 'https://oriz.in/legal/privacy/' },
              { label: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-tech' },
            ],
          },
        ],
        bottom: `© ${new Date().getFullYear()} Oriz by ${SITE.author}. General information only; check official sources before you buy, install or report.`,
      }}
    >
      {children}
    </OrizPageFrame>
    </div>
  );
}
