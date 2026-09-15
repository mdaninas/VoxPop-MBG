import * as React from "react";

import { Brand } from "./brand";
import { LanguageToggle } from "./language-toggle";
import { PrimaryNav } from "./primary-nav";
import type { Locale } from "@/lib/types";

// Full-bleed on phones; a framed paper shell on the page background from `sm` up.
export function AppShell({
  locale,
  meta,
  children,
}: {
  locale: Locale;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-page sm:px-4 sm:pb-10 sm:pt-5">
      <div className="mx-auto flex min-h-screen w-full max-w-[1160px] flex-col bg-shell sm:min-h-0 sm:overflow-clip sm:rounded-[30px] sm:border sm:border-ink/13 sm:shadow-shell lg:rounded-shell">
        <header className="flex items-center justify-between gap-3 border-b border-ink/10 bg-surface/70 px-[18px] py-4 sm:px-[26px] sm:py-5">
          <Brand meta={meta} />
          <LanguageToggle locale={locale} />
        </header>

        <PrimaryNav locale={locale} />

        <main className="flex-1 px-[18px] pb-[calc(100px+env(safe-area-inset-bottom))] pt-[22px] sm:px-6 sm:pb-[34px] sm:pt-6 lg:px-[30px] lg:pb-10 lg:pt-[26px]">
          {children}
        </main>
      </div>
    </div>
  );
}
