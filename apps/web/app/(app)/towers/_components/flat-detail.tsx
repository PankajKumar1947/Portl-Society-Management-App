"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BathIcon,
  BedDoubleIcon,
  BuildingIcon,
  DoorOpenIcon,
  HomeIcon,
  LayersIcon,
  PencilIcon,
  SofaIcon,
  Trash2Icon,
  UtensilsIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteFlat,
  useGetFlatDetails,
  useGetTowerDetails,
} from "@repo/operations";
import {
  AclResource,
  FLAT_STATUS_OPTIONS,
  type FlatStatus,
} from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { FlatFormDialog } from "./flat-form-dialog";

function getStatusBadgeVariant(
  status: FlatStatus,
): "default" | "secondary" | "outline" {
  if (status === "OCCUPIED") return "default";
  if (status === "VACANT") return "secondary";
  return "outline";
}

export function FlatDetail({
  towerId,
  flatId,
}: {
  towerId: string;
  flatId: string;
}) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: flat,
    isLoading: isFlatLoading,
    error: flatError,
    refetch: refetchFlat,
  } = useGetFlatDetails(flatId, { enabled: Boolean(flatId) });
  const { data: tower, isLoading: isTowerLoading } = useGetTowerDetails(
    towerId,
    { enabled: Boolean(towerId) },
  );

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { mutate: deleteFlat, isPending: isDeleting } = useDeleteFlat(
    flatId,
    towerId,
  );

  if ((isFlatLoading || isTowerLoading) && !flat) {
    return <PageLoadingSkeleton />;
  }

  if (flatError || !flat) {
    return (
      <StatusStateCard
        title="Unable to load flat"
        description="We could not fetch the details for this flat."
        actionLabel="Retry"
        onAction={() => {
          void refetchFlat();
        }}
      />
    );
  }

  const canUpdate = can(AclResource.FLATS, "update");
  const canDelete = can(AclResource.FLATS, "delete");
  const statusLabel =
    FLAT_STATUS_OPTIONS.find((opt) => opt.value === flat.status)?.label ??
    flat.status;

  const handleConfirmDelete = () => {
    deleteFlat(undefined, {
      onSuccess: () => {
        toast.success(`Flat ${flat.flatNumber} deleted.`);
        setDeleteOpen(false);
        router.replace(`/towers/${towerId}`);
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <InfoSection
        title={`Flat ${flat.flatNumber}`}
        description={tower?.towerName ?? "Flat summary"}
        icon={<HomeIcon className="size-4" />}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant={getStatusBadgeVariant(flat.status)}>
              {statusLabel}
            </Badge>
            {canUpdate ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditOpen(true)}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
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
                <span>Delete</span>
              </Button>
            ) : null}
          </div>
        }
      >
        <InfoGrid columns={3}>
          <InfoField
            variant="card"
            icon={<BuildingIcon className="size-4" />}
            label="Tower"
            value={tower?.towerName}
            emptyFallback="N/A"
          />
          <InfoField
            variant="card"
            icon={<LayersIcon className="size-4" />}
            label="Floor"
            value={
              flat.floorNumber !== undefined
                ? `Floor ${flat.floorNumber}`
                : undefined
            }
            emptyFallback="Not set"
          />
          <InfoField
            variant="card"
            tone="accent"
            icon={<HomeIcon className="size-4" />}
            label="Status"
            value={statusLabel}
          />
        </InfoGrid>
      </InfoSection>

      <InfoSection
        title="Flat Specifications"
        description="Room and layout configuration for this unit."
        icon={<BedDoubleIcon className="size-4" />}
      >
        <InfoGrid columns={3}>
          <InfoField
            variant="card"
            icon={<BedDoubleIcon className="size-4" />}
            label="Bedrooms"
            value={String(flat.numberOfRooms ?? 0)}
          />
          <InfoField
            variant="card"
            icon={<BathIcon className="size-4" />}
            label="Bathrooms"
            value={String(flat.numberOfBathrooms ?? 0)}
          />
          <InfoField
            variant="card"
            icon={<UtensilsIcon className="size-4" />}
            label="Kitchens"
            value={String(flat.kitchen ?? 0)}
          />
          <InfoField
            variant="card"
            icon={<DoorOpenIcon className="size-4" />}
            label="Balconies"
            value={String(flat.balcony ?? 0)}
          />
          <InfoField
            variant="card"
            icon={<SofaIcon className="size-4" />}
            label="Living / hall rooms"
            value={String(flat.hallRoom ?? 0)}
          />
        </InfoGrid>
      </InfoSection>

      <FlatFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        towerId={towerId}
        flat={flat}
      />

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete flat"
        description={`Are you sure you want to delete Flat ${flat.flatNumber}? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
