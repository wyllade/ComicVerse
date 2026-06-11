"use client";

import { memo } from "react";
import {
  BaseEdge,
  getBezierPath,
  type EdgeProps,
} from "@xyflow/react";

const edgeColors: Record<string, string> = {
  has_character: "#8b5cf6",
  has_author: "#22c55e",
  has_power_system: "#f59e0b",
  has_arc: "#06b6d4",
  has_organization: "#f43f5e",
  has_genre: "#71717a",
  has_tag: "#a1a1aa",
  recommended_for: "#3b82f6",
  rival_of: "#ef4444",
  allied_with: "#22c55e",
  uses_power_system: "#eab308",
  appears_in: "#6366f1",
};

function RelationshipEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const relationType = data?.type as string || "related_to";
  const color = edgeColors[relationType] || "#71717a";
  const label = data?.label as string || relationType.replace(/_/g, " ");

  return (
    <g>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: color,
          strokeWidth: data?.weight ? Math.max(1, (data.weight as number) * 3) : 1.5,
          strokeDasharray: relationType === "recommended_for" ? "5 5" : undefined,
        }}
      />
      <text
        className="fill-muted-foreground text-[10px]"
        dy={-4}
        textAnchor="middle"
      >
        <textPath href={`#${id}`} startOffset="50%">
          {label}
        </textPath>
      </text>
    </g>
  );
}

export default memo(RelationshipEdge);
