"use client";

import * as React from "react";

export interface TooltipItem {
  name: React.ReactNode;
  value: number | string;
  color: string;
}

export function ChartTooltip({
  label,
  items,
}: {
  label: React.ReactNode;
  items: TooltipItem[];
}) {
  return (
    <div className="rounded-xl border border-ink/10 bg-surface px-3 py-2.5 text-xs shadow-card">
      <p className="mb-1.5 font-mono text-[11px] font-bold text-ink">{label}</p>
      <div className="space-y-1">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-[2px]"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="text-ink/78">{item.name}</span>
            <span className="ml-auto pl-3 font-mono font-bold tabular-nums text-ink">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
