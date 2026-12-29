import { breadcrumbListJsonLd, JsonLd } from '@chirag127/oriz-seo';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { type Crumb, crumbsToJsonLdItems } from '@/lib/seo';

/** Visible trail plus BreadcrumbList JSON-LD. The last crumb is the current page. */
export function Breadcrumbs({ items }: { readonly items: readonly Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="no-print" data-pagefind-ignore="all">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <li key={`${item.href}:${item.title}`} className="inline-flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {last ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {item.title}
                  </span>
                ) : item.external ? (
                  <a href={item.href} className="hover:text-foreground hover:underline">
                    {item.title}
                  </a>
                ) : (
                  <Link href={item.href} className="hover:text-foreground hover:underline">
                    {item.title}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbListJsonLd(crumbsToJsonLdItems(items))} />
    </>
  );
}
