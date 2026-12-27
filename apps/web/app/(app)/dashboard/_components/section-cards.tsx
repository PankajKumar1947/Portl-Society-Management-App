"use client";

import {
  LifeBuoyIcon,
  ShieldCheckIcon,
  UserCheckIcon,
  UsersIcon,
} from "lucide-react";
import type { DashboardOverviewData } from "@repo/schema";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards({
  summary,
  isLoading = false,
}: {
  summary?: DashboardOverviewData["summary"];
  isLoading?: boolean;
}) {
  const residents = summary?.residents ?? { total: 0, owners: 0, tenants: 0 };
  const guards = summary?.guards ?? { total: 0, active: 0 };
  const visitors = summary?.visitors ?? { total: 0, active: 0 };
  const issues = summary?.issues ?? { openTickets: 0, openComplaints: 0 };

  const cards = [
    {
      id: "residents",
      label: "Total Residents",
      value: isLoading ? "—" : String(residents.total),
      badge: `${residents.owners} Owner${residents.owners === 1 ? "" : "s"}`,
      icon: UsersIcon,
      summary: `${residents.owners} owner${residents.owners === 1 ? "" : "s"} · ${residents.tenants} tenant${residents.tenants === 1 ? "" : "s"}`,
      detail: "Registered society residents",
    },
    {
      id: "guards",
      label: "Security Guards",
      value: isLoading ? "—" : String(guards.total),
      badge: `${guards.active} On Duty`,
      icon: ShieldCheckIcon,
      summary: `${guards.active} active guard${guards.active === 1 ? "" : "s"}`,
      detail: `${guards.total - guards.active} on leave or inactive`,
    },
    {
      id: "visitors",
      label: "Visitor Passes",
      value: isLoading ? "—" : String(visitors.total),
      badge: `${visitors.active} Active`,
      icon: UserCheckIcon,
      summary: `${visitors.active} approved or active pass${visitors.active === 1 ? "" : "es"}`,
      detail: "Across all society gates",
    },
    {
      id: "issues",
      label: "Open Issues",
      value: isLoading
        ? "—"
        : String(issues.openTickets + issues.openComplaints),
      badge: `${issues.openTickets} Tickets`,
      icon: LifeBuoyIcon,
      summary: `${issues.openTickets} helpdesk · ${issues.openComplaints} complaints`,
      detail: "Pending or in-progress items",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.id} className="@container/card">
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink">
                  <Icon className="size-4" />
                </div>
                <CardDescription>{card.label}</CardDescription>
              </div>
              <CardTitle className="text-2xl font-semibold tabular-nums @xs/card:text-3xl">
                {card.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">{card.badge}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 font-medium">{card.summary}</div>
              <div className="text-muted-foreground">{card.detail}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
