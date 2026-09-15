import type { Locale } from "@/lib/types";

function intlLocale(locale: Locale): string {
  return locale === "id" ? "id-ID" : "en-US";
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale)).format(value);
}

export function formatPercent(share: number, locale: Locale, digits = 1): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(share);
}

// Signed cue weights read "+20" and "−10" (true minus sign).
export function formatWeight(weight: number): string {
  if (weight > 0) return `+${weight}`;
  if (weight < 0) return `−${Math.abs(weight)}`;
  return "0";
}

// Dates in the exports are calendar days, so format them in UTC to keep the
// server render and the browser hydration on the same day.
export function formatDate(value: string | null | undefined, locale: Locale): string {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(intlLocale(locale), {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatMonthYear(value: string, locale: Locale): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(intlLocale(locale), {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}
