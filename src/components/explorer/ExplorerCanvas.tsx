"use client";

import { useState, useEffect } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import GraphNode from "./GraphNode";
import RelationshipEdge from "./RelationshipEdge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RotateCw, Expand, Minimize2 } from "lucide-react";
import type { GraphNode as GraphNodeType, GraphEdgeData } from "@/types/explorer";

const nodeTypes = { graphNode: GraphNode };
const edgeTypes = { relationshipEdge: RelationshipEdge };

interface ExplorerCanvasProps {
  seriesId: string;
  seriesTitle: string;
}

export function ExplorerCanvas({ seriesId }: ExplorerCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [history, setHistory] = useState<{ nodes: Node[]; edges: Edge[] }[]>([]);
  const [explorerKey, setExplorerKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/explorer?node_type=series&node_id=${seriesId}`);
        if (!res.ok) throw new Error("Failed to fetch");
        if (cancelled) return;
        const data = await res.json();

        const flowNodes: Node[] = data.nodes.map((n: GraphNodeType, i: number) => ({
          id: n.id,
          type: "graphNode",
          position: { x: 200 + i * 180, y: 200 + Math.sin(i * 0.5) * 100 },
          data: { label: n.label, nodeType: n.type },
        }));

        const flowEdges: Edge[] = data.edges.map((e: GraphEdgeData, i: number) => ({
          id: e.id || `edge-${i}`,
          source: e.source,
          target: e.target,
          type: "relationshipEdge",
          data: { type: e.type, label: e.type?.replace(/_/g, " "), weight: e.weight },
        }));

        setNodes(flowNodes);
        setEdges(flowEdges);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [seriesId, setNodes, setEdges]);

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    const nodeType = node.data?.nodeType as string;
    if (nodeType && nodeType !== "series" && nodeType !== "genre" && nodeType !== "tag") {
      setHistory((prev) => [...prev, { nodes, edges }]);
      setExplorerKey((k) => k + 1);

      (async () => {
        setLoading(true);
        setError(null);
        try {
          const res = await fetch(`/api/explorer?node_type=${nodeType}&node_id=${node.id}`);
          if (!res.ok) throw new Error("Failed to fetch");
          const data = await res.json();

          const flowNodes: Node[] = data.nodes.map((n: GraphNodeType, i: number) => ({
            id: n.id,
            type: "graphNode",
            position: { x: 200 + i * 180, y: 200 + Math.sin(i * 0.5) * 100 },
            data: { label: n.label, nodeType: n.type },
          }));

          const flowEdges: Edge[] = data.edges.map((e: GraphEdgeData, i: number) => ({
            id: e.id || `edge-${i}`,
            source: e.source,
            target: e.target,
            type: "relationshipEdge",
            data: { type: e.type, label: e.type?.replace(/_/g, " "), weight: e.weight },
          }));

          setNodes(flowNodes);
          setEdges(flowEdges);
        } catch (err) {
          setError((err as Error).message);
        } finally {
          setLoading(false);
        }
      })();
    }
  };

  const goBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setNodes(prev.nodes);
    setEdges(prev.edges);
    setHistory((prevHistory) => prevHistory.slice(0, -1));
  };

  const resetGraph = () => {
    setHistory([]);
    setExplorerKey((k) => k + 1);
  };

  if (error) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-xl border">
        <div className="text-center">
          <p className="text-muted-foreground">Failed to load explorer</p>
          <Button variant="outline" size="sm" className="mt-2" onClick={resetGraph}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="rounded-xl border">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-8 w-20" />
        </div>
        <Skeleton className="h-[400px] rounded-none" />
      </div>
    );
  }

  return (
    <div className={`rounded-xl border ${expanded ? "fixed inset-4 z-50 bg-background shadow-2xl" : ""}`}>
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <h3 className="font-medium">StoryVerse Explorer</h3>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" onClick={goBack}>
              ← Back
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={resetGraph} title="Reset">
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setExpanded(!expanded)} title={expanded ? "Minimize" : "Expand"}>
            {expanded ? <Minimize2 className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      <div style={{ height: expanded ? "calc(100% - 53px)" : 500 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          attributionPosition="bottom-left"
          key={explorerKey}
        >
          <Controls />
          <MiniMap nodeStrokeWidth={3} zoomable pannable className="rounded-lg border" />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
