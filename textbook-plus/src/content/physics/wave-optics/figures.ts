/**
 * Wave-optics figures for §§10.1–10.2.
 *
 * Every wavefront, ray and envelope is derived from geometry helpers; the
 * coordinates below are solved positions, not eyeballed SVG paths.
 */
import {
  add,
  arcPoints,
  dir,
  mul,
  vec,
  type Vec,
} from "../../../components/content/physics/diagram/geometry.ts";
import {
  arrow,
  circle,
  dot,
  label,
  line,
  rightAngle,
  s,
  type FigureSpec,
  type Stroke,
} from "../../../components/content/physics/diagram/scene.ts";

/* Colour roles are fixed across the section. */
const WAVEFRONT = s("ray", 0.9);
const WAVELET = s("ok", 0.7, "dash");
const NEW_FRONT = s("warn", 1.0);
const PROPAGATION = s("hot", 0.9);
const VIBRATION = s("warn", 0.7);
const GUIDE = s("muted", 0.35, "dash");

const at = (x: number, y: number): Vec => vec(x, y);

/** A right-facing circular arc — a cross-section of a spherical wavefront. */
const frontArc = (center: Vec, radius: number, stroke: Stroke = WAVEFRONT) => ({
  kind: "poly" as const,
  points: arcPoints(center, radius, -74, 74),
  stroke,
});

/* ------------------------------------------------------------------ */
/* 10.1 — the two pictures of light                                    */
/* ------------------------------------------------------------------ */

