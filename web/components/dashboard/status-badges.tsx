import * as React from "react";

import { SENTIMENT_META, RISK_META } from "@/lib/constants";
import { riskLabel, sentimentLabel } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, RiskLevel, SentimentLabel } from "@/lib/types";

function ColoredBadge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-bold text-ink"
      style={{ backgroundColor: `${color}1c`, borderColor: `${color}44` }}
    >
      <span
        className="h-[7px] w-[7px] shrink-0 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function SentimentBadge({
  sentiment,
  locale,
  label,
}: {
  sentiment: SentimentLabel;
  locale: Locale;
  label?: string;
}) {
  return (
    <ColoredBadge color={SENTIMENT_META[sentiment].color}>
      {label ?? sentimentLabel(sentiment, locale)}
    </ColoredBadge>
  );
}

export function RiskBadge({
  level,
  locale,
  score,
}: {
  level: RiskLevel;
  locale: Locale;
  score?: number;
}) {
  return (
    <ColoredBadge color={RISK_META[level].color}>
      {riskLabel(level, locale)}
      {score != null ? ` · ${score}` : null}
    </ColoredBadge>
  );
}

export function IssueChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full bg-ink/6 px-2.5 py-1 text-xs font-semibold text-ink/70",
        className,
      )}
    >
      {children}
    </span>
  );
}
