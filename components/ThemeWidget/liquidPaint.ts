/* Changes the theme like spilled paint. The browser keeps a picture of the old page (a view transition),
   and a wave of paint runs from the clicked button over the screen with the new page behind it.
   Browsers that can't do this, and visitors who ask for less movement, get the new theme at once. */

const DURATION = 1700; // ms
const THICKNESS = 150; // of the wave of paint, in px
const CELL = 16; // distance between two points of the grid, in px
const MARGIN = 2; // grid points outside the screen, on each side

/* ---------- where the paint is at which moment ---------- */

/* Times run from 0 at the button to about 1 in the furthest corner, for every point of the grid. */
interface Spill {
  cols: number;
  rows: number;
  reach: number; // px from the button to the furthest corner
  wet: Float32Array; // when the paint arrives
  open: Float32Array; // when the new page is shown, still under the paint
  dry: Float32Array; // when the paint is gone
  end: number;
}

function makeNoise() {
  const values = Float32Array.from({ length: 4096 }, Math.random);
  const at = (x: number, y: number) => values[(x * 57 + y * 1131) & 4095];
  const smooth = (v: number) => v * v * (3 - 2 * v);

  return (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y), u = smooth(x - ix), v = smooth(y - iy);
    const top = at(ix, iy) * (1 - u) + at(ix + 1, iy) * u;
    const bottom = at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u;
    return (top * (1 - v) + bottom * v) * 2 - 1;
  };
}

function makeSpill(width: number, height: number, x0: number, y0: number): Spill {
  const cols = Math.ceil(width / CELL) + 2 * MARGIN + 2, rows = Math.ceil(height / CELL) + 2 * MARGIN + 2;
  const reach = Math.hypot(Math.max(x0, width - x0), Math.max(y0, height - y0));
  const wet = new Float32Array(cols * rows), open = new Float32Array(cols * rows), dry = new Float32Array(cols * rows);
  const noise = makeNoise();

  /* the front runs ahead in tongues, which get wider further from the button */
  const front = (x: number, y: number) => {
    const dx = x - x0, dy = y - y0, r = Math.hypot(dx, dy) || 1;
    const k = 2.6 + r / 330, u = (dx / r) * k + 40, v = (dy / r) * k + 40;
    const detail = Math.min(1, r / 600);
    const tongues = noise(u, v) * 0.62
      + noise(u * 2.3 + 9, v * 2.3) * 0.28 * detail
      + noise(u * 5 + 3, v * 5 + 7) * 0.1 * detail;
    return (r / reach) * (1 + tongues * (0.2 + 0.1 * detail));
  };

  /* drops that fly ahead and land before the wave gets there */
  const drops = Array.from({ length: Math.round(10 + (width * height) / 110000) }, () => {
    const x = Math.random() * width, y = Math.random() * height, size = 7 + Math.random() ** 2.5 * 46;
    return { x, y, size, lands: front(x, y) - (0.03 + Math.random() * 0.11) - size / reach };
  }).filter(drop => drop.lands > 0.05);

  let end = 0;
  for (let j = 0, n = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++, n++) {
      const x = (i - MARGIN) * CELL, y = (j - MARGIN) * CELL;
      const arrives = front(x, y), thick = (THICKNESS / reach) * (1 + 0.45 * noise(x / 210, y / 210));

      let time = arrives;
      for (const drop of drops) {
        const dx = Math.abs(x - drop.x), dy = Math.abs(y - drop.y), limit = drop.size * 5;
        if (dx > limit || dy > limit) continue;
        const far = Math.sqrt(dx * dx + dy * dy) / drop.size;
        const own = drop.lands + far * far * 0.014 + Math.max(0, far - 1) * 0.06;
        /* the earlier of the two, with a soft joint, so a drop flows into the wave */
        const joint = Math.max(0, 1 - Math.abs(time - own) / 0.022);
        time = Math.min(time, own) - joint * joint * 0.0055;
      }

      wet[n] = time;
      open[n] = arrives + thick * 0.4;
      dry[n] = arrives + thick;
      end = Math.max(end, dry[n]);
      /* the outermost points stay closed, so every outline is a closed ring */
      if (!i || !j || i === cols - 1 || j === rows - 1) open[n] = 99;
    }
  }
  return { cols, rows, reach, wet, open, dry, end };
}

/* a splash at first, then thick and slower */
const progress = (share: number) => 1 - (1 - share) ** 1.55;

/* ---------- outline of the new page ---------- */

/* For every mix of open corners of a grid square (8 top left, 4 top right, 2 bottom right, 1 bottom left):
   the sides where the outline enters and leaves it. 0 top, 1 right, 2 bottom, 3 left. */
const SIDES = [[], [2, 3], [1, 2], [1, 3], [0, 1], [0, 1, 2, 3], [0, 2], [0, 3], [3, 0], [2, 0], [3, 0, 1, 2], [1, 0], [3, 1], [2, 1], [3, 2], []];

