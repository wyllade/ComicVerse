import { NextResponse } from "next/server";
import { client } from "@/lib/sanity/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const seriesId = searchParams.get("series_id");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const userId = searchParams.get("user_id");
  const limit = parseInt(searchParams.get("limit") || "10");

  if (!seriesId) {
    return NextResponse.json({ error: "series_id required" }, { status: 400 });
  }

  const series = await client.fetch(
    `*[_id == $id][0]{
      _id, type, genres[]->{_id, name}, tags[]->{_id, name, category},
      powerSystems[]->{_id, name}
    }`,
    { id: seriesId },
  );

  if (!series) {
    return NextResponse.json({ error: "Series not found" }, { status: 404 });
  }

  const genreIds = series.genres?.map((g: Record<string, unknown>) => g._id) || [];
  const tagIds = series.tags?.map((t: Record<string, unknown>) => t._id) || [];
  const tagCategories = series.tags?.map((t: Record<string, unknown>) => t.category) || [];
  const powerIds = series.powerSystems?.map((p: Record<string, unknown>) => p._id) || [];

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const hasPowerCategory = tagCategories.includes("system") || tagCategories.includes("dungeon");
  const hasMurim = genreIds.length > 0 && series.genres?.some(
    (g: Record<string, unknown>) => (g.name as string)?.toLowerCase() === "murim",
  );
  const hasRomance = genreIds.length > 0 && series.genres?.some(
    (g: Record<string, unknown>) => (g.name as string)?.toLowerCase() === "romance",
  );

  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  if (genreIds.length > 0) {
    filters.push("count(genres[@._ref in $genreIds]) > 0");
    params.genreIds = genreIds;
  }
  if (tagIds.length > 0) {
    filters.push("count(tags[@._ref in $tagIds]) > 0");
    params.tagIds = tagIds;
  }
  if (powerIds.length > 0) {
    filters.push("count(powerSystems[@._ref in $powerIds]) > 0");
    params.powerIds = powerIds;
  }
  if (hasMurim) {
    filters.push("count(genres[@._ref in $murimGenreId]) > 0");
    params.murimGenreId = genreIds;
  }
  if (hasRomance) {
    filters.push("count(genres[@._ref in $romanceGenreId]) > 0");
    params.romanceGenreId = genreIds;
  }

  const filterStr = filters.length > 0 ? `&& (${filters.join(" || ")})` : "";
  const query = `*[_type == "series" && _id != $excludeId ${filterStr}] | order(popularity desc) [0...${limit}] { _id, title, slug, cover, genres[]->{_id, name}, rating, popularity }`;
  params.excludeId = seriesId;

  const recommendations = await client.fetch(query, params);

  const scored = (recommendations as Record<string, unknown>[]).map((rec: Record<string, unknown>) => {
    const recGenreIds = (rec.genres as Record<string, unknown>[] || []).map((g) => g._id);
    const genreOverlap = genreIds.filter((id: string) => recGenreIds.includes(id)).length;
    const maxGenres = Math.max(genreIds.length, recGenreIds.length);
    const score = maxGenres > 0 ? genreOverlap / maxGenres : 0;
    return { ...rec, score: Math.min(score + 0.1, 1) };
  });

  scored.sort((a, b) => (b.score as number) - (a.score as number));

  return NextResponse.json(scored.slice(0, limit));
}
