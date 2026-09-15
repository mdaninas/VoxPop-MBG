"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Pill row under the header from `sm` up; a fixed bottom tab bar on phones.
export function PrimaryNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = getDictionary(locale);

  return (
    <>
      <nav
        aria-label={t.shell.primaryNav}
        className="hidden gap-2 overflow-x-auto px-6 pt-4 sm:flex lg:px-[30px]"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-shell",
                active ? "bg-navy text-white" : "bg-ink/6 text-ink/72 hover:bg-ink/9 hover:text-ink",
              )}
            >
              <Icon
                className={cn("h-4 w-4", active ? "text-gold" : "text-ink/78")}
                aria-hidden="true"
              />
              {t.nav[item.key].label}
            </Link>
          );
        })}
      </nav>

      <nav
        aria-label={t.shell.primaryNav}
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink/12 bg-surface/[0.96] px-1.5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2 backdrop-blur-md sm:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy",
                active ? "bg-navy/9 text-navy" : "text-ink/78",
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="text-[10px] font-bold">{t.nav[item.key].short}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
