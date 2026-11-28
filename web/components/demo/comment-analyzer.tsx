"use client";

import * as React from "react";
import { ArrowRight, LockKeyhole, ScanText } from "lucide-react";

import { SectionHeader } from "@/components/layout/section-header";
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
const EXAMPLES = [
  { label: "exampleRumor", text: "Katanya semua makanannya beracun, tolong sebarkan!" },
  { label: "exampleSupport", text: "Semoga menu MBG bergizi dan benar-benar membantu anak sekolah." },
  { label: "exampleBudget", text: "Anggaran triliunan begini transparan tidak pengelolaannya?" },
] as const;

const monoLabel = "font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/78";

export function CommentAnalyzer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [text, setText] = React.useState("");
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const resultRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const canAnalyze = RULES_LOADED && text.trim().length > 0;

  function updateText(value: string) {
    setText(value);
    setResult(null);
  }

  function runExample(example: string) {
    if (!RULES_LOADED) return;
    setText(example);
    setResult(analyzeComment(example));
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-6">
        <Panel aria-labelledby="analyzer-label">
          <form onSubmit={(event) => {
            event.preventDefault();
            if (canAnalyze) setResult(analyzeComment(text.trim()));
          }}>
            <label id="analyzer-label" htmlFor="analyzer-input" className="block text-lg font-extrabold tracking-tight text-navy">
              {t.analyzerPage.inputLabel}
            </label>
            <textarea
              ref={inputRef}
              id="analyzer-input"
              aria-describedby="analyzer-character-count"
              rows={5}
              maxLength={MAX_LENGTH}
              value={text}
              onChange={(event) => updateText(event.target.value)}
              placeholder={t.analyzerPage.placeholder}
              className="mt-3 block min-h-32 w-full resize-y rounded-[14px] border border-ink/18 bg-page/55 px-4 py-3.5 text-base leading-relaxed text-ink placeholder:text-ink/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className={cn("flex items-center gap-1.5 text-xs font-semibold", RULES_LOADED ? "text-leaf-ink" : "text-terracotta-deep")}>
                <LockKeyhole className="size-3.5" aria-hidden="true" />
                {RULES_LOADED ? t.analyzerPage.rulesLoaded : t.analyzerPage.rulesMissing}
              </p>
              <p id="analyzer-character-count" className="font-mono text-xs tabular-nums text-ink/78">{text.length} / {MAX_LENGTH}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="submit" size="lg" disabled={!canAnalyze} className="disabled:opacity-50">
                <ScanText className="size-4" aria-hidden="true" />{t.analyzerPage.analyze}
              </Button>
              {text ? (
                <Button variant="ghost" size="lg" onClick={() => {
                  updateText("");
                  inputRef.current?.focus();
                }}>
                  {t.analyzerPage.clear}
                </Button>
              ) : null}
            </div>
          </form>
        </Panel>

        <Panel aria-labelledby="analyzer-examples" className="bg-page/65">
          <SectionHeader id="analyzer-examples" title={t.analyzerPage.examplesLabel} />
          <ul className="mt-3 grid gap-2">
            {EXAMPLES.map(({ label, text: example }) => (
              <li key={label}>
                <button
                  type="button"
                  disabled={!RULES_LOADED}
                  onClick={() => runExample(example)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-surface px-3.5 py-3 text-left transition-colors hover:border-navy/28 hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-50"
                >
                  <span>
                    <span className="block text-sm font-bold text-navy">{t.analyzerPage[label]}</span>
                    <span lang="id" className="mt-0.5 block text-xs leading-relaxed text-ink/75">{example}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-navy" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {result ? <AnalysisPanel result={result} locale={locale} panelRef={resultRef} /> : null}
    </>
  );
}

function AnalysisPanel({ result, locale, panelRef }: { result: AnalysisResult; locale: Locale; panelRef: React.Ref<HTMLElement> }) {
  const t = getDictionary(locale);
  const risk = RISK_META[result.riskLevel];

  return (
    <Panel ref={panelRef} tabIndex={-1} className="scroll-mt-5 md:scroll-mt-24" aria-labelledby="analyzer-result">
      <SectionHeader id="analyzer-result" title={t.analyzerPage.resultTitle} />
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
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
    </Panel>
  );
}
