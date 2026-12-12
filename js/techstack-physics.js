// Einfache 2,5D-Physik für den Kugelhaufen der Techstack-Sektion.
// Bewusst ohne Physik-Bibliothek: Für rund 30 Kugeln genügen wenige Regeln
// (Zug zur Mitte, Bremsen, Kugeln auseinanderschieben), und die Seite spart viel JavaScript.
// Das Modul kennt weder DOM noch Three.js, nur Zahlen. Deshalb lässt sich
// der Haufen auch ohne Anzeige vorrechnen (ruhendes Bild bei reduzierter Bewegung).
//
// Verfahren: positionsbasierte Dynamik. Erst bewegen, dann Überlappungen
// auflösen, und die Geschwindigkeit danach aus der tatsächlichen Verschiebung
// ableiten. So kommt ein gestauchter Haufen wirklich zur Ruhe (kein Zittern)
// und ein Stoss des Zeigers überträgt sich ganz natürlich als Schwung.

// Kleine Teilschritte, damit schnelle Kugeln nicht durcheinander hindurchrutschen
const MAX_SUBSTEP = 1 / 120;

// Bis zu diesem Abstand von der Mitte wirkt der Zug wie eine weiche Feder,
// weiter aussen mit fester Stärke. Verhindert Zittern genau in der Mitte.
const SOFT_RADIUS = 1.5;

// Höchstens so schnell (Einheiten/s) drückt der Zeiger eine Kugel aus dem Weg
const POINTER_PUSH_SPEED = 9;

// Unterhalb dieser Geschwindigkeit bremst eine Kugel zusätzlich (Haftreibung)
const CREEP_SPEED = 0.5;
const CREEP_DAMPING = 8;

function lerp(from, to, t) {
  return from + (to - from) * t;
}

export class BallPile {
  constructor({
    pull = 20, // Zug zur Mitte in Einheiten/s²
    damping = 3, // Bremsung pro Sekunde, beruhigt den Haufen
    depth = 0.8, // maximale Tiefe |z|: hält den Haufen flach (2,5D)
    iterations = 6, // Durchläufe der Kollisionsauflösung pro Teilschritt
    maxSpeed = 20, // Obergrenze, damit ein Gedränge niemanden aus dem Bild schiesst
  } = {}) {
    Object.assign(this, { pull, damping, depth, iterations, maxSpeed });
    this.balls = [];
    this.pointer = { active: false, x: 0, y: 0, lastX: 0, lastY: 0, radius: 1 };
    // Noch nicht simulierte Zeit: Teilschritte haben immer dieselbe Länge
    this.pending = 0;
    this.setAspect(1);
  }

  // Seitenverhältnis des Haufens (Breite : Höhe). Zieht die Mitte in y stärker
  // als in x, wird der Haufen breit und flach – passend zu breiten Bildschirmen.
  // In z zieht sie am stärksten, damit der Haufen eine dünne Scheibe bleibt.
  setAspect(aspect) {
    this.weightX = 1;
    // Hoch 4, weil sich so wenige Kugeln nur zögerlich zur Ellipse formen
    this.weightY = aspect ** 4;
    this.weightZ = 4;
  }

  addBall({ x = 0, y = 0, z = 0, vx = 0, vy = 0, vz = 0, radius = 1 }) {
    // Masse wächst mit dem Volumen: Grosse Kugeln lassen sich schwerer verdrängen
    const ball = { x, y, z, vx, vy, vz, radius, invMass: 1 / radius ** 3, startX: x, startY: y, startZ: z };
    this.balls.push(ball);
    return ball;
  }

  // Der Zeiger ist eine unsichtbare Kugel auf der Ebene z = 0. In der Tiefe
  // zählt er wie ein Zylinder, sonst könnten Kugeln vor oder hinter ihm durchschlüpfen.
  setPointer(x, y) {
    const pointer = this.pointer;
    if (!pointer.active) {
      // Beim Wiedereintritt nicht vom alten Standort her durch den Haufen fegen
      pointer.lastX = x;
      pointer.lastY = y;
    }
    pointer.active = true;
    pointer.x = x;
    pointer.y = y;
  }

  clearPointer() {
    this.pointer.active = false;
  }

  // Feste Teilschritte statt dt / n: Schwankt die Bildrate leicht, wechselte
  // sonst die Schrittweite von Frame zu Frame. Die daraus berechnete
  // Geschwindigkeit zitterte dann über der Ruheschwelle, und die
  // Render-Schleife schlief nie ein.
  step(dt) {
    if (!(dt > 0)) {
      return;
    }
    this.pending += dt;
    const steps = Math.floor(this.pending / MAX_SUBSTEP);
    if (steps === 0) {
      return;
    }
    this.pending -= steps * MAX_SUBSTEP;
    const h = MAX_SUBSTEP;
    const pointer = this.pointer;

    for (let i = 1; i <= steps; i++) {
      this.integrate(h);

      // Zeiger zwischen letzter und aktueller Position einblenden, damit eine
      // schnelle Mausbewegung nicht über Kugeln hinwegspringt
      if (pointer.active) {
        const t = i / steps;
        this.collidePointer(lerp(pointer.lastX, pointer.x, t), lerp(pointer.lastY, pointer.y, t), h);
      }
      for (let k = 0; k < this.iterations; k++) {
        this.collideBalls();
      }

      this.updateVelocities(h);
    }
    pointer.lastX = pointer.x;
    pointer.lastY = pointer.y;
  }

