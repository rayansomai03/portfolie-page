// Einstiegspunkt: Daten laden, Sektionen aufbauen, dann die Animationen starten.
import { loadJSON, showLoadError } from './data.js';
import { initStage } from './stage.js';
import { renderCareer, animateCareer } from './career.js';
import { renderProjects, initProjectScroll } from './projects.js';

const header = document.querySelector('.site-header');
const career = document.querySelector('.career');
const projects = document.querySelector('.projects');
const techstack = document.querySelector('.techstack');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Die Kopfzeile bekommt einen Hintergrund, sobald die Seite gescrollt ist
function watchHeader() {
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

// Wohin ein Anker scrollt. „Über mich" steckt auf grossen Bildschirmen in der
// festgehaltenen Bühne: Dort ist das Ziel das Ende des Pins, nicht sein Anfang.
function scrollTop(target) {
  const stagePin = window.ScrollTrigger?.getById('stage');
  if (target.id === 'about' && stagePin) {
    return stagePin.end;
  }
  return target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
}

// Weiches Scrollen per JavaScript statt mit CSS scroll-behavior: Das CSS würde
// auch die Messsprünge von ScrollTrigger verlangsamen und so die Pins verschieben.
function smoothAnchors() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) {
      return;
    }
    event.preventDefault();
    window.scrollTo({ top: scrollTop(target), behavior: reducedMotion.matches ? 'auto' : 'smooth' });

    // Fokus mitnehmen, damit Tastatur und Screenreader am Ziel weiterlesen
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
  });
}

async function init() {
  watchHeader();
  smoothAnchors();

  // GSAP kommt vom CDN. Fehlt es, bleibt die Seite vollständig lesbar, nur ohne Animation.
  const hasGsap = 'gsap' in window && 'ScrollTrigger' in window;

  // Die Bühne zuerst starten, ohne auf die Daten zu warten: Sonst ist der Hero
  // kurz im Endzustand zu sehen, bevor die Einstiegsanimation ihn ausblendet.
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    initStage(document.querySelector('.stage'));
  }

  // Beide Dateien parallel laden; fällt eine aus, funktioniert die andere trotzdem
  const [careerData, projectData] = await Promise.allSettled([
    loadJSON('data/career.json'),
    loadJSON('data/projects.json'),
  ]);

  if (careerData.status === 'fulfilled') {
    renderCareer(career.querySelector('.career__list'), careerData.value);
  } else {
    showLoadError(career, careerData.reason);
  }

  if (projectData.status === 'fulfilled') {
    renderProjects(projects.querySelector('.projects__track'), projectData.value);
  } else {
    showLoadError(projects, projectData.reason);
  }

  if (hasGsap) {
    animateCareer(career);
    initProjectScroll(projects);
    // Webfonts verändern Textbreiten und damit die Positionen
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  // Der Techstack lädt Three.js erst bei Bedarf. Ein Fehler dort darf den Rest nicht stören.
  try {
    const { initTechstack } = await import('./techstack.js');
    await initTechstack(techstack);
  } catch (error) {
    console.error('Techstack konnte nicht starten:', error);
  }
}

init();
