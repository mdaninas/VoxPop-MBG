import * as React from "react";
import { Inbox, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  iconClassName?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  iconClassName,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-panel border border-dashed border-ink/25 bg-surface/60 px-5 py-7 text-center sm:px-[30px] sm:py-11",
        className,
      )}
    >
      <Icon className={cn("h-[26px] w-[26px] text-ink/35", iconClassName)} aria-hidden="true" />
      <p className="mt-3 text-base font-bold">{title}</p>
      {description ? (
        <p className="mt-1.5 max-w-[42ch] text-sm leading-normal text-ink/78">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
