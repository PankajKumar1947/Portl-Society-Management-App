import Image from "next/image";
import { BarChart3, Megaphone, MessagesSquare } from "lucide-react";
import { communitySectionContent } from "@/content/landing";
import { SectionHeading } from "./section-heading";
import { illustrations } from "@/lib/assets";

const featureIcons = {
  notices: Megaphone,
  polls: BarChart3,
  helpdesk: MessagesSquare,
} as const;

export function CommunitySection() {
  return (
    <section id="community" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
        <div className="relative mx-auto w-full max-w-105">
          <div
            className="absolute -inset-4 -z-10 rotate-2 rounded-3xl bg-accent/70"
            aria-hidden="true"
          />
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-card/80 bg-card shadow-2xl">
            <Image
              src={illustrations.noticesAndPolls}
              alt={communitySectionContent.imageAlt}
              fill
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 90vw"
              className="object-cover object-top"
            />
          </div>

          <div className="absolute -bottom-4 -right-2 flex items-center gap-2 rounded-2xl border border-border bg-card/95 px-3.5 py-2.5 text-sm font-semibold text-ink shadow-xl backdrop-blur sm:-right-6">
            <span className="flex size-8 items-center justify-center rounded-xl bg-accent text-ink">
              <Megaphone className="size-4" />
            </span>
            {communitySectionContent.badge}
          </div>
        </div>

        <div>
          <SectionHeading
            title={communitySectionContent.title}
            description={communitySectionContent.description}
            className="max-w-xl"
          />

          <div className="mt-8 space-y-6">
            {communitySectionContent.features.map((feature) => {
              const FeatureIcon = featureIcons[feature.key];

              return (
                <div key={feature.key} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-ink">
                    <FeatureIcon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-base text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
