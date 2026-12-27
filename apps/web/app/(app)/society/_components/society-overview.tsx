"use client";

import { useState } from "react";
import {
  Building2Icon,
  CheckIcon,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  const [copied, setCopied] = useState(false);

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

  const cityState = [society.city, society.state].filter(Boolean).join(", ");

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(society.societyCode);
      setCopied(true);
      toast.success("Joining code copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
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
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">{society.societyName}</CardTitle>
                <Badge variant="secondary">{societyTypeLabel}</Badge>
                <Badge
                  variant={society.status === "open" ? "default" : "outline"}
                >
                  {statusLabel}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {cityState || "Community profile and management details"}
              </p>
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

        <CardContent>
          <InfoGrid columns={4}>
            <InfoField
              variant="stacked"
              label="Joining code"
              value={
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold">
                    {society.societyCode}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Copy joining code"
                    onClick={() => {
                      void handleCopyCode();
                    }}
                  >
                    {copied ? (
                      <CheckIcon className="size-3.5 text-primary" />
                    ) : (
                      <CopyIcon className="size-3.5" />
                    )}
                  </Button>
                </div>
              }
            />
            <InfoField
              variant="stacked"
              label="Established"
              value={
                society.establishedYear
                  ? String(society.establishedYear)
                  : undefined
              }
              emptyFallback="—"
            />
            <InfoField
              variant="stacked"
              label="Pincode"
              value={society.pincode}
              emptyFallback="—"
            />
            <InfoField
              variant="stacked"
              label="Primary contact"
              value={society.primaryContactNumber}
              emptyFallback="—"
            />
          </InfoGrid>
        </CardContent>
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
            icon={<PhoneIcon className="size-4" />}
            label="Support phone"
            value={society.supportCall}
            emptyFallback="Not set"
          />
          <InfoField
            icon={<MailIcon className="size-4" />}
            label="Support email"
            value={society.supportMail}
            emptyFallback="Not set"
          />
          <InfoField
            icon={<GlobeIcon className="size-4" />}
            label="Website"
            value={
              society.website ? (
                <a
                  href={society.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline"
                >
                  {society.website}
                </a>
              ) : undefined
            }
            emptyFallback="Not set"
          />
        </InfoSection>

        <InfoSection
          title="Location & Address"
          description="Registered address and geographical details."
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
          <InfoField label="Address line" value={society.addressLine} />
          <InfoField label="City" value={society.city} />
          <InfoField label="State" value={society.state} />
          <InfoField label="Country" value={society.country} />
          <InfoField label="Pincode" value={society.pincode} />
          <InfoField
            label="Geo-location"
            value={society.geoLocation}
            emptyFallback="Not set"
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
