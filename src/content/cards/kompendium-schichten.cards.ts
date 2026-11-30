import type { Deck, SourceRef } from "../course.types";

const S = (quote: string): SourceRef => ({
  doc: "kompendium",
  section: "Schichtenmodell und Modellierung",
  quote,
});

/** Kompendium: Schichtenmodell (ADR 0023). */
export const deck: Deck = {
  id: "kompendium-schichten",
  title: "Kompendium: Schichtenmodell",
  description:
    "Die zehn Schichten des Kompendiums, Prozess- und System-Bausteine und die Bearbeitungsreihenfolge R1 bis R3.",
  order: 1,
  cards: [
    {
      id: "k-sl-prozess-system",
      topic: 5,
      front: "Worin unterscheiden sich **Prozess-Bausteine** und **System-Bausteine**?",
      back: "Prozess-Bausteine gelten in der Regel für sämtliche oder große Teile des Informationsverbunds. System-Bausteine werden in der Regel auf einzelne Zielobjekte oder Gruppen von Zielobjekten angewendet.",
      source: S(
        "Diese werden in der Regel auf einzelne Zielobjekte oder Gruppen von Zielobjekten angewendet",
      ),
    },
    {
      id: "k-sl-prozess-schichten",
      topic: 5,
      front: "Welche Schichten gehören zu den **Prozess-Bausteinen**?",
      back: "**ISMS**, **ORP**, **CON**, **OPS** und **DER**.",
      source: S(
        "Die Prozess-Bausteine, die in der Regel für sämtliche oder große Teile eines Informationsverbunds gleichermaßen gelten, unterteilen sich in die folgenden Schichten",
      ),
    },
    {
      id: "k-sl-system-schichten",
      topic: 5,
      front: "Welche Schichten gehören zu den **System-Bausteinen**?",
      back: "**APP**, **SYS**, **IND**, **NET** und **INF**.",
      source: S("Die System-Bausteine unterteilen sich in die folgenden Schichten"),
    },
    {
      id: "k-sl-isms",
      topic: 5,
      front: "Was enthält die Schicht **ISMS**?",
      back: "Den Baustein **Sicherheitsmanagement**, die Grundlage für alle weiteren Aktivitäten im Sicherheitsprozess.",
      source: S(
        "Die Schicht ISMS enthält als Grundlage für alle weiteren Aktivitäten im Sicherheitsprozess den Baustein Sicherheitsmanagement",
      ),
    },
    {
      id: "k-sl-orp",
      topic: 5,
      front: "Womit befasst sich die Schicht **ORP**?",
      back: "Mit **organisatorischen und personellen** Sicherheitsaspekten, z. B. die Bausteine Organisation und Personal.",
      source: S(
        "Die Schicht ORP befasst sich mit organisatorischen und personellen Sicherheitsaspekten",
      ),
    },
    {
      id: "k-sl-con",
      topic: 5,
      front: "Womit befasst sich die Schicht **CON**?",
      back: "Mit **Konzepten und Vorgehensweisen**, z. B. die Bausteine Kryptokonzept und Datenschutz.",
      source: S(
        "Die Schicht CON enthält Bausteine, die sich mit Konzepten und Vorgehensweisen befassen",
      ),
    },
    {
      id: "k-sl-ops",
      topic: 5,
      front: "Womit befasst sich die Schicht **OPS**?",
      back: "Mit allen Sicherheitsaspekten **betrieblicher Art**: Betrieb im eigenen Haus, Betrieb durch Dritte und Betrieb für Dritte.",
      source: S("Die Schicht OPS umfasst alle Sicherheitsaspekte betrieblicher Art"),
    },
    {
      id: "k-sl-der",
      topic: 5,
      front: "Womit befasst sich die Schicht **DER**?",
      back: "Mit der **Überprüfung** der umgesetzten Sicherheitsmaßnahmen, der **Detektion** von Sicherheitsvorfällen und der **Reaktion** darauf.",
      source: S(
        "In der Schicht DER finden sich alle Bausteine, die für die Überprüfung der umgesetzten Sicherheitsmaßnahmen",
      ),
    },
    {
      id: "k-sl-app",
      topic: 5,
      front: "Womit befasst sich die Schicht **APP**?",
      back: "Mit der Absicherung von **Anwendungen und Diensten**, z. B. Office-Produkte, Webserver und Relationale Datenbanken.",
      source: S(
        "Die Schicht APP beschäftigt sich mit der Absicherung von Anwendungen und Diensten",
      ),
    },
    {
      id: "k-sl-sys",
      topic: 5,
      front: "Womit befasst sich die Schicht **SYS**?",
      back: "Mit den einzelnen **IT-Systemen** des Informationsverbunds: Server, Desktop-Systeme, Mobile Devices und sonstige IT-Systeme.",
      source: S("Die Schicht SYS betrifft die einzelnen IT-Systeme des Informationsverbunds"),
    },
    {
      id: "k-sl-ind",
      topic: 5,
      front: "Womit befasst sich die Schicht **IND**?",
      back: "Mit Sicherheitsaspekten **industrieller IT**, z. B. Prozessleit- und Automatisierungstechnik und SPS.",
      source: S("Die Schicht IND befasst sich mit Sicherheitsaspekten industrieller IT"),
    },
    {
      id: "k-sl-net",
      topic: 5,
      front: "Womit befasst sich die Schicht **NET**?",
      back: "Mit den **Vernetzungsaspekten**, also Netzverbindungen und Kommunikation, z. B. Firewall und WLAN-Betrieb.",
      source: S("Die Schicht NET betrachtet die Vernetzungsaspekte"),
    },
    {
      id: "k-sl-inf",
      topic: 5,
      front: "Womit befasst sich die Schicht **INF**?",
      back: "Mit den **baulich-technischen Gegebenheiten** (infrastrukturelle Sicherheit), z. B. Allgemeines Gebäude und Rechenzentrum.",
      source: S("Die Schicht INF befasst sich mit den baulich-technischen Gegebenheiten"),
    },
    {
      id: "k-sl-allgemein-spezifisch",
      topic: 5,
      front: "Wie werden **allgemeine** und **spezifische** Bausteine zusammen angewendet?",
      back: "Spezifische Bausteine (z. B. SYS.2.4 Clients unter macOS) sind **stets zusammen mit dem allgemeinen Baustein** (z. B. SYS.2.1 Allgemeiner Client) anzuwenden.",
      source: S(
        "Spezifische Bausteine sind stets in Verbindung mit den allgemeinen Bausteinen anzuwenden",
      ),
    },
    {
      id: "k-sl-kein-baustein",
      topic: 5,
      front:
        "Was ist zu tun, wenn sich ein Zielobjekt mit den vorhandenen Bausteinen **nicht hinreichend abbilden** lässt?",
      back: "Es muss eine **Risikoanalyse** durchgeführt werden.",
      source: S("In diesem Fall muss eine Risikoanalyse durchgeführt werden"),
    },
    {
      id: "k-sl-r1",
      topic: 5,
      front: "Was bedeutet die Kennzeichnung **R1** bei einem Baustein?",
      back: "Der Baustein sollte **vorrangig** umgesetzt werden, da er die Grundlage für einen effektiven Sicherheitsprozess bildet.",
      source: S(
        "Diese Bausteine sollten vorrangig umgesetzt werden, da sie die Grundlage für einen effektiven Sicherheitsprozess bilden",
      ),
    },
    {
      id: "k-sl-r2",
      topic: 5,
      front: "Was bedeutet die Kennzeichnung **R2** bei einem Baustein?",
      back: "Der Baustein sollte **als nächstes** umgesetzt werden, da er in wesentlichen Teilen des Informationsverbundes für nachhaltige Sicherheit erforderlich ist.",
      source: S("Diese Bausteine sollten als nächstes umgesetzt werden"),
    },
    {
      id: "k-sl-r3",
      topic: 5,
      front: "Was bedeutet die Kennzeichnung **R3** bei einem Baustein?",
      back: "Der Baustein wird ebenfalls benötigt und **muss umgesetzt** werden, sollte aber **erst nach den anderen** betrachtet werden.",
      source: S("Es wird empfohlen, diese erst nach den anderen Bausteinen zu betrachten"),
    },
    {
      id: "k-sl-reihenfolge-gewichtung",
      topic: 5,
      front: "Drückt die Reihenfolge R1, R2, R3 eine **Gewichtung** der Bausteine aus?",
      back: "**Nein.** Sie zeigt nur eine sinnvolle zeitliche Reihenfolge. Grundsätzlich müssen alle relevanten Bausteine umgesetzt werden.",
      source: S("stellt keine Gewichtung der Bausteine untereinander dar"),
    },
  ],
};
