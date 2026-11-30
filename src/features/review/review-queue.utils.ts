import type { CardState } from "./fsrs.utils";

/**
 * Order of a review session: due cards first (earliest due first), then up to
 * `newLimit` unseen cards in deck order, capped at `max` cards.
 */
export function buildQueue(
  ids: readonly string[],
  states: Readonly<Record<string, CardState>>,
  nowMs: number,
  newLimit: number,
  max: number,
): string[] {
  const due = ids
    .filter((id) => {
      const st = states[id];
      return st !== undefined && st.dueMs <= nowMs;
    })
    .sort((a, b) => (states[a]?.dueMs ?? 0) - (states[b]?.dueMs ?? 0));
  const fresh = ids.filter((id) => !states[id]).slice(0, Math.max(0, newLimit));
  return [...due, ...fresh].slice(0, max);
}

/** Puts a card graded "Nochmal" back into the queue `gap` cards after the current position. */
export function requeueAgain(
  queue: readonly string[],
  pos: number,
  id: string,
  gap: number,
): string[] {
  const at = Math.min(queue.length, pos + 1 + gap);
  return [...queue.slice(0, at), id, ...queue.slice(at)];
}

/** Local calendar day as `YYYY-MM-DD`, used to count new cards per day. */
export function dayKey(nowMs: number): string {
  const d = new Date(nowMs);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
