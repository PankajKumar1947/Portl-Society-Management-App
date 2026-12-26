"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type OnboardingStepperProps = {
  steps: readonly string[];
  currentStep: number;
  onStepSelect?: (step: number) => void;
  className?: string;
};

export function OnboardingStepper({
  steps,
  currentStep,
  onStepSelect,
  className,
}: OnboardingStepperProps) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-2", className)}>
      {steps.map((label, index) => {
        const isComplete = index < currentStep;
        const isActive = index === currentStep;
        const canSelect = isComplete && Boolean(onStepSelect);

        return (
          <li key={label} className="flex flex-1 items-center gap-2">
            <button
              type="button"
              disabled={!canSelect}
              onClick={canSelect ? () => onStepSelect?.(index) : undefined}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                canSelect ? "cursor-pointer" : "cursor-default",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                  isActive && "border-primary bg-primary text-primary-foreground",
                  isComplete && "border-success bg-success text-background",
                  !isActive &&
                    !isComplete &&
                    "border-border bg-card text-muted-foreground",
                )}
              >
                {isComplete ? <Check className="size-4" /> : index + 1}
              </span>
              <span
                className={cn(
                  "text-sm font-medium whitespace-nowrap",
                  isActive ? "text-ink" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </button>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "hidden h-px flex-1 sm:block",
                  isComplete ? "bg-success" : "bg-border",
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
