"use client";

import * as React from "react";
import { Search, SearchX } from "lucide-react";

import { IssueChip, RiskBadge, SentimentBadge } from "@/components/dashboard/status-badges";
import { SectionHeader } from "@/components/layout/section-header";
import { Button, PillButton } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { formatDate, formatNumber, formatPercent } from "@/lib/format";
import { getDictionary, interpolate, issueName, sentimentLabel } from "@/lib/i18n";
import type { Locale, RiskLevel, SentimentLabel } from "@/lib/types";

const PAGE_SIZE = 12;

export interface ExplorerComment {
  id: string;
  text: string;
  sentiment: SentimentLabel;
  confidence: number;
  issueId: string;
  riskScore: number;
  riskLevel: RiskLevel;
  date?: string;
}

type Filter = SentimentLabel | "all";

const FILTERS: Filter[] = ["all", "negative", "positive", "neutral", "sarcastic_or_ambiguous"];

export function CommentExplorer({
  comments,
  locale,
}: {
  comments: ExplorerComment[];
  locale: Locale;
}) {
  const t = getDictionary(locale);
  const sectionRef = React.useRef<HTMLElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [page, setPage] = React.useState(0);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return comments.filter((comment) => {
      if (query && !comment.text.toLowerCase().includes(query)) return false;
      if (filter !== "all" && comment.sentiment !== filter) return false;
      return true;
    });
  }, [comments, search, filter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount - 1);
  const rows = filtered.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);

  function filterLabel(value: Filter): string {
    if (value === "all") return t.sentimentPage.filterAll;
    if (value === "sarcastic_or_ambiguous") return t.sentimentPage.filterSarcastic;
    return sentimentLabel(value, locale);
  }

  function changePage(next: number) {
    setPage(next);
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 90) sectionRef.current?.focus();
  }

  function clearFilters() {
    setSearch("");
    setFilter("all");
    setPage(0);
    searchRef.current?.focus();
  }

  return (
    <section id="comment-explorer" ref={sectionRef} tabIndex={-1} className="flex scroll-mt-5 flex-col gap-3.5 md:scroll-mt-24" aria-labelledby="explorer-title">
      <SectionHeader
        id="explorer-title"
        title={t.sentimentPage.explorerTitle}
        aside={
          <span role="status" className="rounded-lg bg-navy/6 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-navy">
            {interpolate(t.sentimentPage.explorerCount, {
              count: formatNumber(filtered.length, locale),
              total: formatNumber(comments.length, locale),
            })}
          </span>
        }
      />

      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/72"
          aria-hidden="true"
        />
        <Input
          ref={searchRef}
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          placeholder={t.sentimentPage.searchPlaceholder}
          aria-label={t.sentimentPage.searchPlaceholder}
          className="pl-[42px]"
        />
      </div>

      <div
        role="group"
        aria-label={t.sentimentPage.filterLabel}
        className="flex flex-wrap gap-2 pb-1"
      >
        {FILTERS.map((value) => (
          <PillButton
            key={value}
            active={filter === value}
            onClick={() => {
              setFilter(value);
              setPage(0);
            }}
          >
            {filterLabel(value)}
          </PillButton>
        ))}
      </div>

      {rows.length > 0 ? (
        <>
          <ul className="flex flex-col gap-3">
            {rows.map((comment) => (
              <li key={comment.id}>
                <article className="rounded-inner border border-ink/10 bg-surface p-4 sm:px-[22px] sm:py-5">
                  <p className="break-words text-[15px] leading-[1.6]">{comment.text}</p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <SentimentBadge sentiment={comment.sentiment} locale={locale} />
                    <IssueChip>{issueName(comment.issueId, locale)}</IssueChip>
                    <RiskBadge level={comment.riskLevel} locale={locale} score={comment.riskScore} />
                    <span className="ml-auto font-mono text-[11px] text-ink/78">
                      {interpolate(t.sentimentPage.confidenceDate, {
                        confidence: formatPercent(comment.confidence, locale, 0),
                        date: formatDate(comment.date, locale),
                      })}
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          {pageCount > 1 ? (
            <Pagination
              label={interpolate(t.sentimentPage.showing, {
                from: formatNumber(current * PAGE_SIZE + 1, locale),
                to: formatNumber(current * PAGE_SIZE + rows.length, locale),
                total: formatNumber(filtered.length, locale),
              })}
              page={current}
              pageCount={pageCount}
              prevLabel={t.common.prev}
              nextLabel={t.common.next}
              onPageChange={changePage}
            />
          ) : null}
        </>
      ) : (
        <EmptyState
          icon={SearchX}
          title={t.sentimentPage.emptyTitle}
          description={interpolate(t.sentimentPage.emptyBody, {
            total: formatNumber(comments.length, locale),
          })}
          action={<Button onClick={clearFilters}>{t.sentimentPage.clearFilters}</Button>}
        />
      )}
    </section>
  );
}
