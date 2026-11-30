import { DAY_MS, intervalLabel, nextState, preview, RELEARN_MS } from "./fsrs.utils";
import { buildQueue, dayKey, requeueAgain } from "./review-queue.utils";

const NOW = Date.UTC(2026, 10, 30, 9);

describe("FSRS scheduler", () => {
  it("schedules a new card: Again in 10 minutes, Good at least a day", () => {
    expect(nextState(undefined, 1, NOW).dueMs - NOW).toBe(RELEARN_MS);
    const good = nextState(undefined, 3, NOW);
    expect(good.dueMs - NOW).toBeGreaterThanOrEqual(DAY_MS);
    expect(good).toMatchObject({ reps: 1, lapses: 0, lastMs: NOW });
  });

  it("keeps the preview monotonic and matches the scheduled due time", () => {
    let state = nextState(undefined, 3, NOW);
    for (let i = 0; i < 5; i++) {
      const at = state.dueMs;
      const [again, hard, good, easy] = preview(state, at);
      expect(again).toBe(RELEARN_MS);
      expect(hard).toBeLessThanOrEqual(good);
      expect(easy).toBeGreaterThan(good);
      for (const [g, ms] of [
        [2, hard],
        [3, good],
        [4, easy],
      ] as const) {
        expect(nextState(state, g, at).dueMs - at).toBe(ms);
      }
      state = nextState(state, 3, at);
    }
  });

  it("grows intervals on success and counts lapses", () => {
    const first = nextState(undefined, 3, NOW);
    const second = nextState(first, 3, first.dueMs);
    expect(second.dueMs - second.lastMs).toBeGreaterThan(first.dueMs - first.lastMs);
    const lapsed = nextState(second, 1, second.dueMs);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.s).toBeLessThan(second.s);
  });

  it("labels intervals in German", () => {
    expect(intervalLabel(RELEARN_MS)).toBe("10 Min.");
    expect(intervalLabel(3 * 3_600_000)).toBe("3 Std.");
    expect(intervalLabel(DAY_MS)).toBe("1 Tag");
    expect(intervalLabel(5 * DAY_MS)).toBe("5 Tage");
    expect(intervalLabel(21 * DAY_MS)).toBe("3 Wochen");
    expect(intervalLabel(120 * DAY_MS)).toBe("4 Monate");
    expect(intervalLabel(365 * DAY_MS)).toBe("1 Jahr");
    expect(intervalLabel(440 * DAY_MS)).toBe("1,2 Jahre");
  });
});

describe("review queue", () => {
  const due = (dueMs: number) => ({ s: 1, d: 5, lastMs: 0, dueMs, reps: 1, lapses: 0 });

  it("puts due cards first, earliest first, then new cards up to the limit", () => {
    const states = { a: due(NOW - 10), b: due(NOW + DAY_MS), c: due(NOW - 100) };
    expect(buildQueue(["a", "b", "c", "n1", "n2", "n3"], states, NOW, 2, 10)).toEqual([
      "c",
      "a",
      "n1",
      "n2",
    ]);
  });

  it("caps the session and ignores a negative new-card limit", () => {
    expect(buildQueue(["n1", "n2", "n3"], {}, NOW, 5, 2)).toEqual(["n1", "n2"]);
    expect(buildQueue(["n1"], {}, NOW, -3, 10)).toEqual([]);
  });

  it("requeues an Again card after the gap, or at the end", () => {
    expect(requeueAgain(["a", "b", "c", "d"], 0, "a", 2)).toEqual(["a", "b", "c", "a", "d"]);
    expect(requeueAgain(["a", "b"], 1, "b", 5)).toEqual(["a", "b", "b"]);
  });

  it("keys days by local date", () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59).getTime())).toBe("2026-01-05");
  });
});
