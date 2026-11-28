import * as React from "react";

import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  note?: string;
  icon?: React.ReactNode;
  // "headline" is the Brief's answer card, "stat" the compact numeric card.
  variant?: "headline" | "stat";
  tone?: "default" | "danger";
  valueColor?: string;
}

export function MetricCard({
  label,
  value,
  note,
  icon,
  variant = "headline",
  tone = "default",
  valueColor,
}: MetricCardProps) {
  const headline = variant === "headline";
  const danger = tone === "danger";

  return (
    <div
      className={cn(
        "min-w-0 border shadow-card-soft",
        headline ? "rounded-panel p-[18px] sm:p-6" : "rounded-[20px] p-4 sm:p-[22px]",
        danger ? "border-terracotta/25 bg-terracotta/8" : "border-ink/10 bg-surface",
      )}
    >
      <div className="flex items-center gap-2.5">
        {icon ? (
          <span
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center rounded-[10px]",
              danger ? "bg-terracotta/12 text-terracotta-deep" : "bg-navy/7 text-navy",
            )}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
        <p className="text-xs font-bold text-ink/78">{label}</p>
      </div>
      <p
        className={cn(
          "font-extrabold tracking-[-0.035em] tabular-nums",
          headline
            ? "mb-2 mt-2.5 text-[26px] leading-[1.1] sm:text-[30px]"
            : "mt-2.5 text-[clamp(1.5rem,4vw,2.125rem)] leading-[1.2]",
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
