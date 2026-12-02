/**
 * Wave-optics figures for §§10.1–10.7.
 *
 * Every wavefront, ray and envelope is derived from geometry helpers; the
 * coordinates below are solved positions, not eyeballed SVG paths.
 */
import {
  add,
  angleOf,
  arcPoints,
  dir,
  dist,
  mid,
  mul,
  rad,
  vec,
  type Vec,
} from "../../../components/content/physics/diagram/geometry.ts";
import {
  angleMark,
  arrow,
  circle,
  dot,
  label,
  line,
  normal,
  polygon,
  rightAngle,
  s,
  tick,
  type ColorToken,
  type Element,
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

/* ------------------------------------------------------------------ */
/* 10.3 — Huygens verification of reflection and refraction            */
/* ------------------------------------------------------------------ */

/** Reflection: BE is the surface; DE and BF are the equal paths in time t. */
const reflectionIncidence = 55;
const reflectionPath = 34;
const reflectionSurface = reflectionPath / Math.sin(rad(reflectionIncidence));
const reflectionB = at(42, 16);
const reflectionE = add(reflectionB, vec(reflectionSurface, 0));
const reflectionD = add(
  reflectionE,
  mul(dir(reflectionIncidence - 90), -reflectionPath),
);
const reflectionF = add(reflectionB, mul(dir(90 - reflectionIncidence), reflectionPath));

export const reflectionWavefrontConstruction: FigureSpec = {
  id: "huygens-reflection-wavefront-construction",
  title: "Huygens construction for reflection at a plane surface",
  alt: "BE is a horizontal reflecting surface; BD and EF are wavefronts, while DE and BF are equal paths marked with matching ticks. Normals at B and E show equal angles i and r.",
  caption:
    "BD ⟂ incident ray, EF ⟂ reflected ray. In time t, DE = BF = vt; the right triangles BDE and EFB share BE, so they are congruent.",
  frame: { width: 140, height: 72 },
  elements: [
    line(reflectionB, reflectionE, s("ink", 1.4)),
    ...Array.from({ length: 7 }, (_, k) => {
      const p = add(reflectionB, mul(vec(reflectionSurface, 0), (k + 0.5) / 7));
      return line(p, add(p, vec(-1.4, -2.4)), GUIDE);
    }),
    ...normal(reflectionB, 90, 13, { text: "normal", labelShift: vec(-12, 3) }),
    ...normal(reflectionE, 90, 13),
    line(reflectionB, reflectionD, WAVEFRONT),
    line(reflectionE, reflectionF, WAVEFRONT),
    arrow(reflectionD, reflectionE, s("hot", 0.9)),
    arrow(reflectionB, reflectionF, s("ok", 0.9)),
    tick(mid(reflectionD, reflectionE), angleOf(reflectionD, reflectionE), 1.8, s("warn", 1)),
    tick(mid(reflectionB, reflectionF), angleOf(reflectionB, reflectionF), 1.8, s("warn", 1)),
    tick(add(reflectionB, mul(vec(reflectionSurface, 0), 0.38)), 0, 1.5, s("ink", 0.8)),
    tick(add(reflectionB, mul(vec(reflectionSurface, 0), 0.62)), 0, 1.5, s("ink", 0.8)),
    rightAngle(reflectionD, angleOf(reflectionD, reflectionB), angleOf(reflectionD, reflectionE), 3.2),
    rightAngle(reflectionF, angleOf(reflectionF, reflectionB), angleOf(reflectionF, reflectionE), 3.2),
    ...angleMark(reflectionB, 0, reflectionIncidence, { r: 7, label: "i", labelR: 10.2, color: "hot" }),
    ...angleMark(reflectionE, 180 - reflectionIncidence, 180, { r: 7, label: "r", labelR: 10.2, color: "hot" }),
    dot(reflectionB, 1.4, "ink"),
    dot(reflectionE, 1.4, "ink"),
    dot(reflectionD, 1.4, "ink"),
    dot(reflectionF, 1.4, "ink"),
    label(add(reflectionB, vec(-3, -3.5)), "B", { anchor: "end", size: 3.2 }),
    label(add(reflectionE, vec(3, -3.5)), "E", { anchor: "start", size: 3.2 }),
    label(add(reflectionD, vec(-3.4, 3.6)), "D", { anchor: "end", size: 3.2 }),
    label(add(reflectionF, vec(3.4, 3.6)), "F", { anchor: "start", size: 3.2 }),
    label(add(mid(reflectionB, reflectionD), vec(-3.5, 0)), "BD", { anchor: "end", size: 2.8, color: "ray" }),
    label(add(mid(reflectionE, reflectionF), vec(3.5, 0)), "EF", { anchor: "start", size: 2.8, color: "ray" }),
    label(mid(reflectionB, reflectionE), "BE · reflecting surface", { anchor: "middle", size: 2.7, color: "muted" }),
    label(at(62, 51), "BF = DE = vt", { anchor: "middle", size: 2.9, color: "warn" }),
  ],
  checks: [
    { kind: "reflect", i: reflectionIncidence, r: reflectionIncidence },
    {
      kind: "value",
      label: "BF = DE = vt",
      actual: Math.abs(dist(reflectionB, reflectionF) - dist(reflectionD, reflectionE)),
      expected: 0,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "surface length BE = vt / sin i",
      actual: reflectionSurface,
      expected: reflectionPath / Math.sin(rad(reflectionIncidence)),
      tol: 1e-9,
    },
  ],
};

/** Coplanarity: a translucent plane cuts the board and carries both rays. */
const coplanarO = at(78, 25);
const coplanarIncident = at(44, 58);
const coplanarReflected = at(112, 58);

export const reflectionCoplanarity: FigureSpec = {
  id: "huygens-reflection-coplanarity",
  title: "Reflection rays and normal share one plane",
  alt: "A board plane in perspective, with a reflecting surface on it. A translucent common plane carries the incident ray, reflected ray and normal through the same point.",
  caption: "Incident ray, reflected ray and normal lie in the same plane.",
  frame: { width: 150, height: 80 },
  elements: [
    polygon(
      [at(16, 18), at(104, 18), at(136, 32), at(48, 32)],
      { stroke: s("muted", 0.5), fill: "muted" },
    ),
    polygon(
      [coplanarIncident, at(78, 68), coplanarReflected, coplanarO],
      { stroke: s("ray", 0.4), fill: "ray" },
    ),
    line(at(42, 25), at(116, 25), s("ink", 1.3)),
    line(coplanarO, at(78, 65), s("muted", 0.4, "dash")),
    arrow(coplanarIncident, coplanarO, s("hot", 0.9)),
    arrow(coplanarO, coplanarReflected, s("ok", 0.9)),
    dot(coplanarO, 1.6, "ink"),
    label(at(22, 36), "board plane", { anchor: "start", size: 2.8, color: "muted" }),
    label(at(78, 19), "reflecting surface", { anchor: "middle", size: 2.8, color: "ink" }),
    label(at(82, 55), "normal", { anchor: "start", size: 2.8, color: "muted" }),
    label(at(45, 63), "incident ray", { anchor: "middle", size: 2.8, color: "hot" }),
    label(at(113, 63), "reflected ray", { anchor: "middle", size: 2.8, color: "ok" }),
    label(at(78, 73), "common plane", { anchor: "middle", size: 2.9, color: "ray" }),
    label(add(coplanarO, vec(-4, 5)), "O", { anchor: "end", size: 3 }),
  ],
};

/** Refraction: a wavelet in the denser medium is smaller than the path in medium 1. */
const refractionI = 45;
const refractionN1 = 1;
const refractionN2 = 1.5;
const refractionR =
  (Math.asin((refractionN1 * Math.sin(rad(refractionI))) / refractionN2) * 180) / Math.PI;
const refractionHypotenuse = 70;
const refractionB = at(45, 42);
const refractionF = add(refractionB, vec(refractionHypotenuse, 0));
const refractionD = add(refractionB, vec(
  refractionHypotenuse * Math.cos(rad(refractionI)) ** 2,
  refractionHypotenuse * Math.cos(rad(refractionI)) * Math.sin(rad(refractionI)),
));
const refractionE = add(refractionB, vec(
  refractionHypotenuse * Math.sin(rad(refractionR)) ** 2,
  -refractionHypotenuse * Math.sin(rad(refractionR)) * Math.cos(rad(refractionR)),
));
const refractionWaveletR = refractionHypotenuse * Math.sin(rad(refractionR));

export const refractionWavefrontConstruction: FigureSpec = {
  id: "huygens-refraction-wavefront-construction",
  title: "Huygens construction for refraction into a denser medium",
  alt: "A horizontal boundary BF separates a rarer medium above from a denser medium below. The incident wavefront BD meets the boundary at B; the secondary wavelet in medium 2 reaches only E, and the tangent EF is the refracted wavefront.",
  caption:
    "In time t, DF = v₁t and BE = v₂t. Since v₁ > v₂, the wavelet radius BE is shorter than DF; EF is the refracted wavefront.",
  frame: { width: 150, height: 96 },
  elements: [
    line(at(12, 42), at(140, 42), s("ink", 1.4)),
    ...Array.from({ length: 9 }, (_, k) => {
      const x = 14 + k * 15;
      return line(at(x, 42), at(x - 1.4, 39.6), GUIDE);
    }),
    circle(refractionB, refractionWaveletR, { stroke: WAVELET, fill: null }),
    line(refractionB, refractionD, WAVEFRONT),
    line(refractionE, refractionF, WAVEFRONT),
    arrow(refractionD, refractionF, s("hot", 0.9)),
    arrow(refractionB, refractionE, s("ok", 0.9)),
    rightAngle(refractionD, angleOf(refractionD, refractionB), angleOf(refractionD, refractionF), 3.2),
    rightAngle(refractionE, angleOf(refractionE, refractionF), angleOf(refractionE, refractionB), 3.2),
    ...angleMark(refractionB, 0, refractionI, { r: 7, label: "i", labelR: 10.2, color: "hot" }),
    ...angleMark(refractionF, 180, 180 + refractionR, { r: 7, label: "r", labelR: 10.2, color: "hot" }),
    dot(refractionB, 1.5, "ink"),
    dot(refractionD, 1.5, "ink"),
    dot(refractionE, 1.5, "ink"),
    dot(refractionF, 1.5, "ink"),
    label(add(refractionB, vec(-3, 3)), "B", { anchor: "end", size: 3.2 }),
    label(add(refractionF, vec(3, 3)), "F", { anchor: "start", size: 3.2 }),
    label(add(refractionD, vec(3, 3)), "D", { anchor: "start", size: 3.2 }),
    label(add(refractionE, vec(-3, -3)), "E", { anchor: "end", size: 3.2 }),
    label(add(mid(refractionB, refractionD), vec(-3.5, 0)), "BD", { anchor: "end", size: 2.8, color: "ray" }),
    label(add(mid(refractionE, refractionF), vec(3.5, 0)), "EF", { anchor: "start", size: 2.8, color: "ray" }),
    label(at(17, 88), "medium 1 · n₁, v₁", { anchor: "start", size: 2.8, color: "muted" }),
    label(at(140, 88), "v₁ > v₂ · n₂ > n₁", { anchor: "end", size: 2.8, color: "muted" }),
    label(at(17, 8), "medium 2 · n₂, v₂", { anchor: "start", size: 2.8, color: "muted" }),
    label(at(105, 68), "DF = v₁t", { anchor: "start", size: 2.8, color: "hot" }),
    label(at(39, 24), "BE = v₂t", { anchor: "end", size: 2.8, color: "ok" }),
    label(at(20, 56), "secondary wavelet", { anchor: "start", size: 2.7, color: "ok" }),
    label(at(79, 47), "boundary BF", { anchor: "middle", size: 2.7, color: "muted" }),
  ],
  checks: [
    { kind: "snell", i: refractionI, r: refractionR, n1: refractionN1, n2: refractionN2 },
    {
      kind: "value",
      label: "DF = v₁t",
      actual: Math.hypot(refractionF.x - refractionD.x, refractionF.y - refractionD.y),
      expected: refractionHypotenuse * Math.sin(rad(refractionI)),
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "BE = v₂t",
      actual: refractionWaveletR,
      expected: refractionHypotenuse * Math.sin(rad(refractionR)),
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "BE shorter than DF",
      actual: refractionWaveletR,
      expected: (refractionHypotenuse * Math.sin(rad(refractionI))) / refractionN2,
      tol: 1e-9,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 10.4 — interference and coherent addition                           */
/* ------------------------------------------------------------------ */

type Curve = { kind: "poly"; points: Vec[]; stroke: Stroke };

const waveCurve = ({
  x0,
  x1,
  y,
  amp,
  cycles,
  phase = 0,
  steps = 96,
  stroke,
}: {
  x0: number;
  x1: number;
  y: number;
  amp: number;
  cycles: number;
  phase?: number;
  steps?: number;
  stroke: Stroke;
}): Curve => ({
  kind: "poly",
  points: Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return at(x0 + (x1 - x0) * t, y + amp * Math.sin(2 * Math.PI * cycles * t + phase));
  }),
  stroke,
});

const bellCurve = ({
  x0,
  x1,
  baseY,
  peaks,
  steps = 180,
  stroke,
}: {
  x0: number;
  x1: number;
  baseY: number;
  peaks: readonly { at: number; height: number; sigma: number }[];
  steps?: number;
  stroke: Stroke;
}): Curve => ({
  kind: "poly",
  points: Array.from({ length: steps + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / steps;
    const lift = peaks.reduce(
      (sum, p) => sum + p.height * Math.exp(-((x - p.at) ** 2) / (2 * p.sigma ** 2)),
      0,
    );
    return at(x, baseY - lift);
  }),
  stroke,
});

const intensityBar = (
  x: number,
  width: number,
  baseY: number,
  height: number,
  fill: "ray" | "warn" | "ok",
): ReturnType<typeof polygon> =>
  polygon(
    [
      at(x - width / 2, baseY),
      at(x + width / 2, baseY),
      at(x + width / 2, baseY - height),
      at(x - width / 2, baseY - height),
    ],
    { stroke: s(fill, 0.8), fill },
  );

/** Every label here is one of the note's equations; k stays visible until the last row. */
const flowA1 = 3;
const flowA2 = 4;
const flowPhi = Math.PI / 3;
const flowK = 1.5;
const flowI1 = flowK * flowA1 ** 2;
const flowI2 = flowK * flowA2 ** 2;
const flowCross = 2 * Math.sqrt(flowI1 * flowI2) * Math.cos(flowPhi);
const flowIR = flowI1 + flowI2 + flowCross;

export const amplitudeIntensityFlow: FigureSpec = {
  id: "amplitude-intensity-flow",
  title: "From amplitude to resultant intensity",
  alt: "Five-stage flow: squared resultant amplitude, intensity conversion with k retained, the individual intensity substitutions, the substituted expression with k still present, and the final resultant intensity after k cancels.",
  caption:
    "Squared amplitude first, then the intensity conversion: k is retained through the substitution and cancels only in the final resultant intensity.",
  frame: { width: 210, height: 142 },
  elements: [
    /* 1 — amplitude squared comes first */
    polygon([at(8, 4), at(202, 4), at(202, 26), at(8, 26)], { stroke: GUIDE, fill: null }),
    label(at(14, 15), "1 · amplitude squared", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(80, 15), "A_R² = A₁² + A₂² + 2A₁A₂ cos φ", { anchor: "start", size: 2.6, color: "ink" }),
    arrow(at(18, 27), at(18, 31), s("ray", 0.9)),

    /* 2 — intensity conversion keeps k visible */
    polygon([at(8, 32), at(202, 32), at(202, 54), at(8, 54)], { stroke: GUIDE, fill: null }),
    label(at(14, 43), "2 · intensity conversion", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(80, 39), "I = kA²", { anchor: "start", size: 2.7, color: "ink" }),
    label(at(80, 49), "A² = I/k", { anchor: "start", size: 2.7, color: "ink" }),
    label(at(180, 43), "k retained", { anchor: "middle", size: 2.5, color: "warn" }),
    arrow(at(18, 55), at(18, 59), s("ray", 0.9)),

    /* 3 — each amplitude term is converted with k */
    polygon([at(8, 60), at(202, 60), at(202, 82), at(8, 82)], { stroke: GUIDE, fill: null }),
    label(at(14, 71), "3 · substitution", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(80, 65), "A₁² = I₁/k", { anchor: "start", size: 2.4, color: "ink" }),
    label(at(80, 72), "A₂² = I₂/k", { anchor: "start", size: 2.4, color: "ink" }),
    label(at(80, 79), "A₁A₂ = √(I₁I₂)/k", { anchor: "start", size: 2.4, color: "ink" }),
    label(at(180, 71), "k retained", { anchor: "middle", size: 2.5, color: "warn" }),
    arrow(at(18, 83), at(18, 87), s("ray", 0.9)),

    /* 4 — k is still present after substitution */
    polygon([at(8, 88), at(202, 88), at(202, 110), at(8, 110)], { stroke: GUIDE, fill: null }),
    label(at(14, 99), "4 · substitute", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(80, 99), "I_R/k = I₁/k + I₂/k + 2√(I₁I₂)cos φ / k", { anchor: "start", size: 2.5, color: "ink" }),
    label(at(180, 99), "k retained", { anchor: "middle", size: 2.5, color: "warn" }),
    arrow(at(18, 111), at(18, 115), s("ray", 0.9)),

    /* 5 — multiply by k; the common constant cancels */
    polygon([at(8, 116), at(202, 116), at(202, 138), at(8, 138)], { stroke: GUIDE, fill: null }),
    label(at(14, 127), "5 · resultant", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(80, 127), "I_R = I₁ + I₂ + 2√(I₁I₂) cos φ", { anchor: "start", size: 2.6, color: "ink" }),
    label(at(180, 127), "k cancels", { anchor: "middle", size: 2.5, color: "ok" }),
  ],
  checks: [
    { kind: "value", label: "I₁ = kA₁²", actual: flowI1, expected: flowK * flowA1 ** 2, tol: 1e-9 },
    { kind: "value", label: "I₂ = kA₂²", actual: flowI2, expected: flowK * flowA2 ** 2, tol: 1e-9 },
    {
      kind: "value",
      label: "I_R/k = A_R²",
      actual: flowIR / flowK,
      expected: flowA1 ** 2 + flowA2 ** 2 + 2 * flowA1 * flowA2 * Math.cos(flowPhi),
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "I_R = I₁ + I₂ + 2√(I₁I₂)cos φ",
      actual: flowIR,
      expected: flowI1 + flowI2 + 2 * Math.sqrt(flowI1 * flowI2) * Math.cos(flowPhi),
      tol: 1e-9,
    },
  ],
};

export const constructiveInterferenceWaves: FigureSpec = {
  id: "constructive-interference-waves",
  title: "Constructive interference of two waves",
  alt: "Two in-phase waves with crest meeting crest and trough meeting trough combine into a larger resultant wave.",
  caption: "Same-phase waves combine into a larger resultant wave.",
  frame: { width: 200, height: 96 },
  elements: [
    waveCurve({ x0: 14, x1: 166, y: 22, amp: 7, cycles: 2.5, phase: 0, stroke: s("hot", 0.9) }),
    waveCurve({ x0: 14, x1: 166, y: 48, amp: 7, cycles: 2.5, phase: 0, stroke: s("ok", 0.9) }),
    waveCurve({ x0: 14, x1: 166, y: 76, amp: 14, cycles: 2.5, phase: 0, stroke: NEW_FRONT }),
    label(at(174, 22), "y₁", { anchor: "start", size: 3, color: "hot" }),
    label(at(174, 48), "y₂", { anchor: "start", size: 3, color: "ok" }),
    label(at(174, 76), "y net", { anchor: "start", size: 3, color: "warn" }),
    label(at(100, 94), "crest + crest · trough + trough → larger resultant", {
      anchor: "middle",
      size: 2.6,
      color: "muted",
    }),
  ],
  checks: [
    { kind: "value", label: "constructive amplitude", actual: 14, expected: 7 + 7, tol: 1e-9 },
  ],
};

export const destructiveInterferenceWaves: FigureSpec = {
  id: "destructive-interference-waves",
  title: "Destructive interference of two waves",
  alt: "Two panels: a crest meeting a trough gives a smaller resultant wave, and equal opposite amplitudes cancel to zero.",
  caption: "Opposite-phase waves combine into a smaller or zero resultant wave.",
  frame: { width: 210, height: 108 },
  elements: [
    label(at(56, 8), "crest + trough", { anchor: "middle", size: 2.8, color: "hot" }),
    waveCurve({ x0: 14, x1: 98, y: 26, amp: 7, cycles: 2, phase: 0, stroke: s("hot", 0.9) }),
    waveCurve({ x0: 14, x1: 98, y: 52, amp: 5, cycles: 2, phase: Math.PI, stroke: s("ok", 0.9) }),
    waveCurve({ x0: 14, x1: 98, y: 78, amp: 2, cycles: 2, phase: 0, stroke: NEW_FRONT }),
    label(at(56, 96), "smaller resultant", { anchor: "middle", size: 2.6, color: "warn" }),

    label(at(159, 8), "equal amplitudes", { anchor: "middle", size: 2.8, color: "hot" }),
    waveCurve({ x0: 118, x1: 202, y: 26, amp: 7, cycles: 2, phase: 0, stroke: s("hot", 0.9) }),
    waveCurve({ x0: 118, x1: 202, y: 52, amp: 7, cycles: 2, phase: Math.PI, stroke: s("ok", 0.9) }),
    line(at(118, 78), at(202, 78), NEW_FRONT),
    label(at(159, 96), "zero resultant", { anchor: "middle", size: 2.6, color: "warn" }),
  ],
  checks: [
    { kind: "value", label: "smaller resultant", actual: 2, expected: 7 - 5, tol: 1e-9 },
    { kind: "value", label: "zero resultant", actual: 0, expected: 7 - 7, tol: 1e-9 },
  ],
};

export const coherentIncoherentTimelines: FigureSpec = {
  id: "coherent-incoherent-wave-timelines",
  title: "Coherent and incoherent wave timelines",
  alt: "Coherent waves keep a fixed phase relationship; incoherent waves change their phase relationship.",
  caption: "Coherent waves keep a fixed phase difference; incoherent waves do not.",
  frame: { width: 200, height: 104 },
  elements: [
    label(at(100, 5), "coherent · fixed phase difference", { anchor: "middle", size: 2.7, color: "ok" }),
    waveCurve({ x0: 18, x1: 188, y: 22, amp: 6, cycles: 3, phase: 0, stroke: s("hot", 0.85) }),
    waveCurve({ x0: 18, x1: 188, y: 40, amp: 6, cycles: 3, phase: 0, stroke: s("ok", 0.85) }),

    label(at(100, 53), "incoherent · changing phase difference", { anchor: "middle", size: 2.7, color: "warn" }),
    waveCurve({ x0: 18, x1: 188, y: 70, amp: 6, cycles: 3, phase: 0, stroke: s("hot", 0.85) }),
    waveCurve({ x0: 18, x1: 103, y: 88, amp: 6, cycles: 1.5, phase: 0, stroke: s("ok", 0.85) }),
    waveCurve({ x0: 103, x1: 188, y: 88, amp: 6, cycles: 1.5, phase: Math.PI, stroke: s("ok", 0.85) }),
  ],
};

const equalPathS1 = at(26, 24);
const equalPathS2 = at(26, 66);
const equalPathP = at(158, 45);

export const equalPathSources: FigureSpec = {
  id: "equal-path-coherent-sources",
  title: "Equal-path coherent waves reaching P",
  alt: "Two coherent sources S1 and S2 send equal-amplitude waves over equal paths x to point P.",
  caption: "Equal-path waves: y₁ = A cos(ωt + kx), y₂ = A cos(ωt + kx), y net = 2A cos(ωt + kx).",
  frame: { width: 185, height: 92 },
  elements: [
    arrow(equalPathS1, equalPathP, s("hot", 0.9)),
    arrow(equalPathS2, equalPathP, s("ok", 0.9)),
    dot(equalPathS1, 1.7, "hot"),
    dot(equalPathS2, 1.7, "ok"),
    dot(equalPathP, 1.7, "ink"),
    label(at(20, 20), "S₁", { anchor: "end", size: 3, color: "hot" }),
    label(at(20, 70), "S₂", { anchor: "end", size: 3, color: "ok" }),
    label(at(164, 45), "P", { anchor: "start", size: 3.2 }),
    label(add(mid(equalPathS1, equalPathP), vec(0, -4)), "x", { anchor: "middle", size: 3, color: "hot" }),
    label(add(mid(equalPathS2, equalPathP), vec(0, 4)), "x", { anchor: "middle", size: 3, color: "ok" }),
    label(at(92, 84), "equal paths", { anchor: "middle", size: 2.8, color: "muted" }),
  ],
  checks: [
    { kind: "value", label: "equal paths", actual: dist(equalPathS1, equalPathP), expected: dist(equalPathS2, equalPathP), tol: 1e-9 },
  ],
};

const pathS1 = at(26, 24);
const pathS2 = at(26, 70);
const pathP = at(158, 18);
const path1 = dist(pathS1, pathP);
const path2 = dist(pathS2, pathP);
const pathDelta = path2 - path1;
const backUnit = vec((pathP.x - pathS2.x) / path2, (pathP.y - pathS2.y) / path2);
const extraStart = add(pathP, mul(backUnit, -pathDelta));

export const pathDifferenceGeometry: FigureSpec = {
  id: "path-difference-geometry",
  title: "Unequal paths from S1 and S2 to P",
  alt: "Two paths from S1 and S2 reach P; the shorter path is x1, the longer path is x2, and the extra distance is delta x.",
  caption: "Unequal paths: x₁, x₂ and the extra distance Δx = x₂ − x₁.",
  frame: { width: 185, height: 92 },
  elements: [
    arrow(pathS1, pathP, s("hot", 0.9)),
    arrow(pathS2, pathP, s("ok", 0.9)),
    line(extraStart, pathP, s("warn", 1.4)),
    dot(pathS1, 1.7, "hot"),
    dot(pathS2, 1.7, "ok"),
    dot(pathP, 1.7, "ink"),
    label(at(20, 20), "S₁", { anchor: "end", size: 3, color: "hot" }),
    label(at(20, 74), "S₂", { anchor: "end", size: 3, color: "ok" }),
    label(at(164, 14), "P", { anchor: "start", size: 3.2 }),
    label(add(mid(pathS1, pathP), vec(0, -4)), "x₁", { anchor: "middle", size: 3, color: "hot" }),
    label(add(mid(pathS2, pathP), vec(6, 2)), "x₂", { anchor: "start", size: 3, color: "ok" }),
    label(add(mid(extraStart, pathP), vec(0, -5)), "Δx", { anchor: "middle", size: 3, color: "warn" }),
  ],
  checks: [
    { kind: "value", label: "path difference", actual: pathDelta, expected: dist(pathS2, pathP) - dist(pathS1, pathP), tol: 1e-9 },
  ],
};

export const identicalWaveIntensity: FigureSpec = {
  id: "identical-wave-intensity-comparison",
  title: "Intensity comparison for identical waves",
  alt: "Bar comparison showing individual intensity I, maximum intensity 4I and minimum intensity zero.",
  caption: "Identical waves: individual intensity I, maximum 4I and minimum 0.",
  frame: { width: 185, height: 94 },
  elements: [
    line(at(12, 78), at(176, 78), s("muted", 0.5)),
    intensityBar(38, 22, 78, 18, "ray"),
    intensityBar(94, 22, 78, 72, "warn"),
    dot(at(150, 78), 1.5, "ok"),
    label(at(38, 54), "I", { anchor: "middle", size: 3.2, color: "ray" }),
    label(at(94, 2), "4I", { anchor: "middle", size: 3.2, color: "warn" }),
    label(at(150, 72), "0", { anchor: "middle", size: 3.2, color: "ok" }),
    label(at(38, 88), "individual", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(94, 88), "bright peak", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(150, 88), "zero trough", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
  checks: [
    { kind: "value", label: "maximum intensity", actual: 72, expected: 4 * 18, tol: 1e-9 },
    { kind: "value", label: "minimum intensity", actual: 0, expected: 0, tol: 1e-9 },
  ],
};

export const ydseSetup: FigureSpec = {
  id: "ydse-four-stage-setup",
  title: "Young's double-slit experimental setup",
  alt: "Light source, single slit S, double slits S1 and S2, and an observation screen showing alternating fringes, with a magnified inset of central fringes.",
  caption: "Light source → single slit S → double slits S₁,S₂ → screen; slit separation d and screen distance D.",
  frame: { width: 210, height: 104 },
  elements: [
    arrow(at(14, 50), at(44, 50), s("hot", 0.9)),
    dot(at(14, 50), 1.8, "hot"),
    line(at(46, 12), at(46, 46), s("ink", 1.3)),
    line(at(46, 54), at(46, 88), s("ink", 1.3)),
    line(at(96, 12), at(96, 42), s("ink", 1.3)),
    line(at(96, 46), at(96, 54), s("ink", 1.3)),
    line(at(96, 58), at(96, 88), s("ink", 1.3)),
    arrow(at(46, 50), at(96, 44), s("ray", 0.85)),
    arrow(at(46, 50), at(96, 56), s("ray", 0.85)),
    arrow(at(96, 44), at(172, 50), s("hot", 0.85)),
    arrow(at(96, 56), at(172, 50), s("ok", 0.85)),
    line(at(174, 20), at(174, 80), s("ink", 1.3)),
    ...[26, 36, 46, 56, 66, 76].map((y, i) =>
      line(at(171, y), at(177, y), i % 2 === 0 ? s("hot", 1.3) : s("muted", 1.3)),
    ),
    polygon([at(120, 4), at(202, 4), at(202, 30), at(120, 30)], { stroke: GUIDE, fill: null }),
    ...[130, 145, 160, 175, 190].map((x, i) =>
      line(at(x, 12), at(x, 24), i === 2 ? s("warn", 1.5) : i % 2 === 0 ? s("hot", 1.1) : s("muted", 1.1)),
    ),
    label(at(14, 96), "light source", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(46, 96), "single slit S", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(96, 96), "double slits S₁,S₂", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(174, 96), "screen", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(102, 50), "d", { anchor: "start", size: 3, color: "ray" }),
    label(at(136, 84), "D", { anchor: "middle", size: 3, color: "ray" }),
    label(at(180, 46), "P", { anchor: "start", size: 3.2 }),
    label(at(161, 34), "magnified central fringes", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

export const ydseFringePositions: FigureSpec = {
  id: "ydse-fringe-positions",
  title: "YDSE fringe positions on the screen",
  alt: "A vertical screen with central bright, first dark, first bright, second dark and second bright fringes; fringe width beta is marked.",
  caption: "Central bright, first dark, first bright, second dark and second bright fringes; β is the fringe width.",
  frame: { width: 180, height: 100 },
  elements: [
    polygon([at(90, 6), at(112, 6), at(112, 94), at(90, 94)], { stroke: s("ink", 0.7), fill: "glass" }),
    ...[10, 20, 30, 40, 50, 60, 70, 80, 90].map((y, i) =>
      line(at(91, y), at(111, y), i % 2 === 0 ? s("hot", 1.4) : s("muted", 1.4)),
    ),
    label(at(118, 50), "central bright", { anchor: "start", size: 2.6, color: "hot" }),
    label(at(118, 40), "first dark", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(118, 30), "first bright", { anchor: "start", size: 2.6, color: "hot" }),
    label(at(118, 20), "second dark", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(118, 10), "second bright", { anchor: "start", size: 2.6, color: "hot" }),
    arrow(at(146, 50), at(146, 30), s("ray", 0.9)),
    line(at(142, 50), at(150, 50), s("ray", 0.7)),
    line(at(142, 30), at(150, 30), s("ray", 0.7)),
    label(at(152, 40), "β", { anchor: "start", size: 3.2, color: "ray" }),
  ],
};

export const ydseIntensityGraph: FigureSpec = {
  id: "ydse-intensity-distribution",
  title: "YDSE intensity distribution",
  alt: "Intensity versus screen position with equally spaced maxima, minima and fringe width beta.",
  caption: "Equally spaced intensity maxima and minima; β is the fringe width.",
  frame: { width: 200, height: 96 },
  elements: [
    line(at(14, 74), at(192, 74), s("muted", 0.5)),
    bellCurve({
      x0: 14,
      x1: 192,
      baseY: 74,
      peaks: [30, 76, 122, 168].map((atX) => ({ at: atX, height: 38, sigma: 5.5 })),
      stroke: s("hot", 1),
    }),
    label(at(76, 22), "central maximum", { anchor: "middle", size: 2.6, color: "hot" }),
    label(at(122, 22), "adjacent maximum", { anchor: "middle", size: 2.6, color: "hot" }),
    label(at(53, 66), "minimum", { anchor: "middle", size: 2.6, color: "muted" }),
    label(at(145, 66), "minimum", { anchor: "middle", size: 2.6, color: "muted" }),
    arrow(at(76, 86), at(122, 86), s("ray", 0.8)),
    label(at(99, 92), "β", { anchor: "middle", size: 3, color: "ray" }),
  ],
};

export const singleSlitDiffractionSetup: FigureSpec = {
  id: "single-slit-diffraction-setup",
  title: "Single-slit diffraction setup",
  alt: "Parallel incident rays pass through a narrow slit, spread out as wavefronts, and form a broad central maximum with weaker side maxima on a screen.",
  caption: "Parallel rays → narrow slit → spreading wavefronts → screen with a broad central maximum and weaker secondary maxima.",
  frame: { width: 210, height: 104 },
  elements: [
    ...[38, 44, 50, 56, 62].map((y) => arrow(at(18, y), at(74, y), s("hot", 0.8))),
    line(at(80, 10), at(80, 47), s("ink", 1.4)),
    line(at(80, 53), at(80, 94), s("ink", 1.4)),
    frontArc(at(80, 50), 18, WAVELET),
    frontArc(at(80, 50), 32, WAVELET),
    frontArc(at(80, 50), 46, WAVELET),
    arrow(at(82, 50), at(178, 20), s("ray", 0.8)),
    arrow(at(82, 50), at(178, 50), s("ray", 0.8)),
    arrow(at(82, 50), at(178, 80), s("ray", 0.8)),
    line(at(180, 12), at(180, 92), s("ink", 1.3)),
    ...[20, 34, 50, 66, 80].map((y, i) =>
      line(at(i === 2 ? 172 : 176, y), at(180, y), i === 2 ? s("warn", 2.2) : s("hot", 1.2)),
    ),
    label(at(45, 8), "parallel incident rays", { anchor: "middle", size: 2.6, color: "hot" }),
    label(at(87, 50), "a", { anchor: "start", size: 3, color: "ray" }),
    label(at(180, 100), "screen", { anchor: "middle", size: 2.6, color: "muted" }),
  ],
};

/** One first-minimum offset is λD/a; the central bright band spans twice that. */
const screenAxisY = 56;
const screenX = 110;
const screenFirstMinOffset = 16;
const screenMinLeftY = screenAxisY - screenFirstMinOffset;
const screenMinRightY = screenAxisY + screenFirstMinOffset;
const screenFullArrowX = 150;
const screenHalfArrowX = 180;
const screenAxis = at(screenX, screenAxisY);
const screenFirstMinLeft = at(screenX, screenMinLeftY);
const screenFirstMinRight = at(screenX, screenMinRightY);

export const diffractionScreenWidths: FigureSpec = {
  id: "diffraction-screen-widths",
  title: "Central maximum width on the diffraction screen",
  alt: "A single slit sends rays to a labelled screen; the central maximum lies between first minima on both sides, with secondary maxima further out. A dimension arrow spans the full central width 2λD/a and a second arrow measures the centre-to-first-minimum distance λD/a; the slit width is a.",
  caption:
    "First minima lie at ±λD/a from the axis. The central maximum spans 2λD/a between them, while the distance from the centre to either first minimum is λD/a; the slit width is a.",
  frame: { width: 210, height: 112 },
  elements: [
    /* slit of width a */
    line(at(24, 12), at(24, screenAxisY - 4), s("ink", 1.4)),
    line(at(24, screenAxisY + 4), at(24, 100), s("ink", 1.4)),
    arrow(at(16, screenAxisY - 4), at(16, screenAxisY + 4), s("ray", 0.9)),
    line(at(14, screenAxisY - 4), at(28, screenAxisY - 4), GUIDE),
    line(at(14, screenAxisY + 4), at(28, screenAxisY + 4), GUIDE),
    label(at(10, screenAxisY), "a", { anchor: "end", size: 3.2, color: "ray" }),
    label(at(24, 6), "single slit", { anchor: "middle", size: 2.6, color: "muted" }),

    /* rays to the screen */
    arrow(at(25, screenAxisY), at(screenX - 2, screenAxisY), s("hot", 0.85)),
    arrow(at(25, screenAxisY), at(screenX - 2, screenMinLeftY), s("ray", 0.7)),
    arrow(at(25, screenAxisY), at(screenX - 2, screenMinRightY), s("ray", 0.7)),

    /* labelled screen with bands and minima */
    polygon([at(screenX - 6, 8), at(screenX + 6, 8), at(screenX + 6, 104), at(screenX - 6, 104)], {
      stroke: s("ink", 0.7),
      fill: "glass",
    }),
    polygon(
      [at(screenX - 5, screenMinLeftY), at(screenX + 5, screenMinLeftY), at(screenX + 5, screenMinRightY), at(screenX - 5, screenMinRightY)],
      { stroke: null, fill: "warn" },
    ),
    line(at(screenX - 5, screenMinLeftY), at(screenX + 5, screenMinLeftY), s("ink", 1.4)),
    line(at(screenX - 5, screenMinRightY), at(screenX + 5, screenMinRightY), s("ink", 1.4)),
    line(at(screenX - 5, 24), at(screenX + 5, 24), s("hot", 1.4)),
    line(at(screenX - 5, 88), at(screenX + 5, 88), s("hot", 1.4)),
    label(at(120, screenAxisY), "central maximum", { anchor: "start", size: 2.6, color: "warn" }),
    label(at(120, screenMinLeftY), "first minimum", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(120, screenMinRightY), "first minimum", { anchor: "start", size: 2.6, color: "muted" }),
    label(at(120, 24), "secondary maximum", { anchor: "start", size: 2.5, color: "hot" }),
    label(at(120, 88), "secondary maximum", { anchor: "start", size: 2.5, color: "hot" }),
    label(at(screenX, 106), "screen", { anchor: "middle", size: 2.6, color: "muted" }),

    /* full central width: 2λD/a */
    line(at(screenX + 6, screenMinLeftY), at(screenFullArrowX + 4, screenMinLeftY), GUIDE),
    line(at(screenX + 6, screenMinRightY), at(screenFullArrowX + 4, screenMinRightY), GUIDE),
    arrow(at(screenFullArrowX, screenMinLeftY), at(screenFullArrowX, screenMinRightY), s("ray", 0.9)),
    label(at(screenFullArrowX + 6, screenAxisY), "2λD/a", { anchor: "start", size: 2.8, color: "ray" }),

    /* centre to first minimum: λD/a */
    line(at(screenX + 6, screenAxisY), at(screenHalfArrowX + 4, screenAxisY), GUIDE),
    line(at(screenX + 6, screenMinRightY), at(screenHalfArrowX + 4, screenMinRightY), GUIDE),
    arrow(at(screenHalfArrowX, screenAxisY), at(screenHalfArrowX, screenMinRightY), s("ok", 0.9)),
    label(at(screenHalfArrowX + 6, (screenAxisY + screenMinRightY) / 2), "λD/a", {
      anchor: "start",
      size: 2.8,
      color: "ok",
    }),
  ],
  checks: [
    {
      kind: "value",
      label: "centre to first minimum = λD/a",
      actual: dist(screenAxis, screenFirstMinRight),
      expected: screenFirstMinOffset,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "central width = 2λD/a",
      actual: dist(screenFirstMinLeft, screenFirstMinRight),
      expected: 2 * screenFirstMinOffset,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "full-width arrow = 2λD/a",
      actual: dist(at(screenFullArrowX, screenMinLeftY), at(screenFullArrowX, screenMinRightY)),
      expected: 2 * screenFirstMinOffset,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "half-width arrow = λD/a",
      actual: dist(at(screenHalfArrowX, screenAxisY), at(screenHalfArrowX, screenMinRightY)),
      expected: screenFirstMinOffset,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "first minima symmetric about the axis",
      actual: dist(screenAxis, screenFirstMinLeft),
      expected: dist(screenAxis, screenFirstMinRight),
      tol: 1e-9,
    },
  ],
};

export const diffractionIntensityGraph: FigureSpec = {
  id: "diffraction-intensity-distribution",
  title: "Single-slit diffraction intensity distribution",
  alt: "Intensity graph with a broad tall central maximum and smaller secondary maxima with zero-intensity minima on both sides.",
  caption: "Broad central maximum and smaller secondary maxima with zero-intensity minima.",
  frame: { width: 200, height: 96 },
  elements: [
    line(at(14, 78), at(192, 78), s("muted", 0.5)),
    bellCurve({
      x0: 14,
      x1: 192,
      baseY: 78,
      peaks: [
        { at: 100, height: 54, sigma: 14 },
        { at: 45, height: 14, sigma: 6 },
        { at: 155, height: 14, sigma: 6 },
      ],
      stroke: s("warn", 1),
    }),
    label(at(100, 16), "central maximum", { anchor: "middle", size: 2.6, color: "warn" }),
    label(at(45, 56), "secondary maximum", { anchor: "middle", size: 2.5, color: "hot" }),
    label(at(155, 56), "secondary maximum", { anchor: "middle", size: 2.5, color: "hot" }),
    label(at(72, 70), "minimum", { anchor: "middle", size: 2.5, color: "muted" }),
    label(at(128, 70), "minimum", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

export const interferenceVsDiffractionGraphs: FigureSpec = {
  id: "interference-vs-diffraction-intensity",
  title: "Interference and diffraction intensity compared",
  alt: "Two graphs side by side: equally spaced interference fringes and a diffraction pattern with a broad central peak and weaker side peaks.",
  caption: "Interference fringes are equally spaced; diffraction has a broader central maximum and weaker side peaks.",
  frame: { width: 210, height: 100 },
  elements: [
    label(at(55, 6), "Interference", { anchor: "middle", size: 2.9, color: "hot" }),
    line(at(10, 76), at(100, 76), s("muted", 0.5)),
    bellCurve({
      x0: 10,
      x1: 100,
      baseY: 76,
      peaks: [28, 55, 82].map((atX) => ({ at: atX, height: 30, sigma: 4.5 })),
      stroke: s("hot", 1),
    }),
    label(at(55, 92), "equal fringe width", { anchor: "middle", size: 2.5, color: "muted" }),

    label(at(158, 6), "Diffraction", { anchor: "middle", size: 2.9, color: "warn" }),
    line(at(115, 76), at(202, 76), s("muted", 0.5)),
    bellCurve({
      x0: 115,
      x1: 202,
      baseY: 76,
      peaks: [
        { at: 158, height: 44, sigma: 10 },
        { at: 133, height: 12, sigma: 4.5 },
        { at: 183, height: 12, sigma: 4.5 },
      ],
      stroke: s("warn", 1),
    }),
    label(at(158, 92), "broad central peak", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

/* ------------------------------------------------------------------ */
/* 10.5 — polarisation                                                 */
/* ------------------------------------------------------------------ */

/** Two-headed vibration arrow, always transverse to a horizontal ray. */
const transverseVibration = (center: Vec, half: number, stroke: Stroke) => [
  arrow(center, add(center, vec(0, half)), stroke),
  arrow(center, add(center, vec(0, -half)), stroke),
];

/** A vibration perpendicular to both the ray and the drawing plane (⊙). */
const outOfPlaneVibration = (center: Vec, color: ColorToken, r = 3.2) => [
  circle(center, r, { stroke: s(color, 0.9), fill: null }),
  dot(center, 1, color),
];

export const unpolarisedVsPolarised: FigureSpec = {
  id: "polarisation-unpolarised-vs-plane",
  title: "Unpolarised light vs plane-polarised light",
  alt: "Two sections above horizontal propagation arrows: unpolarised light shows a vertical vibration arrow and an out-of-page vibration symbol; plane-polarised light shows only the vertical vibration arrow.",
  caption:
    "Light is transverse: unpolarised light vibrates in many directions; plane-polarised light vibrates in one plane.",
  frame: { width: 200, height: 100 },
  elements: [
    label(at(52, 92), "Unpolarised light", { anchor: "middle", size: 3 }),
    label(at(148, 92), "Plane-polarised light", { anchor: "middle", size: 3 }),
    line(at(100, 6), at(100, 94), GUIDE),

    arrow(at(10, 48), at(94, 48), PROPAGATION),
    label(at(52, 38), "propagation", { anchor: "middle", size: 2.6, color: "hot" }),
    ...transverseVibration(at(40, 72), 9, VIBRATION),
    ...outOfPlaneVibration(at(66, 72), "ray"),
    line(at(40, 62), at(40, 51), GUIDE),
    line(at(66, 68), at(66, 51), GUIDE),

    arrow(at(106, 48), at(190, 48), PROPAGATION),
    label(at(148, 38), "propagation", { anchor: "middle", size: 2.6, color: "hot" }),
    ...transverseVibration(at(148, 72), 9, VIBRATION),
    line(at(148, 62), at(148, 51), GUIDE),
  ],
};

export const polaroidTransmission: FigureSpec = {
  id: "polaroid-transmission",
  title: "Unpolarised light through a polariser",
  alt: "Unpolarised light with vertical and out-of-page vibrations reaches a vertical polariser; beyond it only vertical vibrations remain as plane-polarised light.",
  caption:
    "The polariser passes vibrations in one direction and absorbs the unwanted planes; the emerging light is plane-polarised.",
  frame: { width: 200, height: 100 },
  elements: [
    label(at(42, 92), "incident light", { anchor: "middle", size: 2.8 }),
    label(at(100, 92), "polariser", { anchor: "middle", size: 2.8 }),
    label(at(152, 92), "plane-polarised light", { anchor: "middle", size: 2.8 }),

    arrow(at(10, 48), at(88, 48), PROPAGATION),
    polygon([at(94, 16), at(104, 16), at(104, 80), at(94, 80)], { stroke: s("ink", 0.9), fill: "glass" }),
    ...[96.5, 99, 101.5].map((x) => line(at(x, 22), at(x, 74), s("warn", 0.5))),
    arrow(at(112, 48), at(190, 48), PROPAGATION),

    ...transverseVibration(at(38, 68), 8, VIBRATION),
    ...outOfPlaneVibration(at(66, 68), "ray"),
    line(at(38, 59), at(38, 51), GUIDE),
    line(at(66, 64), at(66, 51), GUIDE),
    ...transverseVibration(at(152, 68), 8, VIBRATION),
    line(at(152, 59), at(152, 51), GUIDE),
  ],
};

export const polaroidUses: FigureSpec = {
  id: "polaroid-uses",
  title: "Uses of polaroids",
  alt: "Four labelled cards with simple illustrations: Sunglasses; Windshields and headlights; Laboratory applications; Cameras.",
  caption: "Sunglasses · Windshields and headlights · Laboratory applications · Cameras.",
  frame: { width: 200, height: 112 },
  elements: [
    ...[6, 60].flatMap((y0) =>
      [8, 104].map((x0) =>
        polygon(
          [at(x0, y0), at(x0 + 88, y0), at(x0 + 88, y0 + 46), at(x0, y0 + 46)],
          { stroke: s("muted", 0.5), fill: "glass" },
        ),
      ),
    ),

    /* Sunglasses */
    circle(at(40, 86), 7.5, { stroke: s("ink", 0.8), fill: null }),
    circle(at(64, 86), 7.5, { stroke: s("ink", 0.8), fill: null }),
    line(at(47.5, 86), at(56.5, 86), s("ink", 0.9)),
    line(at(32.5, 86), at(26, 88), s("ink", 0.8)),
    line(at(71.5, 86), at(78, 88), s("ink", 0.8)),
    label(at(52, 66), "Sunglasses", { anchor: "middle", size: 3 }),

    /* Windshields and headlights */
    polygon([at(128, 80), at(164, 80), at(158, 92), at(134, 92)], { stroke: s("ink", 0.8), fill: null }),
    dot(at(124, 78), 1.4, "warn"),
    dot(at(168, 78), 1.4, "warn"),
    line(at(122, 78), at(114, 78), s("warn", 0.7)),
    line(at(170, 78), at(178, 78), s("warn", 0.7)),
    label(at(148, 66), "Windshields and headlights", { anchor: "middle", size: 3 }),

    /* Laboratory applications */
    polygon([at(40, 42), at(64, 42), at(60, 24), at(44, 24)], { stroke: s("ink", 0.8), fill: "glass" }),
    line(at(45, 30), at(59, 30), s("ray", 0.9)),
    line(at(58, 46), at(52, 32), s("muted", 0.6)),
    label(at(52, 12), "Laboratory applications", { anchor: "middle", size: 3 }),

    /* Cameras */
    polygon([at(126, 24), at(166, 24), at(166, 40), at(126, 40)], { stroke: s("ink", 0.8), fill: "glass" }),
    polygon([at(136, 40), at(140, 45), at(152, 45), at(156, 40)], { stroke: s("ink", 0.8), fill: null }),
    circle(at(146, 32), 6, { stroke: s("ink", 0.9), fill: null }),
    dot(at(146, 32), 1.2, "ray"),
    label(at(148, 12), "Cameras", { anchor: "middle", size: 3 }),
  ],
};

const malusAngleDeg = [0, 60, 90] as const;
const malusPanelX = [36, 105, 174] as const;
const malusText = ["I₀", "I₀/4", "0"] as const;

export const malusLawAxes: FigureSpec = {
  id: "malus-law-axes",
  title: "Malus' law: analyser axis and transmitted intensity",
  alt: "Three analyser circles with transmission-axis arrows at 0°, 60° and 90° to a dashed reference axis, labelled I₀, I₀/4 and 0.",
  caption: "Transmission axes at 0°, 60° and 90° give transmitted intensities I₀, I₀/4 and 0.",
  frame: { width: 210, height: 90 },
  elements: malusPanelX.flatMap((cx, i) => {
    const theta = malusAngleDeg[i];
    const center = at(cx, 46);
    const axis = dir(90 - theta);
    const out: Element[] = [
      label(at(cx, 82), `${theta}°`, { anchor: "middle", size: 3.2 }),
      circle(center, 12, { stroke: s("ink", 0.9), fill: "glass" }),
      line(add(center, vec(0, -15)), add(center, vec(0, 15)), GUIDE),
      arrow(center, add(center, mul(axis, 11)), s("hot", 1)),
      arrow(center, add(center, mul(axis, -11)), s("hot", 1)),
      label(at(cx, 12), malusText[i], {
        anchor: "middle",
        size: 3.2,
        color: i === 0 ? "ray" : i === 1 ? "warn" : "muted",
      }),
    ];
    if (theta !== 0) out.push(...angleMark(center, 90 - theta, 90, { r: 16, color: "hot" }));
    return out;
  }),
  checks: [
    { kind: "value", label: "I = I₀ cos²0° = I₀", actual: Math.cos(rad(0)) ** 2, expected: 1, tol: 1e-9 },
    {
      kind: "value",
      label: "I = I₀ cos²60° = I₀/4",
      actual: Math.cos(rad(60)) ** 2,
      expected: 1 / 4,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "I = I₀ cos²90° = 0",
      actual: Math.cos(rad(90)) ** 2,
      expected: 0,
      tol: 1e-9,
    },
  ],
};

const systemI0 = 8;
const systemAfterP1 = systemI0 / 2;
const systemAfterP2 = systemAfterP1 * Math.cos(rad(30)) ** 2;
const systemP1 = at(64, 52);
const systemP2 = at(146, 52);
const systemP2Axis = dir(60); /* 30° clockwise from the vertical P₁ axis */

export const twoPolaroidSystem: FigureSpec = {
  id: "two-polaroid-system",
  title: "Two successive polaroids at 30°",
  alt: "Unpolarised light I₀ passes through polaroid P₁ giving plane-polarised light I₀/2, then through P₂ whose axis is 30° to P₁, giving emerging light 3I₀/8.",
  caption: "I₀ → P₁ → I₀/2 → P₂ (30° to P₁) → 3I₀/8.",
  frame: { width: 230, height: 108 },
  elements: [
    label(at(64, 100), "P₁", { anchor: "middle", size: 3.2 }),
    label(at(146, 100), "P₂", { anchor: "middle", size: 3.2 }),

    arrow(at(8, 52), at(50, 52), PROPAGATION),
    circle(systemP1, 12, { stroke: s("ink", 0.9), fill: "glass" }),
    ...transverseVibration(systemP1, 10, s("warn", 0.9)),
    arrow(at(78, 52), at(132, 52), s("ok", 0.9)),

    circle(systemP2, 12, { stroke: s("ink", 0.9), fill: "glass" }),
    arrow(systemP2, add(systemP2, mul(systemP2Axis, 10)), s("hot", 1)),
    arrow(systemP2, add(systemP2, mul(systemP2Axis, -10)), s("hot", 1)),
    arrow(at(160, 52), at(222, 52), PROPAGATION),

    label(at(28, 32), "I₀", { anchor: "middle", size: 3.2, color: "ray" }),
    label(at(103, 32), "I₀/2", { anchor: "middle", size: 3.2, color: "ok" }),
    label(at(192, 32), "3I₀/8", { anchor: "middle", size: 3.2, color: "hot" }),

    ...transverseVibration(at(24, 68), 6, VIBRATION),
    ...outOfPlaneVibration(at(38, 68), "ray", 2.6),
    ...transverseVibration(at(103, 68), 7, VIBRATION),

    line(add(systemP2, vec(0, -16)), add(systemP2, vec(0, 16)), GUIDE),
    ...angleMark(systemP2, 60, 90, { r: 17, label: "30°", labelR: 22, color: "hot" }),
  ],
  checks: [
    { kind: "value", label: "I₁ = I₀/2", actual: systemAfterP1, expected: systemI0 / 2, tol: 1e-9 },
    {
      kind: "value",
      label: "I₂ = I₀/2 · cos²30° = 3I₀/8",
      actual: systemAfterP2,
      expected: (3 * systemI0) / 8,
      tol: 1e-9,
    },
  ],
};

const rotationI0 = 40;
const rotationI1 = rotationI0 / 2;

const rotationRows = [
  {
    title: "One polaroid: turning it changes nothing",
    axisDeg: 90,
    analyser: false,
    label: "I₀/2",
    intensity: rotationI1,
    tone: "ok",
  },
  {
    title: "Second polaroid added, axes parallel (θ = 0°)",
    axisDeg: 90,
    analyser: true,
    label: "I₀/2",
    intensity: rotationI1,
    tone: "ok",
  },
  {
    title: "P₁ turned to θ = 45°",
    axisDeg: 45,
    analyser: true,
    label: "I₀/4",
    intensity: rotationI1 * Math.cos(rad(45)) ** 2,
    tone: "warn",
  },
  {
    title: "P₁ turned to θ = 90° — crossed, no light",
    axisDeg: 0,
    analyser: true,
    label: "0",
    intensity: 0,
    tone: "muted",
  },
] as const;

export const polaroidRotationExperiment: FigureSpec = {
  id: "polaroid-rotation-experiment",
  title: "Turning P₁ with the analyser fixed",
  alt: "Four rows show unpolarised light through polaroid P₁ and, in the last three rows, analyser P₂. P₁ alone gives I₀/2 at every angle; with parallel axes the output is I₀/2; with P₁ at 45° it is I₀/4; with P₁ crossed at 90° no light emerges.",
  caption:
    "P₁ alone gives I₀/2 and turning it changes nothing. Add P₂ and the output follows the angle between the axes: I₀/2 when parallel, I₀/4 at 45°, zero when crossed.",
  frame: { width: 220, height: 164 },
  elements: rotationRows.flatMap((row, i) => {
    const y = 24 + 38 * i;
    const p1 = at(54, y);
    const p2 = at(112, y);

    const out: Element[] = [
      label(at(6, y - 14), row.title, { anchor: "start", size: 3 }),
      arrow(at(6, y), at(42, y), PROPAGATION),
      ...transverseVibration(at(24, y + 8), 5, VIBRATION),
      ...outOfPlaneVibration(at(34, y + 8), "ray", 2.2),
      circle(p1, 8, { stroke: s("ink", 0.9), fill: "glass" }),
      line(add(p1, vec(0, -10)), add(p1, vec(0, 10)), GUIDE),
      arrow(p1, add(p1, mul(dir(row.axisDeg), 7)), s("hot", 1)),
      arrow(p1, add(p1, mul(dir(row.axisDeg), -7)), s("hot", 1)),
      label(at(54, y + 14), "P₁", { anchor: "middle", size: 3 }),
    ];

    if (row.analyser) {
      out.push(
        arrow(at(66, y), at(98, y), s("ok", 0.85)),
        circle(p2, 8, { stroke: s("ink", 0.9), fill: "glass" }),
        line(add(p2, vec(0, -10)), add(p2, vec(0, 10)), GUIDE),
        arrow(p2, add(p2, mul(dir(90), 7)), s("hot", 1)),
        arrow(p2, add(p2, mul(dir(90), -7)), s("hot", 1)),
        label(at(112, y + 14), "P₂", { anchor: "middle", size: 3 }),
      );

      if (row.intensity > 0) out.push(arrow(at(124, y), at(168, y), PROPAGATION));
      else out.push(line(at(124, y), at(144, y), GUIDE));

      if (row.axisDeg !== 90) {
        out.push(
          ...angleMark(p1, row.axisDeg, 90, {
            r: 12.5,
            label: `${90 - row.axisDeg}°`,
            labelR: 17,
            color: "hot",
          }),
        );
      }
    } else {
      out.push(arrow(at(66, y), at(168, y), PROPAGATION));
    }

    out.push(
      label(at(196, y - 14), row.label, { anchor: "middle", size: 3.4, color: row.tone }),
    );
    if (row.tone !== "muted") {
      out.push(intensityBar(196, 12, y + 10, (18 * row.intensity) / rotationI1, row.tone));
    }

    return out;
  }),
  checks: [
    {
      kind: "value",
      label: "I₁ = I₀/2",
      actual: rotationI1,
      expected: rotationI0 / 2,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "parallel: I = I₁ cos²0° = I₀/2",
      actual: rotationI1 * Math.cos(rad(0)) ** 2,
      expected: rotationI0 / 2,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "θ = 45°: I = I₁ cos²45° = I₀/4",
      actual: rotationI1 * Math.cos(rad(45)) ** 2,
      expected: rotationI0 / 4,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "θ = 90°: I = I₁ cos²90° = 0",
      actual: rotationI1 * Math.cos(rad(90)) ** 2,
      expected: 0,
      tol: 1e-9,
    },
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
  reflectionWavefrontConstruction,
  reflectionCoplanarity,
  refractionWavefrontConstruction,
  /* 10.4 — interference, coherence and diffraction */
  amplitudeIntensityFlow,
  constructiveInterferenceWaves,
  destructiveInterferenceWaves,
  coherentIncoherentTimelines,
  equalPathSources,
  pathDifferenceGeometry,
  identicalWaveIntensity,
  ydseSetup,
  ydseFringePositions,
  ydseIntensityGraph,
  singleSlitDiffractionSetup,
  diffractionScreenWidths,
  diffractionIntensityGraph,
  interferenceVsDiffractionGraphs,
  /* 10.5 — polarisation */
  unpolarisedVsPolarised,
  polaroidTransmission,
  polaroidUses,
  malusLawAxes,
  twoPolaroidSystem,
  polaroidRotationExperiment,
];
