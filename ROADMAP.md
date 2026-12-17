# ROADMAP — Beyond the Portfolio

> Diese Datei beschreibt den **geplanten** Entwicklungsverlauf.
> Der **tatsächliche** Fortschritt steht in [`PROJECT_PROGRESS.md`](./PROJECT_PROGRESS.md).
> Massgeblich für den echten Codestand ist immer die Git-History.

**Modul:** Web Engineering, BFH Bern (Dozent: Syrian Hadad)
**Gewichtung:** Einzelarbeit 60 % der Modulnote, Moodle-Prüfung 40 %
**Entwicklungsstart:** 22. September 2026
**Abgabe:** Freitag, 18. Dezember 2026

## Abgabetermin: 18. Dezember 2026

Ursprünglich galt der letzte Unterrichtstermin, der 11.12.2026. Die Frist wurde
auf **Freitag, 18.12.2026** verschoben (Stand 12.12.2026, Angabe von Rayan).

Konsequenzen:

- **Feature-Freeze am Mittwoch, 16.12.** Danach nur noch Fehler beheben, testen
  und dokumentieren.
- Die Seite muss **ab Sonntag, 13.12.** im neuen Stand auf GitHub Pages laufen,
  nicht erst am Abgabetag. Erreichbarkeit ist ein K.-o.-Kriterium.
- Verzögerungen werden nicht „hinten aufgeholt". Sie führen sofort zur Streichung
  von Punkten aus der Prioritätenliste am Ende dieses Dokuments.

## Bewertungskriterien (aus der Moduleinführung)

| # | Kriterium | Punkte | Wie die Seite das adressiert |
|---|---|---|---|
| 1 | **Erreichbarkeit** auf GitHub Pages | **K.-o.** | Neuer Stand seit 12.12. live, danach durchgehend erreichbar |
| 2 | Responsivität | 15 | Eigene Layouts für Handy, Tablet und Desktop; getestet von 320 bis 1440 px; keine horizontale Scrollbar |
| 3 | Codequalität & Komplexität | 20 | ES-Module, Inhalte aus JSON, GSAP ScrollTrigger (Pins, Scrub), Three.js mit eigener Physik; die geplante GitHub-API mit Cache ist nicht umgesetzt |
| 4 | Commit-History | 10 | Ab 12.12. nachvollziehbare Commits, aufgeteilt nach Themen |
| 5 | Gestaltung & Funktionalität | 15 | Durchgängiges Designsystem (Tokens, zwei Schriften, ein Akzent), klare Navigation, Animationen mit Ersatz bei reduzierter Bewegung |
| | **Total** | **60** | |

Für die vollen 20 Punkte bei Kriterium 3 nennt die Bewertung explizit:
*„Komplexe API-Integrationen: Datenkombination", „Effiziente Datenverarbeitung: Caching,
Pagination", „Komplexe Third-Party-Integrationen: z. B. D3.js für Diagramme"*.
Three.js erfüllt den dritten Punkt. Für die ersten beiden fehlt eine echte
API-Anbindung; sie war für Montag, 14.12., eingeplant und ist Stand 17.12. nicht
umgesetzt (siehe [`PROJECT_PROGRESS.md`](./PROJECT_PROGRESS.md)).

Für die vollen 10 Punkte bei Kriterium 4 gilt: *„Gleichmässig über die gesamte
Projektdauer verteilt"*. Zwischen Ende September und Dezember gibt es keine
Commits; das lässt sich ehrlich nicht mehr ändern. Seit dem 12.12. wird in kleinen,
thematischen Schritten committet (Commits am 12., 14. und 17.12.). Commits werden
nicht zurückdatiert.

## Projektvision (Stand 12.12.2026)

