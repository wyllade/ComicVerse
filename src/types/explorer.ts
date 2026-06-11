export type NodeType =
  | "series"
  | "character"
  | "powerSystem"
  | "author"
  | "publisher"
  | "arc"
  | "organization"
  | "genre"
  | "tag";

export type RelationType =
  | "has_character"
  | "has_author"
  | "has_artist"
  | "published_by"
  | "has_power_system"
  | "has_arc"
  | "has_organization"
  | "has_genre"
  | "has_tag"
  | "appears_in"
  | "uses_power_system"
  | "member_of"
  | "rival_of"
  | "allied_with"
  | "related_to"
  | "followed_by"
  | "recommended_for"
  | "part_of"
  | "featured_in"
  | "used_by";

export interface GraphNode {
  id: string;
  type: NodeType;
  label: string;
  image?: string;
  description?: string;
  data: Record<string, unknown>;
}

export interface GraphEdgeData {
  id: string;
  source: string;
  target: string;
  type: RelationType;
  label?: string;
  weight: number;
}

export interface ExplorerState {
  rootNode: GraphNode | null;
  nodes: GraphNode[];
  edges: GraphEdgeData[];
  depth: number;
  history: { nodes: GraphNode[]; edges: GraphEdgeData[] }[];
}

export interface ExplorerMode {
  type: "explorer" | "universe";
}

export interface UniverseConfig {
  maxDepth: number;
  nodeTypes: NodeType[];
  showLabels: boolean;
  clusterBySeries: boolean;
}
