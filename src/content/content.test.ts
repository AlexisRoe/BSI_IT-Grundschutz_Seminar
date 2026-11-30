import { lessonTextFields, splitAbbreviations } from "./abbreviations.utils";
import { type Course, loadCourse } from "./content.utils";
import type { ContentBlock, Question } from "./course.types";
import { SOURCES } from "./sources.constants";
import { TOPICS } from "./topics.constants";

let course: Course;

beforeAll(async () => {
  course = await loadCourse();
});

const quizQuestions = () => course.topics.flatMap((t) => t.lessons.flatMap((l) => l.quiz));

function expectValidQuestion(q: Question) {
  expect(q.options).toHaveLength(4);
  expect(q.stem.trim()).not.toBe("");
  expect(q.explanation.trim()).not.toBe("");
  expect(SOURCES[q.source.doc]).toBeDefined();
  for (const o of q.options) expect(o.text.trim()).not.toBe("");
  expect(new Set(q.options.map((o) => o.text)).size).toBe(4);
}

describe("course content integrity", () => {
  it("uses globally unique ids", () => {
    const ids = [
      ...course.topics.flatMap((t) => t.lessons.map((l) => l.id)),
      ...quizQuestions().map((q) => q.id),
      ...course.pool.map((q) => q.id),
      ...course.labs.map((l) => l.id),
      ...course.decks.map((d) => d.id),
      ...course.decks.flatMap((d) => d.cards.map((c) => c.id)),
    ];
    expect(ids.length).toBe(new Set(ids).size);
  });

  it("has well-formed flashcard decks", () => {
    expect(course.decks.length).toBeGreaterThan(0);
    expect(new Set(course.decks.map((d) => d.order)).size).toBe(course.decks.length);
    for (const deck of course.decks) {
      expect(deck.title.trim()).not.toBe("");
      expect(deck.description.trim()).not.toBe("");
      expect(deck.cards.length).toBeGreaterThan(0);
      for (const card of deck.cards) {
        expect(card.id.startsWith("k-")).toBe(true);
        expect(card.front.trim()).not.toBe("");
        expect(card.back.trim()).not.toBe("");
        expect(SOURCES[card.source.doc]).toBeDefined();
      }
    }
  });

  it("covers all 111 Bausteine and 47 elementary threats of the Kompendium 2023", () => {
    const size = (id: string) => course.decks.find((d) => d.id === id)?.cards.length;
    expect(size("kompendium-bausteine")).toBe(111);
    expect(size("kompendium-gefaehrdungen")).toBe(47);
  });

  it("keeps lesson quizzes and exam pool separate", () => {
    const poolIds = new Set(course.pool.map((q) => q.id));
    expect(quizQuestions().filter((q) => poolIds.has(q.id))).toEqual([]);
    const poolStems = new Set(course.pool.map((q) => q.stem));
    expect(
      quizQuestions()
        .filter((q) => poolStems.has(q.stem))
        .map((q) => q.id),
    ).toEqual([]);
  });

  it("has well-formed lessons", () => {
    for (const topic of course.topics) {
      for (const lesson of topic.lessons) {
        expect(lesson.id.startsWith(`t${String(topic.topic).padStart(2, "0")}-`)).toBe(true);
        expect(lesson.goals.length).toBeGreaterThan(0);
        expect(lesson.blocks.length).toBeGreaterThan(0);
        expect(lesson.sources.length).toBeGreaterThan(0);
        expect(lesson.quiz.length).toBeGreaterThanOrEqual(3);
        for (const q of lesson.quiz) {
          expect(q.topic).toBe(topic.topic);
          expectValidQuestion(q);
        }
      }
    }
  });

  it("has well-formed exam pool questions in the right topic", () => {
    for (const q of course.pool) {
      expect(q.id.startsWith(`p${String(q.topic).padStart(2, "0")}-`)).toBe(true);
      expectValidQuestion(q);
    }
  });

  it("marks every Praxis 2026 block with a public https source and date", () => {
    const praxis = course.topics
      .flatMap((t) => t.lessons.flatMap((l) => l.blocks))
      .filter((b): b is Extract<ContentBlock, { type: "praxis" }> => b.type === "praxis");
    for (const p of praxis) {
      expect(p.source.url.startsWith("https://")).toBe(true);
      expect(p.source.date.trim()).not.toBe("");
    }
  });

  it("gives every callout text or list items", () => {
    const callouts = course.topics
      .flatMap((t) => t.lessons.flatMap((l) => l.blocks))
      .filter((b): b is Extract<ContentBlock, { type: "callout" }> => b.type === "callout");
    for (const c of callouts) {
      const hasText = (c.text ?? "").trim() !== "";
      const hasItems = (c.items ?? []).some((i) => i.trim() !== "");
      expect(hasText || hasItems).toBe(true);
    }
  });

  it("has labs whose classify answers reference existing categories", () => {
    for (const lab of course.labs) {
      expect(TOPICS.some((t) => t.id === lab.topic)).toBe(true);
      expect(lab.tasks.length).toBeGreaterThan(0);
      for (const task of lab.tasks) {
        expect(task.items.length).toBeGreaterThanOrEqual(2);
        expect(new Set(task.items.map((i) => i.id)).size).toBe(task.items.length);
        if (task.kind === "classify") {
          const categories = new Set(task.categories.map((c) => c.id));
          for (const item of task.items) expect(categories.has(item.answer)).toBe(true);
        }
      }
    }
  });

  it("varies the number of correct options in the exam pool", () => {
    const counts = new Set(course.pool.map((q) => q.options.filter((o) => o.correct).length));
    expect(counts.size).toBeGreaterThanOrEqual(3);
  });

  it("trains the edge cases of §4: no statement and all statements correct", () => {
    const share = (n: number) =>
      course.pool.filter((q) => q.options.filter((o) => o.correct).length === n).length /
      course.pool.length;
    expect(share(0)).toBeGreaterThanOrEqual(0.1);
    expect(share(4)).toBeGreaterThanOrEqual(0.05);
  });
});

