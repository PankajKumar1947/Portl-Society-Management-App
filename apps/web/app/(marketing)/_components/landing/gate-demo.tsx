"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Package,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { gateDemoContent as content } from "@/content/landing";
import { illustrations } from "@/lib/assets";

const requests = {
  pending: {
    icon: Package,
    title: content.visitorName,
    detail: content.sentTo,
  },
  approved: {
    icon: CheckCircle2,
    title: content.approvedTitle,
    detail: content.approvedDetail,
  },
  denied: {
    icon: XCircle,
    title: content.deniedTitle,
    detail: content.deniedDetail,
  },
};

export function GateDemo() {
  const [status, setStatus] = useState<keyof typeof requests>("pending");
  const { icon: Icon, title, detail } = requests[status];

  return (
    <div className="relative isolate mx-auto w-full max-w-145 bg-background pb-16 sm:pb-0 lg:mr-0">
      <Image
        src={illustrations.community}
        alt={content.imageAlt}
        priority
        unoptimized
        className="w-full mix-blend-multiply"
      />
      <div className="animate-float-slow absolute top-[12%] -right-2 flex items-center gap-2 rounded-full bg-card py-2 pr-4 pl-2 text-xs font-semibold text-ink shadow-[0_8px_32px_#2528331c] sm:-right-4 sm:text-sm">
        <span className="grid size-8 place-items-center rounded-full bg-primary">
          <ShieldCheck className="size-5" />
        </span>
        {content.passLabel}
      </div>
      <div className="absolute bottom-0 left-0 w-64 max-w-full rounded-3xl border border-white bg-card/95 p-4 text-ink shadow-[0_12px_42px_#25283324] backdrop-blur-md sm:bottom-[7%] sm:-left-8 sm:w-70 sm:p-5">
        <div aria-live="polite" className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent">
            <Icon className="size-6" />
          </span>
          <div>
            <p className="font-heading text-lg font-semibold">{title}</p>
            <p className="text-xs text-muted-foreground">{detail}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {status === "pending" ? (
            <>
              <Button
                variant="outline"
                onClick={() => setStatus("denied")}
                className="h-10 flex-1 rounded-full bg-transparent font-semibold"
              >
                {content.denyLabel}
              </Button>
              <Button
                onClick={() => setStatus("approved")}
                className="h-10 flex-[1.4] rounded-full font-semibold"
              >
                {content.approveLabel}
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              onClick={() => setStatus("pending")}
              className="h-10 w-full rounded-full"
            >
              <RotateCcw />
              {content.replayLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
