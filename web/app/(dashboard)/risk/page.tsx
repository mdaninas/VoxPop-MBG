import type { Metadata } from "next";

import { DataMissing } from "@/components/dashboard/data-missing";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ResponsibleNotice } from "@/components/dashboard/responsible-notice";
import { PageHeader } from "@/components/layout/page-header";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import { ReviewQueue, type QueueItem } from "@/components/risk/review-queue";
import { Panel } from "@/components/ui/card";
import { getRiskThresholds, getRiskWeights } from "@/lib/analyzer";
import { CUE_ORDER, RISK_META, RISK_ORDER } from "@/lib/constants";
import { getComments, getOverview, getRiskSummary } from "@/lib/data";
import { formatDate, formatNumber, formatPercent, formatWeight } from "@/lib/format";
import {
  cueLabel,
  getDictionary,
  interpolate,
  issueName,
  narrativeLabel,
  riskLabel,
} from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

// Visual emphasis for the band strip, not the real distribution.
const BAND_WEIGHTS: Record<RiskLevel, number> = {
  low: 60,
  medium: 16,
  high: 14,
  needs_verification: 10,
};

// Pipeline defaults, used only if analyzer_rules.json fails validation.
const DEFAULT_THRESHOLDS = { low_max: 24, medium_max: 39, high_max: 59 };

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).riskPage.metaTitle };
}

export default async function RiskPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [risk, comments, overview] = await Promise.all([
    getRiskSummary(),
    getComments(),
    getOverview(),
  ]);

  if (!risk) {
    return <DataMissing locale={locale} />;
  }

  const usable =
    overview?.usable_comments ?? risk.distribution.reduce((sum, item) => sum + item.count, 0);
  const flaggedShare = formatPercent(usable > 0 ? risk.total_flagged / usable : 0, locale);
  const thresholds = getRiskThresholds() ?? DEFAULT_THRESHOLDS;
  const weights = getRiskWeights();

  const ranges: Record<RiskLevel, string> = {
    low: `0–${thresholds.low_max}`,
    medium: `${thresholds.low_max + 1}–${thresholds.medium_max}`,
    high: `${thresholds.medium_max + 1}–${thresholds.high_max}`,
    needs_verification: `${thresholds.high_max + 1}–100`,
  };

  const queue: QueueItem[] = (comments ?? [])
    .filter((comment) => comment.risk_level !== "low")
    .sort((a, b) => b.risk_score - a.risk_score)
    .map((comment) => ({
      id: comment.id,
      text: comment.text,
      issue: issueName(comment.issue_id, locale, comment.issue_name),
      date: formatDate(comment.date, locale),
      level: comment.risk_level,
      score: comment.risk_score,
      cues: comment.risk_reasons.map((reason) => ({
        label: cueLabel(reason.type, locale),
        term: reason.term,
        weight: weights?.[reason.type] ?? 0,
      })),
    }));

  return (
    <PageStack>
      <PageHeader
        eyebrow={t.riskPage.eyebrow}
        title={interpolate(t.riskPage.title, { count: formatNumber(risk.total_flagged, locale) })}
        description={interpolate(t.riskPage.lead, { share: flaggedShare })}
        tone="danger"
      />

      <ResponsibleNotice locale={locale} variant="danger" />

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] lg:gap-[18px]">
        <MetricCard
          variant="stat"
          label={t.riskPage.statFlagged}
          value={formatNumber(risk.total_flagged, locale)}
          note={interpolate(t.riskPage.statFlaggedSub, { share: flaggedShare })}
          valueColor="#8a6d23"
        />
        <MetricCard
          variant="stat"
          label={t.riskPage.statHigh}
          value={formatNumber(risk.high_risk_count, locale)}
          note={interpolate(t.riskPage.statHighSub, { range: ranges.high })}
          valueColor="#a8621f"
        />
        <MetricCard
          variant="stat"
          label={t.riskPage.statNeeds}
          value={formatNumber(risk.needs_verification_count, locale)}
          note={interpolate(
            risk.needs_verification_count === 0 ? t.riskPage.statNeedsNone : t.riskPage.statNeedsSub,
            { min: thresholds.high_max + 1 },
          )}
        />
        <MetricCard
          variant="stat"
          label={t.riskPage.statAvg}
          value={formatNumber(risk.average_flagged_risk_score, locale)}
          note={t.riskPage.statAvgSub}
        />
      </section>

      <Panel aria-labelledby="risk-bands">
        <SectionHeader
          id="risk-bands"
          title={t.riskPage.bandsTitle}
          description={t.riskPage.bandsDescription}
        />
        <div className="mt-[18px] flex h-11 overflow-hidden rounded-xl" aria-hidden="true">
          {RISK_ORDER.map((level) => (
            <div
              key={level}
              className={cn(
                "flex min-w-0 items-center justify-center font-mono text-[11px] font-bold",
                level === "medium" || level === "high" ? "text-ink" : "text-white",
              )}
              style={{ flex: BAND_WEIGHTS[level], backgroundColor: RISK_META[level].color }}
            >
              {ranges[level]}
            </div>
          ))}
        </div>
        <ul className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]">
          {RISK_ORDER.map((level) => {
            const bucket = risk.distribution.find((item) => item.level === level);
            return (
              <li key={level} className="flex items-start gap-[9px]">
                <span
                  className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-[3px]"
                  style={{ backgroundColor: RISK_META[level].color }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold">{riskLabel(level, locale)}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink/78">
                    <span className="sr-only">{ranges[level]} · </span>
                    {formatNumber(bucket?.count ?? 0, locale)} ·{" "}
                    {formatPercent(bucket?.share ?? 0, locale)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>

      <section className="grid grid-cols-1 gap-[18px] sm:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] lg:gap-6">
        {weights ? (
          <Panel aria-labelledby="risk-cues">
            <SectionHeader
              id="risk-cues"
              title={t.riskPage.cuesTitle}
              description={t.riskPage.cuesDescription}
            />
            <ul className="mt-3.5">
              {CUE_ORDER.filter((type) => type in weights).map((type) => (
                <li
                  key={type}
                  className="flex items-center gap-3 border-b border-ink/10 py-2.5"
                >
                  <span className="min-w-0 flex-1 text-sm font-semibold">
                    {cueLabel(type, locale)}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[13px] font-bold",
                      weights[type] < 0 ? "text-leaf-ink" : "text-terracotta-deep",
                    )}
                  >
                    {formatWeight(weights[type])}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        ) : null}

        <Panel aria-labelledby="risk-narratives">
          <SectionHeader id="risk-narratives" title={t.riskPage.narrativesTitle} />
          {risk.top_risk_narratives.length > 0 ? (
            <ul className="mt-4 flex flex-col gap-2.5">
              {risk.top_risk_narratives.map((narrative, index) => (
                <li
                  key={narrative.code}
                  className={cn(
                    "flex items-center justify-between gap-3.5 rounded-[14px] border px-4 py-3.5",
                    index < 2
                      ? "border-terracotta/28 bg-terracotta/6"
                      : "border-ink/10 bg-ink/3",
                  )}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-[1.4]">
                      {narrativeLabel(narrative.code, locale)}
                    </p>
                    <p className="mt-[3px] font-mono text-[11px] text-ink/78">
                      {interpolate(t.riskPage.narrativeAvg, {
                        score: narrative.average_risk_score,
                      })}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-lg font-bold">
                    {formatNumber(narrative.count, locale)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-ink/70">{t.riskPage.noNarratives}</p>
          )}
        </Panel>
      </section>

      {queue.length > 0 ? <ReviewQueue items={queue} locale={locale} /> : null}
    </PageStack>
  );
}
