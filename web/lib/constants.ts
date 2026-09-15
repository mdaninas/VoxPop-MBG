import {
  Newspaper,
  ShieldAlert,
  SmilePlus,
  Tags,
  Wand2,
  type LucideIcon,
} from "lucide-react";

import type { RecommendedAction, RiskLevel, SentimentLabel } from "./types";

export const SITE = {
  name: "VoxPop MBG",
  subtitle:
    "A full-stack NLP dashboard that turns Indonesian TikTok comments into sentiment, public issues, and risk signals.",
  datasetUrl:
    "https://www.kaggle.com/datasets/sinryurifal/dataset-komentar-tiktok-mbg-makan-bergizi-gratis",
  datasetTitle: "Dataset Komentar TikTok MBG",
  datasetAuthor: "SinRyuRifal",
};

export type NavKey = "brief" | "sentiment" | "issues" | "risk" | "analyzer";

export interface NavItem {
  key: NavKey;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "brief", href: "/brief", icon: Newspaper },
  { key: "sentiment", href: "/sentiment", icon: SmilePlus },
  { key: "issues", href: "/issues", icon: Tags },
  { key: "risk", href: "/risk", icon: ShieldAlert },
  { key: "analyzer", href: "/analyzer", icon: Wand2 },
];

// `color` is for bars, dots and fills. `ink` is the same hue darkened for
// text, so a colored number still passes contrast on the paper background.
export const SENTIMENT_META: Record<SentimentLabel, { color: string; ink: string }> = {
  positive: { color: "#43a85a", ink: "#2f7d43" },
  negative: { color: "#d9543b", ink: "#b5402a" },
  neutral: { color: "#9aa6b4", ink: "rgba(34,48,63,0.82)" },
  sarcastic_or_ambiguous: { color: "#c9a24a", ink: "#8a6d23" },
};

export const SENTIMENT_ORDER: SentimentLabel[] = [
  "positive",
  "negative",
  "neutral",
  "sarcastic_or_ambiguous",
];

export const RISK_META: Record<RiskLevel, { color: string; ink: string }> = {
  low: { color: "#43a85a", ink: "#2f7d43" },
  medium: { color: "#c9a24a", ink: "#8a6d23" },
  high: { color: "#e08a4a", ink: "#a8621f" },
  needs_verification: { color: "#d9543b", ink: "#b5402a" },
};

export const RISK_ORDER: RiskLevel[] = [
  "low",
  "medium",
  "high",
  "needs_verification",
];

const TEXT_INK: Record<string, string> = {
  "#9aa6b4": "rgba(34,48,63,0.82)",
  "#c9a24a": "#8a6d23",
  "#e08a4a": "#a8621f",
  "#43a85a": "#2f7d43",
  "#d9543b": "#b5402a",
  "#16304a": "#16304a",
};

export function textInk(color: string): string {
  return TEXT_INK[color] ?? color;
}

// Warm "heat" scale for issue bars/severity, keyed on negative share.
export function issueBarColor(negativeShare: number): string {
  if (negativeShare >= 0.4) return "#d9543b";
  if (negativeShare >= 0.25) return "#e08a4a";
  if (negativeShare >= 0.12) return "#c9a24a";
  return "#16304a";
}

export type Priority = RecommendedAction["priority"];

export const PRIORITY_META: Record<
  Priority,
  { border: string; tile: string; tileInk: string; chip: string; chipInk: string }
> = {
  High: {
    border: "#d9543b",
    tile: "rgba(217,84,59,0.13)",
    tileInk: "#b5402a",
    chip: "rgba(217,84,59,0.14)",
    chipInk: "#a63b26",
  },
  Medium: {
    border: "#c9a24a",
    tile: "rgba(201,162,74,0.16)",
    tileInk: "#8a6d23",
    chip: "rgba(201,162,74,0.2)",
    chipInk: "#8a6d23",
  },
  Low: {
    border: "rgba(34,48,63,0.35)",
    tile: "rgba(34,48,63,0.06)",
    tileInk: "rgba(34,48,63,0.78)",
    chip: "rgba(34,48,63,0.08)",
    chipInk: "rgba(34,48,63,0.78)",
  },
};

// Order of the additive risk cues, matching pipeline/src/voxpop_mbg/risk.py.
export const CUE_ORDER = [
  "rumor",
  "universal",
  "food_safety",
  "accusation",
  "urgency",
  "question",
  "lacks_source",
  "neutral_question",
  "supportive",
] as const;

// Buckets the taxonomy falls back to when no issue keyword matches.
export const FALLBACK_ISSUE_IDS = new Set(["other", "general_support", "general_rejection"]);
