import type { ContentBlock, Lesson } from "./course.types";
import { GLOSSARY, type GlossaryEntry } from "./glossary.content";

/** An abbreviation explained by a glossary entry. */
export interface Abbreviation {
  abbr: string;
  /** Spelled-out form, taken from the glossary term without the ` (ABK)` suffix. */
  longForm: string;
  definition: string;
}

/** One run of text: plain, or a known abbreviation. */
export interface AbbreviationSegment {
  text: string;
  /** Glossary key when this run is an abbreviation (plural `s` is part of `text` only). */
  abbr?: string;
}

/** A lesson text that is rendered with abbreviation tooltips, addressed by a stable path. */
export interface LessonTextField {
  path: string;
  text: string;
}

/** Per text path, the abbreviations whose first appearance in the lesson is in that text. */
export type AbbreviationPlan = ReadonlyMap<string, ReadonlySet<string>>;

/** Spelled-out form of a glossary entry with an `abbr`, e.g. "Informationssicherheitsbeauftragte". */
export function longForm(entry: GlossaryEntry): string {
  const suffix = ` (${entry.abbr})`;
  return entry.term.endsWith(suffix) ? entry.term.slice(0, -suffix.length) : entry.term;
}

/** All abbreviations from the glossary, keyed by abbreviation. */
export const ABBREVIATIONS: ReadonlyMap<string, Abbreviation> = new Map(
  GLOSSARY.filter((e): e is GlossaryEntry & { abbr: string } => Boolean(e.abbr)).map((e) => [
    e.abbr,
    { abbr: e.abbr, longForm: longForm(e), definition: e.definition },
  ]),
);

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Longest keys first, so "PCI DSS" wins over shorter overlapping keys. */
const PATTERN = new RegExp(
  `(?<![\\p{L}\\p{N}])(${[...ABBREVIATIONS.keys()]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|")})(s?)(?![\\p{L}\\p{N}])`,
  "gu",
);

/**
 * Splits text into plain runs and known abbreviations. Matching is
 * case-sensitive and needs a non-alphanumeric boundary on both sides, so a
 * hyphen ("ISMS-Leitlinie") or a plural `s` ("VMs") still match, while
 * "VM1" or the "IT" in "ITIL" do not.
 */
export function splitAbbreviations(text: string): AbbreviationSegment[] {
  const segments: AbbreviationSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(PATTERN)) {
    const start = match.index;
    if (start > last) segments.push({ text: text.slice(last, start) });
    const abbr = match[1];
    segments.push(abbr ? { text: match[0], abbr } : { text: match[0] });
    last = start + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

function blockFields(block: ContentBlock, prefix: string): LessonTextField[] {
  switch (block.type) {
    case "heading":
      return [];
    case "paragraph":
    case "definition":
    case "praxis":
      return [{ path: prefix, text: block.text }];
    case "list":
      return block.items.map((text, i) => ({ path: `${prefix}.items.${i}`, text }));
    case "table":
      return [
        ...block.rows.flatMap((row, r) =>
          row.map((text, c) => ({ path: `${prefix}.rows.${r}.${c}`, text })),
        ),
        ...(block.caption ? [{ path: `${prefix}.caption`, text: block.caption }] : []),
      ];
    case "callout":
      return [
        ...(block.text ? [{ path: prefix, text: block.text }] : []),
        ...(block.items ?? []).map((text, i) => ({ path: `${prefix}.items.${i}`, text })),
      ];
    case "example": {
      const lines = Array.isArray(block.text) ? block.text : [block.text];
      return lines.map((text, i) => ({ path: `${prefix}.lines.${i}`, text }));
    }
  }
}

/**
 * Body texts of a lesson in render order (goals, then blocks). Headings,
 * titles, table headers and definition terms are not included.
 */
export function lessonTextFields(lesson: Lesson): LessonTextField[] {
  return [
    ...lesson.goals.map((text, i) => ({ path: `goals.${i}`, text })),
    ...lesson.blocks.flatMap((block, i) => blockFields(block, `blocks.${i}`)),
  ];
}

/** Assigns every abbreviation to the text where it first appears in the lesson. */
export function planLessonAbbreviations(lesson: Lesson): AbbreviationPlan {
  const seen = new Set<string>();
  const plan = new Map<string, Set<string>>();
  for (const { path, text } of lessonTextFields(lesson)) {
    for (const { abbr } of splitAbbreviations(text)) {
      if (!abbr || seen.has(abbr)) continue;
      seen.add(abbr);
      const marks = plan.get(path) ?? new Set<string>();
      marks.add(abbr);
      plan.set(path, marks);
    }
  }
  return plan;
}