  // Kräfte anwenden und Positionen vorläufig fortschreiben
  integrate(h) {
    const { weightX, weightY, weightZ, pull, depth } = this;
    const decay = Math.exp(-this.damping * h);
    const soft = SOFT_RADIUS * SOFT_RADIUS;

    for (const ball of this.balls) {
      ball.startX = ball.x;
      ball.startY = ball.y;
      ball.startZ = ball.z;

      // Gradient von sqrt(wx·x² + wy·y² + wz·z² + s²): aussen konstant, innen federnd
      const distance = Math.sqrt(
        weightX * ball.x * ball.x + weightY * ball.y * ball.y + weightZ * ball.z * ball.z + soft,
      );
      const strength = (pull / distance) * h;
      ball.vx = (ball.vx - weightX * ball.x * strength) * decay;
      ball.vy = (ball.vy - weightY * ball.y * strength) * decay;
      ball.vz = (ball.vz - weightZ * ball.z * strength) * decay;

      ball.x += ball.vx * h;
      ball.y += ball.vy * h;
      // Harte Grenze in der Tiefe: Der Haufen bleibt 2,5D
      ball.z = Math.max(-depth, Math.min(depth, ball.z + ball.vz * h));
    }
  }

  // Überlappende Kugeln auseinanderschieben. Bei rund 30 Kugeln reicht der
  // Vergleich jeder mit jeder (435 Paare); ein Raster lohnt sich erst bei viel mehr.
  collideBalls() {
    const balls = this.balls;

    for (let i = 0; i < balls.length; i++) {
      const a = balls[i];
      for (let j = i + 1; j < balls.length; j++) {
        const b = balls[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const minDistance = a.radius + b.radius;
        const distanceSq = dx * dx + dy * dy + dz * dz;
        if (distanceSq >= minDistance * minDistance) {
          continue;
        }

        const distance = Math.sqrt(distanceSq);
        // Liegen zwei Kugeln exakt aufeinander, gibt es keine Richtung: dann nach oben
        const nx = distance > 1e-6 ? dx / distance : 0;
        const ny = distance > 1e-6 ? dy / distance : 1;
        const nz = distance > 1e-6 ? dz / distance : 0;

        // Leichte Kugeln weichen stärker aus als schwere
        const overlap = minDistance - distance;
        const totalInvMass = a.invMass + b.invMass;
        const shareA = (overlap * a.invMass) / totalInvMass;
        const shareB = (overlap * b.invMass) / totalInvMass;
        a.x -= nx * shareA;
        a.y -= ny * shareA;
        a.z -= nz * shareA;
        b.x += nx * shareB;
        b.y += ny * shareB;
        b.z += nz * shareB;
      }
    }
  }

  // Der Zeiger ist unendlich schwer: Er schiebt, wird aber nie selbst geschoben.
  // Er drückt eine Kugel höchstens mit POINTER_PUSH_SPEED weg (eigener Schwung
  // eingerechnet). Sonst würde ein Tipp mitten in den Haufen die Kugeln
  // schlagartig herausdrücken und aus dem Bild schleudern.
  collidePointer(px, py, h) {
    const radius = this.pointer.radius;
    const maxPush = POINTER_PUSH_SPEED * h;

    for (const ball of this.balls) {
      const dx = ball.x - px;
      const dy = ball.y - py;
      const minDistance = ball.radius + radius;
      const distanceSq = dx * dx + dy * dy;
      if (distanceSq >= minDistance * minDistance) {
        continue;
      }
      const distance = Math.sqrt(distanceSq);
      const nx = distance > 1e-6 ? dx / distance : 0;
      const ny = distance > 1e-6 ? dy / distance : 1;
      // Strecke, die die Kugel in diesem Teilschritt schon vom Zeiger weg geflogen ist
      const alreadyMoved = (ball.x - ball.startX) * nx + (ball.y - ball.startY) * ny;
      const push = Math.min(minDistance - distance, Math.max(0, maxPush - alreadyMoved));
      ball.x += nx * push;
      ball.y += ny * push;
    }
  }

  // Geschwindigkeit = tatsächliche Verschiebung in diesem Teilschritt.
  // Wird eine Kugel vom Nachbarn zurückgedrückt, verliert sie ihren Schwung.
  updateVelocities(h) {
    const { depth, maxSpeed } = this;
    const creepDecay = Math.exp(-CREEP_DAMPING * h);

    for (const ball of this.balls) {
      ball.z = Math.max(-depth, Math.min(depth, ball.z));
      ball.vx = (ball.x - ball.startX) / h;
      ball.vy = (ball.y - ball.startY) / h;
      ball.vz = (ball.z - ball.startZ) / h;

      const speed = Math.hypot(ball.vx, ball.vy, ball.vz);
      if (speed < CREEP_SPEED) {
        // Wie Haftreibung: Ganz langsame Kugeln bremsen stark. Sonst rutscht
        // der Haufen noch sekundenlang millimeterweise nach.
        ball.vx *= creepDecay;
        ball.vy *= creepDecay;
        ball.vz *= creepDecay;
      } else if (speed > maxSpeed) {
        const scale = maxSpeed / speed;
        ball.vx *= scale;
        ball.vy *= scale;
        ball.vz *= scale;
      }
    }
  }

  // Ruht der Haufen? Dann kann die Render-Schleife schlafen gehen.
  isResting(threshold = 0.05) {
    const limit = threshold * threshold;
    return this.balls.every(
      (ball) => ball.vx * ball.vx + ball.vy * ball.vy + ball.vz * ball.vz < limit,
    );
  }
}