Eine einseitige Portfolio-Website, deren Aufbau sich an
[moncy.dev](https://www.moncy.dev/) orientiert, aber hell gestaltet ist und
Rayans eigenes Foto statt einer 3D-Figur zeigt:

1. **Hero und Über mich** — Portrait, Name, rollende Schwerpunkte; auf grossen
   Bildschirmen eine gepinnte Bühne, auf der das Foto zur Seite rückt
2. **Was ich mache** — Analysieren und KI
3. **Werdegang** — La Neuveville, Biel, BFH Bern, mit Scroll-Linie
4. **Meine Projekte** — Karten aus `data/projects.json`, am Desktop seitwärts
5. **Techstack** — interaktive 3D-Kugeln (Three.js)
6. **Kontakt**

Die frühere Vision mit drei Funktionen (Lebensreise, D3-Landkarte, KI-Assistent)
ist überholt; siehe „Entscheidungen" in `PROJECT_PROGRESS.md`. Ein Teil davon lebt
weiter: Der Werdegang ersetzt die Lebensreise, die Inhalte kommen weiter aus JSON.

### Inhaltliche Leitlinie: Ehrlichkeit als Stärke

Der Lebenslauf zeigt Schwerpunkte in **Analyse, Konzeption und Datenbanken**
(Requirements Engineering, BPMN/UML, R/SQL, Python, Scrum/ITIL), nicht in
Webentwicklung. Dieses Portfolio ist das erste echte Webentwicklungsprojekt.
Das ist keine Schwäche, sondern Teil der Erzählung.

Es werden keine Projekte, Technologien oder Erfahrungen erfunden. Die Texte für
„Über mich" und die KI-Karte beruhen auf Rayans Antworten auf Fragen von Claude
(17.12.); Claude hat sie formuliert, Rayan hat je eine von zwei Fassungen gewählt.

## Technische Architektur

| Bereich | Entscheidung | Begründung |
|---|---|---|
| Frontend | Vanilla HTML5/CSS3/JS mit ES-Modulen, kein Bundler | GitHub Pages ist statisch; Frameworks bringen laut Bewertung keinen Vorteil |
| Animation | GSAP + ScrollTrigger (CDN) | Pins und an das Scrollen gekoppelte Animationen |
| 3D | Three.js 0.170 (CDN, Import-Map), erst bei Bedarf geladen | Techstack-Kugeln; Third-Party-Integration im Sinne von Kriterium 3 |
| Daten | Statische JSON-Dateien unter `data/` | Neue Projekte und Technologien ohne Codeänderung |
| GitHub-Repos (geplant, nicht umgesetzt) | Abruf im Browser, Cache in `localStorage` mit Ablaufzeit, statische Ersatzdatei (ersetzt am 12.12. den Plan vom 22.09., die Daten per GitHub Action zur Build-Zeit zu cachen) | API-Limit 60 Anfragen/h pro IP; die Seite darf nie leer bleiben |
| Fallbacks | Ohne GSAP, ohne WebGL oder bei reduzierter Bewegung bleibt alles lesbar | Barrierefreiheit und Robustheit |

### Risiken

| Risiko | Schweregrad | Gegenmassnahme |
|---|---|---|
| Neuer Stand nicht rechtzeitig auf Pages | Erledigt | Seit dem 12.12. auf `main` und live auf GitHub Pages |
| Commit-History mit grosser Lücke | Mittel | Thematische Commits seit 12.12. (am 12., 14. und 17.12.), nicht täglich; Lücke offen dokumentiert statt versteckt |
| Öffentlicher Branch mit Daten Dritter | Erledigt | Am 17.12. gelöscht; die Datei war nie auf `main` |
| GitHub-API-Limit (60/h/IP) | Entfällt | GitHub-API nicht umgesetzt (Stand 17.12.); geplant waren ein Cache in `localStorage` und eine Ersatzdatei im Repo |
| Safari/iOS: Masken, `svh`, WebGL | Mittel | Test auf echtem Gerät war für den 15.12. geplant; am 17.12. hat Rayan die Seite auf seinem Handy getestet, ohne Befund |
| Zeitdruck durch Studium | Mittel | Feature-Freeze am 16.12., Prioritätenliste unten |

## Plan bis zur Abgabe (12.–18.12.2026)

| Tag | Wer | Ziel |
|---|---|---|
| **Sa 12.12.** | Claude mit Rayan | Neugestaltung fertig und geprüft (QA mit vier Prüfern, alle bestätigten Befunde im Code behoben). Arbeit in thematische Commits aufteilen |
| **So 13.12.** | Rayan | Commits pushen und nach `main` mergen → **neuer Stand live auf Pages**. „Über mich" und die KI-Karte in eigenen Worten schreiben, Projekte prüfen oder ergänzen, selbst committen |
| **Mo 14.12.** | Rayan mit Claude | GitHub-API: öffentliche Repos abrufen, mit `data/projects.json` verbinden, Cache in `localStorage`, Lade- und Fehlerzustand |
| **Di 15.12.** | Rayan | Test auf echten Geräten (iPhone/Safari, Android), Lighthouse, Fehler beheben |
| **Mi 16.12.** | Rayan mit Claude | **Feature-Freeze.** Kleine automatische Tests für die Datenlogik (z. B. Cache, Rendering), Restfehler |
| **Do 17.12.** | Rayan | Dokumentation fertig (README, PROGRESS, KI-Einsatz), Endkontrolle auf der Pages-URL |
| **Fr 18.12.** | Rayan | **Abgabe.** Nur noch Link prüfen und einreichen, keine Änderungen mehr |

**Stand 17.12.:** Der neue Stand ist seit dem 12.12. live; Commits gab es am 12.,
14. und 17.12. Nicht umgesetzt sind die GitHub-API (14.12.), die Lighthouse-Messung
(15.12.) und die automatischen Tests (16.12.). Den Test auf echten Geräten (15.12.)
hat Rayan am 17.12. auf seinem Handy nachgeholt, ohne Befund.

Geplant war mindestens ein Commit pro Tag; tatsächlich gab es Commits am 12., 14.
und 17.12. (siehe Stand oben). Geplant war auch, dass Rayan einfache Teile (Texte,
JSON-Einträge, CSS-Feinschliff) selbst schreibt und committet. Bisher war Claude an
allen Commits seit dem 12.12. beteiligt; sie tragen deshalb eine
`Co-Authored-By`-Zeile. Statt „Über mich" und die KI-Karte selbst zu schreiben, hat
Rayan am 17.12. Fragen dazu beantwortet und die Fassung gewählt.

## Priorisierung bei Zeitdruck

1. **Öffentlich erreichbare Seite im neuen Stand** — K.-o.-Kriterium, hat immer Vorrang
2. Eigene Texte für „Über mich" und die KI-Karte — es darf nichts als ENTWURF bleiben (erledigt am 17.12.)
3. Responsivität und saubere Codestruktur — 35 der 60 Punkte
4. GitHub-API mit Cache — der fehlende Baustein für Kriterium 3 (nicht umgesetzt, Stand 17.12.)
5. Tests und Lighthouse-Optimierung — zuerst streichbar (nicht umgesetzt, Stand 17.12.)

## Gestrichen

- **D3-Entwickler-Landkarte** — ersetzt durch die Three.js-Techstack-Kugeln
- **KI-Assistent (Chatbot)** — in der verbleibenden Zeit nicht seriös umsetzbar;
  KI kommt inhaltlich in „Was ich mache" vor
- **Mehrsprachigkeit Deutsch/Französisch** — nach der Abgabe denkbar

Rayan hat die Streichung von Landkarte und KI-Assistent am 17.12.2026 bestätigt.
