import type { ReadingStatus, CollectionVisibility } from "./common";

export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string;
  website: string | null;
  reading_hours: number;
  series_completed: number;
  created_at: string;
  updated_at: string;
}

export interface ReadingListEntry {
  id: string;
  user_id: string;
  series_id: string;
  status: ReadingStatus;
  chapters_read: number;
  score: number | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  series_id: string;
  created_at: string;
}

export interface Rating {
  id: string;
  user_id: string;
  series_id: string;
  rating: 1 | 2 | 3 | 4 | 5;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  series_id: string;
  content: string;
  likes_count: number;
  is_spoiler: boolean;
  created_at: string;
  updated_at: string;
}

export interface ReviewLike {
  id: string;
  user_id: string;
  review_id: string;
  created_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  title: string;
  description: string;
  visibility: CollectionVisibility;
  cover_series: string | null;
  created_at: string;
  updated_at: string;
}

export interface CollectionItem {
  id: string;
  collection_id: string;
  series_id: string;
  order: number;
  notes: string | null;
  created_at: string;
}

export interface Follower {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string | null;
  data: Record<string, unknown>;
  read: boolean;
  created_at: string;
}

export type NotificationType =
  | "follow"
  | "review_like"
  | "collection_add"
  | "achievement"
  | "reply"
  | "club_invite"
  | "system";

export interface Achievement {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  icon_url: string | null;
  category: string | null;
  criteria: Record<string, unknown>;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

export interface GraphEdge {
  id: string;
  source_type: string;
  source_id: string;
  target_type: string;
  target_id: string;
  relation_type: string;
  weight: number;
  metadata: Record<string, unknown>;
  created_at: string;
}

export type DbResult<T> = T extends PromiseLike<infer U> ? U : never;
export type DbRow<T> = T extends { Row: infer R } ? R : never;
