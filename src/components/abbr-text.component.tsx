import { Fragment, type ReactNode } from "react";
import { ABBREVIATIONS, splitAbbreviations } from "@/content/abbreviations.utils";
import { Highlight, parseRichText, Tooltip } from "@/ui";

const NO_MARKS: ReadonlySet<string> = new Set();

/**
 * Renders lesson text like `RichText` (`**bold**` as highlight) and turns the
 * abbreviations listed in `marks` into tooltips with long form and definition
 * from the glossary. Each marked abbreviation gets a tooltip only once.
 */
export function AbbrText({
  text,
  marks = NO_MARKS,
}: {
  text: string;
  marks?: ReadonlySet<string> | undefined;
}) {
  const used = new Set<string>();

  const renderRun = (run: string): ReactNode =>
    marks.size === 0
      ? run
      : splitAbbreviations(run).map((segment, i) => {
          const entry = segment.abbr ? ABBREVIATIONS.get(segment.abbr) : undefined;
          if (!entry || !marks.has(entry.abbr) || used.has(entry.abbr)) {
            // biome-ignore lint/suspicious/noArrayIndexKey: segments are static and positional
            return <Fragment key={i}>{segment.text}</Fragment>;
          }
          used.add(entry.abbr);
          return (
            <Tooltip
              // biome-ignore lint/suspicious/noArrayIndexKey: segments are static and positional
              key={i}
              className="abbr"
              title={entry.abbr}
              subtitle={entry.longForm}
              body={entry.definition}
              closeButton
              closeLabel="Schließen"
              aria-label={`${segment.text}: ${entry.longForm}`}
            >
              {segment.text}
            </Tooltip>
          );
        });

  return (
    <span>
      {parseRichText(text).map((segment, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: segments are static and positional
        <Fragment key={i}>
          {segment.strong ? (
            <Highlight>{renderRun(segment.text)}</Highlight>
          ) : (
            renderRun(segment.text)
          )}
        </Fragment>
      ))}
    </span>
  );
}
