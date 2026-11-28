"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { LOCALES, getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();

  function setLocale(next: Locale) {
    if (next === locale) return;
    document.cookie = `lang=${next};path=/;max-age=31536000;samesite=lax`;
    router.refresh();
  }

  return (
    <div
      role="group"
      aria-label={getDictionary(locale).shell.language}
      className="inline-flex shrink-0 rounded-xl border border-ink/10 bg-page p-[3px]"
    >
      {LOCALES.map((value) => {
        const selected = locale === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setLocale(value)}
            aria-pressed={selected}
            className={cn(
              "min-h-9 min-w-8 rounded-lg px-1.5 text-xs font-bold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:min-w-9",
              selected ? "bg-navy text-white" : "text-ink/78 hover:bg-ink/6 hover:text-ink",
            )}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}