/**
 * Capitalised words in lesson text that are not abbreviations: emphasised
 * words, the fictional company of BSI-Standard 200-2 and the certificate id
 * prefix "BSI-IGZ-…", which the sources never spell out.
 */
const NOT_ABBREVIATIONS = new Set([
  "MUSS",
  "SOLLTE",
  "NICHT",
  "UND",
  "WAS",
  "WIE",
  "WER",
  "WANN",
  "RECPLAST",
  "GmbH",
  "IGZ",
]);

describe("abbreviations in lessons", () => {
  it("explains every abbreviation in lesson text in the glossary", () => {
    const missing = new Set<string>();
    for (const lesson of course.topics.flatMap((t) => t.lessons)) {
      for (const { text } of lessonTextFields(lesson)) {
        for (const { text: run, abbr } of splitAbbreviations(text)) {
          if (abbr) continue;
          for (const [word] of run.matchAll(
            /(?<![\p{L}\p{N}])[\p{L}\p{N}]*\p{Lu}[\p{L}\p{N}]*\p{Lu}[\p{L}\p{N}]*/gu,
          )) {
            if (!/\d/.test(word) && !NOT_ABBREVIATIONS.has(word)) missing.add(word);
          }
        }
      }
    }
    expect([...missing]).toEqual([]);
  });
});

describe("course completeness", () => {
  it.each(TOPICS.map((t) => [t.id, t] as const))("topic %i has lessons and a full pool", (_, t) => {
    expect(course.topics.find((c) => c.topic === t.id)?.lessons.length ?? 0).toBeGreaterThan(0);
    expect(course.pool.filter((q) => q.topic === t.id).length).toBeGreaterThanOrEqual(t.poolTarget);
  });

  it("keeps the Basis share between 70 and 80 percent", () => {
    const share = course.pool.filter((q) => q.level === "basis").length / course.pool.length;
    expect(share).toBeGreaterThanOrEqual(0.7);
    expect(share).toBeLessThanOrEqual(0.8);
  });
});
