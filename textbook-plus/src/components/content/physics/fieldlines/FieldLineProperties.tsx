import { Comparison } from "@/components/content/Comparison";
import type { ReactNode } from "react";
import {
  DIPOLE,
  FieldLinePicture,
  FieldLinePlate,
  POINT_NEGATIVE,
  POINT_POSITIVE,
  TWO_NEGATIVE,
  TWO_POSITIVE,
} from "./FieldLineDiagram";

const px = (v: number) => +(v * 100).toFixed(1);

/* ------------------------------------------------------------------ */
/*  Property 3 — tangent at a point                                    */
/* ------------------------------------------------------------------ */

const P0 = { x: -1.75, y: -0.85 };
const P1 = { x: -0.9, y: 0.75 };
const P2 = { x: 0.2, y: 0.85 };
const P3 = { x: 1.7, y: -0.45 };

function cubicPoint(t: number) {
  const u = 1 - t;
  return {
    x: u * u * u * P0.x + 3 * u * u * t * P1.x + 3 * u * t * t * P2.x + t * t * t * P3.x,
    y: u * u * u * P0.y + 3 * u * u * t * P1.y + 3 * u * t * t * P2.y + t * t * t * P3.y,
  };
}

function cubicTangent(t: number) {
  const u = 1 - t;
  const x =
    3 * u * u * (P1.x - P0.x) + 6 * u * t * (P2.x - P1.x) + 3 * t * t * (P3.x - P2.x);
  const y =
    3 * u * u * (P1.y - P0.y) + 6 * u * t * (P2.y - P1.y) + 3 * t * t * (P3.y - P2.y);
  const m = Math.hypot(x, y);
  return { x: x / m, y: y / m };
}

function TangentPoint({ t, name, dx, dy }: { t: number; name: string; dx: number; dy: number }) {
  const p = cubicPoint(t);
  const d = cubicTangent(t);
  const tail = { x: p.x - d.x * 0.35, y: p.y - d.y * 0.35 };
  const tip = { x: p.x + d.x * 0.8, y: p.y + d.y * 0.8 };

  return (
    <g>
      <line
        x1={px(tail.x)}
        y1={px(tail.y)}
        x2={px(tip.x)}
        y2={px(tip.y)}
        stroke="var(--muted-foreground)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <polygon
        points="0,-5 9,0 0,5"
        fill="var(--foreground)"
        transform={`translate(${px(tip.x)} ${px(tip.y)}) rotate(${((Math.atan2(d.y, d.x) * 180) / Math.PI).toFixed(1)})`}
      />
      <circle cx={px(p.x)} cy={px(p.y)} r="3.4" fill="var(--foreground)" />
      <text
        x={px(p.x + dx)}
        y={px(p.y + dy)}
        fontSize="13"
        fontWeight="700"
        textAnchor="middle"
        fill="var(--foreground)"
      >
        {name}
      </text>
    </g>
  );
}

