import { Hero } from "@/components/shared/Hero";
import { Section } from "@/components/shared/Section";
import { SeriesCard } from "@/components/cards/SeriesCard";
import { getTrending, getHighestRated, getNewest } from "@/lib/sanity";
import type { SanitySeries } from "@/types/sanity";

export default async function HomePage() {
  const [trending, highestRated, newest] = await Promise.all([
    getTrending(),
    getHighestRated(),
    getNewest(),
  ]);

  return (
    <div className="space-y-16 pb-16">
      <Hero />
      <Section title="Trending Now" href="/explore?sort=popularity">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {(trending as SanitySeries[])?.map((series) => (
            <SeriesCard key={series._id} series={series} />
          ))}
        </div>
      </Section>
      <Section title="Highest Rated" href="/explore?sort=rating">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {(highestRated as SanitySeries[])?.map((series) => (
            <SeriesCard key={series._id} series={series} />
          ))}
        </div>
      </Section>
      <Section title="New Releases" href="/explore?sort=newest">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {(newest as SanitySeries[])?.map((series) => (
            <SeriesCard key={series._id} series={series} />
          ))}
        </div>
      </Section>
    </div>
  );
}
