"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  society: "Society",
  towers: "Towers",
  residents: "Residents",
  guards: "Guards",
  visitors: "Visitors",
  amenities: "Amenities",
  notices: "Notices",
  polls: "Polls",
  socials: "Socials",
  helpdesk: "Helpdesk",
  complaints: "Complaints",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
  support: "Support",
  create: "Create",
  bookings: "Bookings",
  logs: "Logs",
  scan: "Scan",
  passes: "Passes",
  family: "Family",
  vehicles: "Vehicles",
};

const NON_ROUTABLE_SEGMENTS = new Set(["flats"]);

type Crumb = {
  label: string;
  href: string;
};

function formatSegmentLabel(
  segment: string,
  prevSegment: string | undefined,
  isLast: boolean,
): string {
  const known = SEGMENT_LABELS[segment];
  if (known) return known;

  if (prevSegment === "towers") {
    return isLast ? "Tower Details" : "Tower";
  }
  if (prevSegment === "flats") {
    return isLast ? "Flat Details" : "Flat";
  }
  if (prevSegment === "residents") {
    return isLast ? "Resident Details" : "Resident";
  }
  if (prevSegment === "guards") {
    return isLast ? "Guard Details" : "Guard";
  }
  if (prevSegment === "visitors") {
    return isLast ? "Visitor Pass" : "Visitor";
  }
  if (prevSegment === "amenities") {
    return isLast ? "Amenity Details" : "Amenity";
  }
  if (prevSegment === "bookings") {
    return isLast ? "Booking Details" : "Booking";
  }
  if (prevSegment === "polls") {
    return isLast ? "Poll Details" : "Poll";
  }
  if (prevSegment === "helpdesk") {
    return isLast ? "Ticket Details" : "Ticket";
  }
  if (prevSegment === "complaints") {
    return isLast ? "Complaint Details" : "Complaint";
  }
  if (isLast) {
    return "Details";
  }
  return segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function SiteBreadcrumb({ fallbackTitle }: { fallbackTitle: string }) {
  const pathname = usePathname();
  const rawSegments = pathname.split("/").filter(Boolean);

  const crumbs: Crumb[] = [];
  let accumulatedPath = "";

  rawSegments.forEach((segment, index) => {
    accumulatedPath += `/${segment}`;
    if (NON_ROUTABLE_SEGMENTS.has(segment)) {
      return;
    }

    const isLast = index === rawSegments.length - 1;
    const prevSegment = rawSegments[index - 1];
    crumbs.push({
      label: formatSegmentLabel(segment, prevSegment, isLast),
      href: accumulatedPath,
    });
  });

  if (crumbs.length === 0) {
    crumbs.push({ label: fallbackTitle, href: "/dashboard" });
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <Fragment key={crumb.href}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="text-base font-medium">
                    {crumb.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    className="text-base"
                    render={<Link href={crumb.href} />}
                  >
                    {crumb.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
