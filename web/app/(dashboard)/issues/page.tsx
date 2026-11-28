import type { Metadata } from "next";
import { Tags } from "lucide-react";

import { CompositionBar } from "@/components/charts/composition-bar";
import { DataMissing } from "@/components/dashboard/data-missing";
import { IssueExplorer, type IssueView } from "@/components/issues/issue-explorer";
import { PageHeader } from "@/components/layout/page-header";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { issueBarColor, textInk } from "@/lib/constants";
import { getIssueSummary, getRecommendations } from "@/lib/data";
import { formatNumber, formatPercent } from "@/lib/format";
import {
  getDictionary,
  interpolate,
  issueName,
  localize,
  sentenceCase,
  sentimentLabel,
} from "@/lib/i18n";
import { actionForIssue, rankIssues } from "@/lib/insights";
import { getLocale } from "@/lib/locale";

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).issuesPage.metaTitle };
}

export default async function IssuesPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [issueSummary, recommendations] = await Promise.all([
    getIssueSummary(),
    getRecommendations(),
  ]);

  if (!issueSummary || issueSummary.issues.length === 0) {
    return <DataMissing locale={locale} />;
  }

  const all = [...issueSummary.issues].sort((a, b) => b.count - a.count);
  const { substantive, loudest, angriest } = rankIssues(all);
  const actions = recommendations?.recommended_actions ?? [];
  const uncategorized = all.find((issue) => issue.issue_id === "other");

  const title =
    loudest && angriest[0]
      ? interpolate(t.issuesPage.title, {
          loudest: sentenceCase(issueName(loudest.issue_id, locale, loudest.issue_name)),
          angriest: sentenceCase(issueName(angriest[0].issue_id, locale, angriest[0].issue_name)),
        })
      : t.issuesPage.metaTitle;

  const views: IssueView[] = substantive.map((issue) => {
    const action = actionForIssue(actions, issue.issue_id);
    return {
      id: issue.issue_id,
      name: issueName(issue.issue_id, locale, issue.issue_name),
      count: issue.count,
      share: issue.share,
      negativeShare: issue.negative_share,
      severity: issue.severity_score,
      dominant: issue.dominant_sentiment,
      breakdown: issue.sentiment_breakdown,
      keywords: issue.top_keywords,
      quotes: issue.representative_comments.slice(0, 2),
      action: action
        ? {
            title: localize(action.title, locale),
            description: localize(action.description, locale),
          }
        : undefined,
    };
  });

  return (
    <PageStack>
      <PageHeader
        icon={Tags}
        eyebrow={t.issuesPage.eyebrow}
        title={title}
        description={t.issuesPage.lead}
        action={views.length > 0 ? { label: t.issuesPage.jumpToDetails, href: "#issue-details" } : undefined}
      />

      {views.length > 0 ? <IssueExplorer issues={views} locale={locale} /> : null}

      <Panel aria-labelledby="issues-all">
        <SectionHeader
          id="issues-all"
          title={interpolate(t.issuesPage.allTitle, { count: all.length })}
          description={interpolate(t.issuesPage.allDescription, {
            share: formatPercent(uncategorized?.share ?? 0, locale, 0),
          })}
        />
        <ul className="mt-3">
          {all.map((issue) => {
            const color = issueBarColor(issue.negative_share);
            return (
              <li
                key={issue.issue_id}
                className="grid grid-cols-2 items-center gap-x-4 gap-y-3 border-b border-ink/10 py-4 last:border-0 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(75px,0.5fr)_auto] sm:gap-x-6"
              >
                <div className="min-w-0">
                  <p className="text-[15px] font-bold">
                    {issueName(issue.issue_id, locale, issue.issue_name)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink/78">
                    {interpolate(t.common.commentsOfSample, {
                      count: formatNumber(issue.count, locale),
                      share: formatPercent(issue.share, locale, 0),
                    })}
                  </p>
                </div>
                <div className="order-2 min-w-0 sm:order-none">
                  <CompositionBar breakdown={issue.sentiment_breakdown} />
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/78">
                    {interpolate(t.common.dominant, {
                      label: sentimentLabel(issue.dominant_sentiment, locale),
                    })}
                  </p>
                </div>
                <div className="order-3 min-w-0 sm:order-none">
                  <Meter value={issue.severity_score} color={color} className="h-2 rounded-[5px]" />
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/78">
                    {interpolate(t.issuesPage.severityValue, { value: issue.severity_score })}
                  </p>
                </div>
                <div className="order-1 text-right sm:order-none">
                  <p
                    className="font-mono text-xl font-bold leading-none"
                    style={{ color: textInk(color) }}
                  >
                    {formatPercent(issue.negative_share, locale, 0)}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/78">
                    {t.common.negative}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>
    </PageStack>
  );
}
