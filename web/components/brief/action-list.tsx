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
    <ol className="mt-5 flex flex-col gap-3">
      {actions.map((action, index) => {
        const isOpen = open === index;
        const meta = PRIORITY_META[action.priority];
        const panelId = `${baseId}-${index}`;
        return (
          <li
            key={action.rank}
            className={cn(
              "rounded-inner border border-l-[5px] border-ink/10 p-4 transition-colors sm:px-5 sm:py-[18px]",
              isOpen ? "bg-ink/5" : "bg-ink/[0.025]",
            )}
            style={{ borderLeftColor: meta.border }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center gap-3.5 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4"
            >
              <span
                className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] font-mono text-[13px] font-bold"
                style={{ backgroundColor: meta.tile, color: meta.tileInk }}
              >
                {action.rank}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-[3px] font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                    style={{ backgroundColor: meta.chip, color: meta.chipInk }}
                  >
                    {action.priorityLabel}
                  </span>
                  <span className="rounded-full bg-ink/6 px-[9px] py-[3px] text-[11px] font-semibold text-ink/75">
                    {action.linked}
                  </span>
                </span>
                <span className="mt-2 block text-[17px] font-extrabold leading-[1.25] tracking-[-0.015em]">
                  {action.title}
                </span>
                {action.stat ? (
                  <span className="mt-2 flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-[19px] font-bold leading-none",
                        action.stat.danger ? "text-terracotta-ink" : "text-ink",
                      )}
                    >
                      {action.stat.value}
                    </span>
                    <span className="text-[13px] text-ink/72">{action.stat.label}</span>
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
            <div id={panelId} hidden={!isOpen} className="mt-3.5 border-t border-ink/12 pt-3.5">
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
