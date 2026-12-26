import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { sharedContent } from "@/content/landing";
import { brandAssets, illustrations } from "@/lib/assets";

type AuthImage = typeof brandAssets.logo;

const defaultImages = {
  primary: illustrations.brandSplash,
  secondary: [illustrations.residentHome, illustrations.gateCheck],
} as const;

type AuthShellProps = {
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
  primaryImage?: AuthImage;
  secondaryImages?: readonly [AuthImage, AuthImage];
};

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  backHref,
  backLabel = "Back to log in",
  primaryImage = defaultImages.primary,
  secondaryImages = defaultImages.secondary,
}: AuthShellProps) {
  const gallery = [primaryImage, ...secondaryImages];

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:grid-cols-2">
        <div className="grid h-32 grid-cols-3 gap-px bg-border lg:hidden">
          {gallery.map((image, index) => (
            <div key={image.src} className="relative overflow-hidden bg-muted">
              <Image
                src={image}
                alt=""
                fill
                sizes="33vw"
                priority={index === 0}
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>

        <aside className="hidden bg-border lg:block">
          <div className="grid h-full grid-cols-3 gap-px">
            <div className="relative col-span-2 overflow-hidden bg-muted">
              <Image
                src={primaryImage}
                alt=""
                fill
                priority
                sizes="20vw"
                className="object-cover object-top"
              />
            </div>
            <div className="grid grid-rows-2 gap-px">
              {secondaryImages.map((image) => (
                <div key={image.src} className="relative overflow-hidden bg-muted">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="10vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex flex-col bg-card">
          <header className="border-b border-border px-6 sm:px-10">
            <div className="mx-auto flex w-full max-w-md items-center justify-between gap-4 py-4">
              <Link
                href="/"
                className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Image
                  src={brandAssets.logo}
                  alt=""
                  width={32}
                  height={32}
                  priority
                  className="size-8 rounded-lg"
                />
                <span className="font-heading text-xl font-bold text-ink">
                  {sharedContent.brandName}
                </span>
              </Link>
              {backHref ? (
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <ArrowLeft className="size-4" />
                  {backLabel}
                </Link>
              ) : null}
            </div>
          </header>

          <main className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
            <div className="flex w-full max-w-md flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="font-heading text-3xl font-bold text-ink">
                  {title}
                </h1>
                {subtitle ? (
                  <div className="text-pretty text-base text-muted-foreground">
                    {subtitle}
                  </div>
                ) : null}
              </div>

              {children}

              {footer ? (
                <div className="text-sm text-muted-foreground">{footer}</div>
              ) : null}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
