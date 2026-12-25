import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/content/landing";
import { GateDemo } from "./gate-demo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-32 top-16 -z-10 size-96 rounded-full bg-accent/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-80 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/60 px-3 py-1.5 text-sm font-semibold text-foreground">
            <Sparkles className="size-4" />
            {heroContent.badge}
          </span>

          <h1 className="mt-6 max-w-2xl text-balance font-heading text-5xl font-bold text-ink sm:text-6xl lg:text-7xl">
            {heroContent.titleStart}{" "}
            <span className="relative isolate inline-block">
              <span
                className="absolute inset-x-0 bottom-1 -z-10 h-3 -rotate-1 rounded-full bg-primary sm:h-4"
                aria-hidden="true"
              />
              {heroContent.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
            {heroContent.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              nativeButton={false}
              render={<a href={heroContent.primaryCta.href} />}
              className="h-12 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-primary/85"
            >
              {heroContent.primaryCta.label}
              <ArrowRight />
            </Button>
            <Button
              nativeButton={false}
              render={<a href={heroContent.secondaryCta.href} />}
              variant="outline"
              className="h-12 rounded-full bg-card/70 px-6 text-base font-semibold"
            >
              {heroContent.secondaryCta.label}
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6">
            {heroContent.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <GateDemo />
      </div>
    </section>
  );
}
