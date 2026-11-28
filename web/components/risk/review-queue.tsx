"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";

import { IssueChip, RiskBadge } from "@/components/dashboard/status-badges";
import { SectionHeader } from "@/components/layout/section-header";
import { Button, PillButton } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Meter } from "@/components/ui/meter";
import { RISK_META } from "@/lib/constants";
import { formatNumber, formatPercent, formatWeight } from "@/lib/format";
import { getDictionary, interpolate } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, RiskLevel } from "@/lib/types";

// Review decisions survive reloads in this browser only; nothing is sent anywhere.
const STORAGE_KEY = "voxpop.review-queue.v1";
const BATCH = 10;

export interface QueueItem {
  id: string;
  text: string;
  issue: string;
  date: string;
  level: RiskLevel;
  score: number;
  cues: { label: string; term: string; weight: number }[];
}

type Decision = "reviewed" | "dismissed";
type QueueFilter = "all" | "high" | "medium";
type LastDecision = { id: string; decision: Decision; index: number };

const FILTERS: QueueFilter[] = ["all", "high", "medium"];

function matchesFilter(level: RiskLevel, filter: QueueFilter): boolean {
  if (filter === "high") return level === "high" || level === "needs_verification";
  if (filter === "medium") return level === "medium";
  return true;
}

export function ReviewQueue({ items, locale }: { items: QueueItem[]; locale: Locale }) {
  const t = getDictionary(locale);
  const [handled, setHandled] = React.useState<Record<string, Decision>>({});
  const [filter, setFilter] = React.useState<QueueFilter>("all");
  const [visible, setVisible] = React.useState(BATCH);
  const [lastDecision, setLastDecision] = React.useState<LastDecision | null>(null);
  const undoRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
      if (saved && typeof saved === "object") setHandled(saved);
    } catch {
      // Unreadable storage: start with an empty queue history.
    }
  }, []);

  React.useEffect(() => {
    if (lastDecision) undoRef.current?.focus({ preventScroll: true });
  }, [lastDecision]);

  function save(next: Record<string, Decision>) {
    setHandled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage full or blocked: the decision still applies for this visit.
    }
  }

  const handledCount = items.filter((item) => handled[item.id]).length;
  const open = items.filter((item) => !handled[item.id] && matchesFilter(item.level, filter));
  const shown = open.slice(0, visible);
  const progress = items.length > 0 ? handledCount / items.length : 0;
  const cleared = handledCount === items.length;
  const filterLabels: Record<QueueFilter, string> = {
    all: t.riskPage.queueAll,
    high: t.riskPage.queueHigh,
    medium: t.riskPage.queueMedium,
  };

  function changeFilter(next: QueueFilter) {
    setFilter(next);
    setVisible(BATCH);
    setLastDecision(null);
  }

  function undo() {
    if (!lastDecision) return;
    const { id } = lastDecision;
    const next = { ...handled };
    delete next[id];
    save(next);
    setLastDecision(null);
    requestAnimationFrame(() => document.getElementById(`review-item-${id}`)?.focus({ preventScroll: true }));
  }

  const acknowledgement = lastDecision ? (
    <li className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-leaf/25 bg-surface px-4 py-2.5">
      <p role="status" className="flex items-center gap-2 text-sm font-semibold text-leaf-ink">
        <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
        {lastDecision.decision === "reviewed" ? t.riskPage.reviewedNotice : t.riskPage.dismissedNotice}
      </p>
      <Button ref={undoRef} variant="ghost" size="sm" onClick={undo}>{t.riskPage.undo}</Button>
    </li>
  ) : null;

  return (
    <section id="review-queue" tabIndex={-1} className="flex scroll-mt-5 flex-col gap-3.5 md:scroll-mt-24" aria-labelledby="queue-title">
      <SectionHeader
        id="queue-title"
        title={t.riskPage.queueTitle}
        aside={
          <span className="font-mono text-[11px] text-ink/78" aria-live="polite">
            {interpolate(t.riskPage.queueCount, {
              open: formatNumber(open.length, locale),
              handled: formatNumber(handledCount, locale),
            })}
          </span>
        }
      />

      <div className="rounded-inner border border-ink/10 bg-surface px-[18px] py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2.5">
          <span className="font-mono text-[26px] font-bold leading-none tracking-[-0.02em]">
            {formatPercent(progress, locale, 0)}
          </span>
          <span className="text-[13px] text-ink/78">
            {interpolate(t.riskPage.progressNote, {
              handled: formatNumber(handledCount, locale),
              total: formatNumber(items.length, locale),
            })}
          </span>
        </div>
        <Meter value={progress * 100} color="#43a85a" className="mt-3 bg-ink/8" />
      </div>

      <div
        role="group"
        aria-label={t.riskPage.queueFilterLabel}
        className="flex flex-wrap gap-2 pb-1"
      >
        {FILTERS.map((value) => (
          <PillButton
            key={value}
            active={filter === value}
            onClick={() => changeFilter(value)}
          >
            {filterLabels[value]}
          </PillButton>
        ))}
      </div>

      {shown.length > 0 || acknowledgement ? (
        <ul className="flex flex-col gap-3">
          {shown.map((item, index) => (
            <React.Fragment key={item.id}>
              {lastDecision?.index === index ? acknowledgement : null}
              <QueueCard
                item={item}
                rank={index + 1}
                locale={locale}
                onDecide={(decision) => {
                  save({ ...handled, [item.id]: decision });
                  setLastDecision({ id: item.id, decision, index });
                }}
              />
            </React.Fragment>
          ))}
          {lastDecision && lastDecision.index >= shown.length ? acknowledgement : null}
        </ul>
      ) : null}

      {open.length > shown.length ? (
        <Button variant="ghost" className="self-center" onClick={() => setVisible((count) => count + BATCH)}>
          {interpolate(t.riskPage.showMore, { count: Math.min(BATCH, open.length - shown.length) })}
        </Button>
      ) : null}

      {open.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          iconClassName="text-leaf"
          title={cleared ? t.riskPage.clearedTitle : t.riskPage.emptyBucketTitle}
          description={
            !cleared
              ? t.riskPage.emptyBucketBody
              : handledCount === 1
                ? t.riskPage.clearedBodyOne
                : interpolate(t.riskPage.clearedBody, { count: formatNumber(handledCount, locale) })
          }
          action={
            <Button
              variant="ghost"
              onClick={() => {
                if (cleared) save({});
                changeFilter("all");
              }}
            >
              {cleared ? t.riskPage.reopen : t.riskPage.showAll}
            </Button>
          }
        />
      ) : null}
    </section>
  );
}

