import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { sharedContent } from "@/content/landing";
import { brandAssets, illustrations } from "@/lib/assets";

type AuthShellProps = {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
};

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  backHref,
  backLabel = "Back to sign in",
}: AuthShellProps) {
  return (
    <div className="grid min-h-dvh bg-card lg:grid-cols-2 lg:p-5">
      <aside
        aria-hidden="true"
        className="relative isolate hidden flex-col items-center justify-center gap-9 overflow-hidden rounded-3xl bg-linear-to-b from-accent via-background via-45% to-secondary px-8 py-10 lg:flex"
      >
        <p className="text-center font-heading text-[clamp(3rem,4.5vw,5rem)] leading-none font-semibold tracking-[-0.055em] text-ink">
          Your community.
          <br />
          <span className="relative inline-block">
            <span className="absolute inset-x-0 bottom-0 -z-10 h-[0.18em] -rotate-2 rounded-full bg-primary" />
            One app.
          </span>
        </p>
        <Image
          src={illustrations.community}
          alt=""
          loading="eager"
          sizes="(min-width: 1024px) 43vw, 1px"
          className="w-full max-w-[min(58dvh,38rem)] mix-blend-multiply"
        />
      </aside>
      <main className="mx-auto flex w-full min-w-0 max-w-[32rem] flex-col justify-center px-5 py-9 sm:px-10 lg:py-6">
        <Link
          href="/"
          aria-label={sharedContent.homeAria}
          className="mb-7 flex w-fit items-center gap-2 rounded-xl focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Image
            src={brandAssets.logo}
            alt=""
            width={44}
            height={44}
            priority
          />
          <Image
            src={brandAssets.logoText}
            alt={sharedContent.brandName}
            sizes="76px"
            className="h-8 w-auto"
            priority
          />
        </Link>
        <h1 className="font-heading text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-[2.625rem] sm:leading-tight">
          {title}
        </h1>
        <div className="mt-2 mb-6 text-pretty text-base leading-relaxed wrap-anywhere text-muted-foreground">
          {subtitle}
        </div>
        <div className="text-ink [&_input]:h-12 [&_input]:rounded-xl [&_input]:bg-background/60 [&_input:enabled:not(:focus-visible):not([aria-invalid=true])]:border-ink/15">
          {children}
        </div>
        {(footer || backHref) && (
          <div className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
            {footer}
            {backHref && (
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline"
              >
                <ArrowLeft className="size-4" />
                {backLabel}
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