function makeOutline({ cols, rows, open }: Spill, left: number, top: number) {
  /* every side of a square has its own number: the point it starts from, twice, plus 1 if it runs down */
  const next = new Int32Array(cols * rows * 2).fill(-1);
  const xs = new Float32Array(next.length), ys = new Float32Array(next.length);

  const cross = (square: number, side: number, time: number) => {
    const from = side === 1 ? square + 1 : side === 2 ? square + cols : square;
    const down = side % 2, id = from * 2 + down;
    const share = (time - open[from]) / (open[from + (down ? cols : 1)] - open[from]);
    xs[id] = ((from % cols) - MARGIN + (down ? 0 : share)) * CELL + left;
    ys[id] = (Math.floor(from / cols) - MARGIN + (down ? share : 0)) * CELL + top;
    return id;
  };

  return (time: number) => {
    const starts: number[] = [];
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0, n = j * cols; i < cols - 1; i++, n++) {
        const corners = (open[n] < time ? 8 : 0) + (open[n + 1] < time ? 4 : 0)
          + (open[n + cols + 1] < time ? 2 : 0) + (open[n + cols] < time ? 1 : 0);
        const sides = SIDES[corners];
        for (let s = 0; s < sides.length; s += 2) {
          const from = cross(n, sides[s], time);
          next[from] = cross(n, sides[s + 1], time);
          starts.push(from);
        }
      }
    }

    let path = '';
    for (const start of starts) {
      if (next[start] < 0) continue;
      let id = start, ring = '', first = '';
      do {
        const to = next[id];
        next[id] = -1;
        const middle = `${Math.round((xs[id] + xs[to]) / 2)} ${Math.round((ys[id] + ys[to]) / 2)}`;
        if (first) ring += `Q${Math.round(xs[id])} ${Math.round(ys[id])} ${middle}`;
        else first = middle;
        id = to;
      } while (next[id] >= 0);
      path += `M${first}${ring}Q${Math.round(xs[start])} ${Math.round(ys[start])} ${first}Z`;
    }
    return `path("${path || 'M0 0Z'}")`;
  };
}

/* ---------- the paint itself, drawn by the graphics card ---------- */

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0, 1); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D times;       /* r: when the paint arrives, g: when it is gone */
uniform vec2 size, grid;
uniform float time, ratio, reach;
uniform vec3 paintA, paintB;
out vec4 color;

