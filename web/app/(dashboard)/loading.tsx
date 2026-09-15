import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const SKELETONS = [
  "h-[92px] bg-ink/9 sm:h-[140px]",
  "h-[120px] bg-ink/7 [animation-delay:100ms] sm:h-[150px]",
  "h-[200px] bg-ink/6 [animation-delay:200ms] sm:h-[230px]",
  "h-[160px] bg-ink/5 [animation-delay:300ms] sm:h-[200px]",
];

export default function Loading() {
  const t = getDictionary(getLocale());
  return (
    <div
      className="flex flex-col gap-[18px]"
      role="status"
      aria-busy="true"
      aria-label={t.shell.loadingLabel}
    >
      <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/78">
        <span
          className="block h-3.5 w-3.5 animate-spin-fast rounded-full border-2 border-ink/20 border-t-navy motion-reduce:animate-none"
          aria-hidden="true"
        />
        {t.shell.loading}
      </div>
      {SKELETONS.map((className) => (
        <div
          key={className}
          className={cn("animate-shimmer rounded-panel motion-reduce:animate-none", className)}
        />
      ))}
    </div>
  );
}
