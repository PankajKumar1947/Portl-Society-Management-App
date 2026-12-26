import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ctaSectionContent, sharedContent } from "@/content/landing";
import { brandAssets, illustrations } from "@/lib/assets";

export function CtaSection() {
  return (
    <section id="get-app" className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary p-8 sm:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full border-8 border-card/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 right-1/3 size-64 rounded-full bg-primary/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={brandAssets.logo}
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-2xl border border-card/50 shadow-sm"
              />
              <div>
                <p className="font-heading text-2xl font-bold text-primary-foreground">
                  {sharedContent.brandName}
                </p>
                <p className="text-sm font-semibold text-primary-foreground/80">
                  {ctaSectionContent.tagline}
                </p>
              </div>
            </div>

            <h2 className="mt-7 max-w-xl text-balance font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
              {ctaSectionContent.title}
            </h2>
            <p className="mt-4 max-w-lg text-pretty text-base text-primary-foreground/80">
              {ctaSectionContent.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                nativeButton={false}
                render={<a href={ctaSectionContent.primaryCta.href} />}
                className="h-12 rounded-full bg-ink px-6 text-base font-semibold text-background hover:bg-ink/90"
              >
                {ctaSectionContent.primaryCta.label}
                <ArrowRight />
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a
                    href={ctaSectionContent.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                className="h-12 rounded-full border-primary-foreground/20 bg-card/55 px-6 text-base font-semibold text-primary-foreground hover:bg-card"
              >
                {ctaSectionContent.secondaryCta.label}
                <ExternalLink />
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-70 lg:justify-self-end">
            <div className="relative aspect-4/5 rotate-2 overflow-hidden rounded-3xl border-4 border-card/50 bg-background shadow-2xl">
              <Image
                src={illustrations.brandSplash}
                alt={ctaSectionContent.imageAlt}
                fill
                sizes="(min-width: 1024px) 280px, 60vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
