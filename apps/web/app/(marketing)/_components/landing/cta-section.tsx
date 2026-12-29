import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ctaSectionContent, sharedContent } from "@/content/landing";
import { brandAssets, illustrations } from "@/lib/assets";

export function CtaSection() {
  return (
    <section id="get-app" className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-br from-[color-mix(in_srgb,var(--accent)_65%,var(--primary-dark))] to-[color-mix(in_srgb,var(--primary-dark)_78%,var(--ink))] p-8 sm:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full border-8 border-card/15"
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
                <Image
                  src={brandAssets.logoText}
                  alt={sharedContent.brandName}
                  className="h-7 w-auto"
                  sizes="66px"
                />
                <p className="text-sm font-semibold text-primary-foreground">
                  {ctaSectionContent.tagline}
                </p>
              </div>
            </div>

            <h2 className="mt-7 max-w-xl text-balance font-heading text-3xl font-semibold tracking-[-0.04em] text-primary-foreground sm:text-4xl lg:text-5xl">
              {ctaSectionContent.title}
            </h2>
            <p className="mt-4 max-w-lg text-pretty text-base text-primary-foreground">
              {ctaSectionContent.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                nativeButton={false}
                render={<a href={ctaSectionContent.primaryCta.href} />}
                variant="inverse"
                className="h-12 rounded-full px-6 text-base font-semibold"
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
