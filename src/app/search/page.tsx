import { SearchBar } from "@/components/shared/SearchBar";

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Search</h1>
      <SearchBar />
      <div className="mt-8" id="search-results">
        {/* Results populated client-side */}
      </div>
    </div>
  );
}
