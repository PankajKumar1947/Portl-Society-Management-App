"use client";

import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const baseModalVariants = cva("max-h-[90vh] overflow-y-auto", {
  variants: {
    size: {
      sm: "sm:max-w-sm",
      md: "sm:max-w-lg",
      lg: "sm:max-w-2xl",
      xl: "sm:max-w-4xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type BaseModalProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  showCloseButton?: boolean;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
} & VariantProps<typeof baseModalVariants>;

export function BaseModal({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  icon,
  size,
  showCloseButton = true,
  footer,
  className,
  children,
}: BaseModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        showCloseButton={showCloseButton}
        className={cn(baseModalVariants({ size }), className)}
      >
        <DialogHeader className="items-center text-center">
          {icon ? <div className="mb-1">{icon}</div> : null}
          <DialogTitle>{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>
        {children ? <div className="flex flex-col gap-4">{children}</div> : null}
        {footer ? (
          <DialogFooter className="border-t-0 bg-transparent pt-2">
            {footer}
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
