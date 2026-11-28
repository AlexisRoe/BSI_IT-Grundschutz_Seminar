import {
  ABBREVIATIONS,
  lessonTextFields,
  longForm,
  planLessonAbbreviations,
  splitAbbreviations,
} from "./abbreviations.utils";
import type { Lesson } from "./course.types";
import { GLOSSARY } from "./glossary.content";

const abbrs = (text: string) => splitAbbreviations(text).flatMap((s) => (s.abbr ? [s.abbr] : []));

function lesson(partial: Partial<Lesson>): Lesson {
  return {
    id: "t01-lx",
    title: "Test",
    depth: "I",
    minutes: 1,
    goals: [],
    blocks: [],
    sources: [],
    quiz: [],
    ...partial,
  };
}

describe("splitAbbreviations", () => {
  it("keeps the full text across segments", () => {
    const text = "Der ISB pflegt das ISMS-Handbuch nach BSI-Standard 200-1.";
    expect(
      splitAbbreviations(text)
        .map((s) => s.text)
        .join(""),
    ).toBe(text);
    expect(abbrs(text)).toEqual(["ISB", "ISMS", "BSI"]);
  });

  it("matches before hyphens and with a plural s", () => {
    expect(abbrs("ISMS-Leitlinie, VMs und PCs")).toEqual(["ISMS", "VM", "PC"]);
    expect(splitAbbreviations("VMs").at(0)).toEqual({ text: "VMs", abbr: "VM" });
  });

  it("ignores identifiers and abbreviations inside longer words", () => {
    expect(abbrs("VM1 und VM2 laufen auf S1; ITIL ist kein IT; ISO27001")).toEqual(["ITIL", "IT"]);
    expect(abbrs("Bitte BAUSTEIN prüfen")).toEqual([]);
  });

  it("prefers the longest key", () => {
    expect(abbrs("PCI DSS, NIST, BSI-KritisV, VS-NfD und VS-IT")).toEqual([
      "PCI DSS",
      "NIST",
      "BSI-KritisV",
      "VS-NfD",
      "VS",
      "IT",
    ]);
  });

  it("is case-sensitive", () => {
    expect(abbrs("Es ist so")).toEqual([]);
  });
});

describe("planLessonAbbreviations", () => {
  it("marks only the first appearance per lesson, in render order", () => {
    const l = lesson({
      goals: ["Das ISMS verstehen"],
      blocks: [
        { type: "heading", text: "ISB und ICS" },
        { type: "paragraph", text: "Der **ISB** steuert das ISMS." },
        { type: "list", items: ["ICS", "ISB und ICS"] },
        { type: "table", headers: ["OT"], rows: [["OT", "ISB"]], caption: "BIA" },
        { type: "callout", variant: "merke", title: "BCM", items: ["BCM"] },
        { type: "example", title: "x", text: ["APT"] },
      ],
    });
    const plan = planLessonAbbreviations(l);
    expect(Object.fromEntries([...plan].map(([k, v]) => [k, [...v]]))).toEqual({
      "goals.0": ["ISMS"],
      "blocks.1": ["ISB"],
      "blocks.2.items.0": ["ICS"],
      "blocks.3.rows.0.0": ["OT"],
      "blocks.3.caption": ["BIA"],
      "blocks.4.items.0": ["BCM"],
      "blocks.5.lines.0": ["APT"],
    });
  });

  it("skips headings, titles and table headers", () => {
    const fields = lessonTextFields(
      lesson({
        blocks: [
          { type: "heading", text: "ISB" },
          { type: "definition", term: "ISB", text: "Text" },
          { type: "table", headers: ["ISB"], rows: [] },
        ],
      }),
    );
    expect(fields).toEqual([{ path: "blocks.1", text: "Text" }]);
  });
});

describe("glossary abbreviations", () => {
  const withAbbr = GLOSSARY.filter((e) => e.abbr);

  it("uses each abbreviation once", () => {
    expect(ABBREVIATIONS.size).toBe(withAbbr.length);
  });

  it("writes abbreviation terms as 'Langform (ABK)'", () => {
    for (const e of withAbbr) {
      expect(e.term.endsWith(` (${e.abbr})`)).toBe(true);
      expect(longForm(e)).not.toBe("");
      expect(longForm(e)).not.toContain(`(${e.abbr})`);
    }
  });
});
