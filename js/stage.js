// Bühne: Einstiegsanimation, rollende Wörter und der Übergang vom Hero zu „Über mich".

const MOTION_OK = '(prefers-reduced-motion: no-preference)';
const STAGED = '(min-width: 56.01em) and (prefers-reduced-motion: no-preference)';

// GSAP übernimmt ein CSS-translate beim ersten Animieren als festen Pixelwert
// in x/y. Die Zentrierung des Portraits darum als Prozentwert setzen: so bleibt
// es bei jeder Fenstergrösse mittig, und x verschiebt es ab der Mitte.
function centerPortrait(stage) {
  gsap.set(stage.querySelector('.portrait'), { xPercent: -50, x: 0 });
}

// Name fährt aus seinen Zeilenmasken hoch, das Portrait steigt sanft auf
function playIntro(stage) {
  centerPortrait(stage);
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(stage.querySelector('.portrait'), { y: 60, opacity: 0, duration: 1.6 })
    .from(stage.querySelectorAll('.hero__name .line > span'), { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.25)
    .from(stage.querySelectorAll('.hero__hello, .hero__lead, .hero__words'), { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.35)
    .from(stage.querySelectorAll('.stage__glow'), { opacity: 0, scale: 0.6, duration: 2.4 }, 0)
    .from('.site-header, .social-rail', { opacity: 0, duration: 1 }, 0.5);
}

// Die Wörter rollen einmal durch und bleiben beim letzten stehen („KI").
// Bewusst kein Endlos-Loop: Bewegung, die sich nicht anhalten lässt, darf
// höchstens fünf Sekunden dauern (WCAG 2.2.2).
function rollWords(stage) {
  const track = stage.querySelector('.hero__track');
  const steps = track.children.length - 1;

  const timeline = gsap.timeline({ delay: 1.4 });
  for (let index = 1; index <= steps; index += 1) {
    timeline.to(track, { yPercent: (-100 * index) / track.children.length, duration: 0.8, ease: 'expo.inOut' }, index === 1 ? 0 : '+=1');
  }
}

// Grosse Bildschirme: Die Bühne bleibt stehen, das Portrait rückt nach links
// und „Über mich" schiebt sich daneben.
function stageAbout(stage) {
  stage.classList.add('is-staged');
  const inner = stage.querySelector('.stage__inner');
  const moved = stage.querySelectorAll('.portrait, .hero__intro, .hero__focus, .about, .stage__glow--right');

  // Wie beim Portrait: die Verschiebung um -10 % aus dem CSS als Prozentwert
  // halten, damit y: -60 ab dort zählt
  centerPortrait(stage);
  gsap.set(stage.querySelectorAll('.hero__intro, .hero__focus'), { yPercent: -10, y: 0 });

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      id: 'stage',
      trigger: stage,
      start: 'top top',
      end: '+=100%',
      pin: inner,
      scrub: 0.8,
      invalidateOnRefresh: true,
      // Mit refreshPriority sortiert ScrollTrigger alle Trigger vor jedem Refresh
      // nach ihrer Lage auf der Seite. Wichtig, weil dieser Pin bei einem
      // Breakpoint-Wechsel erst nach den anderen Triggern neu entsteht.
      refreshPriority: 1,
    },
  })
    .to(stage.querySelectorAll('.hero__intro, .hero__focus'), { opacity: 0, y: -60, duration: 0.4 }, 0)
    .to(stage.querySelector('.portrait'), { x: () => -window.innerWidth * 0.24, scale: 0.92, duration: 1 }, 0)
    .fromTo(stage.querySelector('.about'), { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.6 }, 0.4)
    .to(stage.querySelector('.stage__glow--right'), { x: () => -window.innerWidth * 0.1, duration: 1 }, 0);

  // Beim Wechsel auf kleine Bildschirme stellt GSAP den Zustand vom Anfang
  // wieder her, mitten aus der Einstiegsanimation. Darum die Inline-Werte ganz
  // entfernen, dann gilt wieder nur das CSS.
  return () => {
    stage.classList.remove('is-staged');
    gsap.set(moved, { clearProps: 'transform,translate,scale,rotate,opacity' });
  };
}

export function initStage(stage) {
  const media = gsap.matchMedia();
  media.add(MOTION_OK, () => {
    playIntro(stage);
    rollWords(stage);
  });
  media.add(STAGED, () => stageAbout(stage));
}
