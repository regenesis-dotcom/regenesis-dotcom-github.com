/*
 * The Hopf fibration, ported from rcap-showcase (src/components/hopf: instrument.ts, fibration.ts, rotor.ts,
 * stage.tsx) to one plain module, no framework.
 *
 * The 3-sphere is filled entirely by circles (fibres), one over each point of an ordinary sphere, and any two
 * fibres are linked. The fibres over a circle of latitude fill a torus; three latitudes give three nested tori,
 * the three loops (organism, society, civilisation), one inside the other and each linked through the others.
 * Each torus is drawn as an open ribbon of fibres that flow: a fibre is born at one edge, crosses, and dissolves
 * at the other. Fibres project to true circles, so each gets an exact depth gradient (back dim, front bright).
 *
 * Fibre over base (η, φ): z1 = e^{i(t+φ)} sin η, z2 = e^{it} cos η in S³ ⊂ C², projected stereographically
 * from (0, 0, 0, 1) to R³.
 *
 * Motion: the figure holds its resting pose, the view the owner set, and the fibres flow through their ribbons
 * without end; turning the whole would swing the ribbons round and change the eye's shape. A drag (mouse or
 * touch, both axes) turns it by hand; let go and it coasts, then comes home to rest the short way round. Arrow
 * keys push it when focused. Reduced motion: still, but draggable.
 */

const TAU = Math.PI * 2;

/* ------------------------------------------------------------ drawing kit */

/** The object's centre and the drawing units per world unit. */
const CX = 360;
const CY = 380;
const R = 300;
/** Half the depth range every tone ramp spans, in world units. */
const DEPTH = 1;

const f = (n) => n.toFixed(1);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => t * t * (3 - 2 * t);

/** Turn by yaw about the vertical, tilt by pitch toward the viewer, project: screen x, y and depth. */
function project([x, y, z], yaw, pitch) {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
  const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
  return [CX + x1 * R, CY - y2 * R, z2];
}

function path(points, closed = false) {
  let d = "";
  for (let k = 0; k < points.length; k++) d += `${k ? "L" : "M"}${f(points[k][0])} ${f(points[k][1])}`;
  return closed ? `${d}Z` : d;
}

function circle(c, u, v, samples) {
  const out = [];
  for (let k = 0; k <= samples; k++) {
    const t = (TAU * k) / samples;
    const a = Math.cos(t);
    const b = Math.sin(t);
    out.push([c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, c[2] + u[2] * a + v[2] * b]);
  }
  return out;
}

/**
 * The exact depth gradient of a planar circle (centre c, radius vectors u, v) at a pose, spanning depth −DEPTH to
 * +DEPTH, written as det·n/|n|² so it stays finite as the circle turns edge-on. Face-on it has one depth, and the
 * gradient is stretched so the circle sits at that depth's tone.
 */
function planarGrad(c, u, v, yaw, pitch) {
  const C = project(c, yaw, pitch);
  const U = project([c[0] + u[0], c[1] + u[1], c[2] + u[2]], yaw, pitch);
  const V = project([c[0] + v[0], c[1] + v[1], c[2] + v[2]], yaw, pitch);
  const [ux, uy, uz] = [U[0] - C[0], U[1] - C[1], U[2] - C[2]];
  const [vx, vy, vz] = [V[0] - C[0], V[1] - C[1], V[2] - C[2]];
  const det = ux * vy - uy * vx;
  const nx = uz * vy - uy * vz;
  const ny = ux * vz - uz * vx;
  const n2 = nx * nx + ny * ny;
  if (n2 < 1e-9) {
    const t = clamp01((C[2] + DEPTH) / (2 * DEPTH));
    return [C[0], C[1] - 2e5 * t, C[0], C[1] + 2e5 * (1 - t)];
  }
  const s0 = -DEPTH - C[2];
  const s1 = DEPTH - C[2];
  return [C[0] + (s0 * det * nx) / n2, C[1] + (s0 * det * ny) / n2, C[0] + (s1 * det * nx) / n2, C[1] + (s1 * det * ny) / n2];
}

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

/** The circle through three points: its centre and two orthogonal radius vectors (u toward a). */
function circleThrough(a, b, c) {
  const ab = minus(b, a);
  const ac = minus(c, a);
  const n = cross(ab, ac);
  const n2 = dot(n, n);
  const t = cross(n, ab);
  const s = cross(ac, n);
  const k1 = dot(ac, ac) / (2 * n2);
  const k2 = dot(ab, ab) / (2 * n2);
  const centre = [a[0] + t[0] * k1 + s[0] * k2, a[1] + t[1] * k1 + s[1] * k2, a[2] + t[2] * k1 + s[2] * k2];
  const u = minus(a, centre);
  const nn = Math.sqrt(n2);
  const v = cross([n[0] / nn, n[1] / nn, n[2] / nn], u);
  return { c: centre, u, v };
}

