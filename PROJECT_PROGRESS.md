# PROJECT PROGRESS

> Diese Datei dokumentiert den **tatsächlichen** Entwicklungsstand.
> Der geplante Verlauf steht in [`ROADMAP.md`](./ROADMAP.md).

**Letzte Aktualisierung:** 17. Dezember 2026
**Abgabe:** Freitag, 18. Dezember 2026 (verschoben vom 11.12., Angabe von Rayan)

## Abgeschlossene Funktionen

**17.12.2026 — Texte und Doku für die Abgabe**
- „Über mich" und die KI-Karte neu: Claude hat Rayan Fragen gestellt (was ihn reizt,
  was Besucher über ihn wissen sollen, Ziel nach dem Bachelor, Ton, Nutzung und
  Haltung zu KI), daraus drei Entwürfe schreiben, bewerten und auf Fakten und Sprache
  prüfen lassen; Rayan hat je eine von zwei Fassungen gewählt. Die ENTWURF-Markierungen
  sind entfernt
- Der neue Über-mich-Text ist länger; in niedrigen Fenstern (z. B. 1440 × 600) rutschte
  „Über mich" unter den Seitenkopf. Auf der Bühne richtet sich die Schrift jetzt auch
  nach der Fensterhöhe (`min(2.4vw, 4.3svh)`)
- README, ROADMAP und dieser Bericht auf den Stand vom 17.12. gebracht und gegen Code
  und Git-History geprüft

**14.12.2026 — Feinschliff nach Rückmeldungen von Rayan**
- Portrait: Hintergrund über den Haaren um rund 9 % der Bildhöhe verlängert (lokal
  aus dem Originalfoto erzeugt; im 1200-px-Bild 150 px, neu 1200 × 1650), damit die
  Ausblendung oben die Haare nicht mehr aufhellt; Breite wieder auf höchstens 736 px
  begrenzt
- Rollende Wörter „Systeme, Daten, KI" laufen in Dauerschleife; ein Pause-Knopf
  neben „Neugierig auf" hält sie an (WCAG 2.2.2) und springt dabei auf ein ganzes Wort
- Techstack: Titel höher gesetzt, die Kugeln berühren nur noch seinen unteren Rand
- Nach einer unabhängigen Code-Prüfung behoben: Das unsichtbare „Über mich" fing
  Klicks auf den Pause-Knopf ab; beim Weiterscrollen verschwand der Name (h1) für
  Screenreader; Anhalten mitten im Wortwechsel zeigte zwei halbe Wörter
- Ein Pages-Build scheiterte an einer Störung der GitHub-API (HTTP 503); ein leerer
  Commit hat den Build neu gestartet

**12.12.2026 — Neugestaltung im Aufbau von moncy.dev**
- Helles Design: Hintergrund Fast-Weiss, Akzent Kobaltblau (vom Blau der
  Hemdknöpfe im Portrait abgeleitet), Schriften Clash Display und Geist
- Hero mit Rayans Portrait (WebP, 720 und 1200 px) statt einer 3D-Figur, ohne
  Mausverfolgung; rollende Schwerpunkte „Systeme, Daten, KI"
- Bühne Hero → „Über mich": auf grossen Bildschirmen gepinnt, das Foto rückt zur Seite
- „Was ich mache" mit den Karten Analysieren und KI
- Werdegang aus `data/career.json` mit Scroll-Linie
- Projekte aus `data/projects.json`; am Desktop fährt die Kartenreihe seitwärts
- Techstack mit 3D-Kugeln (Three.js, eigene 2,5D-Physik, Logos von Simple Icons
  unter CC0, SQL-Symbol selbst gezeichnet); Python, SQL, R, HTML, CSS, JavaScript
- Logo: Rayans RS-Wortmarke (Vorlage von Rayan, 12.12.) als SVG nachgebaut, deckt
  sich zu 99,9 % mit der Vorlage (`assets/logo.svg`, 945 Byte); Favicon mit weissem R
  im Dark Mode, App-Icon 180 px für iPhone/Android
- Kontakt, README neu
- Abends: Name und Schwerpunkte stehen in gleichem Abstand links und rechts vom
  Foto; ab etwa 1100 px Breite wächst die Grundschrift mit (höchstens 22,4 px);
  die Zentrierung des Fotos läuft in der Animation als Prozentwert (`xPercent`):
  Es startet bei jeder Fenstergrösse mittig und rückt um die vollen 24 % der
  Fensterbreite zur Seite
