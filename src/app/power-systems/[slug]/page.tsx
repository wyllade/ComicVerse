import { notFound } from "next/navigation";
import { getPowerSystem } from "@/lib/sanity";
import type { SanityPowerSystem, PowerLevel } from "@/types/sanity";

export default async function PowerSystemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const powerSystem = await getPowerSystem(slug) as SanityPowerSystem | null;

  if (!powerSystem) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold">{powerSystem.name}</h1>
      {powerSystem.description && (
        <p className="mt-4 text-lg text-muted-foreground">
          {typeof powerSystem.description === "string"
            ? powerSystem.description
            : "Explore this power system"}
        </p>
      )}
      {powerSystem.levels && powerSystem.levels.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold">Levels / Ranks</h2>
          <div className="mt-4 space-y-3">
            {[...powerSystem.levels]
              .sort((a: PowerLevel, b: PowerLevel) => a.rank - b.rank)
              .map((level: PowerLevel) => (
                <div key={level._key} className="rounded-lg border p-4">
                  <h3 className="font-medium">{level.name}</h3>
                  {level.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{level.description}</p>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
