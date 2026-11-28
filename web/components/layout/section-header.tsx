import * as React from "react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  // Sits beside the title and wraps under it on narrow screens.
  aside?: React.ReactNode;
  align?: "center" | "baseline";
  id?: string;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  aside,
  align = "center",
  id,
  className,
}: SectionHeaderProps) {
  const heading = (
    <h2
      id={id}
      className="text-[19px] font-extrabold leading-tight tracking-[-0.025em] text-navy sm:text-[22px]"
    >
      {title}
    </h2>
  );

  return (
    <div className={className}>
      {aside ? (
        <div
          className={cn(
            "flex flex-wrap justify-between gap-2.5",
            align === "baseline" ? "items-baseline" : "items-center",
          )}
        >
          {heading}
          {aside}
        </div>
      ) : (
        heading
      )}
      {description ? (
        <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-ink/75">{description}</p>
      ) : null}
    </div>
  );
}