- Der Lebensreise-Scroll-Film vom Oktober wurde dafür entfernt. Er war nie
  committet; gesichert als ZIP ausserhalb des Repos

**Woche 1 — Projektstart**
- Projektstruktur angelegt (`css/`, `assets/images/`)
- `index.html`: semantisches Grundgerüst mit Navigation, Hero, Über mich,
  drei Funktions-Sektionen als Platzhalter, Kontakt und Footer
- `css/main.css`: Design-Tokens (Farben, Abstände, Radien), Basis-Styles,
  dunkles Theme, Komponenten für Buttons, Karten und Kontaktlinks
- Portrait aus dem Lebenslauf extrahiert und als JPEG optimiert (205 KB → 33 KB)
- `README.md` mit echtem Projektinhalt ersetzt die Platzhalter-`readme.md`
- Barrierefreiheit von Beginn an: Skip-Link, sichtbarer Fokusrahmen,
  `prefers-reduced-motion`

GitHub Pages wurde noch im September aktiviert; die Seite läuft unter
https://rayansomai03.github.io/portfolie-page/.

## In Bearbeitung

- Keine offenen Arbeiten. Rayan hat die Seite am 17.12. auf seinem Handy getestet,
  ohne Befund; offen ist nur noch die Abgabe (siehe „Nächster Schritt")

## Verifizierte Inhaltsdaten

Quelle: Lebenslauf 2026 plus Korrekturen von Rayan (22.09.2026).
Nichts davon ist erfunden oder ergänzt.

**Person:** Rayan Somai, Student Wirtschaftsinformatik (BFH Bern)

**Öffentliche Kontaktdaten (freigegeben)**
- E-Mail: rayan.somai@hotmail.com
- GitHub: [@rayansomai03](https://github.com/rayansomai03)
- LinkedIn: https://www.linkedin.com/in/rayansomai/
- Portrait aus dem Lebenslauf: freigegeben
- Neues Portrait im weissen Hemd: von Rayan am 12.12.2026 für den Hero geliefert

Telefonnummer und Wohnadresse aus dem Lebenslauf werden **nicht** veröffentlicht.

**Bildung**
| Zeitraum | Abschluss | Institution |
|---|---|---|
| 09/2024 – 2027 | Bachelor Wirtschaftsinformatik | BFH Bern |
| 09/2023 – 2024 | Berufsmaturität Wirtschaft | BFB Biel |
| 2020 – 06/2023 | Handelsmittelschule | ESC La Neuveville |

**Berufserfahrung**
- Wird im Portfolio nicht dargestellt (Entscheidung von Rayan).

**Kompetenzen**
- Methodik & Analyse: Systemanalyse & Requirements Engineering, Prozessmodellierung
  (BPMN, UML), IT-Projektmanagement (Scrum, Agile), IT-Sicherheit & Compliance (ITIL)
- Technisch: Datenbankmanagement (R/SQL), Softwareentwicklung (Python)
- Web-Security: OWASP-Schwachstellen praktisch (Juice Shop)
- Neu ab diesem Projekt: HTML, CSS, JavaScript, Git/GitHub, GSAP, Three.js

**Sprachen:** Deutsch (Muttersprache), Französisch (Muttersprache), Englisch B2

**Projekte & Module**
| Projekt | Art | Kontext | Inhalt |
|---|---|---|---|
| OWASP Juice Shop | Praktisch | BFH, Semester 4 | Ausnutzen von Schwachstellen einer bewusst verwundbaren Webanwendung |
| SmartHealth | Konzept & Analyse | Schulprojekt | App-Konzept für KI-gestützte Arztterminbuchung; Service Blueprint, IT-Architektur, Usability |
| HyperWear | Konzept & Planung | Schulprojekt | E-Commerce-Konzept, Projektplanung, Product Backlog |
| Fahrgemeinschafts-App | Analyse & Design | Schulprojekt | Systemanalyse und Lösungsdesign mit Fokus Datenschutz und Benutzerfreundlichkeit |
| Dieses Portfolio | Implementierung | Web Engineering, HS 2026 | Erste eigene Webanwendung |

**Auf der Seite gezeigt (Stand 12.12.2026)**
| Projekt | Kontext | Quelle |
|---|---|---|
| MysteryBox | Software Engineering, HS 2025, Viererteam | Projektunterlagen in `data/inhalte.md` |
| Bärnway | Business Case Study, HS 2025, Fünferteam | dito; Prototyp öffentlich auf figma.site |
| Cybersecurity-CTF | Cybersecurity, FS 2026 | dito; zehn gelöste Schwachstellenkategorien |
| MedFlow AI (nur in der KI-Karte erwähnt, ohne Namen) | Prozessmanagement, HS 2025 | dito; Praxis bleibt anonym |

Die Projektunterlagen (`data/inhalte.md`) enthalten Namen Dritter und interne URLs
und gehören deshalb nicht ins Repo. Der Branch, auf dem sie lagen, wurde am
17.12.2026 gelöscht; die Datei liegt nur noch in einer lokalen Sicherung. Auf
`main` war sie nie.

## Offene Fragen an Rayan

1. **Bärnway** — war der Proof of Concept im Jupyter Notebook in Python? Erst dann
   „Python" bei den Werkzeugen ergänzen. Existiert das Notebook noch?
2. **Weitere Projekte** — welche sollen zusätzlich auf die Seite?

Erledigt: Die gelösten CTF-Kategorien sind bekannt, ein hochauflösendes Portrait
liegt vor. Am 17.12. hat Rayan die Streichung von D3-Landkarte und KI-Assistent
bestätigt; der öffentliche Branch mit den Projektunterlagen ist gelöscht.

## Bekannte Fehler

- Keine bekannten Fehler aus der QA vom 12.12. offen (siehe Tests).
- Auf einem echten Gerät hat Rayan die Live-Seite am 17.12. mit seinem Handy
  durchgesehen, ohne Befund. Die Darstellung mit reduzierter Bewegung ist zusätzlich
  per Code-Analyse geprüft.
- Die rollenden Wörter laufen auf Rayans Wunsch (12.12.) in Dauerschleife wie auf
  moncy.dev. Damit das WCAG 2.2.2 erfüllt, hängt ein kleiner Pause-Knopf an
  „Neugierig auf“.

## Nicht umgesetzt (Stand 17.12.2026)

- **GitHub-Anbindung mit Cache** (geplant für den 14.12.): Auf dem GitHub-Konto
  ist bisher nur dieses Portfolio öffentlich, ein Abruf der Repos hätte also kaum
  Daten zum Kombinieren geliefert. Die Bewertungspunkte für API-Integration und
  Caching sind damit offen.
- **Automatische Tests** für die Datenlogik (geplant für den 16.12.)
- **Lighthouse-Messung** (geplant für den 15.12.)

## Wichtige technische Entscheidungen

| Datum | Entscheidung | Begründung |
|---|---|---|
| 2026-09-22 | Vanilla HTML/CSS/JS mit ES-Modulen, kein Bundler | GitHub Pages ist statisch; Frameworks bringen laut Bewertungsraster keinen Vorteil |
| 2026-09-22 | GitHub-Repo-Daten per GitHub Action zur Build-Zeit cachen | Unauthentifizierte API erlaubt nur 60 Requests/h pro IP — im Schul-WLAN teilen sich alle eine IP |
| 2026-09-22 | KI-Assistent zweistufig, echte API nur als Stretch Goal | Keine Secrets im Frontend; bei 12 Wochen ohne Puffer nicht einplanbar |
| 2026-09-22 | Listenansicht der Landkarte als Pflichtbestandteil | Barrierefreiheit + Responsivität (15 Punkte) |
| 2026-09-22 | Abgabe 11.12.2026 bestätigt → feature-complete bis 06.12. | Letzte Woche bleibt echter Puffer |
| 2026-09-22 | Landkarte trennt Methodenkompetenz von Implementierungstechnologien | Bildet den realen Werdegang ehrlich ab |
| 2026-09-22 | Berufserfahrung wird nicht dargestellt | Entscheidung von Rayan; Fokus auf IT-Kompetenz |
| 2026-09-22 | Woche 1 ohne JavaScript, Navigation rein mit CSS | Kein defektes Zwischenstadium; echtes Mobilmenü folgt geplant in Woche 2 |
| 2026-09-22 | Platzhalter-Sektionen zeigen offen die geplante Woche | Ehrlicher als leere Bereiche und macht den Fortschritt für Besucher sichtbar |
| 2026-09-22 | Commit-Autorschaft auf Rayan korrigiert, Claude bleibt Co-Author | Die ersten vier Commits liefen versehentlich auf Claude; die Historie soll den eigenen Fortschritt belegen |
| 2026-09-22 | Arbeitsweise ab Woche 2: gemischt nach Schwierigkeit | Einfachere Teile schreibt Rayan selbst, komplexe Teile entstehen mit Erklärung — Verständnis vor Tempo |
| 2026-12-12 | Neugestaltung nach dem Vorbild moncy.dev, hell statt dunkel | Wunsch von Rayan; das Foto hat einen weissen Hintergrund und läuft randlos in die Seite über |
| 2026-12-12 | Akzent Kobaltblau statt Violett | Passt zum Blau der Hemdknöpfe; Kontrast auf Weiss für Text ausreichend |
| 2026-12-12 | Three.js-Kugeln statt D3-Landkarte | Rayan wollte die Kugel-Animation von moncy.dev; erfüllt „Third-Party-Integration" |
| 2026-12-12 | Three.js erst laden, wenn der Techstack in Sicht kommt | Die Seite startet schneller; ohne WebGL erscheint eine Logo-Liste |
| 2026-12-12 | Kein CSS `scroll-behavior: smooth`, weiches Scrollen per JS | Das CSS verfälscht die Messungen von ScrollTrigger und verschob die Pins |
| 2026-12-12 | Projekte standardmässig untereinander, seitwärts nur mit aktivem Pin | Ohne GSAP oder bei reduzierter Bewegung bleiben alle Karten erreichbar |
| 2026-12-12 | GitHub-Daten neu geplant: Abruf im Browser mit Cache in `localStorage` und Ersatzdatei im Repo, statt GitHub Action | Kein Build-Schritt nötig (siehe ROADMAP, Technische Architektur); nicht umgesetzt, siehe „Nicht umgesetzt" |
| 2026-12-12 | Feste Teilschritte in der Kugel-Physik | Sonst schlief die Render-Schleife nie ein und lief dauerhaft mit 60 fps |
| 2026-12-12 | Portrait in der GSAP-Animation per `xPercent` zentrieren; das CSS-`translate` bleibt nur für den Zustand ohne Animation | GSAP rechnet einen CSS-Versatz beim ersten Animieren in feste Pixel um; das Foto rückte danach falsch zur Seite |
| 2026-12-14 | Hintergrund des Portraits lokal verlängert, ohne externen Bilddienst | Das Foto wird nicht an fremde Dienste hochgeladen |
| 2026-12-14 | Wörter in Dauerschleife mit Pause-Knopf | Wunsch von Rayan; WCAG 2.2.2 verlangt, dass Bewegung über fünf Sekunden angehalten werden kann |
| 2026-12-14 | Name beim Weiterscrollen nur per `opacity` ausblenden, den Knopf per `visibility` | Die h1 bleibt für Screenreader erreichbar, der versteckte Knopf fällt aus der Tab-Reihenfolge |
| 2026-12-17 | D3-Landkarte und KI-Assistent endgültig gestrichen | Bestätigt von Rayan; ersetzt durch die Three.js-Kugeln und die KI-Karte |
| 2026-12-17 | Branch mit den Projektunterlagen gelöscht | Er enthielt Namen Dritter und interne URLs |
| 2026-12-17 | Texte für „Über mich" und die KI-Karte aus Rayans Antworten formuliert | Rayan wollte sie möglichst persönlich; seine Antworten bestimmen den Inhalt, Fakten- und Sprachprüfung verhindern Erfundenes |

## Durchgeführte Tests

**22.09.2026 — Responsivitätstest (Chromium via Playwright)**

| Viewport | Horizontale Scrollbar | Überlaufende Elemente | JS-Fehler |
|---|---|---|---|
| 375 × 812 (Mobile) | nein | keine | keine |
| 768 × 1024 (Tablet) | nein | keine | keine |
| 1440 × 900 (Desktop) | nein | keine | keine |

Zusätzlich geprüft: `index.html`, `css/main.css` und das Portrait werden alle mit
HTTP 200 ausgeliefert.

**12.12.2026 — QA der Neugestaltung**

Vier Prüfer (Browser in fünf Grössen, Code, Barrierefreiheit, Inhalt) haben die
Seite unabhängig geprüft; jeder Befund wurde von einem zweiten Agenten
gegengeprüft. 28 Befunde bestätigt, 8 verworfen. Alle bestätigten Befunde, die
den Code betreffen, sind behoben. Wichtigste Punkte:

- Pins nach Neuladen oder Grössenänderung verschoben (Ursache `scroll-behavior: smooth`)
- Hero-Text lag auf kleinen Handys über dem Gesicht
- Reste von Animationen nach dem Drehen eines Tablets
- Projektkarten auf niedrigen Laptops unten abgeschnitten
- Kugel-Schleife schlief nie ein
- Linktexte doppelt vorgelesen, Fokus blieb nach Ankersprung in der Navigation
- Unbelegte Angaben in der KI-Karte und beim CTF korrigiert

Nachkontrolle im Browser (Chromium):

| Fall | Ergebnis |
|---|---|
| Neuladen bei scrollY 4300 (1440 × 900) | Bühne beginnt bei 0, Hero sichtbar |
| Grössenänderung 1440 → 1280 mitten auf der Seite | Alle Trigger an der richtigen Stelle |
| Tablet drehen 1024 × 768 → 768 × 1024 | Keine Inline-Reste, „Über mich" unter dem Foto |
| Fenster vergrössern 768 → 1280 | Positionen identisch mit frischem Laden |
| Projekte bei 1366 × 640 | Ganze Kartenreihe samt Link sichtbar |
| 320 × 640 und 375 × 667 | Keine horizontale Scrollbar, Foto unter dem Text, Titel passen |
| Techstack-Schleife | Schläft nach Ruhe ein, wacht bei Mausbewegung auf |
| Konsole | Keine Fehler |

**14.12.2026 — Nachkontrolle nach dem Feinschliff (Chromium)**

| Fall | Ergebnis |
|---|---|
| Portrait bei 2400 × 1180 | 736 px breit, Abstand Text–Foto links und rechts je 67 px, Haare ohne Aufhellung |
| Wortschleife | Läuft endlos, Übergang von „KI" zurück zu „Systeme" ohne Sprung |
| Pause-Knopf | Echter Mausklick hält an und setzt fort; Anhalten mitten im Wechsel springt auf ein ganzes Wort; `aria-pressed` wechselt |
| Ende der Bühne (1000 × 700) | h1 bleibt für Screenreader erreichbar, Knopf versteckt, Text in „Über mich" anklickbar |
| 375 × 812 und 320 × 640 | Keine horizontale Scrollbar, Knopf 24 px, Foto unter dem Text |
| Techstack-Titel bei 375, 1280, 1440 und 2400 px | Titel vollständig lesbar, Kugeln direkt darunter |
| Konsole | Keine Fehler |

Die Änderungen vom 14.12. haben vorher unabhängige Prüfer durchgesehen
(Lebenszyklus der GSAP-Animationen, Barrierefreiheit, Layout); die drei
bestätigten Fehler sind behoben (siehe oben).

**17.12.2026 — Endkontrolle auf der Pages-URL**

| Fall | Ergebnis |
|---|---|
| Alle 30 Dateien der Seite (HTML, CSS, JS, JSON, Bilder und Icons) | HTTP 200 |
| 320 × 640, 768 × 1024, 1440 × 900 | Keine horizontale Scrollbar |
| Werdegang und Projekte | Laden aus JSON, alle drei Projekte sichtbar, keine Fehlermeldung |
| Techstack | Three.js-Canvas wird geladen |
| Konsole | Keine Fehler |

**17.12.2026 — Neue Texte (lokal, Chromium)**

| Fall | Ergebnis |
|---|---|
| „Über mich" auf der Bühne bei 15 Fenstergrössen von 900 × 560 bis 2400 × 1180 | Überschrift unter dem Seitenkopf sichtbar, Text endet im Fenster; Schrift bei 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1920 × 1080 und 2400 × 1180 so gross wie vorher |
| 375 × 812 | Keine horizontale Scrollbar, KI-Karte ohne Überlauf |
| Konsole | Keine Fehler |

**17.12.2026 — Test auf Rayans Handy (Live-Seite)**

| Fall | Ergebnis |
|---|---|
| Durchsicht der ganzen Seite auf Rayans eigenem Handy | Laut Rayan alles in Ordnung |

## Nächster Schritt bis zur Abgabe (18.12.2026)

1. Abgabe in Moodle (Aufgabe „Abgabe Portfolioseite", fällig Fr 18.12.2026, 23:59):
   Link zum Repository und Link zur Seite einreichen. Laut Aufgabe sind nach der
   Abgabe keine weiteren Commits im Repository erlaubt
