// Three.js-Teil der Techstack-Sektion: Licht, Material, Kamera, Zeiger und
// Render-Schleife. Die Logo-Texturen kommen aus techstack-textures.js.
// techstack.js lädt dieses Modul erst per import(), wenn die Sektion in die Nähe
// kommt. Erst dann holt der Browser auch Three.js vom CDN.

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BallPile } from './techstack-physics.js';
import { bakeSphereTexture, rasterizeLogo, resolveColor } from './techstack-textures.js';

// ---------------------------------------------------------------
// Einstellungen
// ---------------------------------------------------------------

const NARROW_WIDTH = 640; // px: darunter gilt das Mobile-Layout
const LOGO_BALLS = { wide: 24, narrow: 18 }; // auf alle Technologien verteilt, jede mehrfach
const ACCENT_BALLS = { wide: 4, narrow: 3 }; // schlichte Kugeln in --accent für Tiefe
const SHADOW_MAP_SIZE = { wide: 1024, narrow: 512 }; // Handys: günstigere Schatten
const POINTER_RADIUS = { wide: 1.1, narrow: 0.7 }; // unsichtbare Zeiger-Kugel (Welt-Einheiten)

// Anteil der Bühnenbreite für den Haufen: schmal 74 %, ab 1440 px Breite 46 %
const PILE_SHARE = { atWidth: [375, 1440], share: [0.74, 0.46] };
const PACKING = 0.8; // wie dicht der Haufen von vorne wirkt (Kugeln überlappen in der Tiefe)
const TITLE_OVERLAP = 0.15; // so viel einer Titelzeile verdecken die Kugeln (nur der untere Rand)

const BALL_COLOR = '#ffffff';
const FALLBACK_ACCENT = '#2f55d4';
const GLOSS = { roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 };
const FIELD_OF_VIEW = 26; // enger Bildwinkel: kaum Verzerrung am Rand, wirkt ruhig
const SUN_DIRECTION = new THREE.Vector3(-0.4, 0.6, 0.7).normalize();

const RELEASE_SHARE = 0.5; // Kugeln fallen, sobald die halbe Sektion sichtbar ist
const SETTLE_STEPS = 600; // vorgerechnete Schritte für das ruhende Bild (10 s)
const REST_FRAMES = 90; // so viele ruhige Frames, dann schläft die Schleife
const MAX_FRAME_TIME = 1 / 30; // nach einem Ruckler nicht riesige Sprünge rechnen
const RIGHTING_RATE = 1.6; // wie schnell sich ruhende Kugeln zum Betrachter drehen

// Wiederverwendete Objekte, damit pro Frame kein Müll für den Garbage Collector entsteht
const AXIS = new THREE.Vector3();
const SPIN = new THREE.Quaternion();
const FLIP = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

// ---------------------------------------------------------------
// Hilfsfunktionen
// ---------------------------------------------------------------

