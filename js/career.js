// Werdegang: Einträge aus data/career.json und die Linie, die sich beim Scrollen füllt.
import { createElement } from './data.js';

function createEntry(entry) {
  const item = createElement('li', 'career__item');

  const info = createElement('div', 'career__info');
  info.append(
    createElement('h3', 'career__role', entry.role),
    createElement('p', 'career__org', `${entry.org} · ${entry.years}`),
  );

  item.append(
    info,
    createElement('p', 'career__year', entry.label),
    createElement('p', 'career__text', entry.text),
  );
  return item;
}

export function renderCareer(list, entries) {
  list.replaceChildren(...entries.map(createEntry));
}

// Die Linie füllt sich mit dem Scrollen, die Einträge werden dabei kräftiger.
// Ohne Animation (reduzierte Bewegung) bleibt die Linie einfach ganz gefüllt.
export function animateCareer(section) {
  const timeline = section.querySelector('.career__timeline');
  const items = section.querySelectorAll('.career__item');
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(timeline, { '--progress': 0 }, {
      '--progress': 1,
      ease: 'none',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 65%',
        end: 'bottom 65%',
        scrub: 0.6,
      },
    });

    items.forEach((item) => {
      gsap.fromTo(item, { opacity: 0.25 }, {
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top 75%',
          end: 'top 55%',
          scrub: true,
        },
      });
    });
  });
}
