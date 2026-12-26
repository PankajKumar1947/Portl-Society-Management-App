import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const infoSectionVariants = cva("", {
  variants: {
    variant: {
      default: "",
      muted: "bg-muted/50 shadow-none",
      outline: "bg-transparent shadow-none",
      accent: "border-primary/30 bg-accent/40",
    },
    size: {
      default: "",
      compact: "gap-3 py-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export type InfoSectionProps = {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
} & VariantProps<typeof infoSectionVariants>;

export function InfoSection({
  title,
  description,
  icon,
  actions,
  footer,
  variant,
  size,
  className,
  contentClassName,
  children,
}: InfoSectionProps) {
  return (
    <Card className={cn(infoSectionVariants({ variant, size }), className)}>
      <CardHeader>
        <div className="flex items-center gap-2.5">
          {icon ? (
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink">
              {icon}
            </div>
          ) : null}
          <div className="flex flex-col gap-0.5">
            <CardTitle>{title}</CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </div>
        </div>
        {actions ? <CardAction>{actions}</CardAction> : null}
      </CardHeader>
      <CardContent className={cn("flex flex-col", contentClassName)}>
        {children}
      </CardContent>
      {footer ? (
        <CardFooter className="mt-auto justify-end border-t-0 bg-transparent pt-0">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  );
}
