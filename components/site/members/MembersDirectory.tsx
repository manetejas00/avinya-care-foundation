'use client';

import * as React from 'react';
import { Search } from 'lucide-react';

export interface MemberName {
  name: string;
}

/**
 * Alphabetical member directory. Displays approved names only — never photos,
 * phone numbers, emails or addresses.
 */
export function MembersDirectory({ members }: { members: MemberName[] }) {
  const [query, setQuery] = React.useState('');

  const sorted = React.useMemo(
    () => [...members].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })),
    [members],
  );

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return sorted;
    return sorted.filter((member) => member.name.toLowerCase().includes(needle));
  }, [sorted, query]);

  const groups = React.useMemo(() => {
    const map = new Map<string, MemberName[]>();
    for (const member of filtered) {
      const letter = member.name.trim().charAt(0).toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(member);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const letters = React.useMemo(() => {
    const set = new Set<string>();
    for (const member of sorted) set.add(member.name.trim().charAt(0).toUpperCase());
    return Array.from(set).sort();
  }, [sorted]);

  if (sorted.length === 0) {
    return (
      <div className="rounded-[12px] border border-dashed border-line bg-white p-10 text-center">
        <h2 className="text-[1.1rem] font-extrabold text-navy-900">Member directory coming soon</h2>
        <p className="mx-auto mt-2 max-w-md text-[0.92rem] leading-relaxed text-muted">
          Approved member names will be listed here once consent is confirmed. Want to join? Membership is free — ask the team
          for the official membership form.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <label htmlFor="member-search" className="sr-only">
            Search members by name
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="member-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search member names"
            className="field-input h-11 pl-10"
          />
        </div>
        <p className="text-[0.85rem] font-semibold text-muted" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'member' : 'members'} shown
        </p>
      </div>

      <nav aria-label="Jump to members by initial" className="mt-4 flex flex-wrap gap-1.5">
        {letters.map((letter) => (
          <a
            key={letter}
            href={`#member-group-${letter}`}
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-[8px] border border-line bg-white px-2 text-[0.82rem] font-bold text-navy-900 hover:border-orange-300 hover:bg-orange-50"
          >
            {letter}
          </a>
        ))}
      </nav>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-[12px] border border-line bg-white p-5 text-[0.92rem] text-muted">
          No member names match your search.
        </p>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.map(([letter, items]) => (
            <section key={letter} id={`member-group-${letter}`} className="scroll-mt-24" aria-label={`Members starting with ${letter}`}>
              <h2 className="text-[1.1rem] font-extrabold text-navy-900">{letter}</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((member) => (
                  <li key={member.name} className="rounded-[10px] border border-line bg-white px-4 py-3 text-[0.95rem] font-semibold text-navy-900">
                    {member.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