function TangentFigure() {
  const path = Array.from({ length: 90 }, (_, i) => cubicPoint(i / 89))
    .map((p, i) => `${i === 0 ? "M" : "L"}${px(p.x)} ${px(p.y)}`)
    .join(" ");

  return (
    <svg viewBox="-200 -118 400 236" className="h-auto w-full" role="img" aria-label="Tangent arrows on a curved electric field line at points A and B">
      <path d={path} fill="none" stroke="var(--subject-physics)" strokeWidth="1.7" strokeLinecap="round" />
      <TangentPoint t={0.2} name="A" dx={-0.12} dy={-0.28} />
      <TangentPoint t={0.75} name="B" dx={0.1} dy={-0.28} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Property 2 — no closed loop                                        */
/* ------------------------------------------------------------------ */

const LOOP_OVERLAY = (
  <g>
    <path
      d="M100 8 C100 86 -100 86 -100 8"
      fill="none"
      stroke="var(--muted-foreground)"
      strokeWidth="1.4"
      strokeDasharray="6 5"
    />
    <polygon
      points="0,-6 9,0 0,6"
      fill="var(--muted-foreground)"
      transform="translate(-100 8) rotate(-90)"
    />
    <path
      d="M-26 40 L26 92"
      stroke="var(--muted-foreground)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M26 40 L-26 92"
      stroke="var(--muted-foreground)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </g>
);

/* ------------------------------------------------------------------ */
/*  Properties 4-5 — crossing fields                                   */
/* ------------------------------------------------------------------ */

const CROSS_A = {
  p0: { x: -1.55, y: -0.5 },
  p1: { x: -0.55, y: -0.78 },
  p2: { x: 0.55, y: 0.78 },
  p3: { x: 1.55, y: 0.5 },
};

const CROSS_B = {
  p0: { x: -1.55, y: 0.5 },
  p1: { x: -0.55, y: 0.78 },
  p2: { x: 0.55, y: -0.78 },
  p3: { x: 1.55, y: -0.5 },
};

function crossPoint(curve: typeof CROSS_A, t: number) {
  const u = 1 - t;
  return {
    x:
      u * u * u * curve.p0.x +
      3 * u * u * t * curve.p1.x +
      3 * u * t * t * curve.p2.x +
      t * t * t * curve.p3.x,
    y:
      u * u * u * curve.p0.y +
      3 * u * u * t * curve.p1.y +
      3 * u * t * t * curve.p2.y +
      t * t * t * curve.p3.y,
  };
}

function crossPath(curve: typeof CROSS_A) {
  return Array.from({ length: 60 }, (_, i) => crossPoint(curve, i / 59))
    .map((p, i) => `${i === 0 ? "M" : "L"}${px(p.x)} ${px(p.y)}`)
    .join(" ");
}

function CrossFigure() {
  return (
    <svg viewBox="-200 -118 400 236" className="h-auto w-full" role="img" aria-label="Two electric field lines crossing at a single point">
      <path d={crossPath(CROSS_A)} fill="none" stroke="var(--subject-physics)" strokeWidth="1.7" strokeLinecap="round" />
      <path d={crossPath(CROSS_B)} fill="none" stroke="var(--subject-physics)" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="0" cy="0" r="4" fill="var(--foreground)" />
      <text x="10" y="-10" fontSize="13" fontWeight="700" fill="var(--foreground)">
        P
      </text>
    </svg>
  );
}

function CrossTensionFigure() {
  const a = crossPoint(CROSS_A, 0.5);
  const b = crossPoint(CROSS_A, 0.52);
  const c = crossPoint(CROSS_B, 0.5);
  const d = crossPoint(CROSS_B, 0.52);

  const dirA = { x: b.x - a.x, y: b.y - a.y };
  const dirB = { x: d.x - c.x, y: d.y - c.y };
  const lenA = Math.hypot(dirA.x, dirA.y);
  const lenB = Math.hypot(dirB.x, dirB.y);
  const uA = { x: dirA.x / lenA, y: dirA.y / lenA };
  const uB = { x: dirB.x / lenB, y: dirB.y / lenB };

  const tipA = { x: uA.x * 1.05, y: uA.y * 1.05 };
  const tipB = { x: uB.x * 1.05, y: uB.y * 1.05 };

  return (
    <svg viewBox="-200 -118 400 236" className="h-auto w-full" role="img" aria-label="At a crossing the field would have two directions at once, E1 and E2">
      <path d={crossPath(CROSS_A)} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.4" strokeLinecap="round" />
      <path d={crossPath(CROSS_B)} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="0" cy="0" r="4.5" fill="var(--foreground)" />

      <line x1={px(-uA.x * 0.6)} y1={px(-uA.y * 0.6)} x2={px(tipA.x)} y2={px(tipA.y)} stroke="var(--foreground)" strokeWidth="1.8" />
      <polygon
        points="0,-5.5 10,0 0,5.5"
        fill="var(--foreground)"
        transform={`translate(${px(tipA.x)} ${px(tipA.y)}) rotate(${((Math.atan2(uA.y, uA.x) * 180) / Math.PI).toFixed(1)})`}
      />
      <text x={px(tipA.x + 0.06)} y={px(tipA.y - 0.1)} fontSize="13" fontWeight="700" fill="var(--foreground)">
        E₁
      </text>

      <line x1={px(-uB.x * 0.6)} y1={px(-uB.y * 0.6)} x2={px(tipB.x)} y2={px(tipB.y)} stroke="var(--foreground)" strokeWidth="1.8" />
      <polygon
        points="0,-5.5 10,0 0,5.5"
        fill="var(--foreground)"
        transform={`translate(${px(tipB.x)} ${px(tipB.y)}) rotate(${((Math.atan2(uB.y, uB.x) * 180) / Math.PI).toFixed(1)})`}
      />
      <text x={px(tipB.x + 0.06)} y={px(tipB.y + 0.16)} fontSize="13" fontWeight="700" fill="var(--foreground)">
        E₂
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Property 6 — uniform vs non-uniform                                */
/* ------------------------------------------------------------------ */

function UniformFieldFigure() {
  const rows = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="-200 -118 400 236" className="h-auto w-full" role="img" aria-label="Uniform field: parallel, equally spaced lines in the same direction">
      {rows.map((r) => {
        const y = -85 + r * 34;
        return (
          <g key={r}>
            <line x1="-175" y1={y} x2="175" y2={y} stroke="var(--subject-physics)" strokeWidth="1.5" />
            {[60, 150].map((x) => (
              <polygon key={x} points="0,-4.2 7,0 0,4.2" fill="var(--subject-physics)" transform={`translate(${x} ${y})`} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function NonUniformFieldFigure() {
  const rows = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="-200 -118 400 236" className="h-auto w-full" role="img" aria-label="Non-uniform field: curved, diverging lines with changing spacing">
      {rows.map((r) => {
        const s = r - 2.5;
        const y0 = s * 12;
        const y1 = s * 54;
        const yc = s * 20;
        const d = `M-170 ${y0} Q0 ${yc} 170 ${y1}`;
        const t = 0.66;
        const u = 1 - t;
        const x = u * u * -170 + 2 * u * t * 0 + t * t * 170;
        const y = u * u * y0 + 2 * u * t * yc + t * t * y1;
        const dx = 2 * u * 170 + 2 * t * 170;
        const dy = 2 * u * (yc - y0) + 2 * t * (y1 - yc);
        return (
          <g key={r}>
            <path d={d} fill="none" stroke="var(--subject-physics)" strokeWidth="1.5" strokeLinecap="round" />
            <polygon
              points="0,-4.2 7,0 0,4.2"
              fill="var(--subject-physics)"
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1)})`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Row shell                                                          */
/* ------------------------------------------------------------------ */

function Rule({
  index,
  title,
  children,
  figure,
}: {
  index: number;
  title: string;
  children: ReactNode;
  figure: ReactNode;
}) {
  return (
    <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[minmax(0,1fr)_250px] sm:items-center sm:gap-6">
      <div>
        <p className="flex items-baseline gap-2.5">
          <span className="text-xs font-extrabold tabular-nums text-[var(--subject-physics)]">
            {index}
          </span>
          <span className="text-[0.95rem] font-extrabold leading-snug text-foreground">{title}</span>
        </p>
        <div className="mt-1.5 text-sm leading-relaxed text-foreground/80">{children}</div>
      </div>
      {figure}
    </div>
  );
}

export function FieldLineProperties() {
  return (
    <div className="my-6 space-y-5">
      <Rule
        index={1}
        title="Starts on a positive charge, ends on a negative charge"
        figure={
          <FieldLinePlate label="+q and −q">
            <FieldLinePicture
              charges={DIPOLE}
              width={2.2}
              height={1.6}
              seeds={12}
              arrowEvery={0.6}
              label="Field lines from a positive charge to a negative charge"
            />
          </FieldLinePlate>
        }
      >
        <p>Every field line leaves a positive charge and terminates on a negative charge.</p>
      </Rule>

      <Rule
        index={2}
        title="No closed loops"
        figure={
          <FieldLinePlate label="A loop is not allowed">
            <FieldLinePicture
              charges={DIPOLE}
              width={2.2}
              height={1.6}
              seeds={12}
              arrowEvery={0.62}
              overlay={LOOP_OVERLAY}
              label="A field line cannot return from the negative charge to close the loop"
            />
          </FieldLinePlate>
        }
      >
        <p>
          A line never runs back from the negative charge to the positive one to close on itself.
        </p>
      </Rule>

      <Rule
        index={3}
        title="The tangent gives the field direction"
        figure={
          <FieldLinePlate label="Tangents at A and B">
            <TangentFigure />
          </FieldLinePlate>
        }
      >
        <p>
          Draw the tangent at any point of the line and it gives the direction of the field there.
        </p>
      </Rule>

      <Rule
        index={4}
        title="Two lines never meet"
        figure={
          <FieldLinePlate label="If they crossed at P">
            <CrossFigure />
          </FieldLinePlate>
        }
      >
        <p>Two electric field lines never intersect each other.</p>
      </Rule>

      <div className="border-t border-border pt-5 sm:ml-4 sm:border-l-2 sm:border-t-0 sm:pl-6 sm:pt-0">
        <p className="t-micro text-[var(--subject-physics)]">Why they never meet</p>
        <div className="mt-2 grid gap-4 sm:grid-cols-[minmax(0,1fr)_250px] sm:items-center sm:gap-6">
          <p className="text-sm leading-relaxed text-foreground/80">
            At the point of intersection the field would have two directions at once —{" "}
            <strong className="font-semibold text-foreground">E₁ and E₂</strong> along the two
            tangents. A field cannot point two ways at one point, so the crossing cannot exist.
          </p>
          <FieldLinePlate label="Two directions at P">
            <CrossTensionFigure />
          </FieldLinePlate>
        </div>
      </div>

      <div className="border-t border-border pt-5">
        <p className="t-micro text-[var(--subject-physics)]">Uniform vs non-uniform field</p>
        <Comparison
          columns={[
            {
              title: "Uniform field (U.E.F)",
              children: (
                <>
                  <FieldLinePlate>
                    <UniformFieldFigure />
                  </FieldLinePlate>
                  <p className="mt-2 text-sm">
                    All lines are parallel, equally spaced, pointing in the same direction.
                  </p>
                </>
              ),
            },
            {
              title: "Non-uniform field (N.U.E.F)",
              children: (
                <>
                  <FieldLinePlate>
                    <NonUniformFieldFigure />
                  </FieldLinePlate>
                  <p className="mt-2 text-sm">
                    Lines are curved or diverging, and their spacing changes from place to place.
                  </p>
                </>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}

export function FieldLineRepresentations() {
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-2">
      <FieldLinePlate label="+q" caption="Lines leave a positive charge radially outwards.">
        <FieldLinePicture charges={POINT_POSITIVE} width={1.8} height={1.2} seeds={10} arrowEvery={0.6} />
      </FieldLinePlate>
      <FieldLinePlate label="−q" caption="Lines enter a negative charge radially inwards.">
        <FieldLinePicture charges={POINT_NEGATIVE} width={1.8} height={1.2} seeds={10} arrowEvery={0.6} />
      </FieldLinePlate>
      <FieldLinePlate
        label="Two +q charges"
        caption="Lines bend away from each other; the region between the charges stays empty."
      >
        <FieldLinePicture charges={TWO_POSITIVE} width={2.1} height={1.35} seeds={12} arrowEvery={0.62} />
      </FieldLinePlate>
      <FieldLinePlate
        label="Two −q charges"
        caption="Lines bend away from each other and enter both charges."
      >
        <FieldLinePicture charges={TWO_NEGATIVE} width={2.1} height={1.35} seeds={12} arrowEvery={0.62} />
      </FieldLinePlate>
    </div>
  );
}
