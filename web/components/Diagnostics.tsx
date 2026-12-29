"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { tests } from "../lib/tests";

const categories = [...new Set(tests.map((test) => test.category))].sort();
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const catalogue = tests.map((test) => ({
  test,
  keywords: normalize([test.name, test.category, test.sampleType, ...test.testsIncluded].join(" ")),
}));

export default function Diagnostics() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const keyword = normalize(query);
  const matches = catalogue.filter(({ test, keywords }) =>
    (!category || test.category === category) && keywords.includes(keyword)
  );

  return (
    <section aria-label="Diagnostic test directory" className="space-y-6">
      <div className="grid gap-4 rounded-2xl bg-emerald-50 p-5 md:grid-cols-[2fr_1fr]">
        <label className="min-w-0 font-semibold text-slate-900">
          Search tests and profiles
          <span className="relative mt-2 block">
            <Search aria-hidden="true" className="absolute top-3.5 left-4 size-5 text-emerald-800" />
            <input type="search" value={query} autoComplete="off"
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-12 w-full rounded-lg border border-slate-500 bg-white pr-3 pl-11 font-normal placeholder:text-slate-600"
              placeholder="Try CBC or thyroid" />
          </span>
        </label>
        <label className="min-w-0 font-semibold text-slate-900">
          Category
          <select className="mt-2 block min-h-12 w-full rounded-lg border border-slate-500 bg-white px-3 font-normal"
            value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-slate-700">{matches.length} of {tests.length} listings</p>
        <button type="button" className="min-h-11 font-semibold text-emerald-800 underline underline-offset-4"
          onClick={() => { setQuery(""); setCategory(""); }}>
          Clear filters
        </button>
      </div>
      <p className="leading-relaxed text-slate-700">
        These are indicative prices. Confirm the laboratory, final charges, sample collection, preparation and reporting time before you travel.
        Ask a clinician which tests you need and who will review your results.
      </p>
      {!matches.length && (
        <p className="bg-slate-50 p-6">
          Try a shorter test name or clear the category. You can also{" "}
          <Link className="font-semibold text-emerald-800 underline" href="/assistance">ask for help finding a test</Link>.
        </p>
      )}
      <ul className="grid gap-x-8 md:grid-cols-2">
        {matches.map(({ test }) => (
          <li key={test.id} className="min-w-0 border-t border-slate-200">
            <Link prefetch={false} href={`/test/${test.id}`} className="group block h-full py-6">
              <span className="text-sm font-medium text-emerald-800">{test.category}</span>
              <span className="my-2 flex justify-between gap-4">
                <span className="text-lg font-semibold text-slate-950 group-hover:underline">{test.name}</span>
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-emerald-800" />
              </span>
              <span className="text-sm text-slate-700">{test.sampleType} · ₹{test.price.toLocaleString("en-IN")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
