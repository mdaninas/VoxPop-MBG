"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { PRIORITY_META, type Priority } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface ActionItem {
  rank: string;
  priority: Priority;
  priorityLabel: string;
  linked: string;
  title: string;
  description: string;
  evidence: string;
  stat?: { value: string; label: string; danger: boolean };
}

// Single-open accordion. The collapsed row is the scannable one.
export function ActionList({ actions }: { actions: ActionItem[] }) {
  const [open, setOpen] = React.useState<number | null>(null);
  const baseId = React.useId();

  return (
    <ol className="mt-4 flex flex-col gap-2.5">
      {actions.map((action, index) => {
        const isOpen = open === index;
        const meta = PRIORITY_META[action.priority];
        const panelId = `${baseId}-${index}`;
        return (
          <li
            key={action.rank}
            className={cn(
              "rounded-[14px] border border-l-[3px] border-ink/10 transition-colors",
              isOpen ? "bg-navy/5" : "bg-page/50 hover:bg-page",
            )}
            style={{ borderLeftColor: meta.border }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy sm:gap-3.5 sm:px-4"
            >
              <span
                className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] font-mono text-[13px] font-bold"
                style={{ backgroundColor: meta.tile, color: meta.tileInk }}
              >
                {action.rank}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span
                    className="rounded-full px-2.5 py-[3px] font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                    style={{ backgroundColor: meta.chip, color: meta.chipInk }}
                  >
                    {action.priorityLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-ink/75">
                    {action.linked}
                  </span>
                </span>
                <span className="mt-1.5 block text-[15px] font-extrabold leading-snug tracking-[-0.015em]">
                  {action.title}
                </span>
                {action.stat ? (
                  <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span
                      className={cn(
                        "font-mono text-sm font-bold leading-none tabular-nums",
                        action.stat.danger ? "text-terracotta-ink" : "text-ink",
                      )}
                    >
                      {action.stat.value}
                    </span>
                    <span className="text-xs text-ink/72">{action.stat.label}</span>
                  </span>
                ) : null}
              </span>
              <ChevronDown
                className={cn(
                  "h-[18px] w-[18px] shrink-0 text-ink/50 transition-transform motion-reduce:transition-none",
                  isOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            <div id={panelId} hidden={!isOpen} className="mx-3 border-t border-ink/12 py-3 sm:mx-4">
              <p className="text-sm leading-[1.6] text-ink/78">{action.description}</p>
              <p className="mt-2.5 font-mono text-[11px] leading-normal text-ink/78">
                {action.evidence}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
