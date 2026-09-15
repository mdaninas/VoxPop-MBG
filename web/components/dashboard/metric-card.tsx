import * as React from "react";

import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  note?: string;
  // "headline" is the Brief's answer card, "stat" the compact numeric card.
  variant?: "headline" | "stat";
  tone?: "default" | "danger";
  valueColor?: string;
}

export function MetricCard({
  label,
  value,
  note,
  variant = "headline",
  tone = "default",
  valueColor,
}: MetricCardProps) {
  const headline = variant === "headline";
  const danger = tone === "danger";

  return (
    <div
      className={cn(
        "min-w-0 border",
        headline ? "rounded-panel p-[18px] sm:p-6" : "rounded-[20px] p-4 sm:p-[22px]",
        danger ? "border-terracotta/25 bg-terracotta/8" : "border-ink/10 bg-surface",
      )}
    >
      <p
        className={cn(
          "font-mono text-[10px] font-bold uppercase text-ink/78",
          headline ? "tracking-[0.16em]" : "tracking-[0.14em]",
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "font-extrabold tracking-[-0.03em]",
          headline
            ? "mb-2 mt-2.5 text-[26px] leading-[1.1] sm:text-[30px]"
            : "mt-2.5 text-[34px] leading-[1.2] tabular-nums",
          danger ? "text-terracotta-ink" : "text-ink",
        )}
        style={valueColor ? { color: valueColor } : undefined}
      >
        {value}
      </p>
      {note ? (
        <p
          className={cn(
            "text-[13px] leading-normal",
            headline ? "text-ink/70" : "mt-1 text-ink/65",
          )}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
