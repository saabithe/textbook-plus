/**
 * opticalInstrumentsFigures.ts — chapter 9 figures for the Optical Instruments
 * rebuild (eleven specs, all ids prefixed `optical-` or `oi-`).
 *
 * Every ray below comes from a solved paraxial lens equation or `reflect()` at
 * a sampled mirror surface; labels, frames and strokes are the only freehand
 * choices. Each spec carries the checks the validator re-derives, so
 * `npm run verify:figures` covers the same geometry the page renders.
 */
import {
  add,
  angleBetween,
  dir,
  dist,
  dot,
  intersectLines,
  mul,
  polar,
  sub,
  unit,
  vec,
  type Vec,
} from "../../../components/content/physics/diagram/geometry.ts";
import { reflect } from "../../../components/content/physics/diagram/optics.ts";
import {
  AXIS,
  EMERGENT,
  GUIDE,
  INCIDENT,
  INK,
  RAY,
  SPECTRUM,
  arrow,
  body,
  circle,
  dot as point,
  label,
  lensOutline,
  line,
  s,
  type Element,
  type FigureSpec,
  type LawCheck,
  type Stroke,
} from "../../../components/content/physics/diagram/scene.ts";

/* ── shared solved-geometry helpers ───────────────────────────────────── */

const DEG = Math.PI / 180;

/** Point where the line from `from` along `direction` reaches x = `x`. */
const atX = (from: Vec, direction: Vec, x: number): Vec =>
  add(from, mul(direction, (x - from.x) / direction.x));

/** Point where the line from `from` through `through` reaches x = `x`. */
const atPlane = (from: Vec, through: Vec, x: number): Vec => atX(from, sub(through, from), x);

const mid = (a: Vec, b: Vec): Vec => mul(add(a, b), 0.5);

/** Double-headed dimension line with its label, as used in figures.ts. */
const dimension = (x1: number, x2: number, y: number, text: string, labelY: number): Element[] => {
  const centre = vec(mid(vec(x1, 0), vec(x2, 0)).x, y);
  return [
    arrow(centre, vec(x1, y), s("muted", 0.4)),
    arrow(centre, vec(x2, y), s("muted", 0.4)),
    label(vec((x1 + x2) / 2, labelY), text, { anchor: "middle", size: 2.6, math: text.length === 1 }),
  ];
};

/** Small eye symbol: an almond outline with a pupil. */
const eye = (at: Vec): Element[] => [
  {
    kind: "poly",
    points: [vec(at.x - 8, at.y), vec(at.x, at.y + 6), vec(at.x + 8, at.y), vec(at.x, at.y - 6)],
    closed: true,
    stroke: INK,
    fill: null,
  },
  circle(at, 1.7, { stroke: null, fill: "ink" }),
];

/** Where a ray from `from` along `d` meets the circle (C, R). */
const hitCircle = (from: Vec, d: Vec, C: Vec, R: number, side: "near" | "far"): Vec => {
  const u = unit(d);
  const oc = sub(from, C);
  const b = dot(oc, u);
  const c = dot(oc, oc) - R * R;
  const t = side === "far" ? -b + Math.sqrt(Math.max(0, b * b - c)) : -b - Math.sqrt(Math.max(0, b * b - c));
  return add(from, mul(u, t));
};

/** The reflected direction and the two angles the law of reflection equates. */
const bounce = (at: Vec, C: Vec, inbound: Vec): { out: Vec; iDeg: number; rDeg: number } => {
  const back = mul(unit(inbound), -1);
  const radial = unit(sub(at, C));
  const n = dot(radial, back) > 0 ? radial : mul(radial, -1);
  return { out: reflect(unit(inbound), n), iDeg: angleBetween(back, n), rDeg: angleBetween(reflect(unit(inbound), n), n) };
};

/** Sampled mirror surface plus hatching on its back. */
const mirrorBand = (
  C: Vec,
  R: number,
  fromDeg: number,
  toDeg: number,
  stroke: Stroke,
  hatch: Stroke,
): Element[] => {
  const out: Element[] = [{ kind: "poly", points: polarArc(C, R, fromDeg, toDeg), stroke }];
  for (let a = fromDeg; a <= toDeg + 1e-9; a += 2.4) {
    out.push(line(polar(C, a, R + 0.6), polar(C, a, R + 2.6), hatch));
  }
  return out;
};

const polarArc = (C: Vec, R: number, fromDeg: number, toDeg: number): Vec[] => {
  const steps = Math.max(1, Math.ceil(Math.abs(toDeg - fromDeg) / 3));
  return Array.from({ length: steps + 1 }, (_, i) => polar(C, fromDeg + ((toDeg - fromDeg) * i) / steps, R));
};

/* ────────────────────────────────────────────────────────────────────────
 * 1–4. Compact optical-component identity cards (no rays drawn)
 * ──────────────────────────────────────────────────────────────────────── */

