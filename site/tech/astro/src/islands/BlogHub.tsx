import { ArrowRight, Clock, Calendar, Search, Laptop, Code, Smartphone, AppWindow, Shield, Accessibility, AlertTriangle, ShoppingCart, BookOpen } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@chirag127/oriz-ui/badge';
import { Button } from '@chirag127/oriz-ui/button';
import { Card, CardContent } from '@chirag127/oriz-ui/card';
import { Input } from '@chirag127/oriz-ui/input';
import { Label } from '@chirag127/oriz-ui/label';
type P = { t: string; d: string; c: string; ct: string; u: string; date: string; m: number; ts: number; isNew?: boolean };
type Cat = { c: string; ct: string; n: number };
const ICONS: Record<string, any> = { 'computers-and-home-tech': Laptop, 'developer-and-web': Code, 'phones-and-wearables': Smartphone, 'devices-and-apps': AppWindow, 'privacy-and-security': Shield, 'productivity-and-accessibility': Accessibility, 'scams-and-fraud': AlertTriangle, 'smart-buying-india': ShoppingCart };
export const Icon = ({ c }: { c: string }) => { const I = ICONS[c] ?? BookOpen; return <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><I className="size-5" aria-hidden="true" /></span>; };
const Meta = ({ p }: { p: P }) => <span className="flex flex-wrap items-center gap-3 text-sm text-foreground/75"><span className="inline-flex items-center gap-1"><Calendar className="size-3.5" aria-hidden="true" />{p.date}</span><span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />{p.m} min read</span>{p.isNew && <Badge>New</Badge>}</span>;
const cardLink = 'block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring';
const cardHover = 'h-full transition hover:ring-primary hover:shadow-md';
export default function BlogHub({ posts, cats, base }: { posts: P[]; cats: Cat[]; base: string }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  const newest = Math.max(...posts.map((p) => p.ts)); const spread = posts.some((p) => newest - p.ts > 7 * 864e5);
  posts = posts.map((p) => ({ ...p, isNew: spread && newest - p.ts < 7 * 864e5 }));
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !(e.target instanceof HTMLInputElement))) { e.preventDefault(); document.getElementById('hub-q')?.focus(); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const hits = useMemo(() => { const s = q.trim().toLowerCase(); return posts.filter((p) => (!cat || p.c === cat) && (!s || (p.t + ' ' + p.d).toLowerCase().includes(s))); }, [q, cat, posts]);
  const filtering = q.trim() !== '' || cat !== '';
  const chipCls = 'h-auto min-h-11 shrink-0 snap-start gap-1.5 rounded-full px-4';
  return <div>
    <div className="relative mx-auto mb-4 max-w-2xl"><Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-foreground/60" aria-hidden="true" />
      <Label htmlFor="hub-q" className="sr-only">Search guides</Label>
      <Input id="hub-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${posts.length} guides`} className="h-12 pl-11 pr-16 text-base" /><kbd aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border bg-muted px-1.5 text-xs sm:block">Ctrl K</kbd></div>
    <div role="group" aria-label="Filter by category" className="sticky top-0 z-30 -mx-4 mb-8 flex snap-x gap-2 overflow-x-auto lg:flex-wrap [mask-image:linear-gradient(to_right,black_90%,transparent)] lg:[mask-image:none] bg-background/95 px-4 py-2 backdrop-blur lg:top-14">
      <Button type="button" variant={!cat ? 'default' : 'outline'} aria-pressed={!cat} className={chipCls} onClick={() => setCat('')}>All</Button>
      {cats.map((k) => <Button key={k.c} type="button" variant={cat === k.c ? 'default' : 'outline'} aria-pressed={cat === k.c} className={chipCls} onClick={() => setCat(cat === k.c ? '' : k.c)}>{k.ct} <span className="tabular-nums opacity-80">{k.n}</span></Button>)}
    </div>
    {filtering ? <section aria-live="polite"><h2 className="mb-4 text-xl font-semibold">{hits.length} {hits.length === 1 ? 'guide' : 'guides'} found</h2>
      <ul className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))]">{hits.map((p) => <li key={p.u}><a href={p.u} className={cardLink}><Card size="sm" className={cardHover}><CardContent><span className="mb-2 block text-sm font-medium text-primary">{p.ct}</span><span className="mb-2 block text-lg font-semibold leading-snug">{p.t}</span><span className="mb-3 line-clamp-2 block text-foreground/80">{p.d}</span><Meta p={p} /></CardContent></Card></a></li>)}</ul>
      {hits.length === 0 && <p className="text-foreground/80">No guide matches. Try a shorter word.</p>}</section>
    : <Sections posts={posts} cats={cats} base={base} />}
  </div>;
}
function Sections({ posts, cats, base }: { posts: P[]; cats: Cat[]; base: string }) {
  const latest = [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date)); const [f, ...rest] = latest;
  return <>
    <section aria-labelledby="latest" className="mb-12"><h2 id="latest" className="mb-4 text-2xl font-semibold">Latest guides</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <a href={f.u} className={`${cardLink} lg:col-span-2 lg:row-span-2`}><Card className={`${cardHover} bg-gradient-to-br from-primary/10 to-card`}><CardContent><span className="mb-3 flex items-center gap-2 text-sm font-medium text-primary"><Icon c={f.c} />Featured · {f.ct}</span><span className="mb-3 block text-2xl font-bold leading-tight md:text-3xl">{f.t}</span><span className="mb-4 line-clamp-3 block text-lg text-foreground/80">{f.d}</span><Meta p={f} /></CardContent></Card></a>
        {rest.slice(0, 2).map((p) => <a key={p.u} href={p.u} className={cardLink}><Card size="sm" className={cardHover}><CardContent><span className="mb-2 block text-sm font-medium text-primary">{p.ct}</span><span className="mb-2 line-clamp-2 block text-lg font-semibold leading-snug">{p.t}</span><Meta p={p} /></CardContent></Card></a>)}
      </div></section>
    <h2 className="mb-4 text-2xl font-semibold">Browse by topic</h2>
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))]">{cats.map((k) => { const list = posts.filter((p) => p.c === k.c);
      return <Card key={k.c} id={k.c} size="sm" className="scroll-mt-32 shadow-sm"><CardContent className="flex h-full flex-col">
        <h3 className="mb-3 flex items-center gap-3 text-lg font-semibold"><Icon c={k.c} /><a href={`${base}${k.c}/`} className="hover:text-primary hover:underline underline-offset-4">{k.ct}</a><Badge variant="secondary" className="ml-auto tabular-nums">{k.n}</Badge></h3>
        <ul className="divide-y">{list.slice(0, 3).map((p) => <li key={p.u}><a href={p.u} className="block py-2.5 hover:text-primary"><span className="block font-medium leading-snug underline-offset-4 hover:underline">{p.t}</span><span className="mt-1 block text-sm text-foreground/75">{p.date} · {p.m} min{p.isNew ? ' · New' : ''}</span></a></li>)}</ul>
        {k.n > 3 && <Button asChild variant="link" className="mt-auto h-auto min-h-11 justify-start px-0"><a href={`${base}${k.c}/`}>View all {k.n} guides <ArrowRight className="size-4" aria-hidden="true" /></a></Button>}
      </CardContent></Card>; })}</div>
  </>;
}
