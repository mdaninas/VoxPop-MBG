"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { CompositionBar } from "@/components/charts/composition-bar";
import { SectionHeader } from "@/components/layout/section-header";
import { PillButton } from "@/components/ui/button";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { Pagination } from "@/components/ui/pagination";
import { SENTIMENT_META, SENTIMENT_ORDER, issueBarColor, textInk } from "@/lib/constants";
import { formatNumber, formatPercent } from "@/lib/format";
import { getDictionary, interpolate, sentimentLabel } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, SentimentLabel } from "@/lib/types";

const PAGE_SIZE = 6;

export interface IssueView {
  id: string;
  name: string;
  count: number;
  share: number;
  negativeShare: number;
  severity: number;
  dominant: SentimentLabel;
  breakdown: Record<SentimentLabel, number>;
  keywords: string[];
  quotes: string[];
  action?: { title: string; description: string };
}

type Sort = "volume" | "negativity" | "severity";

const SORTS: Record<Sort, (a: IssueView, b: IssueView) => number> = {
  volume: (a, b) => b.count - a.count,
  negativity: (a, b) => b.negativeShare - a.negativeShare || b.count - a.count,
  severity: (a, b) => b.severity - a.severity || b.count - a.count,
};

const monoLabel = "font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78";

export function IssueExplorer({ issues, locale }: { issues: IssueView[]; locale: Locale }) {
  const t = getDictionary(locale);
  const cardsRef = React.useRef<HTMLElement>(null);
  const [sort, setSort] = React.useState<Sort>("volume");
  const [page, setPage] = React.useState(0);
  const [openId, setOpenId] = React.useState<string | null>(null);

  const sorted = React.useMemo(() => [...issues].sort(SORTS[sort]), [issues, sort]);
  const maxCount = Math.max(1, ...issues.map((issue) => issue.count));
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(page, pageCount - 1);
  const pageItems = sorted.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);

  const sortLabels: Record<Sort, string> = {
    volume: t.issuesPage.sortVolume,
    negativity: t.issuesPage.sortNegativity,
    severity: t.issuesPage.sortSeverity,
  };

  function changeSort(next: Sort) {
    setSort(next);
    setPage(0);
    setOpenId(null);
  }

  function changePage(next: number) {
    setPage(next);
    setOpenId(null);
    const top = cardsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) cardsRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <Panel aria-labelledby="issues-volume">
        <SectionHeader
          id="issues-volume"
          title={t.issuesPage.volumeTitle}
          aside={
            <div
              role="group"
              aria-label={t.issuesPage.sortLabel}
              className="flex gap-2 overflow-x-auto"
            >
              {(Object.keys(SORTS) as Sort[]).map((value) => (
                <PillButton key={value} active={sort === value} onClick={() => changeSort(value)}>
                  {sortLabels[value]}
                </PillButton>
              ))}
            </div>
          }
        />
        <ul className="mt-5 flex flex-col gap-3.5">
          {sorted.map((issue) => {
            const color = issueBarColor(issue.negativeShare);
            return (
              <li key={issue.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-bold">{issue.name}</p>
                  <p className="shrink-0 font-mono text-xs text-ink/78">
                    {interpolate(t.issuesPage.rowMeta, {
                      count: formatNumber(issue.count, locale),
                      severity: issue.severity,
                    })}
                  </p>
                </div>
                <div className="mt-[7px] flex items-center gap-2">
                  <Meter
                    value={Math.max(3, (issue.count / maxCount) * 100)}
                    color="rgba(22,48,74,0.55)"
                    className="h-3 flex-1"
                  />
                  <Meter
                    value={Math.max(3, issue.negativeShare * 100)}
                    color={color}
                    className="h-3 w-14 shrink-0 bg-terracotta/12 sm:w-[110px]"
                  />
                  <span
                    className="w-[42px] shrink-0 text-right font-mono text-xs font-bold"
                    style={{ color: textInk(color) }}
                  >
                    {formatPercent(issue.negativeShare, locale, 0)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-[18px] font-mono text-[11px] text-ink/78">{t.issuesPage.legend}</p>
      </Panel>

      <section ref={cardsRef} className="flex scroll-mt-4 flex-col gap-3.5">
        <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(330px,1fr))] lg:gap-5">
          {pageItems.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              locale={locale}
              open={openId === issue.id}
              onToggle={() => setOpenId(openId === issue.id ? null : issue.id)}
            />
          ))}
        </div>
        <Pagination
          label={interpolate(t.issuesPage.showing, {
            from: current * PAGE_SIZE + 1,
            to: current * PAGE_SIZE + pageItems.length,
            total: sorted.length,
          })}
          page={current}
          pageCount={pageCount}
          prevLabel={t.common.prev}
          nextLabel={t.common.next}
          onPageChange={changePage}
        />
      </section>
    </>
  );
}

