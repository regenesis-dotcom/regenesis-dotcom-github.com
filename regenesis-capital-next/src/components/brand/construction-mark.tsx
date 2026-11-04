import type { CSSProperties, ReactElement } from "react"

import { cn } from "@/lib/utils"

// The landing-page brand drawing, ported from index.html: a triangle's
// nine-point circle construction that resolves into an hourglass X. Pure
// geometry, rendered on the server; the pen choreography is CSS (.construction
// in globals.css) driven by per-stroke --del/--dur.

type Pt = [number, number]
type Timing = [delay: number, duration: number]

const W = 750
const Hh = 470
// Blank canvas held briefly before tracing begins.
const LEAD = 0.25

const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const dot = (p: Pt, q: Pt) => p[0] * q[0] + p[1] * q[1]
const len = (p: Pt, q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1])

// Foot of the perpendicular from P onto line QR.
const foot = (P: Pt, Q: Pt, R: Pt): Pt => {
  const d = sub(R, Q)
  const t = dot(sub(P, Q), d) / dot(d, d)
  return [Q[0] + t * d[0], Q[1] + t * d[1]]
}

const lineInt = ([x1, y1]: Pt, [x2, y2]: Pt, [x3, y3]: Pt, [x4, y4]: Pt): Pt => {
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
  return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]
}

// Triangle translated so the orthocenter sits at the viewBox center. Cx solves
// slope(C, H3) = -slope(Euler line), so the X arms mirror across the vertical.
const orth = (P: Pt, Q: Pt, R: Pt) => lineInt(P, foot(P, Q, R), Q, foot(Q, P, R))
const A0: Pt = [375, 55]
const B0: Pt = [52, 395]
const C0: Pt = [41437 / 76, 395]
const H0 = orth(A0, B0, C0)
const tr = (P: Pt): Pt => [P[0] + W / 2 - H0[0], P[1] + Hh / 2 - H0[1]]
const A = tr(A0)
const B = tr(B0)
const C = tr(C0)

const H1 = foot(A, B, C)
const H2 = foot(B, A, C)
const H3 = foot(C, A, B)
const H = lineInt(A, H1, B, H2)

// Circumcenter: intersection of perpendicular bisectors.
const perpDir = (P: Pt, Q: Pt): Pt => [-(Q[1] - P[1]), Q[0] - P[0]]
const mAB = mid(A, B)
const mBC = mid(B, C)
const O = lineInt(
  mAB,
  [mAB[0] + perpDir(A, B)[0], mAB[1] + perpDir(A, B)[1]],
  mBC,
  [mBC[0] + perpDir(B, C)[0], mBC[1] + perpDir(B, C)[1]]
)

// Nine-point center and radius.
const N = mid(O, H)
const I1 = mid(B, C)
const I2 = mid(C, A)
const I3 = mid(A, B)
const r9 = len(N, I1)
const J2 = mid(B, H)
const J3 = mid(C, H)
const G: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]

// Clip the infinite line through P, Q to the frame (Liang–Barsky) so
// pathLength-normalized draws sweep exactly edge to edge.
const clipSeg = (P: Pt, Q: Pt): [Pt, Pt] | null => {
  let t0 = 0
  let t1 = 1
  const dx = Q[0] - P[0]
  const dy = Q[1] - P[1]
  const p = [-dx, dx, -dy, dy]
  const q = [P[0], W - P[0], P[1], Hh - P[1]]
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null
      continue
    }
    const r = q[i] / p[i]
    if (p[i] < 0) {
      if (r > t1) return null
      if (r > t0) t0 = r
    } else {
      if (r < t0) return null
      if (r < t1) t1 = r
    }
  }
  return [
    [P[0] + t0 * dx, P[1] + t0 * dy],
    [P[0] + t1 * dx, P[1] + t1 * dy],
  ]
}

// Clipped segment ordered top -> bottom so paired strokes sweep together.
const extSeg = (P: Pt, Q: Pt): [Pt, Pt] => {
  const d = sub(Q, P)
  const l = Math.hypot(d[0], d[1])
  const u: Pt = [d[0] / l, d[1] / l]
  const seg = clipSeg(
    [P[0] - u[0] * 2000, P[1] - u[1] * 2000],
    [P[0] + u[0] * 2000, P[1] + u[1] * 2000]
  )!
  return seg[0][1] > seg[1][1] ? [seg[1], seg[0]] : seg
}

