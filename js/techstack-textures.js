// Logo-Texturen für die Techstack-Kugeln: SVG laden, einfärben und so auf eine
// Kugeltextur rechnen, dass das Logo wie ein Aufkleber vorne und hinten sitzt.
// Reines Canvas, ohne Three.js: Die Szene macht daraus eine CanvasTexture.

// Grösse der Textur und des Logos
const TEXTURE_WIDTH = 1024; // Seitenverhältnis 2:1, wie die UV-Abbildung der Kugel
const LOGO_PIXELS = 320;
const LOGO_HALF_SIZE = 0.58; // halbe Logobreite, gemessen am Kugelradius

// Wandelt jede CSS-Farbe (auch oklch() oder var(--accent)) in #rrggbb um.
// Three.js und SVG-Attribute verstehen nicht alle CSS-Farbformate, ein Canvas schon.
const colorProbe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });

export function resolveColor(value, element, fallback) {
  let color = String(value ?? '').trim();
  const variable = color.match(/^var\(\s*(--[\w-]+)\s*\)$/);
  if (variable) {
    color = getComputedStyle(element).getPropertyValue(variable[1]).trim();
  }
  // Ungültige Werte ignoriert der Browser, dann bleibt die Ersatzfarbe stehen
  colorProbe.fillStyle = fallback;
  colorProbe.fillStyle = color || fallback;
  colorProbe.clearRect(0, 0, 1, 1);
  colorProbe.fillRect(0, 0, 1, 1);
  const [r, g, b] = colorProbe.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

// Lädt ein SVG-Logo, färbt es ein und rastert es auf ein quadratisches Canvas
export async function rasterizeLogo(url, color, backdrop) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url}: HTTP ${response.status}`);
  }
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
  if (svg.nodeName.toLowerCase() !== 'svg') {
    throw new Error(`${url}: keine SVG-Datei`);
  }
  // Ohne feste Grösse zeichnen manche Browser ein SVG gar nicht aufs Canvas
  svg.setAttribute('width', LOGO_PIXELS);
  svg.setAttribute('height', LOGO_PIXELS);
  // Simple Icons haben keine eigene Füllfarbe: Alle Pfade erben diese hier
  svg.setAttribute('fill', color);

  const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
  const blobUrl = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = blobUrl;
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = LOGO_PIXELS;
    canvas.height = LOGO_PIXELS;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    // Hintergrundfläche für Logos mit ausgesparter Schrift (JavaScript: Schrift schwarz)
    if (backdrop) {
      const inset = LOGO_PIXELS * 0.08;
      context.fillStyle = backdrop;
      context.fillRect(inset, inset, LOGO_PIXELS - 2 * inset, LOGO_PIXELS - 2 * inset);
    }
    context.drawImage(image, 0, 0, LOGO_PIXELS, LOGO_PIXELS);
    return context.getImageData(0, 0, LOGO_PIXELS, LOGO_PIXELS);
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

// Bilineares Abtasten mit vormultipliziertem Alpha: keine dunklen Säume am Logorand
function sampleLogo(logo, u, v, result) {
  const { data, width: size } = logo;
  const x0 = Math.floor(u);
  const y0 = Math.floor(v);
  const fx = u - x0;
  const fy = v - y0;
  result.fill(0);

  for (let tap = 0; tap < 4; tap++) {
    const x = x0 + (tap & 1);
    const y = y0 + (tap >> 1);
    if (x < 0 || y < 0 || x >= size || y >= size) {
      continue;
    }
    const weight = (tap & 1 ? fx : 1 - fx) * (tap >> 1 ? fy : 1 - fy);
    const index = (y * size + x) * 4;
    const alpha = data[index + 3] * weight;
    result[0] += data[index] * alpha;
    result[1] += data[index + 1] * alpha;
    result[2] += data[index + 2] * alpha;
    result[3] += alpha;
  }
}

// Malt das Logo so auf die Kugeltextur, als wäre es von vorne und von hinten
// aufprojiziert (wie ein Aufkleber). Direkt auf die 2:1-Textur gemalt würde es
// zur Ober- und Unterkante hin verzerrt.
export function bakeSphereTexture(logo, baseColor) {
  const width = TEXTURE_WIDTH;
  const height = TEXTURE_WIDTH / 2;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.fillStyle = baseColor;
  context.fillRect(0, 0, width, height);
  if (!logo) {
    return canvas;
  }

  const image = context.getImageData(0, 0, width, height);
  const pixels = image.data;
  const size = logo.width;
  const sample = new Float32Array(4);

  // Winkel um die Hochachse pro Spalte nur einmal berechnen
  const cosPhi = new Float32Array(width);
  const sinPhi = new Float32Array(width);
  for (let px = 0; px < width; px++) {
    const phi = ((px + 0.5) / width) * Math.PI * 2;
    cosPhi[px] = Math.cos(phi);
    sinPhi[px] = Math.sin(phi);
  }

  for (let py = 0; py < height; py++) {
    const theta = ((py + 0.5) / height) * Math.PI;
    const y = Math.cos(theta); // Höhe auf der Einheitskugel, 1 = oben
    if (Math.abs(y) >= LOGO_HALF_SIZE) {
      continue;
    }
    const ring = Math.sin(theta);
    const v = (0.5 - y / (2 * LOGO_HALF_SIZE)) * size - 0.5;

    for (let px = 0; px < width; px++) {
      // Gleiche Formel wie THREE.SphereGeometry, damit Textur und Kugel zusammenpassen
      const x = -cosPhi[px] * ring;
      const z = sinPhi[px] * ring;
      // Hinten gespiegelt, damit das Logo auch auf der Rückseite richtig herum steht
      const logoX = z >= 0 ? x : -x;
      if (Math.abs(logoX) >= LOGO_HALF_SIZE) {
        continue;
      }
      const u = (0.5 + logoX / (2 * LOGO_HALF_SIZE)) * size - 0.5;
      sampleLogo(logo, u, v, sample);
      const alpha = sample[3] / 255;
      if (alpha <= 0) {
        continue;
      }
      const index = (py * width + px) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const color = sample[channel] / sample[3];
        pixels[index + channel] = pixels[index + channel] * (1 - alpha) + color * alpha;
      }
    }
  }

  context.putImageData(image, 0, 0);
  return canvas;
}
