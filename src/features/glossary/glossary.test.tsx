import { fireEvent, screen } from "@testing-library/react";
import { GLOSSARY } from "@/content/glossary.content";
import { SOURCES } from "@/content/sources.constants";
import { renderWithProviders } from "@/ui/testing";
import { GlossaryView } from "./glossary.view";

describe("glossary", () => {
  it("is sorted alphabetically", () => {
    const terms = GLOSSARY.map((e) => e.term);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b, "de")));
  });

  it("cites a registered BSI document or a public https source", () => {
    for (const { source } of GLOSSARY) {
      if ("url" in source) expect(source.url.startsWith("https://")).toBe(true);
      else expect(SOURCES[source.doc]).toBeDefined();
    }
  });

  it("finds abbreviations by abbreviation and long form", () => {
    renderWithProviders(<GlossaryView />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "isms" } });
    expect(
      screen.getByText("Managementsystem für Informationssicherheit (ISMS)"),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Industrial Control" } });
    expect(screen.getByText("Industrial Control System (ICS)")).toBeInTheDocument();
  });

  it("shows term as heading, the definition and the source", () => {
    renderWithProviders(<GlossaryView />);
    const entry = GLOSSARY[0] as (typeof GLOSSARY)[number];
    expect(screen.getByRole("heading", { level: 2, name: entry.term })).toBeInTheDocument();
    expect(screen.getAllByText(/^Quelle: /).length).toBe(GLOSSARY.length);
  });

  it("filters by search term", () => {
    renderWithProviders(<GlossaryView />);
    expect(screen.getByText("Vertraulichkeit")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Kumulation" } });
    expect(screen.getByText("Kumulationseffekt")).toBeInTheDocument();
    expect(screen.queryByText("Vertraulichkeit")).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "xyz" } });
    expect(screen.getByText("Keine Einträge gefunden.")).toBeInTheDocument();
  });
});
