"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { NodeType } from "@/types/explorer";

const nodeColors: Record<NodeType, string> = {
  series: "border-blue-500 bg-blue-500/10",
  character: "border-purple-500 bg-purple-500/10",
  powerSystem: "border-amber-500 bg-amber-500/10",
  author: "border-green-500 bg-green-500/10",
  publisher: "border-orange-500 bg-orange-500/10",
  arc: "border-cyan-500 bg-cyan-500/10",
  organization: "border-rose-500 bg-rose-500/10",
  genre: "border-zinc-500 bg-zinc-500/10",
  tag: "border-zinc-400 bg-zinc-400/10",
};

const nodeIcons: Record<NodeType, string> = {
  series: "📚",
  character: "👤",
  powerSystem: "⚡",
  author: "✍️",
  publisher: "🏢",
  arc: "📖",
  organization: "🏛️",
  genre: "🏷️",
  tag: "#",
};

function GraphNode({ data }: NodeProps) {
  const nodeType = data.nodeType as NodeType;
  const colorClass = nodeColors[nodeType] || "border-zinc-500 bg-zinc-500/10";
  const slug = data.slug as string;
  const href = `/${nodeType === "series" ? "series" : nodeType === "powerSystem" ? "power-systems" : `${nodeType}s`}/${slug}`;

  return (
    <Link href={href} className="block">
      <div
        className={cn(
          "flex min-w-[160px] items-center gap-3 rounded-xl border-2 p-3 shadow-lg backdrop-blur transition-transform hover:scale-105",
          colorClass,
        )}
      >
        <Handle type="target" position={Position.Left} className="!border-2 !border-muted-foreground" />
        {data.image ? (
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
            <Image
              src={data.image as string}
              alt={data.label as string}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <span className="text-2xl">{nodeIcons[nodeType] || "🔗"}</span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{data.label as string}</p>
          <p className="text-xs text-muted-foreground capitalize">{nodeType}</p>
        </div>
        <Handle type="source" position={Position.Right} className="!border-2 !border-muted-foreground" />
      </div>
    </Link>
  );
}

export default memo(GraphNode);
