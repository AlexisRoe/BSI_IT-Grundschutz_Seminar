import type { PraxisSource, SourceRef } from "./course.types";

/** A glossary term with its definition and source. */
export interface GlossaryEntry {
  /** Display term; abbreviations use the form "Langform (ABK)". */
  term: string;
  /** Abbreviation explained by this entry; lessons show it with a tooltip. */
  abbr?: string;
  definition: string;
  /** BSI document, or the public source of a "Praxis 2026" term (not exam-relevant). */
  source: SourceRef | PraxisSource;
}

const G: SourceRef = { doc: "kompendium", section: "Glossar" };

/** Key terms and abbreviations of IT-Grundschutz, alphabetically sorted. */
export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    term: "Advanced Persistent Threat (APT)",
    abbr: "APT",
    definition:
      "Zielgerichteter, lang andauernder Cyber-Angriff auf ausgewählte Institutionen, bei dem sich Angreifende unbemerkt dauerhaft festsetzen.",
    source: { doc: "kompendium", section: "DER.2.1 Behandlung von Sicherheitsvorfällen, Kap. 2" },
  },
  {
    term: "Allgemeine Aufbauorganisation (AAO)",
    abbr: "AAO",
    definition: "Ständige Organisationsform einer Institution für den täglichen Geschäftsbetrieb.",
    source: { doc: "200-4", section: "Kap. 2.1", page: 20 },
  },
  {
    term: "Angriff",
    definition:
      "Vorsätzliche Form der Gefährdung, nämlich eine unerwünschte oder unberechtigte Handlung mit dem Ziel, sich Vorteile zu verschaffen bzw. Dritte zu schädigen.",
    source: G,
  },
  {
    term: "Anwendungen (APP)",
    abbr: "APP",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für Anwendungen, z. B. E-Mail-Client und -Server, Office-Produkte, Webserver und relationale Datenbanken.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Assets",
    definition:
      "Im IT-Grundschutz werthaltige bzw. wertvolle Zielobjekte, die zur Erreichung von Geschäftszielen benötigt werden.",
    source: G,
  },
  {
    term: "Authentizität",
    definition:
      "Eigenschaft, die gewährleistet, dass eine Kommunikationsstelle tatsächlich diejenige ist, die sie vorgibt zu sein; authentische Informationen stammen von der angegebenen Quelle.",
    source: G,
  },
  {
    term: "Basis-Absicherung",
    definition:
      "Einstieg in den IT-Grundschutz mit einer breiten, grundlegenden Erst-Absicherung über alle Geschäftsprozesse.",
    source: G,
  },
  {
    term: "Bedrohung",
    definition:
      "Umstand oder Ereignis, der oder das Verfügbarkeit, Integrität oder Vertraulichkeit von Informationen beeinträchtigen und so einen Schaden verursachen kann.",
    source: G,
  },
  {
    term: "Besondere Aufbauorganisation (BAO)",
    abbr: "BAO",
    definition:
      "Zeitlich begrenzte Organisationsform für außergewöhnliche Situationen wie Notfälle und Krisen, mit eigenen Zuständigkeiten sowie Kommunikations- und Entscheidungswegen.",
    source: { doc: "200-4", section: "Kap. 2.1", page: 20 },
  },
  {
    term: "Betrieb (OPS)",
    abbr: "OPS",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für operative Sicherheitsaspekte des eigenen und ausgelagerten IT-Betriebs, z. B. Schutz vor Schadprogrammen oder Outsourcing.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "BSI-Gesetz (BSIG)",
    abbr: "BSIG",
    definition:
      "Gesetz über das Bundesamt für Sicherheit in der Informationstechnik; mit der ZVO rechtliche Grundlage der ISO 27001-Zertifizierung auf Basis von IT-Grundschutz.",
    source: { doc: "zert", section: "Vorwort", page: 3 },
  },
  {
    term: "BSI-Kritisverordnung (BSI-KritisV)",
    abbr: "BSI-KritisV",
    definition:
      "Verordnung für Kritische Infrastrukturen; der BSI-Standard 200-4 nennt sie als Rechtsgrundlage, aus der sich Pflichten zum BCM ergeben können.",
    source: { doc: "200-4", section: "Kap. 3.2 Zielsetzung", page: 55 },
  },
  {
    term: "Bundesamt für Sicherheit in der Informationstechnik (BSI)",
    abbr: "BSI",
    definition:
      "Cyber-Sicherheitsbehörde des Bundes; gibt u. a. die BSI-Standards und das IT-Grundschutz-Kompendium heraus und zertifiziert nach ISO 27001 auf Basis von IT-Grundschutz.",
    source: { doc: "zert", section: "Vorwort", page: 3 },
  },
  {
    term: "Business Continuity (BC)",
    abbr: "BC",
    definition:
      "Fortführung der Geschäftstätigkeit im Notfall; z. B. BC-Strategien und BC-Lösungen, mit denen zeitkritische Geschäftsprozesse trotz Ausfällen weiterlaufen.",
    source: {
      doc: "200-4",
      section: "Kap. 10.1 Identifikation möglicher BC-Strategien",
      page: 212,
    },
  },
  {
    term: "Business Continuity Beauftragte (BCB)",
    abbr: "BCB",
    definition: "Person, an die die Institutionsleitung die operativen Aufgaben des BCM delegiert.",
    source: {
      doc: "200-4",
      section: "Kap. 3 Initiierung des BCMS durch die Institutionsleitung",
      page: 52,
    },
  },
  {
    term: "Business Continuity Management (BCM)",
    abbr: "BCM",
    definition:
      "Alle organisatorischen, technischen und personellen Maßnahmen zur Fortführung des Kerngeschäfts nach Eintritt eines Notfalls bzw. Sicherheitsvorfalls.",
    source: G,
  },
  {
    term: "Business Continuity Management System (BCMS)",
    abbr: "BCMS",
    definition:
      "Managementsystem für BCM nach BSI-Standard 200-4, mit dem eine Institution BCM plant, umsetzt, überprüft und verbessert.",
    source: {
      doc: "200-4",
      section: "Kap. 2.2 Grundlagen eines Managementsystems (BCMS)",
      page: 23,
    },
  },
  {
    term: "Business Impact Analyse (BIA)",
    abbr: "BIA",
    definition:
      "Analyse der potenziellen direkten und indirekten Folgeschäden eines Ausfalls von Geschäftsprozessen; identifiziert kritische Ressourcen und Wiederanlaufanforderungen.",
    source: G,
  },
  {
    term: "Control Objectives for Information and Related Technology (COBIT)",
    abbr: "COBIT",
    definition:
      "Rahmenwerk der ISACA für die Steuerung der IT; sieht die IT als Grundlage zur Erreichung der Geschäftsziele und leitet IT-Ziele aus den Geschäftszielen ab.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 13 },
  },
  {
    term: "Cyber-Sicherheit",
    definition:
      "Sicherheit in der Informations- und Kommunikationstechnik, ausgeweitet auf den gesamten Cyber-Raum.",
    source: G,
  },
  {
    term: "Datenschutz",
    definition:
      "Schutz von Personen vor Beeinträchtigungen ihrer Persönlichkeitsrechte durch den Umgang mit ihren personenbezogenen Daten.",
    source: G,
  },
  {
    term: "Detektion und Reaktion (DER)",
    abbr: "DER",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums zum Erkennen von Sicherheitsvorfällen und zur Reaktion darauf, z. B. Behandlung von Sicherheitsvorfällen, Revisionen und Notfallmanagement.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Deutsches Institut für Normung (DIN)",
    abbr: "DIN",
    definition:
      "Nationale Normungsorganisation in Deutschland; ein Teil der internationalen Standards liegt als DIN-Normen in deutscher Übersetzung vor.",
    source: { doc: "200-1", section: "Kap. 2.1.1 ISO-Normen zur Informationssicherheit", page: 9 },
  },
  {
    term: "Europäische Gemeinschaft (EG)",
    abbr: "EG",
    definition:
      "Vorläufer der heutigen EU; Kennung älterer Rechtsakte wie der EU-Richtlinie 2008/114/EG zu Kritischen Infrastrukturen.",
    source: { doc: "200-4", section: "Kap. 3.2 Zielsetzung", page: 55 },
  },
  {
    term: "Europäische Union (EU)",
    abbr: "EU",
    definition:
      "Staatenverbund, dessen Richtlinien und Verordnungen Anforderungen an Informationssicherheit und BCM stellen können, z. B. zu Kritischen Infrastrukturen.",
    source: { doc: "200-4", section: "Kap. 3.2 Zielsetzung", page: 55 },
  },
  {
    term: "Gefährdung",
    definition: "Bedrohung, die konkret über eine Schwachstelle auf ein Objekt einwirkt.",
    source: G,
  },
  {
    term: "Geforderte Wiederanlaufzeit (WAZ)",
    abbr: "WAZ",
    definition:
      "Deutsche Bezeichnung der RTO: Zeit bis zur geforderten Inbetriebnahme der BC-Lösung.",
    source: { doc: "200-4", section: "Kap. 7 Business-Impact-Analyse", page: 159 },
  },
  {
    term: "Gesetz zur Kontrolle und Transparenz im Unternehmensbereich (KonTraG)",
    abbr: "KonTraG",
    definition:
      "Deutsches Gesetz zum Risikomanagement in Unternehmen; das Kompendium nennt es als Beispiel für Rechtsvorschriften, die bei der Informationssicherheit zu beachten sind.",
    source: { doc: "kompendium", section: "G 0.29 Verstoß gegen Gesetze oder Regelungen" },
  },
  {
    term: "Grundwerte der Informationssicherheit",
    definition:
      "Vertraulichkeit, Verfügbarkeit und Integrität; weitere können ergänzend betrachtet werden.",
    source: G,
  },
  {
    term: "Hochverfügbarkeit (HV)",
    abbr: "HV",
    definition:
      "Dienste bleiben auch beim Ausfall einzelner Komponenten nutzbar. Das Curriculum nennt den HV-Benchmark neben IT-Grundschutz.",
    source: { doc: "curriculum", page: 3 },
  },
  {
    term: "Industrial Control System (ICS)",
    abbr: "ICS",
    definition:
      "Oberbegriff für Automatisierungslösungen zur Steuerung technischer Prozesse, z. B. industrielle Steuerungssysteme in Produktion und Fertigung.",
    source: G,
  },
  {
    term: "Industrielle IT (IND)",
    abbr: "IND",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für industrielle IT, z. B. Prozessleit- und Automatisierungstechnik, ICS-Komponenten und SPS.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Information Security Forum (ISF)",
    abbr: "ISF",
    definition:
      "Unabhängige, weltweit tätige Organisation für Informationssicherheit; veröffentlicht den Standard of Good Practice (SoGP).",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Information Systems Audit and Control Association (ISACA)",
    abbr: "ISACA",
    definition: "Internationaler Verband für IT-Revision und IT-Governance; Herausgeber von COBIT.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 13 },
  },
  {
    term: "Information Technology Infrastructure Library (ITIL)",
    abbr: "ITIL",
    definition:
      "Sammlung von Best Practices für das IT-Service-Management aus Sicht des IT-Dienstleisters; entwickelt vom britischen OGC.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 13 },
  },
  {
    term: "Informationssicherheit (IS)",
    abbr: "IS",
    definition:
      "Kürzel in Zusammensetzungen wie IS-Revision (Informationssicherheitsrevision) oder IS-Management-Team.",
    source: G,
  },
  {
    term: "Informationssicherheitsbeauftragte (ISB)",
    abbr: "ISB",
    definition:
      "Für die operative Erfüllung der Aufgabe Informationssicherheit zuständig; idealerweise als Stabsstelle eingerichtet.",
    source: G,
  },
  {
    term: "Informationstechnik (IT)",
    abbr: "IT",
    definition:
      "Alle technischen Mittel, die der Verarbeitung oder Übertragung von Informationen dienen.",
    source: { doc: "basis", section: "Anhang", page: 87 },
  },
  {
    term: "Informationsverbund",
    definition:
      "Gesamtheit infrastruktureller, organisatorischer, personeller und technischer Objekte, die der Aufgabenerfüllung in einem bestimmten Anwendungsbereich dienen.",
    source: G,
  },
  {
    term: "Infrastruktur (INF)",
    abbr: "INF",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für baulich-technische Gegebenheiten wie Gebäude, Räume und Verkabelung.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Integrität",
    definition:
      "Sicherstellung der Korrektheit (Unversehrtheit) von Daten und der korrekten Funktionsweise von Systemen.",
    source: G,
  },
  {
    term: "International Electrotechnical Commission (IEC)",
    abbr: "IEC",
    definition:
      "Internationale Normungsorganisation für Elektrotechnik; gibt mit der ISO die Normenreihe ISO/IEC 2700x heraus.",
    source: { doc: "200-1", section: "Kap. 2.1.1 ISO-Normen zur Informationssicherheit", page: 9 },
  },
  {
    term: "International Organization for Standardization (ISO)",
    abbr: "ISO",
    definition:
      "Internationale Normungsorganisation; gibt mit der IEC die Normenreihe ISO/IEC 2700x zum Informationssicherheitsmanagement heraus, darunter die zertifizierbare ISO/IEC 27001.",
    source: { doc: "200-1", section: "Kap. 2.1.1 ISO-Normen zur Informationssicherheit", page: 9 },
  },
  {
    term: "Internet of Things (IoT)",
    abbr: "IoT",
    definition:
      "Geräte mit Netzanbindung und eigener Rechenfunktion außerhalb der klassischen IT, z. B. Kameras, Sensoren oder smarte Gebäudetechnik.",
    source: { doc: "kompendium", section: "SYS.4.4 Allgemeines IoT-Gerät" },
  },
  {
    term: "IT-Grundschutz-Check",
    definition:
      "Überprüfung, ob die nach IT-Grundschutz empfohlenen Anforderungen bereits erfüllt sind (Soll-Ist-Vergleich).",
    source: G,
  },
  {
    term: "IT-Systeme (SYS)",
    abbr: "SYS",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für einzelne IT-Systeme, z. B. Server, Clients, Mobilgeräte, Drucker und TK-Anlagen.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "JavaScript Object Notation (JSON)",
    abbr: "JSON",
    definition:
      "Textbasiertes Datenformat; Grundlage des digitalen Regelwerks, mit dem das BSI den IT-Grundschutz neu aufbaut. Praxis 2026, nicht prüfungsrelevant.",
    source: {
      label: "BSI: IT-Grundschutz",
      url: "https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html",
      date: "2026",
    },
  },
  {
    term: "Kern-Absicherung",
    definition:
      "Vorgehensweise, bei der zunächst besonders gefährdete Geschäftsprozesse und Assets (Kronjuwelen) abgesichert werden.",
    source: G,
  },
  {
    term: "Konzepte und Vorgehensweisen (CON)",
    abbr: "CON",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für Konzepte und Vorgehensweisen, z. B. Kryptokonzept, Datensicherung, Datenschutz und Geheimschutz VS-NfD.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Kritische Infrastrukturen (KRITIS)",
    abbr: "KRITIS",
    definition:
      "Institutionen, die eine Versorgungssicherheit garantieren müssen; im KRITIS-Umfeld liegt der Fokus darauf, Risiken für die kritischen Dienstleistungen zu vermeiden oder zu reduzieren.",
    source: { doc: "200-4", section: "Kap. 9.6 Risikobehandlung", page: 209 },
  },
  {
    term: "Kronjuwelen",
    definition:
      "Assets, deren Diebstahl, Zerstörung oder Kompromittierung einen existenzbedrohenden Schaden bedeuten würde.",
    source: G,
  },
  {
    term: "Kumulationseffekt",
    definition:
      "Der Schutzbedarf eines Objekts erhöht sich, weil sich mehrere (kleinere) Schäden zu einem höheren Gesamtschaden summieren.",
    source: G,
  },
  {
    term: "Leitfaden für ISO-Managementsystemnormen (Annex SL)",
    abbr: "Annex SL",
    definition:
      "ISO-Vorgabe für die Entwicklung und Überarbeitung von Normen für Managementsysteme; sorgt für eine einheitliche Grundstruktur, z. B. in ISO/IEC 27001.",
    source: { doc: "200-1", section: "Kap. 2.1.1 ISO-Normen zur Informationssicherheit", page: 9 },
  },
  {
    term: "Leitlinie zur Informationssicherheit",
    definition:
      "Zentrales Dokument, das Zwecke, Mittel und Strukturen, Sicherheitsziele und Strategie der Informationssicherheit beschreibt.",
    source: G,
  },
  {
    term: "Local Area Network (LAN)",
    abbr: "LAN",
    definition: "Lokales Netz innerhalb eines Gebäudes oder Standorts.",
    source: { doc: "kompendium", section: "NET.1.1 Netzarchitektur und -design" },
  },
  {
    term: "Managementsystem für Informationssicherheit (ISMS)",
    abbr: "ISMS",
    definition:
      "Regeln, Verfahren und Strukturen, mit denen eine Institution Informationssicherheit dauerhaft steuert und verbessert. Im Kompendium auch die Schicht mit dem Baustein Sicherheitsmanagement.",
    source: { doc: "kompendium", section: "ISMS.1 Sicherheitsmanagement, Kap. 1.2" },
  },
  {
    term: "Maximal tolerierbare Ausfallzeit (MTA)",
    abbr: "MTA",
    definition:
      "Deutsche Bezeichnung der MTPD: wie lange ein Geschäftsprozess maximal ausfallen darf.",
    source: { doc: "200-4", section: "Kap. 7 Business-Impact-Analyse", page: 159 },
  },
  {
    term: "Maximum Tolerable Period of Disruption (MTPD)",
    abbr: "MTPD",
    definition:
      "Maximal tolerierbare Ausfallzeit (deutsch MTA): wie lange ein Geschäftsprozess maximal ausfallen darf, bevor nicht tolerierbare Auswirkungen auftreten.",
    source: { doc: "200-4", section: "Kap. 7", page: 159 },
  },
  {
    term: "Maximumprinzip",
    definition:
      "Der Schaden bzw. die Summe der Schäden mit den schwerwiegendsten Auswirkungen bestimmt den Schutzbedarf.",
    source: G,
  },
  {
    term: "Minimum Business Continuity Objective (MBCO)",
    abbr: "MBCO",
    definition:
      "Notbetriebsniveau: legt fest, wie leistungsfähig der Notbetrieb sein soll, um einen sinnvollen Geschäftsbetrieb aufrechtzuerhalten.",
    source: { doc: "200-4", section: "Kap. 7 Business-Impact-Analyse", page: 160 },
  },
  {
    term: "Modellierung",
    definition:
      "Nachbildung des Informationsverbunds mit den Bausteinen des IT-Grundschutz-Kompendiums.",
    source: G,
  },
  {
    term: "National Institute of Standards and Technology (NIST)",
    abbr: "NIST",
    definition:
      "US-amerikanische Bundesbehörde, die u. a. Standards zur Informationssicherheit entwickelt, z. B. die Reihe NIST SP 800.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Netz- und Informationssicherheit (NIS)",
    abbr: "NIS",
    definition:
      "Kürzel der EU-Richtlinie zur Netz- und Informationssicherheit; mit der Umsetzung der NIS-2-Richtlinie unterliegen deutlich mehr Unternehmen gesetzlichen Pflichten. Praxis 2026, nicht prüfungsrelevant.",
    source: {
      label: "BSI: NIS-2-regulierte Unternehmen",
      url: "https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/nis-2-regulierte-unternehmen_node.html",
      date: "2026",
    },
  },
  {
    term: "Netze und Kommunikation (NET)",
    abbr: "NET",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für Vernetzungsaspekte, z. B. Netzmanagement, Firewall und WLAN-Betrieb.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Netzplan",
    definition: "Graphische Übersicht über die Komponenten eines Netzes und ihre Verbindungen.",
    source: G,
  },
  {
    term: "Nichtabstreitbarkeit",
    definition:
      "Versand und Empfang von Nachrichten können gegenüber Dritten nicht nachträglich bestritten werden.",
    source: G,
  },
  {
    term: "Notfall",
    definition:
      "Unterbrechung des Geschäftsbetriebs, die mindestens einen zeitkritischen Geschäftsprozess betrifft, der nicht im Normalbetrieb innerhalb der maximal tolerierbaren Ausfallzeit wiederhergestellt werden kann.",
    source: { doc: "200-4", section: "Kap. 2.1", page: 20 },
  },
  {
    term: "Office of Government Commerce (OGC)",
    abbr: "OGC",
    definition: "Britische Regierungsbehörde, die die ITIL entwickelt hat.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 13 },
  },
  {
    term: "Operational Technology (OT)",
    abbr: "OT",
    definition:
      "Hard- und Software, die physische Geräte, Prozesse und Ereignisse in der Institution überwacht und steuert (Prozessleit- und Automatisierungstechnik), im Unterschied zur Office-IT.",
    source: {
      doc: "kompendium",
      section: "IND.1 Prozessleit- und Automatisierungstechnik, Kap. 1.1",
    },
  },
  {
    term: "Organisation und Personal (ORP)",
    abbr: "ORP",
    definition:
      "Schicht des IT-Grundschutz-Kompendiums für organisatorische und personelle Sicherheitsaspekte, z. B. Personal, Sensibilisierung oder Compliance Management.",
    source: { doc: "kompendium", section: "Schichtenmodell und Modellierung" },
  },
  {
    term: "Payment Card Industry (PCI)",
    abbr: "PCI",
    definition:
      "Kreditkartenbranche; das PCI Security Standards Council der führenden Kreditkartenorganisationen gibt den PCI DSS heraus.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Payment Card Industry Data Security Standard (PCI DSS)",
    abbr: "PCI DSS",
    definition:
      "Sicherheitsstandard eines Konsortiums führender Kreditkartenorganisationen für Händler und Dienstleister, die Kreditkartendaten verarbeiten.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Personal Computer (PC)",
    abbr: "PC",
    definition: "Arbeitsplatzrechner; im IT-Grundschutz als Client modelliert.",
    source: { doc: "kompendium", section: "SYS.2.1 Allgemeiner Client" },
  },
  {
    term: "Plan-Do-Check-Act (PDCA)",
    abbr: "PDCA",
    definition:
      "Lebenszyklusmodell nach Deming mit den Phasen Planen, Umsetzen, Überprüfen und Verbessern; Grundlage des kontinuierlichen Sicherheitsprozesses.",
    source: {
      doc: "200-1",
      section: "Kap. 3.2 Prozessbeschreibung und Lebenszyklus-Modell",
      page: 18,
    },
  },
  {
    term: "Recovery Point Objective (RPO)",
    abbr: "RPO",
    definition:
      "Maximal zulässiger Datenverlust: wie alt verfügbare Daten maximal sein dürfen, um im Notbetrieb sinnvoll arbeiten zu können.",
    source: { doc: "200-4", section: "Kap. 7", page: 159 },
  },
  {
    term: "Recovery Time Objective (RTO)",
    abbr: "RTO",
    definition:
      "Geforderte Wiederanlaufzeit (deutsch WAZ): Zeitraum vom Ausrufen des Notfalls bis zur geforderten Inbetriebnahme der BC-Lösung; muss kürzer als die MTPD sein.",
    source: { doc: "200-4", section: "Kap. 7", page: 159 },
  },
  {
    term: "Request for Comments (RFC)",
    abbr: "RFC",
    definition:
      "Dokumentreihe der Internet-Standardisierung; RFC 2119 legt die Bedeutung von Modalverben fest, auf die sich die Modalverben im Kompendium stützen.",
    source: { doc: "kompendium", section: "Modalverben" },
  },
  {
    term: "Risiko",
    definition:
      "Häufig definiert als Kombination aus Häufigkeit und Ausmaß eines Schadens; enthält bereits eine Bewertung.",
    source: G,
  },
  {
    term: "Risikoanalyse",
    definition:
      "Im IT-Grundschutz der komplette Prozess, Risiken zu beurteilen (identifizieren, einschätzen, bewerten) und zu behandeln.",
    source: G,
  },
  {
    term: "Schutzbedarf",
    definition:
      "Welcher Schutz für Geschäftsprozesse, Informationen und Informationstechnik ausreichend und angemessen ist (normal, hoch, sehr hoch).",
    source: G,
  },
  {
    term: "Schwachstelle",
    definition: "Sicherheitsrelevanter Fehler eines IT-Systems oder einer Institution.",
    source: G,
  },
  {
    term: "Sicherheitsanforderung",
    definition:
      "Beschreibt, was getan werden muss, um ein Sicherheitsniveau zu erreichen; unterschieden in Basis-, Standard- und Anforderungen bei erhöhtem Schutzbedarf.",
    source: G,
  },
  {
    term: "Sicherheitskonzept",
    definition:
      "Zentrales Dokument im Sicherheitsprozess; jede konkrete Sicherheitsmaßnahme muss sich darauf zurückführen lassen.",
    source: G,
  },
  {
    term: "Sicherheitsüberprüfungsgesetz (SÜG)",
    abbr: "SÜG",
    definition:
      "Rechtsgrundlage des staatlichen Geheimschutzes des Bundes; regelt die Sicherheitsüberprüfung von Personen, die mit Verschlusssachen umgehen.",
    source: { doc: "kompendium", section: "CON.11.1 Geheimschutz VS-NfD, Kap. 1.1" },
  },
  {
    term: "Special Publication (SP)",
    abbr: "SP",
    definition:
      "Dokumentreihe des NIST; in der Reihe SP 800 erscheinen Dokumente zu einzelnen Themen der Informationssicherheit.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Speicherprogrammierbare Steuerung (SPS)",
    abbr: "SPS",
    definition:
      "Programmierbares Steuergerät, das Maschinen und Anlagen in der Produktion steuert.",
    source: { doc: "kompendium", section: "IND.2.2 Speicherprogrammierbare Steuerung (SPS)" },
  },
  {
    term: "Standard-Absicherung",
    definition:
      "Umfassende und tiefgehende Absicherung; entspricht im Wesentlichen der klassischen IT-Grundschutz-Vorgehensweise.",
    source: G,
  },
  {
    term: "Structured Query Language (SQL)",
    abbr: "SQL",
    definition:
      "Abfragesprache für Datenbanken; bei einer SQL-Injection schleusen Angreifende über Eingaben eigene Befehle in Datenbankabfragen ein.",
    source: { doc: "kompendium", section: "CON.10 Entwicklung von Webanwendungen" },
  },
  {
    term: "Strukturanalyse",
    definition:
      "Erfassung von Geschäftsprozessen, Anwendungen, IT-Systemen, Netzen, Räumen und Verbindungen des Informationsverbunds.",
    source: G,
  },
  {
    term: "Telekommunikation (TK)",
    abbr: "TK",
    definition: "Kürzel z. B. in TK-Anlagen, den Telefonanlagen einer Institution.",
    source: { doc: "kompendium", section: "NET.4.1 TK-Anlagen" },
  },
  {
    term: "Traffic Light Protocol (TLP)",
    abbr: "TLP",
    definition:
      "Ampelschema, das festlegt, an wen Informationen weitergegeben werden dürfen; bei IT-Grundschutz-Profilen eine mögliche Einstufung der Vertraulichkeit.",
    source: { doc: "profil", section: "Kap. 2 Struktur von IT-Grundschutz-Profilen", page: 8 },
  },
  {
    term: "United States (US)",
    abbr: "US",
    definition: "Vereinigte Staaten von Amerika, z. B. die US-Bundesbehörde NIST.",
    source: { doc: "200-1", section: "Kap. 2.1.3 Weitere Sicherheitsstandards", page: 14 },
  },
  {
    term: "Universal Serial Bus (USB)",
    abbr: "USB",
    definition: "Standardschnittstelle für Peripheriegeräte und Wechseldatenträger wie USB-Sticks.",
    source: { doc: "kompendium", section: "SYS.4.5 Wechseldatenträger" },
  },
  {
    term: "Verbindlichkeit",
    definition: "Fasst die Sicherheitsziele Authentizität und Nichtabstreitbarkeit zusammen.",
    source: G,
  },
  {
    term: "Verfügbarkeit",
    definition:
      "Dienstleistungen, Funktionen, Anwendungen oder Informationen können stets wie vorgesehen genutzt werden.",
    source: G,
  },
  {
    term: "Verschlusssache – Nur für den Dienstgebrauch (VS-NfD)",
    abbr: "VS-NfD",
    definition:
      "Geheimhaltungsgrad für Verschlusssachen; der Baustein CON.11.1 beschreibt die Anforderungen an ihren Schutz.",
    source: { doc: "kompendium", section: "CON.11.1 Geheimschutz VS-NfD, Kap. 1.1" },
  },
  {
    term: "Verschlusssache (VS)",
    abbr: "VS",
    definition:
      "Im öffentlichen Interesse geheimhaltungsbedürftige Information; IT, die Verschlusssachen verarbeitet, heißt VS-IT.",
    source: { doc: "kompendium", section: "CON.11.1 Geheimschutz VS-NfD, Kap. 1.1" },
  },
  {
    term: "Verschlusssachenanweisung (VSA)",
    abbr: "VSA",
    definition:
      "Allgemeine Verwaltungsvorschrift zum materiellen Geheimschutz des Bundes; regelt den Umgang mit Verschlusssachen in Bundesbehörden.",
    source: { doc: "kompendium", section: "CON.11.1 Geheimschutz VS-NfD, Kap. 1.1" },
  },
  {
    term: "Verteilungseffekt",
    definition:
      "Relativiert den Schutzbedarf, wenn auf einem Objekt nur unwesentliche Teile einer hochschutzbedürftigen Anwendung laufen.",
    source: G,
  },
  {
    term: "Vertraulichkeit",
    definition: "Schutz vor unbefugter Preisgabe von Informationen.",
    source: G,
  },
  {
    term: "Virtual Local Area Network (VLAN)",
    abbr: "VLAN",
    definition: "Logisch getrenntes Netz auf einer gemeinsamen physischen Netzinfrastruktur.",
    source: { doc: "kompendium", section: "NET.1.1 Netzarchitektur und -design" },
  },
  {
    term: "Virtual Private Network (VPN)",
    abbr: "VPN",
    definition: "Verschlüsselte, virtuelle Verbindung über ein unsicheres Netz wie das Internet.",
    source: { doc: "kompendium", section: "NET.3.3 VPN" },
  },
  {
    term: "Virtuelle Maschine (VM)",
    abbr: "VM",
    definition:
      "Durch Virtualisierung nachgebildeter Rechner; mehrere VMs teilen sich einen physischen Host.",
    source: { doc: "kompendium", section: "SYS.1.5 Virtualisierung" },
  },
  {
    term: "Wireless Local Area Network (WLAN)",
    abbr: "WLAN",
    definition: "Lokales Funknetz.",
    source: { doc: "kompendium", section: "NET.2.1 WLAN-Betrieb" },
  },
  {
    term: "Zertifizierungsverordnung (ZVO)",
    abbr: "ZVO",
    definition:
      "BSI-Zertifizierungs- und -Anerkennungsverordnung; mit dem BSIG rechtliche Grundlage der ISO 27001-Zertifizierung auf Basis von IT-Grundschutz.",
    source: { doc: "zert", section: "Vorwort", page: 3 },
  },
];