/* -------------------------------------------------------------- fibration */

/** Outer to inner: civilisation, society, organism. η sets the torus; `from` and `span` its ribbon; the tone its depth ramp. */
const LOOPS = [
  { eta: 0.25 * Math.PI, from: 0.55, span: 1.15 * Math.PI, tone: [0.03, 0.5] },
  { eta: 0.34 * Math.PI, from: 2.6, span: 1.25 * Math.PI, tone: [0.05, 0.7] },
  { eta: 0.42 * Math.PI, from: 4.4, span: 1.35 * Math.PI, tone: [0.08, 0.95] },
];
const CORE_TONE = [0.04, 0.28];
/** Fibres per torus, and samples per fibre. */
const FIBRES = 20;
const SAMPLES = 96;
/** World units per projected unit. */
const SCALE = 0.4;
/** Seconds for a fibre to cross its ribbon: the figure's only idle motion, so brisker than the showcase's 48 s. */
const CROSS = 24;
/** Share of the ribbon over which a fibre is born and dissolves. */
const EDGE = 0.16;
/** The resting pose the owner set (2026-12-02). */
const REST_YAW = 0.748;
const REST_PITCH = 0.32;
/** Extra tilt toward the viewer on top of the rotor's. */
const LOOK = 0.59;
/** A fibre fainter than this is not counted in the figure's visible extent. */
const SEEN = 0.12;
/** Room round the visible extent, as a share of its larger side. */
const MARGIN = 0.02;

function fibre(eta, phi) {
  const out = [];
  const s = Math.sin(eta);
  const c = Math.cos(eta);
  for (let k = 0; k <= SAMPLES; k++) {
    const t = (k / SAMPLES) * TAU;
    const d = (1 - c * Math.sin(t)) / SCALE;
    out.push([(s * Math.cos(t + phi)) / d, (c * Math.cos(t)) / d, (s * Math.sin(t + phi)) / d]);
  }
  return out;
}

/** Where fibre i sits at time t, as a share of its ribbon (0 at its birth edge). */
const shareAt = (i, t) => (((i / FIBRES + t / CROSS) % 1) + 1) % 1;
const envelope = (share) => smooth(Math.min(1, share / EDGE)) * smooth(Math.min(1, (1 - share) / EDGE));

const ORIGIN = [0, 0, 0];
const CORE = [
  [SCALE, 0, 0],
  [0, 0, SCALE],
];
const CORE_PTS = circle(ORIGIN, CORE[0], CORE[1], 144);

function pose(yaw, look, t) {
  const pitch = look + LOOK;
  const bands = LOOPS.map((loop) =>
    Array.from({ length: FIBRES }, (_, i) => {
      const share = shareAt(i, t);
      const pts = fibre(loop.eta, loop.from + loop.span * share);
      const ring = circleThrough(pts[0], pts[SAMPLES / 3], pts[(2 * SAMPLES) / 3]);
      return {
        d: path(pts.map((p) => project(p, yaw, pitch))),
        grad: planarGrad(ring.c, ring.u, ring.v, yaw, pitch),
        opacity: envelope(share),
      };
    }),
  );
  return {
    bands,
    core: path(CORE_PTS.map((p) => project(p, yaw, pitch)), true),
    coreGrad: planarGrad(ORIGIN, CORE[0], CORE[1], yaw, pitch),
  };
}

/** The window [x, y, width, height] holding the visible extent over a whole turn and the fibres' whole flow. */
function visibleFrame() {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  const pitch = REST_PITCH + LOOK;
  for (let a = 0; a < 48; a++) {
    const yaw = (a / 48) * TAU;
    for (let s = 0; s < 6; s++) {
      const t = (s / 6) * (CROSS / FIBRES);
      for (const loop of LOOPS) {
        for (let i = 0; i < FIBRES; i++) {
          const share = shareAt(i, t);
          if (envelope(share) < SEEN) continue;
          for (const p of fibre(loop.eta, loop.from + loop.span * share)) {
            const [x, y] = project(p, yaw, pitch);
            x0 = Math.min(x0, x);
            y0 = Math.min(y0, y);
            x1 = Math.max(x1, x);
            y1 = Math.max(y1, y);
          }
        }
      }
    }
  }
  const pad = Math.max(x1 - x0, y1 - y0) * MARGIN;
  // Centred on the object's centre, not on its extent: the faint left petals widen the extent, and centring on it
  // set the bright tori about 8% of the figure's width right of the page's axis.
  const hw = Math.max(CX - x0, x1 - CX) + pad;
  const hh = Math.max(CY - y0, y1 - CY) + pad;
  return [CX - hw, CY - hh, 2 * hw, 2 * hh];
}

/** A line fainter than this (its opacity times its depth tone) does not count toward the figure's visible body. */
const READ = 0.25;

