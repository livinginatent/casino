import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export type StarRatingSize = "sm" | "md";

export interface StarRatingProps {
  rating: number; // 0-5, supports halves
  showNumber: boolean;
  size: StarRatingSize;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function StarRating({ rating, showNumber, size }: StarRatingProps) {
  const safeRating = clamp(rating, 0, 5);
  const roundedToHalf = Math.round(safeRating * 2) / 2;

  const starClass =
    size === "sm" ? "h-4 w-4" : "h-5 w-5";

  const displayValue = Math.round(safeRating * 10) / 10;

  return (
    <div className="flex items-center gap-2" aria-label={`Rating ${displayValue} out of 5`}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, idx) => {
          const starPosition = idx + 1;
          const isFull = roundedToHalf >= starPosition;
          const isHalf = !isFull && roundedToHalf >= starPosition - 0.5;

          if (isFull) {
            return (
              <Star
                key={idx}
                className={cn(starClass, "text-gold")}
                fill="currentColor"
              />
            );
          }

          if (isHalf) {
            return (
              <span key={idx} className={cn("relative inline-block", starClass)}>
                <Star
                  className={cn("absolute left-0 top-0 text-muted", starClass)}
                  fill="transparent"
                />
                <span className="absolute left-0 top-0 h-full w-1/2 overflow-hidden">
                  <Star
                    className={cn("text-gold", starClass)}
                    fill="currentColor"
                  />
                </span>
              </span>
            );
          }

          return (
            <Star
              key={idx}
              className={cn(starClass, "text-muted")}
              fill="transparent"
            />
          );
        })}
      </div>

      {showNumber ? (
        <span className="text-sm font-medium text-muted">
          {displayValue.toFixed(1)}
        </span>
      ) : null}
    </div>
  );
}

