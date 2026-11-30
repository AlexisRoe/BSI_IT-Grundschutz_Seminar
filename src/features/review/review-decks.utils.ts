import type { Course } from "@/content/content.utils";
import type { Flashcard, Question, SourceRef } from "@/content/course.types";
import { GLOSSARY, type GlossaryEntry } from "@/content/glossary.content";

/** One card in a review session: a flashcard, or an exam pool question graded automatically. */
export type ReviewItem =
  | { kind: "basic"; id: string; card: Flashcard }
  | { kind: "choice"; id: string; question: Question };

/** A deck as offered on the review screen. */
export interface ReviewDeck {
  id: string;
  title: string;
  description: string;
  items: ReviewItem[];
}

/** Id of the deck built from the exam pool. */
export const POOL_DECK_ID = "pruefungsfragen";

/** Id of the deck built from the glossary. */
export const GLOSSARY_DECK_ID = "glossar";

const isSourceRef = (s: GlossaryEntry["source"]): s is SourceRef => "doc" in s;

/** Glossary entries backed by a BSI document as flashcards; "Praxis 2026" terms are left out. */
export function glossaryCards(entries: readonly GlossaryEntry[] = GLOSSARY): ReviewItem[] {
  return entries.flatMap((e) => {
    const source = e.source;
    if (!isSourceRef(source)) return [];
    const id = `g:${e.abbr ?? e.term}`;
    const card: Flashcard = { id, topic: 1, front: e.term, back: e.definition, source };
    return [{ kind: "basic" as const, id, card }];
  });
}

/** All decks: authored flashcard decks first, then the exam pool and the glossary. */
export function reviewDecks(
  course: Course,
  glossary: readonly GlossaryEntry[] = GLOSSARY,
): ReviewDeck[] {
  const decks: ReviewDeck[] = course.decks.map((d) => ({
    id: d.id,
    title: d.title,
    description: d.description,
    items: d.cards.map((card) => ({ kind: "basic", id: card.id, card })),
  }));
  decks.push(
    {
      id: POOL_DECK_ID,
      title: "Prüfungsfragen",
      description:
        "Die Fragen des Prüfungsfragenpools. Alle Aussagen richtig angekreuzt zählt als „Gut“, sonst als „Nochmal“.",
      items: course.pool.map((question) => ({ kind: "choice", id: `q:${question.id}`, question })),
    },
    {
      id: GLOSSARY_DECK_ID,
      title: "Glossar",
      description: "Begriffe und Abkürzungen aus dem Glossar, jeweils mit Definition und Quelle.",
      items: glossaryCards(glossary),
    },
  );
  return decks;
}
