# 0020. Abbreviation tooltips from the glossary

Date: 2026-11-28 · Status: accepted

## Context
Lessons use many abbreviations (IT, BSI, ISMS, ISB, ICS, OT, PDCA, the Baustein layers DER/ORP/SYS …). Only a few of them were in the glossary, and readers had to leave the lesson to look them up. e-ink-ui-lib had no tooltip or popover.

## Decision
- **Glossary as single source.** `GlossaryEntry` has an optional `abbr`. Abbreviation entries use the term form "Langform (ABK)". Each one cites a BSI document (ADR 0014). JSON and NIS appear only in "Praxis 2026" blocks; their entries cite the same public source and are marked as not exam-relevant.
- **Detection at render time.** `splitAbbreviations` (`src/content/abbreviations.utils.ts`) matches glossary abbreviations case-sensitively with non-alphanumeric boundaries. A following hyphen or plural `s` still matches ("ISMS-Leitlinie", "VMs"); identifiers such as "VM1" do not. Lesson content and its citation quotes stay untouched.
- **First appearance per lesson.** `planLessonAbbreviations` walks goals and block texts in render order and marks each abbreviation once. Headings, titles and table headers are skipped. Underlining every "IT" or "BSI" would make e-ink pages noisy.
- **Lessons only.** Kontrollfragen, the exam simulation and labs get no tooltips, so they give no hints.
- **UI from the library.** The `Tooltip` component was added to e-ink-ui-lib 1.6.0. It opens on tap, uses the native Popover API (closes on outside tap, panel tap, Escape or the X) and CSS anchor positioning with `position-try-fallbacks`, so it flips away from the viewport edge without JavaScript. Anchor names are set through CSSOM, so the strict `style-src 'self'` CSP stays unchanged.
- **Guard test.** `content.test.ts` fails when lesson text contains a capitalised word that is neither a glossary abbreviation nor in the short `NOT_ABBREVIATIONS` list (emphasised words like MUSS, the fictional RECPLAST GmbH, the id prefix "BSI-IGZ-…").

## Consequences
New abbreviations in lessons need a glossary entry before the tests pass. The glossary grows from 41 to 105 entries. Browsers without CSS anchor positioning show the tooltip as a sheet at the bottom of the screen.
