import * as React from "react";

import { Brand } from "./brand";
import { LanguageToggle } from "./language-toggle";
import { PrimaryNav } from "./primary-nav";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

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
    <div className="min-h-screen bg-page">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-xl bg-navy px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {getDictionary(locale).shell.skip}
      </a>
      <header className="border-b border-ink/10 bg-surface/95 md:sticky md:top-0 md:z-40 md:backdrop-blur-md">
        <div className="mx-auto flex min-h-[74px] max-w-[1280px] items-center justify-between gap-2.5 px-4 sm:px-7 lg:gap-5 lg:px-10">
          <Brand meta={meta} />
          <PrimaryNav locale={locale} />
          <LanguageToggle locale={locale} />
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-[calc(100px+env(safe-area-inset-bottom))] pt-5 focus:outline-none sm:px-7 md:pb-12 md:pt-8 lg:px-10"
      >
        {children}
      </main>
    </div>
  );
}
