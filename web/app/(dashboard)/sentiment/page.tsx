import type { Metadata } from "next";
import { SmilePlus } from "lucide-react";

import { WeeklyVolumeChart } from "@/components/charts/weekly-volume-chart";
import { DataMissing } from "@/components/dashboard/data-missing";
import { PageHeader } from "@/components/layout/page-header";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import {
  CommentExplorer,
  type ExplorerComment,
} from "@/components/sentiment/comment-explorer";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { SENTIMENT_META, SENTIMENT_ORDER } from "@/lib/constants";
import { getComments, getModelMetrics, getSentimentSummary } from "@/lib/data";
import { formatPercent } from "@/lib/format";
import { getDictionary, interpolate, sentimentLabel } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).sentimentPage.metaTitle };
}

export default async function SentimentPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [sentiment, comments, metrics] = await Promise.all([
    getSentimentSummary(),
    getComments(),
    getModelMetrics(),
  ]);

  if (!sentiment || sentiment.distribution.length === 0) {
    return <DataMissing locale={locale} />;
  }

  const sample = comments ?? [];
  const majority = sentiment.distribution.reduce((best, item) =>
    item.share > best.share ? item : best,
  );

  const model = (metrics?.sentiment_model ?? {}) as Record<string, unknown>;
  const text = (value: unknown) =>
    typeof value === "string" && value ? value.replace(/_/g, " ") : t.sentimentPage.notEvaluated;
  const percent = (value: unknown) =>
    typeof value === "number" ? formatPercent(value, locale) : t.sentimentPage.notEvaluated;
  const modelRows = [
    { label: t.sentimentPage.modelMethod, value: text(model.method) },
    { label: t.sentimentPage.modelLabelSource, value: text(model.label_source) },
    { label: t.sentimentPage.modelAccuracy, value: percent(model.accuracy) },
    {
      label: interpolate(t.sentimentPage.modelBaseline, {
        label: sentimentLabel(majority.label, locale),
      }),
      value: formatPercent(majority.share, locale),
    },
    { label: t.sentimentPage.modelMacroF1, value: percent(model.macro_f1) },
    {
      label: t.sentimentPage.modelPrecisionRecall,
      value: `${percent(model.precision_macro)} / ${percent(model.recall_macro)}`,
    },
  ];

  const classConfidence = SENTIMENT_ORDER.map((label) => {
    const subset = sample.filter((comment) => comment.sentiment === label);
    const average = subset.length
      ? subset.reduce((sum, comment) => sum + comment.sentiment_confidence, 0) / subset.length
      : null;
    return { label, average };
  });

  const explorerComments: ExplorerComment[] = sample.map((comment) => ({
    id: comment.id,
    text: comment.text,
    sentiment: comment.sentiment,
    confidence: comment.sentiment_confidence,
    issueId: comment.issue_id,
    riskScore: comment.risk_score,
    riskLevel: comment.risk_level,
    date: comment.date,
  }));

  return (
    <PageStack>
      <PageHeader
        icon={SmilePlus}
        eyebrow={t.sentimentPage.eyebrow}
        title={interpolate(t.sentimentPage.title, {
          share: formatPercent(majority.share, locale),
          label: sentimentLabel(majority.label, locale).toLowerCase(),
        })}
        description={t.sentimentPage.lead}
        action={explorerComments.length > 0 ? { label: t.sentimentPage.jumpToExplorer, href: "#comment-explorer" } : undefined}
      />

      {sentiment.timeline && sentiment.timeline.length > 0 ? (
        <Panel aria-labelledby="sentiment-weekly">
          <SectionHeader
            id="sentiment-weekly"
            title={t.sentimentPage.weeklyTitle}
            description={t.sentimentPage.weeklyDescription}
          />
          <WeeklyVolumeChart data={sentiment.timeline} locale={locale} />
        </Panel>
      ) : null}

      <section className="grid grid-cols-1 gap-[18px] sm:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] lg:gap-6">
        <Panel aria-labelledby="sentiment-confidence">
          <SectionHeader id="sentiment-confidence" title={t.sentimentPage.confidenceTitle} description={t.sentimentPage.confidenceDescription} />
          <ul className="mt-[18px] flex flex-col gap-3.5">
            {classConfidence.map(({ label, average }) => (
              <li key={label}>
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-semibold">{sentimentLabel(label, locale)}</span>
                  <span className="text-right font-mono text-xs text-ink/75 sm:text-sm">{average === null ? t.sentimentPage.notEvaluated : formatPercent(average, locale)}</span>
                </div>
                <Meter
                  value={(average ?? 0) * 100}
                  color={SENTIMENT_META[label].color}
                  className="mt-1.5"
                />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel aria-labelledby="sentiment-model">
          <SectionHeader id="sentiment-model" title={t.sentimentPage.modelTitle} />
          <dl className="mt-3.5">
            {modelRows.map((row) => (
              <div
                key={row.label}
                className="flex justify-between gap-3 border-b border-ink/10 py-[11px] text-sm"
              >
                <dt className="text-ink/65">{row.label}</dt>
                <dd className="text-right font-mono font-bold">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3.5 text-xs leading-[1.6] text-ink/78">{t.sentimentPage.modelCaveat}</p>
        </Panel>
      </section>

      {explorerComments.length > 0 ? (
        <CommentExplorer comments={explorerComments} locale={locale} />
      ) : null}
    </PageStack>
  );
}
