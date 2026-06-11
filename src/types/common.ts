export type SeriesType = "manga" | "manhwa" | "manhua" | "webtoon" | "comic";

export type SeriesStatus = "ongoing" | "completed" | "hiatus" | "cancelled";

export type ReadingStatus =
  | "reading"
  | "completed"
  | "planned"
  | "paused"
  | "dropped";

export type CollectionVisibility = "public" | "private" | "followers_only";

export type SortOption = "popularity" | "rating" | "newest" | "views" | "title";

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}
