import type { ReactNode } from "react";

import { Callout } from "@/components/content/Callout";
import { Comparison } from "@/components/content/Comparison";
import { Expandable } from "@/components/content/Expandable";
import { CollapsibleRevision } from "@/components/content/CollapsibleRevision";
import { ExerciseQa } from "@/components/content/ExerciseQa";
import { Formula, FormulaBlock } from "@/components/content/Formula";
import { FormulaCard } from "@/components/content/FormulaCard";
import { Highlight } from "@/components/content/Highlight";
import { KeyPoint } from "@/components/content/KeyPoint";
import { ProblemSolution } from "@/components/content/ProblemSolution";
import { Stepper } from "@/components/content/Stepper";
import { PhysicsFigure } from "@/components/content/physics/diagram/PhysicsFigure";
import { FactCard } from "@/components/content/concept/FactCard";
import { TableCard } from "@/components/content/data/TableCard";
import { MistakeCard } from "@/components/content/study/MistakeCard";
import {
  amplitudeIntensityFlow,
  coherentIncoherentTimelines,
  constructiveInterferenceWaves,
  destructiveInterferenceWaves,
  diffractionIntensityGraph,
  diffractionScreenWidths,
  equalPathSources,
  huygensThreeSteps,
  identicalWaveIntensity,
  interferenceVsDiffractionGraphs,
  malusLawAxes,
  pathDifferenceGeometry,
  polaroidRotationExperiment,
  polaroidTransmission,
  polaroidUses,
  pyqWavefrontSketches,
  reflectionCoplanarity,
  reflectionWavefrontConstruction,
  refractionWavefrontConstruction,
  singleSlitDiffractionSetup,
  sphericalPlanePropagation,
  timeEvolution,
  twoPolaroidSystem,
  unpolarisedVsPolarised,
  wavefrontPropagation,
  wavefrontShapes,
  ydseFringePositions,
  ydseIntensityGraph,
  ydseSetup,
} from "./figures";

/* ------------------------------------------------------------------ */
/* Figure shell + SVG primitives (local to this chapter)               */
/* ------------------------------------------------------------------ */

const WAVE = "#e11d48";
const SECONDARY = "#10b981";
const VIOLET = "#8b5cf6";
const AMBER = "#f59e0b";
const STRUCT = "var(--foreground)";
const MUTED = "var(--muted-foreground)";

function Figure({ n, caption, children }: { n: string; caption: string; children: ReactNode }) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
      <div className="border-b border-border/40 bg-muted/30 px-4 py-2.5">
        <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
          Fig. {n}
        </span>
      </div>
      <div className="px-2 py-3">{children}</div>
      <figcaption className="px-4 pb-3 text-center text-[0.72rem] leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function Lbl({
  x,
  y,
  children,
  anchor = "middle",
  color = MUTED,
  size = 10,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={color === MUTED ? 500 : 700} fill={color}>
      {children}
    </text>
  );
}

function Ray({
  d,
  color = WAVE,
  dash,
  width = 1.8,
}: {
  d: string;
  color?: string;
  dash?: string;
  width?: number;
}) {
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} />
  );
}

