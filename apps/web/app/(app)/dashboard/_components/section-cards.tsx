"use client";

import {
  LifeBuoyIcon,
  ShieldCheckIcon,
  UserCheckIcon,
  UsersIcon,
} from "lucide-react";
import {
  useGetComplaints,
  useGetGuards,
  useGetHelpdeskTickets,
  useGetResidents,
  useGetVisitors,
} from "@repo/operations";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards() {
  const { data: residents = [], isLoading: loadingResidents } =
    useGetResidents();
  const { data: guards = [], isLoading: loadingGuards } = useGetGuards();
  const { data: visitors = [], isLoading: loadingVisitors } = useGetVisitors();
  const { data: tickets = [], isLoading: loadingTickets } =
    useGetHelpdeskTickets();
  const { data: complaints = [], isLoading: loadingComplaints } =
    useGetComplaints();

  const ownersCount = residents.filter(
    (r) => r.ownershipStatus === "OWNER",
  ).length;
  const tenantsCount = residents.length - ownersCount;
  const activeGuards = guards.filter((g) => g.status === "ACTIVE").length;
  const activeVisitors = visitors.filter(
    (v) => v.status === "approved" || v.status === "active",
  ).length;
  const openTickets = tickets.filter(
    (t) => t.status === "OPEN" || t.status === "IN_PROGRESS",
  ).length;
  const openComplaints = complaints.filter(
    (c) => c.status === "PENDING" || c.status === "IN_PROGRESS",
  ).length;

  const cards = [
    {
      id: "residents",
      label: "Total Residents",
      value: loadingResidents ? "—" : String(residents.length),
      badge: `${ownersCount} Owner${ownersCount === 1 ? "" : "s"}`,
      icon: UsersIcon,
      summary: `${ownersCount} owner${ownersCount === 1 ? "" : "s"} · ${tenantsCount} tenant${tenantsCount === 1 ? "" : "s"}`,
      detail: "Registered society residents",
    },
    {
      id: "guards",
      label: "Security Guards",
      value: loadingGuards ? "—" : String(guards.length),
      badge: `${activeGuards} On Duty`,
      icon: ShieldCheckIcon,
      summary: `${activeGuards} active guard${activeGuards === 1 ? "" : "s"}`,
      detail: `${guards.length - activeGuards} on leave or inactive`,
    },
    {
      id: "visitors",
      label: "Visitor Passes",
      value: loadingVisitors ? "—" : String(visitors.length),
      badge: `${activeVisitors} Active`,
      icon: UserCheckIcon,
      summary: `${activeVisitors} approved or active pass${activeVisitors === 1 ? "" : "es"}`,
      detail: "Across all society gates",
    },
    {
      id: "issues",
      label: "Open Issues",
      value:
        loadingTickets || loadingComplaints
          ? "—"
          : String(openTickets + openComplaints),
      badge: `${openTickets} Tickets`,
      icon: LifeBuoyIcon,
      summary: `${openTickets} helpdesk · ${openComplaints} complaints`,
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
