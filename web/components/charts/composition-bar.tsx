import * as React from "react";

import { SENTIMENT_META, SENTIMENT_ORDER } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { SentimentLabel } from "@/lib/types";

// Four-segment sentiment composition: positive, negative, neutral, sarcastic.
export function CompositionBar({
  breakdown,
  className,
}: {
  breakdown: Record<SentimentLabel, number>;
  className?: string;
}) {
  const total = SENTIMENT_ORDER.reduce((sum, label) => sum + (breakdown[label] ?? 0), 0);
  return (
    <div
      className={cn("flex h-2.5 overflow-hidden rounded-md bg-ink/7", className)}
      aria-hidden="true"
    >
      {total > 0
        ? SENTIMENT_ORDER.map((label) => {
            const count = breakdown[label] ?? 0;
            if (count === 0) return null;
            return (
              <div
                key={label}
                style={{
                  width: `${(count / total) * 100}%`,
                  backgroundColor: SENTIMENT_META[label].color,
                }}
              />
            );
          })
        : null}
    </div>
  );
}
