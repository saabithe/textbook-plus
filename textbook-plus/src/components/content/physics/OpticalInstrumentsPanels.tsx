import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TableCard } from "@/components/content/data/TableCard";

const PHYSICS = "var(--subject-physics)";

/** Cool and warm accents stay token-derived, so both themes remain legible. */
const COOL_ACCENT = "color-mix(in oklab, var(--ok) 65%, var(--subject-physics))";
const WARM_ACCENT = "color-mix(in oklab, var(--warning) 72%, var(--subject-physics))";
const COOL_TINT = "color-mix(in oklab, var(--ok) 10%, var(--card))";
const WARM_TINT = "color-mix(in oklab, var(--warning) 10%, var(--card))";
const PHYSICS_TINT = "color-mix(in oklab, var(--subject-physics) 8%, var(--card))";

function PanelLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </span>
  );
}

/** Four instrument cards: a compact figure above a one-purpose statement. */
export function InstrumentOverview({
  cards,
}: {
  cards: { title: string; figure: ReactNode; purpose: ReactNode; kind: "microscope" | "telescope" }[];
}): ReactNode {
  return (
    <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {cards.map((card, index) => {
        const cool = card.kind === "microscope";
        const accent = cool ? COOL_ACCENT : WARM_ACCENT;
        const tint = cool ? COOL_TINT : WARM_TINT;

        return (
          <section
            key={`${card.kind}-${index}`}
            className="flex h-full flex-col rounded-2xl border border-border/60 bg-card shadow-sm"
          >
            <div
              className="flex min-h-11 items-center justify-between gap-2 rounded-t-2xl border-b px-4 py-2"
              style={{ borderColor: tint, backgroundColor: tint }}
            >
              <span
                className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em]"
                style={{ color: accent }}
              >
                {card.kind}
              </span>
              <span className="t-micro tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex flex-1 flex-col px-4 py-4 sm:px-5">
              <h3 className="text-base font-extrabold leading-snug tracking-tight text-foreground">
                {card.title}
              </h3>
              <div className="mb-4 mt-3 flex min-h-[8rem] items-center justify-center rounded-xl border border-border/40 bg-muted/20 px-2 py-3">
                <div className="w-full max-w-[19rem] min-w-0">{card.figure}</div>
              </div>
              <div className="mt-auto border-t border-border/40 pt-3">
                <div className="t-micro">Purpose</div>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-foreground/80">{card.purpose}</p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** Compact cause → effect chain that wraps instead of squeezing on phones. */
export function CauseEffectStrip({ steps }: { steps: { label: ReactNode; relation?: string }[] }): ReactNode {
  return (
    <div className="my-5 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-border/60 bg-card px-3 py-3 shadow-sm sm:px-4">
      {steps.map((step, index) => {
        const relation = steps[index + 1]?.relation ?? step.relation ?? "→";
        return (
          <Fragment key={index}>
            <span className="inline-flex min-h-11 items-center rounded-xl border border-border/60 bg-muted/30 px-3 py-1.5 text-sm font-bold tracking-tight text-foreground/85">
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <span aria-hidden className="px-0.5 text-xl font-extrabold leading-none" style={{ color: PHYSICS }}>
                {relation}
              </span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/** Warning-framed limitation or verbatim uncertainty annotation. */
export function CautionNote({ title, children }: { title: string; children: ReactNode }): ReactNode {
  return (
    <aside
      className="my-5 rounded-2xl border border-border/60 px-4 py-3 shadow-sm sm:px-5"
      style={{
        borderLeftColor: "var(--warning)",
        borderLeftWidth: 3,
        backgroundColor: "color-mix(in oklab, var(--warning) 7%, var(--card))",
      }}
    >
      <div
        className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em]"
        style={{ color: "color-mix(in oklab, var(--warning) 70%, var(--foreground))" }}
      >
        {title}
      </div>
      <div className="mt-2 text-[0.85rem] leading-relaxed text-foreground/85 [&>div]:my-0">{children}</div>
    </aside>
  );
}

/** Objective image formation beside the eyepiece magnification stage. */
export function StagePair({
  first,
  second,
}: {
  first: { title: string; figure: ReactNode; children?: ReactNode };
  second: { title: string; figure: ReactNode; children?: ReactNode };
}): ReactNode {
  const stages = [
    { ...first, number: "01", accent: PHYSICS, tint: PHYSICS_TINT },
    { ...second, number: "02", accent: COOL_ACCENT, tint: COOL_TINT },
  ];

  return (
    <div className="my-6 grid gap-3 md:grid-cols-2">
      {stages.map((stage) => (
        <section
          key={stage.number}
          className="flex h-full flex-col rounded-2xl border border-border/60 bg-card shadow-sm"
        >
          <div
            className="flex min-h-11 items-center gap-3 rounded-t-2xl border-b border-border/40 px-4 py-2.5"
            style={{ backgroundColor: stage.tint, borderLeftColor: stage.accent, borderLeftWidth: 3 }}
          >
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[0.7rem] font-extrabold"
              style={{ borderColor: stage.accent, backgroundColor: stage.tint, color: stage.accent }}
            >
              {stage.number}
            </span>
            <h3 className="text-sm font-extrabold leading-snug tracking-tight text-foreground">{stage.title}</h3>
          </div>
          <div className="flex flex-1 items-center justify-center px-3 py-4">
            <div className="w-full max-w-[20rem] min-w-0">{stage.figure}</div>
          </div>
          {stage.children && (
            <div className="border-t border-border/40 px-4 py-3 text-[0.82rem] leading-relaxed text-foreground/75 [&>div]:my-0">
              {stage.children}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

/** Near-point versus normal-adjustment magnification, with eyepiece factors chipped. */
export function MagnificationCasePair({
  cases,
}: {
  cases: { title: string; formula: ReactNode; factor: ReactNode; children?: ReactNode }[];
}): ReactNode {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {cases.map((item, index) => {
        const accent = index === 0 ? PHYSICS : COOL_ACCENT;
        const tint = index === 0 ? PHYSICS_TINT : COOL_TINT;
        return (
          <section
            key={item.title}
            className="flex h-full flex-col rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-5"
            style={{ borderTopColor: accent, borderTopWidth: 3 }}
          >
            <h3 className="text-sm font-extrabold leading-snug tracking-tight text-foreground">{item.title}</h3>
            <div className="mt-3 min-w-0 overflow-x-auto rounded-xl border border-border/40 bg-muted/20 px-2 py-2 [&>div]:my-0">
              {item.formula}
            </div>
            <div
              className="mb-3 mt-3 rounded-xl border px-3 py-2.5 text-center"
              style={{ borderColor: accent, backgroundColor: tint }}
            >
              <div className="t-micro" style={{ color: accent }}>
                Eyepiece factor
              </div>
              <div className="mt-1 text-lg font-extrabold leading-tight text-foreground [&>div]:my-0">
                {item.factor}
              </div>
            </div>
            {item.children && (
              <div className="mt-auto border-t border-border/40 pt-3 text-[0.82rem] leading-relaxed text-foreground/75 [&>div]:my-0">
                {item.children}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** Five labelled solution rows; the final row is the only highlighted panel. */
export function WorkedFlow({
  given,
  formula,
  substitution,
  calculation,
  answer,
}: {
  given: ReactNode;
  formula: ReactNode;
  substitution: ReactNode;
  calculation: ReactNode;
  answer: ReactNode;
}): ReactNode {
  const rows: { label: string; body: ReactNode; final?: boolean }[] = [
    { label: "Given", body: given },
    { label: "Formula", body: formula },
    { label: "Substitution", body: substitution },
    { label: "Calculation", body: calculation },
    { label: "Final answer", body: answer, final: true },
  ];

  return (
    <section className="my-6 rounded-2xl border border-border/60 bg-card shadow-sm">
      <div className="rounded-t-2xl border-b border-border/40 bg-muted/25 px-4 py-2.5">
        <PanelLabel>Worked example</PanelLabel>
      </div>
      <dl className="divide-y divide-border/40">
        {rows.map((row) => (
          <div
            key={row.label}
            className={cn(
              "grid gap-1 px-3 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4 sm:px-4",
              row.final && "rounded-b-2xl",
            )}
            style={
              row.final
                ? {
                    borderLeftColor: "var(--ok)",
                    borderLeftWidth: 3,
                    backgroundColor: "color-mix(in oklab, var(--ok) 10%, var(--card))",
                  }
                : undefined
            }
          >
            <dt
              className={cn("t-micro", row.final && "font-extrabold")}
              style={row.final ? { color: "var(--ok)" } : undefined}
            >
              {row.label}
            </dt>
            <dd
              className={cn(
                "min-w-0 text-[0.85rem] leading-relaxed text-foreground/85 [&>div]:my-0",
                row.final && "font-bold text-foreground",
              )}
            >
              {row.body}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Comparison figure on the left, only the supplied advantage items on the right. */
export function AdvantagePanel({ figure, items }: { figure: ReactNode; items: ReactNode[] }): ReactNode {
  return (
    <section className="my-6 grid gap-4 rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="min-w-0 rounded-xl border border-border/40 bg-muted/20 px-3 py-4">
        <div className="t-micro text-center">Figure</div>
        <div className="mt-2 flex min-h-[9rem] items-center justify-center">
          <div className="w-full max-w-[20rem] min-w-0">{figure}</div>
        </div>
      </div>
      <div className="min-w-0">
        <PanelLabel>Advantages</PanelLabel>
        <ul className="mt-3 list-none space-y-2.5 pl-0">
          {items.map((item, index) => (
            <li key={index} className="flex gap-2.5">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: PHYSICS }}
              />
              <span className="min-w-0 text-sm leading-relaxed text-foreground/80 [&>div]:my-0">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Final revision surface: one compact TableCard per supplied section. */
export function RevisionSheet({
  sections,
}: {
  sections: { title: string; headers: ReactNode[]; rows: ReactNode[][] }[];
}): ReactNode {
  return (
    <div className="my-6 space-y-4">
      {sections.map((section) => (
        <section
          key={section.title}
          aria-label={section.title}
          className="min-w-0 [&>div]:my-0 [&_td]:text-[0.82rem] [&_td]:leading-snug"
        >
          <TableCard
            title={section.title}
            headers={section.headers}
            rows={section.rows.map((cells) => ({ cells }))}
          />
        </section>
      ))}
    </div>
  );
}
