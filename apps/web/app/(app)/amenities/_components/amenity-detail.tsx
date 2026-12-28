"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarCheckIcon,
  ClockIcon,
  CoinsIcon,
  FileTextIcon,
  MapPinIcon,
  PencilIcon,
  SparklesIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useDeleteAmenity, useGetAmenityDetail } from "@repo/operations";
import { AclResource, type AmenityStatus } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { AmenityFormDialog } from "./amenity-form-dialog";
import { BookAmenityDialog } from "./book-amenity-dialog";

const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function getStatusBadgeVariant(
  status: AmenityStatus,
): "default" | "secondary" | "outline" {
  if (status === "ACTIVE") return "default";
  if (status === "UNDER_MAINTENANCE") return "secondary";
  return "outline";
}

export function AmenityDetail({ amenityId }: { amenityId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: amenity,
    isLoading,
    error,
    refetch,
  } = useGetAmenityDetail(amenityId, { enabled: Boolean(amenityId) });
  const { mutate: deleteAmenity, isPending: isDeleting } =
    useDeleteAmenity(amenityId);

  const [editOpen, setEditOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (isLoading && !amenity) {
    return <PageLoadingSkeleton />;
  }

  if (error || !amenity) {
    return (
      <StatusStateCard
        title="Unable to load amenity"
        description="We could not fetch the details for this amenity."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.AMENITIES, "update");
  const canDelete = can(AclResource.AMENITIES, "delete");
  const locationText = [amenity.floorNumber, amenity.location]
    .filter(Boolean)
    .join(", ");

  const handleConfirmDelete = () => {
    deleteAmenity(undefined, {
      onSuccess: () => {
        toast.success(`"${amenity.name}" deleted.`);
        setDeleteOpen(false);
        router.replace("/amenities");
      },
    });
  };

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2">
      {amenity.status === "ACTIVE" ? (
        <Button type="button" onClick={() => setBookOpen(true)}>
          <CalendarCheckIcon className="size-4" />
          <span>Book slot</span>
        </Button>
      ) : null}
      {canUpdate ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => setEditOpen(true)}
        >
          <PencilIcon className="size-4" />
          <span>Edit</span>
        </Button>
      ) : null}
      {canDelete ? (
        <Button
          type="button"
          variant="danger"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2Icon className="size-4" />
          <span>Delete</span>
        </Button>
      ) : null}
    </div>
  );

  return (
    <PageShell
      title="Amenity Details"
      description="View facility schedule, rules, and reserve a time slot."
      action={headerActions}
      variant="plain"
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                <SparklesIcon className="size-7" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-xl">{amenity.name}</CardTitle>
                  <Badge variant="secondary">
                    {amenity.category.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="outline">{amenity.type}</Badge>
                  <Badge variant={getStatusBadgeVariant(amenity.status)}>
                    {amenity.status.replace(/_/g, " ")}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {locationText || "Society Grounds"}
                </p>
              </div>
            </div>
          </CardHeader>
        </Card>

        <InfoGrid columns={2}>
          <InfoSection
            title="Facility Details"
            description="Capacity, location, and booking policy."
            icon={<UsersIcon className="size-4" />}
          >
            <InfoField
              icon={<UsersIcon className="size-4" />}
              label="Capacity"
              value={`${amenity.capacity} people`}
            />
            <InfoField
              icon={<MapPinIcon className="size-4" />}
              label="Location"
              value={locationText}
              emptyFallback="Society grounds"
            />
            <InfoField
              icon={<ClockIcon className="size-4" />}
              label="Booking required"
              value={
                amenity.bookingRequired
                  ? `Yes (${amenity.bookingDuration ?? 60} mins)`
                  : "No"
              }
            />
            <InfoField
              icon={<CoinsIcon className="size-4" />}
              label="Booking fee"
              value={amenity.bookingFee ? `₹${amenity.bookingFee}` : "Free"}
            />
          </InfoSection>

          <InfoSection
            title="Operating Hours"
            description="Weekly open and close schedule."
            icon={<ClockIcon className="size-4" />}
          >
            {amenity.openHours && amenity.openHours.length > 0 ? (
              amenity.openHours.map((hour) => (
                <InfoField
                  key={hour.dayOfWeek}
                  label={DAYS_OF_WEEK[hour.dayOfWeek] ?? `Day ${hour.dayOfWeek}`}
                  value={
                    hour.isClosed
                      ? "Closed"
                      : `${hour.openTime} – ${hour.closeTime}`
                  }
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No operating hours configured.
              </p>
            )}
          </InfoSection>
        </InfoGrid>

        {amenity.description || amenity.rules ? (
          <InfoSection
            title="About & Guidelines"
            description="Facility description and usage rules."
            icon={<FileTextIcon className="size-4" />}
            contentClassName="gap-4"
          >
            {amenity.description ? (
              <InfoField
                variant="stacked"
                label="About"
                value={amenity.description}
              />
            ) : null}
            {amenity.rules ? (
              <InfoField
                variant="stacked"
                label="Rules & guidelines"
                value={amenity.rules}
              />
            ) : null}
          </InfoSection>
        ) : null}

        <AmenityFormDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          amenity={amenity}
        />

        <BookAmenityDialog
          open={bookOpen}
          onOpenChange={setBookOpen}
          amenity={amenity}
        />

        <ConfirmModal
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete amenity"
          description={`Are you sure you want to delete "${amenity.name}"?`}
          confirmLabel={isDeleting ? "Deleting..." : "Delete"}
          isPending={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </PageShell>
  );
}
