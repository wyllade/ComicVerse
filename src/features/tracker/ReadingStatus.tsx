"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { READING_STATUS_LABELS } from "@/constants";
import type { ReadingStatus as ReadingStatusType } from "@/types/common";

interface ReadingStatusProps {
  seriesId: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ReadingStatus({ seriesId }: ReadingStatusProps) {
  const [status, setStatus] = useState<ReadingStatusType | null>(null);

  if (!status) {
    return (
      <Select onValueChange={(value) => setStatus(value as ReadingStatusType)}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Add to List" />
        </SelectTrigger>
        <SelectContent>
          {(Object.entries(READING_STATUS_LABELS) as [ReadingStatusType, string][]).map(
            ([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ),
          )}
        </SelectContent>
      </Select>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm">
        {READING_STATUS_LABELS[status]}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setStatus(null)}
      >
        Remove
      </Button>
    </div>
  );
}
