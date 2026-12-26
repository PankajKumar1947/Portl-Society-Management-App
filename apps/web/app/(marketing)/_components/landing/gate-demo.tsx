"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Clock3,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Truck,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { gateDemoContent } from "@/content/landing";
import { illustrations } from "@/lib/assets";

type GateStatus = "pending" | "approved" | "denied";

export function GateDemo() {
  const [status, setStatus] = useState<GateStatus>("pending");

  return (
    <div className="relative mx-auto w-full max-w-105">
      <div
        className="absolute -inset-5 -z-10 -rotate-3 rounded-3xl bg-accent/70"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-8 -right-4 -z-10 size-32 rounded-full bg-primary/35 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-card/80 bg-card shadow-2xl">
        <Image
          src={illustrations.residentHome}
          alt={gateDemoContent.imageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 90vw"
          className="object-cover object-top"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-ink/35 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-card/60 bg-card/90 px-3 py-1.5 text-sm font-semibold text-ink shadow-sm backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          {gateDemoContent.liveLabel}
        </div>

        <div className="animate-float-slow absolute right-4 top-16 hidden items-center gap-2 rounded-2xl border border-card/60 bg-card/90 px-3 py-2 text-sm font-semibold text-ink shadow-lg backdrop-blur sm:flex">
          <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-ink">
            <QrCode className="size-4" />
          </span>
          {gateDemoContent.passLabel}
        </div>

        <div className="absolute inset-x-4 bottom-4">
          <div
            aria-live="polite"
            className="rounded-2xl border border-border/80 bg-card/95 p-4 shadow-xl backdrop-blur-md"
          >
            {status === "pending" && (
              <div>
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                    <Truck className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-muted-foreground">
                      {gateDemoContent.requestLabel}
                    </p>
                    <p className="truncate font-heading text-base font-bold text-ink">
                      {gateDemoContent.visitorName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock3 className="size-4" />
                      {gateDemoContent.sentTo}
                    </p>
                  </div>
                  <span className="rounded-full bg-warning/15 px-2 py-1 text-sm font-semibold text-warning">
                    {gateDemoContent.waitingLabel}
                  </span>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button
                    type="button"
                    onClick={() => setStatus("approved")}
                    className="h-10 flex-1 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/85"
                  >
                    <ShieldCheck />
                    {gateDemoContent.approveLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStatus("denied")}
                    className="h-10 rounded-xl px-4 text-sm font-semibold"
                  >
                    {gateDemoContent.denyLabel}
                  </Button>
                </div>
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {gateDemoContent.helper}
                </p>
              </div>
            )}

            {status === "approved" && (
              <div>
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                    <CheckCircle2 className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-success">
                      {gateDemoContent.approvedTitle}
                    </p>
                    <p className="font-heading text-base font-bold text-ink">
                      {gateDemoContent.approvedHeading}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {gateDemoContent.approvedDetail}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("pending")}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <RotateCcw className="size-4" />
                  {gateDemoContent.replayLabel}
                </button>
              </div>
            )}

            {status === "denied" && (
              <div>
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-danger/15 text-danger">
                    <XCircle className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-danger">
                      {gateDemoContent.deniedTitle}
                    </p>
                    <p className="font-heading text-base font-bold text-ink">
                      {gateDemoContent.deniedHeading}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {gateDemoContent.deniedDetail}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("pending")}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <RotateCcw className="size-4" />
                  {gateDemoContent.replayLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
