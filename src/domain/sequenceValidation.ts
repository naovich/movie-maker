import { frameRates, shotKey } from "./sequence";
import type { Sequence, TimedShot } from "./sequence";

type Plan = Pick<TimedShot, "sceneId" | "shotId"> & {
  title: string;
  mediaAvailable: boolean;
  mediaDurationSeconds?: number;
};

export interface SequenceIssue {
  severity: "error" | "warning";
  message: string;
  planKey?: string;
}

export function inspectSequence(sequence: Sequence, plans: Plan[]): SequenceIssue[] {
  const issues: SequenceIssue[] = [];
  const { numerator, denominator } = frameRates[sequence.rate];
  const frames = (seconds: number) => Math.round(seconds * numerator / denominator);
  const target = sequence.master ? frames(sequence.master.durationSeconds) : undefined;
  const byKey = new Map(plans.map((plan) => [shotKey(plan), plan]));
  const timed = new Map(sequence.shots.map((shot) => [shotKey(shot), shot]));
  const intervals = inspectPlans(byKey, timed, issues, frames);
  for (const gap of sequence.intentionalGaps ?? []) {
    if (gap.end > gap.start) intervals.push({ start: gap.start, end: gap.end });
    else issues.push({ severity: "error", message: "Noir intentionnel : la fin doit être après le début." });
  }
  inspectCoverage(intervals, target, issues);
  return issues;
}

interface Interval { start: number; end: number; planKey?: string }

function inspectPlans(
  plans: Map<string, Plan>, timed: Map<string, TimedShot>, issues: SequenceIssue[],
  toFrames: (seconds: number) => number,
): Interval[] {
  const intervals: Interval[] = [];
  for (const [planKey, plan] of plans) {
    const report = (message: string, severity: SequenceIssue["severity"] = "error") =>
      issues.push({ message: `${plan.title} : ${message}`, severity, planKey });
    const shot = timed.get(planKey);
    if (!shot) {
      report("renseigner le début et la fin.");
      continue;
    }
    if (shot.start < 0 || shot.end <= shot.start || ![shot.start, shot.end].every(Number.isSafeInteger)) {
      report("bornes invalides.");
      continue;
    }
    intervals.push({ start: shot.start, end: shot.end, planKey });
    if (!plan.mediaAvailable) report("média absent. Rattacher une image ou un rendu.");
    if (plan.mediaDurationSeconds !== undefined && Math.abs(toFrames(plan.mediaDurationSeconds) - (shot.end - shot.start)) > 1) {
      report("la durée annoncée du rendu diffère du créneau.", "warning");
    }
  }
  return intervals;
}

function inspectCoverage(intervals: Interval[], target: number | undefined, issues: SequenceIssue[]) {
  let covered = 0;
  let previousPlan: string | undefined;
  for (const interval of intervals.sort((a, b) => a.start - b.start || b.end - a.end)) {
    const planKey = interval.planKey ?? previousPlan;
    if (interval.start > covered) {
      issues.push({ severity: "error", message: `Trou non prévu : images ${covered} à ${interval.start}.`, planKey });
    } else if (interval.start < covered) {
      issues.push({ severity: "error", message: `Chevauchement à l’image ${interval.start}.`, planKey });
    }
    if (interval.end > covered) {
      covered = interval.end;
      previousPlan = interval.planKey ?? previousPlan;
    }
  }
  if (target !== undefined && covered !== target) {
    issues.push({ severity: "error", message: `La séquence couvre ${covered} images au lieu des ${target} de la piste maître.`, planKey: previousPlan });
  }
}