/**
 * The figure's visible top and bottom at rest, in drawing units: where its lines are bright enough to read, over
 * the fibres' whole flow. The faint backs of the tori fall outside, as they do to the eye.
 */
function bodyExtent() {
  let [y0, y1] = [Infinity, -Infinity];
  const pitch = REST_PITCH + LOOK;
  for (let s = 0; s < 6; s++) {
    const t = (s / 6) * (CROSS / FIBRES);
    for (const loop of LOOPS) {
      for (let i = 0; i < FIBRES; i++) {
        const share = shareAt(i, t);
        const opacity = envelope(share);
        for (const p of fibre(loop.eta, loop.from + loop.span * share)) {
          const [, y, z] = project(p, REST_YAW, pitch);
          const tone = loop.tone[0] + (loop.tone[1] - loop.tone[0]) * clamp01((z + DEPTH) / (2 * DEPTH));
          if (opacity * tone < READ) continue;
          y0 = Math.min(y0, y);
          y1 = Math.max(y1, y);
        }
      }
    }
  }
  return [y0, y1];
}

/* ------------------------------------------------------------------ rotor */
/*
 * Drag-to-rotate with inertia and a way home: on release the last velocity carries on and decays while the pose
 * returns to rest. Pitch is clamped so it never flips.
 */

/** Radians per CSS pixel of drag. */
const DRAG = 0.005;
/** Velocity half-life after release, ms. */
const HALF_LIFE = 260;
/** Half-life of the pose's return to rest once let go, ms. */
const HOME = 1200;
const PITCH_MIN = -0.9;
const PITCH_MAX = 0.9;
/** Half-life of the shown pose easing toward its target, ms. */
const EASE_MS = 150;
const KEY_SPIN = 0.0025;
const CLICK_SLOP = 5;

const clampPitch = (p) => Math.min(PITCH_MAX, Math.max(PITCH_MIN, p));

/** Advances by dt ms: the throw decays and the pose returns to rest, the yaw the short way round. */
function step(r, dt) {
  if (r.dragging) return;
  const decay = 0.5 ** (dt / HALF_LIFE);
  r.vYaw *= decay;
  r.vPitch *= decay;
  r.yaw += r.vYaw * dt;
  r.pitch = clampPitch(r.pitch + r.vPitch * dt);
  const k = 1 - 0.5 ** (dt / HOME);
  r.yaw += Math.atan2(Math.sin(REST_YAW - r.yaw), Math.cos(REST_YAW - r.yaw)) * k;
  r.pitch += (REST_PITCH - r.pitch) * k;
}

/* ------------------------------------------------------------------ stage */

