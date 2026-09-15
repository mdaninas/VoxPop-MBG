import { FALLBACK_ISSUE_IDS } from "./constants";
import type { Issue, RecommendedAction } from "./types";

// Issues below 1% of the sample are too small to call "the angriest".
const MIN_ANGRY_SHARE = 0.01;

export function rankIssues(issues: Issue[]) {
  // Everything except the uncategorized bucket, largest first.
  const substantive = issues
    .filter((issue) => issue.issue_id !== "other")
    .sort((a, b) => b.count - a.count);
  // Named issues only: no general support / rejection fallbacks.
  const specific = substantive.filter((issue) => !FALLBACK_ISSUE_IDS.has(issue.issue_id));
  const angriest = specific
    .filter((issue) => issue.share >= MIN_ANGRY_SHARE)
    .sort((a, b) => b.negative_share - a.negative_share);

  return { substantive, loudest: specific[0], angriest };
}

// Prefer the action an issue leads; fall back to any action that mentions it.
export function actionForIssue(
  actions: RecommendedAction[],
  issueId: string,
): RecommendedAction | undefined {
  return (
    actions.find((action) => action.linked_issues[0] === issueId) ??
    actions.find((action) => action.linked_issues.includes(issueId))
  );
}
