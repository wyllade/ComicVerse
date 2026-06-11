import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase/server";
import { client } from "@/lib/sanity/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const nodeType = searchParams.get("node_type");
  const nodeId = searchParams.get("node_id");
  // const depth unused for now, planned for 2+ degree traversal
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const depth = parseInt(searchParams.get("depth") || "1");

  if (!nodeType || !nodeId) {
    return NextResponse.json({ error: "node_type and node_id required" }, { status: 400 });
  }

  const supabase = await getServerClient();

  const { data: edges } = await supabase
    .from("graph_edges")
    .select("*")
    .or(`source_type.eq.${nodeType},target_type.eq.${nodeType}`)
    .or(`source_id.eq.${nodeId},target_id.eq.${nodeId}`);

  if (!edges || edges.length === 0) {
    const series = await client.fetch(
      `*[_id == $id][0]{
        _id, _type, title, slug, cover,
        "characters": characters[]->{_id, _type, name, slug, image},
        "powerSystems": powerSystems[]->{_id, _type, name, slug},
        "authors": authors[]->{_id, _type, name, slug, image},
        "arcs": arcs[]->{_id, _type, title, slug},
        "organizations": organizations[]->{_id, _type, name, slug}
      }`,
      { id: nodeId },
    );

    if (!series) {
      return NextResponse.json({ nodes: [], edges: [] });
    }

    const nodes: Record<string, unknown>[] = [];
    const graphEdges: Record<string, unknown>[] = [];
    const relationMap: Record<string, string> = {
      characters: "has_character",
      powerSystems: "has_power_system",
      authors: "has_author",
      arcs: "has_arc",
      organizations: "has_organization",
    };

    for (const [key, relation] of Object.entries(relationMap)) {
      const items = series[key] as Record<string, unknown>[] | undefined;
      if (!items) continue;
      for (const item of items) {
        nodes.push({
          id: item._id,
          type: item._type,
          label: item.title || item.name,
          data: item,
        });
        graphEdges.push({
          source: series._id,
          target: item._id,
          type: relation,
          weight: 1,
        });
      }
    }

    nodes.unshift({
      id: series._id,
      type: series._type,
      label: series.title,
      data: series,
    });

    return NextResponse.json({ nodes, edges: graphEdges });
  }

  const nodeIds = new Set<string>();
  edges.forEach((e) => {
    nodeIds.add(e.source_id);
    nodeIds.add(e.target_id);
  });

  const nodeDocs = await client.fetch(
    `*[_id in $ids] { _id, _type, title, name, slug, cover, image }`,
    { ids: Array.from(nodeIds) },
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nodeMap = new Map(nodeDocs.map((n: any) => [n._id, n]));
  const formattedNodes = Array.from(nodeIds).map((id) => {
    const doc: Record<string, unknown> = nodeMap.get(id) as Record<string, unknown> || {};
    return {
      id,
      type: (doc._type as string) || "unknown",
      label: ((doc.title as string) || (doc.name as string) || id) as string,
      data: doc,
    };
  });

  const formattedEdges = edges.map((e) => ({
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: e.relation_type,
    weight: e.weight,
  }));

  return NextResponse.json({ nodes: formattedNodes, edges: formattedEdges });
}
