'use client';

import * as React from 'react';
import { CalendarDays, ExternalLink, Newspaper, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { fetchJson } from '@/lib/api';
import { NEWS_CATEGORIES, filterNews, normalizeNewsPayload, type NewsArticle } from '@/lib/news';
import { formatDate } from '@/lib/format';

const INITIAL_VISIBLE = 6;
const MORE_COUNT = 6;

function categoryOf(article: NewsArticle): string {
  if (article.category && (NEWS_CATEGORIES as readonly string[]).includes(article.category)) return article.category;
  return 'Care';
}

export function NewsSection() {
  const [articles, setArticles] = React.useState<NewsArticle[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState('All');
  const [visible, setVisible] = React.useState(INITIAL_VISIBLE);
  const [reading, setReading] = React.useState<NewsArticle | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await fetchJson<unknown>('/api/news');
      setArticles(normalizeNewsPayload(payload));
    } catch {
      setError('Health news is temporarily unavailable. Please check back soon.');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const filtered = React.useMemo(() => {
    if (!articles) return [];
    const scoped = filterNews(articles, tab);
    return scoped.map((article) => ({ ...article, category: categoryOf(article) }));
  }, [articles, tab]);

  const featured = tab === 'All' ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;
  const visibleRest = rest.slice(0, visible);

  return (
    <>
      <section id="news" className="section-space bg-paper-50 scroll-mt-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">
              <Newspaper className="h-4 w-4" aria-hidden="true" /> Healthcare &amp; oncology reading
            </p>
            <h2 className="display-title mt-3 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">Worldwide health &amp; cancer insights</h2>
            <p className="mx-auto mt-5 max-w-[62ch] text-[1.04rem] leading-relaxed text-muted">
              Selected external healthcare articles, including archived reports. Check each article’s publication date
              and original source.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="News categories">
            {['All', ...NEWS_CATEGORIES].map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={tab === category}
                onClick={() => {
                  setTab(category);
                  setVisible(INITIAL_VISIBLE);
                }}
                className={`h-10 rounded-[10px] border px-4 text-[0.85rem] font-semibold transition ${
                  tab === category
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-line bg-white text-navy-800 hover:border-navy-900/35'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10">
            {loading ? (
              <div className="grid gap-6 md:grid-cols-3" aria-live="polite" aria-label="Loading news stories">
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="animate-pulse rounded-2xl border border-line bg-white p-5">
                    <div className="h-40 rounded-xl bg-paper-200" />
                    <div className="mt-4 h-4 w-24 rounded bg-paper-200" />
                    <div className="mt-3 h-5 w-full rounded bg-paper-200" />
                    <div className="mt-2 h-5 w-2/3 rounded bg-paper-200" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-line bg-white p-10 text-center">
                <p className="text-base font-semibold text-navy-900">{error}</p>
                <Button type="button" variant="outline" className="mt-4" onClick={load}>
                  <RefreshCw className="h-4 w-4" aria-hidden="true" /> Try again
                </Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-line bg-white p-10 text-center">
                <h3 className="font-extrabold text-[1.2rem] text-navy-900">No stories in this category right now</h3>
                <p className="mx-auto mt-2 max-w-md text-[0.95rem] text-muted">
                  Try another topic or select All to see every available health article.
                </p>
                <Button type="button" variant="outline" className="mt-4" onClick={() => setTab('All')}>
                  Show all stories
                </Button>
              </div>
            ) : (
              <>
                {featured ? (
                  <article className="mb-8 grid overflow-hidden rounded-2xl border border-line bg-white shadow-soft md:grid-cols-[1.15fr_1fr]">
                    <div className="relative min-h-56 bg-paper-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featured.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                          (event.currentTarget as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-5 p-6 md:p-8">
                      <div>
                        <Badge tone="green">{featured.category}</Badge>
                        <h3 className="mt-3 font-extrabold text-[1.15rem] leading-tight text-navy-900">{featured.title}</h3>
                        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{featured.description}</p>
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-[0.8rem] text-muted">
                          {featured.source ? <span className="font-semibold text-navy-800">{featured.source}</span> : null}
                          {featured.publishedAt ? (
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                              {formatDate(featured.publishedAt)}
                            </span>
                          ) : null}
                        </div>
                        <Button type="button" variant="primary" className="mt-4" onClick={() => setReading(featured)}>
                          Read summary <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </article>
                ) : null}

                <div className="grid gap-6 md:grid-cols-3">
                  {visibleRest.map((article, index) => (
                    <article key={article.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
                      <div className="relative h-44 bg-paper-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={article.image}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                          onError={(event) => {
                            (event.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <Badge tone="orange">{article.category}</Badge>
                        <h3 className="mt-3 font-extrabold text-[1.18rem] leading-snug text-navy-900">{article.title}</h3>
                        <p className="mt-2 line-clamp-3 flex-1 text-[0.9rem] leading-relaxed text-muted">{article.description}</p>
                        <div className="mt-4 flex items-center justify-between gap-3 text-[0.78rem] text-muted">
                          <span className="truncate font-semibold text-navy-800">{article.source || 'Health desk'}</span>
                          <button
                            type="button"
                            className="shrink-0 font-semibold text-blue-700 underline underline-offset-4 hover:text-navy-900"
                            onClick={() => setReading(article)}
                            aria-label={`Read more: ${article.title}`}
                          >
                            Read more
                          </button>
                        </div>
                        {index >= 0 && article.publishedAt ? (
                          <p className="mt-1 text-[0.74rem] text-muted">{formatDate(article.publishedAt)}</p>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>

                {rest.length > visible ? (
                  <div className="mt-10 text-center">
                    <Button type="button" variant="outline" size="lg" onClick={() => setVisible((count) => count + MORE_COUNT)}>
                      Show more news stories ↓
                    </Button>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </section>

      <Dialog open={Boolean(reading)} onOpenChange={(open) => (!open ? setReading(null) : undefined)}>
        {reading ? (
          <DialogContent className="max-w-2xl">
            <div className="overflow-y-auto p-6">
              <DialogHeader>
                <Badge tone="green">{reading.category}</Badge>
                <DialogTitle className="mt-2">{reading.title}</DialogTitle>
                <DialogDescription>
                  {reading.source ? `${reading.source}` : 'External article'}
                  {reading.publishedAt ? ` · ${formatDate(reading.publishedAt)}` : ''}
                </DialogDescription>
              </DialogHeader>
              <div className="prose-editorial mt-4 text-[0.95rem]">
                <p>{reading.description || 'Open the original article for the full report.'}</p>
                <p className="text-[0.8rem] text-muted">
                  This summary is from an external publication. Verify details at the original source before relying on
                  them. Educational content only; not a diagnosis or a substitute for professional medical advice.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="primary" className="flex-1">
                  <a href={reading.url} target="_blank" rel="noopener noreferrer">
                    Open original article <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button type="button" variant="outline" className="flex-1" onClick={() => setReading(null)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
