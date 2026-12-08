import type { ReactNode } from "react";

const PHYSICS = "var(--subject-physics)";

/** Two-place index: 01, 02, … so the catalogue reads as a table of cases. */
function CaseNumber({ index }: { index: number }) {
  return <span className="t-micro tabular-nums">{String(index + 1).padStart(2, "0")}</span>;
}

/**
 * One construction rule per row, drawn on both mirror shapes side by side.
 * The pair is the point: the same incident ray, two different outcomes.
 */
export function MirrorRuleGrid({
  rules,
}: {
  rules: {
    number: number;
    title: string;
    concave: ReactNode;
    concaveNote: ReactNode;
    convex: ReactNode;
    convexNote: ReactNode;
  }[];
}): ReactNode {
  return (
    <div className="my-6 space-y-3">
      {rules.map((rule) => (
        <section key={rule.number} className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border/40 bg-muted/20 px-4 py-2.5 sm:px-5">
            <span
              aria-hidden
              className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-1.5 text-[0.72rem] font-extrabold text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.35)]"
              style={{ backgroundColor: PHYSICS }}
            >
              {rule.number}
            </span>
            <p className="text-sm font-extrabold leading-snug tracking-tight text-foreground">{rule.title}</p>
          </div>
          <div className="grid gap-3 px-3 py-3 sm:grid-cols-2 sm:px-4 sm:py-4">
            {[
              { label: "Concave mirror", figure: rule.concave, note: rule.concaveNote },
              { label: "Convex mirror", figure: rule.convex, note: rule.convexNote },
            ].map((panel) => (
              <div key={panel.label} className="flex min-w-0 flex-col rounded-xl border border-border/40 bg-muted/20 px-2.5 pb-2.5 pt-2">
                <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
                  {panel.label}
                </p>
                <div className="mt-1 min-w-0">{panel.figure}</div>
                <p className="mt-1 border-t border-border/40 pt-2 text-[0.82rem] leading-relaxed text-foreground/80">
                  {panel.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * The image-formation catalogue: one solved plate per placement, with the
 * position, nature and size stated beside it in the same order every time.
 */
export function MirrorImageCaseList({
  cases,
}: {
  cases: {
    id: string;
    placement: string;
    mirror: "Concave" | "Convex";
    figure: ReactNode;
    position: string;
    nature: string;
    size: string;
  }[];
}): ReactNode {
  return (
    <div className="my-6 space-y-3">
      {cases.map((item, index) => (
        <section key={item.id} className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border/40 bg-muted/20 px-4 py-2.5 sm:px-5">
            <CaseNumber index={index} />
            <p className="text-sm font-extrabold leading-snug tracking-tight text-foreground">{item.placement}</p>
            <span
              className="ml-auto inline-flex min-h-6 items-center rounded-md border px-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.14em]"
              style={{ borderColor: PHYSICS, color: PHYSICS }}
            >
              {item.mirror}
            </span>
          </div>
          <div className="grid gap-3 px-3 py-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:items-center sm:px-4 sm:py-4">
            <div className="min-w-0 rounded-xl border border-border/40 bg-muted/20 px-2 py-2">{item.figure}</div>
            <dl className="divide-y divide-border/40">
              {[
                { term: "Position", value: item.position },
                { term: "Nature", value: item.nature },
                { term: "Size", value: item.size },
              ].map((row) => (
                <div key={row.term} className="grid grid-cols-[4.4rem_minmax(0,1fr)] gap-2 py-2 first:pt-0 last:pb-0">
                  <dt className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                    {row.term}
                  </dt>
                  <dd className="text-[0.85rem] font-semibold leading-snug text-foreground/85">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
    </div>
  );
}
