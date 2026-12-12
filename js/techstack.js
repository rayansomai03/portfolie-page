// Techstack-Sektion: Technologien aus data/techstack.json als Liste ausgeben und
// darüber einen Haufen glänzender 3D-Kugeln zeigen (js/techstack-scene.js).
// Die Liste ist für Screenreader immer da. Ohne WebGL oder wenn Three.js nicht
// lädt, wird sie als sichtbare Logo-Liste gezeigt statt einer leeren Fläche.

// Pfade relativ zu dieser Datei auflösen, nicht zur HTML-Seite: So funktioniert
// das Modul auf GitHub Pages (Unterordner) genauso wie auf der Testseite in dev/.
const ROOT_URL = new URL('../', import.meta.url);
const DATA_URL = new URL('data/techstack.json', ROOT_URL);

// Three.js erst laden, wenn die Sektion höchstens eine Bildschirmhöhe entfernt ist
const PRELOAD_MARGIN = '100% 0px';

async function loadTechnologies() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`techstack.json: HTTP ${response.status}`);
  }
  const entries = await response.json();
  if (!Array.isArray(entries)) {
    throw new Error('techstack.json: Liste erwartet');
  }

  // Unvollständige Einträge überspringen statt die ganze Sektion abzubrechen
  return entries
    .filter((entry) => {
      const valid = Boolean(entry?.name && entry?.icon);
      if (!valid) {
        console.warn('Techstack: Eintrag ohne name oder icon übersprungen', entry);
      }
      return valid;
    })
    .map((entry) => ({
      name: String(entry.name),
      iconUrl: new URL(entry.icon, ROOT_URL).href,
      color: entry.color ?? 'var(--ink)',
      backdrop: entry.backdrop ?? null,
    }));
}

// Ein Listeneintrag: Logo (nur Dekoration) und Name als Text.
// Texte per textContent, nie als HTML (kein XSS über die Daten).
function createItem(technology) {
  const item = document.createElement('li');
  item.className = 'techstack__item';

  // Logo als CSS-Maske: So lässt es sich mit der Markenfarbe einfärben
  const logo = document.createElement('span');
  logo.className = 'techstack__logo';
  logo.setAttribute('aria-hidden', 'true');
  logo.style.setProperty('--logo-url', `url("${technology.iconUrl}")`);
  logo.style.setProperty('--logo-color', technology.color);
  if (technology.backdrop) {
    logo.style.setProperty('--logo-backdrop', technology.backdrop);
  }

  const name = document.createElement('span');
  name.className = 'techstack__name';
  name.textContent = technology.name;

  item.append(logo, name);
  return item;
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    // Testkontext gleich wieder freigeben, Browser erlauben nur wenige gleichzeitig
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

function showFallback(section, list) {
  section.classList.add('techstack--fallback');
  list.classList.remove('visually-hidden');
  section.querySelector('.techstack__stage')?.replaceChildren();
}

// Ruft callback einmal auf, sobald das Element in die Nähe des Viewports kommt
function whenNear(element, callback) {
  if (!('IntersectionObserver' in window)) {
    callback();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        callback();
      }
    },
    { rootMargin: PRELOAD_MARGIN },
  );
  observer.observe(element);
}

async function startScene(section, stage, list, technologies) {
  try {
    // Dynamischer Import: Erst hier lädt der Browser die Szene samt Three.js
    const { TechstackScene } = await import('./techstack-scene.js');
    const scene = new TechstackScene({
      section,
      stage,
      title: section.querySelector('.techstack__title'),
      technologies,
      onFail: () => showFallback(section, list),
    });
    await scene.start();
  } catch (error) {
    console.error('Techstack: 3D-Ansicht nicht verfügbar, zeige Liste', error);
    showFallback(section, list);
  }
}

// Füllt die Liste und bereitet die 3D-Szene vor. Das Promise ist erfüllt, sobald
// die Liste steht; die Szene startet später im Hintergrund (nicht darauf warten).
export async function initTechstack(section) {
  const stage = section?.querySelector('.techstack__stage');
  const list = section?.querySelector('.techstack__list');
  if (!stage || !list) {
    console.warn('Techstack: .techstack__stage oder .techstack__list fehlt');
    return;
  }

  let technologies;
  try {
    technologies = await loadTechnologies();
  } catch (error) {
    console.error(error);
    return;
  }

  list.replaceChildren(...technologies.map(createItem));

  if (!supportsWebGL()) {
    showFallback(section, list);
    return;
  }

  // Mit 3D-Kugeln bleibt die Liste nur für Screenreader da
  list.classList.add('visually-hidden');
  whenNear(section, () => startScene(section, stage, list, technologies));
}
