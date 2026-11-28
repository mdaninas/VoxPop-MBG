import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, ChartNoAxesColumnIncreasing, MessageSquare, Tags } from "lucide-react";

import { ActionList, type ActionItem } from "@/components/brief/action-list";
import { DataMissing } from "@/components/dashboard/data-missing";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ResponsibleNotice } from "@/components/dashboard/responsible-notice";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { SENTIMENT_META, issueBarColor, textInk } from "@/lib/constants";
import { getIssueSummary, getOverview, getRecommendations, getSentimentSummary } from "@/lib/data";
import { formatMonthYear, formatNumber, formatPercent } from "@/lib/format";
import { capitalize, getDictionary, interpolate, issueName, localize, numberWord, sentimentLabel, templateParts } from "@/lib/i18n";
import { rankIssues } from "@/lib/insights";
import { getLocale } from "@/lib/locale";

const NEGATIVITY_ROWS = 7;
const HERO_LINK = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).brief.metaTitle };
}

export default async function BriefPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [sentiment, issueSummary, recommendations, overview] = await Promise.all([
    getSentimentSummary(),
    getIssueSummary(),
    getRecommendations(),
    getOverview(),
  ]);

  const distribution = [...(sentiment?.distribution ?? [])].sort((a, b) => b.count - a.count);
  const totalComments = distribution.reduce((sum, item) => sum + item.count, 0);
  const [majority] = distribution;

  if (!sentiment || !issueSummary || !majority || totalComments === 0) {
    return <DataMissing locale={locale} />;
  }

  const { substantive, loudest, angriest } = rankIssues(issueSummary.issues);
  const topAngry = angriest[0];
  const maxCount = substantive[0]?.count || 1;
  const topics = angriest
    .slice(0, 2)
    .map((issue) => t.brief.topic[issue.issue_id] ?? issueName(issue.issue_id, locale).toLowerCase())
    .join(` ${t.brief.and} `);
  const headline = majority.share <= 0.5
    ? t.brief.verdictPlurality
    : topics ? t.brief.verdict : t.brief.verdictMood;

  let offset = 0;
  const chartStops = distribution.filter((item) => item.count > 0).map((item) => {
    const start = offset;
    offset += item.count;
    return `${SENTIMENT_META[item.label].color} ${100 * start / totalComments}% ${100 * offset / totalComments}%`;
  });
  const period = overview?.date_range;
  const startMonth = period && formatMonthYear(period.start, locale);
  const endMonth = period && formatMonthYear(period.end, locale);

  const actions: ActionItem[] = (recommendations?.recommended_actions ?? []).map((action, index) => {
    const primary = issueSummary.issues.find((issue) => issue.issue_id === action.linked_issues[0]);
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
  });

  return (
    <PageStack>
      <section className="brief-hero grid items-center gap-6 rounded-[24px] px-5 py-6 text-white sm:gap-8 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:gap-9 lg:rounded-[28px] lg:p-10">
        <div>
          {startMonth && endMonth ? (
            <p className="mb-4 flex items-center gap-2.5 text-xs font-semibold text-[#f4d89c] sm:mb-5 sm:text-sm">
              <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">{t.brief.period} </span>
              {startMonth === endMonth ? startMonth : `${startMonth} – ${endMonth}`}
            </p>
          ) : null}
          <h1 className="max-w-[25ch] text-pretty text-[clamp(1.75rem,4.8vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.04em]">
            {templateParts(headline).map((part, index) => "text" in part ? part.text : (
              <span key={index} className="text-[#f4d89c]">
                {part.key === "mood" ? t.brief.mood[majority.label] : topics}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[47ch] text-sm leading-relaxed text-white/80 sm:text-base">{t.brief.lead}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
            {actions.length > 0 ? (
              <a href="#brief-actions" className={`${HERO_LINK} bg-[#f4d89c] px-3.5 text-navy hover:bg-[#f9e6bc]`}>
                {t.brief.viewActions}
                <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
              </a>
            ) : null}
            <Link href="/sentiment" className={`${HERO_LINK} px-1.5 text-white underline-offset-4 hover:underline sm:border sm:border-white/30 sm:bg-white/5 sm:px-3.5 sm:hover:bg-white/15 sm:hover:no-underline`}>
              {t.brief.exploreSentiment}
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure aria-labelledby="brief-split" className="min-w-0 rounded-[20px] border border-white/15 bg-[#20394d] p-4 sm:p-6">
          <h2 id="brief-split" className="text-base font-bold tracking-tight text-white sm:text-lg">{t.brief.splitTitle}</h2>
          <div className="mt-5 grid items-center gap-4 min-[360px]:grid-cols-[auto_minmax(0,1fr)] sm:gap-6">
            <div
              aria-hidden="true"
              className="mx-auto grid size-[110px] shrink-0 place-items-center rounded-full border border-white/10 bg-white/10 p-[10px] sm:size-[146px] sm:p-[13px]"
              style={chartStops.length === 1
                ? { backgroundColor: SENTIMENT_META[majority.label].color }
                : { backgroundImage: `conic-gradient(${chartStops.join(", ")})` }}
            >
              <div className="flex size-full flex-col items-center justify-center rounded-full bg-[#20394d] px-1 text-center">
                <span className="text-[24px] font-extrabold leading-none tracking-[-0.07em] tabular-nums sm:text-[32px]">
                  {formatPercent(majority.share, locale)}
                </span>
                <span className="mt-1 text-[10px] font-semibold leading-tight text-white/80 sm:text-xs">{sentimentLabel(majority.label, locale)}</span>
              </div>
            </div>
            <ul className="min-w-0 divide-y divide-white/10">
              {distribution.map((item) => (
                <li key={item.label} className="flex items-center gap-2 py-2 text-xs sm:py-2.5 sm:text-sm">
                  <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: SENTIMENT_META[item.label].color }} aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-white/85">{sentimentLabel(item.label, locale)}</span>
                  <span className="font-mono text-xs font-bold tabular-nums text-white">{formatPercent(item.share, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/15 pt-3.5 text-xs text-white/80 sm:text-sm">
            <span>{t.brief.avgConfidence}</span>
            <span className="font-mono font-bold tabular-nums text-white">{formatPercent(sentiment.average_confidence, locale)}</span>
          </figcaption>
        </figure>
      </section>

      <div className="grid gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,215px),1fr))] lg:gap-5">
        <MetricCard label={t.brief.sampleLabel} value={formatNumber(totalComments, locale)} note={t.brief.sampleNote} icon={<MessageSquare className="size-[17px]" />} />
        {loudest ? (
          <MetricCard
            label={t.brief.loudestLabel}
            value={issueName(loudest.issue_id, locale, loudest.issue_name)}
            note={interpolate(t.brief.loudestNote, {
              count: formatNumber(loudest.count, locale),
              share: formatPercent(loudest.share, locale),
            })}
            icon={<Tags className="size-[17px]" />}
          />
        ) : null}
        {topAngry ? (
          <MetricCard
            label={t.brief.angriestLabel}
            value={issueName(topAngry.issue_id, locale, topAngry.issue_name)}
            note={interpolate(t.brief.angriestNote, {
              share: formatPercent(topAngry.negative_share, locale, 0),
              count: formatNumber(topAngry.count, locale),
            })}
            icon={<ChartNoAxesColumnIncreasing className="size-[17px]" />}
            tone="danger"
          />
        ) : null}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-6">
        {substantive.length > 0 ? (
          <Panel aria-labelledby="brief-negativity">
            <SectionHeader id="brief-negativity" title={t.brief.negativityTitle} description={t.brief.negativityDescription} />
            <ul className="mt-2 divide-y divide-ink/10">
              {substantive.slice(0, NEGATIVITY_ROWS).map((issue) => {
                const color = issueBarColor(issue.negative_share);
                return (
                  <li key={issue.issue_id} className="py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-bold">{issueName(issue.issue_id, locale, issue.issue_name)}</p>
                      <p className="shrink-0 font-mono text-base font-bold tabular-nums" style={{ color: textInk(color) }}>
                        {formatPercent(issue.negative_share, locale, 0)}<span className="sr-only"> {t.common.negative}</span>
                      </p>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3">
                      <Meter value={(issue.count / maxCount) * 100} color={color} className="h-2 flex-1 rounded-full" />
                      <span className="min-w-11 text-right font-mono text-xs tabular-nums text-ink/78">{formatNumber(issue.count, locale)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link href="/issues" className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-bold text-navy underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              {t.brief.allIssues}<ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Panel>
        ) : null}

        {actions.length > 0 ? (
          <Panel id="brief-actions" tabIndex={-1} className="scroll-mt-5 md:scroll-mt-24" aria-labelledby="brief-actions-title">
            <SectionHeader
              id="brief-actions-title"
              title={t.brief.actionsTitle}
              description={interpolate(t.brief.actionsDescription, { count: capitalize(numberWord(actions.length, locale)) })}
            />
            <ActionList actions={actions} />
          </Panel>
        ) : null}
      </div>

      <ResponsibleNotice locale={locale} />
    </PageStack>
  );
}
