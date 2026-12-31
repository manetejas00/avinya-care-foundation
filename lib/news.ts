export const NEWS_CATEGORIES = ['Cancer Research', 'Early Detection', 'Prevention', 'Treatment', 'Care'] as const;

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  image: string;
  source: string;
  publishedAt: string;
  category: string;
  provider?: string;
}

function normaliseSource(source: unknown): string {
  if (typeof source === 'string') return source;
  if (source && typeof source === 'object' && typeof (source as { name?: unknown }).name === 'string') {
    return (source as { name: string }).name;
  }
  return '';
}

export function normalizeNewsPayload(payload: unknown): NewsArticle[] {
  const records =
    payload && typeof payload === 'object' && Array.isArray((payload as { articles?: unknown }).articles)
      ? ((payload as { articles: unknown[] }).articles ?? [])
      : [];

  const seen = new Set<string>();
  const list: NewsArticle[] = [];

  records.forEach((raw, index) => {
    if (!raw || typeof raw !== 'object') return;
    const item = raw as Record<string, unknown>;
    const title = String(item.title || '').trim();
    const url = String(item.url || '').trim();
    if (!title || !url) return;
    const key = `${title.toLowerCase()}|${url}`;
    if (seen.has(key)) return;
    seen.add(key);

    list.push({
      id: String(item.id || url || `news-${index}`),
      title,
      description: String(item.description || '').trim(),
      url,
      image: String(item.urlToImage || item.image || '/assets/images/news/news-placeholder.webp'),
      source: normaliseSource(item.source),
      publishedAt: String(item.publishedAt || ''),
      category: typeof item.category === 'string' ? item.category : '',
      provider: typeof item.apiProvider === 'string' ? item.apiProvider : undefined,
    });
  });

  return list;
}

export function filterNews(articles: NewsArticle[], category: string): NewsArticle[] {
  if (!category || category === 'All') return articles;
  return articles.filter((article) => article.category === category);
}
