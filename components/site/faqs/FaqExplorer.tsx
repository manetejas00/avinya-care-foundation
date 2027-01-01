'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, Phone, Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/content/faqs';
import { BRAND } from '@/content/brand';
import { Input, Label } from '@/components/ui/field';

export function FaqExplorer() {
  const [category, setCategory] = React.useState('All');
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!needle) return true;
      return `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(needle);
    });
  }, [category, query]);

  const groups = React.useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const item of filtered) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <section className="section-space bg-paper-50" aria-label="Frequently asked questions">
      <div className="container-site">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <Label htmlFor="faq-search" className="sr-only">Search FAQs</Label>
            <Search className="pointer-events-none absolute left-3.5 top-[34px] h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <Input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions…"
              className="h-11 pl-10"
            />
          </div>
          <p className="text-[0.85rem] font-semibold text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'answer' : 'answers'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
          {FAQ_CATEGORIES.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`h-10 rounded-[10px] border px-4 text-[0.84rem] font-semibold transition-colors ${category === name ? 'border-navy-900 bg-navy-900 text-white' : 'border-line bg-white text-navy-800 hover:border-orange-200 hover:bg-orange-50'}`}
            >
              {name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-line bg-white p-12 text-center">
            <h2 className="text-[1.15rem] font-extrabold text-navy-900">No answers found</h2>
            <p className="mx-auto mt-2 max-w-md text-[0.92rem] text-muted">
              No FAQs match your search. Try another keyword, or contact the team and we will help directly.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => { setQuery(''); setCategory('All'); }} className="inline-flex h-10 items-center rounded-[10px] border border-line bg-white px-4 text-[0.85rem] font-bold text-navy-900 hover:bg-paper-100">
                Clear search
              </button>
              <Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-orange-500 px-4 text-[0.85rem] font-bold text-white hover:bg-orange-600">
                <Phone className="h-4 w-4" aria-hidden="true" /> Contact the team
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {groups.map(([groupName, items]) => (
              <div key={groupName}>
                <h2 className="text-[1rem] font-extrabold text-navy-900">{groupName}</h2>
                <div className="mt-4 divide-y divide-line rounded-card border border-line bg-white">
                  {items.map((item) => (
                    <details key={item.question} className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy-900 marker:content-none [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <ChevronDown className="h-5 w-5 shrink-0 text-orange-600 transition-transform duration-150 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-muted">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-card border border-line bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[1.05rem] font-extrabold text-navy-900">Still need help?</h2>
            <p className="mt-1 text-[0.9rem] text-muted">
              Call {BRAND.phoneDisplay} ({BRAND.hours}) or send a message through the contact page.
            </p>
          </div>
          <a href={BRAND.phoneTel} className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-orange-500 px-5 text-[0.88rem] font-bold text-white hover:bg-orange-600">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call the team
          </a>
        </div>
      </div>
    </section>
  );
}
