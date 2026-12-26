"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  LifeBuoyIcon,
  MegaphoneIcon,
  ShieldAlertIcon,
  UserCheckIcon,
  VoteIcon,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  useGetComplaints,
  useGetHelpdeskTickets,
  useGetMyAmenityBookings,
  useGetNotices,
  useGetPolls,
  useGetVisitors,
} from "@repo/operations";
import { VISITOR_TYPE_OPTIONS } from "@repo/schema";
import { InfoSection } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatDate } from "@/lib/format";

const issuesChartConfig = {
  helpdesk: {
    label: "Helpdesk",
    color: "var(--primary)",
  },
  complaints: {
    label: "Complaints",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const visitorTypeChartConfig = {
  count: {
    label: "Visitors",
  },
  guest: {
    label: "Guest",
    color: "var(--chart-1)",
  },
  delivery: {
    label: "Delivery",
    color: "var(--chart-2)",
  },
  cab: {
    label: "Cab",
    color: "var(--chart-3)",
  },
  service_staff: {
    label: "Service Staff",
    color: "var(--chart-4)",
  },
  resident: {
    label: "Resident",
    color: "var(--chart-5)",
  },
  family_member: {
    label: "Family",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const VISITOR_COLORS: Record<string, string> = {
  guest: "var(--chart-1)",
  delivery: "var(--chart-2)",
  cab: "var(--chart-3)",
  service_staff: "var(--chart-4)",
  resident: "var(--chart-5)",
  family_member: "var(--primary)",
};

export function DashboardInsights() {
  const { data: tickets = [] } = useGetHelpdeskTickets();
  const { data: complaints = [] } = useGetComplaints();
  const { data: bookings = [] } = useGetMyAmenityBookings();
  const { data: visitors = [] } = useGetVisitors();
  const { data: notices = [] } = useGetNotices();
  const { data: polls = [] } = useGetPolls();

  const statusChartData = [
    {
      status: "Open",
      helpdesk: tickets.filter((t) => t.status === "OPEN").length,
      complaints: complaints.filter((c) => c.status === "PENDING").length,
    },
    {
      status: "In Progress",
      helpdesk: tickets.filter((t) => t.status === "IN_PROGRESS").length,
      complaints: complaints.filter((c) => c.status === "IN_PROGRESS").length,
    },
    {
      status: "Resolved",
      helpdesk: tickets.filter((t) => t.status === "RESOLVED").length,
      complaints: complaints.filter((c) => c.status === "RESOLVED").length,
    },
    {
      status: "Rejected",
      helpdesk: tickets.filter((t) => t.status === "REJECTED").length,
      complaints: complaints.filter((c) => c.status === "REJECTED").length,
    },
  ];

  const visitorTypeData = VISITOR_TYPE_OPTIONS.map((opt) => ({
    type: opt.value,
    label: opt.label,
    count: visitors.filter((v) => v.type === opt.value).length,
    fill: VISITOR_COLORS[opt.value] ?? "var(--primary)",
  })).filter((item) => item.count > 0);

  const attentionItems = [
    ...tickets
      .filter((t) => t.status === "OPEN" || t.status === "IN_PROGRESS")
      .slice(0, 3)
      .map((t) => ({
        id: `ticket-${t.ticketId}`,
        title: t.subject,
        meta: `Helpdesk · ${t.status === "OPEN" ? "Open" : "In Progress"}`,
        href: `/helpdesk/${t.ticketId}`,
      })),
    ...complaints
      .filter((c) => c.status === "PENDING" || c.status === "IN_PROGRESS")
      .slice(0, 3)
      .map((c) => ({
        id: `complaint-${c.complaintId}`,
        title: c.subject,
        meta: `Complaint · ${c.status === "PENDING" ? "Pending" : "In Progress"}`,
        href: `/complaints/${c.complaintId}`,
      })),
  ].slice(0, 5);

  const activeBookings = bookings
    .filter((b) => b.status === "CONFIRMED" || b.status === "PENDING")
    .slice(0, 4);

  const recentNotices = notices
    .filter((n) => n.status === "published")
    .slice(0, 3);

  const activePolls = polls
    .filter((p) => p.status === "published")
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <InfoSection
          icon={<LifeBuoyIcon />}
          title="Helpdesk & Complaints by Status"
          description="Distribution of maintenance tickets and resident complaints."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/helpdesk" />}
            >
              <span>View all</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          <ChartContainer config={issuesChartConfig} className="h-60 w-full">
            <BarChart data={statusChartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="status"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="helpdesk"
                fill="var(--color-helpdesk)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="complaints"
                fill="var(--color-complaints)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </InfoSection>

        <InfoSection
          icon={<UserCheckIcon />}
          title="Visitors by Type"
          description="Breakdown of gate passes across guests, deliveries, cabs, and staff."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/visitors" />}
            >
              <span>Visitors</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          {visitorTypeData.length === 0 ? (
            <div className="flex h-60 items-center justify-center text-sm text-muted-foreground">
              No visitor passes recorded yet.
            </div>
          ) : (
            <div className="grid items-center gap-4 sm:grid-cols-2">
              <ChartContainer
                config={visitorTypeChartConfig}
                className="mx-auto aspect-square h-56 w-full max-w-56"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={visitorTypeData}
                    dataKey="count"
                    nameKey="label"
                    innerRadius={52}
                    outerRadius={82}
                    strokeWidth={2}
                  >
                    {visitorTypeData.map((entry) => (
                      <Cell key={entry.type} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>

              <div className="flex flex-col gap-2">
                {visitorTypeData.map((item) => (
                  <div
                    key={item.type}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="text-muted-foreground">{item.label}</span>
                    </div>
                    <span className="font-medium tabular-nums text-foreground">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </InfoSection>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <InfoSection
          icon={<ShieldAlertIcon />}
          title="Needs Attention"
          description="Open helpdesk tickets and pending complaints."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/complaints" />}
            >
              <span>Complaints</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          {attentionItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              All helpdesk tickets and complaints are resolved.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {attentionItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm transition-colors hover:bg-muted/60"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {item.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.meta}
                    </span>
                  </div>
                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>
          )}
        </InfoSection>

        <InfoSection
          icon={<CalendarCheckIcon />}
          title="Active Amenity Bookings"
          description="Pending and confirmed facility reservations."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/amenities/bookings" />}
            >
              <span>Bookings</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          {activeBookings.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No active amenity bookings right now.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {activeBookings.map((booking) => (
                <div
                  key={booking.bookingId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {booking.amenity?.name ?? "Amenity"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(booking.startTime, { month: "short" })}
                    </span>
                  </div>
                  <Badge variant="outline">{booking.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </InfoSection>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <InfoSection
          icon={<MegaphoneIcon />}
          title="Recent Notices"
          description="Latest published announcements sent to residents and guards."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/notices" />}
            >
              <span>Notices</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          {recentNotices.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No published notices yet.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {recentNotices.map((notice) => (
                <div
                  key={notice.noticeId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {notice.title}
                    </span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {notice.description}
                    </span>
                  </div>
                  {notice.publishedOn ? (
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {formatDate(notice.publishedOn, { month: "short" })}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </InfoSection>

        <InfoSection
          icon={<VoteIcon />}
          title="Active Polls"
          description="Open society polls collecting votes."
          actions={
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/polls" />}
            >
              <span>Polls</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          }
        >
          {activePolls.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No active polls right now.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {activePolls.map((poll) => (
                <Link
                  key={poll.pollId}
                  href={`/polls/${poll.pollId}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm transition-colors hover:bg-muted/60"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">
                      {poll.question}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Expires {formatDate(poll.expiresAt, { month: "short" })}
                    </span>
                  </div>
                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>
          )}
        </InfoSection>
      </div>
    </div>
  );
}
