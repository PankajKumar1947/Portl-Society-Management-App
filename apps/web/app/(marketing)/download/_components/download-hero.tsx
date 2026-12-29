import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadHeroContent } from "@/content/download";
import { illustrations } from "@/lib/assets";

export function DownloadHero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-16 sm:px-6 sm:pt-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pt-14 lg:pb-20">
      <div className="text-center lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-card px-3.5 py-2 text-xs font-semibold text-ink sm:text-sm">
          <Smartphone className="size-4" />
          {downloadHeroContent.badge}
        </span>

        <h1 className="mt-6 font-heading text-[clamp(2.6rem,11vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-ink">
          {downloadHeroContent.titleStart}
          <br />
          <span className="relative inline-block">
            {downloadHeroContent.titleHighlight}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 22"
              className="absolute top-[98%] left-0 w-full fill-primary"
            >
              <path d="M2 16Q172 -13 394 12Q405 15 394 17Q202 6 9 22Q-2 22 2 16Z" />
            </svg>
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-[30rem] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          {downloadHeroContent.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-[365px]:[&>a]:w-full lg:justify-start">
          <Button
            nativeButton={false}
            render={
              <a
                href={downloadHeroContent.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-12 gap-2 rounded-full px-6 font-semibold sm:h-14 sm:gap-3 sm:px-7 sm:text-base"
          >
            <Download className="size-5" />
            {downloadHeroContent.primaryCta.label}
          </Button>

          <Button
            nativeButton={false}
            render={<Link href={downloadHeroContent.secondaryCta.href} />}
            variant="outline"
            className="h-12 gap-2 rounded-full border-ink/15 bg-transparent px-5 font-semibold text-ink hover:bg-card sm:h-14 sm:gap-3 sm:px-6 sm:text-base"
          >
            {downloadHeroContent.secondaryCta.label}
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
          <CheckCircle2 className="size-4 text-success" />
          {downloadHeroContent.metaNote}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-80 lg:justify-self-end">
        <div className="rounded-[2.25rem] border border-border bg-card p-3 shadow-[0_24px_60px_-15px_rgba(37,40,51,0.14)]">
          <div className="relative aspect-4/5 overflow-hidden rounded-[1.75rem] bg-background">
            <Image
              src={illustrations.brandSplash}
              alt={downloadHeroContent.previewAlt}
              fill
              priority
              sizes="(min-width: 1024px) 320px, 80vw"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="animate-float-slow absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold whitespace-nowrap text-ink shadow-md sm:text-sm">
          <span className="size-2 rounded-full bg-success" />
          {downloadHeroContent.previewBadge}
        </div>
      </div>
    </section>
  );
}
