import type * as React from "react";
import { PageHeader } from "@/components/page-header";
import { cn } from "@/lib/utils";

export type PageShellVariant = "card" | "plain";

export type PageShellProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: PageShellVariant;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
};

export function PageShell({
  title,
  description,
  action,
  actions,
  variant = "card",
  children,
  className,
  contentClassName,
}: PageShellProps) {
  return (
    <div className={cn("flex flex-col gap-4 p-4 lg:p-6", className)}>
      <PageHeader
        title={title}
        description={description}
        actions={actions ?? action}
      />
      {variant === "card" ? (
        <div
          className={cn(
            "rounded-xl border border-border bg-card p-4 shadow-xs lg:p-6",
            contentClassName,
          )}
        >
          {children}
        </div>
      ) : (
        <div className={contentClassName}>{children}</div>
      )}
    </div>
  );
}
