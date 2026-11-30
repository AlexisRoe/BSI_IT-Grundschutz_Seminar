import type { Deck, SourceRef } from "../course.types";

const K = (section: string, quote: string): SourceRef => ({
  doc: "kompendium",
  section: `IT-Grundschutz – Basis für Informationssicherheit, ${section}`,
  quote,
});

/** Kompendium: Aufbau der Bausteine und Modalverben (ADR 0023). */
export const deck: Deck = {
  id: "kompendium-aufbau",
  title: "Kompendium: Aufbau und Modalverben",
  description:
    "Wie ein Baustein aufgebaut ist, Basis-, Standard- und erhöhte Anforderungen, die Nummerierung und die Modalverben MUSS und SOLLTE.",
  order: 2,
  cards: [
    {
      id: "k-af-aufbau",
      topic: 5,
      front: "In welcher Reihenfolge ist ein **Baustein** aufgebaut?",
      back: "Beschreibung (Einleitung, Zielsetzung, Abgrenzung und Modellierung), spezifische **Gefährdungen**, **Anforderungen**, weiterführende Informationen. Ergänzt um eine Kreuzreferenztabelle.",
      source: K(
        "Aufbau der Bausteine",
        "Die zentrale Rolle des IT-Grundschutz-Kompendiums spielen die einzelnen Bausteine, deren Aufbau jeweils gleich ist",
      ),
    },
    {
      id: "k-af-kategorien",
      topic: 5,
      front: "In welche drei **Kategorien** sind die Anforderungen eines Bausteins gegliedert?",
      back: "**Basis-Anforderungen** (B), **Standard-Anforderungen** (S) und **Anforderungen bei erhöhtem Schutzbedarf** (H).",
      source: K(
        "Aufbau der Bausteine",
        "Basis- und Standard-Anforderungen sowie Anforderungen bei erhöhtem Schutzbedarf",
      ),
    },
    {
      id: "k-af-basis",
      topic: 5,
      front: "Warum sind **Basis-Anforderungen** vorrangig umzusetzen?",
      back: "Weil sie mit **geringem Aufwand den größtmöglichen Nutzen** erzielen.",
      source: K(
        "Aufbau der Bausteine",
        "Basis-Anforderungen sind vorrangig umzusetzen, da sie mit geringem Aufwand den größtmöglichen Nutzen erzielen",
      ),
    },
    {
      id: "k-af-standard",
      topic: 5,
      front: "Was erreichen Basis- und **Standard-Anforderungen** gemeinsam?",
      back: "Sie erfüllen den **Stand der Technik** und adressieren den **normalen Schutzbedarf**.",
      source: K(
        "Aufbau der Bausteine",
        "Gemeinsam mit den Basis-Anforderungen erfüllen die Standard-Anforderungen den Stand der Technik",
      ),
    },
    {
      id: "k-af-zertifizierung",
      topic: 5,
      front:
        "Welche Anforderungen müssen für eine **ISO 27001-Zertifizierung auf der Basis von IT-Grundschutz** erfüllt sein?",
      back: "Für den Geltungsbereich die **Basis- und Standard-Anforderungen**, insbesondere alle Teilanforderungen mit **MUSS**.",
      source: K(
        "Anforderungen für jedes Sicherheitsbedürfnis",
        "müssen für den ausgewählten Geltungsbereich die Basis- und Standard-Anforderungen erfüllt werden",
      ),
    },
    {
      id: "k-af-nummerierung",
      topic: 5,
      front: "Was bedeuten die Teile der Kennung **SYS.3.4.A2**?",
      back: "**SYS** ist die Schicht, **3.4** sind Teilschicht und Baustein, **A2** ist die Anforderung. Die passende Maßnahme in den Umsetzungshinweisen heißt **SYS.3.4.M2**.",
      source: K(
        "Aufbau der Bausteine",
        "Zur Referenzierung sind die Anforderungen bausteinübergreifend eindeutig nummeriert",
      ),
    },
    {
      id: "k-af-nummer-stabil",
      topic: 5,
      front:
        "Was passiert mit der **Nummerierung** der Anforderungen, wenn ein Baustein überarbeitet wird?",
      back: "Sie **bleibt bestehen**. Eine neue Anforderung erhält die nächste freie Nummer, daher ist die Nummerierung nicht immer durchgehend.",
      source: K(
        "Überarbeitung von IT-Grundschutz-Bausteinen",
        "Die initial vergebene Nummerierung der einzelnen Anforderungen bleibt bei der Überarbeitung der Bausteine für folgende Editionen bestehen",
      ),
    },
    {
      id: "k-af-rollen",
      topic: 5,
      front: "Wo stehen **weitere zuständige Rollen** einer Anforderung?",
      back: "Im **Titel der Anforderung in eckigen Klammern**, z. B. [Institutionsleitung].",
      source: K(
        "Aufbau der Bausteine",
        "Diese werden dann jeweils im Titel der Anforderung in eckigen Klammern genannt",
      ),
    },
    {
      id: "k-af-isb",
      topic: 5,
      front: "Bei welchen Entscheidungen ist der oder die **ISB** stets einzubeziehen?",
      back: "Bei **strategischen Entscheidungen**.",
      source: K(
        "Aufbau der Bausteine",
        "Der oder die Informationssicherheitsbeauftragte (ISB) ist bei strategischen Entscheidungen stets einzubeziehen",
      ),
    },
    {
      id: "k-af-muss",
      topic: 5,
      front: "Was bedeutet **MUSS** / **DARF NUR** in einer Anforderung?",
      back: "Die Anforderung muss **unbedingt erfüllt** werden. Eine **Risikoübernahme ist nicht möglich**.",
      source: K(
        "Modalverben",
        "uneingeschränkte Anforderungen, für die keine Risikoübernahme möglich ist",
      ),
    },
    {
      id: "k-af-darf-nicht",
      topic: 5,
      front: "Was bedeutet **DARF NICHT** / **DARF KEIN** in einer Anforderung?",
      back: "Etwas darf **in keinem Fall** getan werden (uneingeschränktes Verbot).",
      source: K(
        "Modalverben",
        "dass etwas in keinem Fall getan werden darf (uneingeschränktes Verbot)",
      ),
    },
    {
      id: "k-af-sollte",
      topic: 5,
      front: "Was bedeutet **SOLLTE** in einer Anforderung?",
      back: "Die Anforderung muss **normalerweise** erfüllt werden. Wer davon abweicht, muss das **sorgfältig abwägen und stichhaltig begründen**.",
      source: K(
        "Modalverben",
        "dass eine Anforderung normalerweise erfüllt werden muss, es aber Gründe geben kann, dies doch nicht zu tun",
      ),
    },
    {
      id: "k-af-sollte-nicht",
      topic: 5,
      front: "Was bedeutet **SOLLTE NICHT** / **SOLLTE KEIN** in einer Anforderung?",
      back: "Etwas sollte **normalerweise nicht** getan werden. Eine Ausnahme muss sorgfältig abgewogen und stichhaltig begründet werden.",
      source: K(
        "Modalverben",
        "dass etwas normalerweise nicht getan werden sollte, es aber Gründe gibt, dies doch zu tun",
      ),
    },
    {
      id: "k-af-modalverben-basis",
      topic: 5,
      front: "Worauf basiert die Definition der **Modalverben**?",
      back: "Auf **RFC 2119** und **DIN 820-2:2012, Anhang H**.",
      source: K("Modalverben", "Die hier genutzte Definition basiert auf RFC 2119"),
    },
    {
      id: "k-af-kreuzreferenz",
      topic: 5,
      front: "Was zeigt eine **Kreuzreferenztabelle**?",
      back: "Welche Anforderungen eines Bausteins gegen welche **elementaren Gefährdungen** wirken. Sie kann für eine Risikoanalyse genutzt werden.",
      source: K(
        "Aufbau der Bausteine",
        "in der den Anforderungen die betreffenden elementaren Gefährdungen zugeordnet werden",
      ),
    },
    {
      id: "k-af-kreuzreferenz-verzicht",
      topic: 5,
      front:
        "Entfällt eine Anforderung, wenn alle ihr in der Kreuzreferenztabelle zugeordneten Gefährdungen **nicht relevant** sind?",
      back: "**Nein, nicht automatisch.** Ein Verzicht muss im Einzelfall anhand der vollständigen Sicherheitskonzeption geprüft und dokumentiert werden.",
      source: K(
        "Kreuzreferenztabellen",
        "Zu beachten ist, dass eine Anforderung nicht automatisch hinfällig wird",
      ),
    },
    {
      id: "k-af-umsetzungshinweise",
      topic: 5,
      front: "Sind die **Umsetzungshinweise** Teil des IT-Grundschutz-Kompendiums?",
      back: "**Nein.** Sie werden als Hilfsmittel zu den Bausteinen veröffentlicht.",
      source: K(
        "Umsetzungshinweise",
        "Die Umsetzungshinweise sind nicht Bestandteil des IT-Grundschutz-Kompendiums",
      ),
    },
    {
      id: "k-af-elementar-anzahl",
      topic: 5,
      front:
        "Wie viele **elementare Gefährdungen** enthält das Kompendium, und wofür sind sie optimiert?",
      back: "**47**. Sie sind für die Verwendung bei der **Risikoanalyse** optimiert und produktneutral.",
      source: K("Elementare Gefährdungen", "in 47 sogenannte elementare Gefährdungen überführt"),
    },
  ],
};
