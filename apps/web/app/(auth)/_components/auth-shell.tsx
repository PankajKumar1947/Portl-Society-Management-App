import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type AuthShellProps = {
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
  showLogo?: boolean;
};

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  backHref,
  backLabel,
  showLogo = true,
}: AuthShellProps) {
  return (
    <main className="flex min-h-full w-full flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex w-full max-w-md flex-col gap-6">
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ArrowLeft className="size-4" />
            {backLabel ?? "Back to log in"}
          </Link>
        ) : null}

        <div className="flex flex-col items-center gap-3 text-center">
          {showLogo ? (
            <Image
              src="/icon-full.png"
              alt="Portl"
              width={417}
              height={599}
              priority
              className="h-32 w-auto rounded-2xl object-contain"
            />
          ) : null}
          <h1 className="font-heading text-3xl font-bold text-ink">{title}</h1>
          {subtitle ? (
            <div className="text-pretty text-base text-muted-foreground">
              {subtitle}
            </div>
          ) : null}
        </div>

        <Card>
          <CardContent className="flex flex-col gap-4">{children}</CardContent>
        </Card>

        {footer ? (
          <div className="text-center text-sm text-muted-foreground">
            {footer}
          </div>
        ) : null}
      </div>
    </main>
  );
}
