import { emptyProgress } from "@/stores/progress.store";
import { createExport, EXPORT_APP_ID, parseExport } from "./progress-transfer.utils";

describe("progress export/import", () => {
  it("round-trips an export", () => {
    const data = {
      ...emptyProgress(),
      lessons: { "t01-l01": { completedAt: "2026-11-23T10:00:00.000Z" } },
      labs: { lab: { correct: 3, total: 4, at: "2026-11-23T10:00:00.000Z" } },
      cards: { "k-g0-1": { s: 3.7, d: 5.2, lastMs: 1, dueMs: 2, reps: 1, lapses: 0 } },
      reviewDays: { "2026-11-30": { new: 1, reviewed: 1 } },
    };
    const parsed = parseExport(JSON.parse(JSON.stringify(createExport(data))));
    expect(parsed).toEqual(data);
  });

  it("imports a version 1 file without flashcards", () => {
    const { cards: _c, reviewDays: _r, ...v1 } = emptyProgress();
    const lessons = { "t01-l01": { completedAt: "2026-11-23T10:00:00.000Z" } };
    const parsed = parseExport({ app: EXPORT_APP_ID, version: 1, data: { ...v1, lessons } });
    expect(parsed).toEqual({ ...emptyProgress(), lessons });
  });

  it.each([
    null,
    "text",
    { app: "other", version: 1, data: emptyProgress() },
    { app: EXPORT_APP_ID, version: 99, data: emptyProgress() },
    { app: EXPORT_APP_ID, version: 1, data: { ...emptyProgress(), exams: [{ id: 1 }] } },
    { app: EXPORT_APP_ID, version: 1, data: { ...emptyProgress(), labs: { x: { correct: "1" } } } },
    { app: EXPORT_APP_ID, version: 2, data: { ...emptyProgress(), cards: { c: { s: 1 } } } },
    {
      app: EXPORT_APP_ID,
      version: 2,
      data: { ...emptyProgress(), reviewDays: { d: { new: "1" } } },
    },
  ])("rejects invalid file %#", (raw) => {
    expect(parseExport(raw)).toBeNull();
  });
});
