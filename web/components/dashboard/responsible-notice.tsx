import * as React from "react";
import { ShieldCheck } from "lucide-react";

import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

export function ResponsibleNotice({
  locale,
  variant = "info",
  className,
}: {
  locale: Locale;
  variant?: "info" | "danger";
  className?: string;
}) {
  const danger = variant === "danger";
  return (
    <section
      className={cn(
        "flex items-start gap-3 rounded-inner border px-[18px] py-4",
        danger ? "border-terracotta/30 bg-terracotta/7" : "border-navy/18 bg-navy/5",
        className,
      )}
    >
      <ShieldCheck
        className={cn("mt-px h-5 w-5 shrink-0", danger ? "text-terracotta" : "text-navy")}
        aria-hidden="true"
      />
      <p className="text-[13px] leading-[1.6] text-ink/80">
        {getDictionary(locale).responsibleNotice}
      </p>
    </section>
  );
}
