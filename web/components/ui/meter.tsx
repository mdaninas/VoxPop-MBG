import * as React from "react";

import { cn } from "@/lib/utils";

interface MeterProps {
  // 0-100
  value: number;
  color: string;
  className?: string;
}

// A filled track. Decorative: every meter sits next to the number it draws.
export function Meter({ value, color, className }: MeterProps) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn("h-2.5 overflow-hidden rounded-md bg-ink/7", className)}
      aria-hidden="true"
    >
      <div
        className="h-full rounded-[inherit]"
        style={{ width: `${width}%`, backgroundColor: color }}
      />
    </div>
  );
}
