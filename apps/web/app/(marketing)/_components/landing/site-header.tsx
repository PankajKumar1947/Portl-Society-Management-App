"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  headerContent,
  navLinks,
  sharedContent,
} from "@/content/landing";
import { brandAssets } from "@/lib/assets";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label={sharedContent.homeAria}
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={brandAssets.logo}
            alt=""
            width={40}
            height={40}
            priority
            className="size-9 rounded-xl"
          />
          <span className="font-heading text-2xl font-bold text-ink">
            {sharedContent.brandName}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-border bg-card/80 p-1 md:flex"
          aria-label={headerContent.primaryNavAria}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-ink focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            nativeButton={false}
            render={<a href={headerContent.ctaHref} />}
            className="h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
          >
            {headerContent.ctaLabel}
            <ArrowUpRight />
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-ink md:hidden"
          aria-label={
            isOpen ? headerContent.menuCloseLabel : headerContent.menuOpenLabel
          }
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label={headerContent.mobileNavAria}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            nativeButton={false}
            render={
              <a
                href={headerContent.ctaHref}
                onClick={() => setIsOpen(false)}
              />
            }
            className="mt-3 h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/85"
          >
            {headerContent.ctaLabel}
            <ArrowUpRight />
          </Button>
        </div>
      )}
    </header>
  );
}
