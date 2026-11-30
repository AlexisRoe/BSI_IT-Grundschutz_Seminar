# 0024. Shuffle answer options at display time

Date: 2026-11-30 · Status: accepted

## Context
Authors write the correct statements of a question first. Before this decision, option A was correct in 188 of 190 exam pool questions and option D in only 29, and the pattern "A+B+C" alone answered 75 questions correctly. Learners could pick up the position pattern instead of the content, so simulation scores overstated exam readiness. The real exam (Prüfungsbedingungen v2.2) gives no such cue.

## Decision
- `QuestionCard` shows the four options in an order from `optionOrder(questionId, seed)` (`src/features/quiz/option-order.utils.ts`): a deterministic Fisher–Yates shuffle seeded by an FNV-1a hash of seed and question id.
- Answers keep using the **original** option indexes. Scoring, stores and saved exam records do not change; letters A–D only label the display position.
- Seeds:
  - Exam simulation and its result review use the exam id, so the order survives a reload and the review matches the run.
  - Lesson quizzes, training and review use a random seed per session; a restart draws a new one.
- Authors keep writing options in any order. The content test only checks how many statements are correct per question, not where they are.

## Consequences
Position no longer predicts correctness. Tests must select options by text, not by letter. Without `orderSeed`, `QuestionCard` keeps source order, e.g. for fixtures.
