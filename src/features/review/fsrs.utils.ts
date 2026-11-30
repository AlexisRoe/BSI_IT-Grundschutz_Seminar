/*
 * FSRS-4.5 scheduler, ported from rekadeck's `server/rekaserver/fsrs.py`
 * (https://github.com/Rekalyptus/rekadeck, MIT license). See ADR 0023.
 */
import { REVIEW_RETENTION } from "@/config/review.config";

/** A review grade: 1 Nochmal (again), 2 Schwer (hard), 3 Gut (good), 4 Einfach (easy). */
export type Grade = 1 | 2 | 3 | 4;

/** Every grade in button order. */
export const GRADES: readonly Grade[] = [1, 2, 3, 4];

/** Scheduling state of a card that has been reviewed at least once. */
export interface CardState {
  /** Stability in days: the interval after which recall drops to 90 %. */
  s: number;
  /** Difficulty, 1 (easy) to 10 (hard). */
  d: number;
  /** Time of the last review (ms since epoch). */
  lastMs: number;
  /** Time the card is due again (ms since epoch). */
  dueMs: number;
  reps: number;
  lapses: number;
}

const W = [
  0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072,
  0.0793, 0.3246, 1.587, 0.2272, 2.8755,
] as const;
const w = (i: number): number => W[i] ?? 0;
const DECAY = -0.5;
const FACTOR = 19 / 81;

/** One day in milliseconds. */
export const DAY_MS = 86_400_000;

/** A card graded "Nochmal" is due again after 10 minutes. */
export const RELEARN_MS = 10 * 60_000;

const clampD = (d: number) => Math.min(10, Math.max(1, d));
const initDifficulty = (g: Grade) => clampD(w(4) - (g - 3) * w(5));

/** Probability of recall after `elapsedDays` for a card with stability `s`. */
export function retrievability(elapsedDays: number, s: number): number {
  return (1 + (FACTOR * elapsedDays) / s) ** DECAY;
}

/** Days until recall drops to the target retention. */
export function intervalDays(s: number, retention = REVIEW_RETENTION): number {
  return Math.max(1, Math.round((s / FACTOR) * (retention ** (1 / DECAY) - 1)));
}

function step(state: CardState | undefined, g: Grade, nowMs: number, retention: number): CardState {
  let s: number;
  let d: number;
  if (!state) {
    s = w(g - 1);
    d = initDifficulty(g);
  } else {
    const elapsed = Math.max(0, (nowMs - state.lastMs) / DAY_MS);
    const r = retrievability(elapsed, state.s);
    d = clampD(w(7) * initDifficulty(4) + (1 - w(7)) * (state.d - w(6) * (g - 3)));
    if (g === 1) {
      s = w(11) * d ** -w(12) * ((state.s + 1) ** w(13) - 1) * Math.exp((1 - r) * w(14));
    } else {
      const mult = (g === 2 ? w(15) : 1) * (g === 4 ? w(16) : 1);
      s =
        state.s *
        (1 + Math.exp(w(8)) * (11 - d) * state.s ** -w(9) * (Math.exp((1 - r) * w(10)) - 1) * mult);
    }
  }
  s = Math.max(0.1, s);
  return {
    s,
    d,
    lastMs: nowMs,
    dueMs: nowMs + (g === 1 ? RELEARN_MS : intervalDays(s, retention) * DAY_MS),
    reps: (state?.reps ?? 0) + 1,
    lapses: (state?.lapses ?? 0) + (g === 1 ? 1 : 0),
  };
}

/**
 * Time until the card is due again for each grade, in milliseconds. Made monotonic
 * so that Hard ≤ Good < Easy, as in rekadeck.
 */
export function preview(
  state: CardState | undefined,
  nowMs: number,
  retention = REVIEW_RETENTION,
): [number, number, number, number] {
  const [again, hard, good, easy] = GRADES.map(
    (g) => step(state, g, nowMs, retention).dueMs - nowMs,
  ) as [number, number, number, number];
  return [again, Math.min(hard, good), good, Math.max(easy, good + DAY_MS)];
}

/** New scheduling state after grading a card; the due time matches {@link preview}. */
export function nextState(
  state: CardState | undefined,
  g: Grade,
  nowMs: number,
  retention = REVIEW_RETENTION,
): CardState {
  const next = step(state, g, nowMs, retention);
  const [again, hard, good, easy] = preview(state, nowMs, retention);
  const byGrade: Record<Grade, number> = { 1: again, 2: hard, 3: good, 4: easy };
  return { ...next, dueMs: nowMs + byGrade[g] };
}

/** Short German label for an interval, e.g. "10 Min.", "5 Tage", "1,2 Jahre". */
export function intervalLabel(ms: number): string {
  const min = ms / 60_000;
  if (min < 60) return `${Math.max(1, Math.round(min))} Min.`;
  const h = min / 60;
  if (h < 24) return `${Math.round(h)} Std.`;
  const days = h / 24;
  if (days < 14) {
    const n = Math.round(days);
    return n === 1 ? "1 Tag" : `${n} Tage`;
  }
  if (days < 60) return `${Math.round(days / 7)} Wochen`;
  if (days < 365) return `${Math.round(days / 30)} Monate`;
  const years = (days / 365).toFixed(1).replace(".", ",");
  return years === "1,0" ? "1 Jahr" : `${years} Jahre`;
}
