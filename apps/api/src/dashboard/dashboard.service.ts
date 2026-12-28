import { Injectable } from '@nestjs/common';
import {
  VISITOR_TYPE_OPTIONS,
  type DashboardOverviewData,
  type UserRole,
} from '@repo/schema';
import { AmenityBookingService } from '../amenity-booking/amenity-booking.service';
import { AmenityService } from '../amenity/amenity.service';
import { ComplaintService } from '../complaint/complaint.service';
import { GuardService } from '../guard/guard.service';
import { HelpdeskTicketService } from '../helpdesk-ticket/helpdesk-ticket.service';
import { NoticeService } from '../notice/notice.service';
import { PollService } from '../poll/poll.service';
import { ResidentService } from '../resident/resident.service';
import { VisitorService } from '../visitor/visitor.service';

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function settledList<T>(result: PromiseSettledResult<T[]>): T[] {
  return result.status === 'fulfilled' ? result.value : [];
}

@Injectable()
export class DashboardService {
  constructor(
    private readonly residentService: ResidentService,
    private readonly guardService: GuardService,
    private readonly visitorService: VisitorService,
    private readonly helpdeskTicketService: HelpdeskTicketService,
    private readonly complaintService: ComplaintService,
    private readonly amenityService: AmenityService,
    private readonly amenityBookingService: AmenityBookingService,
    private readonly noticeService: NoticeService,
    private readonly pollService: PollService,
  ) {}

