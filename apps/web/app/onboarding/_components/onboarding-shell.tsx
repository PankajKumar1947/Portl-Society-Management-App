"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { sharedContent } from "@/content/landing";
import { cn } from "@/lib/utils";
import { OnboardingStepper } from "./onboarding-stepper";
import { brandAssets } from "@/lib/assets";

export type OnboardingStep = {
  title: string;
  description: string;
};

type OnboardingShellProps = {
  title: string;
  steps: readonly OnboardingStep[];
  currentStep: number;
  onStepSelect?: (step: number) => void;
  children: React.ReactNode;
};

const progressWidths = ["w-1/4", "w-1/2", "w-3/4", "w-full"] as const;

export function OnboardingShell({
  title,
  steps,
  currentStep,
  onStepSelect,
  children,
}: OnboardingShellProps) {
  const activeStep = steps[currentStep];

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:grid-cols-5">
        <aside className="hidden flex-col gap-8 border-r border-border bg-card p-6 lg:col-span-2 lg:flex">
          <div className="flex justify-center">
            <Image
              src={brandAssets.logoFull}
              alt={sharedContent.brandName}
              width={417}
              height={599}
              priority
              className="h-32 w-auto object-contain"
            />
          </div>

          <ol className="flex flex-col gap-2">
            {steps.map((step, index) => {
              const isComplete = index < currentStep;
              const isActive = index === currentStep;
              const canSelect = isComplete && Boolean(onStepSelect);

              return (
                <li key={step.title}>
                  <button
                    type="button"
                    disabled={!canSelect}
                    onClick={
                      canSelect ? () => onStepSelect?.(index) : undefined
                    }
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      canSelect && "hover:bg-muted/60",
                      isActive && "bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                        isActive &&
                          "border-primary bg-primary text-primary-foreground",
                        isComplete &&
                          "border-success bg-success text-background",
                        !isActive &&
                          !isComplete &&
                          "border-border bg-card text-muted-foreground",
                      )}
                    >
                      {isComplete ? <Check className="size-4" /> : index + 1}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isActive ? "text-ink" : "text-muted-foreground",
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        <div className="flex flex-col lg:col-span-3">
          <div className="h-1 w-full bg-muted">
            <div
              className={cn(
                "h-full bg-primary transition-all",
                progressWidths[currentStep],
              )}
            />
          </div>

          <header className="flex items-center justify-between gap-4 border-b border-border px-6 py-4 sm:px-8">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
            >
              <Image
                src={brandAssets.logo}
                alt=""
                width={32}
                height={32}
                priority
                className="size-8 rounded-lg"
              />
              <span className="font-heading text-xl font-bold text-ink">
                {sharedContent.brandName}
              </span>
            </Link>
            <span className="hidden font-heading text-lg font-semibold text-ink lg:block">
              {title}
            </span>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
          </header>

          <div className="flex flex-1 flex-col gap-6 px-6 py-8 sm:px-8">
            <OnboardingStepper
              steps={steps.map((step) => step.title)}
              currentStep={currentStep}
              onStepSelect={onStepSelect}
              className="lg:hidden"
            />

            <div className="flex flex-col gap-1">
              <h1 className="font-heading text-2xl font-bold text-ink">
                {activeStep.title}
              </h1>
              <p className="text-base text-muted-foreground">
                {activeStep.description}
              </p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
