"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PrimaryNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = getDictionary(locale);

  return (
    <nav
      aria-label={t.shell.primaryNav}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 gap-1 border-t border-ink/10 bg-surface/95 px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:static md:flex md:rounded-2xl md:border md:bg-page md:p-1"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        const label = t.nav[item.key];
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-label={label.label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-[54px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl text-center text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:min-h-10 md:flex-row md:px-2.5 md:text-[13px] lg:gap-2 lg:px-3.5",
              active
                ? "bg-navy text-white shadow-sm"
                : "text-ink/78 hover:bg-ink/6 hover:text-navy",
            )}
          >
            <Icon className={cn("h-5 w-5 shrink-0 md:h-4 md:w-4", active && "text-[#f4d89c]")} aria-hidden="true" />
            <span className="md:hidden">{label.short}</span>
            <span className="hidden md:inline">{label.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