function IssueCard({
  issue,
  locale,
  open,
  onToggle,
}: {
  issue: IssueView;
  locale: Locale;
  open: boolean;
  onToggle: () => void;
}) {
  const t = getDictionary(locale);
  const color = issueBarColor(issue.negativeShare);
  const detailId = `issue-detail-${issue.id}`;

  return (
    <article
      className={cn(
        "rounded-panel border bg-surface p-5 shadow-card-soft sm:p-6",
        open ? "border-ink/22" : "border-ink/10",
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailId}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-3 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4"
        >
          <span className="min-w-0">
            <span className="block text-lg font-extrabold tracking-[-0.01em]">{issue.name}</span>
            <span className="mt-1 block font-mono text-xs font-normal text-ink/78">
              {interpolate(t.common.commentsOfSample, {
                count: formatNumber(issue.count, locale),
                share: formatPercent(issue.share, locale, 0),
              })}
            </span>
          </span>
          <span className="shrink-0 text-right">
            <span
              className="block text-[28px] font-extrabold leading-tight tracking-[-0.02em] tabular-nums"
              style={{ color: textInk(color) }}
            >
              {issue.severity}
            </span>
            <span className="block font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-ink/78">
              {t.common.severity}
            </span>
          </span>
        </button>
      </h3>

      <CompositionBar breakdown={issue.breakdown} className="mt-4" />
      <p className="mt-2.5 font-mono text-[11px] text-ink/78">
        {interpolate(t.issuesPage.negativeDominant, {
          share: formatPercent(issue.negativeShare, locale, 0),
          label: sentimentLabel(issue.dominant, locale),
        })}
      </p>

      <div
        id={detailId}
        hidden={!open}
        className="mt-4 flex flex-col gap-3.5 border-t border-ink/12 pt-4"
      >
        <dl className="grid grid-cols-2 gap-2">
          {SENTIMENT_ORDER.map((label) => (
            <div key={label} className="rounded-xl bg-ink/4 px-3 py-2.5">
              <dt className="text-xs text-ink/78">
                {label === "sarcastic_or_ambiguous"
                  ? t.sentimentPage.filterSarcastic
                  : sentimentLabel(label, locale)}
              </dt>
              <dd
                className="mt-[3px] font-mono text-sm font-bold"
                style={{ color: SENTIMENT_META[label].ink }}
              >
                {formatNumber(issue.breakdown[label] ?? 0, locale)}
              </dd>
            </div>
          ))}
        </dl>

        {issue.keywords.length > 0 ? (
          <div>
            <p className={cn(monoLabel, "mb-[7px]")}>{t.issuesPage.topKeywords}</p>
            <div className="flex flex-wrap gap-1.5">
              {issue.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-lg bg-ink/6 px-[9px] py-1 font-mono text-[11px] text-ink/70"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {issue.quotes.length > 0 ? (
          <div>
            <p className={cn(monoLabel, "mb-[7px]")}>{t.issuesPage.sampleComments}</p>
            {issue.quotes.map((quote, index) => (
              <p
                key={index}
                className="mb-2 break-words border-l-[3px] pl-3 text-sm leading-[1.55] text-ink/78"
                style={{ borderLeftColor: color }}
              >
                “{quote}”
              </p>
            ))}
          </div>
        ) : null}

        {issue.action ? (
          <div className="rounded-xl border border-dashed border-ink/22 px-3.5 py-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-gold-eyebrow">
              {t.issuesPage.recommendedAction}
            </p>
            <p className="mt-1.5 text-sm font-bold">{issue.action.title}</p>
            <p className="mt-1 text-[13px] leading-[1.55] text-ink/70">
              {issue.action.description}
            </p>
          </div>
        ) : null}
      </div>

      {!open ? (
        // Mouse and touch shortcut; keyboard users toggle with the heading button.
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={onToggle}
          className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-gold-eyebrow hover:text-ink"
        >
          {t.issuesPage.openDetail}
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </article>
  );
}
