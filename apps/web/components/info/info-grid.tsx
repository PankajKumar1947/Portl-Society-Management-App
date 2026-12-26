import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const infoGridVariants = cva("grid", {
  variants: {
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    },
    gap: {
      none: "gap-0",
      sm: "gap-2.5",
      default: "gap-4",
      lg: "gap-6",
    },
    variant: {
      default: "",
      divided: "divide-y divide-border/60",
    },
  },
  defaultVariants: {
    columns: 2,
    gap: "default",
    variant: "default",
  },
});

export type InfoGridProps = {
  className?: string;
  children: React.ReactNode;
} & VariantProps<typeof infoGridVariants>;

export function InfoGrid({
  columns,
  gap,
  variant,
  className,
  children,
}: InfoGridProps) {
  return (
    <div className={cn(infoGridVariants({ columns, gap, variant }), className)}>
      {children}
    </div>
  );
}
