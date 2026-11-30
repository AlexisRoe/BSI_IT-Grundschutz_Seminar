# Changelog

Alle nennenswerten Änderungen an diesem Projekt. Das Format folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionen [Semantic Versioning](https://semver.org/lang/de/). Ausführliche Release-Notizen stehen bei den [GitHub Releases](https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/releases).

## [1.10.0] – 2026-11-30

### Geändert
- Die Reihenfolge der Antwortoptionen wird gemischt. Bisher stand die richtige Aussage fast immer an erster Stelle (Option A in 188 von 190 Prüfungsfragen). In der Prüfungssimulation bleibt die Reihenfolge je Simulation fest, auch nach einem Neuladen und in der Auswertung. Kontrollfragen, Training und Karteikarten mischen bei jedem Durchgang neu (ADR 0024).
- Prüfungsfragen: 22 Fragen haben jetzt **keine** richtige Aussage, 13 Fragen vier richtige Aussagen. Beide Fälle erlauben die Prüfungsbedingungen (§ 4); bisher kam „keine Aussage richtig“ nie vor. Eine Kontrollfrage in Themenfeld 3 führt den Fall ein.
- Themenfeld 1: BSIG-Paragrafen sind als alte Fassung gekennzeichnet. Ein Hinweis nennt die Nummern seit dem NIS-2-Umsetzungsgesetz (06.12.2025): § 44 Mindeststandards, § 30 Risikomanagement, § 31 kritische Anlagen, § 32 Meldepflichten, § 33 Registrierung. Quelle: gesetze-im-internet.de, als Praxis-Kasten (nicht prüfungsrelevant).
- Dokumentation: `docs/content-review.md` hält das Prüfungsreife-Review mit allen genutzten Quellen fest; `docs/curriculum-coverage.md` ist auf 193 Pool-Fragen aktualisiert.

### Hinzugefügt
- Themenfeld 11: drei Prüfungsfragen zu Erst-, Zweit- und Drittparteien-Audits, zu Audit und Revision (Baustein DER.3.1) und zum Modell von Akkreditierung und Zertifizierung (ISO/IEC 27006, 17021).

## [1.9.1] – 2026-11-30

### Geändert
- Interne Aufräumarbeiten ohne sichtbare Änderung: Routen-Pfade, Seitenleisten-Reihenfolge und die gespeicherten Fortschrittsfelder sind jeweils nur noch an einer Stelle definiert. Mehrfachauswahlen in der Prüfung werden numerisch sortiert.
- Entwicklung: `npm run build` prüft die Typen nicht mehr doppelt (das übernehmen `npm run check` und die PR-CI). Die Build-Info nimmt den Commit auf Cloudflare Workers Builds aus `WORKERS_CI_COMMIT_SHA`. `verify:citations` meldet ein fehlendes Ghostscript verständlich. `.gitignore` ist auf die tatsächlich genutzten Einträge gekürzt.

## [1.9.0] – 2026-11-30

### Hinzugefügt
- Karteikarten mit verteilter Wiederholung (FSRS-4.5, Lernkonzept nach [rekadeck](https://github.com/Rekalyptus/rekadeck)). Jede Karte kommt kurz vor dem Vergessen wieder. Nach dem Aufdecken bewerten Sie mit „Nochmal“, „Schwer“, „Gut“ oder „Einfach“ (Tasten 1–4); jede Schaltfläche zeigt den nächsten Termin. „Nochmal“ bringt die Karte nach fünf weiteren Karten zurück. U macht die letzte Bewertung rückgängig, S überspringt eine Karte (ADR 0023).
- Stapel aus dem IT-Grundschutz-Kompendium 2023: Schichtenmodell und Bearbeitungsreihenfolge R1–R3, Aufbau der Bausteine und Modalverben, alle 111 Bausteine (Kürzel → Titel) und alle 47 elementaren Gefährdungen. Jede Karte nennt ihre Quelle mit einem wörtlichen Zitat, das `npm run verify:citations` prüft.
- Die Prüfungsfragen und die Glossarbegriffe gibt es auch als Stapel. Prüfungsfragen werden automatisch bewertet: alle Aussagen richtig ergibt „Gut“, sonst „Nochmal“.
- Startseite: Kachel „N Karten fällig“. Einstellungen: „Neue Karten pro Tag“ (10, 20, 30 oder 50; Standard 20).

### Geändert
- Der Fortschritt hat jetzt das Schema 2 mit dem Lernstand der Karteikarten. Bestehender Fortschritt wird übernommen, und Exportdateien der Version 1 lassen sich weiter importieren.

## [1.8.1] – 2026-11-28

### Entfernt
- Der GitHub-Actions-Workflow „Deploy“ entfällt. Er war seit dem 23.11. deaktiviert und konnte ohne `CLOUDFLARE_API_TOKEN` nie ausliefern; `main` wird über Cloudflare Workers Builds ausgeliefert (ADR 0022). Für Nutzer ändert sich nichts.

## [1.8.0] – 2026-11-28

### Hinzugefügt
- Seitenleiste: „Kurs“ ist jetzt ein Baum mit allen Themenfeldern (1. … 15.) und Lektionen (1.1, 1.2 …). Von dort springt man direkt in eine Lektion. In einer Lektion ist ihr Themenfeld aufgeklappt und die Lektion hervorgehoben; sonst ist der Baum zugeklappt und lässt sich von Hand öffnen. Auch der aktuelle Bereich (Start, Labore, Glossar …) ist hervorgehoben (ADR 0021).
- Einstellungen → Navigation: „Seitenleiste beim Start öffnen“ (Standard: an) und „Seitenleiste beim Öffnen einer Lektion anzeigen“ (Standard: aus). Die Einstellungen gehören nicht zum Fortschritt und bleiben bei Export, Import und Zurücksetzen unverändert.

### Geändert
- Die Brotkrümelnavigation steht jetzt im Seitenkopf unter dem Titel und bleibt beim Scrollen sichtbar, auf allen Seiten statt nur in Lektionen, z. B. „Start / Kurs / 2.3 Weitere Standards, VSA und integrierte Managementsysteme“. Das Themenfeld steckt in der Lektionsnummer und wird nicht mehr eigens genannt. In der Lektion selbst entfällt sie.
- Auf kleinen Bildschirmen schließt sich die Seitenleiste nach jeder Auswahl.
- e-ink-ui-lib 1.7.0 (`Navigation.Item` mit `open`/`defaultOpen` und `current`, `Navigation` mit `withSubmenuDividers`). Der Kursbaum in der Seitenleiste kommt ohne Trennlinien zwischen Themenfeldern und Lektionen aus.

## [1.7.1] – 2026-11-28

### Geändert
- e-ink-ui-lib 1.6.1: Zeilenabstand im Text und die enge Wellenlinie unter Abkürzungen kommen jetzt aus der Bibliothek; die eigenen CSS-Anpassungen dafür entfallen. Die Darstellung bleibt gleich.

## [1.7.0] – 2026-11-28

### Hinzugefügt
- Abkürzungen in den Lektionen sind beim ersten Vorkommen pro Lektion eng wellenförmig unterstrichen. Antippen öffnet einen Tooltip mit Langform und kurzer Erklärung; Antippen außerhalb, auf den Text oder auf das X schließt ihn. Kontrollfragen, Prüfungssimulation und Labore bleiben ohne Tooltips (ADR 0020).
- Glossar: 64 neue Einträge für alle Abkürzungen aus den Lektionen (z. B. ISMS, ICS, OT, PDCA, BSIG, ITIL, die Schichten ISMS/ORP/CON/OPS/DER/APP/SYS/IND/NET/INF), jeweils mit Quelle. Die Suche findet Abkürzung und Langform.
- Ein Test stellt sicher, dass jede Abkürzung in einer Lektion im Glossar steht.

### Geändert
- Glossar: Mehr Abstand zwischen den Einträgen.
- Lektionen: Etwas mehr Zeilenabstand im Text.
- Glossar: Abkürzungen stehen einheitlich als „Langform (ABK)“, z. B. „Recovery Time Objective (RTO)“ statt „RTO (geforderte Wiederanlaufzeit)“.
- e-ink-ui-lib 1.6.0 (neue Komponente `Tooltip`).

## [1.6.1] – 2026-11-28

### Behoben
- Lektion 3.2: Die drei Grundregeln im Merke-Kasten „Drei Grundregeln für Rollen“ stehen jetzt als nummerierte Liste untereinander statt in einer Zeile.
- Merke- und Hinweis-Kästen: Der Text ist jetzt schwarz statt grau und damit besser lesbar.

## [1.6.0] – 2026-11-24

### Hinzugefügt
Lücken, die ein Abgleich mit dem Online-Kurs IT-Grundschutz des BSI gezeigt hat. Alle Inhalte sind neu formuliert und auf die BSI-Standards bzw. das Kompendium gestützt; aus dem Online-Kurs wurde nichts übernommen.
- Themenfeld 3: Komponenten eines ISMS nach BSI-Standard 200-1 (Managementprinzipien, Ressourcen, Mitarbeiter, Sicherheitsprozess).
- Themenfeld 3: Klassifikation von Informationen nach BSI-Standard 200-2, Kap. 5.1 (Klassifikationsschema, typische Stufen, Kennzeichnung, Rollen).
- Themenfeld 3: Vorbildfunktion der Leitungsebene (200-1, Kap. 4.1; ISMS.1.A1).
- Themenfeld 6: Schutzbedarfsfeststellung für ICS-Systeme gemeinsam mit den Verantwortlichen der Anlagen (200-2, Kap. 8.2.5).
- Labor „Strukturanalyse und Schutzbedarfsfeststellung“: neue Aufgabe zu kritischen Kommunikationsverbindungen (200-2, Kap. 8.2.8).
- Themenfeld 9: Beispiele für Maßnahmen, die ohne Akzeptanz scheitern, und die Prüfung der Akzeptanz durch den ISB (200-2, Kap. 9.5 und 10.1.3).
- Themenfeld 10: Begriff und Vorgehen der IS-Revision (200-2, Kap. 10.1.3).
- 5 neue Kontrollfragen (jetzt 121) und 6 neue Prüfungsfragen (jetzt 190), alle mit wörtlichem Quellenzitat.
- README: Abschnitt „Weiterführende Literatur“ mit einem Buch zu IT-Grundschutz++ (keine Kursquelle, ADR 0014).

## [1.5.1] – 2026-11-24

### Hinzugefügt
- README und `RESSOURCES.md` verlinken den kostenlosen Online-Kurs IT-Grundschutz des BSI als ergänzendes Lernangebot. Er wird nur verlinkt, nicht übernommen (Nutzungsbedingungen des BSI, Stand 2018).

### Geändert
- README erwähnt den lokalen Ordner `resources/` nicht mehr; die Architekturgrafik zeigt, dass Quellenzitate manuell statt per CI geprüft werden.

## [1.5.0] – 2026-11-24

### Geändert
- BSI-Dokumente (PDF und extrahierter Text) sind aus urheberrechtlichen Gründen nicht mehr im Repository; `resources/` ist git-ignoriert, `RESSOURCES.md` liegt im Wurzelverzeichnis (ADR 0019). Die frühere Git-Historie enthält sie weiterhin.
- Die Prüfung der Quellenzitate ist kein Teil von CI mehr, sondern läuft manuell mit `npm run verify:citations` (lädt die Dokumente, extrahiert den Text, führt den Test aus; Ghostscript nötig).

## [1.4.0] – 2026-11-24

### Hinzugefügt
- Lektionen enden mit der Schaltfläche „Nach oben“, die an den Seitenanfang springt.

### Geändert
- Aktualisierung auf `e-ink-ui-lib` 1.5.0. Die App nutzt nun die dort aufgenommenen Bausteine statt eigener Kopien: `EinkProvider`, `RichText`, `OrderList`, `Skeleton.Group`, `Alert` mit Aktionsbereich, `Checkbox` mit Ergebnis-Anzeige, `Table` mit Zeilenumbruch und Spaltenbreite, `Button` mit linker Ausrichtung, `useNow`, Hash-Router-Grundfunktionen, `useDownload` sowie `shuffle`, `move` und `scramble`. Testhilfen kommen aus `e-ink-ui-lib/testing`.
- Die Schriften liefert die Bibliothek nun selbst als Dateien aus; das Build-Plugin zum Auslagern entfällt (ADR 0010 ersetzt).
- Fehlgeschlagene Importe zeigen eine deutsche Meldung statt der englischen Standardmeldung.
- In der Ordnungsaufgabe bleiben die Pfeil-Schaltflächen nach dem Auswerten sichtbar, sind aber deaktiviert.
- Einstellungen: „Über diese App“ ist nun eine Überschrift über der Karte, die Schaltfläche „Nach Update suchen“ steht unter der Karte.
- Karten auf Start und Laborseite: zwischen Text und Aktionsschaltfläche steht nun ein Abstand von 1 rem (`Space`).
- Begriffsdefinitionen in den Lektionen stehen unter einer Überschrift (Ebene 4) statt unter einem winzigen Etikett. Dasselbe gilt für das Glossar (Begriff als Überschrift, Definition und Quelle als Text; die Definitionen wurden dort zuvor nicht angezeigt) und die Build-Informationen in den Einstellungen („Version: …“).
- Tabellenzeilen (Fortschritt, Prüfungsergebnis, Lektionen) lassen sich nicht mehr anklicken und werden nicht mehr hervorgehoben.
- Startseite: Abstand zwischen Fortschrittsbalken und Karte; Kurs, Labore, Training und Prüfungssimulation haben je eine Überschrift, eine Beschreibung und eine Schaltfläche, angeordnet in einem 2×2-Raster.
- Kursübersicht: Das Themenfeld mit der ersten unerledigten Lektion ist beim Öffnen automatisch aufgeklappt (von oben beginnend); der Inhalt der Themenfelder hat mehr Innenabstand.
- Einstellungen: Reihenfolge „Über diese App“, „Sichern“, „Zurücksetzen“, mit größerem Abstand zwischen den Abschnitten. „Fortschritt exportieren“ ist nun eine Umriss-Schaltfläche, „Gesamten Fortschritt löschen“ die primäre (gefüllte). Der Import hat statt eines Feldlabels eine Überschrift („Fortschritt importieren“) auf Ebene 2.
- Callout-Texte zeigen Hervorhebungen (`**…**`) nun an, statt die Markierung zu entfernen.

### Behoben
- Beim Wechsel zur vorherigen oder nächsten Lektion blieb die Ansicht am Seitenende stehen; sie springt nun nach oben (Korrektur in `e-ink-ui-lib` 1.5.0: `navigate` setzte den Scrollbereich der Seite nicht zurück). Das doppelte `<main>`-Element der App ist entfernt.
- Der Hinweis „Eine neue Version ist verfügbar“ blieb auch nach „Neu laden“ bestehen. Ursache: Der Service Worker konnte seine Laufzeitbibliothek wegen der Trusted-Types-Richtlinie (CSP) nicht laden und beantwortete die Aktivierungsanfrage nicht; auch Zwischenspeicher und Offline-Betrieb waren dadurch betroffen. Die Laufzeitbibliothek ist jetzt in `sw.js` eingebettet (ADR 0018).

### Entfernt
- Eigene CSS-Regeln für Tabellen, Listenmarker, Antwortzeilen, Update-Hinweis und linksbündige Schaltflächen.

## [1.3.3] – 2026-11-24

### Hinzugefügt
- `CHANGELOG.md`, abgeleitet aus den bisherigen Release-Notizen.

## [1.3.2] – 2026-11-24

### Geändert
- Die Fragenübersicht der Prüfungssimulation nutzt das Raster (`Grid`) der UI-Bibliothek, Fragekarten, Quellenlisten und Ladeanzeige das `Flex`-Layout. Eigene CSS-Hilfsklassen entfallen; der Abstand zwischen den Fragen-Schaltflächen ist minimal kleiner (8 statt 10 px) (#10).

### Hinzugefügt
- `docs/ui-lib-findings.md`: Übersicht zu Eigenbauten, Workarounds und Verbesserungsvorschlägen für `e-ink-ui-lib` (#10).

## [1.3.1] – 2026-11-24

### Hinzugefügt
- Update-Suche in den Einstellungen: „Nach Update suchen“ prüft auf eine neuere Version, „Update installieren und neu laden“ installiert sie sofort. Veraltete Cache-Einträge werden entfernt, der Lernfortschritt bleibt unberührt (#9).

### Geändert
- Beim Seitenwechsel springt die Ansicht wieder nach oben (#9).

### Behoben
- Aufzählungspunkte und Nummern stehen auf Höhe der ersten Textzeile statt mittig neben dem Text (#9).

## [1.1.2] – 2026-11-24

### Behoben
- Offline-Start: Die Content Security Policy verlangt Trusted Types für Skripte, wodurch die Registrierung des Service Workers abgelehnt wurde und die App nach der Installation weiter eine Internetverbindung brauchte. Eine Trusted-Types-Richtlinie erlaubt nun ausschließlich `/sw.js`; die CSP bleibt streng (#8).

## [1.1.1] – 2026-11-23

### Geändert
- `e-ink-ui-lib` von 1.2.0 auf 1.3.1 aktualisiert (#3).
- CodeQL-Action von v4.39.3 auf v4.39.4 aktualisiert, weiterhin auf einen Commit-SHA gepinnt (#2).

## [1.1.0] – 2026-11-23

### Hinzugefügt
- Wörtliche Quellenzitate für alle 184 Fragen des Prüfungsfragenpools; ein CI-Test prüft, dass das Zitat auf der angegebenen Seite steht (ADR 0017).
- Regelmäßige Update-Prüfung der installierten App: beim Start, stündlich, bei Rückkehr in den Vordergrund und wenn die Verbindung zurückkehrt. Neue Versionen werden erst nach Bestätigung aktiviert (ADR 0018).
- Extrahierter Text der BSI-Dokumente in `resources/.text/`.
- `docs/content-review.md` mit allen Befunden der inhaltlichen Prüfung.

### Geändert
- 24 Seitenangaben korrigiert; eine Frage verweist jetzt auf BSI-Standard 200-2 statt auf das Kompendium-Glossar.
- 21 Fragen präzisiert, weil Aussage und zitierte Quelle nicht übereinstimmten. Kein Lösungsschlüssel war falsch.

## [1.0.0] – 2026-11-23

Erste Version der Progressive Web App zur Vorbereitung auf die Prüfung zum IT-Grundschutz-Praktiker (deutsch, E-Ink-optimiert, offline nutzbar).

### Hinzugefügt
- Kurs mit 37 Lektionen zu 15 Themenfeldern (Curriculum v1.1) und 116 Kontrollfragen.
- 14 interaktive Labore an einer fiktiven Übungsorganisation.
- Training nach Themenfeld, gemischt oder als Fehlertraining.
- Prüfungssimulation nach den Prüfungsbedingungen v2.2 (50 Fragen, 60 Minuten, bestanden ab 30 Punkten) mit 184 Pool-Fragen.
- Glossar mit 41 Begriffen.
- Fortschrittsanzeige sowie Export, Import und Zurücksetzen des Fortschritts (JSON).
- Hinweise „Praxis 2026“ (NIS-2, digitaler IT-Grundschutz, C5), als nicht prüfungsrelevant gekennzeichnet.

### Bekannte Einschränkungen
- Tabelle 2 der Prüfungsbedingungen ergibt 49 statt 50 Fragen; die 50. wird zufällig gezogen (ADR 0015).
- `npm audit` meldet 4 mittlere Befunde in Build-Werkzeugen, nicht in der ausgelieferten App; bewusst zurückgestellt (ADR 0016).

[1.4.0]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.3.3...v1.4.0
[1.3.3]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.1.2...v1.3.1
[1.1.2]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/AlexisRoe/BSI_IT-Grundschutz_Seminar/releases/tag/v1.0.0