function QueueCard({
  item,
  rank,
  locale,
  onDecide,
}: {
  item: QueueItem;
  rank: number;
  locale: Locale;
  onDecide: (decision: Decision) => void;
}) {
  const t = getDictionary(locale);
  const meta = RISK_META[item.level];

  return (
    <li>
      <article
        id={`review-item-${item.id}`}
        tabIndex={-1}
        className="rounded-inner border border-l-[5px] border-terracotta/22 bg-surface p-4 sm:px-[22px] sm:py-5"
        style={{ borderLeftColor: meta.color }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-[26px] min-w-[34px] items-center justify-center rounded-[9px] bg-ink/8 px-2 font-mono text-xs font-bold text-ink/78">
            #{rank}
          </span>
          <RiskBadge level={item.level} locale={locale} />
          <IssueChip>{item.issue}</IssueChip>
          <span className="ml-auto font-mono text-[11px] text-ink/78">{item.date}</span>
        </div>

        <div className="mt-3.5 flex items-center gap-3">
          <span
            className="font-mono text-[32px] font-bold leading-none tracking-[-0.03em]"
            style={{ color: meta.ink }}
          >
            {item.score}
          </span>
          <Meter
            value={item.score}
            color={meta.color}
            className="min-w-[60px] flex-1 bg-ink/8"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/78">
            {item.cues.length === 1
              ? t.riskPage.cueCountOne
              : interpolate(t.riskPage.cueCount, { count: item.cues.length })}
          </span>
        </div>

        <p className="mt-3.5 break-words text-[15px] leading-[1.6]">{item.text}</p>

        <div className="mt-3.5 rounded-xl bg-ink/[0.035] px-3.5 py-3">
          <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78">
            {t.riskPage.whyScore}
          </p>
          <ul>
            {item.cues.map((cue, index) => (
              <li key={index} className="flex items-center gap-2.5 py-[5px]">
                <span className="min-w-0 flex-1 text-[13px]">{cue.label}</span>
                <span className="font-mono text-[11px] text-ink/78">
                  {cue.term ? `“${cue.term}”` : t.common.noTerm}
                </span>
                <span
                  className={cn(
                    "w-[34px] text-right font-mono text-xs font-bold",
                    cue.weight < 0 ? "text-leaf-ink" : "text-terracotta-deep",
                  )}
                >
                  {formatWeight(cue.weight)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-[5px] flex items-center gap-2.5 border-t border-ink/12 pt-[9px]">
            <span className="flex-1 text-[13px] font-bold">{t.common.total}</span>
            <span className="font-mono text-[13px] font-bold">{item.score}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => onDecide("reviewed")}>{t.riskPage.markReviewed}</Button>
          <Button variant="ghost" className="px-4" onClick={() => onDecide("dismissed")}>
            {t.riskPage.notConcern}
          </Button>
        </div>
      </article>
    </li>
  );
}
