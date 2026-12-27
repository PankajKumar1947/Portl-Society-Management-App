import z from "zod";

export const dashboardQuerySchema = z.object({
  days: z.coerce.number().int().min(1).max(90).default(90),
});

export const dashboardSummarySchema = z.object({
  residents: z.object({
    total: z.number().nonnegative(),
    owners: z.number().nonnegative(),
    tenants: z.number().nonnegative(),
  }),
  guards: z.object({
    total: z.number().nonnegative(),
    active: z.number().nonnegative(),
  }),
  visitors: z.object({
    total: z.number().nonnegative(),
    active: z.number().nonnegative(),
  }),
  issues: z.object({
    openTickets: z.number().nonnegative(),
    openComplaints: z.number().nonnegative(),
  }),
});

export const dashboardGateActivityPointSchema = z.object({
  date: z.string(),
  entries: z.number().nonnegative(),
  exits: z.number().nonnegative(),
});

export const dashboardIssueStatusPointSchema = z.object({
  status: z.string(),
  helpdesk: z.number().nonnegative(),
  complaints: z.number().nonnegative(),
});

export const dashboardVisitorTypePointSchema = z.object({
  type: z.string(),
  label: z.string(),
  count: z.number().nonnegative(),
});

export const dashboardAttentionItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  meta: z.string(),
  href: z.string(),
});

export const dashboardBookingItemSchema = z.object({
  bookingId: z.string(),
  amenityName: z.string(),
  startTime: z.string(),
  status: z.string(),
});

export const dashboardNoticeItemSchema = z.object({
  noticeId: z.string(),
  title: z.string(),
  description: z.string(),
  publishedOn: z.string().optional(),
});

export const dashboardPollItemSchema = z.object({
  pollId: z.string(),
  question: z.string(),
  expiresAt: z.string(),
});

export const dashboardOverviewSchema = z.object({
  summary: dashboardSummarySchema,
  gateActivity: z.array(dashboardGateActivityPointSchema),
  issuesByStatus: z.array(dashboardIssueStatusPointSchema),
  visitorsByType: z.array(dashboardVisitorTypePointSchema),
  attentionItems: z.array(dashboardAttentionItemSchema),
  activeBookings: z.array(dashboardBookingItemSchema),
  recentNotices: z.array(dashboardNoticeItemSchema),
  activePolls: z.array(dashboardPollItemSchema),
});