// Choreography, [delay, duration] in seconds: dashed triangle and altitudes,
// then the circle collecting its points, then the hourglass X and its caps.
const T = {
  tri: [0, 1.34],
  alt1: [0.7, 0.65],
  alt2: [0.95, 0.84],
  ra: [1.55, 0.25],
  npc: [1.6, 1.1],
  x1: [2.75, 0.6],
  x2: [3.05, 0.6],
  caps: [3.65, 0.35],
} satisfies Record<string, Timing>

const sAlt1 = extSeg(A, H1)
const sAlt3 = extSeg(C, H3)
const sEuler = extSeg(O, H)
// The vertical dashed altitude runs a touch past the frame.
sAlt1[0][1] -= 90
sAlt1[1][1] += 90
// The dashed diagonal sweeps upward from B's side.
const sAlt2 = extSeg(B, H2).reverse() as [Pt, Pt]

// Strokes draw with linear timing, so a point pops the instant a pen passes it.
const at = ([del, dur]: Timing, f: number) => del + dur * f
const onLine = ([S, E]: [Pt, Pt], P: Pt) => len(S, P) / len(S, E)
// Fraction of the circle sweep: counterclockwise, starting at H2.
const onArc = (P: Pt) => {
  const ang = (Q: Pt) => Math.atan2(Q[1] - N[1], Q[0] - N[0])
  const f = (ang(H2) - ang(P)) / (2 * Math.PI)
  return ((f % 1) + 1) % 1
}
// The triangle stroke sweeps H2 -> A -> B -> C -> back to H2.
const triPass = (P: Pt) => {
  const onSide = (S: Pt, E: Pt) => Math.abs(len(S, P) + len(P, E) - len(S, E)) < 1e-6
  const lHA = len(H2, A)
  const lAB = len(A, B)
  const lBC = len(B, C)
  const peri = len(C, A) + lAB + lBC
  const d = onSide(H2, A)
    ? len(H2, P)
    : onSide(A, B)
      ? lHA + len(A, P)
      : onSide(B, C)
        ? lHA + lAB + len(B, P)
        : lHA + lAB + lBC + len(C, P)
  return at(T.tri, d / peri)
}
const arcPass = (P: Pt) => at(T.npc, onArc(P))
// A dot marks an intersection: it pops once the second stroke through it is inked.
const when = (ts: number[]) => ts.sort((a, b) => a - b)[Math.min(1, ts.length - 1)]

// Rotate the circle so its stroke begins at H2; scale(-1 1) keeps it counterclockwise.
const npcPhase = (Math.atan2(H2[1] - N[1], N[0] - H2[0]) * 180) / Math.PI

const STROKE = 1.2
// On-circle points read as small crisp dots; off-circle Euler points sit larger.
const RC = 0.7938 * 1.5

const drawn = ([del, dur]: Timing) => ({
  pathLength: 1,
  className: "draw",
  style: { "--del": `${del + LEAD}s`, "--dur": `${dur}s` } as CSSProperties,
})

const xAtY = (P: Pt, Q: Pt, y: number) => P[0] + ((y - P[1]) * (Q[0] - P[0])) / (Q[1] - P[1])

