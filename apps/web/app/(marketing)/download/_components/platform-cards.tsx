import Link from "next/link";
import { ArrowRight, Download, Globe, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { platformCardsContent } from "@/content/download";

const PLATFORM_ICON = {
  android: Smartphone,
  ios: Smartphone,
  web: Globe,
} as const;

export function PlatformCards() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
          {platformCardsContent.title}
        </h2>
        <p className="mt-3 text-pretty text-base text-muted-foreground">
          {platformCardsContent.description}
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {platformCardsContent.platforms.map((platform) => {
          const Icon = PLATFORM_ICON[platform.key];
          const isPrimary = platform.key === "android";

          return (
            <Card
              key={platform.key}
              className="flex flex-col justify-between rounded-2xl border-border bg-card"
            >
              <div>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                        <Icon className="size-5" />
                      </span>
                      <CardTitle className="font-heading text-xl font-semibold text-ink">
                        {platform.name}
                      </CardTitle>
                    </div>
                    <Badge
                      variant={platform.available ? "secondary" : "outline"}
                      className="shrink-0 rounded-full font-semibold"
                    >
                      {platform.status}
                    </Badge>
                  </div>
                  <CardDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {platform.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mt-4">
                  <ul className="space-y-1.5 text-xs font-medium text-muted-foreground">
                    {platform.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-ink/30" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <CardFooter className="border-t-0 bg-transparent pt-2">
                {platform.external ? (
                  <Button
                    nativeButton={false}
                    render={
                      <a
                        href={platform.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    variant={isPrimary ? "default" : "outline"}
                    className="h-10 w-full rounded-full font-semibold"
                  >
                    <Download className="size-4" />
                    {platform.ctaLabel}
                  </Button>
                ) : (
                  <Button
                    nativeButton={false}
                    render={<Link href={platform.href} />}
                    variant="outline"
                    className="h-10 w-full rounded-full font-semibold"
                  >
                    {platform.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