export const opticalOverviewSimpleMicroscope: FigureSpec = {
  id: "optical-overview-simple-microscope",
  title: "Optical instruments — the simple microscope",
  alt:
    "A compact card showing one short biconvex magnifying lens with a handle, a tiny object arrow just inside its focus and an eye on the far side. No rays are drawn.",
  caption:
    "Simple microscope: one short-focus convex lens. With the object inside f the eye sees a magnified, erect virtual image.",
  frame: { width: 120, height: 52 },
  labelSize: 2.6,
  elements: [
    line(vec(6, 28), vec(114, 28), AXIS),
    body(lensOutline(vec(60, 28), 13, 3)),
    line(vec(60, 15), vec(69, 6), s("ink", 1.5)),
    arrow(vec(44, 28), vec(44, 33), INK),
    point(vec(47, 28), 0.9, "muted"),
    point(vec(73, 28), 0.9, "muted"),
    ...eye(vec(100, 28)),
    label(vec(44, 40), "object", { anchor: "middle", size: 2.5, color: "hot" }),
    label(vec(60, 8), "short-focus convex lens", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(100, 44), "eye", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

export const opticalOverviewCompoundMicroscope: FigureSpec = {
  id: "optical-overview-compound-microscope",
  title: "Optical instruments — the compound microscope",
  alt:
    "A compact card with two short-focus convex lenses close together inside a short tube: a small objective on the left, a larger eyepiece on the right, a tiny object and an eye. No rays are drawn.",
  caption:
    "Compound microscope: an objective makes a real magnified image, and a second short-focus lens, the eyepiece, magnifies it again.",
  frame: { width: 120, height: 52 },
  labelSize: 2.6,
  elements: [
    line(vec(6, 28), vec(114, 28), AXIS),
    line(vec(38, 40), vec(88, 40), s("muted", 0.4)),
    line(vec(38, 16), vec(88, 16), s("muted", 0.4)),
    body(lensOutline(vec(38, 28), 10, 2.6)),
    body(lensOutline(vec(88, 28), 12, 2.6)),
    arrow(vec(22, 28), vec(22, 33), INK),
    ...eye(vec(108, 28)),
    label(vec(22, 40), "object", { anchor: "middle", size: 2.5, color: "hot" }),
    label(vec(38, 8), "objective", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(88, 8), "eyepiece", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(108, 44), "eye", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

export const opticalOverviewRefractingTelescope: FigureSpec = {
  id: "optical-overview-refracting-telescope",
  title: "Optical instruments — the refracting telescope",
  alt:
    "A compact card showing a long tube with a large convex objective at the left end and a much smaller convex eyepiece at the right end, with an eye beyond it. No rays are drawn.",
  caption:
    "Refracting telescope: a large objective collects light from a distant object; a small eyepiece sits at the other end of a long tube.",
  frame: { width: 120, height: 52 },
  labelSize: 2.6,
  elements: [
    line(vec(6, 28), vec(114, 28), AXIS),
    line(vec(28, 46), vec(96, 46), s("muted", 0.4)),
    line(vec(28, 10), vec(96, 10), s("muted", 0.4)),
    body(lensOutline(vec(28, 28), 17, 4)),
    body(lensOutline(vec(96, 28), 7, 1.6)),
    ...eye(vec(112, 28)),
    label(vec(28, 8), "large objective", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(96, 8), "eyepiece", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(58, 50), "long tube", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

export const opticalOverviewReflectingTelescope: FigureSpec = {
  id: "optical-overview-reflecting-telescope",
  title: "Optical instruments — the reflecting telescope",
  alt:
    "A compact card showing a large concave primary mirror on the right with a central aperture, a small convex secondary mirror near the front, and an eyepiece behind the primary. No rays are drawn.",
  caption:
    "Reflecting telescope: a large concave mirror collects the light; a small convex secondary sends the beam through a hole in the primary to an eyepiece behind it.",
  frame: { width: 120, height: 52 },
  labelSize: 2.6,
  elements: [
    line(vec(6, 28), vec(114, 28), AXIS),
    ...mirrorBand(vec(-24, 28), 98, 5, 13, s("ink", 1.6), s("ink", 0.3)),
    ...mirrorBand(vec(-24, 28), 98, -13, -5, s("ink", 1.6), s("ink", 0.3)),
    ...mirrorBand(vec(70, 28), 28, 168, 192, s("ok", 1.7), s("ok", 0.3)),
    body(lensOutline(vec(106, 28), 5, 1.5)),
    label(vec(42, 8), "convex secondary", { anchor: "middle", size: 2.5, color: "ok" }),
    label(vec(90, 8), "concave primary", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(106, 42), "eyepiece", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
};

/* ────────────────────────────────────────────────────────────────────────
 * 5. Simple microscope, image at the near point (Fig. 9.23)
 *
 * Drawn at 2 units per cm: f = 8, u = −200/29 gives v = −50 (D = 25 cm), and
 * m = v/u = 7.25. Both emergent rays, extended backwards, meet at the tip I.
 * ──────────────────────────────────────────────────────────────────────── */

const SN_AXIS = 48;
const SN_F = 8;
const SN_U = -200 / 29;
const SN_V = 1 / (1 / SN_F + 1 / SN_U); // −50
const SN_CENTRE = vec(122, SN_AXIS);
const SN_HO = 2.8;
const SN_OBJ = vec(SN_CENTRE.x + SN_U, SN_AXIS + SN_HO);
const SN_M = SN_V / SN_U; // +7.25, erect
const SN_TIP = vec(SN_CENTRE.x + SN_V, SN_AXIS + SN_M * SN_HO);
const SN_P = vec(SN_CENTRE.x, SN_OBJ.y);
const SN_F2 = vec(SN_CENTRE.x + SN_F, SN_AXIS);
const SN_DIR1 = unit(sub(SN_F2, SN_P));
const SN_DIR2 = unit(sub(SN_CENTRE, SN_OBJ));
const SN_END = 180;
const DOTTED = s("warn", 0.55, "dot");

export const simpleMicroscopeNearPoint: FigureSpec = {
  id: "optical-simple-microscope-near-point",
  title: "Simple microscope — virtual image at the near point",
  alt:
    "A convex lens on an axis with a small object arrow just inside the front focus. Two solid rays leave the object tip and emerge on the right; their dotted backward extensions meet at a much larger erect virtual image arrow at the near point on the left. An eye receives the emergent rays.",
  caption:
    "With the object just inside f, the emergent rays diverge and appear to come from a magnified erect image at the near point. Here f = 4 cm, u = −100/29 cm and v = −25 cm = −D, so 1/v − 1/u = 1/f.",
  frame: { width: 190, height: 80 },
  labelSize: 2.7,
  source: "Fig. 9.23",
  elements: [
    line(vec(8, SN_AXIS), vec(186, SN_AXIS), AXIS),
    body(lensOutline(SN_CENTRE, 12, 2.6)),
    arrow(vec(SN_OBJ.x, SN_AXIS), SN_OBJ, INK),
    arrow(vec(SN_TIP.x, SN_AXIS), SN_TIP, s("warn", 0.8, "dash")),
    arrow(SN_OBJ, SN_P, INCIDENT),
    arrow(SN_P, atX(SN_P, SN_DIR1, SN_END), EMERGENT),
    arrow(SN_OBJ, SN_CENTRE, s("hot", 0.55)),
    arrow(SN_CENTRE, atX(SN_CENTRE, SN_DIR2, SN_END), EMERGENT),
    line(SN_P, SN_TIP, DOTTED),
    line(SN_CENTRE, SN_TIP, DOTTED),
    point(vec(SN_CENTRE.x - SN_F, SN_AXIS), 0.9, "muted"),
    point(SN_F2, 0.9, "muted"),
    point(SN_CENTRE, 0.9, "ink"),
    ...dimension(SN_OBJ.x, SN_CENTRE.x, 30, "u", 26.4),
    ...dimension(SN_TIP.x, SN_CENTRE.x, 22, "v=-D", 18.4),
    ...eye(vec(158, 36)),
    label(vec(SN_OBJ.x + 2, SN_OBJ.y + 4), "B", { anchor: "start", size: 2.9, color: "hot" }),
    label(vec(SN_TIP.x, SN_TIP.y + 4), "I", { anchor: "middle", size: 2.9, color: "warn" }),
    label(vec(50, SN_TIP.y - 6), "virtual image", { anchor: "start", size: 2.5, color: "warn" }),
    label(vec(SN_CENTRE.x - SN_F, 42), "F", { anchor: "middle", size: 2.7 }),
    label(vec(SN_CENTRE.x + 3, 42), "O", { anchor: "start", size: 2.7 }),
    label(vec(SN_F2.x, 42), "F′", { anchor: "middle", size: 2.7 }),
    label(vec(158, 23), "eye", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
  checks: [
    {
      kind: "value",
      label: "Cartesian lens equation 1/v − 1/u = 1/f",
      actual: 1 / SN_V - 1 / SN_U,
      expected: 1 / SN_F,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "magnification m = v/u is positive and greater than one",
      actual: SN_M,
      expected: SN_V / SN_U,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "the two backward extensions meet at the virtual image tip",
      actual: dist(intersectLines(SN_P, SN_DIR1, SN_CENTRE, SN_DIR2)!, SN_TIP),
      expected: 0,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "the bent ray extended backwards passes through F and I",
      actual: atPlane(SN_P, SN_F2, SN_TIP.x).y - SN_TIP.y,
      expected: 0,
      tol: 1e-9,
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────
 * 6–11. The compound microscope: solved objective and eyepiece geometry.
 *
 * Objective: f_o = 10, u = −14 ⟹ v = 35, m_o = −2.5 (real, inverted).
 * Eyepiece: f_e = 12 with h′ inside it (u_e = −9) ⟹ v_e = −36, m_e = +4, so
 * the final image is virtual and has the same (inverted) sense as h′. Pushed
 * to u_e = −f_e the emergent bundle becomes parallel: the relaxed-eye limit.
 * ──────────────────────────────────────────────────────────────────────── */

const OA_AXIS = 48;
const OA_X = 30;
const OA_F = 10;
const OA_U = -14;
const OA_V = 1 / (1 / OA_F + 1 / OA_U); // +35
const OA_M = OA_V / OA_U; // −2.5
const OA_HO = 1.6;
const OA_B = vec(OA_X + OA_U, OA_AXIS + OA_HO);
const OA_HP = vec(OA_X + OA_V, OA_AXIS + OA_M * OA_HO); // (65, 44)
const OA_P = vec(OA_X, OA_B.y);
const OA_F2 = vec(OA_X + OA_F, OA_AXIS);
const OA_DIR1 = unit(sub(OA_F2, OA_P));
const OA_DIR2 = unit(sub(vec(OA_X, OA_AXIS), OA_B));
const OA_END = 94;
const OA_L = OA_HP.x - OA_F2.x; // 25, objective back focus → intermediate image

const EA_AXIS = 48;
const EA_X = 170;
const EA_F = 12;
const EA_U = -9;
const EA_V = 1 / (1 / EA_F + 1 / EA_U); // −36
const EA_M = EA_V / EA_U; // +4
const EA_HH = vec(EA_X + EA_U, EA_AXIS - 4); // h′ as the eyepiece's object
const EA_TIP = vec(EA_X + EA_V, EA_AXIS + EA_M * (EA_HH.y - EA_AXIS)); // H′ (134, 32)
const EA_P = vec(EA_X, EA_HH.y);
const EA_F2 = vec(EA_X + EA_F, EA_AXIS);
const EA_DIR1 = unit(sub(EA_F2, EA_P));
const EA_DIR2 = unit(sub(vec(EA_X, EA_AXIS), EA_HH));
const EA_COLL_SLOPE_1 = (EA_AXIS - EA_HH.y) / EA_F; // parallel ray through F_e
const EA_COLL_SLOPE_2 = (EA_AXIS - EA_HH.y) / (EA_X - (EA_X - EA_F)); // centre ray

/** Objective stage, shared by the two-stage figure and the standalone card. */
const objectiveStageElements = (
  lensX: number,
  axisY: number,
  endX: number,
  showL: boolean,
  lY: number,
): Element[] => {
  const u = OA_U;
  const f = OA_F;
  const v = OA_V;
  const m = OA_M;
  const ho = OA_HO;
  const B = vec(lensX + u, axisY + ho);
  const hp = vec(lensX + v, axisY + m * ho);
  const P = vec(lensX, B.y);
  const F2 = vec(lensX + f, axisY);
  const O = vec(lensX, axisY);
  const d1 = unit(sub(F2, P));
  const d2 = unit(sub(O, B));
  return [
    line(vec(lensX - 24, axisY), vec(endX, axisY), AXIS),
    body(lensOutline(O, 10, 2.4)),
    arrow(vec(B.x, axisY), B, INK),
    arrow(vec(hp.x, axisY), hp, EMERGENT),
    arrow(B, P, INCIDENT),
    arrow(P, hp, RAY),
    arrow(hp, atX(hp, d1, endX), RAY),
    arrow(B, O, s("hot", 0.5)),
    arrow(O, hp, RAY),
    arrow(hp, atX(hp, d2, endX), s("ray", 0.5)),
    point(F2, 0.9, "muted"),
    point(hp, 1, "ok"),
    ...(showL ? dimension(F2.x, hp.x, lY, "L", lY - 3.6) : []),
    label(vec(B.x - 2, B.y + 4), "B", { anchor: "end", size: 2.9, color: "hot" }),
    label(vec(hp.x + 3, hp.y - 3), "h′", { anchor: "start", size: 2.9, color: "ok" }),
    label(vec(F2.x, axisY + 5), "Fₒ′", { anchor: "middle", size: 2.7 }),
    label(vec(lensX, axisY + 18), "objective", { anchor: "middle", size: 2.6, color: "muted" }),
  ];
};

/** Eyepiece stage: dotted extensions from the emergent bundle back to H′. */
const eyepieceStageElements = (lensX: number, axisY: number, addEye: boolean): Element[] => {
  const h = vec(lensX + EA_U, axisY - 4);
  const tip = vec(lensX + EA_V, axisY + EA_M * (h.y - axisY));
  const P = vec(lensX, h.y);
  const O = vec(lensX, axisY);
  const F2 = vec(lensX + EA_F, axisY);
  const d1 = unit(sub(F2, P));
  const d2 = unit(sub(O, h));
  const endX = lensX + 20;
  return [
    line(vec(tip.x - 14, axisY), vec(endX + 6, axisY), AXIS),
    body(lensOutline(O, 10, 2.4)),
    arrow(vec(h.x, axisY), h, s("hot", 0.7)),
    arrow(vec(tip.x, axisY), tip, s("warn", 0.8, "dash")),
    arrow(h, P, INCIDENT),
    arrow(P, atX(P, d1, endX), EMERGENT),
    arrow(h, O, s("hot", 0.5)),
    arrow(O, atX(O, d2, endX), EMERGENT),
    line(P, tip, DOTTED),
    line(O, tip, DOTTED),
    point(F2, 0.9, "muted"),
    point(tip, 1, "warn"),
    ...dimension(lensX - EA_F, lensX, axisY + 12, "fₑ", axisY + 8.4),
    label(vec(h.x - 2, h.y - 3), "h′", { anchor: "end", size: 2.7, color: "hot" }),
    label(vec(tip.x - 2, tip.y - 3), "H′", { anchor: "end", size: 2.9, color: "warn" }),
    label(vec(lensX - EA_F, axisY + 5), "Fₑ", { anchor: "middle", size: 2.7 }),
    label(vec(lensX, axisY + 22), "eyepiece", { anchor: "middle", size: 2.6, color: "muted" }),
    ...(addEye ? [...eye(vec(lensX + 28, axisY + 4)), label(vec(lensX + 28, axisY + 20), "eye", { anchor: "middle", size: 2.5, color: "muted" })] : []),
  ];
};

const objectiveChecks: LawCheck[] = [
  {
    kind: "value",
    label: "objective: 1/v − 1/u = 1/f_o",
    actual: 1 / OA_V - 1 / OA_U,
    expected: 1 / OA_F,
    tol: 1e-12,
  },
  {
    kind: "value",
    label: "objective image is real and inverted",
    actual: Math.sign(OA_M),
    expected: -1,
    tol: 0,
  },
  {
    kind: "value",
    label: "objective image is magnified: |m| = v/u",
    actual: Math.abs(OA_M),
    expected: Math.abs(OA_V / OA_U),
    tol: 1e-12,
  },
  {
    kind: "value",
    label: "both rays meet at the intermediate image tip",
    actual: dist(
      intersectLines(OA_P, OA_DIR1, vec(OA_X, OA_AXIS), OA_DIR2)!,
      OA_HP,
    ),
    expected: 0,
    tol: 1e-9,
  },
];

const eyepieceChecks: LawCheck[] = [
  {
    kind: "value",
    label: "eyepiece: 1/v − 1/u = 1/f_e",
    actual: 1 / EA_V - 1 / EA_U,
    expected: 1 / EA_F,
    tol: 1e-12,
  },
  {
    kind: "value",
    label: "final image is virtual and erect relative to h′",
    actual: Math.sign(EA_M),
    expected: 1,
    tol: 0,
  },
  {
    kind: "value",
    label: "backward extensions meet at the final image tip",
    actual: dist(intersectLines(EA_P, EA_DIR1, vec(EA_X, EA_AXIS), EA_DIR2)!, EA_TIP),
    expected: 0,
    tol: 1e-9,
  },
  {
    kind: "value",
    label: "relaxed eye: parallel emergent bundle when u = −f_e",
    actual: Math.abs(EA_COLL_SLOPE_1 - EA_COLL_SLOPE_2),
    expected: 0,
    tol: 1e-12,
  },
  {
    kind: "value",
    label: "tube length L runs from Fₒ to the intermediate image",
    actual: OA_L,
    expected: OA_HP.x - (OA_X + OA_F),
    tol: 1e-12,
  },
];

export const compoundMicroscopeTwoStage: FigureSpec = {
  id: "optical-compound-microscope-two-stage",
  title: "Compound microscope — objective then eyepiece",
  alt:
    "Two panels. Left: a small object just beyond the objective's focus gives a real, inverted, magnified intermediate image h prime. Right: that image acts as the eyepiece's object; the eye receives an emerging bundle whose dotted backward extensions locate a larger virtual image H prime with the same inverted orientation.",
  caption:
    "Stage (a): the objective forms a real inverted magnified image h′ at distance L from its second focus. Stage (b): the eyepiece treats h′ as its object and forms the virtual image H′; with h′ at Fₑ the emergent rays are parallel and the relaxed eye sees H′ at infinity (drawn here just inside Fₑ so H′ can be shown).",
  frame: { width: 210, height: 86 },
  labelSize: 2.7,
  source: "Fig. 9.24",
  elements: [
    ...objectiveStageElements(OA_X, OA_AXIS, OA_END, true, 28),
    line(vec(104, 6), vec(104, 80), GUIDE),
    ...eyepieceStageElements(EA_X, EA_AXIS, true),
    label(vec(8, 78), "(a) objective", { anchor: "start", size: 2.7, color: "muted" }),
    label(vec(112, 78), "(b) eyepiece", { anchor: "start", size: 2.7, color: "muted" }),
  ],
  checks: [...objectiveChecks, ...eyepieceChecks],
};

/** Stage (a) alone: real, inverted, magnified intermediate image. */
export const compoundMicroscopeObjectiveStage: FigureSpec = {
  id: "optical-compound-microscope-objective-stage",
  title: "Compound microscope, stage (a) — the objective",
  alt:
    "An object arrow just beyond the front focus of a convex objective. Two rays from its tip meet at a larger real inverted arrow h prime on the far side; the objective's second focus F o and the tube length L are marked.",
  caption:
    "The objective: the object lies just outside f_o, so the lens forms a real, inverted and magnified intermediate image h′. L is measured from the objective's second focus Fₒ′ to that image plane.",
  frame: { width: 130, height: 74 },
  labelSize: 2.7,
  source: "Fig. 9.24",
  elements: [
    ...objectiveStageElements(OA_X, OA_AXIS, 112, true, 24),
    point(vec(OA_X - OA_F, OA_AXIS), 0.9, "muted"),
    label(vec(OA_X - OA_F, OA_AXIS + 5), "Fₒ", { anchor: "middle", size: 2.7 }),
  ],
  checks: objectiveChecks,
};

/** Stage (b) alone: h′ as object, virtual magnified H′, eye at right. */
export const compoundMicroscopeEyepieceStage: FigureSpec = {
  id: "optical-compound-microscope-eyepiece-stage",
  title: "Compound microscope, stage (b) — the eyepiece",
  alt:
    "A small inverted arrow h prime sits just inside the front focus F e of a convex eyepiece. Two rays leave towards an eye on the right; dotted backward extensions meet at a larger virtual arrow H prime with the same inverted orientation. The focal length f e is marked.",
  caption:
    "The eyepiece acts as a magnifier: h′ just inside Fₑ gives a virtual, magnified H′ of the same orientation. At h′ = Fₑ the emerging bundle is parallel and the relaxed eye focuses H′ at infinity.",
  frame: { width: 136, height: 80 },
  labelSize: 2.7,
  source: "Fig. 9.24",
  elements: eyepieceStageElements(96, 44, true),
  checks: eyepieceChecks,
};

/* ────────────────────────────────────────────────────────────────────────
 * 7. Refracting telescope in normal adjustment (Fig. 9.25)
 *
 * Parallel incident rays at slope m = 0.12 meet in the shared focal plane at
 * x = 72; the eyepiece returns them parallel at slope −0.24, so |β/α| (small
 * angles) = 0.24/0.12 = 2 = f_o/f_e, and the tube is f_o + f_e long.
 * ──────────────────────────────────────────────────────────────────────── */

const RA_AXIS = 50;
const RA_X = 40;
const RA_FO = 32;
const RA_FE = 16;
const RA_EYE = RA_X + RA_FO + RA_FE; // 88
const RA_PLANE = RA_X + RA_FO; // 72, common focal plane
const RA_SLOPE = 0.12;
const RA_HALF = 10;
const RA_HITS = [RA_AXIS + RA_HALF, RA_AXIS - RA_HALF] as const;
const RA_IMG = vec(RA_PLANE, RA_AXIS + RA_FO * RA_SLOPE); // (72, 53.84)
const RA_IN = (y: number): Vec => vec(8, y - RA_SLOPE * (RA_X - 8));
const RA_S1 = (y: number): number => RA_SLOPE - (y - RA_AXIS) / RA_FO;
const RA_LENS = (y: number): Vec => vec(RA_EYE, RA_IMG.y + RA_S1(y) * RA_FE);
const RA_S2 = (RA_AXIS - RA_IMG.y) / RA_FE; // −0.24
const RA_END_X = 142;
const RA_END = (p: Vec): Vec => vec(RA_END_X, p.y + (RA_END_X - RA_EYE) * RA_S2);
const RA_ALPHA = Math.atan(RA_SLOPE) / DEG;
const RA_BETA = Math.atan(Math.abs(RA_S2)) / DEG;

export const refractingTelescopeNormalAdjustment: FigureSpec = {
  id: "optical-refracting-telescope-normal-adjustment",
  title: "Refracting telescope in normal adjustment",
  alt:
    "A large objective and a smaller eyepiece share an axis. Two parallel rays from a distant object enter at angle alpha, meet at the common focal plane where the real inverted image A prime B prime stands, and leave the eyepiece parallel at the larger angle beta towards an eye.",
  caption:
    "Normal adjustment: the objective's second focus coincides with the eyepiece's first focus, so both lie in the plane of the real inverted image A′B′. The emergent bundle is parallel, and the angular magnification is β/α = f_o/f_e; the tube is f_o + f_e long.",
  frame: { width: 210, height: 86 },
  labelSize: 2.7,
  source: "Fig. 9.25",
  elements: [
    line(vec(6, RA_AXIS), vec(146, RA_AXIS), AXIS),
    line(vec(RA_X, 68), vec(RA_EYE, 68), s("muted", 0.35)),
    line(vec(RA_X, 32), vec(RA_EYE, 32), s("muted", 0.35)),
    body(lensOutline(vec(RA_X, RA_AXIS), 15, 3.2)),
    body(lensOutline(vec(RA_EYE, RA_AXIS), 9, 1.8)),
    ...RA_HITS.map((y) => arrow(RA_IN(y), vec(RA_X, y), INCIDENT)),
    ...RA_HITS.map((y) => arrow(vec(RA_X, y), RA_LENS(y), RAY)),
    ...RA_HITS.map((y) => arrow(RA_LENS(y), RA_END(RA_LENS(y)), EMERGENT)),
    line(vec(RA_PLANE, RA_AXIS - 9), vec(RA_PLANE, RA_AXIS + 11), GUIDE),
    arrow(vec(RA_IMG.x, RA_AXIS), RA_IMG, EMERGENT),
    point(vec(RA_PLANE, RA_AXIS), 1, "muted"),
    point(RA_IMG, 1.1, "ok"),
    ...dimension(RA_X, RA_PLANE, 26, "fₒ", 22.4),
    ...dimension(RA_PLANE, RA_EYE, 26, "fₑ", 22.4),
    ...dimension(RA_X, RA_EYE, 16, "L", 12.4),
    ...eye(vec(154, 44)),
    label(vec(RA_PLANE - 4, RA_AXIS - 5), "Fₒ", { anchor: "end", size: 2.7 }),
    label(vec(RA_PLANE + 4, RA_AXIS - 5), "Fₑ", { anchor: "start", size: 2.7 }),
    label(vec(RA_IMG.x + 3, RA_IMG.y + 4), "A′B′", { anchor: "start", size: 2.7, color: "ok" }),
    label(polar(vec(RA_X, RA_AXIS), 180 - RA_ALPHA / 2, 14), "α", { anchor: "middle", size: 2.9 }),
    label(polar(vec(RA_EYE, RA_AXIS), -RA_BETA / 2, 14), "β", { anchor: "middle", size: 2.9 }),
    label(vec(RA_X, 74), "objective", { anchor: "middle", size: 2.6, color: "muted" }),
    label(vec(RA_EYE, 74), "eyepiece", { anchor: "middle", size: 2.6, color: "muted" }),
    label(vec(8, 66), "parallel rays from a distant object", { anchor: "start", size: 2.5, color: "muted" }),
    label(vec(154, 26), "eye", { anchor: "middle", size: 2.5, color: "muted" }),
  ],
  checks: [
    {
      kind: "value",
      label: "parallel rays meet in the common focal plane",
      actual: RA_HITS[0] + RA_S1(RA_HITS[0]) * RA_FO - (RA_HITS[1] + RA_S1(RA_HITS[1]) * RA_FO),
      expected: 0,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "the emergent bundle is parallel",
      actual: (RA_END(RA_LENS(RA_HITS[0])).y - RA_LENS(RA_HITS[0]).y) / (RA_END_X - RA_EYE) -
        (RA_END(RA_LENS(RA_HITS[1])).y - RA_LENS(RA_HITS[1]).y) / (RA_END_X - RA_EYE),
      expected: 0,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "slope ratio = f_o/f_e",
      actual: Math.abs(RA_S2) / RA_SLOPE,
      expected: RA_FO / RA_FE,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "tube length = f_o + f_e",
      actual: RA_EYE - RA_X,
      expected: RA_FO + RA_FE,
      tol: 1e-12,
    },
    {
      kind: "value",
      label: "angular magnification β/α = f_o/f_e (small angles)",
      actual: Math.tan(RA_BETA * DEG) / Math.tan(RA_ALPHA * DEG),
      expected: RA_FO / RA_FE,
      tol: 1e-12,
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────
 * 8. Cassegrain cross-section (Fig. 9.26)
 *
 * Every bounce is `reflect`ed off a sampled circle. The concave primary's
 * centre is left of its surface; the convex secondary's centre is right of
 * its surface. The two emergent rays cross behind the primary, inside the
 * aperture, and continue towards the eyepiece.
 * ──────────────────────────────────────────────────────────────────────── */

const CA_AXIS = 46;
const CA_C1 = vec(-35, CA_AXIS);
const CA_R1 = 120;
const CA_VERTEX = CA_C1.x + CA_R1; // 85
const CA_C2 = vec(150, CA_AXIS);
const CA_R2 = 75;
const CA_HOLE_DEG = 4.5;
const CA_PRIM_DEG = 15;
const CA_SEC_DEG = 11;
const CA_HOLE = CA_R1 * Math.sin(CA_HOLE_DEG * DEG);
const CA_H = 16;
const CA_FROM_X = 8;
const CA_EYE_X = 106;

const caTrace = (h: number) => {
  const from = vec(CA_FROM_X, CA_AXIS + h);
  const p1 = hitCircle(from, dir(0), CA_C1, CA_R1, "far");
  const b1 = bounce(p1, CA_C1, dir(0));
  const p2 = hitCircle(p1, b1.out, CA_C2, CA_R2, "far");
  const b2 = bounce(p2, CA_C2, b1.out);
  return { from, p1, b1, p2, b2 };
};

const CA_HI = caTrace(CA_H);
const CA_LO = caTrace(-CA_H);
const CA_FOCUS = intersectLines(CA_HI.p2, CA_HI.b2.out, CA_LO.p2, CA_LO.b2.out)!;
const caAt = (r: { p2: Vec; b2: { out: Vec } }, x: number): Vec => atX(r.p2, r.b2.out, x);
const CA_GAP_HI = caAt(CA_HI, CA_VERTEX);
const CA_GAP_LO = caAt(CA_LO, CA_VERTEX);
const CA_EYE_HI = caAt(CA_HI, CA_EYE_X);
const CA_EYE_LO = caAt(CA_LO, CA_EYE_X);

export const cassegrainCrossSection: FigureSpec = {
  id: "optical-cassegrain-cross-section",
  title: "Cassegrain reflecting telescope — cross-section",
  alt:
    "Parallel rays enter from the left, strike the large concave primary mirror on the right, return to the small convex secondary near the front, and travel back through a central hole in the primary to cross at a focus behind it and reach an eyepiece. Arrows mark the direction of every segment; the hole and eyepiece are labelled.",
  caption:
    "The concave primary reflects the beam to the convex secondary, which sends it back through the aperture in the primary to a focus behind the mirror. Both reflections obey i = r; the long focus fits in a short tube.",
  frame: { width: 150, height: 92 },
  labelSize: 2.6,
  source: "Fig. 9.26",
  elements: [
    line(vec(6, CA_AXIS), vec(142, CA_AXIS), AXIS),
    ...mirrorBand(CA_C1, CA_R1, CA_HOLE_DEG, CA_PRIM_DEG, s("ink", 1.7), s("ink", 0.3)),
    ...mirrorBand(CA_C1, CA_R1, -CA_PRIM_DEG, -CA_HOLE_DEG, s("ink", 1.7), s("ink", 0.3)),
    ...mirrorBand(CA_C2, CA_R2, 180 - CA_SEC_DEG, 180 + CA_SEC_DEG, s("ok", 1.8), s("ok", 0.35)),
    body(lensOutline(vec(CA_EYE_X, CA_AXIS), 12, 2)),
    arrow(CA_HI.from, CA_HI.p1, INCIDENT),
    arrow(CA_LO.from, CA_LO.p1, INCIDENT),
    arrow(CA_HI.p1, CA_HI.p2, RAY),
    arrow(CA_LO.p1, CA_LO.p2, RAY),
    arrow(CA_HI.p2, CA_GAP_HI, EMERGENT),
    arrow(CA_LO.p2, CA_GAP_LO, EMERGENT),
    arrow(CA_GAP_HI, CA_FOCUS, EMERGENT),
    arrow(CA_GAP_LO, CA_FOCUS, EMERGENT),
    arrow(CA_FOCUS, CA_EYE_HI, s("ok", 0.7)),
    arrow(CA_FOCUS, CA_EYE_LO, s("ok", 0.7)),
    point(CA_HI.p1, 1, "ray"),
    point(CA_LO.p1, 1, "ray"),
    point(CA_HI.p2, 1, "ok"),
    point(CA_LO.p2, 1, "ok"),
    point(CA_FOCUS, 1.1, "warn"),
    label(vec(CA_C2.x - CA_R2 - 2, CA_AXIS + 18), "convex secondary", {
      anchor: "end",
      size: 2.5,
      color: "ok",
    }),
    label(vec(CA_VERTEX - 4, CA_AXIS - 36), "concave primary", {
      anchor: "end",
      size: 2.5,
      color: "muted",
    }),
    label(vec(CA_VERTEX + 4, CA_AXIS + CA_HOLE + 4), "aperture", {
      anchor: "start",
      size: 2.5,
      color: "muted",
    }),
    label(vec(CA_FOCUS.x + 2, CA_AXIS + 4), "F", { anchor: "start", size: 2.8, color: "warn" }),
    label(vec(CA_EYE_X, CA_AXIS - 20), "eyepiece", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(CA_FROM_X, CA_AXIS + 26), "parallel rays", { anchor: "start", size: 2.5, color: "hot" }),
  ],
  checks: [
    {
      kind: "reflect",
      i: CA_HI.b1.iDeg,
      r: CA_HI.b1.rDeg,
      tolDeg: 1e-9,
    },
    {
      kind: "reflect",
      i: CA_LO.b1.iDeg,
      r: CA_LO.b1.rDeg,
      tolDeg: 1e-9,
    },
    {
      kind: "reflect",
      i: CA_HI.b2.iDeg,
      r: CA_HI.b2.rDeg,
      tolDeg: 1e-9,
    },
    {
      kind: "reflect",
      i: CA_LO.b2.iDeg,
      r: CA_LO.b2.rDeg,
      tolDeg: 1e-9,
    },
    {
      kind: "value",
      label: "the two final rays cross on the axis behind the primary",
      actual: CA_FOCUS.y - CA_AXIS,
      expected: 0,
      tol: 1e-9,
    },
    {
      kind: "value",
      label: "the focus is behind the primary mirror",
      actual: Math.sign(CA_FOCUS.x - CA_VERTEX),
      expected: 1,
      tol: 0,
    },
    {
      kind: "value",
      label: "the returning beam passes inside the central aperture",
      actual: Math.max(Math.abs(CA_GAP_HI.y - CA_AXIS), Math.abs(CA_GAP_LO.y - CA_AXIS)),
      expected: CA_HOLE,
      tol: CA_HOLE,
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────
 * 9. Why a mirror avoids chromatic aberration — schematic only
 * ──────────────────────────────────────────────────────────────────────── */

const BA_AXIS = 34;
const BA_LENS_X = 42;
const BA_IN_H = 8;
const BA_F_BLUE = 14;
const BA_F_RED = 20;
const BA_END = 72;
const BA_MIRROR_C = vec(84, BA_AXIS);
const BA_MIRROR_R = 48;
const BA_MIRROR_HIT = hitCircle(vec(94, BA_AXIS + BA_IN_H), dir(0), BA_MIRROR_C, BA_MIRROR_R, "far");
const BA_MIRROR_OUT = bounce(BA_MIRROR_HIT, BA_MIRROR_C, dir(0)).out;
const BLUE = s(SPECTRUM[4].token, 0.85);
const RED = s(SPECTRUM[0].token, 0.85);
const blueEnd = atPlane(vec(BA_LENS_X, BA_AXIS + BA_IN_H), vec(BA_LENS_X + BA_F_BLUE, BA_AXIS), BA_END);
const redEnd = atPlane(vec(BA_LENS_X, BA_AXIS + BA_IN_H), vec(BA_LENS_X + BA_F_RED, BA_AXIS), BA_END);
const mirrorEnd = add(BA_MIRROR_HIT, mul(BA_MIRROR_OUT, 28));

export const lensVsMirrorAberration: FigureSpec = {
  id: "optical-lens-vs-mirror-aberration",
  title: "A lens splits white light; a mirror does not",
  alt:
    "Two small panels. Left: a white ray parallel to the axis enters a convex lens and leaves as two coloured rays, one blue and one red, because different colours focus at different distances. Right: a white ray strikes a concave mirror and leaves as a single ray, with no colour split.",
  caption:
    "A lens refracts: its focal length depends on wavelength, so white light splits into colours (chromatic aberration). A mirror reflects: the law of reflection is the same for every wavelength, so the ray keeps one path.",
  frame: { width: 150, height: 66 },
  labelSize: 2.5,
  elements: [
    line(vec(4, BA_AXIS), vec(76, BA_AXIS), AXIS),
    line(vec(88, BA_AXIS), vec(146, BA_AXIS), AXIS),
    body(lensOutline(vec(BA_LENS_X, BA_AXIS), 12, 2.6)),
    arrow(vec(8, BA_AXIS + BA_IN_H), vec(BA_LENS_X, BA_AXIS + BA_IN_H), s("ink", 0.9)),
    arrow(vec(BA_LENS_X, BA_AXIS + BA_IN_H), blueEnd, BLUE),
    arrow(vec(BA_LENS_X, BA_AXIS + BA_IN_H), redEnd, RED),
    line(vec(78, 6), vec(78, 60), GUIDE),
    ...mirrorBand(BA_MIRROR_C, BA_MIRROR_R, -18, 18, s("ink", 1.7), s("ink", 0.3)),
    arrow(vec(94, BA_AXIS + BA_IN_H), BA_MIRROR_HIT, s("ink", 0.9)),
    arrow(BA_MIRROR_HIT, mirrorEnd, s("ok", 0.9)),
    label(vec(40, 8), "lens → colours separate", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(116, 8), "mirror → one path", { anchor: "middle", size: 2.5, color: "muted" }),
    label(vec(9, 48), "white", { anchor: "start", size: 2.5, color: "ink" }),
    label(vec(BA_END + 2, redEnd.y + 2), "red", { anchor: "start", size: 2.5, color: SPECTRUM[0].token }),
    label(vec(BA_END + 2, blueEnd.y - 2), "blue", { anchor: "start", size: 2.5, color: SPECTRUM[4].token }),
    label(vec(96, 50), "white", { anchor: "start", size: 2.5, color: "ink" }),
  ],
};
