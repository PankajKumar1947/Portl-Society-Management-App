"use client";

import { useState } from "react";
import {
  Building2Icon,
  CalendarIcon,
  CopyIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useGetMySociety } from "@repo/operations";
import {
  AclResource,
  SOCIETY_STATUS_OPTIONS,
  SOCIETY_TYPE_OPTIONS,
} from "@repo/schema";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import {
  SocietySectionDialog,
  type SocietyEditSection,
} from "./society-section-dialog";

export function SocietyOverview() {
  const { can } = useAppAccessControl();
  const { data: society, isLoading, error, refetch } = useGetMySociety();
  const [editingSection, setEditingSection] =
    useState<SocietyEditSection | null>(null);

  if (isLoading && !society) {
    return <PageLoadingSkeleton />;
  }

  if (error || !society) {
    return (
      <StatusStateCard
        title="Unable to load society"
        description="We could not fetch your society details right now. Please try again."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.SOCIETY, "update");
  const societyTypeLabel =
    SOCIETY_TYPE_OPTIONS.find((option) => option.value === society.societyType)
      ?.label ?? society.societyType.replace(/_/g, " ");
  const statusLabel =
    SOCIETY_STATUS_OPTIONS.find((option) => option.value === society.status)
      ?.label ?? society.status;

  const formattedAddress = [
    society.addressLine,
    society.city,
    society.state,
    society.country,
    society.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(society.societyCode);
      toast.success("Joining code copied to clipboard.");
    } catch {
      toast.error("Could not copy joining code.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
              <Building2Icon className="size-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">{society.societyName}</CardTitle>
                <Badge variant="secondary">{societyTypeLabel}</Badge>
                <Badge
                  variant={society.status === "open" ? "default" : "outline"}
                >
                  {statusLabel}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>Joining code:</span>
                <Badge variant="outline" className="font-mono font-semibold">
                  {society.societyCode}
                </Badge>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    void handleCopyCode();
                  }}
                >
                  <CopyIcon className="size-3.5" />
                  <span>Copy code</span>
                </Button>
              </div>
            </div>
          </div>

          {canUpdate ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditingSection("basics")}
            >
              <PencilIcon className="size-3.5" />
              <span>Edit basics</span>
            </Button>
          ) : null}
        </CardHeader>
      </Card>

      <InfoGrid columns={2}>
        <InfoSection
          title="Primary & Support Contact"
          description="People and channels residents can reach out to."
          icon={<UserIcon className="size-4" />}
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingSection("contact")}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null
          }
        >
          <InfoField
            icon={<UserIcon className="size-4" />}
            label="Contact name"
            value={society.primaryContactName}
          />
          <InfoField
            icon={<PhoneIcon className="size-4" />}
            label="Phone number"
            value={society.primaryContactNumber}
          />
          <InfoField
            icon={<MailIcon className="size-4" />}
            label="Email address"
            value={society.primaryContactEmail}
          />
          <InfoField
            icon={<MailIcon className="size-4" />}
            label="Support email"
            value={society.supportMail}
          />
          <InfoField
            icon={<PhoneIcon className="size-4" />}
            label="Support phone"
            value={society.supportCall}
          />
          <InfoField
            icon={<GlobeIcon className="size-4" />}
            label="Website"
            value={society.website}
          />
        </InfoSection>

        <InfoSection
          title="Location & Details"
          description="Address and establishment information."
          icon={<MapPinIcon className="size-4" />}
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingSection("location")}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null
          }
        >
          <InfoField
            icon={<CalendarIcon className="size-4" />}
            label="Established year"
            value={
              society.establishedYear ? String(society.establishedYear) : undefined
            }
          />
          <InfoField
            icon={<MapPinIcon className="size-4" />}
            label="Address"
            value={formattedAddress}
          />
          <InfoField
            icon={<MapPinIcon className="size-4" />}
            label="Geo-location"
            value={society.geoLocation}
          />
        </InfoSection>
      </InfoGrid>

      {canUpdate ? (
        <SocietySectionDialog
          society={society}
          section={editingSection}
          onOpenChange={(open) => {
            if (!open) setEditingSection(null);
          }}
        />
      ) : null}
    </div>
  );
}
