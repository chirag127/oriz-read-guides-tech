import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { readingMinutes } from '@/lib/posts';
import { formatDate } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

export function PostCard({ post }: { readonly post: Post }) {
  const fm = post.frontmatter;
  const sub = findSubcategory(fm.category, fm.subcategory);
  return (
    <li className="min-w-0 break-words rounded-xl border bg-card p-5 transition-colors duration-150 hover:border-foreground/30 hover:bg-accent/40 motion-reduce:transition-none">
      <p className="mb-1 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
        {fm.type === 'pillar' && (
          <span className="rounded-full bg-primary px-2 py-0.5 text-primary-foreground">Full guide</span>
        )}
        <span>
          {findCategory(fm.category)?.title}
          {sub ? ` / ${sub.title}` : ''}
        </span>
      </p>
      <h3 className="text-lg font-semibold leading-snug">
        <Link href={`/${fm.slug}/`} className="hover:underline">
          {fm.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{fm.description}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        Updated <time dateTime={fm.updated}>{formatDate(fm.updated)}</time> · {readingMinutes(post.body)} min
        read
      </p>
    </li>
  );
}

export function PostList({ posts }: { readonly posts: readonly Post[] }) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No guides here yet. New guides are added every week.</p>;
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={post.frontmatter.slug} post={post} />
      ))}
    </ul>
  );
}

/** Previous / next links. `base` is the first page's path, for example `/cars/`. */
export function Pagination({
  base,
  page,
  pages,
}: {
  readonly base: string;
  readonly page: number;
  readonly pages: number;
}) {
  if (pages <= 1) return null;
  const href = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
  const link = 'inline-flex min-h-11 items-center justify-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent';
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link className={link} href={href(page - 1)} rel="prev">
          Previous
        </Link>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${link} bg-muted text-foreground`}>
            {n}
          </span>
        ) : (
          <Link key={n} className={link} href={href(n)}>
            {n}
          </Link>
        ),
      )}
      {page < pages && (
        <Link className={link} href={href(page + 1)} rel="next">
          Next
        </Link>
      )}
    </nav>
  );
}