// Zufall mit festem Startwert: Der Haufen sieht bei jedem Besuch gleich aus
function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let r = Math.imul(state ^ (state >>> 15), 1 | state);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function smoothstep(edge0, edge1, value) {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------
// Szene
// ---------------------------------------------------------------

export class TechstackScene {
  constructor({ section, stage, title, technologies, onFail }) {
    this.section = section;
    this.stage = stage;
    this.title = title;
    this.technologies = technologies;
    this.onFail = onFail;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Anzahl der Kugeln wird einmal festgelegt; bei Grössenänderung passt nur die Kamera an
    this.layout = stage.clientWidth < NARROW_WIDTH ? 'narrow' : 'wide';

    this.pile = new BallPile();
    this.meshes = [];
    this.restingPoses = [];
    this.pileHalfWidth = 1;
    this.pileHalfHeight = 1;
    this.view = { width: 1, height: 1, top: 0 };

    this.visible = false;
    this.released = false;
    this.failed = false;
    this.rotationsSettled = false;
    this.frameId = 0;
    this.lastTime = 0;
    this.restFrames = 0;
    this.frame = this.frame.bind(this);
  }

  async start() {
    this.createRenderer();
    this.createScene();
    const materials = await this.createMaterials();
    this.createBalls(materials);
    this.fit();
    this.bindPointer();
    this.observe();
    // Bei reduzierter Bewegung gibt es kein Hereinfallen, nur das ruhende Bild
    if (this.reducedMotion.matches) {
      this.release();
    }
  }

  createRenderer() {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    // Mehr als doppelte Auflösung sieht man kaum, kostet aber viel Grafikleistung
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    // Neutral-Tonemapping lässt Markenfarben und Weiss so, wie sie gemeint sind
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.VSMShadowMap;

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      this.fail();
    });
    this.stage.append(canvas);
    this.renderer = renderer;
  }

  createScene() {
    this.scene = new THREE.Scene();

    // Weiches Studiolicht als Spiegelung: gibt den Kugeln Glanz und Form
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    this.scene.environmentIntensity = 0.55;

    this.camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 200);

    // Gerichtetes Licht von links oben: helle Kappe, dunkle Unterseite, Schatten
    // zwischen den Kugeln. Auf weissem Grund wirken die Kugeln erst so plastisch.
    const sun = new THREE.DirectionalLight('#ffffff', 2.1);
    sun.castShadow = true;
    sun.shadow.mapSize.setScalar(SHADOW_MAP_SIZE[this.layout]);
    // Weiche Schatten (VSM): eher Studiolicht als harte Sonne
    sun.shadow.radius = 10;
    sun.shadow.blurSamples = 16;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
    this.sun = sun;

    // Unsichtbare Wand hinter dem Haufen, die nur den Schatten der Kugeln zeigt
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.065 }));
    wall.receiveShadow = true;
    wall.position.z = -2;
    this.scene.add(wall);
    this.wall = wall;
  }

  async createMaterials() {
    const anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

    const logoMaterials = await Promise.all(
      this.technologies.map(async (technology) => {
        let logo = null;
        try {
          const color = resolveColor(technology.color, this.section, '#000000');
          const backdrop = technology.backdrop
            ? resolveColor(technology.backdrop, this.section, '#000000')
            : null;
          logo = await rasterizeLogo(technology.iconUrl, color, backdrop);
        } catch (error) {
          // Ein fehlendes Logo soll nicht die ganze Szene kippen: Kugel bleibt dann leer
          console.warn(`Techstack: Logo für ${technology.name} nicht geladen`, error);
        }
        const texture = new THREE.CanvasTexture(bakeSphereTexture(logo, BALL_COLOR));
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = anisotropy;
        return new THREE.MeshPhysicalMaterial({ map: texture, ...GLOSS });
      }),
    );

    const accent = resolveColor('var(--accent)', this.section, FALLBACK_ACCENT);
    const accentMaterial = new THREE.MeshPhysicalMaterial({ color: accent, ...GLOSS });
    return { logoMaterials, accentMaterial };
  }

  createBalls({ logoMaterials, accentMaterial }) {
    const random = createRandom(2026);
    const specs = [];
    // Bei mehr Technologien gibt es pro Technologie weniger Kugeln: Die Gesamtzahl bleibt ähnlich
    const perTechnology = Math.max(1, Math.round(LOGO_BALLS[this.layout] / logoMaterials.length));
    for (const material of logoMaterials) {
      for (let i = 0; i < perTechnology; i++) {
        specs.push({ material, radius: 0.88 + random() * 0.26 });
      }
    }
    for (let i = 0; i < ACCENT_BALLS[this.layout]; i++) {
      specs.push({ material: accentMaterial, radius: 0.62 + random() * 0.16 });
    }
    shuffle(specs, random);

    // Eine Geometrie für alle Kugeln; die Grösse kommt über die Skalierung
    const geometry = new THREE.SphereGeometry(1, 48, 32);
    for (const spec of specs) {
      const mesh = new THREE.Mesh(geometry, spec.material);
      mesh.scale.setScalar(spec.radius);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // Ruhelage: Logo leicht schräg zum Betrachter, wahlweise Vorder- oder Rückseite
      const tilt = new THREE.Quaternion().setFromEuler(
        new THREE.Euler((random() - 0.5) * 0.5, (random() - 0.5) * 0.8, (random() - 0.5) * 0.4),
      );
      const flipped = tilt.clone().multiply(FLIP);
      this.restingPoses.push([tilt, flipped]);
      mesh.quaternion.copy(random() < 0.5 ? tilt : flipped);

      this.scene.add(mesh);
      this.meshes.push(mesh);
      this.pile.addBall({ radius: spec.radius });
    }

    // Fläche des Haufens von vorne gesehen: Grundlage für den Kamera-Massstab
    this.pileArea = specs.reduce((sum, spec) => sum + Math.PI * spec.radius ** 2, 0) * PACKING;
  }

  // Kamera so einstellen, dass der Haufen unabhängig von der Bildschirmgrösse
  // gleich wirkt. Die Physik rechnet immer in denselben Einheiten.
  fit() {
    const width = this.stage.clientWidth;
    const height = this.stage.clientHeight;
    if (!width || !height) {
      return;
    }
    this.renderer.setSize(width, height, false);
    this.layout = width < NARROW_WIDTH ? 'narrow' : 'wide';
    this.pile.pointer.radius = POINTER_RADIUS[this.layout];

    // Haufen als Ellipse: immer etwas breiter als hoch, auf breiten Bildschirmen deutlich
    const aspect = THREE.MathUtils.clamp((width / height) * 0.95, 1.15, 1.5);
    this.pile.setAspect(aspect);
    const halfHeight = Math.sqrt(this.pileArea / (Math.PI * aspect));
    const halfWidth = halfHeight * aspect;
    this.pileHalfWidth = halfWidth;
    this.pileHalfHeight = halfHeight;

    // Massstab: Anteil der Breite (schmale Bildschirme mehr), aber höchstens die halbe Höhe
    const [narrowWidth, wideWidth] = PILE_SHARE.atWidth;
    const progress = THREE.MathUtils.clamp((width - narrowWidth) / (wideWidth - narrowWidth), 0, 1);
    const share = THREE.MathUtils.lerp(PILE_SHARE.share[0], PILE_SHARE.share[1], progress);
    const pixelsPerUnit = Math.min((width * share) / (2 * halfWidth), (height * 0.5) / (2 * halfHeight));
    const viewHeight = height / pixelsPerUnit;

    // Mitte des Haufens knapp unter dem Titel, damit die Kugeln ihn unten überdecken
    let centerY = height * 0.6;
    if (this.title) {
      const titleBox = this.title.getBoundingClientRect();
      const stageBox = this.stage.getBoundingClientRect();
      const lineHeight = parseFloat(getComputedStyle(this.title).fontSize) || 0;
      centerY = titleBox.bottom - stageBox.top - lineHeight * TITLE_OVERLAP + halfHeight * pixelsPerUnit;
    }
    centerY = Math.min(centerY, height - halfHeight * pixelsPerUnit * 1.15);
    const offsetY = (centerY - height / 2) / pixelsPerUnit;

    const distance = viewHeight / 2 / Math.tan(THREE.MathUtils.degToRad(FIELD_OF_VIEW / 2));
    this.camera.aspect = width / height;
    this.camera.position.set(0, offsetY, distance);
    this.camera.updateProjectionMatrix();
    this.view = { width: viewHeight * this.camera.aspect, height: viewHeight, top: offsetY + viewHeight / 2 };

    // Schattenbereich deckt das ganze Bild ab (plus Rand für Kugeln knapp oberhalb),
    // sonst bekämen hereinfallende Kugeln abgeschnittene Schatten
    const reach = Math.hypot(this.view.width, viewHeight) / 2 + 2;
    const shadowCamera = this.sun.shadow.camera;
    Object.assign(shadowCamera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 80 });
    shadowCamera.updateProjectionMatrix();
    this.sun.target.position.set(0, offsetY, 0);
    this.sun.position.copy(SUN_DIRECTION).multiplyScalar(30).add(this.sun.target.position);

    // Schattenwand deckt das ganze Bild ab (sie liegt weiter hinten, daher grösser)
    this.wall.position.y = offsetY;
    this.wall.scale.set(this.view.width * 1.4, viewHeight * 1.4, 1);
  }

  // Erstes Erscheinen: Kugeln von oben hereinfallen lassen
  release() {
    if (this.released) {
      return;
    }
    this.released = true;
    const random = createRandom(7);

    if (this.reducedMotion.matches) {
      this.placeAsPile(random);
      this.settle();
      return;
    }

    const spread = Math.min(this.view.width * 0.8, this.pileHalfWidth * 2.2);
    this.pile.balls.forEach((ball, index) => {
      ball.x = (random() - 0.5) * spread;
      ball.y = this.view.top + ball.radius + index * 0.3 + random() * 1.5;
      ball.z = (random() - 0.5) * 2 * this.pile.depth;
      ball.vx = 0;
      ball.vy = -7 - random() * 5;
      ball.vz = 0;
    });
    this.wake();
  }

  // Startlage für das ruhende Bild: Kugeln als Sonnenblumen-Spirale in der
  // Haufen-Ellipse. Gleichmässiger als Zufall, so klumpen keine Farben zusammen.
  placeAsPile(random) {
    const count = this.pile.balls.length;
    this.pile.balls.forEach((ball, index) => {
      const angle = index * GOLDEN_ANGLE;
      const distance = Math.sqrt((index + 0.5) / count);
      ball.x = Math.cos(angle) * distance * this.pileHalfWidth;
      ball.y = Math.sin(angle) * distance * this.pileHalfHeight;
      ball.z = (random() - 0.5) * 2 * this.pile.depth;
      ball.vx = 0;
      ball.vy = 0;
      ball.vz = 0;
    });
  }

  // Reduzierte Bewegung: Simulation ohne Anzeige vorrechnen, dann ein Standbild
  settle() {
    this.pause();
    this.pile.clearPointer();
    for (let i = 0; i < SETTLE_STEPS; i++) {
      this.advance(1 / 60);
    }
    this.render();
  }

  advance(dt) {
    this.pile.step(dt);
    this.updateRotations(dt);
  }

  // Kugeln rollen passend zur Bewegung, als lägen sie auf einer Fläche hinter dem
  // Haufen. Kommen sie zur Ruhe, drehen sie ihr Logo langsam wieder nach vorne.
  updateRotations(dt) {
    let settled = true;

    this.pile.balls.forEach((ball, index) => {
      const quaternion = this.meshes[index].quaternion;
      const speed = Math.hypot(ball.vx, ball.vy);
      if (speed > 1e-4) {
        AXIS.set(-ball.vy / speed, ball.vx / speed, 0);
        SPIN.setFromAxisAngle(AXIS, (speed / ball.radius) * dt);
        quaternion.premultiply(SPIN);
      }

      const [front, back] = this.restingPoses[index];
      const target = Math.abs(quaternion.dot(front)) >= Math.abs(quaternion.dot(back)) ? front : back;
      const calm = 1 - smoothstep(0.4, 2.5, speed);
      if (calm > 0) {
        quaternion.slerp(target, 1 - Math.exp(-RIGHTING_RATE * calm * dt));
      }
      if (quaternion.angleTo(target) > 0.02) {
        settled = false;
      }
    });

    this.rotationsSettled = settled;
  }

  render() {
    this.pile.balls.forEach((ball, index) => {
      this.meshes[index].position.set(ball.x, ball.y, ball.z);
    });
    this.renderer.render(this.scene, this.camera);
  }

  // ---------------------------------------------------------------
  // Render-Schleife: läuft nur, wenn es etwas zu sehen gibt
  // ---------------------------------------------------------------

  canRun() {
    return (
      this.visible && this.released && !this.failed && !document.hidden && !this.reducedMotion.matches
    );
  }

  wake() {
    this.restFrames = 0;
    if (this.frameId || !this.canRun()) {
      return;
    }
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.frame);
  }

  pause() {
    cancelAnimationFrame(this.frameId);
    this.frameId = 0;
  }

  frame(now) {
    this.frameId = 0;
    const dt = Math.min(Math.max(now - this.lastTime, 0) / 1000, MAX_FRAME_TIME);
    this.lastTime = now;
    this.advance(dt);
    this.render();

    // Ruht alles, schläft die Schleife, bis Zeiger oder Grössenänderung sie wecken
    const calm = this.pile.isResting() && this.rotationsSettled;
    this.restFrames = calm ? this.restFrames + 1 : 0;
    if (this.restFrames < REST_FRAMES && this.canRun()) {
      this.frameId = requestAnimationFrame(this.frame);
    }
  }

  fail() {
    this.failed = true;
    this.pause();
    this.onFail?.();
  }

  // ---------------------------------------------------------------
  // Zeiger und Beobachter
  // ---------------------------------------------------------------

  bindPointer() {
    const canvas = this.renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    let touching = false;

    const move = (event) => {
      if (!this.released || this.reducedMotion.matches) {
        return;
      }
      // Bildschirmposition → Strahl aus der Kamera → Schnittpunkt mit der Ebene z = 0
      const box = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        -((event.clientY - box.top) / box.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, this.camera);
      if (raycaster.ray.intersectPlane(plane, hit)) {
        this.pile.setPointer(hit.x, hit.y);
        this.wake();
      }
    };

    const end = (event) => {
      // Maus: Loslassen der Taste ändert nichts, der Zeiger schiebt weiter
      if (event.pointerType === 'mouse' && event.type === 'pointerup') {
        return;
      }
      touching = false;
      this.pile.clearPointer();
      this.wake();
    };

    // Touch schiebt nur bei Tippen oder Ziehen. Kein preventDefault: Dank
    // touch-action: pan-y (CSS) scrollt senkrechtes Wischen weiterhin die Seite.
    canvas.addEventListener('pointerdown', (event) => {
      touching = event.pointerType !== 'mouse';
      move(event);
    });
    canvas.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse' || touching) {
        move(event);
      }
    });
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
      canvas.addEventListener(type, end);
    }
  }

  observe() {
    // Sichtbarkeit: Schleife nur, solange die Sektion im Bild ist
    const visibility = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
        const needed = Math.min(entry.boundingClientRect.height, window.innerHeight) * RELEASE_SHARE;
        if (!this.released && entry.intersectionRect.height >= needed) {
          this.release();
        }
        if (this.visible) {
          this.wake();
        } else {
          // Weggescrollt: Zeiger vergessen, sonst schiebt er beim Zurückkommen an alter Stelle
          this.pile.clearPointer();
          this.pause();
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );
    visibility.observe(this.section);

    // Grösse: auch der Titel, denn er wächst, sobald die Webfont geladen ist
    const resize = new ResizeObserver(() => {
      this.fit();
      // setSize leert das Canvas, darum sofort neu zeichnen (kein Flackern)
      if (this.released) {
        this.render();
      }
      this.wake();
    });
    resize.observe(this.stage);
    if (this.title) {
      resize.observe(this.title);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.wake();
      }
    });

    // Einstellung kann sich ändern, während die Seite offen ist
    this.reducedMotion.addEventListener('change', () => {
      if (this.reducedMotion.matches) {
        if (this.released) {
          this.settle();
        }
      } else {
        this.wake();
      }
    });
  }
}
