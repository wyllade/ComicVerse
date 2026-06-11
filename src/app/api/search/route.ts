import { NextResponse } from "next/server";
import { searchClient } from "@/lib/typesense/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const collection = searchParams.get("collection") || "series";
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("per_page") || "20");
  const filterBy = searchParams.get("filter_by") || "";
  const sortBy = searchParams.get("sort_by") || "";

  if (!q.trim()) {
    return NextResponse.json({ hits: [], found: 0 });
  }

  try {
    const searchParameters = {
      q,
      query_by: collection === "series" ? "title,description,genres,tags" : "name,description",
      filter_by: filterBy || undefined,
      sort_by: sortBy || undefined,
      page,
      per_page: perPage,
      facet_by: collection === "series" ? "type,genres,status,year" : undefined,
      max_facet_values: 20,
    };

    const result = await searchClient
      .collections(collection)
      .documents()
      .search(searchParameters);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Search failed", details: (error as Error).message },
      { status: 500 },
    );
  }
}