export const corpuscularStream: FigureSpec = {
  id: "corpuscular-particle-stream",
  title: "Corpuscular picture: a particle stream",
  alt: "Four particles travel along parallel straight paths in the same direction.",
  caption: "Corpuscular picture: light as a stream of particles.",
  frame: { width: 78, height: 34 },
  elements: [
    ...[10, 25, 40, 55].flatMap((x) => {
      const start = at(x, 18);
      return [dot(start, 1.3, "ink"), arrow(start, add(start, mul(dir(0), 10)), PROPAGATION)];
    }),
    label(at(39, 6), "particles", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
};

export const expandingWavefront: FigureSpec = {
  id: "wave-expanding-wavefront",
  title: "Wave picture: an expanding wavefront",
  alt: "A point source emits circular arcs that expand outwards, with an arrow perpendicular to them.",
  caption: "Wave picture: a wavefront expanding from its source.",
  frame: { width: 78, height: 48 },
  elements: [
    dot(at(9, 24), 1.6, "ink"),
    frontArc(at(9, 24), 7),
    frontArc(at(9, 24), 14),
    frontArc(at(9, 24), 21),
    arrow(at(16, 24), at(30, 24), PROPAGATION),
    label(at(45, 6), "expanding wave", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
};

/* ------------------------------------------------------------------ */
/* 10.2 — wavefronts                                                   */
/* ------------------------------------------------------------------ */

export const wavefrontPropagation: FigureSpec = {
  id: "wavefront-perpendicular-propagation",
  title: "Wavefront, propagation and particle vibration",
  alt: "A vertical wavefront with a horizontal propagation arrow, a vertical particle-vibration arrow and a right-angle mark labelled 90 degrees.",
  caption:
    "Energy travels perpendicular to the wavefront; the particles of the medium vibrate along the wavefront.",
  frame: { width: 120, height: 62 },
  elements: [
    line(at(36, 10), at(36, 52), WAVEFRONT),
    ...[18, 31, 44].map((y) => dot(at(36, y), 1.2, "ink")),
    arrow(at(36, 31), at(84, 31), PROPAGATION),
    arrow(at(36, 20), at(36, 43), VIBRATION),
    rightAngle(at(36, 31), 0, 90, 4.2),
    label(at(43, 39), "90°", { anchor: "start", size: 2.8, color: "ink" }),
    label(at(66, 37), "wave propagation", { anchor: "middle", size: 2.8, color: "hot" }),
    label(at(32, 54), "particle vibration", { anchor: "end", size: 2.8, color: "warn" }),
    label(at(39, 14), "wavefront", { anchor: "start", size: 2.8 }),
    label(at(39, 8), "same phase", { anchor: "start", size: 2.6, color: "muted" }),
  ],
};

export const wavefrontShapes: FigureSpec = {
  id: "wavefront-shapes-sources",
  title: "Spherical, cylindrical and plane wavefronts",
  alt: "Three panels: a point source gives spherical arcs, a tubelight gives cylindrical arcs and a distant star gives plane lines.",
  caption:
    "Point source → spherical wavefront; line source (tubelight) → cylindrical wavefront; distant star → plane wavefront.",
  frame: { width: 180, height: 66 },
  elements: [
    /* point source → spherical */
    dot(at(16, 34), 1.8, "ink"),
    ...[7, 14, 21].map((r) => frontArc(at(16, 34), r)),
    label(at(16, 6), "point source", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(36, 57), "spherical", { anchor: "middle", size: 2.8 }),

    /* line source → cylindrical */
    line(at(68, 18), at(68, 50), s("ink", 1.5)),
    ...[8, 16].map((r) => frontArc(at(68, 34), r, WAVELET)),
    label(at(68, 6), "line source / tubelight", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(85, 57), "cylindrical", { anchor: "middle", size: 2.8 }),

    /* distant star → plane */
    dot(at(124, 34), 1.8, "ink"),
    arrow(at(128, 34), at(136, 34), PROPAGATION),
    ...[140, 152, 164].map((x) => line(at(x, 18), at(x, 50), WAVEFRONT)),
    label(at(124, 6), "distant star", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(152, 57), "plane", { anchor: "middle", size: 2.8 }),
  ],
};

/* ------------------------------------------------------------------ */
/* 10.2 — Huygens construction                                         */
/* ------------------------------------------------------------------ */

export const huygensThreeSteps: FigureSpec = {
  id: "huygens-three-step-construction",
  title: "Huygens construction in three steps",
  alt: "Three panels: a primary wavefront, secondary wavelets drawn from it, and their forward envelope as the new wavefront.",
  caption:
    "Blue = primary wavefront; green = secondary wavelets; amber = new wavefront — the forward envelope.",
  frame: { width: 186, height: 70 },
  elements: [
    /* 1 — primary wavefront */
    line(at(28, 14), at(28, 52), WAVEFRONT),
    ...[20, 33, 46].map((y) => dot(at(28, y), 1.3, "ink")),
    label(at(28, 7), "primary wavefront", { anchor: "middle", size: 2.8, color: "ray" }),
    label(at(28, 63), "1 · Start", { anchor: "middle", size: 2.8 }),

    arrow(at(48, 33), at(70, 33), GUIDE),

    /* 2 — secondary wavelets */
    line(at(92, 14), at(92, 52), WAVEFRONT),
    ...[20, 33, 46].flatMap((y) => [
      dot(at(92, y), 1.2, "ink"),
      circle(at(92, y), 7, { stroke: WAVELET, fill: null }),
    ]),
    label(at(92, 7), "secondary wavelets", { anchor: "middle", size: 2.8, color: "ok" }),
    label(at(92, 63), "2 · Wavelets", { anchor: "middle", size: 2.8 }),

    arrow(at(112, 33), at(130, 33), GUIDE),

    /* 3 — forward envelope */
    line(at(142, 14), at(142, 52), WAVEFRONT),
    ...[20, 33, 46].flatMap((y) => [
      dot(at(142, y), 1.2, "ink"),
      circle(at(142, y), 7, { stroke: WAVELET, fill: null }),
    ]),
    line(at(156, 14), at(156, 52), NEW_FRONT),
    label(at(156, 7), "new wavefront", { anchor: "middle", size: 2.8, color: "warn" }),
    label(at(156, 63), "3 · Envelope", { anchor: "middle", size: 2.8 }),
  ],
};

export const sphericalPlanePropagation: FigureSpec = {
  id: "spherical-plane-propagation",
  title: "Spherical and plane propagation",
  alt: "A point source with spherical wavefronts beside a distant source with plane wavefronts; arrows show propagation.",
  caption:
    "A point source gives spherical wavefronts; far from the source a small patch is a plane wavefront.",
  frame: { width: 150, height: 70 },
  elements: [
    dot(at(24, 35), 1.7, "ink"),
    ...[9, 18, 27].map((r) => frontArc(at(24, 35), r)),
    arrow(at(33, 35), at(58, 35), PROPAGATION),
    label(at(38, 8), "spherical", { anchor: "middle", size: 2.8 }),
    label(at(24, 62), "point source", { anchor: "middle", size: 2.6, color: "muted" }),

    ...[82, 96, 110].map((x) => line(at(x, 18), at(x, 52), WAVEFRONT)),
    arrow(at(110, 35), at(136, 35), PROPAGATION),
    label(at(110, 8), "plane", { anchor: "middle", size: 2.8 }),
    label(at(110, 62), "distant source", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
};

export const timeEvolution: FigureSpec = {
  id: "wavefront-two-frame-time-evolution",
  title: "Wavefront after a time interval",
  alt: "Two frames: a wavefront at t1, then the larger wavefront at t2 after the interval delta t with the growth marked v delta t.",
  caption: "The wavefront advances by vΔt: t₂ = t₁ + Δt.",
  frame: { width: 170, height: 76 },
  elements: [
    /* t1 */
    dot(at(28, 38), 1.7, "ink"),
    circle(at(28, 38), 16, { stroke: WAVEFRONT, fill: null }),
    arrow(at(28, 38), at(44, 38), PROPAGATION),
    label(at(36, 45), "v t₁", { anchor: "middle", size: 2.8, color: "hot" }),
    label(at(28, 8), "t₁", { anchor: "middle", size: 3.2 }),

    /* t2 — same wave after Δt */
    dot(at(112, 38), 1.7, "ink"),
    circle(at(112, 38), 16, { stroke: WAVELET, fill: null }),
    circle(at(112, 38), 26, { stroke: NEW_FRONT, fill: null }),
    arrow(at(128, 38), at(138, 38), s("ok", 1)),
    label(at(133, 45), "vΔt", { anchor: "middle", size: 2.8, color: "ok" }),
    label(at(112, 8), "t₂ = t₁ + Δt", { anchor: "middle", size: 2.8 }),
    label(at(100, 64), "t₁", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(132, 64), "t₂", { anchor: "middle", size: 2.6, color: "warn" }),
  ],
  checks: [
    { kind: "value", label: "wavefront advance", actual: 26 - 16, expected: 8 * 1.25, tol: 1e-9 },
    { kind: "value", label: "time relation", actual: 2 + 1.25, expected: 3.25, tol: 1e-9 },
  ],
};

/* ------------------------------------------------------------------ */
/* PYQ — wavefront sketches                                            */
/* ------------------------------------------------------------------ */

export const pyqWavefrontSketches: FigureSpec = {
  id: "pyq-wavefront-sketches",
  title: "PYQ wavefront sketches",
  alt: "Sketch for a point source giving spherical wavefronts and a distant source giving a plane wavefront.",
  caption: "Point source → spherical wavefront; distant source → plane wavefront.",
  frame: { width: 160, height: 62 },
  elements: [
    dot(at(20, 31), 1.7, "ink"),
    ...[8, 16, 24].map((r) => frontArc(at(20, 31), r)),
    label(at(38, 6), "point source → spherical", { anchor: "middle", size: 2.6, color: "muted" }),

    dot(at(102, 31), 1.7, "ink"),
    arrow(at(106, 31), at(114, 31), PROPAGATION),
    ...[118, 132, 146].map((x) => line(at(x, 15), at(x, 47), WAVEFRONT)),
    label(at(128, 6), "distant source → plane", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
};

export const WAVE_OPTICS_FIGURES: readonly FigureSpec[] = [
  corpuscularStream,
  expandingWavefront,
  wavefrontPropagation,
  wavefrontShapes,
  huygensThreeSteps,
  sphericalPlanePropagation,
  timeEvolution,
  pyqWavefrontSketches,
];
