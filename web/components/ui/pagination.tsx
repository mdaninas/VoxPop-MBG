import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface PaginationProps {
  label: string;
  page: number;
  pageCount: number;
  prevLabel: string;
  nextLabel: string;
  onPageChange: (page: number) => void;
}

// "Showing 1–6 of 12" on the left, Prev / Next on the right. Clamps at the ends.
export function Pagination({
  label,
  page,
  pageCount,
  prevLabel,
  nextLabel,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <span className="font-mono text-[11px] text-ink/78" aria-live="polite">
        {label}
      </span>
      <div className="flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 border-ink/18 disabled:opacity-40"
          disabled={page <= 0}
          onClick={() => onPageChange(Math.max(0, page - 1))}
        >
          <ChevronLeft className="h-[15px] w-[15px]" aria-hidden="true" />
          {prevLabel}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 border-ink/18 disabled:opacity-40"
          disabled={page >= pageCount - 1}
          onClick={() => onPageChange(Math.min(pageCount - 1, page + 1))}
        >
          {nextLabel}
          <ChevronRight className="h-[15px] w-[15px]" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
