"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/ratings/StarRating";

interface ReviewListProps {
  seriesId: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ReviewList({ seriesId }: ReviewListProps) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Reviews</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Write Review"}
        </Button>
      </div>

      {showForm && (
        <div className="space-y-4 rounded-lg border p-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Rating</label>
            <StarRating
              rating={rating}
              interactive
              onRate={setRating}
              size="lg"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Review</label>
            <Textarea
              placeholder="Share your thoughts..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
            />
          </div>
          <Button disabled={!rating || !content.trim()}>Submit</Button>
        </div>
      )}

      <div className="space-y-4">
        {/* Review cards would be fetched and rendered here */}
      </div>
    </div>
  );
}
