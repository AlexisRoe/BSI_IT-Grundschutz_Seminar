import { fireEvent, screen } from "@testing-library/react";
import { makeQuestion } from "@/test/fixtures.utils";
import { renderWithProviders } from "@/ui/testing";
import { QuestionCard } from "./question-card.component";
import { Quiz } from "./quiz.component";

describe("Quiz", () => {
  it("checks answers, reveals the solution and finishes", () => {
    const onAnswer = vi.fn();
    const onFinish = vi.fn();
    const questions = [makeQuestion("a", 1, [0]), makeQuestion("b", 1, [])];
    renderWithProviders(<Quiz questions={questions} onAnswer={onAnswer} onFinish={onFinish} />);

    fireEvent.click(screen.getByLabelText(/\) Aussage 0$/));
    fireEvent.click(screen.getByText("Antwort prüfen"));
    expect(screen.getByText("Richtig beantwortet")).toBeInTheDocument();
    expect(onAnswer).toHaveBeenLastCalledWith(questions[0], true);

    fireEvent.click(screen.getByText("Nächste Frage"));
    fireEvent.click(screen.getByLabelText(/\) Aussage 1$/));
    fireEvent.click(screen.getByText("Antwort prüfen"));
    expect(screen.getByText("Nicht korrekt beantwortet")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Auswertung"));
    expect(onFinish).toHaveBeenCalledWith(1, 2);
    expect(screen.getByText("Ergebnis: 1 von 2 richtig")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Nochmal"));
    expect(screen.getByText("Frage 1 von 2")).toBeInTheDocument();
  });
});

describe("QuestionCard option order", () => {
  const labels = () =>
    screen.getAllByRole("checkbox").map((c) => c.closest("label")?.textContent ?? "");

  it("keeps source order without a seed", () => {
    renderWithProviders(
      <QuestionCard question={makeQuestion("a", 1, [0])} selected={[]} onToggle={() => {}} />,
    );
    expect(labels()).toEqual(["A) Aussage 0", "B) Aussage 1", "C) Aussage 2", "D) Aussage 3"]);
  });

  it("shows a stable seeded order and reports original indexes", () => {
    const onToggle = vi.fn();
    const question = makeQuestion("a", 1, [0]);
    const { rerender } = renderWithProviders(
      <QuestionCard question={question} selected={[]} onToggle={onToggle} orderSeed="seed-1" />,
    );
    const first = labels();
    rerender(
      <QuestionCard question={question} selected={[2]} onToggle={onToggle} orderSeed="seed-1" />,
    );
    expect(labels()).toEqual(first);
    expect(screen.getByLabelText(/\) Aussage 2$/)).toBeChecked();

    fireEvent.click(screen.getByLabelText(/\) Aussage 3$/));
    expect(onToggle).toHaveBeenCalledWith(3);
  });
});
