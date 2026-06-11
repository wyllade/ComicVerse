"use client";

import { useState, useEffect } from "react";
import { useSearchStore } from "@/stores/useSearchStore";
import { useDebounce } from "@/hooks/useDebounce";
import { FilterBar } from "@/components/shared/FilterBar";
import { SeriesCard } from "@/components/cards/SeriesCard";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { TypesenseSeries } from "@/types/typesense";

export default function ExplorePage() {
  const { query, setQuery, type, sort, page } = useSearchStore();
  const debouncedQuery = useDebounce(query, 300);

  const [results, setResults] = useState<TypesenseSeries[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        let url = `/api/search?collection=series&q=${encodeURIComponent(debouncedQuery)}&page=${page}&per_page=20`;
        if (sort) url += `&sort_by=${sort}:desc`;
        if (type) url += `&filter_by=type:${type}`;

        const res = await fetch(url);
        const data = await res.json();
        if (cancelled) return;
        setResults(data.hits?.map((h: { document: TypesenseSeries }) => h.document) || []);
        setTotal(data.found || 0);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [debouncedQuery, type, sort, page]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Explore Series</h1>
          <p className="mt-1 text-muted-foreground">
            Discover {total > 0 ? `${total}+` : ""} series across all genres
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by title, genre, author..."
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <FilterBar />
      </div>

      {loading ? (
        <LoadingSkeleton count={12} />
      ) : results.length === 0 ? (
        <EmptyState
          title="No series found"
          description="Try adjusting your filters or search query"
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {results.map((series) => (
            <SeriesCard key={series.id} series={series as never} />
          ))}
        </div>
      )}

      {total > 20 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: Math.min(Math.ceil(total / 20), 10) }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => useSearchStore.getState().setPage(i + 1)}
              className={`rounded-md px-3 py-1 text-sm ${
                page === i + 1
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
