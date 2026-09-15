import type { Metadata } from "next";
import * as React from "react";

import { ActionList, type ActionItem } from "@/components/brief/action-list";
import { DataMissing } from "@/components/dashboard/data-missing";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ResponsibleNotice } from "@/components/dashboard/responsible-notice";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { SENTIMENT_META, issueBarColor, textInk } from "@/lib/constants";
import { getIssueSummary, getRecommendations, getSentimentSummary } from "@/lib/data";
import { formatNumber, formatPercent } from "@/lib/format";
import {
  capitalize,
  getDictionary,
  interpolate,
  issueName,
  localize,
  numberWord,
  sentimentLabel,
  templateParts,
} from "@/lib/i18n";
import { rankIssues } from "@/lib/insights";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/types";

const NEGATIVITY_ROWS = 7;

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).brief.metaTitle };
}

function fractionWords(share: number, locale: Locale): string {
  const { fraction } = getDictionary(locale).brief;
  if (share >= 0.6) return fraction.most;
  if (share >= 0.5) return fraction.overHalf;
  if (share >= 0.4) return fraction.nearlyHalf;
  if (share >= 0.28) return fraction.third;
  return formatPercent(share, locale, 0);
}

export default async function BriefPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [sentiment, issueSummary, recommendations] = await Promise.all([
    getSentimentSummary(),
    getIssueSummary(),
    getRecommendations(),
  ]);

  if (!sentiment || !issueSummary || sentiment.distribution.length === 0) {
    return <DataMissing locale={locale} />;
  }

  const shareOf = (label: string) =>
    sentiment.distribution.find((item) => item.label === label)?.share ?? 0;
  const totalComments = sentiment.distribution.reduce((sum, item) => sum + item.count, 0);
  const majority = sentiment.distribution.reduce((best, item) =>
    item.share > best.share ? item : best,
  );

  const { substantive, loudest, angriest } = rankIssues(issueSummary.issues);
  const topAngry = angriest[0];
  const maxCount = substantive[0]?.count ?? 1;

  const mood = t.brief.mood[majority.label];
  const topics = angriest
    .slice(0, 2)
    .map((issue) => t.brief.topic[issue.issue_id] ?? issueName(issue.issue_id, locale).toLowerCase())
    .join(` ${t.brief.and} `);

  const positive = formatPercent(shareOf("positive"), locale);
  const negative = formatPercent(shareOf("negative"), locale);
  const moodNote =
    majority.label !== "neutral"
      ? interpolate(t.brief.moodNoteOther, {
          positive,
          negative,
          neutral: formatPercent(shareOf("neutral"), locale),
        })
      : interpolate(
          Math.abs(shareOf("positive") - shareOf("negative")) <= 0.03
            ? t.brief.moodNoteEven
            : t.brief.moodNoteSplit,
          { positive, negative },
        );

  const actions: ActionItem[] = (recommendations?.recommended_actions ?? []).map(
    (action, index) => {
      const primary = issueSummary.issues.find(
        (issue) => issue.issue_id === action.linked_issues[0],
      );
      const hasNegative = (primary?.negative_share ?? 0) > 0;
      return {
        rank: String(index + 1).padStart(2, "0"),
        priority: action.priority,
        priorityLabel: t.priority[action.priority],
        linked: action.linked_issues.map((id) => issueName(id, locale)).join(", "),
        title: localize(action.title, locale),
        description: localize(action.description, locale),
        evidence: localize(action.evidence, locale),
        stat: primary
          ? {
              value: formatPercent(hasNegative ? primary.negative_share : primary.share, locale, 0),
              label: hasNegative ? t.brief.statNegative : t.brief.statShare,
              danger: primary.negative_share >= 0.25,
            }
          : undefined,
      };
    },
  );

  return (
    <PageStack>
      <section className="flex flex-col gap-3.5">
        <h1 className="max-w-[24ch] text-pretty text-[31px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[38px] lg:text-[46px]">
          {templateParts(t.brief.verdict).map((part, index) => {
            if ("text" in part) return <React.Fragment key={index}>{part.text}</React.Fragment>;
            if (part.key === "mood") {
              return (
                <span key={index} style={{ color: SENTIMENT_META[majority.label].ink }}>
                  {mood}
                </span>
              );
            }
            return (
              <span key={index} className="text-terracotta">
                {topics}
              </span>
            );
          })}
        </h1>
        {recommendations ? (
          <p className="max-w-[60ch] text-base leading-[1.65] text-ink/72">
            {localize(recommendations.executive_summary, locale)} {t.brief.summaryTail}
          </p>
        ) : null}
      </section>

      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] lg:gap-5">
        <MetricCard
          label={t.brief.moodLabel}
          value={interpolate(t.brief.moodValue, {
            share: formatPercent(majority.share, locale),
            label: sentimentLabel(majority.label, locale).toLowerCase(),
          })}
          note={moodNote}
        />
        {loudest ? (
          <MetricCard
            label={t.brief.loudestLabel}
            value={issueName(loudest.issue_id, locale, loudest.issue_name)}
            note={interpolate(t.brief.loudestNote, {
              count: formatNumber(loudest.count, locale),
              share: formatPercent(loudest.share, locale),
              keywords: capitalize(loudest.top_keywords.slice(0, 4).join(", ")),
            })}
          />
        ) : null}
        {topAngry ? (
          <MetricCard
            label={t.brief.angriestLabel}
            value={interpolate(t.brief.angriestValue, {
              share: formatPercent(topAngry.negative_share, locale, 0),
            })}
            note={interpolate(t.brief.angriestNote, {
              issue: issueName(topAngry.issue_id, locale, topAngry.issue_name),
              count: formatNumber(topAngry.count, locale),
              fraction: fractionWords(topAngry.negative_share, locale),
            })}
            tone="danger"
          />
        ) : null}
      </section>

      <Panel aria-labelledby="brief-split">
        <SectionHeader
          id="brief-split"
          title={interpolate(t.brief.splitTitle, { count: formatNumber(totalComments, locale) })}
          align="baseline"
          aside={
            <span className="inline-flex items-baseline gap-2 rounded-full bg-ink/5 px-3.5 py-1.5">
              <span className="font-mono text-xl font-bold leading-none tracking-[-0.02em]">
                {formatPercent(sentiment.average_confidence, locale)}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78">
                {t.brief.avgConfidence}
              </span>
            </span>
          }
        />
        <div className="mt-[18px] flex h-14 overflow-hidden rounded-[14px] sm:h-[76px]">
          {sentiment.distribution.map((item) => (
            <div
              key={item.label}
              title={`${sentimentLabel(item.label, locale)} ${formatPercent(item.share, locale)}`}
              style={{
                width: `${Math.max(0.6, item.share * 100)}%`,
                backgroundColor: SENTIMENT_META[item.label].color,
              }}
            />
          ))}
        </div>
        <ul className="mt-[18px] grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {sentiment.distribution.map((item) => (
            <li key={item.label} className="flex items-start gap-2.5">
              <span
                className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: SENTIMENT_META[item.label].color }}
                aria-hidden="true"
              />
              <div>
                <p
                  className="font-mono text-2xl font-bold leading-none tracking-[-0.02em]"
                  style={{ color: SENTIMENT_META[item.label].ink }}
                >
                  {formatPercent(item.share, locale)}
                </p>
                <p className="mt-1.5 text-sm font-bold">{sentimentLabel(item.label, locale)}</p>
                <p className="mt-0.5 font-mono text-xs text-ink/78">
                  {interpolate(t.common.comments, { count: formatNumber(item.count, locale) })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel aria-labelledby="brief-negativity">
        <SectionHeader
          id="brief-negativity"
          title={t.brief.negativityTitle}
          description={t.brief.negativityDescription}
        />
        <ul className="mt-5 flex flex-col gap-4">
          {substantive.slice(0, NEGATIVITY_ROWS).map((issue) => {
            const color = issueBarColor(issue.negative_share);
            return (
              <li key={issue.issue_id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[15px] font-bold">
                    {issueName(issue.issue_id, locale, issue.issue_name)}
                  </p>
                  <p className="text-right">
                    <span
                      className="font-mono text-2xl font-bold leading-none tracking-[-0.02em]"
                      style={{ color: textInk(color) }}
                    >
                      {formatPercent(issue.negative_share, locale, 0)}
                    </span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78">
                      {t.common.negative}
                    </span>
                  </p>
                </div>
                <div className="mt-[7px] flex items-center gap-2.5">
                  <Meter
                    value={Math.max(3, (issue.count / maxCount) * 100)}
                    color={color}
                    className="h-3.5 flex-1 rounded-[7px]"
                  />
                  <span className="min-w-[74px] text-right font-mono text-xs tabular-nums text-ink/78">
                    {formatNumber(issue.count, locale)} · {formatPercent(issue.share, locale, 0)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>

      {actions.length > 0 ? (
        <Panel aria-labelledby="brief-actions">
          <SectionHeader
            id="brief-actions"
            title={t.brief.actionsTitle}
            description={interpolate(t.brief.actionsDescription, {
              count: capitalize(numberWord(actions.length, locale)),
            })}
          />
          <ActionList actions={actions} />
        </Panel>
      ) : null}

      <ResponsibleNotice locale={locale} />
    </PageStack>
  );
}
