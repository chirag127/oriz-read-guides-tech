import { AdSlot } from '@chirag127/oriz-ads';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Pagination, PostList } from '@/components/listing/PostList';
import { inCategory, inSubcategory, PAGE_SIZE, pageSlice } from '@/lib/listing';
import type { Post } from '@/lib/posts';
import type { Route } from '@/lib/routes';
import { type Crumb, rootCrumbs } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { CATEGORIES, findCategory, findSubcategory } from '@/lib/taxonomy';

const LISTING_AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING ?? '';

function Chip({
  href,
  label,
  count,
}: {
  readonly href: string;
  readonly label: string;
  readonly count: number;
}) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors duration-150 hover:bg-accent motion-reduce:transition-none"
      >
        {label}
        <span className="text-xs text-muted-foreground">{count}</span>
      </Link>
    </li>
  );
}

function HomeIntro({ posts }: { readonly posts: readonly Post[] }) {
  const pillars = posts.filter((p) => p.frontmatter.type === 'pillar');
  return (
    <>
      <section className="grid gap-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{SITE.name}</h1>
        <p className="max-w-3xl text-lg text-muted-foreground">{SITE.description}</p>
      </section>
      <section aria-labelledby="topics" className="grid gap-4">
        <h2 id="topics" className="text-xl font-semibold">
          Topics
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/${category.slug}/`}
                className="block h-full min-w-0 rounded-xl border bg-card p-4 transition-colors duration-150 hover:border-foreground/30 hover:bg-accent/40 motion-reduce:transition-none"
              >
                <span className="font-semibold">{category.title}</span>
                <span className="ml-2 text-sm text-muted-foreground">
                  {inCategory(posts, category.slug).length} guides
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{category.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {pillars.length > 0 && (
        <section aria-labelledby="full-guides" className="grid gap-4">
          <h2 id="full-guides" className="text-xl font-semibold">
            Full guides
          </h2>
          <PostList posts={pillars} />
        </section>
      )}
    </>
  );
}

export function ListingView({
  route,
  posts,
}: {
  readonly route: Exclude<Route, { kind: 'post' }>;
  readonly posts: Post[];
}) {
  let crumbs: Crumb[] = rootCrumbs();
  let title = 'Latest tech guides';
  let description: string = SITE.description;
  let base = '/';
  let items = posts;
  let chips: { href: string; label: string; count: number }[] = [];

  if (route.kind === 'category' || route.kind === 'subcategory') {
    const category = findCategory(route.category);
    if (!category) throw new Error(`Unknown category ${route.category}`);
    crumbs = [...crumbs, { title: category.title, href: `/${category.slug}/` }];
    title = category.title;
    description = category.description;
    base = `/${category.slug}/`;
    items = inCategory(posts, category.slug);
    chips = category.subcategories
      .map((sub) => ({
        href: `/${category.slug}/${sub.slug}/`,
        label: sub.title,
        count: inSubcategory(posts, category.slug, sub.slug).length,
      }))
      .filter((chip) => chip.count > 0);
    if (route.kind === 'subcategory') {
      const sub = findSubcategory(route.category, route.subcategory);
      if (!sub) throw new Error(`Unknown subcategory ${route.subcategory}`);
      crumbs = [...crumbs, { title: sub.title, href: `/${category.slug}/${sub.slug}/` }];
      title = `${sub.title}`;
      description = `${sub.title} guides in ${category.title.toLowerCase()}.`;
      base = `/${category.slug}/${sub.slug}/`;
      items = inSubcategory(posts, category.slug, sub.slug);
    }
  }
  if (route.page > 1)
    crumbs = [...crumbs, { title: `Page ${route.page}`, href: `${base}page/${route.page}/` }];

  const shown = pageSlice(items, route.page, PAGE_SIZE);
  const showIntro = route.kind === 'home' && route.page === 1;

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-6xl gap-8 break-words">
      {route.kind !== 'home' && <Breadcrumbs items={crumbs} />}
      {showIntro ? (
        <HomeIntro posts={posts} />
      ) : (
        <header className="grid gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {title}
            {route.page > 1 ? `, page ${route.page}` : ''}
          </h1>
          <p className="max-w-3xl text-muted-foreground">{description}</p>
        </header>
      )}
      {route.kind === 'category' && chips.length > 0 && (
        <nav aria-label="Subtopics">
          <ul className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <Chip key={chip.href} {...chip} />
            ))}
          </ul>
        </nav>
      )}
      <section aria-labelledby="list" className="grid gap-4">
        <h2 id="list" className={showIntro ? 'text-xl font-semibold' : 'sr-only'}>
          {showIntro ? 'Latest guides' : `${items.length} guides`}
        </h2>
        <PostList posts={shown} />
      </section>
      <Pagination base={base} page={route.page} pages={route.pages} />
      <AdSlot slot={LISTING_AD_SLOT} />
    </div>
  );
}
