import type { Metadata } from "next";
import * as React from "react";
import { Wand2 } from "lucide-react";

import { CommentAnalyzer } from "@/components/demo/comment-analyzer";
import { PageHeader } from "@/components/layout/page-header";
import { PageStack } from "@/components/layout/page-stack";
import { SectionHeader } from "@/components/layout/section-header";
import { Panel } from "@/components/ui/card";
import { SITE } from "@/lib/constants";
import { getIssueSummary, getRecommendations } from "@/lib/data";
import { getDictionary, interpolate, localize, templateParts } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const monoLabel = "font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78";

export function generateMetadata(): Metadata {
  return { title: getDictionary(getLocale()).analyzerPage.metaTitle };
}

export default async function AnalyzerPage() {
  const locale = getLocale();
  const t = getDictionary(locale);
  const [recommendations, issueSummary] = await Promise.all([
    getRecommendations(),
    getIssueSummary(),
  ]);
  const categoryCount = issueSummary?.issues.length ?? "–";
  const limitations = recommendations?.limitations ?? [];

  return (
    <PageStack>
      <PageHeader
        icon={Wand2}
        eyebrow={t.analyzerPage.eyebrow}
        title={t.analyzerPage.title}
        description={t.analyzerPage.lead}
      />

      <CommentAnalyzer locale={locale} />

      <Panel aria-labelledby="about-title">
        <SectionHeader id="about-title" title={t.analyzerPage.aboutTitle} />
        <p className="mt-2 text-[15px] leading-[1.65] text-ink/72">{t.analyzerPage.aboutBody}</p>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] lg:gap-[30px]">
          <div>
            <p className={`${monoLabel} mb-2.5`}>{t.analyzerPage.pipelineLabel}</p>
            <ol>
              {t.analyzerPage.pipeline.map((step, index) => (
                <li key={step.title} className="mb-3 flex gap-3">
                  <span className="pt-[3px] font-mono text-[11px] font-bold text-ink/72">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold">{step.title}</p>
                    <p className="mt-[3px] text-sm leading-[1.55] text-ink/70">
                      {interpolate(step.body, { count: categoryCount })}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            {limitations.length > 0 ? (
              <>
                <p className={`${monoLabel} mb-2.5`}>{t.analyzerPage.limitationsLabel}</p>
                {limitations.map((item, index) => (
                  <p
                    key={index}
                    className="mb-3 border-l-[3px] border-ink/18 pl-3 text-sm leading-[1.6] text-ink/75"
                  >
                    {localize(item, locale)}
                  </p>
                ))}
              </>
            ) : null}
            <p className="mt-4 text-[13px] text-ink/78">
              {templateParts(t.analyzerPage.dataCredit).map((part, index) => {
                if ("text" in part) return <React.Fragment key={index}>{part.text}</React.Fragment>;
                if (part.key === "link") {
                  return (
                    <a
                      key={index}
                      href={SITE.datasetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-navy underline-offset-2 hover:text-gold-eyebrow hover:underline"
                    >
                      {SITE.datasetTitle}
                    </a>
                  );
                }
                return <React.Fragment key={index}>{SITE.datasetAuthor}</React.Fragment>;
              })}
            </p>
          </div>
        </div>
      </Panel>
    </PageStack>
  );
}
