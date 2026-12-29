import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
  tone?: "default" | "accent";
  className?: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  children,
  tone = "default",
  className,
}: FeatureCardProps) {
  const isAccent = tone === "accent";

  return (
    <Card
      className={cn(
        "rounded-3xl border border-border bg-card px-6 py-6 text-card-foreground ring-0 transition-shadow hover:shadow-lg",
        isAccent && "border-primary/30 bg-accent/55",
        className,
      )}
    >
      <CardContent
        className={cn(
          "flex flex-1 flex-col px-0",
          isAccent && "lg:grid lg:grid-cols-2 lg:gap-x-10",
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-ink",
              isAccent && "bg-card/80",
            )}
          >
            <Icon className="size-5" />
          </span>
          <h3 className="font-heading text-xl font-bold text-ink">{title}</h3>
        </div>
        <p
          className={cn(
            "mt-3 text-base text-muted-foreground",
            isAccent && "text-foreground",
          )}
        >
          {description}
        </p>
        {children ? (
          <div
            className={cn(
              "mt-5",
              isAccent && "lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0",
            )}
          >
            {children}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
