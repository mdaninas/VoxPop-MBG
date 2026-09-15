import { AppShell } from "@/components/layout/app-shell";
import { getOverview } from "@/lib/data";
import { formatDate, formatNumber } from "@/lib/format";
import { getDictionary, interpolate } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();
  const t = getDictionary(locale);
  const overview = await getOverview();
  const meta = overview
    ? interpolate(t.shell.updated, {
        date: formatDate(overview.generated_at, locale),
        count: formatNumber(overview.usable_comments, locale),
      })
    : undefined;

  return (
    <AppShell locale={locale} meta={meta}>
      {children}
    </AppShell>
  );
}
