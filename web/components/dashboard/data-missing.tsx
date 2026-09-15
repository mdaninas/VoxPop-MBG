import * as React from "react";
import { Database } from "lucide-react";

import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function DataMissing({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="flex flex-col items-center gap-3 rounded-panel border border-dashed border-ink/25 bg-surface/60 px-5 py-10 text-center">
      <Database className="h-[26px] w-[26px] text-ink/35" aria-hidden="true" />
      <h1 className="text-lg font-extrabold tracking-[-0.02em]">{t.dataMissing.title}</h1>
      <p className="max-w-md text-sm leading-normal text-ink/78">{t.dataMissing.body}</p>
      <pre className="max-w-full overflow-x-auto rounded-xl border border-ink/10 bg-ink/4 p-3 text-left font-mono text-xs text-ink/78">
        python pipeline/scripts/run_pipeline.py --input data/raw --output web/public/data
      </pre>
    </div>
  );
}
