import * as React from "react";
import { ArrowDown, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon: LucideIcon;
  action?: { label: string; href: string };
  tone?: "default" | "danger";
}

export function PageHeader({ eyebrow, title, description, icon: Icon, action, tone = "default" }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5 sm:gap-6 sm:pb-6">
      <div className="min-w-0">
        <p className="mb-3 flex items-center gap-2.5 text-sm font-bold text-navy">
          <span className={cn("grid size-8 place-items-center rounded-[10px]", tone === "danger" ? "bg-terracotta/12 text-terracotta-deep" : "bg-navy/8 text-navy")}>
            <Icon className="size-4" aria-hidden="true" />
          </span>
          {eyebrow}
        </p>
        <h1 className="max-w-[34ch] text-pretty text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold leading-[1.13] tracking-[-0.045em] text-navy">{title}</h1>
        {description ? (
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink/78 sm:text-[15px]">{description}</p>
        ) : null}
      </div>
      {action ? (
        <a href={action.href} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-navy/18 bg-surface px-3.5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy/6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
          {action.label}<ArrowDown className="size-4 shrink-0" aria-hidden="true" />
        </a>
      ) : null}
    </header>
  );
}
