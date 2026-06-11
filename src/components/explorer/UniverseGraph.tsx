/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide } from "d3-force";
import { select } from "d3-selection";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { GraphNode, GraphEdgeData } from "@/types/explorer";

const NODE_COLORS: Record<string, string> = {
  series: "#3b82f6",
  character: "#8b5cf6",
  powerSystem: "#f59e0b",
  author: "#22c55e",
  publisher: "#f97316",
  arc: "#06b6d4",
  organization: "#f43f5e",
  genre: "#71717a",
  tag: "#a1a1aa",
};

interface UniverseGraphProps {
  seriesId: string;
}

export function UniverseGraph({ seriesId }: UniverseGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeNode, setActiveNode] = useState<GraphNode | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderGraph() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/explorer?node_type=series&node_id=${seriesId}&depth=2`);
        if (!res.ok) throw new Error("Failed to fetch");
        if (cancelled || !svgRef.current) return;

        const data: { nodes: GraphNode[]; edges: GraphEdgeData[] } = await res.json();
        if (cancelled) return;

        const svg = select(svgRef.current);
        svg.selectAll("*").remove();

        const width = svgRef.current.clientWidth;
        const height = 600;

        if (data.nodes.length === 0) return;

        const simulation = forceSimulation(data.nodes as any)
          .force("link", forceLink(data.edges as any).id((d: any) => d.id).distance(120))
          .force("charge", forceManyBody().strength(-400))
          .force("center", forceCenter(width / 2, height / 2))
          .force("collision", forceCollide().radius(60));

        const link = svg.append("g")
          .selectAll("line")
          .data(data.edges as any)
          .join("line")
          .attr("stroke", "#666")
          .attr("stroke-opacity", 0.4)
          .attr("stroke-width", (d: any) => Math.max(1, (d.weight || 1)));

        const node = svg.append("g")
          .selectAll("g")
          .data(data.nodes as any)
          .join("g")
          .style("cursor", "pointer")
          .on("click", (_event: unknown, d: any) => {
            const n: GraphNode = { id: d.id, type: d.type, label: d.label, data: {} };
            setActiveNode(n);
          });

        node.append("circle")
          .attr("r", 18)
          .attr("fill", (d: any) => NODE_COLORS[d.type] || "#71717a")
          .attr("stroke", "#fff")
          .attr("stroke-width", 2);

        node.append("text")
          .text((d: any) => d.label?.charAt(0)?.toUpperCase() || "?")
          .attr("text-anchor", "middle")
          .attr("dy", ".35em")
          .attr("fill", "#fff")
          .attr("font-size", "14px")
          .attr("font-weight", "bold");

        node.append("text")
          .text((d: any) => d.label)
          .attr("text-anchor", "middle")
          .attr("dy", 35)
          .attr("fill", "currentColor")
          .attr("font-size", "11px");

        simulation.on("tick", () => {
          link
            .attr("x1", (d: any) => d.source.x)
            .attr("y1", (d: any) => d.source.y)
            .attr("x2", (d: any) => d.target.x)
            .attr("y2", (d: any) => d.target.y);
          node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
        });

        simulation.alpha(1).restart();
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    renderGraph();
    return () => { cancelled = true; };
  }, [seriesId]);

  if (error) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-xl border">
        <div className="text-center">
          <p className="text-muted-foreground">Failed to load universe graph</p>
          <Button variant="outline" size="sm" className="mt-2" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h3 className="font-medium">Universe Graph</h3>
      </div>
      {loading ? (
        <Skeleton className="h-[600px] rounded-none" />
      ) : (
        <div className="relative">
          <svg ref={svgRef} className="h-[600px] w-full" />
          {activeNode && (
            <div className="absolute bottom-4 right-4 rounded-lg border bg-background p-4 shadow-lg">
              <p className="font-medium">{activeNode.label}</p>
              <p className="text-sm text-muted-foreground capitalize">{activeNode.type}</p>
              <Button variant="ghost" size="sm" className="mt-2" onClick={() => setActiveNode(null)}>
                Close
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
