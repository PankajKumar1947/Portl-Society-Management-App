"use client";

import { useState, type ReactNode } from "react";
import {
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  CheckCircle2,
  LogOut,
  Megaphone,
  QrCode,
  ScanLine,
  Search,
  Shield,
  Smartphone,
  UserPlus,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { rolesSectionContent } from "@/content/landing";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const roleIcons = {
  resident: Smartphone,
  guard: Shield,
  admin: Building2,
} as const;

const residentTileIcons = {
  visitors: Users,
  amenities: CalendarDays,
  notices: Megaphone,
  helpdesk: Wrench,
  polls: BarChart3,
  payments: Wallet,
} as const;

const guardActionIcons = {
  scan: ScanLine,
  exit: LogOut,
} as const;

type RoleId = keyof typeof roleIcons;

function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-95">
      <div
        className="absolute inset-4 -z-10 rounded-3xl bg-primary/25 blur-2xl"
        aria-hidden="true"
      />
      <div className="rounded-3xl border-8 border-ink bg-background p-3 shadow-2xl">
        <div className="rounded-3xl bg-card p-4">
          <div
            className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-ink/15"
            aria-hidden="true"
          />
          {children}
        </div>
      </div>
    </div>
  );
}

function ResidentVisual() {
  const content = rolesSectionContent.visuals.resident;

  return (
    <DeviceFrame>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{content.greeting}</p>
          <p className="font-heading text-lg font-bold text-ink">
            {content.name}
          </p>
        </div>
        <span className="relative flex size-9 items-center justify-center rounded-full bg-background text-ink">
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary" />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {content.tiles.map((tile) => {
          const TileIcon = residentTileIcons[tile.key];

          return (
            <div
              key={tile.key}
              className="relative flex flex-col items-center gap-1.5 rounded-2xl bg-background px-2 py-3 text-center"
            >
              {"badge" in tile && tile.badge ? (
                <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {tile.badge}
                </span>
              ) : null}
              <TileIcon className="size-4 text-ink" />
              <span className="text-sm font-semibold text-foreground">
                {tile.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 rounded-2xl border border-warning/25 bg-warning/10 p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="size-4 text-warning" />
            <div>
              <p className="text-sm font-semibold text-ink">
                {content.maintenance.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {content.maintenance.detail}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-warning px-2 py-0.5 text-sm font-bold text-primary-foreground">
            {content.maintenance.action}
          </span>
        </div>
      </div>

      <div className="mt-2 rounded-2xl bg-accent/60 p-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-ink">
              {content.booking.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {content.booking.detail}
            </p>
          </div>
          <span className="rounded-full bg-success/15 px-2 py-0.5 text-sm font-bold text-success">
            {content.booking.status}
          </span>
        </div>
      </div>
    </DeviceFrame>
  );
}

function GuardVisual() {
  const content = rolesSectionContent.visuals.guard;

  return (
    <DeviceFrame>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-primary">
            <Shield className="size-4" />
          </span>
          <div>
            <p className="font-heading text-base font-bold text-ink">
              {content.gateName}
            </p>
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" />
              {content.shiftLabel}
            </p>
          </div>
        </div>
        <QrCode className="size-5 text-muted-foreground" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {content.stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-background p-3">
            <p className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-primary p-3.5 text-primary-foreground">
        <span className="flex size-9 items-center justify-center rounded-xl bg-card/40">
          <UserPlus className="size-4" />
        </span>
        <div>
          <p className="text-base font-bold">{content.primaryAction.title}</p>
          <p className="text-sm opacity-70">{content.primaryAction.subtitle}</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {content.actions.map((action) => {
          const ActionIcon = guardActionIcons[action.key];

          return (
            <div
              key={action.key}
              className="flex flex-col gap-1.5 rounded-2xl border border-border p-3"
            >
              <ActionIcon className="size-4 text-ink" />
              <p className="text-sm font-semibold text-ink">{action.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-xl bg-background px-3 py-2.5 text-sm text-muted-foreground">
        <Search className="size-4" />
        {content.searchPlaceholder}
      </div>
    </DeviceFrame>
  );
}

function AdminVisual() {
  const content = rolesSectionContent.visuals.admin;

  return (
    <DeviceFrame>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-primary">
            <Building2 className="size-4" />
          </span>
          <div>
            <p className="font-heading text-base font-bold text-ink">
              {content.panelTitle}
            </p>
            <p className="text-sm text-muted-foreground">
              {content.societyName}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-accent px-2 py-1 text-sm font-bold text-ink">
          {content.roleLabel}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {content.stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-background p-2.5">
            <p className="font-heading text-xl font-bold text-ink">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-border">
        <div className="grid grid-cols-[auto_1fr_auto] gap-2 bg-background px-3 py-2 text-sm font-semibold text-muted-foreground">
          {content.columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>
        {content.rows.map((row) => (
          <div
            key={row.flat}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-t border-border px-3 py-2.5 text-sm"
          >
            <span className="font-bold text-ink">{row.flat}</span>
            <span className="truncate text-foreground">{row.resident}</span>
            <span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-sm font-bold",
                  row.status === "Active"
                    ? "bg-success/15 text-success"
                    : "bg-warning/20 text-foreground"
                )}
              >
                {row.status}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl bg-accent/60 px-3 py-2.5 text-sm font-semibold text-ink">
        <CheckCircle2 className="size-4 text-ink" />
        {content.syncedLabel}
      </div>
    </DeviceFrame>
  );
}

const roleVisuals: Record<RoleId, ReactNode> = {
  resident: <ResidentVisual />,
  guard: <GuardVisual />,
  admin: <AdminVisual />,
};

export function RoleShowcase() {
  const [activeRole, setActiveRole] = useState<RoleId>("resident");
  const current =
    rolesSectionContent.tabs.find((tab) => tab.id === activeRole) ??
    rolesSectionContent.tabs[0];

  return (
    <section id="roles" className="border-y border-border bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title={rolesSectionContent.title}
          description={rolesSectionContent.description}
        />

        <div
          role="tablist"
          aria-label={rolesSectionContent.tablistAria}
          className="mx-auto mt-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-background p-1.5"
        >
          {rolesSectionContent.tabs.map((tab) => {
            const TabIcon = roleIcons[tab.id];

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`role-tab-${tab.id}`}
                aria-selected={activeRole === tab.id}
                aria-controls={`role-panel-${tab.id}`}
                onClick={() => setActiveRole(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  activeRole === tab.id
                    ? "bg-ink text-background"
                    : "text-muted-foreground hover:bg-accent hover:text-ink"
                )}
              >
                <TabIcon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`role-panel-${current.id}`}
          aria-labelledby={`role-tab-${current.id}`}
          className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16"
        >
          <div>
            <h3 className="max-w-xl text-balance font-heading text-2xl font-bold text-ink sm:text-3xl lg:text-4xl">
              {current.title}
            </h3>
            <p className="mt-4 max-w-lg text-base text-muted-foreground">
              {current.description}
            </p>

            <ul className="mt-7 space-y-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ink" />
                  <span className="text-base text-foreground">{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 inline-flex rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground">
              {current.footnote}
            </p>
          </div>

          <div>{roleVisuals[current.id]}</div>
        </div>
      </div>
    </section>
  );
}
