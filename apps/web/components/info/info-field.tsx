import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const infoFieldVariants = cva("text-sm", {
  variants: {
    variant: {
      row: "flex items-start justify-between gap-4 border-b border-border/60 py-2.5 first:pt-0 last:border-b-0 last:pb-0",
      stacked: "flex flex-col gap-1",
      card: "flex flex-col gap-1.5 rounded-lg border border-border bg-muted/40 p-3",
      pill: "flex items-center justify-between gap-3 rounded-lg bg-muted/60 px-3 py-2",
    },
    tone: {
      default: "",
      muted: "text-muted-foreground",
      accent: "border-primary/30 bg-accent/50 text-ink",
    },
  },
  defaultVariants: {
    variant: "row",
    tone: "default",
  },
});

export type InfoFieldProps = {
  label: string;
  value?: React.ReactNode;
  icon?: React.ReactNode;
  emptyFallback?: string;
  className?: string;
} & VariantProps<typeof infoFieldVariants>;

export function InfoField({
  label,
  value,
  icon,
  emptyFallback,
  variant,
  tone,
  className,
}: InfoFieldProps) {
  const hasValue = value !== undefined && value !== null && value !== "";
  if (!hasValue && !emptyFallback) {
    return null;
  }

  const displayValue = hasValue ? value : emptyFallback;
  const isHorizontal = variant === "row" || variant === "pill" || !variant;

  return (
    <div className={cn(infoFieldVariants({ variant, tone }), className)}>
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon ? <span className="shrink-0">{icon}</span> : null}
        <span>{label}</span>
      </div>
      <div
        className={cn(
          "font-medium text-foreground",
          isHorizontal && "text-right",
          tone === "muted" && "text-muted-foreground",
        )}
      >
        {displayValue}
      </div>
    </div>
  );
}
