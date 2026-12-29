import { AdSlot } from '@chirag127/oriz-ads';
import { articleJsonLd, faqPageJsonLd, JsonLd, type JsonLdObject } from '@chirag127/oriz-seo';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PostCard } from '@/components/listing/PostList';
import { mdxComponents } from '@/components/mdx/components';
import { pillarContext, relatedPosts } from '@/lib/listing';
import { compilePost } from '@/lib/mdx';
import { type Post, readingMinutes } from '@/lib/posts';
import type { TocItem } from '@/lib/remark';
import { rootCrumbs } from '@/lib/seo';
import { absoluteUrl, formatDate, SITE } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

const ARTICLE_AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? '';

function TocList({ items }: { readonly items: readonly TocItem[] }) {
  return (
    <ol className="grid gap-1.5 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.depth === 3 ? 'pl-4' : ''}>
          <a
            href={`#${item.id}`}
            className="text-muted-foreground transition-colors duration-150 hover:text-foreground hover:underline motion-reduce:transition-none"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export async function PostView({
  post,
  all,
  slugs,
}: {
  readonly post: Post;
  readonly all: readonly Post[];
  readonly slugs: ReadonlySet<string>;
}) {
  const fm = post.frontmatter;
  const { Content, toc, faq } = await compilePost(post);
  const category = findCategory(fm.category);
  const sub = findSubcategory(fm.category, fm.subcategory);
  const crumbs = [
    ...rootCrumbs(),
    ...(category ? [{ title: category.title, href: `/${category.slug}/` }] : []),
    ...(category && sub ? [{ title: sub.title, href: `/${category.slug}/${sub.slug}/` }] : []),
    { title: fm.title, href: `/${fm.slug}/` },
  ];
  const related = relatedPosts(post, all, 4);
  const { pillar, supporting } = pillarContext(post, all);
  const url = absoluteUrl(`/${fm.slug}/`);
  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: fm.title,
      description: fm.description,
      url,
      datePublished: fm.published,
      dateModified: fm.updated,
      authorName: fm.author,
      publisherName: 'Oriz',
    }),
  ];
  if (faq.length > 0) jsonLd.push(faqPageJsonLd(faq));
  const tocItems = toc.filter((item) => item.depth === 2 || toc.length <= 30);

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-10">
      <div className="min-w-0 max-w-3xl flex-1">
        <Breadcrumbs items={crumbs} />
        <JsonLd data={jsonLd} />
        <article data-pagefind-body className="mt-6">
          <header className="grid gap-3">
            <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {fm.type === 'pillar' && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                  Full guide
                </span>
              )}
              {category && sub && (
                <Link href={`/${category.slug}/${sub.slug}/`} className="hover:underline">
                  {category.title} / {sub.title}
                </Link>
              )}
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{fm.title}</h1>
            <p className="text-lg text-muted-foreground">{fm.description}</p>
            <p className="text-sm text-muted-foreground" data-pagefind-ignore="all">
              By {fm.author} · Updated <time dateTime={fm.updated}>{formatDate(fm.updated)}</time> · Facts
              last checked <time dateTime={fm.lastChecked}>{formatDate(fm.lastChecked)}</time> ·{' '}
              {readingMinutes(post.body)} min read
            </p>
          </header>

          <section
            aria-labelledby="tldr"
            className="mt-6 rounded-xl border-l-4 border-primary bg-muted/60 p-4"
          >
            <h2 id="tldr" className="text-sm font-semibold uppercase tracking-wide">
              TL;DR
            </h2>
            <p className="mt-2 leading-relaxed">{fm.tldr}</p>
          </section>

          {tocItems.length > 0 && (
            <details className="mt-6 rounded-xl border p-4" data-pagefind-ignore="all">
              <summary className="cursor-pointer font-semibold">Table of contents</summary>
              <div className="mt-3">
                <TocList items={tocItems} />
              </div>
            </details>
          )}

          <div className="post-body mt-8">
            <Content components={mdxComponents(slugs)} />
          </div>

          <section
            aria-labelledby="sources"
            className="mt-12 rounded-xl border p-4"
            data-pagefind-ignore="all"
          >
            <h2 id="sources" className="font-semibold">
              Sources
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Checked on {formatDate(fm.lastChecked)}. Rules and prices change, so confirm on the official
              page before you act.
            </p>
            <ol className="mt-3 grid list-decimal gap-1 pl-5 text-sm">
              {fm.sources.map((source) => (
                <li key={source}>
                  <a
                    href={source}
                    rel="noopener noreferrer"
                    className="break-all underline underline-offset-2"
                  >
                    {hostOf(source)}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </article>

        <div data-pagefind-ignore="all" className="mt-10 grid gap-8">
          {pillar && (
            <p className="rounded-xl border p-4">
              This guide is part of the full guide{' '}
              <Link
                href={`/${pillar.frontmatter.slug}/`}
                className="font-medium underline underline-offset-2"
              >
                {pillar.frontmatter.title}
              </Link>
              .
            </p>
          )}
          {supporting.length > 0 && (
            <section aria-labelledby="in-this-guide" className="grid gap-3">
              <h2 id="in-this-guide" className="text-xl font-semibold">
                More guides on {category?.title.toLowerCase()}
              </h2>
              <ul className="grid list-disc gap-1 pl-5">
                {supporting.map((p) => (
                  <li key={p.frontmatter.slug}>
                    <Link href={`/${p.frontmatter.slug}/`} className="underline underline-offset-2">
                      {p.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!fm.sensitive && <AdSlot slot={ARTICLE_AD_SLOT} />}
          {related.length > 0 && (
            <section aria-labelledby="related" className="grid gap-4">
              <h2 id="related" className="text-xl font-semibold">
                Related guides
              </h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {related.map((p) => (
                  <PostCard key={p.frontmatter.slug} post={p} />
                ))}
              </ul>
            </section>
          )}
          <p className="text-sm text-muted-foreground">
            {SITE.name} explains rules and costs in plain words. It is general information, not legal, tax or
            financial advice.
          </p>
        </div>
      </div>

      {tocItems.length > 0 && (
        <aside aria-label="On this page" className="hidden w-60 shrink-0 xl:block" data-pagefind-ignore="all">
          <p className="mb-3 text-sm font-semibold">On this page</p>
          <TocList items={tocItems} />
        </aside>
      )}
    </div>
  );
}
