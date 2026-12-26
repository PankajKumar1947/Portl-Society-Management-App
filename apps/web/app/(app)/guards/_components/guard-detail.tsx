"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BuildingIcon,
  CalendarIcon,
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  ShieldCheckIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";
import { useDeleteGuard, useGetGuardDetail } from "@repo/operations";
import {
  AclResource,
  GUARD_STATUS_OPTIONS,
  POLICE_OPTIONS,
  SHIFT_OPTIONS,
} from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import {
  GuardSectionDialog,
  type GuardEditSection,
} from "./guard-section-dialog";

export function GuardDetail({ guardId }: { guardId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: guard,
    isLoading,
    error,
    refetch,
  } = useGetGuardDetail(guardId, { enabled: Boolean(guardId) });
  const { mutate: deleteGuard, isPending: isDeleting } =
    useDeleteGuard(guardId);

  const [editingSection, setEditingSection] =
    useState<GuardEditSection | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (isLoading && !guard) {
    return <PageLoadingSkeleton />;
  }

  if (error || !guard) {
    return (
      <StatusStateCard
        title="Unable to load guard"
        description="We could not fetch this guard's profile right now."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.GUARDS, "update");
  const canDelete = can(AclResource.GUARDS, "delete");

  const fullName =
    `${guard.userDetails?.firstName ?? ""} ${guard.userDetails?.lastName ?? ""}`.trim() ||
    "Guard";
  const statusLabel =
    GUARD_STATUS_OPTIONS.find((opt) => opt.value === guard.status)?.label ??
    guard.status;
  const shiftLabel =
    SHIFT_OPTIONS.find((opt) => opt.value === guard.shiftType)?.label ??
    guard.shiftType;
  const policeLabel =
    POLICE_OPTIONS.find((opt) => opt.value === guard.policeVerificationStatus)
      ?.label ?? guard.policeVerificationStatus;

  const formattedAddress = [
    guard.streetAddress,
    guard.city,
    guard.state,
    guard.country,
    guard.zipCode,
  ]
    .filter(Boolean)
    .join(", ");

  const handleConfirmDelete = () => {
    deleteGuard(undefined, {
      onSuccess: () => {
        toast.success(`${fullName} removed.`);
        setDeleteOpen(false);
        router.replace("/guards");
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
              <ShieldCheckIcon className="size-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">{fullName}</CardTitle>
                <Badge
                  variant={guard.status === "ACTIVE" ? "default" : "outline"}
                >
                  {statusLabel}
                </Badge>
                <Badge variant="secondary">{shiftLabel}</Badge>
                <Badge
                  variant={
                    guard.policeVerificationStatus === "VERIFIED"
                      ? "default"
                      : "outline"
                  }
                >
                  {policeLabel}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {guard.gateNumber}
                {guard.agencyName ? ` · ${guard.agencyName}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canUpdate ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditingSection("personal")}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit contact</span>
              </Button>
            ) : null}
            {canDelete ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2Icon className="size-3.5 text-destructive" />
                <span>Remove</span>
              </Button>
            ) : null}
          </div>
        </CardHeader>
      </Card>

      <InfoGrid columns={2}>
        <InfoSection
          title="Shift & Duty Details"
          description="Gate assignment, shift schedule, and agency info."
          icon={<ClockIcon className="size-4" />}
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingSection("duty")}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null
          }
        >
          <InfoField
            icon={<ShieldCheckIcon className="size-4" />}
            label="Assigned gate"
            value={guard.gateNumber}
          />
          <InfoField
            icon={<ClockIcon className="size-4" />}
            label="Shift schedule"
            value={shiftLabel}
          />
          <InfoField
            icon={<BuildingIcon className="size-4" />}
            label="Security agency"
            value={guard.agencyName}
            emptyFallback="None"
          />
          <InfoField
            icon={<ShieldCheckIcon className="size-4" />}
            label="Police verification"
            value={policeLabel}
          />
          <InfoField
            icon={<CalendarIcon className="size-4" />}
            label="Joining date"
            value={guard.joiningDate}
          />
        </InfoSection>

        <InfoSection
          title="Identity & Address"
          description="Verification documents and emergency contact."
          icon={<FileTextIcon className="size-4" />}
          actions={
            canUpdate ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingSection("identity")}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null
          }
        >
          <InfoField
            icon={<FileTextIcon className="size-4" />}
            label="Aadhar number"
            value={guard.aadharNumber}
            emptyFallback="N/A"
          />
          <InfoField
            icon={<PhoneIcon className="size-4" />}
            label="Emergency contact"
            value={guard.emergencyContact}
            emptyFallback="N/A"
          />
          <InfoField
            icon={<MapPinIcon className="size-4" />}
            label="Home address"
            value={formattedAddress}
            emptyFallback="N/A"
          />
        </InfoSection>
      </InfoGrid>

      <InfoSection
        title="Contact Details"
        description="Phone and email for this guard."
        icon={<PhoneIcon className="size-4" />}
        actions={
          canUpdate ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setEditingSection("personal")}
            >
              <PencilIcon className="size-3.5" />
              <span>Edit</span>
            </Button>
          ) : null
        }
      >
        <InfoGrid columns={2}>
          <InfoField
            variant="card"
            icon={<PhoneIcon className="size-4" />}
            label="Phone number"
            value={guard.userDetails?.phoneNumber}
            emptyFallback="Not set"
          />
          <InfoField
            variant="card"
            icon={<MailIcon className="size-4" />}
            label="Email address"
            value={guard.userDetails?.email}
            emptyFallback="Not set"
          />
        </InfoGrid>
      </InfoSection>

      {canUpdate ? (
        <GuardSectionDialog
          guard={guard}
          section={editingSection}
          onOpenChange={(open) => {
            if (!open) setEditingSection(null);
          }}
        />
      ) : null}

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Remove guard"
        description={`Are you sure you want to remove ${fullName}?`}
        confirmLabel={isDeleting ? "Removing..." : "Remove"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
