import Image from "next/image";
import Link from "next/link";
import { footerContent, navLinks, sharedContent } from "@/content/landing";
import { brandAssets } from "@/lib/assets";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label={sharedContent.homeAria}
        >
          <Image
            src={brandAssets.logo}
            alt=""
            width={36}
            height={36}
            className="size-8 rounded-lg"
          />
          <Image
            src={brandAssets.logoText}
            alt={sharedContent.brandName}
            className="h-6 w-auto"
            sizes="57px"
          />
        </Link>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
          aria-label={footerContent.navAria}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-muted-foreground">
          {footerContent.copyright}
        </p>
      </div>
    </footer>
  );
}
