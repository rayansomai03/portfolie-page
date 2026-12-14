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

const PAUSE_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>';
const PLAY_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7z"/></svg>';

// Die Wörter rollen in Dauerschleife. Eine Kopie des ersten Worts am Ende
// macht den Sprung zurück an den Anfang unsichtbar. Bewegung, die länger als
// fünf Sekunden läuft, muss sich anhalten lassen (WCAG 2.2.2): dafür der
// Knopf neben „Neugierig auf".
function rollWords(stage) {
  const track = stage.querySelector('.hero__track');
  const count = track.children.length;
  const clone = track.children[0].cloneNode(true);
  track.append(clone);

  const timeline = gsap.timeline({ repeat: -1, delay: 1.4 });
  for (let index = 1; index <= count; index += 1) {
    timeline.to(track, { yPercent: (-100 * index) / (count + 1), duration: 0.8, ease: 'expo.inOut' }, '+=1.6');
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hero__pause';
  button.setAttribute('aria-label', 'Wortwechsel anhalten');
  button.setAttribute('aria-pressed', 'false');
  button.title = 'Wortwechsel anhalten';
  button.innerHTML = PAUSE_ICON;
  button.addEventListener('click', () => {
    const paused = !timeline.paused();
    if (paused) {
      // Mitten im Wechsel angehalten, stünden zwei halbe Wörter da: darum erst
      // ans Ende des laufenden Schritts springen. Das Ende des letzten Schritts
      // ist die Kopie, die genau wie der Anfang aussieht.
      const now = timeline.time();
      const step = timeline.getChildren(false, true, false)
        .find((tween) => now > tween.startTime() && now < tween.endTime());
      if (step) timeline.time(step.endTime());
    }
    timeline.paused(paused);
    button.setAttribute('aria-pressed', String(paused));
    button.title = paused ? 'Wortwechsel fortsetzen' : 'Wortwechsel anhalten';
    button.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
  });
  stage.querySelector('.hero__lead').append(button);

  // Wenn Bewegung reduziert wird: Kopie und Knopf wieder entfernen
  return () => {
    clone.remove();
    button.remove();
  };
}

// Grosse Bildschirme: Die Bühne bleibt stehen, das Portrait rückt nach links
// und „Über mich" schiebt sich daneben.
function stageAbout(stage) {
  stage.classList.add('is-staged');
  const inner = stage.querySelector('.stage__inner');
  const moved = stage.querySelectorAll('.portrait, .hero__intro, .hero__focus, .hero__pause, .about, .stage__glow--right');
  const about = stage.querySelector('.about');
  const pause = stage.querySelector('.hero__pause');

  // Wie beim Portrait: die Verschiebung um -10 % aus dem CSS als Prozentwert
  // halten, damit y: -60 ab dort zählt
  centerPortrait(stage);
  gsap.set(stage.querySelectorAll('.hero__intro, .hero__focus'), { yPercent: -10, y: 0 });

  const timeline = gsap.timeline({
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
    // Name und Schwerpunkt nur ausblenden (opacity), damit die h1 für
    // Screenreader erreichbar bleibt
    .to(stage.querySelectorAll('.hero__intro, .hero__focus'), { opacity: 0, y: -60, duration: 0.4 }, 0)
    .to(stage.querySelector('.portrait'), { x: () => -window.innerWidth * 0.24, scale: 0.92, duration: 1 }, 0)
    // „Über mich" liegt über dem Hero. Solange es unsichtbar ist, darf es keine
    // Klicks abfangen, sonst ist der Pause-Knopf darunter nicht erreichbar.
    .fromTo(about, { opacity: 0, x: 80, pointerEvents: 'none' }, { opacity: 1, x: 0, pointerEvents: 'auto', duration: 0.6 }, 0.4)
    .to(stage.querySelector('.stage__glow--right'), { x: () => -window.innerWidth * 0.1, duration: 1 }, 0);

  // Den ausgeblendeten Knopf ganz verstecken (visibility), damit Tab ihn überspringt
  if (pause) {
    timeline.fromTo(pause, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4 }, 0);
  }

  // Beim Wechsel auf kleine Bildschirme stellt GSAP den Zustand vom Anfang
  // wieder her, mitten aus der Einstiegsanimation. Darum die Inline-Werte ganz
  // entfernen, dann gilt wieder nur das CSS.
  return () => {
    stage.classList.remove('is-staged');
    gsap.set(moved, { clearProps: 'transform,translate,scale,rotate,opacity,visibility,pointerEvents' });
  };
}

export function initStage(stage) {
  const media = gsap.matchMedia();
  media.add(MOTION_OK, () => {
    playIntro(stage);
    return rollWords(stage);
  });
  media.add(STAGED, () => stageAbout(stage));
}
