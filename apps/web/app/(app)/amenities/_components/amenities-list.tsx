"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarClockIcon,
  ClockIcon,
  CoinsIcon,
  MapPinIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useDeleteAmenity, useGetAmenities } from "@repo/operations";
import {
  AclResource,
  AMENITY_CATEGORY_OPTIONS,
  AMENITY_STATUS_OPTIONS,
  AMENITY_TYPE_OPTIONS,
  type AmenityData,
  type AmenityStatus,
} from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { AmenityFormDialog } from "./amenity-form-dialog";

function getStatusBadgeVariant(
  status: AmenityStatus,
): "default" | "secondary" | "outline" {
  if (status === "ACTIVE") return "default";
  if (status === "UNDER_MAINTENANCE") return "secondary";
  return "outline";
}

export function AmenitiesList() {
  const { can } = useAppAccessControl();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingAmenity, setEditingAmenity] = useState<AmenityData | null>(
    null,
  );
  const [deletingAmenity, setDeletingAmenity] = useState<AmenityData | null>(
    null,
  );

  const {
    data: amenities,
    isLoading,
    error,
    refetch,
  } = useGetAmenities({
    search: search.trim() || undefined,
    category,
    type,
    status,
  });

  const { mutate: deleteAmenity, isPending: isDeleting } = useDeleteAmenity(
    deletingAmenity?.amenityId ?? "",
  );

  if (isLoading && !amenities) {
    return <PageLoadingSkeleton />;
  }

  if (error) {
    return (
      <StatusStateCard
        title="Unable to load amenities"
        description="We could not fetch society amenities right now. Please try again."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const canCreate = can(AclResource.AMENITIES, "create");
  const canUpdate = can(AclResource.AMENITIES, "update");
  const canDelete = can(AclResource.AMENITIES, "delete");
  const items = amenities ?? [];

  const handleConfirmDelete = () => {
    if (!deletingAmenity) return;
    deleteAmenity(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingAmenity.name}" deleted.`);
        setDeletingAmenity(null);
      },
    });
  };

  return (
    <PageShell
      title="Amenities"
      description="Browse society facilities, check availability, and reserve time slots."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/amenities/bookings" />}
          >
            <CalendarClockIcon className="size-4" />
            <span>My bookings</span>
          </Button>
          {canCreate ? (
            <Button
              type="button"
              onClick={() => {
                setEditingAmenity(null);
                setFormOpen(true);
              }}
            >
              <PlusIcon className="size-4" />
              <span>Add amenity</span>
            </Button>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative w-full sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search amenities..."
                className="pl-9"
              />
            </div>
            <Select
              items={AMENITY_CATEGORY_OPTIONS}
              value={category}
              onValueChange={(value) => {
                if (value !== null) setCategory(value);
              }}
            >
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {AMENITY_CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              items={AMENITY_TYPE_OPTIONS}
              value={type}
              onValueChange={(value) => {
                if (value !== null) setType(value);
              }}
            >
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                {AMENITY_TYPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              items={AMENITY_STATUS_OPTIONS}
              value={status}
              onValueChange={(value) => {
                if (value !== null) setStatus(value);
              }}
            >
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {AMENITY_STATUS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {items.length === 0 ? (
          <StatusStateCard
            title="No amenities found"
            description={
              search || category !== "all" || type !== "all" || status !== "all"
                ? "Try adjusting your search or filters."
                : "Add your first society amenity such as a gym, clubhouse, or pool."
            }
            actionLabel={
              !search &&
              category === "all" &&
              type === "all" &&
              status === "all" &&
              canCreate
                ? "Add amenity"
                : undefined
            }
            onAction={
              !search &&
              category === "all" &&
              type === "all" &&
              status === "all" &&
              canCreate
                ? () => {
                    setEditingAmenity(null);
                    setFormOpen(true);
                  }
                : undefined
            }
          />
        ) : (
          <InfoGrid columns={3}>
            {items.map((amenity) => {
              const categoryLabel = amenity.category.replace(/_/g, " ");
              const statusLabel = amenity.status.replace(/_/g, " ");
              const locationText = [amenity.floorNumber, amenity.location]
                .filter(Boolean)
                .join(", ");

              return (
                <InfoSection
                  key={amenity.amenityId}
                  title={amenity.name}
                  description={`${categoryLabel} · ${amenity.type}`}
                  icon={<SparklesIcon className="size-4" />}
                  actions={
                    <div className="flex items-center gap-1">
                      <Badge variant={getStatusBadgeVariant(amenity.status)}>
                        {statusLabel}
                      </Badge>
                      {canUpdate ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Edit ${amenity.name}`}
                          onClick={() => {
                            setEditingAmenity(amenity);
                            setFormOpen(true);
                          }}
                        >
                          <PencilIcon className="size-3.5" />
                        </Button>
                      ) : null}
                      {canDelete ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${amenity.name}`}
                          onClick={() => setDeletingAmenity(amenity)}
                        >
                          <Trash2Icon className="size-3.5 text-destructive" />
                        </Button>
                      ) : null}
                    </div>
                  }
                  footer={
                    <Button
                      variant="outline"
                      size="sm"
                      nativeButton={false}
                      render={<Link href={`/amenities/${amenity.amenityId}`} />}
                    >
                      <span>View details</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Button>
                  }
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
                    label="Booking"
                    value={
                      amenity.bookingRequired
                        ? `${amenity.bookingDuration ?? 60} mins`
                        : "Open access"
                    }
                  />
                  <InfoField
                    icon={<CoinsIcon className="size-4" />}
                    label="Fee"
                    value={amenity.bookingFee ? `₹${amenity.bookingFee}` : "Free"}
                  />
                </InfoSection>
              );
            })}
          </InfoGrid>
        )}

        <AmenityFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          amenity={editingAmenity}
        />

        <ConfirmModal
          open={deletingAmenity !== null}
          onOpenChange={(open) => {
            if (!open) setDeletingAmenity(null);
          }}
          title="Delete amenity"
          description={`Are you sure you want to delete "${deletingAmenity?.name ?? ""}"?`}
          confirmLabel={isDeleting ? "Deleting..." : "Delete"}
          isPending={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </PageShell>
  );
}
