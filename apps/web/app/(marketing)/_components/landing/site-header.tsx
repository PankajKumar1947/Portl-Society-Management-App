"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { headerContent, navLinks, sharedContent } from "@/content/landing";
import { brandAssets } from "@/lib/assets";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label={sharedContent.homeAria}
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={brandAssets.logo}
            alt=""
            width={40}
            height={40}
            priority
            className="size-11 rounded-xl"
          />
          <Image
            src={brandAssets.logoText}
            alt={sharedContent.brandName}
            className="h-8 w-auto"
            sizes="76px"
          />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex lg:gap-5"
          aria-label={headerContent.primaryNavAria}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-ink focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-7 md:flex">
          <Link
            href="/login"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-center text-sm font-semibold text-ink hover:underline"
          >
            Sign in
          </Link>
          <Button
            nativeButton={false}
            render={<a href={headerContent.ctaHref} />}
            variant="inverse"
            className="h-11 rounded-full px-5 text-sm font-semibold"
          >
            {headerContent.ctaLabel}
            <ArrowUpRight />
          </Button>
        </div>

        <Button
          type="button"
          className="size-10 rounded-xl md:hidden"
          aria-label={
            isOpen ? headerContent.menuCloseLabel : headerContent.menuOpenLabel
          }
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <nav
            className="flex flex-col gap-1"
            aria-label={headerContent.mobileNavAria}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Link
            href="/login"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-center text-sm font-semibold text-ink hover:underline"
          >
            Sign in
          </Link>
          <Button
            nativeButton={false}
            render={
              <a
                href={headerContent.ctaHref}
                onClick={() => setIsOpen(false)}
              />
            }
            className="mt-3 h-11 w-full rounded-xl text-sm font-semibold"
          >
            {headerContent.ctaLabel}
            <ArrowUpRight />
          </Button>
        </div>
      )}
    </header>
  );
}
