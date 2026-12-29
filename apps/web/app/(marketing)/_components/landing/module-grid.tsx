import Image from "next/image";
import {
  BarChart3,
  CalendarDays,
  Check,
  Home,
  Megaphone,
  ShieldCheck,
  Smartphone,
  Wrench,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { featuresContent } from "@/content/landing";
import { FeatureCard } from "./feature-card";
import { SectionHeading } from "./section-heading";
import { illustrations } from "@/lib/assets";

const residentTileIcons = {
  visitors: Smartphone,
  amenities: CalendarDays,
  notices: Megaphone,
  helpdesk: Wrench,
} as const;

const featureIcons = [
  ShieldCheck,
  CalendarDays,
  Megaphone,
  Wrench,
  Wallet,
] as const;

const visitorStepIcons = [ShieldCheck, Smartphone, Check] as const;

export function ModuleGrid() {
  return (
    <section id="features" className="bg-card pb-20 sm:pb-24">
      <div className="border-y border-border">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-5 px-4 py-7 sm:px-6 lg:justify-between lg:px-8 lg:py-9">
          {featuresContent.ticker.map((item, index) => {
            const Icon = featureIcons[index];
            return (
              <li
                key={item}
                className="flex items-center gap-2.5 font-heading text-sm font-medium text-ink sm:text-lg"
              >
                <Icon className="size-6 stroke-[1.6]" />
                {item}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title={featuresContent.title}
          description={featuresContent.description}
          className="mt-20 max-w-3xl"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="rounded-3xl border border-border bg-background p-6 text-ink ring-0 sm:p-8 md:col-span-2">
            <CardContent className="px-0">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <ShieldCheck className="size-5" />
                    </span>
                    <h3 className="font-heading text-xl font-bold sm:text-2xl">
                      {featuresContent.visitor.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-base text-muted-foreground">
                    {featuresContent.visitor.description}
                  </p>
                </div>
                <Badge className="border-transparent bg-accent text-sm text-ink">
                  {featuresContent.visitor.badge}
                </Badge>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {featuresContent.visitor.steps.map((step, index) => {
                  const StepIcon = visitorStepIcons[index] ?? ShieldCheck;

                  return (
                    <div
                      key={step.label}
                      className="rounded-2xl border border-border bg-card p-4"
                    >
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <StepIcon className="size-4" />
                        <span className="text-sm font-semibold">
                          {step.role}
                        </span>
                      </div>
                      <p className="mt-2 text-base font-semibold">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <FeatureCard
            icon={ShieldCheck}
            title={featuresContent.guard.title}
            description={featuresContent.guard.description}
          >
            <div className="relative h-40 overflow-hidden rounded-2xl bg-muted">
              <Image
                src={illustrations.gateCheck}
                alt={featuresContent.guard.imageAlt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-[center_44%]"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-ink/45 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-sm font-semibold text-ink shadow-sm backdrop-blur">
                {featuresContent.guard.chip}
              </span>
            </div>
          </FeatureCard>

          <FeatureCard
            icon={Home}
            title={featuresContent.resident.title}
            description={featuresContent.resident.description}
          >
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-muted-foreground">
              {featuresContent.resident.tiles.map((tile) => {
                const TileIcon = residentTileIcons[tile.key];

                return (
                  <div
                    key={tile.key}
                    className="flex items-center gap-2 rounded-xl bg-background px-3 py-2.5"
                  >
                    <TileIcon className="size-4 text-ink" />
                    {tile.label}
                  </div>
                );
              })}
            </div>
          </FeatureCard>

          <FeatureCard
            icon={CalendarDays}
            title={featuresContent.amenity.title}
            description={featuresContent.amenity.description}
          >
            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-base font-semibold text-ink">
                  {featuresContent.amenity.name}
                </p>
                <span className="rounded-full bg-success/15 px-2 py-0.5 text-sm font-semibold text-success">
                  {featuresContent.amenity.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {featuresContent.amenity.slotLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {featuresContent.amenity.slots.map((slot) => (
                  <span
                    key={slot}
                    className={
                      slot === featuresContent.amenity.selectedSlot
                        ? "rounded-lg bg-primary px-2 py-1 text-sm font-semibold text-primary-foreground"
                        : "rounded-lg bg-muted px-2 py-1 text-sm font-medium text-muted-foreground"
                    }
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            icon={Wrench}
            title={featuresContent.helpdesk.title}
            description={featuresContent.helpdesk.description}
          >
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-border bg-background p-3 text-xs font-semibold">
              {featuresContent.helpdesk.steps.map((step, index) => (
                <div key={step} className="flex flex-1 items-center gap-1.5">
                  <span
                    className={
                      index < 2
                        ? "flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                        : "flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
                    }
                  >
                    {index < 2 ? <Check className="size-3" /> : "3"}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            icon={Megaphone}
            title={featuresContent.notices.title}
            description={featuresContent.notices.description}
            tone="accent"
            className="sm:p-8 md:col-span-2 lg:col-span-3"
          >
            <div className="rounded-2xl bg-card/80 p-4 sm:max-w-sm sm:p-5">
              <p className="text-base font-semibold text-ink">
                {featuresContent.notices.pollQuestion}
              </p>
              <div className="mt-3 space-y-2">
                {featuresContent.notices.options.map((option) => (
                  <div key={option.key}>
                    <div className="flex justify-between text-sm font-semibold text-foreground">
                      <span>{option.label}</span>
                      <span>{option.percentage}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted">
                      <div
                        className={
                          option.key === "yes"
                            ? "h-1.5 rounded-full bg-primary"
                            : "h-1.5 rounded-full bg-muted-foreground"
                        }
                        style={{ width: `${option.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FeatureCard>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 text-sm text-muted-foreground">
          <BarChart3 className="size-4 text-ink" />
          {featuresContent.footnote}
        </div>
      </div>
    </section>
  );
}
