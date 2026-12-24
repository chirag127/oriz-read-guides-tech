'use client';

import { SiteShell as KitShell, type PagefindModule, type SiteNav } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  return (
    <KitShell
      brand={{ name: SITE.name, href: '/', icon: BRAND_ICON }}
      nav={nav}
      currentPath={pathname}
      linkComponent={Link}
      contentWidth="full"
      settingsHref={false}
      search={{ loadPagefind, placeholder: 'Search tech guides…', label: 'Search tech guides' }}
      footer={{
        brandName: SITE.name,
        tagline: SITE.description,
        columns: [
          { title: 'Topics', items: footerCategories.slice(0, 4) },
          { title: 'More topics', items: footerCategories.slice(4) },
          {
            title: 'Oriz',
            items: [
              { title: 'All blogs', href: 'https://oriz.in/blog/' },
              { title: 'Free tools', href: 'https://oriz.in/tools/' },
              { title: 'Glossary', href: '/glossary/' },
              { title: 'Privacy', href: 'https://oriz.in/legal/privacy/' },
              { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-tech' },
            ],
          },
        ],
        bottom: `© ${new Date().getFullYear()} Oriz by ${SITE.author}. General information only; check official sources before you buy, install or report.`,
      }}
    >
      {children}
    </KitShell>
  );
}