/* reads smoothly between the grid points, so the light on the paint has no corners */
vec2 read(vec2 p) {
  vec2 st = p / ${CELL}.0 + ${MARGIN}.0, i = floor(st), f = st - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3;
  vec2 a = (i - 1.0 + w1 / g0 + 0.5) / grid, b = (i + 1.0 + w3 / g1 + 0.5) / grid;
  return g0.y * (g0.x * texture(times, a).rg + g1.x * texture(times, vec2(b.x, a.y)).rg)
       + g1.y * (g0.x * texture(times, vec2(a.x, b.y)).rg + g1.x * texture(times, b).rg);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / ratio;
  vec2 t = read(p);
  color = vec4(0);
  if (t.g < time || t.r > time + 0.08) return;

  vec2 slope = vec2(read(p + vec2(3, 0)).r - t.r, read(p + vec2(0, 3)).r - t.r) / 3.0;
  float steep = max(length(slope), 0.3 / reach);
  float inside = (time - t.r) / steep;                      /* px behind the front */
  float film = smoothstep(0.0, 70.0, (t.g - time) * reach); /* thins out at the back */
  float edge = clamp(inside * ratio + 0.5, 0.0, 1.0);

  /* a round rim at the front, then slow waves */
  float rim = clamp(inside / 26.0, 0.0, 1.0);
  float tilt = (1.0 - rim) * 1.5 + cos(inside * 0.085) * 0.28 * exp(-inside / 120.0) * rim - (1.0 - film) * 0.5;
  vec3 normal = normalize(vec3(slope / steep * tilt, 1.0));
  vec3 light = normalize(vec3(-0.45, -0.75, 0.75));
  float shine = pow(max(reflect(-light, normal).z, 0.0), 26.0);

  vec3 paint = mix(paintA, paintB, (0.5 + 0.5 * sin(p.x * 0.0021 + p.y * 0.0034 + t.r * 5.0)) * 0.75);
  paint = paint * (0.62 + 0.55 * dot(normal, light)) + shine * 0.75;

  float shadow = (1.0 - edge) * 0.34 * smoothstep(-0.012, 0.0, time - t.r) * film;
  float alpha = edge * film;
  color = vec4(paint * alpha, alpha + shadow * (1.0 - alpha));
}`;

/* a theme variable as red, green and blue from 0 to 1, however it is written (#fff, #ffffff, rgb()) */
function readColor(name: string) {
  const pixel = document.createElement('canvas').getContext('2d')!;
  pixel.fillStyle = getComputedStyle(document.body).getPropertyValue(name).trim();
  pixel.fillRect(0, 0, 1, 1);
  return Array.from(pixel.getImageData(0, 0, 1, 1).data.slice(0, 3), value => value / 255);
}

function makePainter() {
  const canvas = document.createElement('canvas');
  canvas.className = 'paint';
  const gl = canvas.getContext('webgl2', { antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const time = uniform('time');

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  return {
    canvas,
    isLost: () => gl.isContextLost(),
    pour({ cols, rows, reach, wet, dry }: Spill, width: number, height: number) {
      /* sharp on phones, but never more pixels than a large desktop screen has */
      const ratio = Math.min(window.devicePixelRatio, Math.sqrt(2600000 / (width * height)));
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);

      const texels = new Float32Array(cols * rows * 2);
      for (let n = 0; n < wet.length; n++) {
        texels[n * 2] = wet[n];
        texels[n * 2 + 1] = dry[n];
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, cols, rows, 0, gl.RG, gl.FLOAT, texels);
      gl.uniform2f(uniform('size'), canvas.width, canvas.height);
      gl.uniform2f(uniform('grid'), cols, rows);
      gl.uniform1f(uniform('ratio'), ratio);
      gl.uniform1f(uniform('reach'), reach);
    },
    setColors([a, b]: readonly [string, string]) {
      gl.uniform3fv(uniform('paintA'), readColor(a));
      gl.uniform3fv(uniform('paintB'), readColor(b));
    },
    draw(now: number) {
      gl.uniform1f(time, now);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/* ---------- used by the theme widget ---------- */

let painter: ReturnType<typeof makePainter> = null;
let running: ViewTransition | null = null;

const canSpill = () => 'startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Done when the theme panel opens, so the first change starts at once. The browser freezes for a moment
   the first time it moves the pages, so it does that here once with nothing to see. */
export function preparePaint() {
  if (!canSpill() || (painter && !painter.isLost())) return;
  painter = makePainter();
  if (!painter) return;
  const { canvas } = painter;
  const warmUp = document.startViewTransition(() => document.body.append(canvas));
  warmUp.ready.catch(() => { /* skipped by the browser */ });
  warmUp.finished.finally(() => {
    if (!running) canvas.remove();
  });
}

const PAINTS = {
  theme: ['--color-primary', '--color-accent'],
  background: ['--color-bg-card', '--color-bg'],
} as const;

export function spillPaint(button: Element, paint: keyof typeof PAINTS, change: () => void) {
  preparePaint();
  if (!canSpill() || !painter) return change();

  const { canvas, pour, setColors, draw } = painter;
  const width = window.innerWidth, height = window.innerHeight, box = button.getBoundingClientRect();
  const spill = makeSpill(width, height, box.left + box.width / 2, box.top + box.height / 2);
  pour(spill, width, height);
  /* left over when a new colour is picked while the last one is still running */
  canvas.remove();

  const root = document.documentElement;
  const transition = document.startViewTransition(() => {
    change();
    setColors(PAINTS[paint]);
    draw(-1);
    document.body.append(canvas);
  });
  running = transition;

  transition.ready.then(() => {
    /* on phones the browser measures from behind its address bar, so it can place the canvas lower */
    const place = new DOMMatrix(getComputedStyle(root, '::view-transition-group(paint)').transform);
    const outline = makeOutline(spill, place.e, place.f);
    const frames = Math.round(DURATION / 16);
    const clipPath = Array.from({ length: frames + 1 }, (_, i) => outline(progress(i / frames) * spill.end));
    const animation = root.animate({ clipPath }, { duration: DURATION, pseudoElement: '::view-transition-new(root)' });

    let last = performance.now();
    const frame = () => {
      if (running !== transition) return;
      /* after a slow moment the paint goes on from where it was, it never jumps ahead */
      const now = performance.now(), late = now - last - 34;
      last = now;
      if (late > 0) animation.currentTime = Math.max(0, Number(animation.currentTime) - late);
      draw(progress(Math.min(1, Number(animation.currentTime) / DURATION)) * spill.end);
      requestAnimationFrame(frame);
    };
    frame();
  }).catch(() => { /* skipped by the browser, the theme has changed anyway */ });

  /* While a view transition runs, the browser sends every click to the root instead of the page.
     Such a click ends the animation and is then passed on to what is really there. */
  const listeners = new AbortController();
  const { signal } = listeners;
  window.addEventListener('pointerdown', event => {
    if (event.target === root) event.preventDefault(); // no mousedown on the root, it would close the theme panel
  }, { signal, capture: true });
  window.addEventListener('click', event => {
    if (event.target !== root) return;
    transition.skipTransition();
    transition.finished.then(() => {
      const target = document.elementFromPoint(event.clientX, event.clientY);
      if (!(target instanceof HTMLElement)) return;
      target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      if (target.matches('input, textarea')) target.focus();
      target.click();
    });
  }, { signal, capture: true });

  transition.finished.finally(() => {
    listeners.abort();
    if (running !== transition) return;
    running = null;
    canvas.remove();
  });
}
