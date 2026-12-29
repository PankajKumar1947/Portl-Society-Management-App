import { ArrowDown, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/content/landing";
import { GateDemo } from "./gate-demo";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-6 sm:pt-10 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-0 lg:px-8 lg:pt-12 lg:pb-20">
      <div className="text-center lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-card px-3.5 py-2 text-xs font-semibold text-ink sm:text-sm">
          <Building2 className="size-4" />
          {heroContent.badge}
        </span>
        <h1 className="mt-6 text-[clamp(2.9rem,14vw,5.5rem)] leading-[0.99] font-semibold tracking-[-0.06em] text-ink lg:text-[clamp(4.5rem,7.1vw,5.8rem)]">
          {heroContent.titleStart}
          <br />
          <span className="relative inline-block">
            {heroContent.titleHighlight}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 22"
              className="absolute top-[98%] left-0 w-full fill-primary"
            >
              <path d="M2 16Q172 -13 394 12Q405 15 394 17Q202 6 9 22Q-2 22 2 16Z" />
            </svg>
          </span>
        </h1>
        <p className="mx-auto mt-9 text-pretty max-w-[29rem] text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          {heroContent.description}
        </p>
        <div className="mt-8 flex flex-wrap max-[365px]:[&>a]:w-full items-center justify-center gap-3 lg:justify-start">
          <Button
            nativeButton={false}
            render={<a href={heroContent.primaryCta.href} />}
            className="h-12 gap-2 rounded-full px-4 font-semibold sm:h-14 sm:gap-3 sm:px-7 sm:text-base"
          >
            {heroContent.primaryCta.label}
            <ArrowRight className="size-5" />
          </Button>
          <Button
            nativeButton={false}
            render={<a href={heroContent.secondaryCta.href} />}
            variant="outline"
            className="h-12 rounded-full border-ink/15 bg-transparent px-4 font-semibold text-ink hover:bg-card sm:h-14 sm:gap-3 sm:px-6 sm:text-base"
          >
            {heroContent.secondaryCta.label}
            <ArrowDown />
          </Button>
        </div>
      </div>
      <GateDemo />
    </section>
  );
}
