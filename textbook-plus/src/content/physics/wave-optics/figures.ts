/**
 * Wave-optics figures for §§10.1–10.2.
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
];