export function ConstructionMark({
  className,
  id = "construction",
}: {
  className?: string
  id?: string
}) {
  // Dashed strokes can't dashoffset-draw, so a solid twin inside a mask
  // uncovers them along the same geometry.
  const masks: ReactElement[] = []
  const inked = (geom: { d: string } | Record<"x1" | "y1" | "x2" | "y2", number>, key: string, t: Timing) => {
    const maskId = `${id}-m-${key}`
    const twin = { ...geom, fill: "none", stroke: "#fff", strokeWidth: 8, ...drawn(t) }
    masks.push(
      <mask key={maskId} id={maskId} maskUnits="userSpaceOnUse" x={0} y={-90} width={W} height={Hh + 180}>
        {"d" in geom ? <path {...twin} /> : <line {...twin} />}
      </mask>
    )
    return { mask: `url(#${maskId})` }
  }

  const lineEl = ([S, E]: [Pt, Pt], key: string, dashed: boolean, opacity: number, t: Timing) => {
    const geom = { x1: S[0], y1: S[1], x2: E[0], y2: E[1] }
    return (
      <line
        key={key}
        {...geom}
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeDasharray={dashed ? "6 5" : undefined}
        strokeOpacity={opacity}
        {...(dashed ? inked(geom, key, t) : drawn(t))}
      />
    )
  }

  const pt = (P: Pt, key: string, del: number, r = 2.4) => (
    <circle
      key={key}
      cx={P[0]}
      cy={P[1]}
      r={r}
      fill="currentColor"
      className="dot"
      style={{ "--del": `${del + LEAD}s` } as CSSProperties}
    />
  )

  const triGeom = { d: `M ${H2} L ${A} L ${B} L ${C} Z` }
  const cap = (y: number, key: string) => (
    <line
      key={key}
      x1={xAtY(O, H, y)}
      y1={y}
      x2={xAtY(C, H3, y)}
      y2={y}
      stroke="currentColor"
      strokeWidth={STROKE}
      {...drawn(T.caps)}
    />
  )
  const s = 10

  const art = [
    // The hourglass X: one arm, then its answer, then the caps.
    lineEl(sAlt3, "alt3", false, 1, T.x1),
    lineEl(sEuler, "euler", false, 1, T.x2),
    cap(1, "hg-top"),
    cap(Hh - 1, "hg-bot"),
    // Scaffolding: the given triangle, then the dashed altitudes.
    <path
      key="tri"
      {...triGeom}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeDasharray="6 5"
      strokeOpacity={0.2}
      {...inked(triGeom, "tri", T.tri)}
    />,
    lineEl(sAlt1, "alt1", true, 0.2, T.alt1),
    lineEl(sAlt2, "alt2", true, 0.2, T.alt2),
    // Right-angle mark at H1.
    <path
      key="ra"
      d={`M ${H1[0] - s} ${H1[1]} L ${H1[0] - s} ${H1[1] - s} L ${H1[0]} ${H1[1] - s}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeOpacity={0.2}
      {...drawn(T.ra)}
    />,
    // Euler-line points ride their only stroke; H is the crossing of the X.
    pt(N, "n", at(T.x2, onLine(sEuler, N))),
    pt(G, "g", at(T.x2, onLine(sEuler, G))),
    pt(O, "o", at(T.x2, onLine(sEuler, O))),
    pt(H, "h", at(T.x2, onLine(sEuler, H))),
    // Feet: altitude x side.
    pt(H1, "h1", when([arcPass(H1), triPass(H1), at(T.alt1, onLine(sAlt1, H1))]), RC),
    pt(H2, "h2", when([arcPass(H2), triPass(H2), at(T.alt2, onLine(sAlt2, H2))]), RC),
    pt(H3, "h3", when([at(T.x1, onLine(sAlt3, H3)), arcPass(H3), triPass(H3)]), RC),
    // Side midpoints: circle x side.
    pt(I1, "i1", when([arcPass(I1), triPass(I1)]), RC),
    pt(I2, "i2", when([arcPass(I2), triPass(I2)]), RC),
    pt(I3, "i3", when([arcPass(I3), triPass(I3)]), RC),
    // Euler midpoints: circle x altitude.
    pt(J2, "j2", when([arcPass(J2), at(T.alt2, onLine(sAlt2, J2))]), RC),
    pt(J3, "j3", when([arcPass(J3), at(T.x1, onLine(sAlt3, J3))]), RC),
    // Nine-point circle, drawn last so it sits on top.
    <circle
      key="npc"
      cx={N[0]}
      cy={N[1]}
      r={r9}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      transform={`translate(${2 * N[0]} 0) scale(-1 1) rotate(${npcPhase} ${N[0]} ${N[1]})`}
      {...drawn(T.npc)}
    />,
  ]

  return (
    <svg
      viewBox={`0 0 ${W} ${Hh}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={cn("construction block aspect-[750/470] h-auto w-full overflow-visible", className)}
    >
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x={0} y={-90} width={W} height={Hh + 180} />
        </clipPath>
        {masks}
      </defs>
      <g clipPath={`url(#${id}-frame)`}>{art}</g>
    </svg>
  )
}
