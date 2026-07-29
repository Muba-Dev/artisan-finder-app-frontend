"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search as SearchIcon, MapPin, X, ArrowUpDown, Star } from "lucide-react";
import { api } from "@/lib/api";
import type { ArtisanProfile } from "@/types";
import ArtisanCard from "@/components/ArtisanCard";

const CATEGORIES = ["Plumber", "Electrician", "Carpenter", "Tailor", "Painter", "Mechanic", "Mason", "Welder"];

const SORT_OPTIONS = [
  { value: "rating", label: "Highest rated" },
  { value: "rate_asc", label: "Lowest rate" },
  { value: "rate_desc", label: "Highest rate" },
] as const;

function SearchPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [sort, setSort] = useState("rating");
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchArtisans = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (category) params.set("category", category);
      if (city) params.set("city", city);

      let data = await api.get<ArtisanProfile[]>(`/api/artisans?${params.toString()}`);

      if (sort === "rate_asc") data.sort((a, b) => a.hourlyRate - b.hourlyRate);
      else if (sort === "rate_desc") data.sort((a, b) => b.hourlyRate - a.hourlyRate);
      else data.sort((a, b) => b.rating - a.rating);

      setArtisans(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load artisans.");
    } finally {
      setLoading(false);
    }
  }, [search, category, city, sort]);

  useEffect(() => {
    fetchArtisans();
  }, [fetchArtisans]);

  function applyFilters(e?: React.FormEvent) {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (city) params.set("city", city);
    router.push(`/search?${params.toString()}`);
    fetchArtisans();
  }

  function clearFilter(key: "search" | "category" | "city") {
    if (key === "search") setSearch("");
    if (key === "category") setCategory("");
    if (key === "city") setCity("");
    setTimeout(fetchArtisans, 0);
  }

  const hasActiveFilters = search || category || city;

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-b from-emerald-50 to-surface px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">Find an artisan</h1>
          <p className="mt-2 text-gray-500">Browse trusted professionals near you.</p>

          <form onSubmit={applyFilters} className="mt-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-gray-200 px-3.5 focus-within:border-emerald-500">
              <SearchIcon size={16} className="shrink-0 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by trade or keyword"
                className="w-full py-2.5 text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-emerald-500"
            >
              <option value="">All trades</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3.5 focus-within:border-emerald-500 sm:w-44">
              <MapPin size={16} className="shrink-0 text-gray-400" />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="w-full py-2.5 text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 hover:shadow-lg"
            >
              <SearchIcon size={16} />
              Search
            </button>
          </form>

          {/* Active filters */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-gray-500">Filters:</span>
              {search && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  {search}
                  <button onClick={() => clearFilter("search")}><X size={12} /></button>
                </span>
              )}
              {category && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  {category}
                  <button onClick={() => clearFilter("category")}><X size={12} /></button>
                </span>
              )}
              {city && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  {city}
                  <button onClick={() => clearFilter("city")}><X size={12} /></button>
                </span>
              )}
              <button
                onClick={() => { setSearch(""); setCategory(""); setCity(""); }}
                className="text-xs font-medium text-gray-500 underline transition hover:text-red-600"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Category pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(category === cat ? "" : cat); }}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              {loading ? "Searching..." : `${artisans.length} artisan${artisans.length !== 1 ? "s" : ""} found`}
            </p>
            <div className="flex items-center gap-2">
              <ArrowUpDown size={14} className="text-gray-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-700 outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-44 animate-pulse rounded-2xl bg-gray-100" />
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                <p className="font-semibold text-red-700">{error}</p>
                <button onClick={fetchArtisans} className="mt-3 text-sm font-medium text-red-600 underline">
                  Try again
                </button>
              </div>
            ) : artisans.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 p-16 text-center">
                <SearchIcon size={40} className="mx-auto text-gray-300" />
                <p className="mt-4 font-semibold text-gray-700">No artisans match your filters</p>
                <p className="mt-1 text-sm text-gray-500">Try a different trade, city, or keyword.</p>
                <button
                  onClick={() => { setSearch(""); setCategory(""); setCity(""); }}
                  className="mt-4 inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-600"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {artisans.map((artisan) => (
                  <ArtisanCard key={artisan.id} artisan={artisan} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">Loading…</div>}>
      <SearchPageInner />
    </Suspense>
  );
}
