import { useState } from "react";
import { Loading } from "@/components/loading.component";
import { REVIEW_SESSION_MAX } from "@/config/review.config";
import { useCourse } from "@/hooks/course.hook";
import { cardStats, newCardsLeft } from "@/stores/progress.selectors";
import { useProgressStore } from "@/stores/progress.store";
import { useSettingsStore } from "@/stores/settings.store";
import { Alert, Button, Checkbox, Flex, Space, Text, Title } from "@/ui";
import { type ReviewItem, reviewDecks } from "./review-decks.utils";
import { buildQueue, dayKey } from "./review-queue.utils";
import { ReviewSession } from "./review-session.component";

/** Props of {@link ReviewView}. */
export interface ReviewViewProps {
  /** Clock, replaceable in tests. */
  now?: () => number;
}

/** Flashcards with spaced repetition (FSRS): choose decks, then review due and new cards. */
export function ReviewView({ now = Date.now }: ReviewViewProps) {
  const course = useCourse();
  const cards = useProgressStore((s) => s.cards);
  const reviewDays = useProgressStore((s) => s.reviewDays);
  const perDay = useSettingsStore((s) => s.newCardsPerDay);
  const [excluded, setExcluded] = useState<string[]>([]);
  const [session, setSession] = useState<ReviewItem[] | null>(null);

  if (!course) return <Loading />;

  if (session) {
    return (
      <Flex column gap="md">
        <Title size="1">Karteikarten</Title>
        <ReviewSession items={session} now={now} onExit={() => setSession(null)} />
      </Flex>
    );
  }

  const t = now();
  const decks = reviewDecks(course);
  const chosen = decks.filter((d) => !excluded.includes(d.id));
  const items = chosen.flatMap((d) => d.items);
  const ids = items.map((i) => i.id);
  const stats = cardStats(ids, { cards }, t);
  const newLeft = newCardsLeft({ reviewDays }, dayKey(t), perDay);
  const queue = buildQueue(ids, cards, t, newLeft, REVIEW_SESSION_MAX);
  const dueInQueue = queue.filter((id) => cards[id]).length;

  const start = () => {
    const byId = new Map(items.map((i) => [i.id, i]));
    setSession(queue.flatMap((id) => byId.get(id) ?? []));
  };

  return (
    <Flex column gap="md">
      <Title size="1">Karteikarten</Title>
      <Text>
        Wiederholen Sie Begriffe und Fakten mit verteilter Wiederholung: Jede Karte kommt dann
        wieder, wenn Sie sie sonst zu vergessen drohen. Bewerten Sie nach dem Aufdecken, wie gut Sie
        die Antwort wussten (Tasten 1 bis 4). Pro Tag kommen bis zu {perDay} neue Karten hinzu; die
        Zahl lässt sich in den Einstellungen ändern.
      </Text>
      <Space size="4" />
      <Title size="2">Stapel</Title>
      <Flex column gap="md">
        {decks.map((deck) => {
          const s = cardStats(
            deck.items.map((i) => i.id),
            { cards },
            t,
          );
          return (
            <Checkbox
              key={deck.id}
              name={`deck-${deck.id}`}
              checked={!excluded.includes(deck.id)}
              onChange={() =>
                setExcluded((ex) =>
                  ex.includes(deck.id) ? ex.filter((x) => x !== deck.id) : [...ex, deck.id],
                )
              }
              suffix={<Text>{`${s.due} fällig · ${s.fresh} neu · ${s.total} Karten`}</Text>}
            >
              {`${deck.title}: ${deck.description}`}
            </Checkbox>
          );
        })}
      </Flex>
      <Space size="4" />
      {queue.length === 0 ? (
        <Alert
          variant="info"
          icon="circle-check"
          title="Nichts fällig"
          description={
            stats.fresh > 0 && newLeft === 0
              ? "Für heute sind alle fälligen Karten wiederholt und das Tageslimit für neue Karten ist erreicht."
              : "In den gewählten Stapeln ist gerade keine Karte fällig."
          }
        />
      ) : (
        <Button onClick={start}>
          {`Wiederholung starten (${dueInQueue} fällig, ${queue.length - dueInQueue} neu)`}
        </Button>
      )}
    </Flex>
  );
}
