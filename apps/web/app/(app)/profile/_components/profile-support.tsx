"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  GlobeIcon,
  LifeBuoyIcon,
  MailIcon,
  PhoneIcon,
  ShieldAlertIcon,
} from "lucide-react";
import { useGetMySociety } from "@repo/operations";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton } from "@/components/status-state";
import { Button } from "@/components/ui/button";

export function ProfileSupport() {
  const { data: society, isLoading } = useGetMySociety();

  if (isLoading && !society) {
    return <PageLoadingSkeleton />;
  }

  return (
    <div className="flex flex-col gap-6">
      <InfoGrid columns={2}>
        <InfoSection
          icon={<PhoneIcon />}
          title="Society Support"
          description={
            society?.societyName
              ? `Contact ${society.societyName} management office.`
              : "Contact your society management office."
          }
        >
          <InfoGrid columns={1}>
            <InfoField
              icon={<MailIcon />}
              label="Support email"
              value={society?.supportMail || society?.primaryContactEmail}
              emptyFallback="Not configured"
            />
            <InfoField
              icon={<PhoneIcon />}
              label="Support phone"
              value={society?.supportCall || society?.primaryContactNumber}
              emptyFallback="Not configured"
            />
            <InfoField
              icon={<GlobeIcon />}
              label="Website"
              value={society?.website}
              emptyFallback="Not configured"
            />
            <InfoField
              label="Primary contact"
              value={society?.primaryContactName}
              emptyFallback="—"
            />
          </InfoGrid>
        </InfoSection>

        <InfoSection
          icon={<LifeBuoyIcon />}
          title="Quick Actions"
          description="Raise a maintenance request or file a society complaint."
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">
                  Helpdesk Tickets
                </span>
                <span className="text-xs text-muted-foreground">
                  Track maintenance, plumbing, electrical, or housekeeping requests.
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<Link href="/helpdesk" />}
              >
                <span>Open</span>
                <ArrowRightIcon className="size-3.5" />
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <ShieldAlertIcon className="size-4 text-muted-foreground" />
                  <span>Complaints</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  Report security, noise, or community issues to management.
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<Link href="/complaints" />}
              >
                <span>Open</span>
                <ArrowRightIcon className="size-3.5" />
              </Button>
            </div>
          </div>
        </InfoSection>
      </InfoGrid>
    </div>
  );
}
