import { fireEvent, screen } from "@testing-library/react";
import type { Flashcard } from "@/content/course.types";
import { GLOSSARY } from "@/content/glossary.content";
import { useProgressStore } from "@/stores/progress.store";
import { DEFAULT_SETTINGS, useSettingsStore } from "@/stores/settings.store";
import { makeQuestion } from "@/test/fixtures.utils";
import { renderWithProviders } from "@/ui/testing";
import { RELEARN_MS } from "./fsrs.utils";
import { ReviewView } from "./review.view";
import { glossaryCards, type ReviewItem } from "./review-decks.utils";
import { ReviewSession } from "./review-session.component";

const NOW = new Date(2026, 10, 30, 9).getTime();
const clock = () => NOW;

const basic = (id: string): ReviewItem => {
  const card: Flashcard = {
    id,
    topic: 5,
    front: `Frage ${id}`,
    back: `Antwort ${id}`,
    source: { doc: "kompendium", section: "Test" },
  };
  return { kind: "basic", id, card };
};

const key = (k: string) => fireEvent.keyDown(window, { key: k });

describe("review session", () => {
  beforeEach(() => useProgressStore.getState().reset());

  it("reveals with the space bar, grades with keys and undoes with U", () => {
    renderWithProviders(
      <ReviewSession items={[basic("a"), basic("b")]} now={clock} onExit={() => {}} />,
    );
    expect(screen.queryByText("Antwort a")).toBeNull();
    key(" ");
    expect(screen.getByText("Antwort a")).toBeInTheDocument();
    expect(screen.getByText(/1 Nochmal · 10 Min\./)).toBeInTheDocument();
    key("3");
    expect(useProgressStore.getState().cards.a?.reps).toBe(1);
    expect(screen.getByText("Frage b")).toBeInTheDocument();
    key("u");
    expect(useProgressStore.getState().cards.a).toBeUndefined();
    expect(screen.getByText("Antwort a")).toBeInTheDocument();
  });

  it("brings an Again card back in the same session and ends with a summary", () => {
    const onExit = vi.fn();
    renderWithProviders(<ReviewSession items={[basic("a")]} now={clock} onExit={onExit} />);
    fireEvent.click(screen.getByText(/Antwort zeigen/));
    fireEvent.click(screen.getByText(/1 Nochmal/));
    expect(useProgressStore.getState().cards.a?.dueMs).toBe(NOW + RELEARN_MS);
    expect(screen.getByText("Frage a")).toBeInTheDocument();
    key(" ");
    key("4");
    expect(screen.getByText("Sitzung beendet")).toBeInTheDocument();
    expect(screen.getByText(/2 Karten bewertet/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Zur Auswahl"));
    expect(onExit).toHaveBeenCalled();
  });

  it("skips a card to the end of the queue", () => {
    renderWithProviders(
      <ReviewSession items={[basic("a"), basic("b")]} now={clock} onExit={() => {}} />,
    );
    key("s");
    expect(screen.getByText("Frage b")).toBeInTheDocument();
    expect(useProgressStore.getState().cards).toEqual({});
  });

  it("grades exam questions automatically and records the answer", () => {
    const question = makeQuestion("p05-99", 5, []);
    renderWithProviders(
      <ReviewSession
        items={[{ kind: "choice", id: "q:p05-99", question }]}
        now={clock}
        onExit={() => {}}
      />,
    );
    fireEvent.click(screen.getByText("Antwort prüfen"));
    const state = useProgressStore.getState();
    expect(state.questions["p05-99"]).toMatchObject({ seen: 1, correct: 1 });
    expect(state.cards["q:p05-99"]?.lapses).toBe(0);
    fireEvent.click(screen.getByText("Weiter"));
    expect(screen.getByText("Sitzung beendet")).toBeInTheDocument();
  });
});

describe("review view", () => {
  beforeEach(() => {
    useProgressStore.getState().reset();
    useSettingsStore.setState({ ...DEFAULT_SETTINGS, newCardsPerDay: 10 });
  });

  it("lists the decks and starts a session limited by new cards per day", async () => {
    renderWithProviders(<ReviewView now={clock} />);
    expect(await screen.findByText(/Kompendium: Schichtenmodell/)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Wiederholung starten \(0 fällig, 10 neu\)/));
    expect(screen.getByText("Noch 10 Karten")).toBeInTheDocument();
  });

  it("says when nothing is due", async () => {
    useProgressStore.setState({ reviewDays: { "2026-11-30": { new: 10, reviewed: 10 } } });
    renderWithProviders(<ReviewView now={clock} />);
    expect(await screen.findByText("Nichts fällig")).toBeInTheDocument();
  });
});

describe("review decks", () => {
  it("turns only BSI-sourced glossary entries into cards", () => {
    const cards = glossaryCards();
    const bsi = GLOSSARY.filter((e) => "doc" in e.source);
    expect(cards).toHaveLength(bsi.length);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
});