  async getOverview(
    societyId: string,
    role: UserRole,
    userId: string,
    days = 90,
  ): Promise<DashboardOverviewData> {
    const safeDays = Math.min(Math.max(days, 1), 90);

    const [
      residentsRes,
      guardsRes,
      visitorsRes,
      logsRes,
      ticketsRes,
      complaintsRes,
      amenitiesRes,
      bookingsRes,
      noticesRes,
      pollsRes,
    ] = await Promise.allSettled([
      this.residentService.findAll(societyId),
      this.guardService.findAll(societyId),
      this.visitorService.findAll(societyId, role, userId),
      this.visitorService.findAllLogs(societyId, role, userId),
      this.helpdeskTicketService.findAll(societyId, role, { userId }),
      this.complaintService.findAll(societyId, role, { userId }),
      this.amenityService.findAll(societyId),
      this.amenityBookingService.findBySociety(societyId),
      this.noticeService.findAll(societyId, role, { userId }),
      this.pollService.findAll(societyId, role, { userId }),
    ]);

    const residents = settledList(residentsRes);
    const guards = settledList(guardsRes);
    const visitors = settledList(visitorsRes);
    const logs = settledList(logsRes);
    const tickets = settledList(ticketsRes);
    const complaints = settledList(complaintsRes);
    const amenities = settledList(amenitiesRes);
    const bookings = settledList(bookingsRes);
    const notices = settledList(noticesRes);
    const polls = settledList(pollsRes);

    const amenityNameMap = new Map(amenities.map((a) => [a.amenityId, a.name]));

    const owners = residents.filter(
      (r) => r.ownershipStatus === 'OWNER',
    ).length;
    const tenants = residents.length - owners;
    const activeGuards = guards.filter((g) => g.status === 'ACTIVE').length;
    const activeVisitors = visitors.filter(
      (v) => v.status === 'approved' || v.status === 'active',
    ).length;
    const openTickets = tickets.filter(
      (t) => t.status === 'OPEN' || t.status === 'IN_PROGRESS',
    ).length;
    const openComplaints = complaints.filter(
      (c) => c.status === 'PENDING' || c.status === 'IN_PROGRESS',
    ).length;

    const now = new Date();
    const buckets = new Map<string, { entries: number; exits: number }>();
    for (let i = safeDays - 1; i >= 0; i--) {
      const day = new Date(now);
      day.setDate(day.getDate() - i);
      buckets.set(toDateKey(day), { entries: 0, exits: 0 });
    }

    for (const log of logs) {
      for (const entry of log.entries ?? []) {
        if (entry.enteredAt) {
          const bucket = buckets.get(toDateKey(new Date(entry.enteredAt)));
          if (bucket) bucket.entries += 1;
        }
        if (entry.exitedAt) {
          const bucket = buckets.get(toDateKey(new Date(entry.exitedAt)));
          if (bucket) bucket.exits += 1;
        }
      }
    }

    const gateActivity = Array.from(buckets.entries()).map(
      ([date, counts]) => ({
        date,
        entries: counts.entries,
        exits: counts.exits,
      }),
    );

    const issuesByStatus = [
      {
        status: 'Open',
        helpdesk: tickets.filter((t) => t.status === 'OPEN').length,
        complaints: complaints.filter((c) => c.status === 'PENDING').length,
      },
      {
        status: 'In Progress',
        helpdesk: tickets.filter((t) => t.status === 'IN_PROGRESS').length,
        complaints: complaints.filter((c) => c.status === 'IN_PROGRESS').length,
      },
      {
        status: 'Resolved',
        helpdesk: tickets.filter((t) => t.status === 'RESOLVED').length,
        complaints: complaints.filter((c) => c.status === 'RESOLVED').length,
      },
      {
        status: 'Rejected',
        helpdesk: tickets.filter((t) => t.status === 'REJECTED').length,
        complaints: complaints.filter((c) => c.status === 'REJECTED').length,
      },
    ];

    const visitorsByType = VISITOR_TYPE_OPTIONS.map((opt) => ({
      type: opt.value,
      label: opt.label,
      count: visitors.filter((v) => v.type === opt.value).length,
    })).filter((item) => item.count > 0);

    const attentionItems = [
      ...tickets
        .filter((t) => t.status === 'OPEN' || t.status === 'IN_PROGRESS')
        .slice(0, 3)
        .map((t) => ({
          id: `ticket-${t.ticketId}`,
          title: t.subject,
          meta: `Helpdesk · ${t.status === 'OPEN' ? 'Open' : 'In Progress'}`,
          href: `/helpdesk/${t.ticketId}`,
        })),
      ...complaints
        .filter((c) => c.status === 'PENDING' || c.status === 'IN_PROGRESS')
        .slice(0, 3)
        .map((c) => ({
          id: `complaint-${c.complaintId}`,
          title: c.subject,
          meta: `Complaint · ${c.status === 'PENDING' ? 'Pending' : 'In Progress'}`,
          href: `/complaints/${c.complaintId}`,
        })),
    ].slice(0, 5);

    const activeBookings = bookings
      .filter((b) => b.status === 'CONFIRMED' || b.status === 'PENDING')
      .slice(0, 4)
      .map((b) => ({
        bookingId: b.bookingId,
        amenityName: amenityNameMap.get(b.amenityId) ?? 'Amenity',
        startTime:
          typeof b.startTime === 'string'
            ? b.startTime
            : new Date(b.startTime).toISOString(),
        status: b.status,
      }));

    const recentNotices = notices
      .filter((n) => n.status === 'published')
      .slice(0, 3)
      .map((n) => ({
        noticeId: n.noticeId,
        title: n.title,
        description: n.description,
        publishedOn: n.publishedOn
          ? typeof n.publishedOn === 'string'
            ? n.publishedOn
            : new Date(n.publishedOn).toISOString()
          : undefined,
      }));

    const activePolls = polls
      .filter((p) => p.status === 'published')
      .slice(0, 3)
      .map((p) => ({
        pollId: p.pollId,
        question: p.question,
        expiresAt:
          typeof p.expiresAt === 'string'
            ? p.expiresAt
            : new Date(p.expiresAt).toISOString(),
      }));

    return {
      summary: {
        residents: { total: residents.length, owners, tenants },
        guards: { total: guards.length, active: activeGuards },
        visitors: { total: visitors.length, active: activeVisitors },
        issues: { openTickets, openComplaints },
      },
      gateActivity,
      issuesByStatus,
      visitorsByType,
      attentionItems,
      activeBookings,
      recentNotices,
      activePolls,
    };
  }
}
