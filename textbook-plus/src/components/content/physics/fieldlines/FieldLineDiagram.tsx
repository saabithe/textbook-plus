import type { ReactNode } from "react";

/**
 * Field-line figures for Ch. 1 (Electric Charges and Fields).
 *
 * The curved diagrams are not eyeballed: each line is traced through the
 * superposition field of the point charges (RK2, normalised step), then
 * simplified (Ramer–Douglas–Peucker) before it becomes SVG. Arrowheads point
 * along E at their own position, so direction is always physical.
 *
 * World units are 100 SVG px; charges sit at (±1, 0) unless a figure says
 * otherwise.
 */

export interface FieldCharge {
  x: number;
  y: number;
  q: number;
}

interface Pt {
  x: number;
  y: number;
}

const STEP = 0.02;
const MAX_STEPS = 1400;
const STOP_RADIUS = 0.075;
const PX = 100;

const px = (v: number) => +(v * PX).toFixed(1);

function fieldAt(p: Pt, charges: FieldCharge[]): Pt {
  let ex = 0;
  let ey = 0;
  for (const c of charges) {
    const dx = p.x - c.x;
    const dy = p.y - c.y;
    const r2 = dx * dx + dy * dy;
    if (r2 < 1e-8) continue;
    const k = c.q / (r2 * Math.sqrt(r2));
    ex += dx * k;
    ey += dy * k;
  }
  return { x: ex, y: ey };
}

function traceLine(seed: Pt, dir: 1 | -1, charges: FieldCharge[], W: number, H: number): Pt[] {
  const pts: Pt[] = [seed];
  let p = seed;

  for (let i = 0; i < MAX_STEPS; i++) {
    const k1 = fieldAt(p, charges);
    const m1 = Math.hypot(k1.x, k1.y);
    if (!Number.isFinite(m1) || m1 < 1e-7) break;

    const mid = { x: p.x + dir * (k1.x / m1) * (STEP / 2), y: p.y + dir * (k1.y / m1) * (STEP / 2) };
    const k2 = fieldAt(mid, charges);
    const m2 = Math.hypot(k2.x, k2.y);
    if (!Number.isFinite(m2) || m2 < 1e-7) break;

    const next = { x: p.x + dir * (k2.x / m2) * STEP, y: p.y + dir * (k2.y / m2) * STEP };
    pts.push(next);
    p = next;

    if (charges.some((c) => Math.hypot(p.x - c.x, p.y - c.y) < STOP_RADIUS)) break;
    if (Math.abs(p.x) > W + 0.5 || Math.abs(p.y) > H + 0.5) break;
  }

  return pts;
}

function perpDistance(p: Pt, a: Pt, b: Pt): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-9) return Math.hypot(p.x - a.x, p.y - a.y);
  return Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / len;
}

/** Ramer–Douglas–Peucker: keeps the curve, drops the redundant samples. */
function simplify(points: Pt[], eps: number): Pt[] {
  if (points.length < 3) return points;
  const first = points[0];
  const last = points[points.length - 1];
  let maxDist = 0;
  let index = 0;

  for (let i = 1; i < points.length - 1; i++) {
    const d = perpDistance(points[i], first, last);
    if (d > maxDist) {
      maxDist = d;
      index = i;
    }
  }

  if (maxDist > eps) {
    const left = simplify(points.slice(0, index + 1), eps);
    const right = simplify(points.slice(index), eps);
    return left.slice(0, -1).concat(right);
  }
  return [first, last];
}

interface Arrow {
  x: number;
  y: number;
  angle: number;
}

function arrowsAlong(points: Pt[], charges: FieldCharge[], every: number): Arrow[] {
  const arrows: Arrow[] = [];
  let travelled = every * 0.55;

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    travelled += Math.hypot(b.x - a.x, b.y - a.y);
    if (travelled < every) continue;

    const e = fieldAt(b, charges);
    const m = Math.hypot(e.x, e.y);
    if (!Number.isFinite(m) || m < 1e-7) continue;
    if (charges.some((c) => Math.hypot(b.x - c.x, b.y - c.y) < 0.22)) continue;

    arrows.push({ x: b.x, y: b.y, angle: (Math.atan2(e.y, e.x) * 180) / Math.PI });
    travelled = 0;
  }

  return arrows;
}

