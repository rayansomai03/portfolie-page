# PROJECT PROGRESS

> Diese Datei dokumentiert den **tatsächlichen** Entwicklungsstand.
> Der geplante Verlauf steht in [`ROADMAP.md`](./ROADMAP.md).

**Letzte Aktualisierung:** 12. Dezember 2026
**Abgabe:** Freitag, 18. Dezember 2026 (verschoben vom 11.12., Angabe von Rayan)

## Abgeschlossene Funktionen

**12.12.2026 — Neugestaltung im Aufbau von moncy.dev**
- Helles Design: Hintergrund Fast-Weiss, Akzent Kobaltblau (vom Blau der
  Hemdknöpfe im Portrait abgeleitet), Schriften Clash Display und Geist
- Hero mit Rayans Portrait (WebP, 720 und 1200 px, Hintergrund über den Haaren
  verlängert, damit die Ausblendung oben die Haare nicht aufhellt) statt einer 3D-Figur, ohne
  Mausverfolgung; rollende Schwerpunkte „Systeme, Daten, KI"
- Bühne Hero → „Über mich": auf grossen Bildschirmen gepinnt, das Foto rückt zur Seite
- „Was ich mache" mit den Karten Analysieren und KI
- Werdegang aus `data/career.json` mit Scroll-Linie
- Projekte aus `data/projects.json`; am Desktop fährt die Kartenreihe seitwärts
- Techstack mit 3D-Kugeln (Three.js, eigene 2,5D-Physik, Logos von Simple Icons
  unter CC0, SQL-Symbol selbst gezeichnet); Python, SQL, R, HTML, CSS, JavaScript
- Logo: Rayans RS-Wortmarke (Vorlage von Rayan, 12.12.) als SVG nachgebaut, deckt
  sich zu 99,9 % mit der Vorlage (`assets/logo.svg`, 944 Byte); Favicon mit weissem R
  im Dark Mode, App-Icon 180 px für iPhone/Android
- Kontakt, README neu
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

**Noch offen in Woche 1:** GitHub Pages aktivieren (muss Rayan im Repository tun).

## In Bearbeitung

- Neuen Stand committen und über `main` auf GitHub Pages veröffentlichen
- „Über mich" und KI-Karte: Rayan schreibt die Texte in eigenen Worten
  (im Code als ENTWURF markiert)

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

`data/inhalte.md` liegt nur auf dem öffentlichen Branch `claude/funny-fermi-855lvn`
und enthält Namen Dritter und interne URLs. Die Datei darf nicht nach `main`.

## Offene Fragen an Rayan

1. **Gestrichene Funktionen bestätigen** — D3-Landkarte und KI-Assistent fallen
   weg (siehe ROADMAP). Einverstanden?
2. **Öffentlicher Branch `claude/funny-fermi-855lvn`** — enthält Namen Dritter,
   interne BFH-URLs und den Namen einer Arztpraxis. Löschen?
3. **Bärnway** — war der Proof of Concept im Jupyter Notebook in Python? Erst dann
   „Python" bei den Werkzeugen ergänzen. Existiert das Notebook noch?
4. **Weitere Projekte** — welche sollen zusätzlich auf die Seite?

Erledigt: Die gelösten CTF-Kategorien sind bekannt, ein hochauflösendes Portrait
liegt vor.

## Bekannte Fehler

- Keine bekannten Fehler aus der QA vom 12.12. offen (siehe Tests).
- Noch nicht geprüft: Darstellung mit eingeschalteter reduzierter Bewegung im
  echten Browser (nur per Code-Analyse geprüft) und auf echten Geräten, vor allem
  Safari auf dem iPhone.
- Die rollenden Wörter laufen auf Rayans Wunsch (12.12.) in Dauerschleife wie auf
  moncy.dev. Damit das WCAG 2.2.2 erfüllt, hängt ein kleiner Pause-Knopf an
  „Neugierig auf“.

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
| 2026-12-12 | Feste Teilschritte in der Kugel-Physik | Sonst schlief die Render-Schleife nie ein und lief dauerhaft mit 60 fps |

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

## Nächster geplanter Entwicklungsschritt

Siehe den Tagesplan bis zur Abgabe in [`ROADMAP.md`](./ROADMAP.md). Als Nächstes:

1. Neuen Stand in thematischen Commits sichern, nach `main` mergen, Pages prüfen
2. „Über mich" und die KI-Karte in eigenen Worten schreiben
3. GitHub-API mit Cache (Montag, 14.12.)