const NS = "http://www.w3.org/2000/svg";
const make = (name, attrs) => {
  const el = document.createElementNS(NS, name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

function gradient(id, tone) {
  const g = make("linearGradient", { id, gradientUnits: "userSpaceOnUse" });
  g.append(
    make("stop", { offset: 0, "stop-color": "currentColor", "stop-opacity": tone[0] }),
    make("stop", { offset: 1, "stop-color": "currentColor", "stop-opacity": tone[1] }),
  );
  return g;
}

const setGrad = (el, g) => {
  el.setAttribute("x1", f(g[0]));
  el.setAttribute("y1", f(g[1]));
  el.setAttribute("x2", f(g[2]));
  el.setAttribute("y2", f(g[3]));
};

/** Line art in the text colour at one pixel, whatever the drawing's size. */
const ink = (id) => ({ fill: "none", "stroke-width": 1, "vector-effect": "non-scaling-stroke", stroke: `url(#${id})` });

function mount(host) {
  const frame = visibleFrame();
  const svg = make("svg", { viewBox: frame.map(f).join(" "), "aria-hidden": "true", "stroke-linecap": "round" });
  const defs = make("defs", {});
  const grads = [gradient("hopf-c", CORE_TONE)];
  const core = make("path", ink("hopf-c"));
  const fibres = [];
  LOOPS.forEach((loop, j) => {
    for (let i = 0; i < FIBRES; i++) {
      const id = `hopf-${j}-${i}`;
      grads.push(gradient(id, loop.tone));
      fibres.push(make("path", ink(id)));
    }
  });
  defs.append(...grads);
  svg.append(defs, core, ...fibres);
  host.append(svg);

  // The title is sized against the figure (site.css, h1): publish the figure's drawn width, the box's width or its
  // height times the drawing's aspect, whichever binds. Then centre the figure's visible body (bodyExtent) between
  // the title and the line below, as the eye measures it: the faint backs of the tori make the drawing's top look
  // lower than it is, and the footer's block is taller than the title. Positions come from offsets, which the
  // intro's translate does not move, and the shift goes on the SVG alone, so the layout is left as it was.
  const aspect = frame[2] / frame[3];
  const body = bodyExtent();
  const title = document.querySelector("h1");
  const lede = document.querySelector("footer > :first-child");
  const top = (el) => {
    let y = 0;
    for (let e = el; e; e = e.offsetParent) y += e.offsetTop;
    return y;
  };
  const fit = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    const drawnW = Math.min(width, height * aspect);
    const drawnH = drawnW / aspect;
    document.documentElement.style.setProperty("--hopf-w", `${drawnW.toFixed(1)}px`);
    if (!title || !lede) return;
    const figTop = top(host) + (height - drawnH) / 2;
    const scale = drawnH / frame[3];
    const above = figTop + (body[0] - frame[1]) * scale - (top(title) + title.offsetHeight);
    const below = top(lede) - (figTop + (body[1] - frame[1]) * scale);
    svg.style.translate = `0 ${((below - above) / 2).toFixed(1)}px`;
  };
  new ResizeObserver(fit).observe(host);
  // The display face loads after first layout and changes the title's height.
  document.fonts?.ready.then(fit);

  const paint = (yaw, pitch, t) => {
    const p = pose(yaw, pitch, t);
    setGrad(grads[0], p.coreGrad);
    core.setAttribute("d", p.core);
    p.bands.flat().forEach((fb, i) => {
      fibres[i].setAttribute("d", fb.d);
      fibres[i].setAttribute("stroke-opacity", f(fb.opacity));
      setGrad(grads[1 + i], fb.grad);
    });
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rotor = { yaw: REST_YAW, pitch: REST_PITCH, vYaw: 0, vPitch: 0, dragging: false, lastMove: 0 };
  let shownYaw = REST_YAW;
  let shownPitch = REST_PITCH;
  let clock = 0;
  let last = performance.now();
  let raf = 0;
  let pointer = null;

  const update = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    step(rotor, dt);
    const k = 1 - 0.5 ** (dt / EASE_MS);
    shownYaw += (rotor.yaw - shownYaw) * k;
    shownPitch += (rotor.pitch - shownPitch) * k;
    if (!reduced) clock += dt / 1000;
    paint(shownYaw, shownPitch, clock);
    // Under reduced motion the loop sleeps once a drag has settled; otherwise it never does.
    return (
      !reduced ||
      rotor.dragging ||
      Math.abs(rotor.vYaw) + Math.abs(rotor.vPitch) > 1e-6 ||
      Math.abs(REST_PITCH - rotor.pitch) + Math.abs(Math.sin(REST_YAW - rotor.yaw)) > 1e-4 ||
      Math.abs(rotor.yaw - shownYaw) + Math.abs(rotor.pitch - shownPitch) > 1e-4
    );
  };
  const loop = (now) => {
    raf = 0;
    if (update(now) && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const kick = () => {
    if (raf || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  host.addEventListener("pointerdown", (e) => {
    if (pointer || (e.pointerType === "mouse" && e.button !== 0)) return;
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    host.setPointerCapture(e.pointerId);
    Object.assign(rotor, { dragging: true, vYaw: 0, vPitch: 0, lastMove: e.timeStamp });
    kick();
  });
  host.addEventListener("pointermove", (e) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const dx = e.clientX - pointer.x;
    const dy = e.clientY - pointer.y;
    pointer.moved += Math.abs(dx) + Math.abs(dy);
    if (pointer.moved > CLICK_SLOP) host.setAttribute("data-dragging", "");
    const dYaw = dx * DRAG;
    const dPitch = dy * DRAG;
    rotor.yaw += dYaw;
    rotor.pitch = clampPitch(rotor.pitch + dPitch);
    const dt = Math.max(1, e.timeStamp - rotor.lastMove);
    // Smooth the velocity over recent moves, so a jittery last event does not decide the throw.
    rotor.vYaw = rotor.vYaw * 0.4 + (dYaw / dt) * 0.6;
    rotor.vPitch = rotor.vPitch * 0.4 + (dPitch / dt) * 0.6;
    rotor.lastMove = e.timeStamp;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    kick();
  });
  const up = (e) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    pointer = null;
    host.removeAttribute("data-dragging");
    rotor.dragging = false;
    // A pause before letting go means no throw: the turn picks up from rest.
    if (e.timeStamp - rotor.lastMove > 80) rotor.vYaw = rotor.vPitch = 0;
    kick();
  };
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", up);
  host.addEventListener("keydown", (e) => {
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir) return;
    e.preventDefault();
    rotor.vYaw += dir[0] * KEY_SPIN;
    rotor.vPitch += dir[1] * KEY_SPIN * 0.5;
    kick();
  });
  document.addEventListener("visibilitychange", kick);

  paint(REST_YAW, REST_PITCH, 0);
  kick();
}

const host = document.querySelector("[data-hopf]");
if (host) mount(host);