export interface FieldLinePictureProps {
  charges: FieldCharge[];
  /** Half-width of the drawing area, world units. */
  width?: number;
  /** Half-height of the drawing area, world units. */
  height?: number;
  /** Seeds per source charge. */
  seeds?: number;
  seedRadius?: number;
  arrowEvery?: number;
  overlay?: ReactNode;
  label?: string;
}

export function FieldLinePicture({
  charges,
  width = 2,
  height = 1.15,
  seeds = 14,
  seedRadius = 0.1,
  arrowEvery = 0.62,
  overlay,
  label,
}: FieldLinePictureProps) {
  const positives = charges.filter((c) => c.q > 0);
  const sources = positives.length > 0 ? positives : charges;
  const dir: 1 | -1 = positives.length > 0 ? 1 : -1;

  // Like charges share a null point between them: offset the seeds so no traced
  // line runs straight into it and stops mid-air. A dipole keeps its axial line.
  const sameSign = charges.every((c) => Math.sign(c.q) === Math.sign(charges[0].q));
  const seedOffset = charges.length > 1 && sameSign ? Math.PI / seeds : 0;

  const lines: { d: string; arrows: Arrow[] }[] = [];

  for (const source of sources) {
    for (let k = 0; k < seeds; k++) {
      const angle = (2 * Math.PI * k) / seeds + seedOffset;
      const seed = {
        x: source.x + seedRadius * Math.cos(angle),
        y: source.y + seedRadius * Math.sin(angle),
      };
      const raw = traceLine(seed, dir, charges, width, height);
      if (raw.length < 4) continue;

      const pts = simplify(raw, 0.006);
      lines.push({
        d: pts.map((p, i) => `${i === 0 ? "M" : "L"}${px(p.x)} ${px(p.y)}`).join(" "),
        arrows: arrowsAlong(raw, charges, arrowEvery),
      });
    }
  }

  return (
    <svg
      viewBox={`${-width * PX} ${-height * PX} ${width * 2 * PX} ${height * 2 * PX}`}
      className="h-auto w-full"
      role="img"
      aria-label={label ?? "Electric field lines"}
    >
      {lines.map((line, i) => (
        <g key={i}>
          <path
            d={line.d}
            fill="none"
            stroke="var(--subject-physics)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {line.arrows.map((arrow, j) => (
            <polygon
              key={j}
              points="0,-4.2 7,0 0,4.2"
              fill="var(--subject-physics)"
              transform={`translate(${px(arrow.x)} ${px(arrow.y)}) rotate(${arrow.angle.toFixed(1)})`}
            />
          ))}
        </g>
      ))}

      {charges.map((c, i) => (
        <g key={`charge-${i}`} transform={`translate(${px(c.x)} ${px(c.y)})`}>
          <circle
            r="10"
            fill={c.q > 0 ? "var(--subject-physics)" : "var(--card)"}
            stroke="var(--subject-physics)"
            strokeWidth={c.q > 0 ? 0 : 1.6}
          />
          <path
            d={c.q > 0 ? "M-4.5 0h9M0-4.5v9" : "M-4.5 0h9"}
            stroke={c.q > 0 ? "var(--card)" : "var(--subject-physics)"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      ))}

      {overlay}
    </svg>
  );
}

export function FieldLinePlate({
  children,
  label,
  caption,
  className = "",
}: {
  children: ReactNode;
  label?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-lg border border-border bg-card ${className}`}>
      {label && (
        <div className="border-b border-border px-3.5 py-2">
          <span className="t-micro">{label}</span>
        </div>
      )}
      <div className="px-2.5 py-2.5">{children}</div>
      {caption && (
        <figcaption className="border-t border-border px-3.5 py-2 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export const DIPOLE: FieldCharge[] = [
  { x: -1, y: 0, q: 1 },
  { x: 1, y: 0, q: -1 },
];

export const POINT_POSITIVE: FieldCharge[] = [{ x: 0, y: 0, q: 1 }];
export const POINT_NEGATIVE: FieldCharge[] = [{ x: 0, y: 0, q: -1 }];
export const TWO_POSITIVE: FieldCharge[] = [
  { x: -0.8, y: 0, q: 1 },
  { x: 0.8, y: 0, q: 1 },
];
export const TWO_NEGATIVE: FieldCharge[] = [
  { x: -0.8, y: 0, q: -1 },
  { x: 0.8, y: 0, q: -1 },
];
