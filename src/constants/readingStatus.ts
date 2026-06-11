import type { ReadingStatus } from "@/types/common";

export const READING_STATUS_LABELS: Record<ReadingStatus, string> = {
  reading: "Reading",
  completed: "Completed",
  planned: "Plan to Read",
  paused: "Paused",
  dropped: "Dropped",
};

export const READING_STATUS_ORDER: ReadingStatus[] = [
  "reading",
  "completed",
  "planned",
  "paused",
  "dropped",
];

export const READING_STATUS_COLORS: Record<ReadingStatus, string> = {
  reading: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  planned: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  paused: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  dropped: "bg-red-500/10 text-red-500 border-red-500/20",
};
