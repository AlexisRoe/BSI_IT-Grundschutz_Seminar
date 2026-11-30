# 0023. Flashcards with spaced repetition (FSRS), based on rekadeck

Date: 2026-11-30 · Status: accepted

## Context
Training draws random rounds from the exam pool, and "Fehlertraining" repeats questions that were last answered wrong. Neither one schedules a repeat for when the learner is about to forget something. Facts from the Kompendium that the exam expects as an overview (curriculum topic 5) have no exercise at all: the layer model, the Baustein IDs, the elementary threats G 0.1–G 0.47 and the modal verbs.

[rekadeck](https://github.com/Rekalyptus/rekadeck) (MIT) is an e-paper flashcard device. Its learning concept fits this e-ink app. It uses the FSRS-4.5 scheduler and four grades (Again, Hard, Good, Easy), shows the interval each grade would give, grades choice cards automatically, brings an "Again" card back a few cards later in the same session, and supports undo and skip. Its hardware, sync protocol, device linking and frame rendering are not needed here, because this app keeps all progress locally (ADR 0012).

## Decision
- **Port the scheduler, add no dependency.** `src/features/review/fsrs.utils.ts` is a TypeScript port of rekadeck's `fsrs.py`: the same weights, 90 % target retention and a 10-minute relearn step. The interval preview is monotonic (Hard ≤ Good < Easy), and the due time that gets stored is the same as the preview. Tunables are in `src/config/review.config.ts`.
- **Session rules from rekadeck.** Due cards come first, earliest due first. After them come new cards, up to the daily limit ("Neue Karten pro Tag" in the settings, default 20). An "Again" card comes back after `REVIEW_AGAIN_GAP` cards. Keys 1–4 grade, Space reveals, U undoes, S skips. A session holds at most `REVIEW_SESSION_MAX` cards, and only cards that are due now count; rekadeck's 24-hour lookahead exists only for offline devices.
- **Exam pool questions as choice cards.** All statements right counts as Good, otherwise Again. The answer is also counted in the existing question statistics. Undo works for flashcards only, because a checked answer has already been recorded.
- **Decks.** Authored decks live in `src/content/cards/*.cards.ts` (new suffix, an amendment to ADR 0013) and are loaded lazily like the other content. The exam pool and the glossary are turned into decks at runtime (`review-decks.utils.ts`), so no content is duplicated. Glossary terms with a "Praxis 2026" source are left out (ADR 0014).
- **Curated Kompendium content only.** The decks cover the layer model, R1–R3, the structure of a Baustein, the requirement categories, the numbering and the modal verbs (hand-written), plus all 111 Baustein titles and all 47 elementary threats. The last two were generated once from `resources/.text/` by a throwaway script that is not committed and then reviewed. Cards hold short titles and paraphrases, never the full requirement texts. The exam treats the Kompendium as an overview, and copying about 1,900 requirements would go against ADR 0019. Every card cites the canonical Kompendium 2023 with a verbatim `quote`, which `npm run verify:citations` checks (ADR 0017).
- **Progress schema v2.** `ProgressData` gains `cards` (FSRS state per card id) and `reviewDays` (new and reviewed cards per local day). The persisted store migrates v1 data, and the import accepts v1 and v2 export files. Reset deletes the card state along with all other progress.

## Consequences
Card ids are stable keys of the learning state: `k-…` for authored cards, `q:<question id>` and `g:<glossary term or abbreviation>`. Renaming one resets that card's schedule. Deleted cards leave orphaned state behind, which costs nothing. A new Kompendium edition needs the two generated decks rebuilt and their citations checked again.
