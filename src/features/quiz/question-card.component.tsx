import type { Question } from "@/content/course.types";
import { formatSource } from "@/content/sources.constants";
import { isAnsweredCorrectly } from "@/features/exam/exam.utils";
import { Alert, Card, Checkbox, Flex, Pill, RichText, Text } from "@/ui";
import { optionOrder } from "./option-order.utils";

/** Props of {@link QuestionCard}. */
export interface QuestionCardProps {
  question: Question;
  /** Caption above the stem, e.g. "Frage 3 von 50". */
  caption?: string;
  /** Ticked options as original indexes into `question.options`. */
  selected: readonly number[];
  /** Receives the original index of the toggled option. */
  onToggle: (option: number) => void;
  /**
   * Seed for the display order of the options (ADR 0024). The same seed shows the
   * same order; without a seed the options appear in source order.
   */
  orderSeed?: string;
  /** Shows the solution, the explanation and the source; disables input. */
  reveal?: boolean;
}

const LETTERS = ["A", "B", "C", "D"] as const;

/** Exam-style question: four statements, tick every correct one (0–4). */
export function QuestionCard({
  question,
  caption,
  selected,
  onToggle,
  reveal = false,
  orderSeed,
}: QuestionCardProps) {
  const correct = isAnsweredCorrectly(question, selected);
  const order = orderSeed === undefined ? [0, 1, 2, 3] : optionOrder(question.id, orderSeed);
  return (
    <Card>
      <Card.Header>
        {caption && <Card.Subtitle>{caption}</Card.Subtitle>}
        <Card.Title>
          <RichText text={question.stem} />
        </Card.Title>
        <Card.Subtitle>Kreuzen Sie alle zutreffenden Aussagen an (0 bis 4).</Card.Subtitle>
      </Card.Header>
      <Card.Content>
        <Flex column gap="md">
          {order.map((i, pos) => {
            const option = question.options[i as 0 | 1 | 2 | 3];
            return (
              <Checkbox
                key={LETTERS[pos]}
                name={`${question.id}-${i}`}
                checked={selected.includes(i)}
                disabled={reveal}
                onChange={() => onToggle(i)}
                suffix={
                  reveal ? (
                    <Pill icon={option.correct ? "check" : "close"}>
                      {option.correct ? "richtig" : "falsch"}
                    </Pill>
                  ) : undefined
                }
              >
                {LETTERS[pos]}) {option.text}
              </Checkbox>
            );
          })}
          {reveal && (
            <>
              <Alert
                variant={correct ? "info" : "error"}
                icon={correct ? "circle-check" : "circle-x"}
                title={correct ? "Richtig beantwortet" : "Nicht korrekt beantwortet"}
                description={question.explanation}
              />
              <Text>Quelle: {formatSource(question.source)}</Text>
            </>
          )}
        </Flex>
      </Card.Content>
    </Card>
  );
}
