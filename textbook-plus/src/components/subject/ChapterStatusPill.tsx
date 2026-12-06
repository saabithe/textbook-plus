import type { ChapterWorkStatus } from "@/data/chapters";
import { cn } from "@/lib/utils";

const STATUS_META: Record<
  ChapterWorkStatus,
  { label: string; className: string }
> = {
  "not-touched": {
    label: "Not touched",
    className:
      "border-border bg-muted/60 text-muted-foreground",
  },
  "in-progress": {
    label: "In work",
    className:
      "border-[color:color-mix(in_oklab,var(--warning)_45%,var(--border))] bg-[color:color-mix(in_oklab,var(--warning)_14%,var(--card))] text-warning",
  },
  "needs-improvement": {
    label: "Needs improvement",
    className:
      "border-[color:color-mix(in_oklab,var(--destructive)_40%,var(--border))] bg-[color:color-mix(in_oklab,var(--destructive)_10%,var(--card))] text-destructive",
  },
  completed: {
    label: "Completed",
    className:
      "border-[color:color-mix(in_oklab,var(--ok)_40%,var(--border))] bg-[color:color-mix(in_oklab,var(--ok)_12%,var(--card))] text-ok",
  },
};

interface ChapterStatusPillProps {
  status: ChapterWorkStatus;
  className?: string;
}

export function ChapterStatusPill({ status, className }: ChapterStatusPillProps) {
  const meta = STATUS_META[status];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em]",
        meta.className,
        className
      )}
    >
      {meta.label}
    </span>
  );
}