function Arrow({ x, y, angle = 0, color = WAVE, size = 5 }: { x: number; y: number; angle?: number; color?: string; size?: number }) {
  return (
    <polygon
      points={`0,0 ${-size * 1.8},${-size * 0.8} ${-size * 1.8},${size * 0.8}`}
      fill={color}
      transform={`translate(${x} ${y}) rotate(${angle})`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Past-year question shell — question always visible, answer collapsed */
/* ------------------------------------------------------------------ */

function Pyq({
  exam,
  number,
  question,
  children,
}: {
  exam: string;
  number: number;
  question: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="my-4 rounded-lg border border-border bg-card px-4 py-3 sm:px-5">
      <div className="t-micro">{exam} · Q{number}</div>
      <p className="mt-2 text-base leading-relaxed text-foreground">{question}</p>
      <Expandable title="Show answer">{children}</Expandable>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 10.5 — Young's double slit geometry                                 */
/* ------------------------------------------------------------------ */

function DoubleSlitGeometry() {
  return (
    <Figure
      n="10.12"
      caption="Young's arrangement. Light from S falls on the two pinholes S₁ and S₂; the two sets of spherical waves overlap on the screen GG′. For a point P at distance x from the centre C, the path difference is S₂P − S₁P ≈ d sinθ ≈ xd/D."
    >
      <svg viewBox="0 0 500 215" className="h-auto w-full" role="img" aria-label="Young's double slit geometry">
        <line x1="150" y1="18" x2="150" y2="78" stroke={STRUCT} strokeWidth="3.4" />
        <line x1="150" y1="122" x2="150" y2="182" stroke={STRUCT} strokeWidth="3.4" />
        <line x1="430" y1="14" x2="430" y2="192" stroke={MUTED} strokeWidth="1.4" />
        <circle cx="48" cy="100" r="3.4" fill={AMBER} />
        <Ray d="M 51 97 L 150 80" color={AMBER} dash="4 3" width={1.2} />
        <Ray d="M 51 103 L 150 120" color={AMBER} dash="4 3" width={1.2} />
        <Ray d="M 150 80 L 430 50" color={WAVE} width={1.5} />
        <Ray d="M 150 120 L 430 50" color={SECONDARY} width={1.5} />
        <Ray d="M 150 100 L 430 108" color={MUTED} dash="5 4" width={1.1} />
        <Ray d="M 137 103 L 149 84" color={VIOLET} dash="3 3" width={1.2} />
        <Ray d="M 150 100 A 42 42 0 0 1 189.6 92.6" color={AMBER} width={1.2} />
        <circle cx="150" cy="80" r="2.8" fill={STRUCT} />
        <circle cx="150" cy="120" r="2.8" fill={STRUCT} />
        <circle cx="430" cy="50" r="3" fill={WAVE} />
        <circle cx="430" cy="108" r="3" fill={STRUCT} />
        <Lbl x={44} y={116} color={AMBER}>S</Lbl>
        <Lbl x={160} y={72} color={STRUCT} anchor="start">S₁</Lbl>
        <Lbl x={160} y={136} color={STRUCT} anchor="start">S₂</Lbl>
        <Lbl x={127} y={110} color={STRUCT}>M</Lbl>
        <Lbl x={196} y={92} color={AMBER}>θ</Lbl>
        <Lbl x={438} y={54} color={WAVE} anchor="start">P</Lbl>
        <Lbl x={438} y={112} color={STRUCT} anchor="start">C</Lbl>
        <Lbl x={438} y={22} color={STRUCT} anchor="start">G</Lbl>
        <Lbl x={438} y={190} color={STRUCT} anchor="start">G′</Lbl>
        <Lbl x={444} y={84} anchor="start" size={9}>x</Lbl>
        <Ray d="M 132 88 L 132 112" color={AMBER} width={1.2} />
        <Lbl x={120} y={104} color={AMBER} size={9}>d</Lbl>
        <Ray d="M 150 200 L 430 200" color={MUTED} width={1} />
        <Lbl x={290} y={196} size={9}>D</Lbl>
        <Lbl x={250} y={34} anchor="start" size={9}>coherent spherical waves</Lbl>
      </svg>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 10.5 — the fringe pattern and its intensity                         */
/* ------------------------------------------------------------------ */

const FRINGE_SPACING = 52;
const FRINGE_CENTRE = 268;

const fringeCurve = Array.from({ length: 181 }, (_, i) => {
  const x = 44 + (i * 448) / 180;
  const k = (x - FRINGE_CENTRE) / FRINGE_SPACING;
  const y = 168 - 62 * Math.pow(Math.cos(Math.PI * k), 2);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

const fringeBands = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

function FringePattern() {
  return (
    <Figure
      n="10.13"
      caption="Interference fringes from two point sources: equally spaced bright bands of equal brightness, with dark bands between them. The graph below is I = 4I₀ cos²(φ/2) — the peaks are all at the same height."
    >
      <svg viewBox="0 0 500 215" className="h-auto w-full" role="img" aria-label="Double slit fringe pattern and intensity graph">
        <rect x="44" y="22" width="448" height="30" fill={STRUCT} fillOpacity="0.08" />
        {fringeBands.map((k) => (
          <rect
            key={k}
            x={FRINGE_CENTRE + k * FRINGE_SPACING - 11}
            y="22"
            width="22"
            height="30"
            fill={AMBER}
            fillOpacity={0.55}
          />
        ))}
        <line x1="44" y1="168" x2="492" y2="168" stroke={MUTED} strokeWidth="1.2" />
        <polyline points={fringeCurve} fill="none" stroke={WAVE} strokeWidth="1.9" />
        <text x="268" y="70" textAnchor="middle" fontSize="9" fill={MUTED} fontWeight="500">
          screen
        </text>
        <Lbl x={64} y={190} anchor="start" size={9}>I = 4I₀ at every bright fringe</Lbl>
        <Ray d="M 216 178 L 216 162" color={VIOLET} width={1.2} />
        <Ray d="M 320 178 L 320 162" color={VIOLET} width={1.2} />
        <Lbl x={268} y={190} color={VIOLET} size={9}>β</Lbl>
        <Lbl x={44} y={204} anchor="start" size={9}>fringe width β = λD/d — the same for bright and dark fringes</Lbl>
      </svg>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 10.6.1 — single slit geometry, and the sinc² intensity curve        */
/* ------------------------------------------------------------------ */

function SingleSlitGeometry() {
  return (
    <Figure
      n="10.14"
      caption="Diffraction at a single slit. A parallel beam falls normally on the slit LN of width a; M is its midpoint. Rays from different points of the slit reach P making an angle θ with the normal MC, and their phase differences decide whether P is bright or dark."
    >
      <svg viewBox="0 0 480 210" className="h-auto w-full" role="img" aria-label="Single slit diffraction geometry">
        <line x1="150" y1="18" x2="150" y2="68" stroke={STRUCT} strokeWidth="3.4" />
        <line x1="150" y1="132" x2="150" y2="182" stroke={STRUCT} strokeWidth="3.4" />
        <line x1="420" y1="14" x2="420" y2="190" stroke={MUTED} strokeWidth="1.4" />
        <line x1="60" y1="80" x2="150" y2="80" stroke={WAVE} strokeWidth="1.3" />
        <line x1="60" y1="100" x2="150" y2="100" stroke={WAVE} strokeWidth="1.3" />
        <line x1="60" y1="120" x2="150" y2="120" stroke={WAVE} strokeWidth="1.3" />
        <line x1="60" y1="60" x2="150" y2="60" stroke={WAVE} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="60" y1="140" x2="150" y2="140" stroke={WAVE} strokeWidth="1.2" strokeOpacity="0.6" />
        <Ray d="M 150 68 L 420 30" color={SECONDARY} width={1.4} />
        <Ray d="M 150 100 L 420 30" color={SECONDARY} width={1.4} />
        <Ray d="M 150 132 L 420 30" color={SECONDARY} width={1.4} />
        <Ray d="M 150 100 L 420 100" color={MUTED} dash="5 4" width={1.1} />
        <Ray d="M 150 100 A 50 50 0 0 1 199.4 90.4" color={AMBER} width={1.2} />
        <circle cx="150" cy="68" r="2.6" fill={STRUCT} />
        <circle cx="150" cy="100" r="2.6" fill={STRUCT} />
        <circle cx="150" cy="132" r="2.6" fill={STRUCT} />
        <circle cx="420" cy="30" r="3" fill={WAVE} />
        <circle cx="420" cy="100" r="3" fill={STRUCT} />
        <Lbl x={158} y={62} color={STRUCT} anchor="start">L</Lbl>
        <Lbl x={158} y={104} color={STRUCT} anchor="start">M</Lbl>
        <Lbl x={158} y={140} color={STRUCT} anchor="start">N</Lbl>
        <Lbl x={428} y={34} color={WAVE} anchor="start">P</Lbl>
        <Lbl x={428} y={104} color={STRUCT} anchor="start">C</Lbl>
        <Lbl x={206} y={90} color={AMBER}>θ</Lbl>
        <Ray d="M 132 76 L 132 124" color={AMBER} width={1.2} />
        <Lbl x={120} y={104} color={AMBER} size={9}>a</Lbl>
        <Lbl x={252} y={52} anchor="start" size={9}>diffracted</Lbl>
        <Lbl x={252} y={64} anchor="start" size={9}>rays ≈ parallel</Lbl>
      </svg>
    </Figure>
  );
}

const slitCurve = Array.from({ length: 241 }, (_, i) => {
  const t = -3 + (i * 6) / 240;
  const x = 46 + (i * 440) / 240;
  const beta = Math.PI * t;
  const ratio = Math.abs(t) < 1e-6 ? 1 : Math.sin(beta) / beta;
  const y = 176 - 128 * ratio * ratio;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

function SingleSlitIntensity() {
  return (
    <Figure
      n="10.15"
      caption="Intensity distribution for a single slit: a broad central maximum at θ = 0, zero at θ = ±λ/a, ±2λ/a …, and much weaker secondary maxima roughly half-way between the minima."
    >
      <svg viewBox="0 0 520 205" className="h-auto w-full" role="img" aria-label="Single slit diffraction intensity curve">
        <line x1="46" y1="176" x2="500" y2="176" stroke={MUTED} strokeWidth="1.2" />
        <polyline points={slitCurve} fill="none" stroke={WAVE} strokeWidth="1.9" />
        {[-2, -1, 1, 2].map((n) => (
          <line
            key={n}
            x1={266 + (n * 440) / 6}
            y1="176"
            x2={266 + (n * 440) / 6}
            y2="170"
            stroke={MUTED}
            strokeWidth="1.2"
          />
        ))}
        <Lbl x={266} y={192} color={STRUCT} size={9}>0</Lbl>
        <Lbl x={266 + 440 / 6} y={192} size={9}>λ/a</Lbl>
        <Lbl x={266 + 880 / 6} y={192} size={9}>2λ/a</Lbl>
        <Lbl x={266 - 440 / 6} y={192} size={9}>−λ/a</Lbl>
        <Lbl x={266 - 880 / 6} y={192} size={9}>−2λ/a</Lbl>
        <Lbl x={266} y={26} color={STRUCT} size={9}>central maximum</Lbl>
        <Ray d="M 266 32 L 266 46" color={MUTED} width={1} />
        <Lbl x={92} y={150} anchor="start" size={9}>secondary maxima</Lbl>
        <Lbl x={44} y={30} anchor="start" size={9}>sin θ</Lbl>
      </svg>
    </Figure>
  );
}

export default function WaveOpticsChapter() {
  return (
    <>
      <h2 id="h-10-1">10.1 Introduction</h2>
      <h3 id="h-10-1-1">Newton&apos;s Corpuscular Theory</h3>
      <TableCard
        title="Core assumptions"
        headers={["Assumption", "Description"]}
        rows={[
          {
            cells: [
              "Composition",
              <>
                Light is made of tiny particles called <strong>corpuscles</strong>.
              </>,
            ],
          },
          { cells: ["Propagation", "Travels in a straight line."] },
          {
            cells: [
              "Speed",
              <>
                Different speeds in different media (<Formula>{String.raw`\text{Rarer}<\text{Denser}`}</Formula>).
              </>,
            ],
          },
        ]}
      />
      <Comparison
        columns={[
          {
            title: "Phenomena explained",
            children: (
              <ul>
                <li>Rectilinear motion</li>
                <li>Reflection of light</li>
                <li>Refraction of light</li>
              </ul>
            ),
          },
          {
            title: "Phenomena not explained",
            children: (
              <ul>
                <li>Interference</li>
                <li>Diffraction</li>
                <li>Polarisation</li>
              </ul>
            ),
          },
        ]}
      />

      <p className="t-micro">Experimental evidence for the wave nature of light</p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border border-l-[3px] border-l-[var(--subject-physics)] bg-card px-4 py-4 sm:px-5">
          <div className="t-micro">1850 · Foucault&apos;s Experiment</div>
          <p className="mt-2 text-lg font-semibold tracking-tight">Measured the speed of light in water directly</p>
          <div className="mt-2">
            <FormulaBlock latex={String.raw`v_{\mathrm{water}}<v_{\mathrm{air}}`} />
          </div>
          <ul className="mt-2 text-sm leading-relaxed text-muted-foreground">
            <li>Contradicted the corpuscular model&apos;s prediction.</li>
            <li>Supported the wave theory prediction.</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border border-l-[3px] border-l-[var(--subject-physics)] bg-card px-4 py-4 sm:px-5">
          <div className="t-micro">1801 · Young&apos;s Double-Slit Experiment</div>
          <ul className="mt-2 text-sm leading-relaxed text-muted-foreground">
            <li>Demonstrated interference of light.</li>
            <li>Established the wave nature of light.</li>
            <li>Measured extremely small wavelengths of visible light.</li>
          </ul>
          <p className="mt-2 text-sm">Example — yellow light:</p>
          <FormulaBlock latex={String.raw`\lambda\approx0.6\,\mu\mathrm{m}=600\,\mathrm{nm}`} />
        </div>
      </div>

      <TableCard
        title="What each experiment established"
        headers={["Experiment", "Established"]}
        rows={[
          {
            cells: [
              "Foucault, 1850",
              <>
                Speed of light in water is less than in air; contradicted the corpuscular prediction and supported the
                wave prediction.
              </>,
            ],
          },
          {
            cells: ["Young, 1801", "Demonstrated interference and established the wave nature of light."],
          },
        ]}
      />

      <h2 id="h-10-2">10.2 Huygens&apos; Principle</h2>
      <div className="t-micro">1. Huygens&apos; Wave Theory of Light (1678) · Core idea</div>
      <Callout type="note" title="Historical note — ether">
        <p>Huygens treated light as a <strong>mechanical wave</strong> that requires a medium for propagation.</p>
        <ul>
          <li>Light travels from the Sun to the Earth through space.</li>
          <li>Space appeared to have no material medium for mechanical waves.</li>
          <li>
            A hypothetical medium called <strong>ether</strong> was proposed to explain propagation through space.
          </li>
        </ul>
        <FormulaBlock latex={String.raw`\text{Universe}\longrightarrow\text{Ether}`} />
        <p>Ether was a hypothetical medium proposed in the historical theory.</p>
      </Callout>

      <div className="t-micro">Merits and limitation</div>
      <Comparison
        columns={[
          {
            title: "Merits — phenomena explained",
            children: (
              <ul>
                <li>Rectilinear propagation</li>
                <li>Laws of reflection</li>
                <li>Laws of refraction</li>
                <li>Interference</li>
                <li>Diffraction</li>
              </ul>
            ),
          },
          {
            title: "Limitation",
            children: <p>Could not explain polarisation</p>,
          },
        ]}
      />
      <p>
        Huygens&apos; original theory treated light as a longitudinal mechanical wave, whereas polarisation requires
        transverse wave behaviour.
      </p>

      <h3 id="h-10-2-1">2. Wavefront</h3>
      <Callout type="important" title="Wavefront" subjectColor="var(--subject-physics)">
        <p>
          <strong>Definition:</strong> A wavefront is the locus of all points in a medium that are vibrating in the{" "}
          <strong>same phase</strong>.
        </p>
        <p>In other words, all points on a wavefront have the same phase at a given instant.</p>
      </Callout>
      <ul>
        <li>The wavefront advances with the speed of the wave.</li>
        <li>Energy travels in a direction perpendicular to the wavefront.</li>
      </ul>
      <FormulaBlock latex={String.raw`\boxed{\text{Direction of propagation}\perp\text{Wavefront}}`} />
      <FormulaBlock latex={String.raw`\theta=90^\circ`} />
      <PhysicsFigure spec={wavefrontPropagation} />

      <h3 id="h-10-2-2">3. Types of wavefronts</h3>
      <p>The shape of a wavefront depends on the type and position of the source.</p>
      <TableCard
        headers={["Source", "Wavefront shape"]}
        rows={[
          { cells: ["Point source", "Spherical"] },
          { cells: ["Line source", "Cylindrical"] },
          { cells: ["Source at infinity (distant star)", "Plane"] },
        ]}
      />
      <ul>
        <li>
          <strong>Spherical wavefront:</strong> Produced by a point source emitting waves uniformly in all directions;
          consists of concentric spherical surfaces of constant phase.
        </li>
        <li>
          <strong>Cylindrical wavefront:</strong> Produced by a line source. Example from notes: tubelight.
        </li>
        <li>
          <strong>Plane wavefront:</strong> At a very large distance from a source, a small portion of a spherical
          wavefront can be approximated as a plane wavefront. Example: light from a distant star.
        </li>
      </ul>
      <PhysicsFigure spec={wavefrontShapes} />

      <h3 id="h-10-2-3">4. Huygens&apos; Principle</h3>
      <Callout type="important" title="Core postulates" subjectColor="var(--subject-physics)">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Postulate 1 — Secondary sources:</strong> Every point on a primary wavefront acts as a source of
            secondary disturbances, emitting secondary wavelets.
          </li>
          <li>
            <strong>Postulate 2 — Secondary wavelets:</strong> Secondary wavelets spread in all directions through the
            medium with the speed of the wave.
          </li>
          <li>
            <strong>Postulate 3 — New wavefront:</strong> The common forward tangent (envelope) to the secondary
            wavelets gives the new position and shape of the wavefront at a later instant.
          </li>
        </ol>
      </Callout>
      <p className="t-micro">Huygens&apos; principle — quick recall</p>
      <Stepper
        steps={[
          {
            label: "Every point on the wavefront becomes a secondary source",
            description: <>The primary wavefront carries several marked source points.</>,
          },
          {
            label: "Secondary wavelets spread in all directions",
            description: <>Each wavelet expands through the medium with the speed of the wave.</>,
          },
          {
            label: "The forward envelope forms the new wavefront",
            description: <>The common tangent to the wavelets gives the later wavefront.</>,
          },
        ]}
      />
      <PhysicsFigure spec={huygensThreeSteps} />

      <div className="t-micro">Propagation of wavefronts</div>
      <ul>
        <li>
          <strong>A. Spherical wavefront propagation:</strong> A point source <Formula>{String.raw`S`}</Formula> emits
          spherical wavefronts. Points on the primary wavefront act as secondary sources. Secondary wavelets expand
          outward. Their common forward envelope forms the new spherical wavefront.
        </li>
        <li>
          <strong>B. Plane wavefront propagation:</strong> Points on the primary plane wavefront emit secondary
          wavelets. Their forward common tangent forms a new parallel plane wavefront.
        </li>
      </ul>
      <PhysicsFigure spec={sphericalPlanePropagation} />

      <div className="t-micro">Wavefront propagation relations</div>
      <p>Distance travelled by a secondary wavelet:</p>
      <FormulaBlock latex={String.raw`\boxed{\text{Distance}=\text{Velocity}\times\Delta t}`} />
      <FormulaBlock latex={String.raw`d=v\Delta t`} />
      <p>Time relationship:</p>
      <FormulaBlock latex={String.raw`\boxed{t_2=t_1+\Delta t}`} />
      <ul>
        <li>
          <Formula>{String.raw`t_1`}</Formula> = initial time.
        </li>
        <li>
          <Formula>{String.raw`t_2`}</Formula> = later time.
        </li>
        <li>
          <Formula>{String.raw`\Delta t`}</Formula> = time interval.
        </li>
        <li>
          <Formula>{String.raw`v`}</Formula> = wave velocity.
        </li>
      </ul>
      <PhysicsFigure spec={timeEvolution} />

      <h3 id="h-10-2-4">Previous Year Questions (PYQs)</h3>
      <div className="t-micro">March 2023</div>
      <Pyq
        exam="March 2023"
        number={1}
        question={
          <span>
            When the speed of light is independent of direction, the secondary waves are:
            <br />
            (a) Spherical &nbsp; (b) Cylindrical &nbsp; (c) Plane &nbsp; (d) Rectangular
          </span>
        }
      >
        <p>Answer: (a) Spherical.</p>
      </Pyq>
      <Pyq exam="March 2023" number={2} question="State Huygens' principle.">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Every point on a primary wavefront acts as a source of secondary disturbances called secondary wavelets.</li>
          <li>Secondary wavelets spread in all directions with the speed of the wave.</li>
          <li>The common forward tangent to these wavelets gives the new wavefront.</li>
        </ol>
      </Pyq>
      <div className="t-micro">Model 2023</div>
      <Pyq
        exam="Model 2023"
        number={3}
        question={
          <span>
            Sketch the wavefront corresponding to light from:
            <br />
            (i) A point source
            <br />
            (ii) A distant source
          </span>
        }
      >
        <p>(i) A point source → Spherical wavefront.</p>
        <p>(ii) A distant source → Plane wavefront.</p>
      </Pyq>
      <PhysicsFigure spec={pyqWavefrontSketches} />

      <CollapsibleRevision
        label="Final Revision Sheet"
        header={
          <div className="border-b border-border bg-muted/25 px-4 py-3 pr-12">
            <h3 id="h-10-2-revision" className="m-0! border-0! p-0! text-base! font-semibold! tracking-tight!">
              Final Revision Sheet
            </h3>
          </div>
        }
      >
        <TableCard
          headers={["Concept", "Key point"]}
          rows={[
            { cells: ["Corpuscular model", "Light consists of particles"] },
            { cells: ["Wave model", "Light behaves as a wave"] },
            { cells: ["Foucault (1850)", "Speed of light in water is less than in air"] },
            { cells: ["Young (1801)", "Demonstrated interference"] },
            { cells: ["Wavefront", "Locus of points in the same phase"] },
            { cells: ["Propagation direction", "Perpendicular to wavefront"] },
            { cells: ["Point source", "Spherical wavefront"] },
            { cells: ["Line source", "Cylindrical wavefront"] },
            { cells: ["Distant source", "Plane wavefront"] },
            { cells: ["Huygens' principle", "Every point on a wavefront emits secondary wavelets"] },
            { cells: ["New wavefront", "Forward envelope of secondary wavelets"] },
          ]}
        />
        <div className="t-micro mt-4">Important equations</div>
        <div className="grid gap-4 sm:grid-cols-3 [&>div]:my-0">
          <FormulaCard label="Perpendicular propagation">
            <FormulaBlock latex={String.raw`\boxed{\theta=90^\circ}`} />
          </FormulaCard>
          <FormulaCard label="Wavelet distance">
            <FormulaBlock latex={String.raw`\boxed{d=v\Delta t}`} />
          </FormulaCard>
          <FormulaCard label="Time relationship">
            <FormulaBlock latex={String.raw`\boxed{t_2=t_1+\Delta t}`} />
          </FormulaCard>
        </div>
      </CollapsibleRevision>

      <h2 id="h-10-3">10.3 Verification of Laws of Reflection and Refraction by Huygens&apos; Theory</h2>
      <h3 id="h-10-3-1">1. Proof of Laws of Reflection</h3>
      <Callout type="important" title="Laws of reflection" subjectColor="var(--subject-physics)">
        <ul>
          <li>
            <strong>First law:</strong> Angle of incidence equals angle of reflection.{" "}
            <Highlight>
              <Formula>{String.raw`i=r`}</Formula>
            </Highlight>
          </li>
          <li>
            <strong>Second law:</strong> Incident ray, reflected ray and normal lie in the same plane.
          </li>
        </ul>
      </Callout>

      <p className="t-micro">Geometrical construction — wavefront reflection at a plane reflecting surface</p>
      <ul>
        <li>
          <strong>BE</strong> = Plane reflecting surface.
        </li>
        <li>
          <strong>BD</strong> = Incident wavefront.
        </li>
        <li>
          <strong>EF</strong> = Reflected wavefront.
        </li>
        <li>
          <strong>B</strong> = Point where the incident wavefront first strikes the surface.
        </li>
        <li>
          <strong>F</strong> = Point reached by the secondary wavelet.
        </li>
        <li>
          <strong>D</strong> = Upper end of the incident wavefront.
        </li>
        <li>
          <strong>E</strong> = Point reached by the disturbance from D.
        </li>
      </ul>
      <p>Important perpendicular relationships:</p>
      <FormulaBlock latex={String.raw`BD\perp\text{Incident ray}`} />
      <FormulaBlock latex={String.raw`EF\perp\text{Reflected ray}`} />
      <p>The angles are:</p>
      <FormulaBlock latex={String.raw`\angle DBE=i`} />
      <FormulaBlock latex={String.raw`\angle FEB=r`} />
      <PhysicsFigure spec={reflectionWavefrontConstruction} />

      <h4 id="h-10-3-1-1">1.1 Proof of the first law — <Formula>{String.raw`i=r`}</Formula></h4>
      <Stepper
        steps={[
          {
            label: "Distance travelled in time t",
            description: (
              <>
                <p>In the same medium, the wave velocity is <Formula>{String.raw`v`}</Formula>.</p>
                <FormulaBlock latex={String.raw`v=\frac dt`} />
                <FormulaBlock latex={String.raw`d=vt`} />
                <p>Therefore, in time <Formula>{String.raw`t`}</Formula>:</p>
                <ul>
                  <li>
                    Secondary wavelet from B travels: <Formula>{String.raw`BF=vt`}</Formula>.
                  </li>
                  <li>
                    Disturbance from D reaches E: <Formula>{String.raw`DE=vt`}</Formula>.
                  </li>
                </ul>
                <p>
                  Hence, <Highlight><Formula>{String.raw`BF=DE=vt`}</Formula></Highlight>.
                </p>
              </>
            ),
          },
          {
            label: "Compare the two triangles",
            description: (
              <>
                <p>Consider <Formula>{String.raw`\triangle BDE`}</Formula> and <Formula>{String.raw`\triangle EFB`}</Formula>.</p>
                <TableCard
                  headers={["Property", "Equality", "Reason"]}
                  rows={[
                    { cells: ["First side", <Formula>{String.raw`BE=EB`}</Formula>, "Common side"] },
                    { cells: ["Second side", <Formula>{String.raw`DE=BF`}</Formula>, "Both equal vt"] },
                    {
                      cells: [
                        "Angle",
                        <Formula>{String.raw`\angle BDE=\angle EFB=90^\circ`}</Formula>,
                        "Wavefront perpendicular to ray",
                      ],
                    },
                  ]}
                />
                <p>Therefore, by RHS congruence:</p>
                <FormulaBlock latex={String.raw`\triangle BDE\cong\triangle EFB`} important />
              </>
            ),
          },
          {
            label: "Corresponding angles",
            description: (
              <>
                <p>Corresponding angles of congruent triangles are equal.</p>
                <FormulaBlock latex={String.raw`\angle DBE=\angle FEB`} important />
                <p>
                  Since <Formula>{String.raw`\angle DBE=i`}</Formula> and{" "}
                  <Formula>{String.raw`\angle FEB=r`}</Formula>:
                </p>
                <p className="t-micro">FIRST LAW VERIFIED</p>
                <FormulaBlock latex={String.raw`i=r`} important />
              </>
            ),
          },
        ]}
      />

      <h4 id="h-10-3-1-2">1.2 Proof of the second law — Coplanarity</h4>
      <p>The following geometrical relationships hold:</p>
      <ul>
        <li><strong>Incident wavefront</strong> ⟂ board.</li>
        <li><strong>Reflected wavefront</strong> ⟂ board.</li>
        <li><strong>Reflecting surface</strong> ⟂ board.</li>
        <li><strong>Normal</strong> ⟂ reflecting surface.</li>
        <li><strong>Incident ray</strong> ⟂ incident wavefront.</li>
        <li><strong>Reflected ray</strong> ⟂ reflected wavefront.</li>
      </ul>
      <p>Therefore, the incident ray, reflected ray and normal lie in the same plane.</p>
      <p className="t-micro">SECOND LAW VERIFIED</p>
      <p><strong>Incident ray, reflected ray and normal are coplanar.</strong></p>
      <PhysicsFigure spec={reflectionCoplanarity} />

      <h4 id="h-10-3-pyq-model-2023">Previous Year Question — Model 2023</h4>
      <Pyq
        exam="Model 2023"
        number={1}
        question={
          <>
            (a) State Huygens&apos; principle. (1 mark)
            <br />
            (b) Using Huygens&apos; wave theory, verify the law of reflection. (2 marks)
          </>
        }
      >
        <ol className="list-decimal space-y-1 pl-5">
          <li>Every point on a primary wavefront acts as a source of secondary wavelets.</li>
          <li>Secondary wavelets spread in all directions with the speed of the wave.</li>
          <li>The common forward tangent to the secondary wavelets forms the new wavefront.</li>
        </ol>
        <p className="t-micro mt-4">Answer structure</p>
        <Stepper
          steps={[
            {
              label: "Draw the wavefront reflection construction",
              description: <PhysicsFigure spec={reflectionWavefrontConstruction} showCaption={false} labelScale={1.15} />,
            },
            {
              label: "In time t",
              description: <FormulaBlock latex={String.raw`BF=DE=vt`} />,
            },
            {
              label: "BE is common and both triangles are right-angled",
              description: <p>Compare <Formula>{String.raw`\triangle BDE`}</Formula> and <Formula>{String.raw`\triangle EFB`}</Formula>.</p>,
            },
            {
              label: "By RHS congruence, corresponding angles are equal",
              description: <FormulaBlock latex={String.raw`i=r`} important />,
            },
          ]}
        />
      </Pyq>

      <h3 id="h-10-3-2">2. Proof of Laws of Refraction</h3>
      <Callout type="important" title="Laws of refraction" subjectColor="var(--subject-physics)">
        <ul>
          <li>
            <strong>First law:</strong> Incident ray, refracted ray and normal lie in the same plane.
          </li>
        </ul>
        <p className="mt-3 text-sm font-semibold">Second law — Snell&apos;s law</p>
        <div className="[&>div]:my-2">
          <FormulaBlock
            latex={String.raw`\frac{\sin i}{\sin r}=\text{constant}=n_{21}`}
            important
          />
        </div>
      </Callout>

      <p className="t-micro">Geometrical construction — refraction of a plane wavefront, rarer to denser medium</p>
      <p>Two media are separated by a plane boundary <Formula>{String.raw`BF`}</Formula>.</p>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <div className="t-micro">Medium 1 — Rarer</div>
          <ul className="mt-2">
            <li>Refractive index: <Formula>{String.raw`n_1`}</Formula></li>
            <li>Velocity: <Formula>{String.raw`v_1`}</Formula></li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <div className="t-micro">Medium 2 — Denser</div>
          <ul className="mt-2">
            <li>Refractive index: <Formula>{String.raw`n_2`}</Formula></li>
            <li>Velocity: <Formula>{String.raw`v_2`}</Formula></li>
          </ul>
        </div>
      </div>
      <FormulaBlock latex={String.raw`v_1>v_2`} />
      <FormulaBlock latex={String.raw`n_2>n_1`} />

      <p className="t-micro">Wavefront construction</p>
      <ul>
        <li><strong>BF</strong> = Boundary between the two media.</li>
        <li><strong>BD</strong> = Incident wavefront.</li>
        <li><strong>B</strong> = First point of the incident wavefront to reach the boundary.</li>
        <li><strong>D</strong> = Other end of the incident wavefront.</li>
        <li><strong>DF</strong> = Distance travelled by the disturbance in Medium 1.</li>
        <li><strong>BE</strong> = Distance travelled by the secondary wavelet in Medium 2.</li>
        <li><strong>EF</strong> = Refracted wavefront.</li>
      </ul>
      <PhysicsFigure spec={refractionWavefrontConstruction} />
      <p>In time <Formula>{String.raw`t`}</Formula>:</p>
      <FormulaBlock latex={String.raw`DF=v_1t`} />
      <FormulaBlock latex={String.raw`BE=v_2t`} />
      <p>Since Medium 2 is denser:</p>
      <FormulaBlock latex={String.raw`BE<DF`} important />

      <h4 id="h-10-3-2-1">2.1 Proof of Snell&apos;s law</h4>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <div className="t-micro">1 · From right-angled triangle BDF</div>
          <div className="mt-2 [&>div]:my-3">
            <FormulaBlock latex={String.raw`\sin i=\frac{\text{Opposite}}{\text{Hypotenuse}}`} />
            <FormulaBlock latex={String.raw`\sin i=\frac{DF}{BF}`} />
            <p className="text-sm">Since <Formula>{String.raw`DF=v_1t`}</Formula>:</p>
            <FormulaBlock latex={String.raw`\sin i=\frac{v_1t}{BF}`} tag="(1)" />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <div className="t-micro">2 · From right-angled triangle BEF</div>
          <div className="mt-2 [&>div]:my-3">
            <FormulaBlock latex={String.raw`\sin r=\frac{\text{Opposite}}{\text{Hypotenuse}}`} />
            <FormulaBlock latex={String.raw`\sin r=\frac{BE}{BF}`} />
            <p className="text-sm">Since <Formula>{String.raw`BE=v_2t`}</Formula>:</p>
            <FormulaBlock latex={String.raw`\sin r=\frac{v_2t}{BF}`} tag="(2)" />
          </div>
        </div>
      </div>
      <div className="my-6 space-y-6">
        <section className="border-l-[3px] border-l-border bg-muted/25 px-4 py-3">
          <div className="t-micro">3 · Divide equation (1) by equation (2)</div>
          <div className="mt-2 [&>div]:my-3">
            <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r} = \frac{\frac{v_1t}{BF}}{\frac{v_2t}{BF}}`} />
            <p>
              Cancelling common terms: <Highlight color="blue"><Formula>{String.raw`t`}</Formula> and <Formula>{String.raw`BF`}</Formula></Highlight>.
            </p>
            <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r}=\frac{v_1}{v_2}`} important />
          </div>
        </section>
        <section className="border-l-[3px] border-l-border bg-muted/25 px-4 py-3">
          <div className="t-micro">4 · Express in terms of refractive indices</div>
          <div className="mt-2 [&>div]:my-3">
            <p>Absolute refractive index:</p>
            <FormulaBlock latex={String.raw`n=\frac cv`} />
            <p>For Medium 1:</p>
            <FormulaBlock latex={String.raw`n_1=\frac c{v_1}`} />
            <FormulaBlock latex={String.raw`v_1=\frac c{n_1}`} />
            <p>For Medium 2:</p>
            <FormulaBlock latex={String.raw`n_2=\frac c{v_2}`} />
            <FormulaBlock latex={String.raw`v_2=\frac c{n_2}`} />
            <p>Substituting:</p>
            <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r} = \frac{\frac c{n_1}}{\frac c{n_2}}`} />
            <FormulaBlock latex={String.raw`=\frac c{n_1}\times\frac{n_2}{c}`} />
            <p>Therefore:</p>
            <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r}=\frac{n_2}{n_1}`} important />
            <p>
              Since <Formula>{String.raw`n_{21}=\frac{n_2}{n_1}`}</Formula>:
            </p>
            <p className="t-micro">SNELL&apos;S LAW VERIFIED</p>
            <FormulaBlock
              latex={String.raw`\frac{\sin i}{\sin r}=\frac{n_2}{n_1}=n_{21}`}
              important
            />
          </div>
        </section>
      </div>

      <h4 id="h-10-3-2-2">2.2 First law of refraction — Coplanarity</h4>
      <p>The construction uses four elements:</p>
      <ul>
        <li><strong>Incident wavefront</strong></li>
        <li><strong>Refracted wavefront</strong></li>
        <li><strong>Boundary</strong></li>
        <li><strong>Normal</strong></li>
      </ul>
      <p>These establish that the incident ray, refracted ray and normal lie in the same plane.</p>
      <p className="t-micro">FIRST LAW VERIFIED</p>
      <p><strong>Incident ray, refracted ray and normal are coplanar.</strong></p>

      <h4 id="h-10-3-pyq-march-2023">Previous Year Question — March 2023</h4>
      <Pyq
        exam="March 2023"
        number={1}
        question={
          <>
            (a) State Huygens&apos; principle. (2 marks)
            <br />
            (b) Explain the refraction of a plane wave using Huygens&apos; principle. Prove Snell&apos;s law. (3 marks)
          </>
        }
      >
        <ol className="list-decimal space-y-1 pl-5">
          <li>Every point on a primary wavefront acts as a source of secondary wavelets.</li>
          <li>Secondary wavelets spread in all directions with the speed of the wave.</li>
          <li>The common forward tangent to the secondary wavelets forms the new wavefront.</li>
        </ol>
        <p className="t-micro mt-4">Answer structure</p>
        <Stepper
          steps={[
            {
              label: "Draw the plane-wavefront refraction diagram",
              description: <PhysicsFigure spec={refractionWavefrontConstruction} showCaption={false} labelScale={1.15} />,
            },
            {
              label: "In time t",
              description: (
                <div className="[&>div]:my-2">
                  <FormulaBlock latex={String.raw`DF=v_1t`} />
                  <FormulaBlock latex={String.raw`BE=v_2t`} />
                </div>
              ),
            },
            {
              label: "From the two right-angled triangles",
              description: (
                <div className="[&>div]:my-2">
                  <FormulaBlock latex={String.raw`\sin i=\frac{v_1t}{BF}`} />
                  <FormulaBlock latex={String.raw`\sin r=\frac{v_2t}{BF}`} />
                </div>
              ),
            },
            {
              label: "Divide",
              description: <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r}=\frac{v_1}{v_2}`} />,
            },
            {
              label: "Using n=c/v",
              description: <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r}=\frac{n_2}{n_1}=n_{21}`} important />,
            },
          ]}
        />
      </Pyq>

      <h3 id="h-10-3-final-revision">Final Revision — Both Proofs</h3>
      <TableCard
        headers={["Reflection", "Refraction"]}
        rows={[
          { cells: ["Same medium", "Two different media"] },
          {
            cells: [
              <Formula>{String.raw`BF=DE=vt`}</Formula>,
              <>
                <Formula>{String.raw`DF=v_1t`}</Formula>
                <span className="block" />
                <Formula>{String.raw`BE=v_2t`}</Formula>
              </>,
            ],
          },
          { cells: ["RHS congruence", "Ratio of sine values"] },
          {
            cells: [
              <Formula>{String.raw`i=r`}</Formula>,
              <Formula>{String.raw`\dfrac{\sin i}{\sin r}=\dfrac{n_2}{n_1}`}</Formula>,
            ],
          },
        ]}
      />

      <h2 id="h-10-4">10.4 Interference and Coherent Addition of Waves</h2>

      <h3 id="h-10-4-1">1. Superposition of Waves</h3>
      <h4 id="h-10-4-1-1">Principle of superposition</h4>
      <p>
        When two or more waves overlap at a point in a medium, the resultant displacement is the vector sum of the
        individual displacements.
      </p>
      <FormulaBlock latex={String.raw`\vec y_{\text{net}}=\vec y_1+\vec y_2`} important />

      <h4 id="h-10-4-1-2">Constructive and destructive interference</h4>
      <FactCard
        icon="∑"
        title="Interference"
        definition="Redistribution of energy due to the superposition of two or more waves."
      />

      <p className="t-micro">A. Constructive interference</p>
      <p>Occurs when two waves meet in the same phase.</p>
      <ul>
        <li>Crest meets crest.</li>
        <li>Trough meets trough.</li>
        <li>Amplitudes reinforce each other.</li>
      </ul>
      <PhysicsFigure spec={constructiveInterferenceWaves} />
      <p className="t-micro">Examples</p>
      <FormulaBlock latex={String.raw`(+4)+(+3)=+7\text{ cm}`} />
      <FormulaBlock latex={String.raw`(-4)+(-3)=-7\text{ cm}`} />
      <p className="t-micro">Maximum reinforcement</p>

      <p className="t-micro">B. Destructive interference</p>
      <p>Occurs when two waves meet in opposite phases.</p>
      <ul>
        <li>Crest meets trough.</li>
        <li>Amplitudes oppose each other.</li>
        <li>Resultant amplitude decreases or becomes zero.</li>
      </ul>
      <PhysicsFigure spec={destructiveInterferenceWaves} />
      <p className="t-micro">Examples</p>
      <FormulaBlock latex={String.raw`(+4)+(-3)=+1\text{ cm}`} />
      <FormulaBlock latex={String.raw`(-4)+(+3)=-1\text{ cm}`} />
      <p className="t-micro">Complete cancellation</p>
      <FormulaBlock latex={String.raw`(+4)+(-4)=0`} />
      <p className="t-micro">Maximum cancellation</p>

      <h3 id="h-10-4-2">2. Coherent and Incoherent Sources</h3>
      <h4 id="h-10-4-2-1">Coherent sources</h4>
      <p>Two sources are coherent when the phase difference between their waves remains constant with time.</p>
      <p className="t-micro">Characteristics</p>
      <ul>
        <li>Same frequency.</li>
        <li>Same wavelength when travelling in the same medium.</li>
        <li>Constant phase difference.</li>
      </ul>

      <h4 id="h-10-4-2-2">Incoherent sources</h4>
      <p>Sources are incoherent when their relative phase difference varies randomly and rapidly with time.</p>
      <TableCard
        headers={["Coherent sources", "Incoherent sources"]}
        rows={[
          { cells: ["Constant phase difference", "Randomly varying phase difference"] },
          { cells: ["Same frequency", "No fixed frequency relationship"] },
          { cells: ["Can produce sustained interference", "Do not produce a stable interference pattern"] },
        ]}
      />
      <PhysicsFigure spec={coherentIncoherentTimelines} />

      <h3 id="h-10-4-3">3. Superposition of Coherent Waves</h3>
      <h4 id="h-10-4-3-1">3.1 Equal-path coherent waves</h4>
      <p>Consider two coherent waves having equal amplitudes and travelling equal distances x.</p>
      <p className="t-micro">Wave equation</p>
      <FormulaBlock latex={String.raw`y=A\cos(\omega t+kx)`} important />
      <p className="t-micro">Where</p>
      <ul>
        <li>
          <Formula>{String.raw`A`}</Formula> = Amplitude.
        </li>
        <li>
          <Formula>{String.raw`\omega`}</Formula> = Angular frequency.
        </li>
        <li>
          <Formula>{String.raw`k`}</Formula> = Wave number.
        </li>
        <li>
          <Formula>{String.raw`\nu`}</Formula> = Frequency.
        </li>
        <li>
          <Formula>{String.raw`\lambda`}</Formula> = Wavelength.
        </li>
      </ul>
      <FormulaBlock latex={String.raw`\omega=2\pi\nu`} />
      <FormulaBlock latex={String.raw`k=\frac{2\pi}{\lambda}`} />
      <PhysicsFigure spec={equalPathSources} />
      <Stepper
        steps={[
          {
            label: "For two equal-path waves",
            description: (
              <>
                <FormulaBlock latex={String.raw`y_1=A\cos(\omega t+kx)`} />
                <FormulaBlock latex={String.raw`y_2=A\cos(\omega t+kx)`} />
              </>
            ),
          },
          {
            label: "Using superposition",
            description: (
              <>
                <FormulaBlock latex={String.raw`y_{\text{net}}=y_1+y_2`} />
                <FormulaBlock latex={String.raw`=A\cos(\omega t+kx)+A\cos(\omega t+kx)`} />
                <FormulaBlock latex={String.raw`y_{\text{net}}=2A\cos(\omega t+kx)`} important />
              </>
            ),
          },
          {
            label: "Resultant amplitude",
            description: <FormulaBlock latex={String.raw`A_R=2A`} important />,
          },
        ]}
      />

      <h4 id="h-10-4-3-2">3.2 Phase difference and path difference</h4>
      <p>Consider two waves travelling unequal distances.</p>
      <ul>
        <li>
          First wave travels <Formula>{String.raw`x_1`}</Formula>.
        </li>
        <li>
          Second wave travels <Formula>{String.raw`x_2`}</Formula>.
        </li>
      </ul>
      <p className="t-micro">Individual wave equations</p>
      <FormulaBlock latex={String.raw`y_1=A_1\cos(\omega t+kx_1)`} />
      <FormulaBlock latex={String.raw`y_2=A_2\cos(\omega t+kx_2)`} />
      <p className="t-micro">Their phases</p>
      <FormulaBlock latex={String.raw`\phi_1=\omega t+kx_1`} />
      <FormulaBlock latex={String.raw`\phi_2=\omega t+kx_2`} />
      <Stepper
        steps={[
          { label: "Phase difference", description: <FormulaBlock latex={String.raw`\Delta\phi=\phi_2-\phi_1`} /> },
          {
            label: "Insert the phases",
            description: (
              <>
                <FormulaBlock latex={String.raw`=(\omega t+kx_2)-(\omega t+kx_1)`} />
                <FormulaBlock latex={String.raw`=kx_2-kx_1`} />
              </>
            ),
          },
          {
            label: "Result",
            description: <FormulaBlock latex={String.raw`\Delta\phi=k(x_2-x_1)`} important />,
          },
        ]}
      />
      <PhysicsFigure spec={pathDifferenceGeometry} />
      <FormulaCard label="Phase difference ↔ path difference">
        <FormulaBlock latex={String.raw`\Delta x=x_2-x_1`} />
        <FormulaBlock latex={String.raw`k=\frac{2\pi}{\lambda}`} />
        <FormulaBlock latex={String.raw`\Delta\phi=\frac{2\pi}{\lambda}\Delta x`} important />
        <FormulaBlock latex={String.raw`\Delta x=\frac{\lambda}{2\pi}\Delta\phi`} important />
      </FormulaCard>

      <h3 id="h-10-4-4">4. Resultant Amplitude and Intensity</h3>
      <h4 id="h-10-4-4-1">4.1 Resultant amplitude</h4>
      <p>
        For two coherent waves with amplitudes <Formula>{String.raw`A_1`}</Formula> and{" "}
        <Formula>{String.raw`A_2`}</Formula>, and phase difference <Formula>{String.raw`\phi`}</Formula>:
      </p>
      <FormulaBlock latex={String.raw`A_R=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}`} important />
      <p className="t-micro">Squaring</p>
      <FormulaBlock latex={String.raw`A_R^2=A_1^2+A_2^2+2A_1A_2\cos\phi`} />

      <h4 id="h-10-4-4-2">4.2 Relation between intensity and amplitude</h4>
      <p>Intensity is proportional to the square of amplitude.</p>
      <FormulaBlock latex={String.raw`I\propto A^2`} important />
      <p className="t-micro">Let</p>
      <FormulaBlock latex={String.raw`I=kA^2`} />
      <p className="t-micro">Then</p>
      <FormulaBlock latex={String.raw`A^2=\frac Ik`} />
      <FormulaBlock latex={String.raw`A=\sqrt{\frac Ik}`} />
      <p>
        Here <Formula>{String.raw`k`}</Formula> is the proportionality constant.
      </p>
      <p>
        The exact numerical coefficient depends on the wave-intensity convention; the essential relation used here is{" "}
        <Formula>{String.raw`I\propto A^2`}</Formula>.
      </p>

      <h4 id="h-10-4-4-3">4.3 Derivation of resultant intensity</h4>
      <PhysicsFigure spec={amplitudeIntensityFlow} />
      <Stepper
        steps={[
          {
            label: "Start with the squared amplitude",
            description: <FormulaBlock latex={String.raw`A_R^2=A_1^2+A_2^2+2A_1A_2\cos\phi`} />,
          },
          {
            label: "Use the intensity relation",
            description: <FormulaBlock latex={String.raw`I=kA^2`} />,
          },
          {
            label: "Replace each squared amplitude",
            description: (
              <>
                <FormulaBlock latex={String.raw`A_R^2=\frac{I_R}{k}`} />
                <FormulaBlock latex={String.raw`A_1^2=\frac{I_1}{k}`} />
                <FormulaBlock latex={String.raw`A_2^2=\frac{I_2}{k}`} />
                <FormulaBlock latex={String.raw`A_1A_2=\frac{\sqrt{I_1I_2}}{k}`} />
              </>
            ),
          },
          {
            label: "Substitute",
            description: (
              <FormulaBlock
                latex={String.raw`\frac{I_R}{k} = \frac{I_1}{k} +\frac{I_2}{k} +\frac{2\sqrt{I_1I_2}}{k}\cos\phi`}
              />
            ),
          },
          {
            label: "Multiply throughout by k",
            description: (
              <>
                <p className="t-micro">General resultant intensity</p>
                <FormulaBlock latex={String.raw`I_R=I_1+I_2+2\sqrt{I_1I_2}\cos\phi`} important />
              </>
            ),
          },
        ]}
      />

      <h3 id="h-10-4-5">5. Constructive vs Destructive Interference</h3>
      <h4 id="h-10-4-5-1">5.1 Conditions and comparison</h4>
      <TableCard
        headers={["Parameter", "Constructive", "Destructive"]}
        rows={[
          { cells: ["Phase relationship", "Same phase", "Opposite phase"] },
          {
            cells: [
              "Phase difference",
              <Formula>{String.raw`\phi=2n\pi`}</Formula>,
              <Formula>{String.raw`\phi=(2n-1)\pi`}</Formula>,
            ],
          },
          {
            cells: [
              "Path difference",
              <Formula>{String.raw`n\lambda`}</Formula>,
              <Formula>{String.raw`\dfrac{(2n-1)\lambda}{2}`}</Formula>,
            ],
          },
          {
            cells: [
              "Resultant amplitude",
              <Formula>{String.raw`A_1+A_2`}</Formula>,
              <Formula>{String.raw`\lvert A_1-A_2\rvert`}</Formula>,
            ],
          },
          { cells: ["Resultant intensity", "Maximum", "Minimum"] },
          { cells: ["Visual effect", "Bright fringe", "Dark fringe"] },
        ]}
        caption={
          <>
            Here <Formula>{String.raw`n=0,1,2,3,\ldots`}</Formula> for the general phase and path conditions.
          </>
        }
      />

      <h4 id="h-10-4-5-2">5.2 Maximum and minimum resultant amplitude</h4>
      <p className="t-micro">General formula</p>
      <FormulaBlock latex={String.raw`A_R^2=A_1^2+A_2^2+2A_1A_2\cos\phi`} />
      <Comparison
        columns={[
          {
            title: "A. Constructive interference — maximum amplitude",
            children: (
              <Stepper
                steps={[
                  {
                    label: "Occurs when",
                    description: <Highlight><Formula>{String.raw`\cos\phi=+1`}</Formula></Highlight>,
                  },
                  {
                    label: "Phase difference",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`\phi=0,2\pi,4\pi,\ldots`} />
                        <FormulaBlock latex={String.raw`\phi=2n\pi`} important />
                      </>
                    ),
                  },
                  {
                    label: "Path difference",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`\Delta x=\frac{\lambda}{2\pi}\times2n\pi`} />
                        <FormulaBlock latex={String.raw`\Delta x=n\lambda`} important />
                      </>
                    ),
                  },
                  {
                    label: "Substitute cos φ = 1",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`A_R^2=A_1^2+A_2^2+2A_1A_2`} />
                        <FormulaBlock latex={String.raw`A_R^2=(A_1+A_2)^2`} />
                        <FormulaBlock latex={String.raw`A_{R,\max}=A_1+A_2`} important />
                      </>
                    ),
                  },
                ]}
              />
            ),
          },
          {
            title: "B. Destructive interference — minimum amplitude",
            children: (
              <Stepper
                steps={[
                  {
                    label: "Occurs when",
                    description: <Highlight><Formula>{String.raw`\cos\phi=-1`}</Formula></Highlight>,
                  },
                  {
                    label: "Phase difference",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`\phi=\pi,3\pi,5\pi,\ldots`} />
                        <FormulaBlock latex={String.raw`\phi=(2n-1)\pi`} important />
                      </>
                    ),
                  },
                  {
                    label: "Path difference",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`\Delta x=\frac{\lambda}{2\pi}(2n-1)\pi`} />
                        <FormulaBlock latex={String.raw`\Delta x=\frac{(2n-1)\lambda}{2}`} important />
                      </>
                    ),
                  },
                  {
                    label: "Substitute cos φ = −1",
                    description: (
                      <>
                        <FormulaBlock latex={String.raw`A_R^2=A_1^2+A_2^2-2A_1A_2`} />
                        <FormulaBlock latex={String.raw`A_R^2=(A_1-A_2)^2`} />
                        <FormulaBlock latex={String.raw`A_{R,\min}=|A_1-A_2|`} important />
                      </>
                    ),
                  },
                ]}
              />
            ),
          },
        ]}
      />
      <Callout type="important" title="Complete cancellation" subjectColor="var(--subject-physics)">
        Complete cancellation occurs only when <Formula>{String.raw`A_1=A_2`}</Formula>.
      </Callout>

      <h4 id="h-10-4-5-3">5.3 Maximum and minimum resultant intensity</h4>
      <p className="t-micro">General formula</p>
      <FormulaBlock latex={String.raw`I_R=I_1+I_2+2\sqrt{I_1I_2}\cos\phi`} />
      <Comparison
        columns={[
          {
            title: "A. Maximum intensity",
            children: (
              <>
                <p>For constructive interference:</p>
                <FormulaBlock latex={String.raw`\cos\phi=+1`} />
                <FormulaBlock latex={String.raw`I_{R,\max}=I_1+I_2+2\sqrt{I_1I_2}`} />
                <FormulaBlock latex={String.raw`I_{R,\max}=(\sqrt{I_1}+\sqrt{I_2})^2`} important />
              </>
            ),
          },
          {
            title: "B. Minimum intensity",
            children: (
              <>
                <p>For destructive interference:</p>
                <FormulaBlock latex={String.raw`\cos\phi=-1`} />
                <FormulaBlock latex={String.raw`I_{R,\min}=I_1+I_2-2\sqrt{I_1I_2}`} />
                <FormulaBlock latex={String.raw`I_{R,\min}=(\sqrt{I_1}-\sqrt{I_2})^2`} important />
              </>
            ),
          },
        ]}
      />
      <p className="t-micro">Special case — identical waves</p>
      <p>
        For two identical waves: <Formula>{String.raw`I_1=I_2=I`}</Formula>.
      </p>
      <Stepper
        steps={[
          {
            label: "Constructive interference",
            description: (
              <>
                <FormulaBlock latex={String.raw`I_{\max}=(\sqrt I+\sqrt I)^2`} />
                <FormulaBlock latex={String.raw`I_{\max}=4I`} important />
              </>
            ),
          },
          {
            label: "Destructive interference",
            description: (
              <>
                <FormulaBlock latex={String.raw`I_{\min}=(\sqrt I-\sqrt I)^2`} />
                <FormulaBlock latex={String.raw`I_{\min}=0`} important />
              </>
            ),
          },
        ]}
      />
      <PhysicsFigure spec={identicalWaveIntensity} />

      <h4 id="h-10-4-5-4">5.4 Quick formula sheet</h4>
      <TableCard
        headers={["Quantity", "Constructive interference", "Destructive interference"]}
        rows={[
          {
            cells: [
              "Phase difference",
              <Formula>{String.raw`\phi=2n\pi`}</Formula>,
              <Formula>{String.raw`\phi=(2n+1)\pi`}</Formula>,
            ],
          },
          {
            cells: [
              "Path difference",
              <Formula>{String.raw`\Delta x=n\lambda`}</Formula>,
              <Formula>{String.raw`\Delta x=\left(n+\frac12\right)\lambda`}</Formula>,
            ],
          },
          {
            cells: [
              "Resultant amplitude",
              <Formula>{String.raw`A_{R,\max}=A_1+A_2`}</Formula>,
              <Formula>{String.raw`A_{R,\min}=|A_1-A_2|`}</Formula>,
            ],
          },
          {
            cells: [
              "Resultant intensity",
              <Formula>{String.raw`I_{R,\max}=(\sqrt{I_1}+\sqrt{I_2})^2`}</Formula>,
              <Formula>{String.raw`I_{R,\min}=(\sqrt{I_1}-\sqrt{I_2})^2`}</Formula>,
            ],
          },
        ]}
      />

      <h3 id="h-10-4-6">6. Practice Questions — Interference</h3>
      <h4 id="h-10-4-6-q1">Q1. Model 2022</h4>
      <Pyq
        exam="Model 2022"
        number={1}
        question="The redistribution of energy due to the superposition of two or more light waves is called ______."
      >
        Interference
      </Pyq>

      <h4 id="h-10-4-6-q2">Q2. Find the resultant amplitude</h4>
      <p>Two similar waves have amplitudes.</p>
      <FormulaBlock latex={String.raw`A_1=3\text{ cm}`} />
      <FormulaBlock latex={String.raw`A_2=4\text{ cm}`} />
      <p className="t-micro">Phase difference</p>
      <FormulaBlock latex={String.raw`\phi=45^\circ`} />
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <FormulaBlock latex={String.raw`A_1=3\text{ cm}`} />
                  <FormulaBlock latex={String.raw`A_2=4\text{ cm}`} />
                  <FormulaBlock latex={String.raw`\phi=45^\circ`} />
                </>
              ),
            },
            {
              label: "Formula",
              description: (
                <FormulaBlock latex={String.raw`A_R=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}`} />
              ),
            },
            {
              label: "Substitution",
              description: (
                <>
                  <FormulaBlock latex={String.raw`A_R^2=3^2+4^2+2(3)(4)\cos45^\circ`} />
                  <FormulaBlock latex={String.raw`=9+16+24\left(\frac1{\sqrt2}\right)`} />
                  <FormulaBlock latex={String.raw`A_R^2=25+\frac{24}{\sqrt2}`} />
                </>
              ),
            },
            {
              label: "Final answer",
              description: <FormulaBlock latex={String.raw`A_R=\sqrt{25+\frac{24}{\sqrt2}}\text{ cm}`} important />,
            },
          ]}
        />
      </Expandable>

      <h4 id="h-10-4-6-q3">Q3. Find resultant intensity</h4>
      <p>
        Two identical waves have intensity <Formula>{String.raw`I`}</Formula> each and phase difference.
      </p>
      <FormulaBlock latex={String.raw`\phi=\frac\pi3=60^\circ`} />
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <FormulaBlock latex={String.raw`I_1=I_2=I`} />
                  <FormulaBlock latex={String.raw`\phi=\frac\pi3=60^\circ`} />
                </>
              ),
            },
            {
              label: "Formula",
              description: (
                <FormulaBlock latex={String.raw`I_R=I_1+I_2+2\sqrt{I_1I_2}\cos\phi`} />
              ),
            },
            {
              label: "Substitution",
              description: (
                <>
                  <FormulaBlock latex={String.raw`I_R=I+I+2I\cos60^\circ`} />
                  <FormulaBlock latex={String.raw`=2I+2I\left(\frac12\right)`} />
                  <p className="t-micro mt-2">
                    The 60° substitution is <Highlight><Formula>{String.raw`\cos60^\circ=\frac12`}</Formula></Highlight>.
                  </p>
                </>
              ),
            },
            {
              label: "Final answer",
              description: (
                <p>
                  <Highlight><Formula>{String.raw`I_R=3I`}</Formula></Highlight>
                </p>
              ),
            },
          ]}
        />
        <Callout type="warning" title="Source correction">
          The handwritten/OCR result resembling <Formula>{String.raw`8I`}</Formula> is incorrect. The correct answer is{" "}
          <Formula>{String.raw`3I`}</Formula>.
        </Callout>
      </Expandable>

      <h3 id="h-10-4-7">7. Young&apos;s Double-Slit Experiment (YDSE)</h3>
      <p>Experimental demonstration of the wave nature of light.</p>

      <h4 id="h-10-4-7-1">7.1 Experimental setup</h4>
      <p className="t-micro">Components</p>
      <ol>
        <li>Light source — sunlight in the supplied setup.</li>
        <li>
          First barrier — single slit <Formula>{String.raw`S`}</Formula>.
        </li>
        <li>
          Second barrier — two slits <Formula>{String.raw`S_1,S_2`}</Formula>, separated by distance{" "}
          <Formula>{String.raw`d`}</Formula>.
        </li>
        <li>
          Observation screen — placed at distance <Formula>{String.raw`D`}</Formula> from the double-slit barrier.
        </li>
      </ol>
      <p>The two slits act as coherent sources, producing overlapping waves.</p>
      <p className="t-micro">Formation of fringes</p>
      <ul>
        <li>
          Waves from <Formula>{String.raw`S_1`}</Formula> and <Formula>{String.raw`S_2`}</Formula> reach the observation
          screen.
        </li>
        <li>Their superposition produces alternating bright and dark fringes.</li>
        <li>Bright fringes are maxima.</li>
        <li>Dark fringes are minima.</li>
      </ul>
      <PhysicsFigure spec={ydseSetup} />

      <h4 id="h-10-4-7-2">7.2 Mathematical conditions</h4>
      <p className="t-micro">A. Central maximum</p>
      <p>At the centre of the screen:</p>
      <FormulaBlock latex={String.raw`\Delta x=0`} />
      <FormulaBlock latex={String.raw`\phi=0`} />
      <p>The waves arrive in the same phase, producing a bright central fringe.</p>

      <PhysicsFigure spec={ydseFringePositions} />
      <Comparison
        columns={[
          {
            title: "B. Bright fringes — maxima",
            children: (
              <>
                <p className="t-micro">Condition</p>
                <FormulaBlock latex={String.raw`\Delta x=n\lambda`} />
                <p className="t-micro">
                  Position of the <Formula>{String.raw`n^\text{th}`}</Formula> bright fringe
                </p>
                <FormulaBlock latex={String.raw`x_n=\frac{n\lambda D}{d}`} important />
                <ul>
                  <li>
                    <Formula>{String.raw`n=0,1,2,3,\ldots`}</Formula>
                  </li>
                  <li>
                    <Formula>{String.raw`\lambda`}</Formula> = Wavelength.
                  </li>
                  <li>
                    <Formula>{String.raw`D`}</Formula> = Distance between double-slit plane and screen.
                  </li>
                  <li>
                    <Formula>{String.raw`d`}</Formula> = Separation between the two slits.
                  </li>
                </ul>
                <TableCard
                  headers={["Fringe", "Position"]}
                  rows={[
                    { cells: ["Central bright", <Formula>{String.raw`0`}</Formula>] },
                    { cells: ["First bright", <Formula>{String.raw`\dfrac{\lambda D}{d}`}</Formula>] },
                    { cells: ["Second bright", <Formula>{String.raw`\dfrac{2\lambda D}{d}`}</Formula>] },
                    { cells: ["Third bright", <Formula>{String.raw`\dfrac{3\lambda D}{d}`}</Formula>] },
                  ]}
                />
              </>
            ),
          },
          {
            title: "C. Dark fringes — minima",
            children: (
              <>
                <p className="t-micro">Condition</p>
                <FormulaBlock latex={String.raw`\Delta x=\frac{(2n-1)\lambda}{2}`} />
                <p className="t-micro">
                  Position of the <Formula>{String.raw`n^\text{th}`}</Formula> dark fringe
                </p>
                <FormulaBlock latex={String.raw`x_n=\frac{(2n-1)\lambda D}{2d}`} important />
                <p>
                  Where <Formula>{String.raw`n=1,2,3,\ldots`}</Formula>
                </p>
              </>
            ),
          },
        ]}
      />

      <p className="t-micro">D. Fringe width</p>
      <p>
        Fringe width is the distance between two consecutive bright fringes or two consecutive dark fringes.
      </p>
      <FormulaBlock latex={String.raw`\beta=\frac{\lambda D}{d}`} important />

      <h4 id="h-10-4-7-3">7.3 Intensity distribution graph</h4>
      <ul>
        <li>Vertical axis → Intensity.</li>
        <li>Horizontal axis → Screen position.</li>
        <li>Bright fringes → Intensity maxima.</li>
        <li>Dark fringes → Intensity minima.</li>
        <li>Fringes are equally spaced.</li>
      </ul>
      <PhysicsFigure spec={ydseIntensityGraph} />

      <h4 id="h-10-4-7-4">7.4 YDSE — practice problems</h4>
      <p className="t-micro">Problem 1 — Calculate fringe width</p>
      <p>
        The distance between slits <Formula>{String.raw`P_1`}</Formula> and <Formula>{String.raw`P_2`}</Formula> is{" "}
        <Formula>{String.raw`1\text{ mm}`}</Formula>.
      </p>
      <p>The screen is <Formula>{String.raw`1\text{ m}`}</Formula> away.</p>
      <p>
        Find the fringe width for light of wavelength <Formula>{String.raw`5\times10^{-7}\text{ m}`}</Formula>.
      </p>
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <FormulaBlock latex={String.raw`d=1\text{ mm}=10^{-3}\text{ m}`} />
                  <FormulaBlock latex={String.raw`D=1\text{ m}`} />
                  <FormulaBlock latex={String.raw`\lambda=5\times10^{-7}\text{ m}`} />
                </>
              ),
            },
            { label: "Formula", description: <FormulaBlock latex={String.raw`\beta=\frac{\lambda D}{d}`} /> },
            {
              label: "Substitution",
              description: <FormulaBlock latex={String.raw`\beta=\frac{5\times10^{-7}\times1}{10^{-3}}`} />,
            },
            {
              label: "Final answer",
              description: <FormulaBlock latex={String.raw`\beta=5\times10^{-4}\text{ m}`} important />,
            },
          ]}
        />
      </Expandable>

      <p className="t-micro">Problem 2 — Calculate wavelength</p>
      <p>
        In a double-slit experiment, slit separation is <Formula>{String.raw`0.03\text{ cm}`}</Formula>.
      </p>
      <p>
        The screen distance is <Formula>{String.raw`1.5\text{ m}`}</Formula>.
      </p>
      <p>
        The distance between the central fringe and fourth bright fringe is <Formula>{String.raw`1\text{ cm}`}</Formula>.
      </p>
      <p>Find the wavelength.</p>
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <p>
                    <Highlight>
                      <Formula>{String.raw`0.03\text{ cm}=3\times10^{-4}\text{ m}`}</Formula>
                    </Highlight>
                  </p>
                  <FormulaBlock latex={String.raw`d=0.03\times10^{-2}\text{ m}=3\times10^{-4}\text{ m}`} />
                  <FormulaBlock latex={String.raw`D=1.5\text{ m}`} />
                  <FormulaBlock latex={String.raw`x_4=1\times10^{-2}\text{ m}`} />
                </>
              ),
            },
            {
              label: "For the fourth bright fringe",
              description: <FormulaBlock latex={String.raw`x_4=\frac{4\lambda D}{d}`} />,
            },
            {
              label: "Rearranging",
              description: <FormulaBlock latex={String.raw`\lambda=\frac{x_4d}{4D}`} />,
            },
            {
              label: "Substitution",
              description: (
                <>
                  <FormulaBlock latex={String.raw`\lambda=\frac{(10^{-2})(3\times10^{-4})}{4(1.5)}`} />
                  <FormulaBlock latex={String.raw`=\frac{3\times10^{-6}}6`} />
                </>
              ),
            },
            {
              label: "Final answer",
              description: (
                <FormulaBlock latex={String.raw`\lambda=5\times10^{-7}\text{ m}=500\text{ nm}`} important />
              ),
            },
          ]}
        />
      </Expandable>

      <h3 id="h-10-4-8">8. Diffraction</h3>
      <h4 id="h-10-4-8-1">8.1 Definition</h4>
      <KeyPoint title="Diffraction">
        The bending and spreading of light waves when they pass through a narrow opening or around an obstacle.
      </KeyPoint>

      <h4 id="h-10-4-8-2">8.2 Single-slit diffraction setup</h4>
      <p className="t-micro">Main components</p>
      <ol>
        <li>Parallel incident light rays.</li>
        <li>
          Narrow single slit of width <Formula>{String.raw`a`}</Formula>.
        </li>
        <li>
          Observation screen at distance <Formula>{String.raw`D`}</Formula>.
        </li>
        <li>Diffraction pattern on the screen.</li>
      </ol>
      <p className="t-micro">Formation of diffraction pattern</p>
      <ul>
        <li>Light passes through the narrow slit.</li>
        <li>The waves spread out after passing through it.</li>
        <li>A broad central bright band is formed.</li>
        <li>Alternating dark and secondary bright bands appear on either side.</li>
        <li>Secondary bright bands have lower intensity than the central maximum.</li>
      </ul>
      <PhysicsFigure spec={singleSlitDiffractionSetup} />

      <h4 id="h-10-4-8-3">8.3 Fringe conditions and formulas</h4>
      <p className="t-micro">A. Dark fringes — minima</p>
      <p className="t-micro">Condition</p>
      <FormulaBlock latex={String.raw`a\sin\theta=n\lambda`} />
      <p className="t-micro">For small angles</p>
      <FormulaBlock latex={String.raw`\sin\theta\approx\tan\theta\approx\frac yD`} />
      <p className="t-micro">Therefore</p>
      <FormulaBlock latex={String.raw`y_n=\frac{n\lambda D}{a}`} important />
      <ul>
        <li>
          <Formula>{String.raw`a`}</Formula> = Slit width.
        </li>
        <li>
          <Formula>{String.raw`D`}</Formula> = Distance between slit and screen.
        </li>
        <li>
          <Formula>{String.raw`n=1,2,3,\ldots`}</Formula>
        </li>
      </ul>
      <p className="t-micro">First minimum</p>
      <FormulaBlock latex={String.raw`y_1=\frac{\lambda D}{a}`} important />

      <p className="t-micro">B. Bright fringes — secondary maxima</p>
      <p className="t-micro">Approximate position</p>
      <FormulaBlock latex={String.raw`y_n\approx\frac{(2n+1)\lambda D}{2a}`} important />
      <p>
        Where <Formula>{String.raw`n=1,2,3,\ldots`}</Formula>
      </p>
      <p>These are approximate secondary-maximum positions, not exact solutions.</p>

      <p className="t-micro">Central maximum width</p>
      <p>The first minima occur on either side of the central maximum.</p>
      <FormulaBlock latex={String.raw`y_1=\frac{\lambda D}{a}`} />
      <p className="t-micro">Hence, central maximum width</p>
      <FormulaBlock latex={String.raw`W=\frac{2\lambda D}{a}`} important />
      <PhysicsFigure spec={diffractionScreenWidths} />

      <h4 id="h-10-4-8-4">8.4 Intensity distribution</h4>
      <ul>
        <li>Central maximum → Tallest and widest.</li>
        <li>Secondary maxima → Lower intensity.</li>
        <li>Minima → Zero intensity.</li>
        <li>Pattern → Symmetrical about the centre.</li>
      </ul>
      <PhysicsFigure spec={diffractionIntensityGraph} />

      <h4 id="h-10-4-8-5">8.5 Interference vs Diffraction</h4>
      <TableCard
        headers={["Interference", "Diffraction"]}
        rows={[
          {
            cells: [
              "Produced by superposition of waves from coherent sources",
              "Produced by superposition of wavelets from different parts of the same wavefront",
            ],
          },
          {
            cells: [
              "Fringes have equal width in the ideal YDSE pattern",
              "Fringes have unequal widths",
            ],
          },
          {
            cells: [
              "Bright fringes are equally spaced",
              "Central maximum is wider than secondary maxima",
            ],
          },
          {
            cells: [
              "Bright fringes can have equal intensity for equal-amplitude sources",
              "Secondary maxima have decreasing intensity",
            ],
          },
        ]}
      />
      <PhysicsFigure spec={interferenceVsDiffractionGraphs} />

      <h4 id="h-10-4-8-6">8.6 Diffraction — practice questions</h4>
      <div className="t-micro">
        Q1. A plane wavefront is incident on a single slit. Discuss the diffraction pattern formed by the slit.
        Represent the variation of intensity graphically.
      </div>
      <Expandable title="Show worked answer" variant="example" subjectColor="var(--subject-physics)">
        <p className="t-micro">Answer points</p>
        <ol>
          <li>Light passes through the narrow slit.</li>
          <li>Waves spread out after passing through it.</li>
          <li>A broad central bright maximum is formed.</li>
          <li>Weaker secondary bright maxima and dark minima appear on both sides.</li>
          <li>The intensity graph has a tall central peak and smaller secondary peaks.</li>
        </ol>
        <PhysicsFigure spec={singleSlitDiffractionSetup} />
        <PhysicsFigure spec={diffractionIntensityGraph} />
      </Expandable>

      <p className="t-micro">Q2. Find the width of a slit</p>
      <p>
        A parallel beam of wavelength <Formula>{String.raw`500\text{ nm}`}</Formula> falls on a narrow slit.
      </p>
      <p>
        The diffraction pattern is observed on a screen <Formula>{String.raw`1\text{ cm}`}</Formula> away.
      </p>
      <p>
        The first minimum is <Formula>{String.raw`2.5\text{ mm}`}</Formula> from the centre.
      </p>
      <p>Find the slit width.</p>
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <FormulaBlock latex={String.raw`\lambda=500\text{ nm}=5\times10^{-7}\text{ m}`} />
                  <FormulaBlock latex={String.raw`D=1\text{ cm}=10^{-2}\text{ m}`} />
                  <FormulaBlock latex={String.raw`y_1=2.5\text{ mm}=2.5\times10^{-3}\text{ m}`} />
                </>
              ),
            },
            {
              label: "For the first minimum",
              description: <FormulaBlock latex={String.raw`y_1=\frac{\lambda D}{a}`} />,
            },
            {
              label: "Rearranging",
              description: <FormulaBlock latex={String.raw`a=\frac{\lambda D}{y_1}`} />,
            },
            {
              label: "Substitution",
              description: <FormulaBlock latex={String.raw`a=\frac{5\times10^{-7}\times10^{-2}}{2.5\times10^{-3}}`} />,
            },
            {
              label: "Final answer",
              description: (
                <>
                  <FormulaBlock latex={String.raw`a=2\times10^{-6}\text{ m}`} important />
                  <p>
                    Slit width = <Formula>{String.raw`2\,\mu\text{m}`}</Formula>.
                  </p>
                </>
              ),
            },
          ]}
        />
      </Expandable>

      <p className="t-micro">Q3. Calculate the wavelength</p>
      <p>
        In a single-slit diffraction experiment, the first minimum for wavelength{" "}
        <Formula>{String.raw`\lambda_1=660\text{ nm}`}</Formula> coincides with the first secondary maximum for
        wavelength <Formula>{String.raw`\lambda_2`}</Formula>. Find <Formula>{String.raw`\lambda_2`}</Formula>.
      </p>
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Using the supplied approximate secondary-maximum formula",
              description: <p className="t-micro">First minimum and first secondary maximum coincide.</p>,
            },
            {
              label: "First minimum",
              description: <FormulaBlock latex={String.raw`y_1=\frac{\lambda_1D}{a}`} />,
            },
            {
              label: "First secondary maximum",
              description: <FormulaBlock latex={String.raw`y_2\approx\frac{3\lambda_2D}{2a}`} />,
            },
            {
              label: "Since they coincide",
              description: <FormulaBlock latex={String.raw`\frac{\lambda_1D}{a}=\frac{3\lambda_2D}{2a}`} />,
            },
            {
              label: "Cancelling common terms",
              description: (
                <>
                  <FormulaBlock latex={String.raw`\lambda_1=\frac{3\lambda_2}{2}`} />
                  <FormulaBlock latex={String.raw`\lambda_2=\frac{2\lambda_1}{3}`} />
                </>
              ),
            },
            {
              label: "Final answer",
              description: (
                <>
                  <FormulaBlock latex={String.raw`=\frac{2\times660}{3}`} />
                  <FormulaBlock latex={String.raw`\lambda_2=440\text{ nm}`} important />
                </>
              ),
            },
          ]}
        />
      </Expandable>

      <CollapsibleRevision
        header={<h3 id="h-10-4-final-revision-sheet">Final Revision Sheet</h3>}
        label="final revision sheet"
      >
        <TableCard
          title="1. Important definitions"
          headers={["Concept", "Key meaning"]}
          rows={[
            { cells: ["Superposition", "Resultant displacement = vector sum of individual displacements"] },
            { cells: ["Interference", "Redistribution of energy due to superposition"] },
            { cells: ["Coherent sources", "Sources with constant phase difference"] },
            { cells: ["Incoherent sources", "Sources with randomly varying phase difference"] },
            { cells: ["Constructive interference", "Waves reinforce each other"] },
            { cells: ["Destructive interference", "Waves oppose each other"] },
            {
              cells: ["Diffraction", "Bending and spreading of light through openings or around obstacles"],
            },
          ]}
        />
        <TableCard
          title="2. Interference formulas"
          headers={["Quantity", "Formula"]}
          rows={[
            {
              cells: [
                "Phase difference",
                <Formula>{String.raw`\Delta\phi=\dfrac{2\pi}{\lambda}\Delta x`}</Formula>,
              ],
            },
            {
              cells: [
                "Path difference",
                <Formula>{String.raw`\Delta x=\dfrac{\lambda}{2\pi}\Delta\phi`}</Formula>,
              ],
            },
            {
              cells: [
                "Resultant amplitude",
                <Formula>{String.raw`A_R=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}`}</Formula>,
              ],
            },
            {
              cells: [
                "Resultant intensity",
                <Formula>{String.raw`I_R=I_1+I_2+2\sqrt{I_1I_2}\cos\phi`}</Formula>,
              ],
            },
            { cells: ["Maximum amplitude", <Formula>{String.raw`A_1+A_2`}</Formula>] },
            { cells: ["Minimum amplitude", <Formula>{String.raw`|A_1-A_2|`}</Formula>] },
          ]}
        />
        <TableCard
          title="3. Young's double-slit experiment"
          headers={["Quantity", "Formula"]}
          rows={[
            { cells: ["Bright fringe", <Formula>{String.raw`x_n=\dfrac{n\lambda D}{d}`}</Formula>] },
            {
              cells: ["Dark fringe", <Formula>{String.raw`x_n=\dfrac{(2n-1)\lambda D}{2d}`}</Formula>],
            },
            { cells: ["Fringe width", <Formula>{String.raw`\beta=\dfrac{\lambda D}{d}`}</Formula>] },
          ]}
        />
        <TableCard
          title="4. Single-slit diffraction"
          headers={["Quantity", "Formula"]}
          rows={[
            { cells: ["Dark fringe", <Formula>{String.raw`y_n=\dfrac{n\lambda D}{a}`}</Formula>] },
            { cells: ["First minimum", <Formula>{String.raw`y_1=\dfrac{\lambda D}{a}`}</Formula>] },
            {
              cells: [
                "Approx. secondary maximum",
                <Formula>{String.raw`y_n\approx\dfrac{(2n+1)\lambda D}{2a}`}</Formula>,
              ],
            },
            {
              cells: ["Central maximum width", <Formula>{String.raw`W=\dfrac{2\lambda D}{a}`}</Formula>],
            },
          ]}
        />
      </CollapsibleRevision>

      <h2 id="h-10-5">10.5 Interference of Light Waves and Young&apos;s Experiment</h2>
      <p>
        If two sodium lamps illuminate two pinholes, no interference fringes are seen. The light wave emitted from an
        ordinary source undergoes abrupt phase changes in times of the order of{" "}
        <Formula>{String.raw`10^{-10}\ \text{s}`}</Formula>, so waves from two independent sources have no fixed phase
        relationship and are incoherent — the intensities on the screen simply add.
      </p>
      <p>
        Thomas Young used an ingenious technique to &ldquo;lock&rdquo; the phases of the waves emanating from S₁ and S₂.
      </p>
      <p>
        He made two pinholes S₁ and S₂, very close to each other, on an opaque screen. These were illuminated by another
        pinhole that was in turn lit by a bright source.
      </p>
      <Callout type="important" title="Why S₁ and S₂ are coherent">
        S₁ and S₂ behave like two coherent sources because light waves coming out of S₁ and S₂ are derived from the same
        original source, and any abrupt phase change in S will manifest in exactly similar phase changes in the light
        coming out from S₁ and from S₂. Thus the two sources are locked in phase.
      </Callout>
      <DoubleSlitGeometry />
      <p>
        The spherical waves from S₁ and S₂ overlap on the screen GG′ and produce interference fringes. To find where the
        maxima and minima fall, we need the path difference at a point P.
      </p>
      <Stepper
        steps={[
          {
            label: "Set up the distances",
            description: (
              <>
                Let d be the separation of the slits, D the distance from the slit plane to the screen, and x the distance
                of P from the centre C. We assume <Formula>{String.raw`D\gg d`}</Formula>, so the rays from S₁ and S₂ to
                P are very nearly parallel.
              </>
            ),
          },
          {
            label: "Measure the extra path",
            description: (
              <>
                Drop a perpendicular from S₁ on to the ray S₂P. The extra distance travelled by the wave from S₂ is{" "}
                <Formula>{String.raw`d\sin\theta`}</Formula>.
              </>
            ),
          },
          {
            label: "Use the small-angle approximation",
            description: (
              <>
                For small θ, <Formula>{String.raw`\sin\theta\approx\tan\theta=\frac{x}{D}`}</Formula>.
              </>
            ),
          },
          {
            label: "Write the path difference",
            description: (
              <>
                <Formula>{String.raw`S_2P-S_1P\approx\frac{xd}{D}`}</Formula> — this single expression decides whether P
                is bright or dark.
              </>
            ),
          },
        ]}
      />
      <FormulaBlock latex={String.raw`S_2P-S_1P\approx d\sin\theta\approx\frac{xd}{D}`} label="Path difference at P" />
      <p>Constructive interference — a bright region — occurs when this path difference is a whole number of wavelengths.</p>
      <FormulaBlock
        latex={String.raw`\frac{xd}{D}=n\lambda\ \ \Longrightarrow\ \ x_n=n\frac{\lambda D}{d},\qquad n=0,\pm1,\pm2,\dots`}
        label="Positions of bright fringes"
        tag="Eq. (10.13)"
        important
      />
      <p>Destructive interference — a dark region — occurs when it is a half-odd number of wavelengths.</p>
      <FormulaBlock
        latex={String.raw`\frac{xd}{D}=\left(n+\tfrac{1}{2}\right)\lambda\ \ \Longrightarrow\ \ x_n=\left(n+\tfrac{1}{2}\right)\frac{\lambda D}{d},\qquad n=0,\pm1,\pm2,\dots`}
        label="Positions of dark fringes"
        tag="Eq. (10.14)"
        important
      />
      <p>
        Thus dark and bright bands — <strong>fringes</strong> — appear on the screen, and Eqs. (10.13) and (10.14) show
        that the dark and bright fringes are equally spaced.
      </p>

      <h3 id="h-10-5-1">10.5.1 Fringe Width</h3>
      <p>
        The spacing between two consecutive bright fringes follows at once from Eq. (10.13): subtract the position of the
        n-th fringe from that of the (n+1)-th.
      </p>
      <Stepper
        steps={[
          {
            label: "Write two consecutive bright fringes",
            description: (
              <>
                <Formula>{String.raw`x_{n+1}=\left(n+1\right)\frac{\lambda D}{d}`}</Formula> and{" "}
                <Formula>{String.raw`x_n=n\frac{\lambda D}{d}`}</Formula>.
              </>
            ),
          },
          {
            label: "Subtract",
            description: (
              <>
                <Formula>{String.raw`x_{n+1}-x_n=\frac{\lambda D}{d}`}</Formula> — the n cancels completely.
              </>
            ),
          },
          {
            label: "Repeat for the dark fringes",
            description: (
              <>
                Using Eq. (10.14) gives the same difference{" "}
                <Formula>{String.raw`\frac{\lambda D}{d}`}</Formula>, so bright and dark fringes are equally spaced.
              </>
            ),
          },
        ]}
      />
      <FormulaBlock latex={String.raw`\beta=\frac{\lambda D}{d}`} label="Fringe width — identical for bright and dark fringes" important />
      <Highlight color="yellow">
        Neighbouring bright fringes are separated by the same distance β = λD/d, and the dark fringes sit exactly half-way
        between them — the pattern is a set of equally spaced, equally bright bands.
      </Highlight>
      <FringePattern />
      <ul>
        <li>β increases with wavelength: red fringes are wider than blue fringes.</li>
        <li>β increases with the slit-to-screen distance D.</li>
        <li>β decreases as the slit separation d is increased.</li>
        <li>Changing the brightness of the source changes how bright the fringes are, not how far apart they are.</li>
      </ul>
      <MistakeCard
        mistake="Thinking a brighter source spreads the fringes farther apart."
        correction="The fringe width is β = λD/d — it contains λ, D and d only. A brighter source raises the intensity of every fringe (I = 4I₀ at each maximum) but leaves the spacing unchanged."
        example="Doubling the source intensity doubles I₀ everywhere; the maxima stay at x = 0, ±λD/d, ±2λD/d …"
      />
      <KeyPoint title="Young's experiment measures a wavelength">
        β, D and d are all measurable, so <Formula>{String.raw`\lambda=\beta d/D`}</Formula> gives the wavelength of the
        light. In the classic demonstration d = 0.025 mm, D = 5 cm and{" "}
        <Formula>{String.raw`\lambda=5\times10^{-7}\ \text{m}`}</Formula> — a fringe width of only about a millimetre,
        which is why the slits must be very close together.
      </KeyPoint>
      <h2 id="h-10-6">10.6 Diffraction</h2>
      <p>
        Look closely at the shadow cast by an opaque object: close to the region of geometrical shadow there are alternate
        dark and bright regions, just as in interference. This happens due to the phenomenon of{" "}
        <strong>diffraction</strong>.
      </p>
      <ul>
        <li>Diffraction is a general characteristic exhibited by all types of waves — sound waves, light waves, water waves or matter waves.</li>
        <li>Because the wavelength of light is much smaller than the dimensions of most obstacles, we do not encounter diffraction effects of light in everyday observations.</li>
        <li>The finite resolution of our eye, and of optical instruments such as telescopes or microscopes, is limited by diffraction.</li>
        <li>The colours seen when a CD is viewed are due to diffraction effects.</li>
      </ul>
      <Highlight color="blue">
        Diffraction phenomena define the limits of ray optics: no optical instrument can resolve detail much finer than
        the wavelength of the light it uses.
      </Highlight>

      <h3 id="h-10-6-1">10.6.1 The Single Slit</h3>
      <p>
        In the discussion of Young&apos;s experiment we stated that a single narrow slit acts as a new source from which
        light spreads out. Even before Young, early experimenters — including Newton — had noticed that light spreads out
        from narrow holes and slits: it seems to turn around corners and enter regions where we would expect a shadow.
      </p>
      <p>
        When the double slit is replaced by a single narrow slit, illuminated by a monochromatic source, a broad pattern
        with a central bright region is seen. On both sides there are alternate dark and bright regions, the intensity
        becoming weaker away from the centre.
      </p>
      <SingleSlitGeometry />
      <ul>
        <li>A parallel beam falls normally on the slit LN of width a; M is the midpoint of the slit.</li>
        <li>A straight line through M perpendicular to the slit plane meets the screen at C.</li>
        <li>Straight lines joining the point P on the screen to the different points L, M, N can be treated as parallel, making an angle θ with the normal MC.</li>
        <li>The slit is divided into much smaller parts, and their contributions at P are added with the proper phase differences.</li>
        <li>Different parts of the wavefront at the slit are treated as secondary sources; because the incoming wavefront is parallel to the plane of the slit, these sources are in phase.</li>
      </ul>
      <Callout type="important" title="Single-slit diffraction pattern">
        The intensity has a central maximum at <Formula>{String.raw`\theta=0`}</Formula> and other secondary maxima at{" "}
        <Formula>{String.raw`\theta\simeq\left(n+\tfrac{1}{2}\right)\lambda/a`}</Formula>, which go on becoming weaker and
        weaker with increasing n. The minima, of zero intensity, are at{" "}
        <Formula>{String.raw`\theta\simeq n\lambda/a`}</Formula>, <Formula>{String.raw`n=\pm1,\pm2,\pm3,\dots`}</Formula>
      </Callout>
      <FormulaBlock latex={String.raw`a\sin\theta=n\lambda\ \ \Longrightarrow\ \ \theta\simeq\frac{n\lambda}{a}`} label="Minima (zero intensity)" important />
      <FormulaBlock latex={String.raw`\theta\simeq\left(n+\tfrac{1}{2}\right)\frac{\lambda}{a}`} label="Secondary maxima (weaker as n grows)" />
      <TableCard
        title="Where the pattern falls"
        headers={["Angle", "What is seen"]}
        rows={[
          { cells: ["θ = 0", "central maximum — the brightest part of the pattern"] },
          { cells: ["θ ≈ ± λ/a", "first minimum (zero intensity)"] },
          { cells: ["θ ≈ ± 1.5 λ/a", "first secondary maximum — much weaker than the centre"] },
          { cells: ["θ ≈ ± 2 λ/a", "second minimum"] },
          { cells: ["θ ≈ ± 2.5 λ/a", "second secondary maximum — weaker still"] },
        ]}
        caption="The secondary maxima lie roughly half-way between the minima and fade rapidly with increasing n."
      />
      <SingleSlitIntensity />
      <Callout type="note" title="Feynman on interference and diffraction">
        <p>
          &ldquo;No one has ever been able to define the difference between interference and diffraction satisfactorily.
          It is just a question of usage, and there is no specific, important physical difference between them. The best
          we can do is, roughly speaking, to say that when there are only a few sources, say two interfering sources, then
          the result is usually called interference, but if there is a large number of them, it seems that the word
          diffraction is more often used.&rdquo;
        </p>
      </Callout>
      <p>
        In the double-slit experiment the pattern on the screen is actually a superposition of single-slit diffraction
        from each slit or hole and the double-slit interference pattern.
      </p>
      <Comparison
        columns={[
          {
            title: "Interference (two sources)",
            children: (
              <ul>
                <li>Result of superposing waves from a few (here two) coherent sources.</li>
                <li>All the bright fringes have the same intensity, 4I₀.</li>
                <li>Fringes of equal width on both sides of the centre.</li>
                <li>The minima are perfectly dark.</li>
              </ul>
            ),
          },
          {
            title: "Diffraction (one slit, many sources)",
            children: (
              <ul>
                <li>Result of superposing the infinite number of secondary wavelets from one wavefront.</li>
                <li>The central maximum is the brightest; each secondary maximum is weaker than the one before.</li>
                <li>The central maximum is twice as wide as the others.</li>
                <li>Minima are at θ ≈ nλ/a; the pattern is produced even by a single narrow slit.</li>
              </ul>
            ),
          },
        ]}
      />

      <h3 id="h-10-6-2">10.6.2 Width of the Central Maximum</h3>
      <p>
        The whole pattern is extremely narrow because λ is small, so the small-angle approximation can be used throughout.
      </p>
      <Stepper
        steps={[
          {
            label: "Locate a point on the screen",
            description: (
              <>
                If D is the slit-to-screen distance, a point at angle θ is at a distance{" "}
                <Formula>{String.raw`y=D\tan\theta`}</Formula> from the centre C.
              </>
            ),
          },
          {
            label: "Small angles",
            description: (
              <>
                <Formula>{String.raw`\tan\theta\approx\theta`}</Formula>, so{" "}
                <Formula>{String.raw`y\approx D\theta`}</Formula>.
              </>
            ),
          },
          {
            label: "First minimum",
            description: (
              <>
                The first dark point on either side is at <Formula>{String.raw`\theta=\lambda/a`}</Formula>, i.e. at{" "}
                <Formula>{String.raw`y=\frac{\lambda D}{a}`}</Formula> from C.
              </>
            ),
          },
          {
            label: "Double it",
            description: (
              <>
                The central maximum is symmetrically placed, so its full width is twice this distance.
              </>
            ),
          },
        ]}
      />
      <FormulaBlock latex={String.raw`w=2\,\frac{\lambda D}{a}`} label="Width of the central maximum" important />
      <ul>
        <li>The width is proportional to the wavelength — red light gives a wider central maximum than blue.</li>
        <li>The width is proportional to D, the distance to the screen.</li>
        <li>The width is inversely proportional to the slit width a: a narrower slit produces a broader spread of light.</li>
      </ul>
      <MistakeCard
        mistake="Using θ = (n + ½)λ/a to locate the first dark fringe of a single slit."
        correction="For a single slit the minima are at a sinθ = nλ, i.e. θ ≈ nλ/a — the half-odd multiples locate the weak secondary maxima, not the minima."
        example="Slit 0.2 mm wide, λ = 600 nm: first minimum at sinθ = 3 × 10⁻³, θ ≈ 0.17° — a fraction of a degree."
      />
      <p>
        In interference and diffraction, light energy is redistributed. If it reduces in one region, producing a dark
        fringe, it increases in another region, producing a bright fringe.
      </p>
      <Highlight color="green">
        There is no gain or loss of energy in interference or diffraction — only a redistribution of it, which is
        consistent with the principle of conservation of energy.
      </Highlight>

      <h3 id="h-10-6-3">10.6.3 Seeing the Single Slit Diffraction Pattern</h3>
      <p>It is surprisingly easy to see the single-slit diffraction pattern for oneself. The equipment needed can be found in most homes.</p>
      <ul>
        <li>Take two razor blades and one clear glass electric bulb, preferably with a straight filament.</li>
        <li>Hold the two blades so that the edges are parallel, with a narrow slit in between — easily done with the thumb and forefingers.</li>
        <li>Keep the slit parallel to the filament, right in front of the eye, and wear spectacles if you normally do.</li>
        <li>With a slight adjustment of the width of the slit and the parallelism of the edges, the bright and dark bands appear.</li>
        <li>The position of every band except the central one depends on wavelength, so the bands show some colours.</li>
        <li>A red or blue filter makes the fringes clearer; with both filters available, the wider fringes for red compared to blue can be seen.</li>
        <li>In this experiment the filament plays the role of the first slit S, and the lens of the eye focusses the pattern on the retina.</li>
      </ul>
      <Callout type="note" title="A home-made double slit">
        With some effort a double slit can be cut in aluminium foil with a blade, and the bulb filament viewed through it to
        repeat Young&apos;s experiment. A bright source for daytime is the reflection of the Sun in a shiny convex surface,
        such as a cycle bell. Do not use direct sunlight — it can damage the eye, and it gives no fringes anyway, because
        the Sun subtends an angle of about (1/2)°.
      </Callout>

      <h2 id="h-10-7">10.7 Polarisation</h2>

      <h3 id="h-10-7-1">1. Polarisation of Light</h3>
      <h4 id="h-10-7-1-1">Plane-polarised light</h4>
      <FactCard
        icon="∥"
        title="Plane-polarised light"
        definition="Light whose vibrations are restricted to a single plane perpendicular to the direction of propagation."
      />

      <h4 id="h-10-7-1-2">Nature of light</h4>
      <ul>
        <li>Electromagnetic waves are <strong>transverse waves</strong>.</li>
        <li>Light is a transverse wave.</li>
        <li>Transverse waves exhibit <strong>polarisation</strong>.</li>
      </ul>
      <Callout type="important" title="Key concept" subjectColor="var(--subject-physics)">
        <ul>
          <li><strong>Transverse wave</strong> → Can be polarised.</li>
          <li>Polarisation demonstrates the transverse nature of light.</li>
        </ul>
      </Callout>
      <PhysicsFigure spec={unpolarisedVsPolarised} />

      <h3 id="h-10-7-2">2. Polaroids</h3>
      <p><strong>Polaroids</strong> are devices used as polarisers.</p>
      <ul>
        <li>They allow vibrations in a particular direction to pass.</li>
        <li>They absorb unwanted planes of vibration.</li>
        <li>The emerging light becomes plane-polarised.</li>
      </ul>
      <PhysicsFigure spec={polaroidTransmission} />

      <h4 id="h-10-7-2-1">Uses of Polaroids</h4>
      <PhysicsFigure spec={polaroidUses} />
      <p>
        Polaroids control intensity in sunglasses and windowpanes, cut glare in photographic cameras, and give each eye
        a differently polarised image in 3D cinema.
      </p>

      <h3 id="h-10-7-3">3. Intensity of Light After Passing Through Polaroids</h3>
      <PhysicsFigure spec={polaroidRotationExperiment} />
      <h4 id="h-10-7-3-1">3.1 Unpolarised light through the first polaroid</h4>
      <p>
        When unpolarised light of intensity <Formula>{String.raw`I_0`}</Formula> passes through an ideal first polaroid:
      </p>
      <FormulaBlock latex={String.raw`I_1=\frac{I_0}{2}`} important />
      <p>The emerging light is plane-polarised.</p>

      <h4 id="h-10-7-3-2">3.2 Malus' Law</h4>
      <Callout type="important" title="Statement" subjectColor="var(--subject-physics)">
        The intensity of plane-polarised light transmitted through an analyser is proportional to the square of the cosine
        of the angle between the transmission axes of the polariser and analyser.
      </Callout>
      <FormulaCard label="MALUS' LAW" subjectColor="var(--subject-physics)">
        <FormulaBlock latex={String.raw`I=I_0\cos^2\theta`} important />
      </FormulaCard>
      <p className="t-micro">Where</p>
      <ul>
        <li><Formula>{String.raw`I_0`}</Formula> = Intensity of light incident on the analyser.</li>
        <li><Formula>{String.raw`I`}</Formula> = Transmitted intensity.</li>
        <li><Formula>{String.raw`\theta`}</Formula> = Angle between the transmission axes.</li>
      </ul>

      <p className="t-micro">Special cases</p>
      <PhysicsFigure spec={malusLawAxes} />
      <Comparison
        columns={[
          {
            title: "Case 1 — Parallel axes",
            children: (
              <>
                <FormulaBlock latex={String.raw`\theta=0^\circ`} />
                <FormulaBlock latex={String.raw`I=I_0\cos^2 0^\circ`} />
                <FormulaBlock latex={String.raw`I=I_0`} important />
                <p>Maximum transmission.</p>
              </>
            ),
          },
          {
            title: "Case 2 — Crossed axes",
            children: (
              <>
                <FormulaBlock latex={String.raw`\theta=90^\circ`} />
                <FormulaBlock latex={String.raw`I=I_0\cos^2 90^\circ`} />
                <FormulaBlock latex={String.raw`I=0`} important />
                <p>No light is transmitted through an ideal analyser.</p>
              </>
            ),
          },
          {
            title: "Case 3 — Axes at 60°",
            children: (
              <>
                <FormulaBlock latex={String.raw`\theta=60^\circ`} />
                <FormulaBlock latex={String.raw`I=I_0\cos^2 60^\circ`} />
                <FormulaBlock latex={String.raw`=I_0\left(\frac12\right)^2`} />
                <FormulaBlock latex={String.raw`I=\frac{I_0}{4}`} important />
              </>
            ),
          },
        ]}
      />

      <h3 id="h-10-7-4">4. Practice Problem — Two Successive Polaroids</h3>
      <p>
        <strong>Question:</strong> Unpolarised light of intensity <Formula>{String.raw`I_0`}</Formula> passes through two
        successive polaroids <Formula>{String.raw`P_1`}</Formula> and <Formula>{String.raw`P_2`}</Formula>.
      </p>
      <p>
        The angle between their transmission axes is <Formula>{String.raw`30^\circ`}</Formula>.
      </p>
      <p>
        Find the ratio of incident intensity to the intensity emerging from <Formula>{String.raw`P_2`}</Formula>.
      </p>
      <PhysicsFigure spec={twoPolaroidSystem} />
      <Expandable title="Show worked solution" variant="example" subjectColor="var(--subject-physics)">
        <Stepper
          steps={[
            {
              label: "Given",
              description: (
                <>
                  <FormulaBlock latex={String.raw`\theta=30^\circ`} />
                  <FormulaBlock latex={String.raw`I_{\text{incident}}=I_0`} />
                </>
              ),
            },
            {
              label: "Step 1 — Intensity after first polaroid",
              description: (
                <>
                  <p>For unpolarised light:</p>
                  <FormulaBlock latex={String.raw`I_1=\frac{I_0}{2}`} important />
                </>
              ),
            },
            {
              label: "Step 2 — Intensity after second polaroid",
              description: (
                <>
                  <p>Using Malus' law:</p>
                  <FormulaBlock latex={String.raw`I_2=I_1\cos^2 30^\circ`} />
                  <p className="t-micro mt-2">Substitute:</p>
                  <FormulaBlock latex={String.raw`I_2=\frac{I_0}{2}\times\frac34`} />
                  <FormulaBlock latex={String.raw`I_2=\frac{3I_0}{8}`} important />
                </>
              ),
            },
            {
              label: "Step 3 — Required ratio",
              description: (
                <>
                  <FormulaBlock
                    latex={String.raw`\frac{I_{\text{incident}}}{I_2} = \frac{I_0}{\frac{3I_0}{8}}`}
                  />
                  <FormulaBlock latex={String.raw`=\frac{8I_0}{3I_0}`} />
                  <p className="t-micro mt-2">Final answer</p>
                  <p>
                    <Highlight>
                      <Formula>{String.raw`I_{\text{incident}}:I_2=8:3`}</Formula>
                    </Highlight>
                  </p>
                </>
              ),
            },
          ]}
        />
      </Expandable>

      <CollapsibleRevision
        header={<h3 id="h-10-7-final-revision-sheet">Final Revision Sheet</h3>}
        label="final revision sheet"
      >
        <TableCard
          headers={["Concept", "Important point / formula"]}
          rows={[
            { cells: ["Nature of light", "Transverse electromagnetic wave"] },
            { cells: ["Polarisation", "Restriction of vibrations to one plane"] },
            { cells: ["Polaroid", "Allows a particular vibration direction"] },
            {
              cells: [
                "After first polaroid",
                <Formula>{String.raw`I_1=I_0/2`}</Formula>,
              ],
            },
            {
              cells: [
                "Malus' law",
                <Formula>{String.raw`I=I_0\cos^2\theta`}</Formula>,
              ],
            },
            {
              cells: [
                "Parallel axes",
                <Formula>{String.raw`I=I_0`}</Formula>,
              ],
            },
            {
              cells: [
                "Perpendicular axes",
                <Formula>{String.raw`I=0`}</Formula>,
              ],
            },
            {
              cells: [
                <>At <Formula>{String.raw`60^\circ`}</Formula></>,
                <Formula>{String.raw`I=I_0/4`}</Formula>,
              ],
            },
          ]}
        />
      </CollapsibleRevision>

      <CollapsibleRevision
        className="my-6 rounded-xl border border-border bg-card"
        contentClassName="p-4"
        label="Key Equations — Revision Board"
        header={
          <div className="border-b border-border bg-muted/25 px-4 py-3 pr-12">
            <h2 id="h-10-equations" className="m-0! border-0! p-0! text-base! font-semibold! tracking-tight!">
              Key Equations — Revision Board
            </h2>
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 [&>div]:my-0">
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Refraction (Huygens)</p>
          <FormulaBlock latex={String.raw`\frac{\sin i}{\sin r}=\frac{v_1}{v_2},\qquad n_1\sin i=n_2\sin r`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Speed, wavelength, index</p>
          <FormulaBlock latex={String.raw`n=\frac{c}{v},\qquad \frac{\lambda_1}{\lambda_2}=\frac{v_1}{v_2}`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Critical angle</p>
          <FormulaBlock latex={String.raw`\sin i_c=\frac{n_2}{n_1}`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Two-source intensity</p>
          <FormulaBlock latex={String.raw`I=4I_0\cos^2\left(\frac{\phi}{2}\right),\qquad \Delta\phi=\frac{2\pi}{\lambda}\Delta x`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Interference conditions</p>
          <FormulaBlock latex={String.raw`\Delta x=n\lambda\ \text{(bright)},\qquad \Delta x=\left(n+\tfrac{1}{2}\right)\lambda\ \text{(dark)}`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Young&apos;s fringes</p>
          <FormulaBlock latex={String.raw`x_n=n\frac{\lambda D}{d},\qquad \beta=\frac{\lambda D}{d}`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Single-slit diffraction</p>
          <FormulaBlock latex={String.raw`a\sin\theta=n\lambda\ \text{(minima)},\qquad w=\frac{2\lambda D}{a}`} important />
        </FormulaCard>
        <FormulaCard>
          <p className="text-[0.75rem] font-medium text-muted-foreground">Polarisation (Malus&apos; law)</p>
          <FormulaBlock latex={String.raw`I=I_0\cos^2\theta`} important />
        </FormulaCard>
        </div>
      </CollapsibleRevision>

      <h2 id="h-10-exercises">Back-of-Chapter Exercises</h2>

      <Expandable title="Back-of-Chapter Exercises" variant="exercise">

      <p className="text-sm text-muted-foreground">
        Every exercise of this chapter&apos;s text with the complete answer key. Work each one out before opening the panel.
      </p>
      <Expandable title="Exercises 10.1 – 10.6 — questions and answer key" variant="exercise">
        <ExerciseQa
          questions={[
            "Monochromatic light of wavelength 589 nm is incident from air on a water surface. What are the wavelength, frequency and speed of (a) reflected, and (b) refracted light? Refractive index of water is 1.33.",
            "What is the shape of the wavefront in each of the following cases: (a) Light diverging from a point source. (b) Light emerging out of a convex lens when a point source is placed at its focus. (c) The portion of the wavefront of light from a distant star intercepted by the Earth.",
            "(a) The refractive index of glass is 1.5. What is the speed of light in glass? (Speed of light in vacuum is 3.0 × 10⁸ m s⁻¹.) (b) Is the speed of light in glass independent of the colour of light? If not, which of the two colours red and violet travels slower in a glass prism?",
            "In a Young's double-slit experiment, the slits are separated by 0.28 mm and the screen is placed 1.4 m away. The distance between the central bright fringe and the fourth bright fringe is measured to be 1.2 cm. Determine the wavelength of light used in the experiment.",
            "In Young's double-slit experiment using monochromatic light of wavelength λ, the intensity of light at a point on the screen where the path difference is λ, is K units. What is the intensity of light at a point where the path difference is λ/3?",
            "A beam of light consisting of two wavelengths, 650 nm and 520 nm, is used to obtain interference fringes in a Young's double-slit experiment. (a) Find the distance of the third bright fringe on the screen from the central maximum for wavelength 650 nm. (b) What is the least distance from the central maximum where the bright fringes due to both the wavelengths coincide? (The slits are 2 mm apart and the screen is 1.2 m away.)",
          ]}
          answers={[
            "Reflected light: the frequency and speed are unchanged, so λ = 589 nm, v = 3.0 × 10⁸ m s⁻¹ and ν = c/λ = 5.09 × 10¹⁴ Hz. Refracted light: the frequency stays 5.09 × 10¹⁴ Hz, while v = c/n = 2.26 × 10⁸ m s⁻¹ and λ = 589/1.33 = 443 nm.",
            "(a) Spherical, diverging, centred on the point source. (b) Plane — the rays emerging from the lens are parallel, so the wavefront is a plane surface. (c) Plane — the Earth intercepts such a small part of the enormous sphere centred on the star that the patch is practically flat.",
            "(a) v = c/n = 3.0 × 10⁸/1.5 = 2.0 × 10⁸ m s⁻¹. (b) No — the refractive index depends on colour (dispersion), and n is larger for violet than for red, so violet travels slower than red in the prism.",
            "The fourth bright fringe is at 4β from the centre, so β = 1.2/4 = 0.3 cm = 3 × 10⁻³ m. Then λ = βd/D = (3 × 10⁻³ × 0.28 × 10⁻³)/1.4 = 6.0 × 10⁻⁷ m ≈ 600 nm.",
            "A path difference of λ means a phase difference of 2π, so I = 4I₀ = K, giving I₀ = K/4. For a path difference of λ/3 the phase difference is 2π/3, so I = 4I₀ cos²(π/3) = K × (1/2)² = K/4.",
            "(a) β = λD/d = (650 × 10⁻⁹ × 1.2)/(2 × 10⁻³) = 3.9 × 10⁻⁴ m, so the third bright fringe is at 3β = 1.17 mm from the centre. (b) The fringes coincide when n₁λ₁ = n₂λ₂, i.e. 650n₁ = 520n₂, or n₁ : n₂ = 4 : 5. The first coincidence is at n₁ = 4, i.e. x = 4β = 1.56 mm.",
          ]}
        />
      </Expandable>
    
      </Expandable>
</>
  );
}





