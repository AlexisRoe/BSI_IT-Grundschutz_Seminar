import { useEffect, useState } from "react";
import { REVIEW_AGAIN_GAP } from "@/config/review.config";
import { formatSource } from "@/content/sources.constants";
import { isAnsweredCorrectly } from "@/features/exam/exam.utils";
import { newOrderSeed } from "@/features/quiz/option-order.utils";
import { QuestionCard } from "@/features/quiz/question-card.component";
import { useProgressStore } from "@/stores/progress.store";
import { Alert, Button, Card, Flex, Grid, RichText, Text } from "@/ui";
import {
  type CardState,
  GRADES,
  type Grade,
  intervalLabel,
  nextState,
  preview,
} from "./fsrs.utils";
import type { ReviewItem } from "./review-decks.utils";
import { dayKey, requeueAgain } from "./review-queue.utils";

/** Props of {@link ReviewSession}. */
export interface ReviewSessionProps {
  /** Cards in session order, as built by `buildQueue`. */
  items: readonly ReviewItem[];
  /** Leaves the session. */
  onExit: () => void;
  /** Clock, replaceable in tests. */
  now?: () => number;
}

/** Labels of the four grades, in key order 1–4. */
export const GRADE_LABELS: Readonly<Record<Grade, string>> = {
  1: "Nochmal",
  2: "Schwer",
  3: "Gut",
  4: "Einfach",
};

interface Undo {
  id: string;
  prev: CardState | undefined;
  queue: string[];
  pos: number;
  day: string;
}

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement &&
  (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(t.tagName));

/**
 * Runs a spaced-repetition session: question, reveal, grade (keys 1–4), undo (U) and
 * skip (S). Exam pool questions are graded automatically: all statements right → Gut,
 * otherwise Nochmal.
 */
export function ReviewSession({ items, onExit, now = Date.now }: ReviewSessionProps) {
  const byId = new Map(items.map((i) => [i.id, i]));
  const cards = useProgressStore((s) => s.cards);
  const gradeCard = useProgressStore((s) => s.gradeCard);
  const restoreCard = useProgressStore((s) => s.restoreCard);
  const recordAnswer = useProgressStore((s) => s.recordAnswer);

  const [queue, setQueue] = useState(() => items.map((i) => i.id));
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [history, setHistory] = useState<Undo[]>([]);
  const [graded, setGraded] = useState(0);
  const [orderSeed] = useState(newOrderSeed);

  const id = queue[pos];
  const item = id === undefined ? undefined : byId.get(id);

  const advance = (nextQueue: string[]) => {
    setQueue(nextQueue);
    setPos((p) => p + 1);
    setRevealed(false);
    setSelected([]);
  };

  const applyGrade = (g: Grade): string[] => {
    if (!id) return queue;
    const t = now();
    gradeCard(id, nextState(cards[id], g, t), dayKey(t));
    setGraded((n) => n + 1);
    return g === 1 ? requeueAgain(queue, pos, id, REVIEW_AGAIN_GAP) : queue;
  };

  const grade = (g: Grade) => {
    if (!id || !revealed || item?.kind !== "basic") return;
    const t = now();
    setHistory((h) => [...h, { id, prev: cards[id], queue, pos, day: dayKey(t) }]);
    advance(applyGrade(g));
  };

  const checkChoice = () => {
    if (item?.kind !== "choice" || revealed) return;
    const ok = isAnsweredCorrectly(item.question, selected);
    recordAnswer(item.question.id, ok);
    setQueue(applyGrade(ok ? 3 : 1));
    setHistory([]);
    setRevealed(true);
  };

  const undo = () => {
    const last = history.at(-1);
    if (!last) return;
    restoreCard(last.id, last.prev, last.day);
    setHistory((h) => h.slice(0, -1));
    setGraded((n) => n - 1);
    setQueue(last.queue);
    setPos(last.pos);
    setRevealed(true);
    setSelected([]);
  };

  const skip = () => {
    if (!id || (item?.kind === "choice" && revealed)) return;
    setHistory([]);
    setQueue([...queue.slice(0, pos), ...queue.slice(pos + 1), id]);
    setRevealed(false);
    setSelected([]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.toLowerCase();
      if (key === "u") return undo();
      if (key === "s") return skip();
      if (!item) return;
      if (item.kind === "basic") {
        if (!revealed && (key === " " || key === "enter")) {
          e.preventDefault();
          setRevealed(true);
        } else if (revealed && ["1", "2", "3", "4"].includes(key)) {
          grade(Number(key) as Grade);
        }
      } else if (key === "enter") {
        if (revealed) advance(queue);
        else checkChoice();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!item) {
    return (
      <Flex column gap="md">
        <Alert
          variant="info"
          icon="circle-check"
          title="Sitzung beendet"
          description={`${graded} ${graded === 1 ? "Karte" : "Karten"} bewertet. Fällige Karten kommen zum geplanten Zeitpunkt wieder.`}
        />
        <Button.Outlined iconLeft="arrow-left" onClick={onExit}>
          Zur Auswahl
        </Button.Outlined>
      </Flex>
    );
  }

  const caption = `Noch ${queue.length - pos} ${queue.length - pos === 1 ? "Karte" : "Karten"}`;
  const footer = (
    <Flex row gap="sm" wrap>
      <Button.Outlined iconLeft="arrow-left" onClick={onExit}>
        Beenden
      </Button.Outlined>
      {history.length > 0 && (
        <Button.Outlined iconLeft="backspace" onClick={undo}>
          Rückgängig (U)
        </Button.Outlined>
      )}
      {!(item.kind === "choice" && revealed) && (
        <Button.Outlined iconLeft="chevrons-right" onClick={skip}>
          Überspringen (S)
        </Button.Outlined>
      )}
    </Flex>
  );

  if (item.kind === "choice") {
    return (
      <Flex column gap="md">
        <QuestionCard
          question={item.question}
          caption={caption}
          selected={selected}
          orderSeed={orderSeed}
          reveal={revealed}
          onToggle={(i) =>
            setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))
          }
        />
        {revealed ? (
          <Button onClick={() => advance(queue)}>Weiter</Button>
        ) : (
          <Button onClick={checkChoice}>Antwort prüfen</Button>
        )}
        {footer}
      </Flex>
    );
  }

  const intervals = preview(cards[item.id], now());
  return (
    <Flex column gap="md">
      <Card>
        <Card.Header>
          <Card.Subtitle>{caption}</Card.Subtitle>
          <Card.Title>
            <RichText text={item.card.front} />
          </Card.Title>
        </Card.Header>
        {revealed && (
          <Card.Content>
            <Flex column gap="md">
              <Text>
                <RichText text={item.card.back} />
              </Text>
              <Text>Quelle: {formatSource(item.card.source)}</Text>
            </Flex>
          </Card.Content>
        )}
      </Card>
      {revealed ? (
        <Grid minColumnWidth={160} gap="sm">
          {GRADES.map((g) => (
            <Button.Outlined key={g} onClick={() => grade(g)}>
              {`${g} ${GRADE_LABELS[g]} · ${intervalLabel(intervals[g - 1] ?? 0)}`}
            </Button.Outlined>
          ))}
        </Grid>
      ) : (
        <Button onClick={() => setRevealed(true)}>Antwort zeigen (Leertaste)</Button>
      )}
      {footer}
    </Flex>
  );
}
