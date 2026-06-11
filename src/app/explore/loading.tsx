import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";

export default function ExploreLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 space-y-6">
        <div className="space-y-2">
          <div className="h-9 w-48 animate-pulse rounded bg-muted" />
          <div className="h-5 w-64 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
      </div>
      <LoadingSkeleton count={12} />
    </div>
  );
}
