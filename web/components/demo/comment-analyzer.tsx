"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/card";
import { analyzeComment, RULES_LOADED, type AnalysisResult } from "@/lib/analyzer";
import { RISK_META, SENTIMENT_META } from "@/lib/constants";
import { formatPercent, formatWeight } from "@/lib/format";
import {
  cueLabel,
  getDictionary,
  interpolate,
  issueName,
  riskLabel,
  sentimentLabel,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

const MAX_LENGTH = 500;
// Scoring is synchronous; the short beat lets the "Scoring" state register.
const SCORING_DELAY_MS = 260;

const EXAMPLES = [
  "Katanya semua makanannya beracun, tolong sebarkan!",
  "Semoga menu MBG bergizi dan benar-benar membantu anak sekolah.",
  "Anggaran triliunan begini transparan tidak pengelolaannya?",
];

const monoLabel = "font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78";

export function CommentAnalyzer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [text, setText] = React.useState("");
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [busy, setBusy] = React.useState(false);
  const timer = React.useRef<number>();

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const canAnalyze = RULES_LOADED && text.trim().length > 0;

  function analyze() {
    const trimmed = text.trim();
    if (!trimmed || !RULES_LOADED || busy) return;
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setResult(analyzeComment(trimmed.slice(0, MAX_LENGTH)));
      setBusy(false);
    }, SCORING_DELAY_MS);
  }

  function runExample(example: string) {
    window.clearTimeout(timer.current);
    setBusy(false);
    setText(example);
    setResult(analyzeComment(example));
  }

  return (
    <>
      <Panel>
        <label htmlFor="analyzer-input" className="sr-only">
          {t.analyzerPage.inputLabel}
        </label>
        <textarea
          id="analyzer-input"
          rows={4}
          value={text}
          onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
          placeholder={t.analyzerPage.placeholder}
          className="block w-full resize-y rounded-[14px] border border-ink/15 bg-surface px-4 py-3.5 text-[15px] leading-[1.55] text-ink placeholder:text-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <Button
            size="lg"
            className="gap-[9px] disabled:opacity-45"
            disabled={!canAnalyze}
            aria-busy={busy}
            onClick={analyze}
          >
            {busy ? (
              <span
                className="block h-3.5 w-3.5 animate-spin-fast rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : null}
            {busy ? t.analyzerPage.scoring : t.analyzerPage.analyze}
          </Button>
          <span className="font-mono text-[11px] text-ink/78">
            {text.length} / {MAX_LENGTH}
          </span>
          <span
            className={cn(
              "ml-auto font-mono text-[11px]",
              RULES_LOADED ? "text-leaf-ink" : "text-ink/78",
            )}
          >
            {RULES_LOADED ? t.analyzerPage.rulesLoaded : t.analyzerPage.rulesMissing}
          </span>
        </div>
        <div
          role="group"
          aria-label={t.analyzerPage.examplesLabel}
          className="mt-3.5 flex flex-wrap gap-2"
        >
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              title={example}
              onClick={() => runExample(example)}
              className="rounded-full border border-ink/16 px-[13px] py-2 text-left text-xs font-semibold text-ink/70 transition-colors hover:bg-ink/4 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              {example.length > 46 ? `${example.slice(0, 46)}…` : example}
            </button>
          ))}
        </div>
      </Panel>

      <div aria-live="polite">
        {result ? <AnalysisPanel result={result} locale={locale} /> : null}
      </div>
    </>
  );
}

function AnalysisPanel({ result, locale }: { result: AnalysisResult; locale: Locale }) {
  const t = getDictionary(locale);
  const risk = RISK_META[result.riskLevel];

  return (
    <section className="rounded-panel border border-ink/14 bg-surface p-5 shadow-card sm:p-6 lg:px-[30px] lg:py-[26px]">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
        <div className="rounded-[14px] bg-ink/4 px-4 py-3.5">
          <p className={monoLabel}>{t.analyzerPage.sentiment}</p>
          <p
            className="mt-2 text-[19px] font-extrabold"
            style={{ color: SENTIMENT_META[result.sentiment].ink }}
          >
            {sentimentLabel(result.sentiment, locale)}
          </p>
          <p className="mt-[3px] font-mono text-[11px] text-ink/78">
            {interpolate(t.analyzerPage.confidence, {
              value: formatPercent(result.confidence, locale, 0),
            })}
          </p>
        </div>
        <div className="rounded-[14px] bg-ink/4 px-4 py-3.5">
          <p className={monoLabel}>{t.analyzerPage.issue}</p>
          <p className="mt-2 text-[19px] font-extrabold">{issueName(result.issueId, locale)}</p>
          <p className="mt-[3px] font-mono text-[11px] text-ink/78">{t.analyzerPage.issueNote}</p>
        </div>
        <div
          className="rounded-[14px] border px-4 py-3.5"
          style={{ backgroundColor: `${risk.color}14`, borderColor: `${risk.color}33` }}
        >
          <p className={monoLabel}>{t.analyzerPage.risk}</p>
          <p className="mt-2 text-[19px] font-extrabold" style={{ color: risk.ink }}>
            {result.riskScore} · {riskLabel(result.riskLevel, locale)}
          </p>
          <p className="mt-[3px] font-mono text-[11px] text-ink/78">{t.analyzerPage.riskNote}</p>
        </div>
      </div>

      {result.cues.length > 0 ? (
        <div className="mt-4 rounded-[14px] border border-ink/12 px-4 py-3.5">
          <p className={cn(monoLabel, "mb-2")}>{t.analyzerPage.cueBreakdown}</p>
          <ul>
            {result.cues.map((cue) => (
              <li key={cue.type} className="flex items-center gap-2.5 py-1.5">
                <span className="min-w-0 flex-1 text-sm">{cueLabel(cue.type, locale)}</span>
                <span className="font-mono text-[11px] text-ink/78">
                  {cue.term ? `“${cue.term}”` : t.common.noTerm}
                </span>
                <span
                  className={cn(
                    "w-[38px] text-right font-mono text-xs font-bold",
                    cue.weight < 0 ? "text-leaf-ink" : "text-terracotta-deep",
                  )}
                >
                  {formatWeight(cue.weight)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-4 text-sm leading-[1.6] text-ink/70">{t.analyzerPage.noCues}</p>
      )}

      <p className="mt-3.5 break-words font-mono text-[11px] leading-normal text-ink/72">
        {interpolate(t.analyzerPage.normalized, { text: result.cleaned || "n/a" })}
      </p>
    </section>
  );
}
