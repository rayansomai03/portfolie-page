// Projekte: Karten aus data/projects.json. Ein neues Projekt braucht nur
// einen neuen Eintrag in der JSON-Datei, am Code muss nichts geändert werden.
import { createElement } from './data.js';

function createVisual(project) {
  const figure = createElement('figure', 'project__visual');

  if (project.image) {
    const { src, alt, width, height } = project.image;
    const image = createElement('img');
    Object.assign(image, { src, alt, width, height, loading: 'lazy', decoding: 'async' });
    if (height > width) {
      // Hochformat (z. B. ein Handy-Screen) wird ganz gezeigt statt beschnitten
      figure.classList.add('project__visual--portrait');
    } else {
      // Querformat behält sein Seitenverhältnis, so wird nichts abgeschnitten.
      // Die Fläche steht schon vor dem Laden fest, die Karte springt nicht.
      figure.classList.add('project__visual--landscape');
      figure.style.aspectRatio = `${width} / ${height}`;
    }
    figure.append(image);
    return figure;
  }

  // Kein Bild vorhanden: die Stichworte werden zum Motiv. Eigene Stichworte
  // stehen sonst nirgends und bleiben darum für Screenreader lesbar;
  // die Werkzeuge stehen schon im Text und wären doppelt.
  figure.classList.add('project__visual--words');
  const words = createElement('ul');
  if (project.keywords) {
    words.setAttribute('aria-label', 'Stichworte');
  } else {
    figure.setAttribute('aria-hidden', 'true');
  }
  (project.keywords ?? project.tools).forEach((word) => words.append(createElement('li', '', word)));
  figure.append(words);
  return figure;
}

function createProject(project, index) {
  const item = createElement('li', 'project');
  const body = createElement('div', 'project__body');

  const head = createElement('div', 'project__head');
  const titles = createElement('div');
  titles.append(
    createElement('h3', 'project__name', project.title),
    createElement('p', 'project__category', `${project.category} · ${project.period}`),
  );
  head.append(createElement('p', 'project__number', String(index + 1).padStart(2, '0')), titles);

  body.append(
    head,
    createElement('p', 'project__text', project.text),
    createElement('h4', 'project__label', 'Werkzeuge & Themen'),
    createElement('p', 'project__tools', project.tools.join(', ')),
  );

  if (project.link) {
    const link = createElement('a', 'arrow-link project__link', project.link.label);
    Object.assign(link, { href: project.link.href, target: '_blank', rel: 'noopener noreferrer' });
    body.append(link);
  }

  item.append(body, createVisual(project));
  return item;
}

export function renderProjects(track, projects) {
  track.replaceChildren(...projects.map(createProject));
}

// Grosse Bildschirme: Die Kartenreihe bleibt stehen und fährt seitwärts.
// Ohne diesen Modus (Handy, reduzierte Bewegung, GSAP fehlt) stehen die
// Karten untereinander, siehe .projects.is-horizontal in css/sections.css.
export function initProjectScroll(section) {
  const viewport = section.querySelector('.projects__viewport');
  const track = section.querySelector('.projects__track');
  const media = gsap.matchMedia();

  media.add('(min-width: 56.01em) and (prefers-reduced-motion: no-preference)', () => {
    section.classList.add('is-horizontal');
    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (distance() === 0) {
      return () => section.classList.remove('is-horizontal');
    }

    // Nur die Reihe pinnen, nicht die ganze Sektion: Titel und Abstand oben
    // scrollen weg, so passt die Reihe auch auf niedrige Laptop-Bildschirme.
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: viewport,
        start: 'center 55%',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });

    // Tastatur: Bekommt ein Link in einer verschobenen Karte den Fokus,
    // scrollt die Seite an die Stelle, an der diese Karte sichtbar ist.
    const onFocus = (event) => {
      const card = event.target.closest('.project');
      const trigger = tween.scrollTrigger;
      if (!card || !trigger) {
        return;
      }
      const progress = gsap.utils.clamp(0, 1, card.offsetLeft / distance());
      window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: 'instant' });
    };
    track.addEventListener('focusin', onFocus);

    return () => {
      track.removeEventListener('focusin', onFocus);
      section.classList.remove('is-horizontal');
    };
  });
}
