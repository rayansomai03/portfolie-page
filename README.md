# Beyond the Portfolio — My Interactive Developer Journey

Interaktives Portfolio von **Rayan Somai**, Student der Wirtschaftsinformatik an der
Berner Fachhochschule. Einzelarbeit im Modul *Web Engineering* (HS 2026).

🔗 **Live:** https://rayansomai03.github.io/portfolie-page/

## Über das Projekt

Eine einseitige Portfolio-Website mit diesen Abschnitten:

| Abschnitt | Inhalt | Technik |
|---|---|---|
| **Hero & Über mich** | Portrait, Name, rollende Schwerpunkte; beim Scrollen rückt das Foto zur Seite und „Über mich" erscheint | GSAP ScrollTrigger (Pin + Scrub) |
| **Was ich mache** | Analysieren und KI als zwei Schwerpunkte | HTML/CSS |
| **Werdegang** | La Neuveville → Biel → BFH Bern, mit einer Linie, die sich beim Scrollen füllt | `data/career.json`, ScrollTrigger |
| **Projekte** | Projektkarten, die auf grossen Bildschirmen seitwärts fahren | `data/projects.json`, ScrollTrigger |
| **Techstack** | Interaktive 3D-Kugeln mit den Technologien | `data/techstack.json`, Three.js |
| **Kontakt** | E-Mail und Profile | HTML/CSS |

Der Aufbau ist von [moncy.dev](https://www.moncy.dev/) (Moncy Yohannan) inspiriert,
aber hell gestaltet und mit eigenem Foto statt 3D-Figur. Code, Texte und Gestaltung
sind eigenständig umgesetzt.

## Technischer Stack

- **HTML5, CSS3, JavaScript (ES-Module)**, ohne Framework und ohne Build-Schritt
- **GSAP + ScrollTrigger** für Scroll-Animationen (CDN)
- **Three.js** für die Techstack-Kugeln, wird erst geladen, wenn der Abschnitt in Sicht kommt
- Schriften: **Clash Display** (Fontshare) und **Geist** (Google Fonts)
- **GitHub Pages** als Hosting

Bewusst kein Framework: Die Seite ist statisch, und das Bewertungsraster des Moduls
bewertet Frameworks neutral. Vanilla JS hält den Code nachvollziehbar.

### Barrierefreiheit und Robustheit

- Ohne GSAP (z. B. wenn das CDN ausfällt) bleibt die Seite vollständig lesbar, nur ohne Animation.
- Ohne JavaScript bleiben Hero, Über mich, Techstack-Liste und Kontakt lesbar; der
  Werdegang erscheint als Kurzfassung, die Projektkarten brauchen JavaScript.
- `prefers-reduced-motion` schaltet Pins, Scroll-Animationen und die Kugel-Simulation ab;
  die Projekte stehen dann untereinander, die Kugeln als Standbild.
- Inhalte aus den JSON-Dateien werden per `textContent` eingesetzt, nie als HTML (kein XSS).
- Fällt eine JSON-Datei aus, zeigt der betroffene Abschnitt eine Meldung statt einer leeren Fläche.

## Projektstruktur

```
portfolie-page/
├── index.html              Einstiegsseite
├── css/
│   ├── main.css            Design-Tokens, Basis, Kopfzeile, Kontakt
│   ├── hero.css            Hero und „Über mich"
│   ├── sections.css        Was ich mache, Werdegang, Projekte
│   └── techstack.css       Techstack-Kugeln
├── js/
│   ├── main.js             Einstiegspunkt: Daten laden, Abschnitte starten
│   ├── data.js             Helfer: JSON laden, Elemente sicher erzeugen
│   ├── stage.js            Hero-Animation und Übergang zu „Über mich"
│   ├── career.js           Werdegang
│   ├── projects.js         Projektkarten und Seitwärts-Scrollen
│   └── techstack.js        3D-Kugeln (Three.js)
├── data/
│   ├── career.json         Stationen des Werdegangs
│   ├── projects.json       Projekte
│   └── techstack.json      Technologien
├── assets/                 Bilder, Icons, Favicon
├── ROADMAP.md              Geplanter Verlauf, Architektur, Risiken
└── PROJECT_PROGRESS.md     Tatsächlicher Stand, Entscheidungen, offene Punkte
```

## Inhalte pflegen

Werdegang, Projekte und Techstack kommen aus den JSON-Dateien in `data/`. Für ein
neues Projekt genügt ein weiterer Eintrag in `data/projects.json`:

```json
{
  "title": "Projektname",
  "category": "Art · Modul",
  "period": "HS 2026",
  "text": "Zwei, drei Sätze, worum es ging und was mein Beitrag war.",
  "tools": ["Werkzeug 1", "Werkzeug 2"],
  "image": { "src": "assets/images/projekt/bild.webp", "alt": "Was auf dem Bild zu sehen ist", "width": 1600, "height": 900 },
  "link": { "href": "https://…", "label": "Projekt ansehen" }
}
```

`image` und `link` sind optional. Ohne Bild werden die Stichworte aus `keywords`
(oder sonst `tools`) zum Motiv der Karte.

## Lokal starten

Die Seite braucht keinen Build-Schritt. Für lokales Testen genügt ein einfacher Webserver:

```bash
npx http-server .
```

Alternativ die Erweiterung *Live Server* in Visual Studio Code verwenden.
Ein direktes Öffnen der Datei über `file://` funktioniert für die Startseite,
scheitert aber später am Laden der JSON-Daten.

## Dokumentation

- [`ROADMAP.md`](./ROADMAP.md) — was geplant ist, inklusive Architekturentscheidungen und Risiken
- [`PROJECT_PROGRESS.md`](./PROJECT_PROGRESS.md) — was tatsächlich umgesetzt ist

## Arbeitsweise und KI-Einsatz

Dieses Projekt entsteht mit Unterstützung von Claude Code als Programmiermentor.
Der Einsatz wird offen dokumentiert statt verborgen:

- Commits, an denen die KI beteiligt war, tragen eine `Co-Authored-By`-Zeile.
  Commits ohne diese Zeile stammen ausschliesslich von mir.
- Komplexe Teile wie die Three.js-Kugeln mit eigener Physik und die GSAP-Pins
  entstehen mit Unterstützung und ausführlicher Erklärung; einfachere Teile
  schreibe ich selbst.
- Alle **inhaltlichen** Angaben stammen aus meinem Lebenslauf und meinen echten
  Projekten. Es werden keine Technologien, Projekte oder Erfahrungen erfunden.
- Technische Entscheidungen und ihre Begründungen sind in
  [`PROJECT_PROGRESS.md`](./PROJECT_PROGRESS.md) festgehalten — inklusive der
  Abwägungen, die zu ihnen geführt haben.

Ziel ist nicht, möglichst schnell ein Ergebnis zu erhalten, sondern die
eingesetzten Techniken zu verstehen und begründen zu können.

## Kontakt

- E-Mail: rayan.somai@hotmail.com
- GitHub: [@rayansomai03](https://github.com/rayansomai03)
- LinkedIn: [rayansomai](https://www.linkedin.com/in/rayansomai/)
