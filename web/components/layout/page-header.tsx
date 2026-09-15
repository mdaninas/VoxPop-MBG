import * as React from "react";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "default" | "danger";
}

export function PageHeader({ eyebrow, title, description, tone = "default" }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-2.5">
      <p
        className={cn(
          "font-mono text-[11px] font-bold uppercase tracking-[0.18em]",
          tone === "danger" ? "text-terracotta-ink" : "text-gold-eyebrow",
        )}
      >
        {eyebrow}
      </p>
      <h1 className="max-w-[26ch] text-pretty text-[27px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[31px] lg:text-[36px]">
        {title}
      </h1>
      {description ? (
        <p className="max-w-[60ch] text-[15px] leading-[1.6] text-ink/70">{description}</p>
      ) : null}
    </header>
  );
}
