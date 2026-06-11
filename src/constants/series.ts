import type { SeriesType, SeriesStatus } from "@/types/common";

export const SERIES_TYPE_LABELS: Record<SeriesType, string> = {
  manga: "Manga",
  manhwa: "Manhwa",
  manhua: "Manhua",
  webtoon: "Webtoon",
  comic: "Comic",
};

export const SERIES_TYPE_COLORS: Record<SeriesType, string> = {
  manga: "bg-red-500/10 text-red-500",
  manhwa: "bg-blue-500/10 text-blue-500",
  manhua: "bg-green-500/10 text-green-500",
  webtoon: "bg-purple-500/10 text-purple-500",
  comic: "bg-orange-500/10 text-orange-500",
};

export const SERIES_STATUS_LABELS: Record<SeriesStatus, string> = {
  ongoing: "Ongoing",
  completed: "Completed",
  hiatus: "Hiatus",
  cancelled: "Cancelled",
};

export const SERIES_STATUS_COLORS: Record<SeriesStatus, string> = {
  ongoing: "bg-emerald-500/10 text-emerald-500",
  completed: "bg-blue-500/10 text-blue-500",
  hiatus: "bg-amber-500/10 text-amber-500",
  cancelled: "bg-red-500/10 text-red-500",
};
